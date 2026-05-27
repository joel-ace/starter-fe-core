import {
  useLoginMutation,
  useChangePasswordMutation,
  useChangeEmailMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useResendVerificationEmailMutation,
} from '../../api/authApi';
import {
  LoginSchema,
  ChangePasswordSchema,
  ChangeEmailSchema,
  ForgotPasswordSchema,
  ResetPasswordSchema,
  ResendVerificationEmailSchema,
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
    mode: 'onTouched',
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

export const useResendVerificationEmailForm = createFormHook(
  ResendVerificationEmailSchema,
  useResendVerificationEmailMutation,
  { email: '' },
);

export const useChangeEmailForm = createFormHook(
  ChangeEmailSchema,
  useChangeEmailMutation,
  { newEmail: '', currentPassword: '' },
  { mode: 'onTouched' },
);
