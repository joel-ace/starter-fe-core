import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  useCreateRoleMutation,
  useUpdateRoleMutation,
  useAssignRoleMutation,
  useSetDirectAbilitiesMutation,
} from '../../api/rbcApi';
import {
  CreateRoleSchema,
  UpdateRoleSchema,
  AssignRoleSchema,
  GrantAbilitySchema,
} from '../../schemas/rbc.schemas';
import { createFormHook } from './createFormHook';
import type { RoleWithAbilities } from '../../types/rbc.types';
import type { z } from 'zod';

// Form hook for creating new roles
export const useCreateRoleForm = createFormHook(CreateRoleSchema, useCreateRoleMutation, {
  displayName: '',
  description: '',
  abilityIds: [],
});

// Form hook for editing role display name and description
export const useRoleInfoForm = (roleId: string, onCancel?: () => void) => {
  return createFormHook(
    UpdateRoleSchema,
    useUpdateRoleMutation,
    { displayName: '', description: '' },
    { transform: (data) => ({ id: roleId, body: data }), onCancel },
  )();
};

export const useUpdateRoleForm = (role?: Partial<RoleWithAbilities> | null, onCancel?: () => void) => {
  type FormData = z.infer<typeof UpdateRoleSchema>;
  const [mutation, { isLoading, error }] = useUpdateRoleMutation();

  const form = useForm<FormData>({
    resolver: zodResolver(UpdateRoleSchema),
    defaultValues: {
      abilityIds: [],
      displayName: '',
      description: '',
    },
  });

  useEffect(() => {
    if (!role) return;
    form.reset({
      abilityIds: role.abilities?.map((a) => a.id as string).filter(Boolean) ?? [],
      displayName: role.displayName ?? '',
      description: role.description ?? '',
    });
  }, [role?.id]);

  const onSubmit = form.handleSubmit(async (data: FormData) => {
    try {
      await mutation({ id: role?.id ?? '', body: data }).unwrap();
      form.reset(data);
    } catch (err) {
      console.error('Form submission failed:', err);
      throw err;
    }
  });

  const handleCancel = () => {
    form.reset(form.formState.defaultValues as FormData);
    onCancel?.();
  };

  return { ...form, form, onSubmit, onCancel: handleCancel, isLoading, error };
};

// Form hook for assigning roles to users
export const useAssignRoleForm = createFormHook(AssignRoleSchema, useAssignRoleMutation, {
  userId: '',
  roleId: '',
});

// Form hook for setting direct abilities for a user (full replacement)
export const useSetDirectAbilitiesForm = createFormHook(GrantAbilitySchema, useSetDirectAbilitiesMutation, {
  userId: '',
  abilityIds: [],
});
