import { z } from 'zod';
import { commonValidators } from './common.validators';

const nameField = (label: string) =>
  z.string().min(1, `${label} is required`).max(50, `${label} must be less than 50 characters`);

export const RegisterSchema = z.object({
  firstName: nameField('First name'),
  lastName: nameField('Last name'),
  email: commonValidators.requiredEmail(),
  password: commonValidators.password(),
});

// Used by admin "Add User" form — same shape as register but kept separate
// so it can evolve independently (e.g. adding roleId when backend supports it).
export const AddUserSchema = z.object({
  firstName: nameField('First name'),
  lastName: nameField('Last name'),
  email: commonValidators.requiredEmail(),
  password: commonValidators.password(),
  abilityIds: z.array(z.string().min(1)).optional(),
});

export const UpdateUserInfoSchema = z.object({
  firstName: nameField('First name'),
  lastName: nameField('Last name'),
});

export const UpdateProfileSchema = z.object({
  firstName: nameField('First name'),
  lastName: nameField('Last name'),
  email: commonValidators.requiredEmail(),
});

export type AddUserFormData = z.infer<typeof AddUserSchema>;
export type UpdateUserInfoFormData = z.infer<typeof UpdateUserInfoSchema>;
