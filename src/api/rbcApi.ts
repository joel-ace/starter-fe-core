import { api } from './apiInstance';
import type {
  CreateRoleRequest,
  CreateRoleResponse,
  UpdateRoleRequest,
  GetRoleResponse,
  AssignRoleRequest,
  GrantAbilityRequest,
  GrantAbilityResponse,
  CheckPermissionsRequest,
  CheckPermissionsResponse,
  CheckMyPermissionRequest,
  CheckMyPermissionResponse,
  GetUserAbilitiesResponse,
  GetUserRoleResponse,
  RbcMessageResponse,
  RbcMetadata,
  GetAbilitiesBySubjectResponse,
  RoleWithAbilities,
} from '../types/rbc.types';

export const rbcApi = api.injectEndpoints({
  endpoints: (build) => ({
    // ==================== Role Management ====================

    // Create a new role
    createRole: build.mutation<CreateRoleResponse, CreateRoleRequest>({
      query: (body: CreateRoleRequest) => ({
        url: '/roles',
        method: 'POST',
        body,
      }),
      transformResponse: (response: { data: CreateRoleResponse }) => response.data,
      invalidatesTags: ['Role'],
    }),

    // Get all roles
    getAllRoles: build.query<RoleWithAbilities[], void>({
      query: () => '/roles',
      transformResponse: (response: { data: RoleWithAbilities[] }) => response.data,
      providesTags: ['Role'],
    }),

    // Get role by ID
    getRoleById: build.query<GetRoleResponse, string>({
      query: (id: string) => `/roles/${id}`,
      transformResponse: (response: { data: GetRoleResponse }) => response.data,
      providesTags: ['Role'],
    }),

    // Update role
    updateRole: build.mutation<GetRoleResponse, { id: string; body: UpdateRoleRequest }>({
      query: ({ id, body }) => ({
        url: `/roles/${id}`,
        method: 'PATCH',
        body,
      }),
      transformResponse: (response: { data: GetRoleResponse }) => response.data,
      invalidatesTags: ['Role'],
    }),

    // Delete role
    deleteRole: build.mutation<RbcMessageResponse, string>({
      query: (id: string) => ({
        url: `/roles/${id}`,
        method: 'DELETE',
      }),
      transformResponse: (response: { data: RbcMessageResponse }) => response.data,
      invalidatesTags: ['Role'],
    }),

    // ==================== Metadata ====================

    // Get RBC metadata (abilities, subjects, actions)
    getRbcMetadata: build.query<RbcMetadata, void>({
      query: () => '/roles/metadata',
      transformResponse: (response: { data: RbcMetadata }) => response.data,
      providesTags: ['Role'],
    }),

    // Get abilities by subject
    getAbilitiesBySubject: build.query<GetAbilitiesBySubjectResponse, string>({
      query: (subject: string) => `/roles/subjects/${subject}`,
      transformResponse: (response: { data: GetAbilitiesBySubjectResponse }) => response.data,
      providesTags: ['Role'],
    }),

    // ==================== User Role Assignment ====================

    // Assign role to user
    assignRole: build.mutation<RbcMessageResponse, AssignRoleRequest>({
      query: (body: AssignRoleRequest) => ({
        url: '/roles/users/assign-role',
        method: 'POST',
        body,
      }),
      transformResponse: (response: { data: RbcMessageResponse }) => response.data,
      invalidatesTags: (_result, _error, { userId }) => [
        { type: 'User', id: userId },
        { type: 'User', id: 'LIST' },
        'Role',
      ],
    }),

    // Remove role from user
    removeRole: build.mutation<RbcMessageResponse, string>({
      query: (userId: string) => ({
        url: `/roles/users/${userId}/remove-role`,
        method: 'POST',
      }),
      transformResponse: (response: { data: RbcMessageResponse }) => response.data,
      invalidatesTags: (_result, _error, userId) => [
        { type: 'User', id: userId },
        { type: 'User', id: 'LIST' },
        'Role',
      ],
    }),

    // Get user role
    getUserRole: build.query<GetUserRoleResponse, string>({
      query: (userId: string) => `/roles/users/${userId}/role`,
      transformResponse: (response: { data: GetUserRoleResponse }) => response.data,
      providesTags: (_result, _error, userId) => [
        { type: 'User', id: userId },
        'Role',
      ],
    }),

    // ==================== User Abilities ====================

    // Grant direct ability to user
    grantDirectAbility: build.mutation<GrantAbilityResponse, GrantAbilityRequest>({
      query: (body: GrantAbilityRequest) => ({
        url: '/roles/users/grant-ability',
        method: 'POST',
        body,
      }),
      transformResponse: (response: { data: GrantAbilityResponse }) => response.data,
      invalidatesTags: (_result, _error, { userId }) => [
        { type: 'User', id: userId },
        { type: 'User', id: 'LIST' },
      ],
    }),

    // Revoke direct ability from user
    revokeDirectAbility: build.mutation<RbcMessageResponse, { userId: string; abilityId: string }>({
      query: ({ userId, abilityId }) => ({
        url: `/roles/users/${userId}/abilities/${abilityId}`,
        method: 'DELETE',
      }),
      transformResponse: (response: { data: RbcMessageResponse }) => response.data,
      invalidatesTags: (_result, _error, { userId }) => [
        { type: 'User', id: userId },
        { type: 'User', id: 'LIST' },
      ],
    }),

    // Get user abilities
    getUserAbilities: build.query<GetUserAbilitiesResponse, { userId: string; format?: 'simple' | 'full' }>({
      query: ({ userId, format = 'full' }) => `/roles/users/${userId}/abilities?format=${format}`,
      transformResponse: (response: { data: GetUserAbilitiesResponse }) => response.data,
      providesTags: (_result, _error, { userId }) => [{ type: 'User', id: userId }],
      keepUnusedDataFor: 0,
    }),

    // ==================== Permission Checks ====================

    // Check multiple permissions for a user
    checkPermissions: build.mutation<CheckPermissionsResponse, CheckPermissionsRequest>({
      query: (body: CheckPermissionsRequest) => ({
        url: '/roles/check-permissions',
        method: 'POST',
        body,
      }),
      transformResponse: (response: { data: CheckPermissionsResponse }) => response.data,
    }),

    // Check my permission (current user)
    checkMyPermission: build.query<CheckMyPermissionResponse, CheckMyPermissionRequest>({
      query: ({ action, subject }) => `/roles/me/permissions?action=${action}&subject=${subject}`,
      transformResponse: (response: { data: CheckMyPermissionResponse }) => response.data,
    }),
  }),
});

// Add Role tag to the API
declare module './apiInstance' {
  interface ApiTags {
    Role: 'Role';
  }
}

export const {
  // Role management
  useCreateRoleMutation,
  useGetAllRolesQuery,
  useGetRoleByIdQuery,
  useUpdateRoleMutation,
  useDeleteRoleMutation,

  // Metadata
  useGetRbcMetadataQuery,
  useGetAbilitiesBySubjectQuery,

  // User role assignment
  useAssignRoleMutation,
  useRemoveRoleMutation,
  useGetUserRoleQuery,

  // User abilities
  useGrantDirectAbilityMutation,
  useRevokeDirectAbilityMutation,
  useGetUserAbilitiesQuery,

  // Permission checks
  useCheckPermissionsMutation,
  useCheckMyPermissionQuery,
} = rbcApi;
