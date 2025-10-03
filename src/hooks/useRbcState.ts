import { useSelector } from 'react-redux';
import {
  useGetAllRolesQuery,
  useGetRbcMetadataQuery,
  useGetUserAbilitiesQuery,
  useGetUserRoleQuery,
} from '../api/rbcApi';
import {
  selectAllRoles,
  selectRolesLoading,
  selectSelectedRole,
  selectRoleById,
  selectSystemRoles,
  selectCustomRoles,
  selectUserAbilities,
  selectRbcMetadata,
} from '../state/selectors';

// access all roles from the Redux store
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

// Hook to access a specific role by ID from the Redux store
export function useRole(roleId: string) {
  const role = useSelector(selectRoleById(roleId));
  const { isLoading, error } = useGetAllRolesQuery();

  return {
    role,
    isLoading,
    error,
  };
}

// Hook to access system roles from the Redux store
export function useSystemRoles() {
  const systemRoles = useSelector(selectSystemRoles);
  const { isLoading, error } = useGetAllRolesQuery();

  return {
    systemRoles,
    isLoading,
    error,
  };
}

// Hook to access custom (non-system) roles from the Redux store
export function useCustomRoles() {
  const customRoles = useSelector(selectCustomRoles);
  const { isLoading, error } = useGetAllRolesQuery();

  return {
    customRoles,
    isLoading,
    error,
  };
}

// Hook to access the currently selected role from the Redux store
export function useSelectedRole() {
  const selectedRole = useSelector(selectSelectedRole);

  return {
    selectedRole,
  };
}

// access user abilities from the Redux store
export function useUserAbilitiesState(userId: string, format: 'simple' | 'full' = 'full') {
  const abilities = useSelector(selectUserAbilities(userId));
  const { isLoading, error } = useGetUserAbilitiesQuery({ userId, format });

  return {
    abilities,
    isLoading,
    error,
  };
}

// access user role from the Redux store
export function useUserRoleState(userId: string) {
  const { data, isLoading, error } = useGetUserRoleQuery(userId);

  return {
    role: data,
    isLoading,
    error,
  };
}

// access RBC metadata (available actions, subjects, abilities) from the Redux store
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
