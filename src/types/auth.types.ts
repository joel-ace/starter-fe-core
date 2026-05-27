// Auth type definitions
import { User } from './user.types';

// API Responses
export interface LoginResponse {
  user: User;
}

export interface GetCurrentUserResponse {
  user: User;
}

export interface RefreshTokenResponse {
  message: string;
}

export interface MessageResponse {
  message: string;
}

export interface ChangeEmailResponse {
  message: string;
  expiresAt: string;
}

// Request types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  password: string;
  confirmPassword: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface ChangeEmailRequest {
  currentPassword: string;
  newEmail: string;
}

export interface VerifyEmailChangeRequest {
  token: string;
}

export interface CancelEmailChangeRequest {
  token: string;
}

export interface ResendVerificationEmailRequest {
  email: string;
}
