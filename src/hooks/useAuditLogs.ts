import { useGetAuditLogsQuery } from '../api/auditApi';
import { useAuditLogsByActor } from '../state/audit.state';
import { AuditAction } from '../types/audit.types';

const DISPLAY_LIMIT = 10;
const EXCLUDED_ACTIONS: AuditAction[] = [AuditAction.TOKEN_REFRESH];

// Fetches the current user's own recent activity using actorId='me'.
// Works for any user with audit-log:read:own or audit-log:read.
export function useRecentUserAuditLogs() {
  const { isLoading, error } = useGetAuditLogsQuery({
    actorId: 'me',
    excludeActions: EXCLUDED_ACTIONS,
    limit: DISPLAY_LIMIT,
  });

  const logs = useAuditLogsByActor('me');

  return { logs: logs ?? [], isLoading, error };
}
