import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

export function pendingCommentUpdates(catalog) {
  const updates = {};

  function moveComments(path, record) {
    for (const [id, comment] of Object.entries(record?.comments ?? {})) {
      if (comment.visible === true) continue;
      updates[`mznm/content/${path}/comments/${id}`] = null;
      if (id === 'init' && comment.textContent === 'init' && comment.date === 1) continue;

      updates[`mznm/pendingComments/${path}/${id}`] = {
        ...comment,
        id,
        visible: false,
      };
    }
  }

  for (const [movieId, movie] of Object.entries(catalog?.movies ?? {})) {
    moveComments(`movies/${movieId}`, movie);
  }
  for (const [showId, show] of Object.entries(catalog?.shows ?? {})) {
    for (const [seasonId, season] of Object.entries(show?.seasons ?? {})) {
      for (const [episodeId, episode] of Object.entries(season?.episodes ?? {})) {
        moveComments(`shows/${showId}/seasons/${seasonId}/episodes/${episodeId}`, episode);
      }
    }
  }
  return updates;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv.length !== 3) throw new Error('Usage: node scripts/migrate-pending-comments.mjs <catalog-export.json>');
  const catalog = JSON.parse(await readFile(process.argv[2], 'utf8'));
  if (!catalog || typeof catalog !== 'object' || (!('movies' in catalog) && !('shows' in catalog))) {
    throw new Error('Expected an export of /mznm/content containing movies or shows.');
  }
  process.stdout.write(JSON.stringify(pendingCommentUpdates(catalog), null, 2) + '\n');
}
