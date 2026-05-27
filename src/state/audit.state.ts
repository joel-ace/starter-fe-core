import { useMemo } from 'react';
import { useAppSelector } from '../hooks/store.hooks';
import { selectAuditLogsByActor } from './selectors/audit.selectors';

export const useAuditLogsByActor = (actorId: string) => {
  const selector = useMemo(() => selectAuditLogsByActor(actorId), [actorId]);
  return useAppSelector(selector);
};
