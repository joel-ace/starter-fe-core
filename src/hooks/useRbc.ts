import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import {
  useGetAllRolesQuery,
  useGetRbcMetadataQuery,
  useGetUserAbilitiesQuery,
  useGetUserRoleQuery,
} from '../api/rbcApi';
import { groupAbilitiesBySubject } from '../utils/rbc.utils';
import type { UseFormWatch, UseFormSetValue } from 'react-hook-form';
import type { RoleFormInputs } from '../schemas/rbc.schemas';
import { ABILITY_IDS_FIELD } from '../constants';
import {
  selectAllRoles,
  selectRolesLoading,
  selectRoleById,
  selectSystemRoles,
  selectCustomRoles,
  selectUserAbilities,
  selectRbcMetadata,
} from '../state/selectors';

export function useRoles() {
  const roles = useSelector(selectAllRoles);
  const loading = useSelector(selectRolesLoading);
  const { isLoading, error } = useGetAllRolesQuery();

  return {
    roles,
    isLoading: loading || isLoading,
    error,
  };
}

export function useRole(roleId: string) {
  const role = useSelector(selectRoleById(roleId));
  const { isLoading, error } = useGetAllRolesQuery();

  return {
    role,
    isLoading,
    error,
  };
}

export function useSystemRoles() {
  const systemRoles = useSelector(selectSystemRoles);
  const { isLoading, error } = useGetAllRolesQuery();

  return {
    systemRoles,
    isLoading,
    error,
  };
}

export function useCustomRoles() {
  const customRoles = useSelector(selectCustomRoles);
  const { isLoading, error } = useGetAllRolesQuery();

  return {
    customRoles,
    isLoading,
    error,
  };
}

export function useRoleByName(name: string) {
  const roles = useSelector(selectAllRoles);
  const role = useMemo(() => roles.find((r) => r.name === name) ?? null, [roles, name]);
  const { isLoading, error } = useGetAllRolesQuery();

  return {
    role,
    isLoading,
    error,
  };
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
  const { data, isLoading, error } = useGetUserRoleQuery(userId);

  return {
    role: data,
    isLoading,
    error,
  };
}

export function useRbcMetadata() {
  const metadata = useSelector(selectRbcMetadata);
  const { isLoading, error } = useGetRbcMetadataQuery();

  return {
    metadata,
    actions: metadata?.actions ?? [],
    subjects: metadata?.subjects ?? [],
    isLoading,
    error,
  };
}

export function useAbilitySelector(
  watch: UseFormWatch<RoleFormInputs>,
  setValue: UseFormSetValue<RoleFormInputs>,
) {
  const { data: metadata } = useGetRbcMetadataQuery();
  const groups = groupAbilitiesBySubject(metadata?.abilities ?? []);
  const selectedAbilityIds = watch(ABILITY_IDS_FIELD) ?? [];

  const handleToggleAbility = (id: string, checked: boolean) => {
    const current = watch(ABILITY_IDS_FIELD) ?? [];
    const set = new Set(current);
    checked ? set.add(id) : set.delete(id);
    const next = Array.from(set);
    setValue(ABILITY_IDS_FIELD, next, { shouldDirty: true });
  };

  return { groups, selectedAbilityIds, handleToggleAbility };
}
