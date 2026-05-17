import { useCallback, useMemo } from 'react';
import { useGetUserAbilitiesQuery, useCheckMyPermissionQuery } from '../api/rbcApi';
import type { Ability } from '../types/rbc.types';

type PermissionMap = { grants: Set<string>; denials: Set<string> };

const expandKeys = (action: string, subject: string): string[] => {
  const keys: string[] = [`${action}:${subject}`];
  if (action === 'manage') {
    if (subject === 'all') {
      keys.push('*:*');
    } else {
      keys.push(`*:${subject}`);
    }
  }
  if (subject === 'all') {
    keys.push(`${action}:*`);
  }
  return keys;
};

const createPermissionMap = (abilities: Ability[]): PermissionMap => {
  const grants = new Set<string>();
  const denials = new Set<string>();

  for (const ability of abilities) {
    const target = ability.inverted ? denials : grants;
    for (const key of expandKeys(ability.action, ability.subject)) {
      target.add(key);
    }
  }

  return { grants, denials };
};

const checkPermission = (permissionMap: PermissionMap, action: string, subject: string): boolean => {
  const { grants, denials } = permissionMap;
  const exact = `${action}:${subject}`;

  if (
    denials.has(exact) ||
    denials.has('*:*') ||
    denials.has(`*:${subject}`) ||
    denials.has(`${action}:*`)
  ) {
    return false;
  }

  return (
    grants.has(exact) ||
    grants.has('*:*') ||
    grants.has(`*:${subject}`) ||
    grants.has(`${action}:*`)
  );
};

export function usePermissions(userId: string = 'me') {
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
