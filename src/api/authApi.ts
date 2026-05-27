import { api } from './apiInstance';
import { REFRESH_TOKEN_URL } from '../constants';
import type {
  LoginRequest,
  LoginResponse,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  ChangePasswordRequest,
  ChangeEmailRequest,
  ChangeEmailResponse,
  VerifyEmailChangeRequest,
  CancelEmailChangeRequest,
  ResendVerificationEmailRequest,
  MessageResponse,
  RefreshTokenResponse,
} from '../types/auth.types';
import { unwrapApiResponse } from './apiHelpers';

export const authApi = api.injectEndpoints({
  endpoints: (build) => ({
      login: build.mutation<LoginResponse, LoginRequest>({
        query: (credentials: LoginRequest) => ({
          url: '/auth/login',
          method: 'POST',
          body: credentials,
        }),
        transformResponse: unwrapApiResponse,
      }),

      // Logout
      logout: build.mutation<MessageResponse, void>({
        query: () => ({
          url: '/auth/logout',
          method: 'POST',
        }),
        transformResponse: unwrapApiResponse,
      }),

      // Refresh token
      refreshToken: build.mutation<RefreshTokenResponse, void>({
        query: () => ({
          url: REFRESH_TOKEN_URL,
          method: 'POST',
        }),
        transformResponse: unwrapApiResponse,
      }),

      // Verify email
      verifyEmail: build.mutation<MessageResponse, string>({
        query: (token: string) => ({
          url: `/auth/verify-email?token=${encodeURIComponent(token)}`,
          method: 'POST',
        }),
        transformResponse: (response: { message: string }) => ({ message: response.message }),
      }),

      // Resend verification email
      resendVerificationEmail: build.mutation<MessageResponse, ResendVerificationEmailRequest>({
        query: (body: ResendVerificationEmailRequest) => ({
          url: '/auth/resend-verification-email',
          method: 'POST',
          body,
        }),
        transformResponse: (response: { message: string }) => ({ message: response.message }),
      }),

      // Forgot password
      forgotPassword: build.mutation<MessageResponse, ForgotPasswordRequest>({
        query: (body: ForgotPasswordRequest) => ({
          url: '/auth/forgot-password',
          method: 'POST',
          body,
        }),
        transformResponse: (response: { message: string }) => ({ message: response.message }),
      }),

      // Validate reset password token (does not consume the token)
      validateResetToken: build.query<MessageResponse, string>({
        query: (token) => ({
          url: `/auth/reset-password?token=${encodeURIComponent(token)}`,
          method: 'GET',
        }),
        transformResponse: (response: { message: string }) => ({ message: response.message }),
      }),

      // Reset password
      resetPassword: build.mutation<MessageResponse, { token: string; body: ResetPasswordRequest }>({
        query: ({ token, body }) => ({
          url: `/auth/reset-password?token=${encodeURIComponent(token)}`,
          method: 'POST',
          body,
        }),
        transformResponse: (response: { message: string }) => ({ message: response.message }),
      }),

      // Change password
      changePassword: build.mutation<MessageResponse, ChangePasswordRequest>({
        query: (body: ChangePasswordRequest) => ({
          url: '/auth/change-password',
          method: 'POST',
          body,
        }),
        transformResponse: (response: { message: string }) => ({ message: response.message }),
      }),

      // Change email
      changeEmail: build.mutation<ChangeEmailResponse, ChangeEmailRequest>({
        query: (body: ChangeEmailRequest) => ({
          url: '/auth/change-email',
          method: 'POST',
          body,
        }),
        transformResponse: (response: { message: string; data: { expiresAt: string } }) => ({
          message: response.message,
          expiresAt: response.data.expiresAt,
        }),
      }),

      // Verify email change
      verifyEmailChange: build.mutation<LoginResponse, VerifyEmailChangeRequest>({
        query: (body: VerifyEmailChangeRequest) => ({
          url: '/auth/verify-email-change',
          method: 'POST',
          body,
        }),
        transformResponse: unwrapApiResponse,
        invalidatesTags: ['User'],
      }),

      // Cancel email change
      cancelEmailChange: build.mutation<MessageResponse, CancelEmailChangeRequest>({
        query: (body: CancelEmailChangeRequest) => ({
          url: '/auth/cancel-email-change',
          method: 'POST',
          body,
        }),
        transformResponse: (response: { message: string }) => ({ message: response.message }),
      }),
  }),
});

export const {
  useLoginMutation,
  useLogoutMutation,
  useRefreshTokenMutation,
  useVerifyEmailMutation,
  useResendVerificationEmailMutation,
  useForgotPasswordMutation,
  useValidateResetTokenQuery,
  useResetPasswordMutation,
  useChangePasswordMutation,
  useChangeEmailMutation,
  useVerifyEmailChangeMutation,
  useCancelEmailChangeMutation,
} = authApi;
