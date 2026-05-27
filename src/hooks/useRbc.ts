import { useMemo, useCallback } from 'react';
import { useSelector } from 'react-redux';
import {
  useGetUserAbilitiesQuery,
  useGetUserRoleQuery,
} from '../api/rbcApi';
import { groupAbilitiesBySubject } from '../utils/rbc.utils';
import type { UseFormWatch, UseFormSetValue } from 'react-hook-form';
import type { RoleFormInputs } from '../schemas/rbc.schemas';
import type { Ability } from '../types/rbc.types';
import { ABILITY_IDS_FIELD, MANAGE_ALL } from '../constants';

export function checkHasManageAll(abilities: Ability[]): boolean {
  return abilities.some(
    (a) => `${a.action}:${a.subject}` === MANAGE_ALL,
  );
}
import {
  selectAllRoles,
  selectRolesLoading,
  selectRoleById,
  selectSystemRoles,
  selectCustomRoles,
  selectUserAbilities,
  selectRbcMetadata,
  selectUserRole,
} from '../state/selectors';

export function useRoles() {
  const roles = useSelector(selectAllRoles);
  const isLoading = useSelector(selectRolesLoading);

  return { roles, isLoading };
}

export function useRole(roleId: string) {
  const role = useSelector(selectRoleById(roleId));

  return { role };
}

export function useSystemRoles() {
  const systemRoles = useSelector(selectSystemRoles);

  return { systemRoles };
}

export function useCustomRoles() {
  const customRoles = useSelector(selectCustomRoles);

  return { customRoles };
}

export function useRoleByName(name: string) {
  const roles = useSelector(selectAllRoles);
  const role = useMemo(() => roles.find((r) => r.name === name) ?? null, [roles, name]);

  return { role };
}

export function useUserAbilitiesState(userId: string, format: 'simple' | 'full' = 'full') {
  const abilities = useSelector(selectUserAbilities(userId));
  const { isLoading, error } = useGetUserAbilitiesQuery({ userId, format });

  return {
    abilities,
    isLoading,
    error,
  };
}

export function useUserRoleState(userId: string) {
  const roleSelector = useMemo(() => selectUserRole(userId), [userId]);
  const role = useSelector(roleSelector);
  const { isLoading, error } = useGetUserRoleQuery(userId, { skip: !userId });

  return {
    role,
    isLoading,
    error,
  };
}

const EMPTY_ARRAY: never[] = [];

export function useRbcMetadata() {
  const metadata = useSelector(selectRbcMetadata);

  return {
    metadata,
    actions: metadata?.actions ?? EMPTY_ARRAY,
    subjects: metadata?.subjects ?? EMPTY_ARRAY,
  };
}

export function useAbilitySelector(
  watch: UseFormWatch<RoleFormInputs>,
  setValue: UseFormSetValue<RoleFormInputs>,
  roleAbilities?: Ability[],
) {
  const metadata = useSelector(selectRbcMetadata);
  const groups = useMemo(
    () => groupAbilitiesBySubject(metadata?.abilities ?? []),
    [metadata?.abilities],
  );
  const selectedAbilityIds = watch(ABILITY_IDS_FIELD) ?? [];

  const hasManageAll = useMemo(
    () => checkHasManageAll(roleAbilities ?? []),
    [roleAbilities],
  );

  const handleToggleAbility = useCallback((id: string, checked: boolean) => {
    const current = watch(ABILITY_IDS_FIELD) ?? [];
    const set = new Set(current);
    checked ? set.add(id) : set.delete(id);
    setValue(ABILITY_IDS_FIELD, Array.from(set), { shouldDirty: true });
  }, [watch, setValue]);

  return { groups, selectedAbilityIds, hasManageAll, handleToggleAbility };
}
