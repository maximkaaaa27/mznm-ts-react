import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IContent, IContentShows } from './interfaces';

export type Catalog = 'movies' | 'shows';
type Status = 'loading' | 'ready' | 'error';

const initialState: {
  movies: IContent[];
  shows: IContentShows[];
  status: Record<Catalog, Status>;
} = {
  movies: [],
  shows: [],
  status: { movies: 'loading', shows: 'loading' },
};

const firebaseSlice = createSlice({
  name: 'firebase',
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
