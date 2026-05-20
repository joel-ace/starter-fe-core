import { useCallback, useMemo } from 'react';
import { useGetUserAbilitiesQuery, useCheckMyPermissionQuery } from '../api/rbcApi';
import type { Ability } from '../types/rbc.types';
import { MANAGE_ALL, CURRENT_USER_ID } from '../constants';

type PermissionMap = { grants: Set<string>; denials: Set<string> };

const createPermissionMap = (abilities: Ability[]): PermissionMap => {
  const grants = new Set<string>();
  const denials = new Set<string>();

  for (const ability of abilities) {
    const target = ability.inverted ? denials : grants;
    target.add(`${ability.action}:${ability.subject}`);
  }

  return { grants, denials };
};

const checkPermission = (permissionMap: PermissionMap, action: string, subject: string): boolean => {
  const { grants, denials } = permissionMap;
  const exact = `${action}:${subject}`;

  if (denials.has(exact) || denials.has(MANAGE_ALL)) {
    return false;
  }

  return grants.has(MANAGE_ALL) || grants.has(exact);
};

export function usePermissions(userId: string = CURRENT_USER_ID) {
  const { data: abilities, isLoading, error } = useGetUserAbilitiesQuery({
    userId,
    format: 'full',
  });

  const computedAbilities = abilities?.computedAbilities ?? [];

  const permissionMap = useMemo(
    () => createPermissionMap(computedAbilities),
    [computedAbilities]
  );

  const hasPermission = useCallback(
    (action: string, subject: string) => checkPermission(permissionMap, action, subject),
    [permissionMap]
  );

  const hasAnyPermission = useCallback(
    (permissions: Array<{ action: string; subject: string }>) =>
      permissions.some((perm) => checkPermission(permissionMap, perm.action, perm.subject)),
    [permissionMap]
  );

  const hasAllPermissions = useCallback(
    (permissions: Array<{ action: string; subject: string }>) =>
      permissions.every((perm) => checkPermission(permissionMap, perm.action, perm.subject)),
    [permissionMap]
  );

  return {
    abilities,
    isLoading,
    error,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
  };
}

export function useCheckPermission(action: string, subject: string) {
  const { data, isLoading, error } = useCheckMyPermissionQuery({ action, subject });

  return {
    hasPermission: data?.hasPermission ?? false,
    isLoading,
    error,
  };
}
