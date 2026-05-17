import { z } from 'zod';

/**
 * Common Zod validators used across all schemas
 * This ensures DRY principles and consistent validation throughout the app
 */

export const commonValidators = {
  // Generic validators
  requiredString: (fieldName: string) => z.string().min(1, `${fieldName} is required`),
  optionalString: () => z.string().optional(),
  requiredEmail: () => z.string().min(1, 'Email is required').email('Invalid email address'),

  // ID validators
  userId: () => z.string().min(1, 'User ID is required'),
  roleId: () => z.string().min(1, 'Role ID is required'),
  abilityId: () => z.string().min(1, 'Ability ID is required'),

  // Name validators
  roleName: () =>
    z
      .string()
      .min(1, 'Role name is required')
      .regex(/^[a-z_]+$/, 'Role name must be lowercase letters and underscores only'),
  displayName: () => z.string().min(1, 'Display name is required'),

  // Password validators
  password: () =>
    z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
      .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
      .regex(/[0-9]/, 'Password must contain at least one number'),
  currentPassword: () => z.string().min(1, 'Current password is required'),
  confirmPassword: () => z.string().min(1, 'Please confirm your password'),

  // RBC-specific validators
  action: () => z.string().min(1, 'Action is required'),
  subject: () => z.string().min(1, 'Subject is required'),
  conditions: () => z.record(z.unknown()).optional(),
  fields: () => z.array(z.string()).optional(),
  inverted: () => z.boolean().optional(),

  // Array validators
  requiredArray: <T extends z.ZodTypeAny>(itemSchema: T, minLength: number, message: string) =>
    z.array(itemSchema).min(minLength, message),
  optionalArray: <T extends z.ZodTypeAny>(itemSchema: T) => z.array(itemSchema).optional(),
};

/**
 * Common refinements for password matching
 */
export const passwordMatchRefinement = (
  schema: z.ZodObject<z.ZodRawShape>,
  passwordField: string = 'password',
  confirmField: string = 'confirmPassword'
) =>
  schema.refine((data) => data[passwordField] === data[confirmField], {
    message: 'Passwords do not match',
    path: [confirmField],
  });
