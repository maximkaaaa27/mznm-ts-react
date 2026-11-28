import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onIdTokenChanged,
} from 'firebase/auth';
import {
  getDatabase,
  ref,
  onValue,
  push,
  set,
  update,
} from 'firebase/database';
import { signIn, signOutReducer } from '../auth/authSlice';
import { store } from '../store';
import {
  IComment,
  IContent,
  IContentShows,
  IFirebasePath,
  ISeason,
} from './interfaces';
import { createRecord } from './createRecord';
import { setMovies, setShows, catalogFailed } from './firebaseSlice';

const firebaseConfig = {
  apiKey: import.meta.env.REACT_APP_API_KEY,
  authDomain: import.meta.env.REACT_APP_AUTH_DOMAIN,
  databaseURL: import.meta.env.REACT_APP_DB_URL,
  projectId: import.meta.env.REACT_APP_PROJECT_ID,
  storageBucket: import.meta.env.REACT_APP_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.REACT_APP_MESSAGING_SENDER_ID,
  appId: import.meta.env.REACT_APP_ID,
};

const app = initializeApp(firebaseConfig);

//================== REALTIME DATABASE========================//

const database = getDatabase(app);

export const subscribeToCatalogs = () => {
  const movies = onValue(
    ref(database, 'mznm/content/movies'),
    (snapshot) => {
      store.dispatch(setMovies(Object.values(snapshot.val() ?? {})));
    },
    () => store.dispatch(catalogFailed('movies')),
  );
  const shows = onValue(
    ref(database, 'mznm/content/shows'),
    (snapshot) => {
      store.dispatch(setShows(Object.values(snapshot.val() ?? {})));
    },
    () => store.dispatch(catalogFailed('shows')),
  );

  return () => {
    movies();
    shows();
  };
};

const addToRealtimeDB = ({
  content,
  to,
}: {
  content: IContent;
  to: IFirebasePath;
}) => {
  const movie = push(ref(database, `mznm/content/${to.contentLink}`));
  return update(movie, { ...content, id: movie.key });
};

const addShowToRealtimeDB = ({ content }: { content: IContentShows }) =>
  createRecord(
    ref(database, `mznm/content/shows/${content.link}`),
    content,
    'Сериал с такой ссылкой уже существует.',
  );

const addSeasonToRealtimeDB = ({
  content,
  id,
}: {
  content: ISeason;
  id: string;
}) => {
  const path = `mznm/content/shows/${id}/seasons/${content.seasonNumber}season`;
  const seasonId = push(ref(database, path)).key;
  return createRecord(
    ref(database, path),
    { ...content, seasonId },
    'Этот сезон уже существует.',
  );
};

const addEpisodeToRealtimeDB = ({
  content,
  link,
  season,
}: {
  content: IContent;
  link: string;
  season: string;
}) => {
  const episode = push(
    ref(database, `mznm/content/shows/${link}/seasons/${season}/episodes`),
  );
  return update(episode, { ...content, id: episode.key });
};

const changeCardDB = ({
  content,
  to,
}: {
  content: IContent;
  to: IFirebasePath;
}) => {
  const { comments, ...metadata } = content;
  return update(
    ref(database, `mznm/content/${to.contentLink}${content.id}`),
    metadata,
  );
};

const changeShowCardDB = ({
  content,
  to,
}: {
  content: IContentShows;
  to: IFirebasePath;
}) => {
  const { seasons, ...metadata } = content;
  return update(
    ref(database, `mznm/content/${to.contentLink}${content.link}`),
    metadata,
  );
};

const pendingPath = (contentPath: string) =>
  `mznm/pendingComments/${contentPath}`;
const publicPath = (contentPath: string) =>
  `mznm/content/${contentPath}/comments`;

export const subscribeToPendingComments = (
  contentPath: string,
  onComments: (comments: IComment) => void,
  onError: () => void,
) =>
  onValue(
    ref(database, pendingPath(contentPath)),
    (snapshot) => {
      onComments(snapshot.val() ?? {});
    },
    onError,
  );

export const addCommentToDB = (
  contentPath: string,
  comment: Omit<IComment[string], 'id' | 'visible'>,
) => {
  const commentRef = push(ref(database, pendingPath(contentPath)));
  return set(commentRef, { ...comment, id: commentRef.key, visible: false });
};

export const toggleVisibleComment = (
  contentPath: string,
  comment: IComment[string],
) => {
  const pending = `${pendingPath(contentPath)}/${comment.id}`;
  const published = `${publicPath(contentPath)}/${comment.id}`;
  return update(ref(database), {
    [pending]: comment.visible ? { ...comment, visible: false } : null,
    [published]: comment.visible ? null : { ...comment, visible: true },
  });
};

export const removeComment = (contentPath: string, comment: IComment[string]) =>
  update(ref(database), {
    [`${comment.visible ? publicPath(contentPath) : pendingPath(contentPath)}/${comment.id}`]:
      null,
  });

const removeFromRealtimeDB = (from: string, id: string) => {
  const path = from + id;
  return update(ref(database), {
    [`mznm/content/${path}`]: null,
    [pendingPath(path)]: null,
  });
};

//================== AUTHENTICATION ========================//

const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export const subscribeToAuth = () =>
  onIdTokenChanged(auth, async (user) => {
    const token = await user?.getIdTokenResult().catch(() => undefined);
    if (auth.currentUser !== user) return;

    if (user) {
      store.dispatch(
        signIn({
          name: user.displayName || 'Пользователь Google',
          pic: user.photoURL,
          uid: user.uid,
          isAdmin: token?.claims.admin === true,
        }),
      );
    } else {
      store.dispatch(signOutReducer());
    }
  });

const authWithGoogle = () =>
  signInWithPopup(auth, provider).catch((error) => {
    console.error('Google Popup', error.code);
  });

const signOutGoogle = () =>
  signOut(auth).catch((error) => {
    console.error(error);
  });

export {
  addToRealtimeDB,
  addShowToRealtimeDB,
  addSeasonToRealtimeDB,
  addEpisodeToRealtimeDB,
  changeCardDB,
  changeShowCardDB,
  removeFromRealtimeDB,
  authWithGoogle,
  signOutGoogle,
};
