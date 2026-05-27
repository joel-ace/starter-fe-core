import { useMemo } from 'react';
import { useAppSelector } from '../hooks/store.hooks';
import {
  selectAllRoles,
  selectRolesLoading,
  selectRoleById,
  selectSystemRoles,
  selectCustomRoles,
  selectUserAbilities,
  selectAllUserAbilities,
  selectRbcMetadata,
  selectAvailableActions,
  selectAvailableSubjects,
  selectRbc,
  selectUserRole,
} from './selectors/rbc.selectors';

// Complete RBC state
export const useRbcState = () => useAppSelector(selectRbc);

// Roles
export const useAllRoles = () => useAppSelector(selectAllRoles);
export const useRolesLoading = () => useAppSelector(selectRolesLoading);
export const useRoleById = (roleId: string) => {
  const selector = useMemo(() => selectRoleById(roleId), [roleId]);
  return useAppSelector(selector);
};
export const useRoleByName = (name: string) => {
  const roles = useAppSelector(selectAllRoles);
  return useMemo(() => roles.find((r) => r.name === name) ?? null, [roles, name]);
};
export const useSystemRoles = () => useAppSelector(selectSystemRoles);
export const useCustomRoles = () => useAppSelector(selectCustomRoles);

// User abilities
export const useUserAbilities = (userId: string) => {
  const selector = useMemo(() => selectUserAbilities(userId), [userId]);
  return useAppSelector(selector);
};

// User role (from userRoles map in slice)
export const useUserRole = (userId: string) => {
  const selector = useMemo(() => selectUserRole(userId), [userId]);
  return useAppSelector(selector);
};
export const useAllUserAbilities = () => useAppSelector(selectAllUserAbilities);

// Metadata
export const useRbcMetadata = () => useAppSelector(selectRbcMetadata);
export const useAvailableActions = () => useAppSelector(selectAvailableActions);
export const useAvailableSubjects = () => useAppSelector(selectAvailableSubjects);
