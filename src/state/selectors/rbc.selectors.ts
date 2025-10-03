import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../../store';

// Base selector
export const selectRbc = (state: RootState) => state.rbc;

// Roles selectors
export const selectAllRoles = createSelector(
  selectRbc,
  (rbc) => rbc.roles
);

export const selectRolesLoading = createSelector(
  selectRbc,
  (rbc) => rbc.rolesLoading
);

export const selectSelectedRole = createSelector(
  selectRbc,
  (rbc) => rbc.selectedRole
);

// Memoized factory for selectRoleById to prevent recreation
const roleByIdCache = new Map();
export const selectRoleById = (roleId: string) => {
  if (!roleByIdCache.has(roleId)) {
    roleByIdCache.set(
      roleId,
      createSelector(
        selectAllRoles,
        (roles) => roles.find((role) => role.id === roleId)
      )
    );
  }
  return roleByIdCache.get(roleId)!;
};

export const selectSystemRoles = createSelector(
  selectAllRoles,
  (roles) => roles.filter((role) => role.isSystem)
);

export const selectCustomRoles = createSelector(
  selectAllRoles,
  (roles) => roles.filter((role) => !role.isSystem)
);

// User abilities selectors with memoization
const userAbilitiesCache = new Map();
export const selectUserAbilities = (userId: string) => {
  if (!userAbilitiesCache.has(userId)) {
    userAbilitiesCache.set(
      userId,
      createSelector(
        selectRbc,
        (rbc) => rbc.userAbilities[userId]
      )
    );
  }
  return userAbilitiesCache.get(userId)!;
};

export const selectAllUserAbilities = createSelector(
  selectRbc,
  (rbc) => rbc.userAbilities
);

// Metadata selectors
export const selectRbcMetadata = createSelector(
  selectRbc,
  (rbc) => rbc.metadata
);

export const selectAvailableActions = createSelector(
  selectRbcMetadata,
  (metadata) => metadata?.actions ?? []
);

export const selectAvailableSubjects = createSelector(
  selectRbcMetadata,
  (metadata) => metadata?.subjects ?? []
);
