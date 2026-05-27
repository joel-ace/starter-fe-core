import { useCallback, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useGetUserAbilitiesQuery } from '../api/rbcApi';
import { selectUserAbilities, selectMyAbilities, selectCurrentUserId } from '../state/selectors';
import type { Ability } from '../types/rbc.types';
import { MANAGE_ALL } from '../constants';
import { buildAbility, type AppAbility } from '../utils/casl';

type PermissionMap = { grants: Set<string>; denials: Set<string> };

const createPermissionMap = (abilities: Ability[]): PermissionMap => {
  const grants = new Set<string>();
  const denials = new Set<string>();

  for (const ability of abilities) {
    // Conditional abilities grant restricted access only — skip them here so
    // callers can't accidentally treat "read own profile" as "read all users".
    if (ability.conditions && Object.keys(ability.conditions).length > 0) continue;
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

export function usePermissions(userId: string) {
  const isSelf = userId === 'me';
  const abilitiesSelector = useMemo(
    () => isSelf ? selectMyAbilities : selectUserAbilities(userId),
    [userId, isSelf],
  );

  const { isLoading } = useGetUserAbilitiesQuery(
    { userId, format: 'full' },
    { skip: !userId },
  );
  const abilities = useSelector(abilitiesSelector);

  const computedAbilities = abilities?.computedAbilities ?? [];

  const permissionMap = useMemo(
    () => createPermissionMap(computedAbilities),
    [computedAbilities],
  );

  const hasPermission = useCallback(
    (action: string, subject: string) => checkPermission(permissionMap, action, subject),
    [permissionMap],
  );

  const hasAnyPermission = useCallback(
    (permissions: Array<{ action: string; subject: string }>) =>
      permissions.some((perm) => checkPermission(permissionMap, perm.action, perm.subject)),
    [permissionMap],
  );

  const hasAllPermissions = useCallback(
    (permissions: Array<{ action: string; subject: string }>) =>
      permissions.every((perm) => checkPermission(permissionMap, perm.action, perm.subject)),
    [permissionMap],
  );

  return {
    abilities,
    isLoading,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
  };
}

export function useCheckPermission(action: string, subject: string) {
  const abilities = useSelector(selectMyAbilities);

  const hasPermission = useMemo(() => {
    if (!abilities) return false;

    const unconditional = abilities.computedAbilities.filter((a) => !a.conditions);
    const exact = `${action}:${subject}`;
    const actionAll = `${action}:all`;

    const isDenied = unconditional.some(
      (a) => a.inverted && (a.action === action || a.action === 'manage') && (a.subject === subject || a.subject === 'all'),
    );
    if (isDenied) return false;

    return unconditional.some(
      (a) => !a.inverted && (
        `${a.action}:${a.subject}` === MANAGE_ALL ||
        `${a.action}:${a.subject}` === actionAll ||
        `${a.action}:${a.subject}` === exact
      ),
    );
  }, [abilities, action, subject]);

  const isLoading = abilities === null;

  return { hasPermission, isLoading };
}

export interface OwnAbilityState {
  ability: AppAbility | null;
  userId: string | undefined;
  isLoading: boolean;
}

/**
 * Builds a CASL ability instance scoped to the current user acting on their
 * own resources. Conditions like `{ id: '${userId}' }` are resolved to the
 * actual user ID before being passed to CASL, matching backend behaviour.
 *
 * Returns null while abilities or the user ID have not yet loaded.
 */
export function useOwnAbility(): OwnAbilityState {
  const myAbilities = useSelector(selectMyAbilities);
  const userId = useSelector(selectCurrentUserId);

  const ability = useMemo(() => {
    if (!myAbilities || !userId) return null;

    const context = { userId, 'user.id': userId };
    return buildAbility(myAbilities.computedAbilities, context);
  }, [myAbilities, userId]);

  return {
    ability,
    userId,
    isLoading: myAbilities === null || userId === undefined,
  };
}
