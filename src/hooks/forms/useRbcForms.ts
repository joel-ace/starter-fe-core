import {
  useCreateRoleMutation,
  useUpdateRoleMutation,
  useAssignRoleMutation,
  useGrantDirectAbilityMutation,
} from '../../api/rbcApi';
import {
  CreateRoleSchema,
  UpdateRoleSchema,
  AssignRoleSchema,
  GrantAbilitySchema,
} from '../../schemas/rbc.schemas';
import { createFormHook } from './createFormHook';
import type { RoleWithAbilities } from '../../types/rbc.types';

// Form hook for creating new roles with abilities
export const useCreateRoleForm = createFormHook(CreateRoleSchema, useCreateRoleMutation, {
  name: '',
  displayName: '',
  description: '',
  abilities: [],
  isSystem: false,
});

// Form hook for updating existing role details and abilities
export function useUpdateRoleForm(roleId: string, initialData?: RoleWithAbilities) {
  return createFormHook(
    UpdateRoleSchema,
    useUpdateRoleMutation,
    initialData || {
      name: '',
      displayName: '',
      description: '',
      abilities: [],
      isSystem: false,
    },
    {
      transform: (data) => ({ id: roleId, body: data }),
    }
  )();
}

// Form hook for assigning roles to users
export const useAssignRoleForm = createFormHook(AssignRoleSchema, useAssignRoleMutation, {
  userId: '',
  roleId: '',
});

// Form hook for granting direct abilities to users
export const useGrantAbilityForm = createFormHook(GrantAbilitySchema, useGrantDirectAbilityMutation, {
  userId: '',
  action: '',
  subject: '',
  conditions: undefined,
  fields: undefined,
  inverted: false,
});
