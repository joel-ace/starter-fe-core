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
  RoleWithAbilities,
} from '../types/rbc.types';
import { unwrapApiResponse } from './apiHelpers';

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
      transformResponse: unwrapApiResponse,
      invalidatesTags: [{ type: 'Role' as const, id: 'LIST' }],
    }),

    // Get all roles
    getAllRoles: build.query<RoleWithAbilities[], void>({
      query: () => '/roles',
      transformResponse: unwrapApiResponse,
      providesTags: (result) =>
        result
          ? [
              ...result.map((role) => ({ type: 'Role' as const, id: role.id })),
              { type: 'Role' as const, id: 'LIST' },
            ]
          : [{ type: 'Role' as const, id: 'LIST' }],
    }),

    // Get role by ID
    getRoleById: build.query<GetRoleResponse, string>({
      query: (id: string) => `/roles/${id}`,
      transformResponse: unwrapApiResponse,
      providesTags: (_result, _error, id) => [{ type: 'Role' as const, id }],
    }),

    // Update role
    updateRole: build.mutation<GetRoleResponse, { id: string; body: UpdateRoleRequest }>({
      query: ({ id, body }) => ({
        url: `/roles/${id}`,
        method: 'PATCH',
        body,
      }),
      transformResponse: unwrapApiResponse,
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Role' as const, id },
        { type: 'Role' as const, id: 'LIST' },
      ],
    }),

    // Delete role
    deleteRole: build.mutation<RbcMessageResponse, string>({
      query: (id: string) => ({
        url: `/roles/${id}`,
        method: 'DELETE',
      }),
      transformResponse: unwrapApiResponse,
      invalidatesTags: (_result, _error, id) => [
        { type: 'Role' as const, id },
        { type: 'Role' as const, id: 'LIST' },
      ],
    }),

    // ==================== Metadata ====================

    // Get RBC metadata (abilities, subjects, actions)
    getRbcMetadata: build.query<RbcMetadata, void>({
      query: () => '/roles/metadata',
      transformResponse: unwrapApiResponse,
      providesTags: [{ type: 'Role' as const, id: 'METADATA' }],
    }),

    // ==================== User Role Assignment ====================

    // Assign role to user
    assignRole: build.mutation<RbcMessageResponse, AssignRoleRequest>({
      query: (body: AssignRoleRequest) => ({
        url: '/roles/users/assign-role',
        method: 'POST',
        body,
      }),
      transformResponse: unwrapApiResponse,
      invalidatesTags: (_result, _error, { userId }) => [
        { type: 'User', id: userId },
        { type: 'User', id: 'LIST' },
      ],
    }),

    // Remove role from user
    removeRole: build.mutation<RbcMessageResponse, string>({
      query: (userId: string) => ({
        url: `/roles/users/${userId}/remove-role`,
        method: 'POST',
      }),
      transformResponse: unwrapApiResponse,
      invalidatesTags: (_result, _error, userId) => [
        { type: 'User', id: userId },
        { type: 'User', id: 'LIST' },
      ],
    }),

    // Get user role
    getUserRole: build.query<GetUserRoleResponse, string>({
      query: (userId: string) => `/roles/users/${userId}/role`,
      transformResponse: unwrapApiResponse,
      providesTags: (_result, _error, userId) => [{ type: 'User', id: userId }],
    }),

    // ==================== User Abilities ====================

    // Grant direct ability to user
    grantDirectAbility: build.mutation<GrantAbilityResponse, GrantAbilityRequest>({
      query: (body: GrantAbilityRequest) => ({
        url: '/roles/users/grant-ability',
        method: 'POST',
        body,
      }),
      transformResponse: unwrapApiResponse,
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
      transformResponse: unwrapApiResponse,
      invalidatesTags: (_result, _error, { userId }) => [
        { type: 'User', id: userId },
        { type: 'User', id: 'LIST' },
      ],
    }),

    // Get user abilities
    getUserAbilities: build.query<GetUserAbilitiesResponse, { userId: string; format?: 'simple' | 'full' }>({
      query: ({ userId, format = 'full' }) => `/roles/users/${userId}/abilities?format=${format}`,
      transformResponse: unwrapApiResponse,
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
      transformResponse: unwrapApiResponse,
    }),

    // Check my permission (current user)
    checkMyPermission: build.query<CheckMyPermissionResponse, CheckMyPermissionRequest>({
      query: ({ action, subject }) => `/roles/me/permissions?action=${action}&subject=${subject}`,
      transformResponse: unwrapApiResponse,
    }),

    // ==================== Role Abilities ====================

    // Grant ability to role
    grantRoleAbility: build.mutation<GrantAbilityResponse, Omit<GrantAbilityRequest, 'userId'> & { roleId: string }>({
      query: ({ roleId, ...body }) => ({
        url: `/roles/${roleId}/grant-ability`,
        method: 'POST',
        body,
      }),
      transformResponse: unwrapApiResponse,
      invalidatesTags: (_result, _error, { roleId }) => [{ type: 'Role' as const, id: roleId }],
    }),

    // Revoke ability from role
    revokeRoleAbility: build.mutation<RbcMessageResponse, { roleId: string; abilityId: string }>({
      query: ({ roleId, abilityId }) => ({
        url: `/roles/${roleId}/abilities/${abilityId}`,
        method: 'DELETE',
      }),
      transformResponse: unwrapApiResponse,
      invalidatesTags: (_result, _error, { roleId }) => [{ type: 'Role' as const, id: roleId }],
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

  // Role abilities
  useGrantRoleAbilityMutation,
  useRevokeRoleAbilityMutation,
} = rbcApi;
