import { useCallback, useMemo } from 'react';
import { useGetUserAbilitiesQuery, useCheckMyPermissionQuery } from '../api/rbcApi';
import type { Ability } from '../types/rbc.types';

// Create a permission map for O(1) lookups instead of O(n) array iteration
const createPermissionMap = (abilities: Ability[]): Set<string> => {
  const permissionSet = new Set<string>();

  for (const ability of abilities) {
    if (!ability.inverted) {
      // Store exact permission
      permissionSet.add(`${ability.action}:${ability.subject}`);

      // Handle wildcard cases
      if (ability.action === 'manage') {
        // manage:all grants everything
        if (ability.subject === 'all') {
          permissionSet.add('*:*');
        } else {
          // manage:Subject grants all actions on that subject
          permissionSet.add(`*:${ability.subject}`);
        }
      }

      if (ability.subject === 'all') {
        // action:all grants that action on all subjects
        permissionSet.add(`${ability.action}:*`);
      }
    }
  }

  return permissionSet;
};

const checkPermission = (permissionMap: Set<string>, action: string, subject: string): boolean => {
  // Check for exact match
  if (permissionMap.has(`${action}:${subject}`)) return true;

  // Check for wildcard matches
  if (permissionMap.has('*:*')) return true; // manage:all
  if (permissionMap.has(`*:${subject}`)) return true; // manage:Subject
  if (permissionMap.has(`${action}:*`)) return true; // action:all

  return false;
};

export function usePermissions(userId: string = 'me') {
  const { data: abilities, isLoading, error } = useGetUserAbilitiesQuery({
    userId,
    format: 'full',
  });

  const computedAbilities = abilities?.computedAbilities ?? [];

  // Memoize permission map to avoid recalculating on every render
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
