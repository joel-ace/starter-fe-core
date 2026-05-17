import { useAppSelector } from '../hooks/store.hooks';
import {
  selectIsAuthenticated,
  selectAuthLoading,
  selectAuthState,
} from './selectors/auth.selectors';

export const useIsAuthenticated = () => useAppSelector(selectIsAuthenticated);
export const useIsLoading = () => useAppSelector(selectAuthLoading);
export const useAuthState = () => useAppSelector(selectAuthState);
