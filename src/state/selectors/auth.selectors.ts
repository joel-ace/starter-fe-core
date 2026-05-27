import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../../store';

// Base selector
export const selectAuthState = (state: RootState) => state.auth;

export const selectIsAuthenticated = createSelector(
  selectAuthState,
  (auth) => auth.isAuthenticated
);

export const selectAuthLoading = createSelector(
  selectAuthState,
  (auth) => auth.isLoading
);
