import { api } from './apiInstance';
import type {
  LoginRequest,
  LoginResponse,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  ChangePasswordRequest,
  ChangeEmailRequest,
  VerifyEmailChangeRequest,
  CancelEmailChangeRequest,
  ResendVerificationEmailRequest,
  MessageResponse,
  RefreshTokenResponse,
} from '../types/auth.types';

export const authApi = api.injectEndpoints({
  endpoints: (build) => ({
      login: build.mutation<LoginResponse, LoginRequest>({
        query: (credentials: LoginRequest) => ({
          url: '/auth/login',
          method: 'POST',
          body: credentials,
        }),
        transformResponse: (response: { data: LoginResponse }) => response.data,
        invalidatesTags: (_result, _error, _credentials) => [
          'Auth',
          { type: 'User', id: 'me' },
          { type: 'User', id: 'LIST' },
        ],
      }),

      // Logout
      logout: build.mutation<MessageResponse, void>({
        query: () => ({
          url: '/auth/logout',
          method: 'POST',
        }),
        transformResponse: (response: { data: MessageResponse }) => response.data,
        invalidatesTags: () => [
          'Auth',
          { type: 'User', id: 'me' },
          { type: 'User', id: 'LIST' },
        ],
      }),

      // Refresh token
      refreshToken: build.mutation<RefreshTokenResponse, void>({
        query: () => ({
          url: '/auth/refresh-token',
          method: 'POST',
        }),
        transformResponse: (response: { data: RefreshTokenResponse }) => response.data,
      }),

      // Verify email
      verifyEmail: build.mutation<MessageResponse, string>({
        query: (token: string) => ({
          url: `/auth/verify-email?token=${encodeURIComponent(token)}`,
          method: 'POST',
        }),
        transformResponse: (response: { data: MessageResponse }) => response.data,
      }),

      // Resend verification email
      resendVerificationEmail: build.mutation<MessageResponse, ResendVerificationEmailRequest>({
        query: (body: ResendVerificationEmailRequest) => ({
          url: '/auth/resend-verification-email',
          method: 'POST',
          body,
        }),
        transformResponse: (response: { data: MessageResponse }) => response.data,
      }),

      // Forgot password
      forgotPassword: build.mutation<MessageResponse, ForgotPasswordRequest>({
        query: (body: ForgotPasswordRequest) => ({
          url: '/auth/forgot-password',
          method: 'POST',
          body,
        }),
        transformResponse: (response: { data: MessageResponse }) => response.data,
      }),

      // Reset password
      resetPassword: build.mutation<MessageResponse, { token: string; body: ResetPasswordRequest }>({
        query: ({ token, body }) => ({
          url: `/auth/reset-password?token=${encodeURIComponent(token)}`,
          method: 'POST',
          body,
        }),
        transformResponse: (response: { data: MessageResponse }) => response.data,
      }),

      // Change password
      changePassword: build.mutation<MessageResponse, ChangePasswordRequest>({
        query: (body: ChangePasswordRequest) => ({
          url: '/auth/change-password',
          method: 'POST',
          body,
        }),
        transformResponse: (response: { data: MessageResponse }) => response.data,
        invalidatesTags: ['Auth'],
      }),

      // Change email
      changeEmail: build.mutation<MessageResponse, ChangeEmailRequest>({
        query: (body: ChangeEmailRequest) => ({
          url: '/auth/change-email',
          method: 'POST',
          body,
        }),
        transformResponse: (response: { data: MessageResponse }) => response.data,
      }),

      // Verify email change
      verifyEmailChange: build.mutation<LoginResponse, VerifyEmailChangeRequest>({
        query: (body: VerifyEmailChangeRequest) => ({
          url: '/auth/verify-email-change',
          method: 'POST',
          body,
        }),
        transformResponse: (response: { data: LoginResponse }) => response.data,
        invalidatesTags: ['User'],
      }),

      // Cancel email change
      cancelEmailChange: build.mutation<MessageResponse, CancelEmailChangeRequest>({
        query: (body: CancelEmailChangeRequest) => ({
          url: '/auth/cancel-email-change',
          method: 'POST',
          body,
        }),
        transformResponse: (response: { data: MessageResponse }) => response.data,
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
  useResetPasswordMutation,
  useChangePasswordMutation,
  useChangeEmailMutation,
  useVerifyEmailChangeMutation,
  useCancelEmailChangeMutation,
} = authApi;
