import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../../store';

export const selectAudit = (state: RootState) => state.audit;

export const selectAuditLogsByActor = (actorId: string) =>
  createSelector(selectAudit, (audit) => audit.logsByActor[actorId] ?? null);
