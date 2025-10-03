import { useAppSelector } from '../hooks/store.hooks';
import {
  selectIsAuthenticated,
  selectAuthLoading,
  selectAuthState,
} from './selectors/auth.selectors';

export const authState = {
  useIsAuthenticated: () => useAppSelector(selectIsAuthenticated),
  useIsLoading: () => useAppSelector(selectAuthLoading),
  useAuthState: () => useAppSelector(selectAuthState),
};
