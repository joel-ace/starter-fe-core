import { z } from 'zod';
import { commonValidators, passwordMatchRefinement } from './common.validators';

export const LoginSchema = z.object({
  email: commonValidators.requiredEmail(),
  password: commonValidators.requiredString('Password'),
});

export const ResendVerificationEmailSchema = z.object({
  email: commonValidators.requiredEmail(),
});

export const ChangePasswordSchema = passwordMatchRefinement(
  z.object({
    currentPassword: commonValidators.currentPassword(),
    password: commonValidators.password(),
    confirmPassword: commonValidators.confirmPassword(),
  })
);

export const ForgotPasswordSchema = z.object({
  email: commonValidators.requiredEmail(),
});

export const ResetPasswordSchema = passwordMatchRefinement(
  z.object({
    password: commonValidators.password(),
    confirmPassword: commonValidators.confirmPassword(),
  })
);

export const ChangeEmailSchema = z.object({
  newEmail: commonValidators.requiredEmail(),
  currentPassword: commonValidators.currentPassword(),
});
