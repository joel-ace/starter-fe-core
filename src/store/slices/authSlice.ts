import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { authApi } from '../../api/authApi';
import { usersApi } from '../../api/usersApi';
import { sessionFlag } from '../sessionFlag';

export interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
}

const initialState: AuthState = {
  isAuthenticated: false,
  isLoading: false,
};

function deauthenticate(state: AuthState) {
  state.isAuthenticated = false;
  sessionFlag.clear();
}

function authenticate(state: AuthState) {
  state.isAuthenticated = true;
  sessionFlag.set();
}

function authenticateNoSession(state: AuthState) {
  state.isAuthenticated = true;
}

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuthenticated: (state, action: PayloadAction<boolean>) => {
      state.isAuthenticated = action.payload;
    },
    setAuthLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    logout: (state) => {
      state.isLoading = false;
      deauthenticate(state);
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(authApi.endpoints.login.matchFulfilled, authenticate);
    builder.addMatcher(authApi.endpoints.refreshToken.matchFulfilled, authenticate);
    builder.addMatcher(usersApi.endpoints.getCurrentUser.matchFulfilled, authenticateNoSession);
  },
});

export const { setAuthenticated, setAuthLoading, logout } = authSlice.actions;
export default authSlice.reducer;
