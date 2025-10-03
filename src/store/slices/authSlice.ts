import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { authApi } from '../../api/authApi';
import { usersApi } from '../../api/usersApi';

export interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
}

const initialState: AuthState = {
  isAuthenticated: false,
  isLoading: false,
};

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
      state.isAuthenticated = false;
      state.isLoading = false;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      authApi.endpoints.login.matchFulfilled,
      (state) => {
        state.isAuthenticated = true;
      }
    );

    builder.addMatcher(
      authApi.endpoints.logout.matchFulfilled,
      (state) => {
        state.isAuthenticated = false;
      }
    );

    builder.addMatcher(
      authApi.endpoints.refreshToken.matchFulfilled,
      (state) => {
        state.isAuthenticated = true;
      }
    );

    builder.addMatcher(
      usersApi.endpoints.getCurrentUser.matchFulfilled,
      (state) => {
        state.isAuthenticated = true;
      }
    );
  },
});

export const { setAuthenticated, setAuthLoading, logout } = authSlice.actions;
export default authSlice.reducer;
