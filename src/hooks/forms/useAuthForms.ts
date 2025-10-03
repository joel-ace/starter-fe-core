import {
  useLoginMutation,
  useChangePasswordMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
} from '../../api/authApi';
import { useAppSelector } from '../store.hooks';
import {
  LoginSchema,
  ChangePasswordSchema,
  ForgotPasswordSchema,
  ResetPasswordSchema,
} from '../../schemas/auth.schemas';
import { createFormHook } from './createFormHook';

// Form hook for user login with auth state
export function useLoginForm() {
  const data = useAppSelector((state) => ({
    isAuthenticated: state.auth.isAuthenticated,
    user: state.user.currentUser,
  }));

  const formHook = createFormHook(LoginSchema, useLoginMutation, {
    email: '',
    password: '',
  })();

  return {
    ...formHook,
    data,
  };
}

// Form hook for changing user password
export function useChangePasswordForm() {
  const formHook = createFormHook(
    ChangePasswordSchema,
    useChangePasswordMutation,
    { currentPassword: '', password: '', confirmPassword: '' },
    {
      transform: (data) => ({
        currentPassword: data.currentPassword,
        newPassword: data.password,
        confirmPassword: data.confirmPassword,
      }),
    }
  )();

  return {
    ...formHook,
    data: null,
  };
}

// Form hook for requesting password reset email
export function useForgotPasswordForm() {
  const formHook = createFormHook(ForgotPasswordSchema, useForgotPasswordMutation, {
    email: '',
  })();

  return {
    ...formHook,
    data: null,
  };
}

// Form hook for resetting password with token
export function useResetPasswordForm(token: string) {
  const formHook = createFormHook(
    ResetPasswordSchema,
    useResetPasswordMutation,
    { password: '', confirmPassword: '' },
    {
      transform: (data) => ({
        token,
        body: {
          password: data.password,
          confirmPassword: data.confirmPassword,
        },
      }),
    }
  )();

  return {
    ...formHook,
    data: null,
  };
}
