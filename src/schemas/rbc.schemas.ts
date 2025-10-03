import { z } from 'zod';
import { commonValidators } from './common.validators';

// Base ability schema
export const AbilitySchema = z.object({
  action: commonValidators.action(),
  subject: commonValidators.subject(),
  conditions: commonValidators.conditions(),
  fields: commonValidators.fields(),
  inverted: commonValidators.inverted(),
});

// Base role fields
const baseRoleFields = {
  name: commonValidators.roleName(),
  displayName: commonValidators.displayName(),
  description: commonValidators.optionalString(),
  abilities: commonValidators.optionalArray(AbilitySchema),
  isSystem: z.boolean().optional(),
};

// Role schemas
export const CreateRoleSchema = z.object(baseRoleFields);

export const UpdateRoleSchema = z.object({
  name: commonValidators.roleName().optional(),
  displayName: commonValidators.displayName().optional(),
  description: commonValidators.optionalString(),
  abilities: commonValidators.optionalArray(AbilitySchema),
  isSystem: z.boolean().optional(),
});

// User role/ability management schemas
export const AssignRoleSchema = z.object({
  userId: commonValidators.userId(),
  roleId: commonValidators.roleId(),
});

export const GrantAbilitySchema = z.object({
  userId: commonValidators.userId(),
  action: commonValidators.action(),
  subject: commonValidators.subject(),
  conditions: commonValidators.conditions(),
  fields: commonValidators.fields(),
  inverted: commonValidators.inverted(),
});

export const GrantRoleAbilitySchema = z.object({
  roleId: commonValidators.roleId(),
  action: commonValidators.action(),
  subject: commonValidators.subject(),
  conditions: commonValidators.conditions(),
  fields: commonValidators.fields(),
  inverted: commonValidators.inverted(),
});

// Permission check schemas
const basePermissionCheckFields = {
  action: commonValidators.action(),
  subject: commonValidators.subject(),
};

export const PermissionCheckSchema = z.object(basePermissionCheckFields);

export const CheckPermissionsSchema = z.object({
  userId: commonValidators.userId(),
  checks: commonValidators.requiredArray(
    PermissionCheckSchema,
    1,
    'At least one permission check is required'
  ),
});

export const CheckMyPermissionSchema = z.object(basePermissionCheckFields);

// Types inferred from schemas
export type CreateRoleFormData = z.infer<typeof CreateRoleSchema>;
export type UpdateRoleFormData = z.infer<typeof UpdateRoleSchema>;
export type AssignRoleFormData = z.infer<typeof AssignRoleSchema>;
export type GrantAbilityFormData = z.infer<typeof GrantAbilitySchema>;
export type GrantRoleAbilityFormData = z.infer<typeof GrantRoleAbilitySchema>;
export type CheckPermissionsFormData = z.infer<typeof CheckPermissionsSchema>;
export type CheckMyPermissionFormData = z.infer<typeof CheckMyPermissionSchema>;
