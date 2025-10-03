import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { User } from '../../types/user.types';
import { authApi } from '../../api/authApi';
import { usersApi } from '../../api/usersApi';

export interface UserState {
  currentUser: User | null;
}

const initialState: UserState = {
  currentUser: null,
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setCurrentUser: (state, action: PayloadAction<User>) => {
      state.currentUser = action.payload;
    },
    clearCurrentUser: (state) => {
      state.currentUser = null;
    },
    updateCurrentUser: (state, action: PayloadAction<Partial<User>>) => {
      if (state.currentUser) {
        state.currentUser = { ...state.currentUser, ...action.payload };
      }
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      authApi.endpoints.login.matchFulfilled,
      (state, action) => {
        state.currentUser = action.payload.user;
      }
    );

    builder.addMatcher(
      authApi.endpoints.logout.matchFulfilled,
      (state) => {
        state.currentUser = null;
      }
    );

    builder.addMatcher(
      usersApi.endpoints.getCurrentUser.matchFulfilled,
      (state, action) => {
        state.currentUser = action.payload.user;
      }
    );

    builder.addMatcher(
      usersApi.endpoints.updateUser.matchFulfilled,
      (state, action) => {
        // Only update if updating the current user
        if (state.currentUser && state.currentUser.id === action.payload.id) {
          state.currentUser = action.payload;
        }
      }
    );

    builder.addMatcher(
      authApi.endpoints.verifyEmailChange.matchFulfilled,
      (state, action) => {
        state.currentUser = action.payload.user;
      }
    );
  },
});

export const { setCurrentUser, clearCurrentUser, updateCurrentUser } = userSlice.actions;
export default userSlice.reducer;
