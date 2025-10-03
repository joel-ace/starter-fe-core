import { useLogoutMutation } from '../api/authApi';

export function useLogout() {
  const [logoutMutation, { isLoading }] = useLogoutMutation();

  const logout = async () => {
    try {
      await logoutMutation().unwrap();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return {
    logout,
    isLoading,
  };
}
