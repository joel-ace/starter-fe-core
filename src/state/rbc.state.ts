import { useAppSelector } from '../hooks/store.hooks';
import {
  selectAllRoles,
  selectRolesLoading,
  selectSelectedRole,
  selectRoleById,
  selectSystemRoles,
  selectCustomRoles,
  selectUserAbilities,
  selectAllUserAbilities,
  selectRbcMetadata,
  selectAvailableActions,
  selectAvailableSubjects,
} from '../store/slices/rbcSelectors';

export const rbcState = {
  // Complete RBC state
  useRbcState: () => useAppSelector((state) => state.rbc),

  // Roles
  useAllRoles: () => useAppSelector(selectAllRoles),
  useRolesLoading: () => useAppSelector(selectRolesLoading),
  useSelectedRole: () => useAppSelector(selectSelectedRole),
  useRoleById: (roleId: string) => useAppSelector((state) => selectRoleById(roleId)(state)),
  useSystemRoles: () => useAppSelector(selectSystemRoles),
  useCustomRoles: () => useAppSelector(selectCustomRoles),

  // User abilities
  useUserAbilities: (userId: string) => useAppSelector((state) => selectUserAbilities(userId)(state)),
  useAllUserAbilities: () => useAppSelector(selectAllUserAbilities),

  // Metadata
  useRbcMetadata: () => useAppSelector(selectRbcMetadata),
  useAvailableActions: () => useAppSelector(selectAvailableActions),
  useAvailableSubjects: () => useAppSelector(selectAvailableSubjects),
};

// Export selectors for direct use
export * from '../store/slices/rbcSelectors';
