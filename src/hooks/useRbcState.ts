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
  selectAvailableActions,
  selectAvailableSubjects,
} from '../store/slices/rbcSelectors';

/**
 * Hook to access all roles from the Redux store
 * Automatically fetches roles if not already loaded
 */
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

/**
 * Hook to access a specific role by ID from the Redux store
 */
export function useRole(roleId: string) {
  const role = useSelector(selectRoleById(roleId));
  const { isLoading, error } = useGetAllRolesQuery();

  return {
    role,
    isLoading,
    error,
  };
}

/**
 * Hook to access system roles from the Redux store
 */
export function useSystemRoles() {
  const systemRoles = useSelector(selectSystemRoles);
  const { isLoading, error } = useGetAllRolesQuery();

  return {
    systemRoles,
    isLoading,
    error,
  };
}

/**
 * Hook to access custom (non-system) roles from the Redux store
 */
export function useCustomRoles() {
  const customRoles = useSelector(selectCustomRoles);
  const { isLoading, error } = useGetAllRolesQuery();

  return {
    customRoles,
    isLoading,
    error,
  };
}

/**
 * Hook to access the currently selected role from the Redux store
 */
export function useSelectedRole() {
  const selectedRole = useSelector(selectSelectedRole);

  return {
    selectedRole,
  };
}

/**
 * Hook to access user abilities from the Redux store
 * Automatically fetches abilities if not already loaded
 */
export function useUserAbilitiesState(userId: string, format: 'simple' | 'full' = 'full') {
  const abilities = useSelector(selectUserAbilities(userId));
  const { isLoading, error } = useGetUserAbilitiesQuery({ userId, format });

  return {
    abilities,
    isLoading,
    error,
  };
}

/**
 * Hook to access user role from the Redux store
 * Automatically fetches the role if not already loaded
 */
export function useUserRoleState(userId: string) {
  const { data, isLoading, error } = useGetUserRoleQuery(userId);

  return {
    role: data,
    isLoading,
    error,
  };
}

/**
 * Hook to access RBC metadata (available actions, subjects, abilities) from the Redux store
 * Automatically fetches metadata if not already loaded
 */
export function useRbcMetadata() {
  const metadata = useSelector(selectRbcMetadata);
  const actions = useSelector(selectAvailableActions);
  const subjects = useSelector(selectAvailableSubjects);
  const { isLoading, error } = useGetRbcMetadataQuery();

  return {
    metadata,
    actions,
    subjects,
    isLoading,
    error,
  };
}
