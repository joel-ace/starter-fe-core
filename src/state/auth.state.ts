import { useAppSelector } from '../hooks/store.hooks';

export const authState = {
  useIsAuthenticated: () => useAppSelector((state) => state.auth.isAuthenticated),
  useIsLoading: () => useAppSelector((state) => state.auth.isLoading),
  useAuthState: () => useAppSelector((state) => state.auth),
};
