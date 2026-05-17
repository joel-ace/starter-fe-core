import {
  useLoginMutation,
  useChangePasswordMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
} from '../../api/authApi';
import {
  LoginSchema,
  ChangePasswordSchema,
  ForgotPasswordSchema,
  ResetPasswordSchema,
} from '../../schemas/auth.schemas';
import { createFormHook } from './createFormHook';
import type { ChangePasswordRequest } from '../../types/auth.types';

export const useLoginForm = createFormHook(
  LoginSchema,
  useLoginMutation,
  { email: '', password: '' },
);

export const useChangePasswordForm = createFormHook(
  ChangePasswordSchema,
  useChangePasswordMutation,
  { currentPassword: '', password: '', confirmPassword: '' },
  {
    transform: (data): ChangePasswordRequest => ({
      currentPassword: data.currentPassword,
      newPassword: data.password,
      confirmPassword: data.confirmPassword,
    }),
  }
);

export const useForgotPasswordForm = createFormHook(
  ForgotPasswordSchema,
  useForgotPasswordMutation,
  { email: '' }
);

export const useResetPasswordForm = (token: string) => createFormHook(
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
