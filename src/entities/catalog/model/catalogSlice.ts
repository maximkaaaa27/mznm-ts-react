import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { IContent, IContentShows } from './types';

export type Catalog = 'movies' | 'shows';
export type CatalogStatus = 'loading' | 'ready' | 'error';

const initialState: {
  movies: IContent[];
  shows: IContentShows[];
  status: Record<Catalog, CatalogStatus>;
} = {
  movies: [],
  shows: [],
  status: { movies: 'loading', shows: 'loading' },
};

const firebaseSlice = createSlice({
  name: 'catalog',
  initialState,
  reducers: {
    setMovies: (state, action: PayloadAction<IContent[]>) => {
      state.movies = action.payload;
      state.status.movies = 'ready';
    },
    setShows: (state, action: PayloadAction<IContentShows[]>) => {
      state.shows = action.payload;
      state.status.shows = 'ready';
    },
    catalogFailed: (state, action: PayloadAction<Catalog>) => {
      state[action.payload] = [];
      state.status[action.payload] = 'error';
    },
  },
});

export const { setMovies, setShows, catalogFailed } = firebaseSlice.actions;
export default firebaseSlice.reducer;

export type CatalogState = typeof initialState;
export const selectCatalog = (state: { catalog: CatalogState }) =>
  state.catalog;
