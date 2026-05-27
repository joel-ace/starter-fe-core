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

export const selectRoleById = (roleId: string) =>
  createSelector(selectAllRoles, (roles) => roles.find((role) => role.id === roleId));

export const selectSystemRoles = createSelector(
  selectAllRoles,
  (roles) => roles.filter((role) => role.isSystem)
);

export const selectCustomRoles = createSelector(
  selectAllRoles,
  (roles) => roles.filter((role) => !role.isSystem)
);

export const selectUserAbilities = (userId: string) =>
  createSelector(selectRbc, (rbc) => rbc.userAbilities[userId]);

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

// Current user's own abilities (fetched via userId 'me')
export const selectMyAbilities = createSelector(
  selectRbc,
  (rbc) => rbc.userAbilities['me'] ?? null
);

// User role selectors
export const selectUserRoleId = (userId: string) =>
  createSelector(selectRbc, (rbc) => rbc.userRoles[userId] ?? null);

export const selectUserRole = (userId: string) =>
  createSelector(selectRbc, (rbc) => {
    const roleId = rbc.userRoles[userId];
    return roleId ? (rbc.roles.find(r => r.id === roleId) ?? null) : null;
  });
