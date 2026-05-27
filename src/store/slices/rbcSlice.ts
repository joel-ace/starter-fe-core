import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RoleWithAbilities, UserAbilities, RbcMetadata } from '../../types/rbc.types';
import { rbcApi } from '../../api/rbcApi';

export interface RbcState {
  // Roles
  roles: RoleWithAbilities[];
  rolesLoading: boolean;

  // User role assignments: userId -> roleId
  userRoles: Record<string, string>;

  // User abilities cache
  userAbilities: Record<string, UserAbilities>; // userId -> abilities


  // Metadata
  metadata: RbcMetadata | null;
}

const initialState: RbcState = {
  roles: [],
  rolesLoading: false,
  userRoles: {},
  userAbilities: {},
  metadata: null,
};

export const rbcSlice = createSlice({
  name: 'rbc',
  initialState,
  reducers: {
    clearUserAbilities: (state, action: PayloadAction<string>) => {
      delete state.userAbilities[action.payload];
    },
    clearAllUserAbilities: (state) => {
      state.userAbilities = {};
    },
    reset: () => initialState,
  },
  extraReducers: (builder) => {
    // Get all roles
    builder.addMatcher(
      rbcApi.endpoints.getAllRoles.matchPending,
      (state) => {
        state.rolesLoading = true;
      }
    );

    builder.addMatcher(
      rbcApi.endpoints.getAllRoles.matchFulfilled,
      (state, action) => {
        state.roles = action.payload;
        state.rolesLoading = false;
      }
    );

    builder.addMatcher(
      rbcApi.endpoints.getAllRoles.matchRejected,
      (state) => {
        state.rolesLoading = false;
      }
    );

    // Get role by ID
    builder.addMatcher(
      rbcApi.endpoints.getRoleById.matchFulfilled,
      (state, action) => {
        const index = state.roles.findIndex(r => r.id === action.payload.id);
        if (index !== -1) {
          // Preserve fields the single-role endpoint doesn't return (e.g. userCount)
          state.roles[index] = { ...state.roles[index], ...action.payload };
        } else {
          state.roles.push(action.payload);
        }
      }
    );

    // Create role
    builder.addMatcher(
      rbcApi.endpoints.createRole.matchFulfilled,
      (state, action) => {
        state.roles.push(action.payload);
      }
    );

    // Update role
    builder.addMatcher(
      rbcApi.endpoints.updateRole.matchFulfilled,
      (state, action) => {
        const index = state.roles.findIndex(r => r.id === action.payload.id);
        if (index !== -1) {
          state.roles[index] = action.payload;
        }
      }
    );

    // Delete role
    builder.addMatcher(
      rbcApi.endpoints.deleteRole.matchFulfilled,
      (state, action) => {
        const roleId = action.meta.arg.originalArgs;
        state.roles = state.roles.filter(r => r.id !== roleId);
      }
    );

    // Get RBC metadata
    builder.addMatcher(
      rbcApi.endpoints.getRbcMetadata.matchFulfilled,
      (state, action) => {
        state.metadata = action.payload;
      }
    );

    // Get user abilities
    builder.addMatcher(
      rbcApi.endpoints.getUserAbilities.matchFulfilled,
      (state, action) => {
        const userId = action.meta.arg.originalArgs.userId;
        state.userAbilities[userId] = action.payload;
      }
    );

    // Get user role
    builder.addMatcher(
      rbcApi.endpoints.getUserRole.matchFulfilled,
      (state, action) => {
        const userId = action.meta.arg.originalArgs as string;
        const role = action.payload;
        state.userRoles[userId] = role.id;
        const index = state.roles.findIndex(r => r.id === role.id);
        if (index !== -1) {
          // Preserve fields the user-role endpoint doesn't return (e.g. userCount)
          state.roles[index] = { ...state.roles[index], ...role };
        } else {
          state.roles.push(role);
        }
      }
    );

    // Assign role - update userRoles mapping and clear user abilities cache
    builder.addMatcher(
      rbcApi.endpoints.assignRole.matchFulfilled,
      (state, action) => {
        const { userId, roleId } = action.meta.arg.originalArgs;
        state.userRoles[userId] = roleId;
        delete state.userAbilities[userId];
      }
    );

    // Remove role - clear userRoles mapping and user abilities cache
    builder.addMatcher(
      rbcApi.endpoints.removeRole.matchFulfilled,
      (state, action) => {
        const userId = action.meta.arg.originalArgs as string;
        delete state.userRoles[userId];
        delete state.userAbilities[userId];
      }
    );

    // Set direct abilities - clear user abilities cache so next fetch reflects the new set
    builder.addMatcher(
      rbcApi.endpoints.setDirectAbilities.matchFulfilled,
      (state, action) => {
        const userId = action.meta.arg.originalArgs.userId;
        delete state.userAbilities[userId];
      }
    );

  },
});

export const {
  clearUserAbilities,
  clearAllUserAbilities,
  reset: resetRbc,
} = rbcSlice.actions;

export default rbcSlice.reducer;
