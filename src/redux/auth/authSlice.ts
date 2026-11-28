import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../store';

interface IPayload {
  name: string | null;
  pic: string | null;
  uid: string | null;
  isAdmin: boolean;
}

interface IState {
  user: IPayload;
}

const signedOut: IPayload = {
  name: null,
  pic: null,
  uid: null,
  isAdmin: false,
};
const initialState: IState = { user: signedOut };

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signIn: (state, action: PayloadAction<IPayload>) => ({
      ...state,
      user: action.payload,
    }),
    signOutReducer: (state) => ({ ...state, user: signedOut }),
  },
});

export const { signIn, signOutReducer } = authSlice.actions;

export const selectCount = (state: RootState) => state.auth;

export default authSlice.reducer;
