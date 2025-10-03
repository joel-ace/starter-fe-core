import { useRegisterMutation, useUpdateUserMutation } from '../../api/usersApi';
import { useAppSelector } from '../store.hooks';
import { RegisterSchema, UpdateProfileSchema } from '../../schemas/user.schemas';
import { createFormHook } from './createFormHook';

// Form hook for new user registration
export function useRegisterForm() {
  const formHook = createFormHook(RegisterSchema, useRegisterMutation, {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  })();

  return {
    ...formHook,
    data: null,
  };
}

// Form hook for updating current user profile
export function useUpdateProfileForm() {
  const currentUser = useAppSelector((state) => state.user.currentUser);

  const formHook = createFormHook(
    UpdateProfileSchema,
    useUpdateUserMutation,
    {
      firstName: currentUser?.firstName || '',
      lastName: currentUser?.lastName || '',
      email: currentUser?.email || '',
    },
    {
      transform: (data) => ({
        id: currentUser?.id || '',
        body: data,
      }),
    }
  )();

  return {
    ...formHook,
    data: currentUser,
  };
}
