import { useAppSelector } from '../hooks/store.hooks';
import {
  selectCurrentUser,
  selectUser,
  selectCurrentUserId,
  selectCurrentUserEmail,
  selectCurrentUserFullName,
  selectIsEmailVerified,
} from './selectors/user.selectors';

export const userState = {
  useCurrentUser: () => useAppSelector(selectCurrentUser),
  useUserState: () => useAppSelector(selectUser),
  useCurrentUserId: () => useAppSelector(selectCurrentUserId),
  useCurrentUserEmail: () => useAppSelector(selectCurrentUserEmail),
  useCurrentUserFullName: () => useAppSelector(selectCurrentUserFullName),
  useIsEmailVerified: () => useAppSelector(selectIsEmailVerified),
};
