import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface SessionUser {
  name: string | null;
  pic: string | null;
  uid: string | null;
  isAdmin: boolean;
}

interface IState {
  user: SessionUser;
}

const signedOut: SessionUser = {
  name: null,
  pic: null,
  uid: null,
  isAdmin: false,
};
const initialState: IState = { user: signedOut };

const authSlice = createSlice({
  name: 'session',
  initialState,
  reducers: {
    signIn: (state, action: PayloadAction<SessionUser>) => ({
      ...state,
      user: action.payload,
    }),
    signOutReducer: (state) => ({ ...state, user: signedOut }),
  },
});

export const { signIn, signOutReducer } = authSlice.actions;

export const selectUser = (state: { session: IState }) => state.session.user;

export default authSlice.reducer;
