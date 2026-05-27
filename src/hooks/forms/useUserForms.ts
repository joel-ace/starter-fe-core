import { useCallback, useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRegisterMutation, useUpdateUserMutation } from '../../api/usersApi';
import { useAppSelector } from '../store.hooks';
import {
  RegisterSchema,
  UpdateProfileSchema,
  AddUserSchema,
  UpdateUserInfoSchema,
} from '../../schemas/user.schemas';
import type { UpdateUserInfoFormData } from '../../schemas/user.schemas';
import { createFormHook } from './createFormHook';
import type { User } from '../../types/user.types';
import { getRoleAbilityIds } from '../../utils/rbc.utils';
import { SystemRole } from '../../types/rbc.types';
import { useAssignableRoles } from '../useUsers';

// Form hook for new user registration (self-service)
export function useRegisterForm() {
  const formHook = createFormHook(RegisterSchema, useRegisterMutation, {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  })();

  return {
    ...formHook,
    data: null,
  };
}

// Form hook for admin-driven user creation
export const useAddUserForm = createFormHook(AddUserSchema, useRegisterMutation, {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  abilityIds: [],
});

/**
 * Encapsulates the role-selection and ability-merge state shared by the
 * "Add User" form wherever it is rendered (sheet or full-page).
 *
 * Returns:
 * - selectedRoleId / setSelectedRoleId — drives the UserRoleSelector
 * - handleRoleChange — merges old-role abilities out, new-role abilities in,
 *   preserving any manually-added overrides
 * - the full form hook result from useAddUserForm
 */
export function useAddUserFormWithRole() {
  const { roles } = useAssignableRoles();
  const [selectedRoleId, setSelectedRoleId] = useState('');

  const formHookResult = useAddUserForm();
  const { form } = formHookResult;

  const prevRoleIdRef = useRef<string>('');
  const formRef = useRef(form);
  formRef.current = form;

  useEffect(() => {
    if (roles.length > 0 && !selectedRoleId) {
      const defaultRole = roles.find((r) => r.name === SystemRole.USER) ?? roles[0]!;
      setSelectedRoleId(defaultRole.id);
      prevRoleIdRef.current = defaultRole.id;
      formRef.current.setValue('abilityIds', getRoleAbilityIds(defaultRole), { shouldDirty: false });
    }
  }, [roles, selectedRoleId]);

  const handleRoleChange = useCallback((roleId: string) => {
    const prevRole = roles.find((r) => r.id === prevRoleIdRef.current);
    const nextRole = roles.find((r) => r.id === roleId);
    const prevRoleIds = getRoleAbilityIds(prevRole);
    const nextRoleIds = getRoleAbilityIds(nextRole);

    const current: string[] = formRef.current.getValues('abilityIds') ?? [];
    const extras = current.filter((id) => !prevRoleIds.includes(id));
    const next = [...new Set([...nextRoleIds, ...extras])];

    setSelectedRoleId(roleId);
    prevRoleIdRef.current = roleId;
    formRef.current.setValue('abilityIds', next, { shouldDirty: true });
  }, [roles]);

  return {
    ...formHookResult,
    roles,
    selectedRoleId,
    handleRoleChange,
  };
}

// Form hook for editing a user's name fields (admin or self)
export const useUpdateUserInfoForm = (user?: User | null, onCancel?: () => void) => {
  const [mutation, { isLoading, error }] = useUpdateUserMutation();

  const form = useForm<UpdateUserInfoFormData>({
    resolver: zodResolver(UpdateUserInfoSchema),
    defaultValues: { firstName: '', lastName: '' },
  });

  useEffect(() => {
    if (!user) return;
    form.reset({ firstName: user.firstName, lastName: user.lastName });
  }, [user?.id]);

  const onSubmit = form.handleSubmit(async (data) => {
    if (!user) return;
    try {
      await mutation({ id: user.id, body: data }).unwrap();
      form.reset(data);
    } catch (err) {
      throw err;
    }
  });

  const handleCancel = () => {
    form.reset(form.formState.defaultValues as UpdateUserInfoFormData);
    onCancel?.();
  };

  return { ...form, form, onSubmit, onCancel: handleCancel, isLoading, error };
};

// Form hook for updating current user profile
export function useUpdateProfileForm() {
  const currentUser = useAppSelector((state) => state.user.currentUser);

  const formHook = createFormHook(
    UpdateProfileSchema,
    useUpdateUserMutation,
    {
      firstName: currentUser?.firstName || '',
      lastName: currentUser?.lastName || '',
      email: currentUser?.email || '',
    },
    {
      transform: (data) => ({
        id: currentUser?.id || '',
        body: data,
      }),
    }
  )();

  return {
    ...formHook,
    data: currentUser,
  };
}
