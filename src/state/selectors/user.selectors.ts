import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../../store';

// Base selector
export const selectUser = (state: RootState) => state.user;

// Memoized selectors
export const selectCurrentUser = createSelector(
  selectUser,
  (user) => user.currentUser
);

// Derived selectors for specific user properties
export const selectCurrentUserId = createSelector(
  selectCurrentUser,
  (user) => user?.id
);

export const selectCurrentUserEmail = createSelector(
  selectCurrentUser,
  (user) => user?.email
);

export const selectCurrentUserFullName = createSelector(
  selectCurrentUser,
  (user) => user?.fullName
);

export const selectIsEmailVerified = createSelector(
  selectCurrentUser,
  (user) => user?.emailVerified ?? false
);
