import { onValue, ref, type Database } from 'firebase/database';
import { database } from '@/shared/api';
import type { Catalog } from '../model/catalogSlice';
import type { IContent, IContentShows } from '../model/types';

function watchCollection<T>(
  db: Database,
  collection: Catalog,
  onItems: (items: T[]) => void,
  onError: (collection: Catalog) => void,
) {
  const timeout = setTimeout(() => onError(collection), 12_000);
  const stop = onValue(
    ref(db, `mznm/content/${collection}`),
    (snapshot) => {
      clearTimeout(timeout);
      const records: Record<string, T> = snapshot.val() ?? {};
      onItems(Object.values(records));
    },
    () => {
      clearTimeout(timeout);
      onError(collection);
    },
  );

  return () => {
    clearTimeout(timeout);
    stop();
  };
}

export function watchCatalog({
  movies,
  shows,
  onError,
}: {
  movies: (items: IContent[]) => void;
  shows: (items: IContentShows[]) => void;
  onError: (catalog: Catalog) => void;
}) {
  let db: Database;
  try {
    db = database();
  } catch {
    onError('movies');
    onError('shows');
    return () => {};
  }
  const stopMovies = watchCollection(db, 'movies', movies, onError);
  const stopShows = watchCollection(db, 'shows', shows, onError);
  return () => {
    stopMovies();
    stopShows();
  };
}
