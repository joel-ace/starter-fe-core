import { useMemo } from 'react';
import { useGetUsersQuery, useGetUserByIdQuery } from '../api/usersApi';
import type { GetUsersParams } from '../types/user.types';
import { useRoles, useUserRoleState } from './useRbc';
import { selectCurrentUserId } from '../state/selectors';
import { useAppSelector } from './store.hooks';
import { SystemRole } from '../types/rbc.types';

export function useUsers(params: GetUsersParams = {}) {
  const { data, isLoading, error, isFetching } = useGetUsersQuery(params);

  return {
    users: data?.data ?? [],
    meta: data?.meta ?? null,
    isLoading,
    isFetching,
    error,
  };
}

export function useUser(userId: string) {
  const { data, isLoading, error } = useGetUserByIdQuery(userId, {
    skip: !userId,
  });

  return { user: data ?? null, isLoading, error };
}

export function useAssignableRoles() {
  const { roles, isLoading: rolesLoading } = useRoles();
  const currentUserId = useAppSelector(selectCurrentUserId);
  const { role: currentUserRole, isLoading: roleLoading } = useUserRoleState(currentUserId ?? '');

  const isSuperAdmin = currentUserRole?.name === SystemRole.SUPER_ADMIN;

  const assignableRoles = useMemo(
    () => (isSuperAdmin ? roles : roles.filter((r) => r.name !== SystemRole.SUPER_ADMIN)),
    [roles, isSuperAdmin],
  );

  return {
    roles: assignableRoles,
    isLoading: rolesLoading || roleLoading,
  };
}
