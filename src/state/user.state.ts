import { useAppSelector } from '../hooks/store.hooks';

export const userState = {
  useCurrentUser: () => useAppSelector((state) => state.user.currentUser),
  useUserState: () => useAppSelector((state) => state.user),
};
