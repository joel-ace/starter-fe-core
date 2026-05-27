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

export interface PaginationMeta {
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface GetUsersResponse {
  data: User[];
  meta: PaginationMeta;
}

export interface GetUsersParams {
  page?: number;
  limit?: number;
  search?: string;
  roleId?: string;
  status?: 'active' | 'invited' | 'inactive';
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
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
