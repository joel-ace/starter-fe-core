import { api } from './apiInstance';
import type {
  CreateUserRequest,
  UpdateUserRequest,
  User,
} from '../types/user.types';
import type { GetCurrentUserResponse, MessageResponse } from '../types/auth.types';

export const usersApi = api.injectEndpoints({
  endpoints: (build) => ({
      // Register new user
      register: build.mutation<MessageResponse, CreateUserRequest>({
        query: (body: CreateUserRequest) => ({
          url: '/users/register',
          method: 'POST',
          body,
        }),
        transformResponse: (response: { data: MessageResponse }) => response.data,
      }),

      // Get current user (me)
      getCurrentUser: build.query<GetCurrentUserResponse, void>({
        query: () => '/users/me',
        transformResponse: (response: { data: GetCurrentUserResponse }) => response.data,
        providesTags: [{ type: 'User', id: 'me' }],
      }),

      // Get user by ID
      getUserById: build.query<User, string>({
        query: (id: string) => `/users/${id}`,
        transformResponse: (response: { data: User }) => response.data,
        providesTags: (_result, _error, id) => [{ type: 'User', id }],
      }),

      // Get all users (paginated)
      getUsers: build.query<{ data: User[]; total: number }, { page?: number; limit?: number }>({
        query: ({ page = 1, limit = 10 }) => `/users?page=${page}&limit=${limit}`,
        transformResponse: (response: { data: { data: User[]; total: number } }) => response.data,
        providesTags: [{ type: 'User', id: 'LIST' }],
      }),

      // Update user
      updateUser: build.mutation<User, { id: string; body: UpdateUserRequest }>({
        query: ({ id, body }) => ({
          url: `/users/${id}`,
          method: 'PATCH',
          body,
        }),
        transformResponse: (response: { data: User }) => response.data,
        invalidatesTags: (_result, _error, { id }) => [
          { type: 'User', id },
          { type: 'User', id: 'me' },
          { type: 'User', id: 'LIST' },
        ],
      }),

      // Delete user
      deleteUser: build.mutation<MessageResponse, string>({
        query: (id: string) => ({
          url: `/users/${id}`,
          method: 'DELETE',
        }),
        transformResponse: (response: { data: MessageResponse }) => response.data,
        invalidatesTags: (_result, _error, id) => [
          { type: 'User', id },
          { type: 'User', id: 'LIST' },
        ],
      }),
  }),
});

export const {
  useRegisterMutation,
  useGetCurrentUserQuery,
  useGetUserByIdQuery,
  useGetUsersQuery,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = usersApi;
