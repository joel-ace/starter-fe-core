import { isAnyOf, Middleware } from '@reduxjs/toolkit';
import { authApi } from '../../api/authApi';
import { baseApi } from '../../api/apiInstance';
import { authSlice } from '../slices/authSlice';
import { userSlice } from '../slices/userSlice';
import { rbcSlice } from '../slices/rbcSlice';
import { auditSlice } from '../slices/auditSlice';

const isSessionEndingAction = isAnyOf(
  authApi.endpoints.logout.matchFulfilled,
  authApi.endpoints.verifyEmailChange.matchFulfilled,
  authApi.endpoints.changePassword.matchFulfilled,
);

export const sessionResetMiddleware: Middleware = (api) => (next) => (action) => {
  const result = next(action);

  if (isSessionEndingAction(action)) {
    api.dispatch(authSlice.actions.logout());
    api.dispatch(userSlice.actions.reset());
    api.dispatch(rbcSlice.actions.reset());
    api.dispatch(auditSlice.actions.reset());
    api.dispatch(baseApi.util.resetApiState());
  }

  return result;
};
