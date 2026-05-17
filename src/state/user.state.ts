import { useAppSelector } from '../hooks/store.hooks';
import {
  selectCurrentUser,
  selectUser,
  selectCurrentUserId,
  selectCurrentUserEmail,
  selectCurrentUserFullName,
  selectIsEmailVerified,
} from './selectors/user.selectors';

export const useCurrentUser =  () => useAppSelector(selectCurrentUser);
export const useUserState =  () => useAppSelector(selectUser);
export const useCurrentUserId =  () => useAppSelector(selectCurrentUserId);
export const useCurrentUserEmail =  () => useAppSelector(selectCurrentUserEmail);
export const useCurrentUserFullName =  () => useAppSelector(selectCurrentUserFullName);
export const useIsEmailVerified =  () => useAppSelector(selectIsEmailVerified);
