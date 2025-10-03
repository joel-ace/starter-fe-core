import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../../store';

// Base selector
export const selectAuth = (state: RootState) => state.auth;

export const selectIsAuthenticated = createSelector(
  selectAuth,
  (auth) => auth.isAuthenticated
);

export const selectAuthLoading = createSelector(
  selectAuth,
  (auth) => auth.isLoading
);

export const selectAuthState = createSelector(
  selectAuth,
  (auth) => auth
);
