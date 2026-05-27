import { createSlice } from '@reduxjs/toolkit';
import type { AuditLog } from '../../types/audit.types';
import { auditApi } from '../../api/auditApi';

export interface AuditState {
  // keyed by actorId (or 'me' for self-fetched logs)
  logsByActor: Record<string, AuditLog[]>;
}

const initialState: AuditState = {
  logsByActor: {},
};

export const auditSlice = createSlice({
  name: 'audit',
  initialState,
  reducers: {
    reset: () => initialState,
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      auditApi.endpoints.getAuditLogs.matchFulfilled,
      (state, action) => {
        const actorId = action.meta.arg.originalArgs.actorId;
        if (actorId) {
          state.logsByActor[actorId] = action.payload.items;
        }
      },
    );
  },
});

export const { reset: resetAudit } = auditSlice.actions;
export default auditSlice.reducer;
