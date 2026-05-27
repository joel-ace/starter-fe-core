import { api } from './apiInstance';
import type {
  CreateUserRequest,
  UpdateUserRequest,
  User,
  GetUsersResponse,
  GetUsersParams,
} from '../types/user.types';
import type { GetCurrentUserResponse, MessageResponse } from '../types/auth.types';
import { unwrapApiResponse } from './apiHelpers';

const buildGetUsersUrl = (params: GetUsersParams): string => {
  const query = new URLSearchParams();
  query.set('page', String(params.page ?? 1));
  query.set('limit', String(params.limit ?? 10));
  if (params.search) query.set('search', params.search);
  if (params.roleId) query.set('roleId', params.roleId);
  if (params.status) query.set('status', params.status);
  if (params.sortBy) query.set('sortBy', params.sortBy);
  if (params.sortOrder) query.set('sortOrder', params.sortOrder);
  return `/users?${query.toString()}`;
};

export const usersApi = api.injectEndpoints({
  endpoints: (build) => ({
      // Register new user
      register: build.mutation<MessageResponse, CreateUserRequest>({
        query: (body: CreateUserRequest) => ({
          url: '/users/register',
          method: 'POST',
          body,
        }),
        transformResponse: unwrapApiResponse,
        invalidatesTags: [{ type: 'User', id: 'LIST' }] as const,
      }),

      // Get current user (me)
      getCurrentUser: build.query<GetCurrentUserResponse, void>({
        query: () => '/users/me',
        transformResponse: unwrapApiResponse,
        providesTags: [{ type: 'User', id: 'me' }],
      }),

      // Get user by ID
      getUserById: build.query<User, string>({
        query: (id: string) => `/users/${id}`,
        transformResponse: unwrapApiResponse,
        providesTags: (_result, _error, id) => [{ type: 'User', id }],
      }),

      // Get all users (paginated, with optional search and sort)
      getUsers: build.query<GetUsersResponse, GetUsersParams>({
        query: (params) => buildGetUsersUrl(params),
        transformResponse: unwrapApiResponse,
        providesTags: [{ type: 'User', id: 'LIST' }],
      }),

      // Update user
      updateUser: build.mutation<User, { id: string; body: UpdateUserRequest }>({
        query: ({ id, body }) => ({
          url: `/users/${id}`,
          method: 'PATCH',
          body,
        }),
        transformResponse: unwrapApiResponse,
        async onQueryStarted({ id }, { dispatch, queryFulfilled, getState }) {
          try {
            const { data: updated } = await queryFulfilled;
            const queries = (getState() as { api: { queries: Record<string, { endpointName?: string; originalArgs?: unknown }> } }).api.queries;
            for (const key of Object.keys(queries)) {
              if (queries[key]?.endpointName !== 'getUsers') continue;
              dispatch(
                usersApi.util.updateQueryData('getUsers', queries[key].originalArgs as GetUsersParams, (draft) => {
                  const idx = draft.data.findIndex((u) => u.id === id);
                  if (idx !== -1) draft.data[idx] = updated;
                })
              );
            }
          } catch {}
        },
      }),

      // Delete user
      deleteUser: build.mutation<MessageResponse, string>({
        query: (id: string) => ({
          url: `/users/${id}`,
          method: 'DELETE',
        }),
        transformResponse: unwrapApiResponse,
        async onQueryStarted(id, { dispatch, queryFulfilled, getState }) {
          try {
            await queryFulfilled;
            const queries = (getState() as { api: { queries: Record<string, { endpointName?: string; originalArgs?: unknown }> } }).api.queries;
            for (const key of Object.keys(queries)) {
              if (queries[key]?.endpointName !== 'getUsers') continue;
              dispatch(
                usersApi.util.updateQueryData('getUsers', queries[key].originalArgs as GetUsersParams, (draft) => {
                  const idx = draft.data.findIndex((u) => u.id === id);
                  if (idx !== -1) {
                    draft.data.splice(idx, 1);
                    draft.meta.totalItems -= 1;
                  }
                })
              );
            }
          } catch {}
        },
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
