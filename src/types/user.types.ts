// User type definitions
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  fullName: string;
  isActive: boolean;
  emailVerified: boolean | null;
  createdAt?: string;
  updatedAt?: string;
}

// Request types
export interface CreateUserRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface UpdateUserRequest {
  firstName: string;
  lastName: string;
}
