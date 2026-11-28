import assert from 'node:assert/strict';
import { test } from 'node:test';
import { deleteApp, initializeApp } from 'firebase/app';
import { connectDatabaseEmulator, get, getDatabase, ref, set, update } from 'firebase/database';
import { createRecord } from '../src/redux/firebase/createRecord.ts';
import { pendingCommentUpdates } from './migrate-pending-comments.mjs';

const comment = {
  id: 'review',
  textContent: 'Comment awaiting moderation',
  date: 1,
  userName: 'Viewer',
  userPic: '',
  visible: false,
};
const moviePath = 'mznm/content/movies/movie';
const publishedPath = `${moviePath}/comments/review`;
const pendingPath = 'mznm/pendingComments/movies/movie/review';

test('migration moves unpublished movie and episode comments and discards placeholders', () => {
  const published = { ...comment, id: 'published', visible: true };
  const placeholder = { ...comment, id: 'init', textContent: 'init' };
  const catalog = {
    movies: { movie: { comments: { review: comment, init: placeholder, published } } },
    shows: { show: { seasons: { '1season': { episodes: { episode: { comments: { review: comment } } } } } } },
  };
  const episode = 'shows/show/seasons/1season/episodes/episode';
  assert.deepEqual(pendingCommentUpdates(catalog), {
    [publishedPath]: null,
    'mznm/content/movies/movie/comments/init': null,
    [pendingPath]: comment,
    [`mznm/content/${episode}/comments/review`]: null,
    [`mznm/pendingComments/${episode}/review`]: comment,
  });
});

test('database rules enforce moderation and duplicate creation preserves existing data', {
  skip: !process.env.FIREBASE_DATABASE_EMULATOR_HOST,
  timeout: 25_000,
}, async t => {
  const [host, port] = process.env.FIREBASE_DATABASE_EMULATOR_HOST.split(':');
  const projectId = 'demo-mznm-review';
  function client(name, mockUserToken) {
    const app = initializeApp({
      projectId,
      databaseURL: `https://${projectId}-default-rtdb.firebaseio.com`,
    }, name);
    t.after(() => deleteApp(app));
    const database = getDatabase(app);
    connectDatabaseEmulator(database, host, Number(port), { mockUserToken });
    return database;
  }

  const visitor = client('visitor');
  const viewer = client('viewer', { sub: 'viewer' });
  const admin = client('admin', { sub: 'admin', admin: true });
  const show = {
    name: 'Original show',
    seasons: { '1season': { seasonNumber: 1, episodes: { episode: { id: 'episode' } } } },
  };
  const showPath = 'mznm/content/shows/show';
  await update(ref(admin), {
    [moviePath]: { id: 'movie' },
    [showPath]: show,
  });

  assert.equal((await get(ref(visitor, moviePath))).val().id, 'movie');
  await assert.rejects(set(ref(viewer, moviePath), { id: 'changed' }), /permission[ _]denied/i);
  await assert.rejects(set(ref(visitor, pendingPath), comment), /permission[ _]denied/i);
  await assert.rejects(set(ref(viewer, pendingPath), { ...comment, visible: true }), /permission[ _]denied/i);
  await set(ref(viewer, pendingPath), comment);
  const pendingEpisode = 'mznm/pendingComments/shows/show/seasons/1season/episodes/episode/review';
  await set(ref(viewer, pendingEpisode), comment);
  assert.deepEqual((await get(ref(admin, pendingEpisode))).val(), comment);
  await assert.rejects(get(ref(visitor, pendingEpisode)), /permission[ _]denied/i);
  await assert.rejects(set(ref(admin, publishedPath), comment), /permission[ _]denied/i);
  await assert.rejects(get(ref(viewer, pendingPath)), /permission[ _]denied/i);
  await assert.rejects(set(ref(viewer, pendingPath), { ...comment, textContent: 'Changed' }), /permission[ _]denied/i);
  assert.deepEqual((await get(ref(admin, pendingPath))).val(), comment);
  assert.equal((await get(ref(visitor, publishedPath))).exists(), false);

  await update(ref(admin), {
    [pendingPath]: null,
    [publishedPath]: { ...comment, visible: true },
  });
  assert.equal((await get(ref(visitor, publishedPath))).val().visible, true);
  assert.equal((await get(ref(admin, pendingPath))).exists(), false);

  await update(ref(admin), { [publishedPath]: null, [pendingPath]: comment });
  assert.equal((await get(ref(visitor, publishedPath))).exists(), false);
  assert.deepEqual((await get(ref(admin, pendingPath))).val(), comment);

  await assert.rejects(createRecord(ref(admin, showPath), { name: 'Duplicate' }, 'duplicate'), /duplicate/);
  assert.deepEqual((await get(ref(visitor, showPath))).val(), show);

  const results = await Promise.allSettled([
    createRecord(ref(admin, 'mznm/content/shows/new'), { name: 'First' }, 'duplicate'),
    createRecord(ref(admin, 'mznm/content/shows/new'), { name: 'Second' }, 'duplicate'),
  ]);
  assert.equal(results.filter(result => result.status === 'fulfilled').length, 1);
});
