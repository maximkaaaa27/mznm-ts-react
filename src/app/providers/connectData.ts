import {
  catalogFailed,
  setMovies,
  setShows,
  watchCatalog,
} from '@/entities/catalog';
import { signIn, signOutReducer, watchSession } from '@/entities/session';
import { store } from './store';

export function connectData() {
  const stopCatalog = watchCatalog({
    movies: (movies) => store.dispatch(setMovies(movies)),
    shows: (shows) => store.dispatch(setShows(shows)),
    onError: (catalog) => store.dispatch(catalogFailed(catalog)),
  });
  const stopSession = watchSession((user) => {
    store.dispatch(user ? signIn(user) : signOutReducer());
  });
  return () => {
    stopCatalog();
    stopSession();
  };
}
