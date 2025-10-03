import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RoleWithAbilities, UserAbilities, RbcMetadata } from '../../types/rbc.types';
import { rbcApi } from '../../api/rbcApi';
import { authApi } from '../../api/authApi';

export interface RbcState {
  // Roles
  roles: RoleWithAbilities[];
  selectedRole: RoleWithAbilities | null;
  rolesLoading: boolean;

  // User abilities cache
  userAbilities: Record<string, UserAbilities>; // userId -> abilities

  // Metadata
  metadata: RbcMetadata | null;
}

const initialState: RbcState = {
  roles: [],
  selectedRole: null,
  rolesLoading: false,
  userAbilities: {},
  metadata: null,
};

export const rbcSlice = createSlice({
  name: 'rbc',
  initialState,
  reducers: {
    setSelectedRole: (state, action: PayloadAction<RoleWithAbilities | null>) => {
      state.selectedRole = action.payload;
    },
    clearSelectedRole: (state) => {
      state.selectedRole = null;
    },
    clearUserAbilities: (state, action: PayloadAction<string>) => {
      delete state.userAbilities[action.payload];
    },
    clearAllUserAbilities: (state) => {
      state.userAbilities = {};
    },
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
          state.roles[index] = action.payload;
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
        if (state.selectedRole?.id === action.payload.id) {
          state.selectedRole = action.payload;
        }
      }
    );

    // Delete role
    builder.addMatcher(
      rbcApi.endpoints.deleteRole.matchFulfilled,
      (state, action) => {
        const roleId = action.meta.arg.originalArgs;
        state.roles = state.roles.filter(r => r.id !== roleId);
        if (state.selectedRole?.id === roleId) {
          state.selectedRole = null;
        }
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
        const roleId = action.payload.id;
        const index = state.roles.findIndex(r => r.id === roleId);
        if (index !== -1) {
          state.roles[index] = action.payload;
        } else {
          state.roles.push(action.payload);
        }
      }
    );

    // Assign role - clear user abilities cache
    builder.addMatcher(
      rbcApi.endpoints.assignRole.matchFulfilled,
      (state, action) => {
        const userId = action.meta.arg.originalArgs.userId;
        delete state.userAbilities[userId];
      }
    );

    // Remove role - clear user abilities cache
    builder.addMatcher(
      rbcApi.endpoints.removeRole.matchFulfilled,
      (state, action) => {
        const userId = action.meta.arg.originalArgs;
        delete state.userAbilities[userId];
      }
    );

    // Grant direct ability - clear user abilities cache
    builder.addMatcher(
      rbcApi.endpoints.grantDirectAbility.matchFulfilled,
      (state, action) => {
        const userId = action.meta.arg.originalArgs.userId;
        delete state.userAbilities[userId];
      }
    );

    // Revoke direct ability - clear user abilities cache
    builder.addMatcher(
      rbcApi.endpoints.revokeDirectAbility.matchFulfilled,
      (state, action) => {
        const userId = action.meta.arg.originalArgs.userId;
        delete state.userAbilities[userId];
      }
    );

    // Logout - reset all RBC state
    builder.addMatcher(
      authApi.endpoints.logout.matchFulfilled,
      () => initialState
    );
  },
});

export const {
  setSelectedRole,
  clearSelectedRole,
  clearUserAbilities,
  clearAllUserAbilities,
} = rbcSlice.actions;

export default rbcSlice.reducer;
