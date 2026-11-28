import { configureStore } from '@reduxjs/toolkit';
import { catalogReducer } from '@/entities/catalog';
import { sessionReducer } from '@/entities/session';

export const store = configureStore({
  reducer: { catalog: catalogReducer, session: sessionReducer },
});
