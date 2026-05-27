import { z } from 'zod';
import { commonValidators } from './common.validators';

// Role schemas
export const CreateRoleSchema = z.object({
  displayName: commonValidators.displayName(),
  description: commonValidators.optionalString(),
  abilityIds: z.array(z.string().min(1)).optional(),
});

export const UpdateRoleSchema = z.object({
  displayName: commonValidators.displayName().optional(),
  description: commonValidators.optionalString(),
  abilityIds: z.array(z.string().min(1)).optional(),
  isSystem: z.boolean().optional(),
});

// User role/ability management schemas
export const AssignRoleSchema = z.object({
  userId: commonValidators.userId(),
  roleId: commonValidators.roleId(),
});

export const GrantAbilitySchema = z.object({
  userId: commonValidators.userId(),
  abilityIds: z.array(z.string().min(1)),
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

// Shared form inputs — the fields common to both create and update forms.
// Explicitly defined (not derived from UpdateRoleSchema) to exclude admin-only
// fields like isSystem that only the update schema carries.
export type RoleFormInputs = {
  displayName?: string;
  description?: string;
  abilityIds?: string[];
};

// Types inferred from schemas
export type CreateRoleFormData = z.infer<typeof CreateRoleSchema>;
export type UpdateRoleFormData = z.infer<typeof UpdateRoleSchema>;
export type AssignRoleFormData = z.infer<typeof AssignRoleSchema>;
export type GrantAbilityFormData = z.infer<typeof GrantAbilitySchema>;
// abilityIds is intentionally an empty array as a valid default (no required minimum)
export type CheckPermissionsFormData = z.infer<typeof CheckPermissionsSchema>;
export type CheckMyPermissionFormData = z.infer<typeof CheckMyPermissionSchema>;
