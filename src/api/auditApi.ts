import { api } from './apiInstance';
import { unwrapApiResponse } from './apiHelpers';
import type { GetAuditLogsParams, AuditLogPage } from '../types/audit.types';

const buildGetAuditLogsUrl = (params: GetAuditLogsParams): string => {
  const query = new URLSearchParams();
  if (params.actorId) query.set('actorId', params.actorId);
  if (params.subject) query.set('subject', params.subject);
  if (params.action) query.set('action', params.action);
  if (params.excludeActions?.length) {
    params.excludeActions.forEach((a) => query.append('excludeActions', a));
  }
  if (params.outcome) query.set('outcome', params.outcome);
  if (params.fromDate) query.set('fromDate', params.fromDate);
  if (params.toDate) query.set('toDate', params.toDate);
  if (params.cursor) query.set('cursor', params.cursor);
  if (params.limit != null) query.set('limit', String(params.limit));
  return `/audit-logs?${query.toString()}`;
};

export const auditApi = api.injectEndpoints({
  endpoints: (build) => ({
    getAuditLogs: build.query<AuditLogPage, GetAuditLogsParams>({
      query: (params) => buildGetAuditLogsUrl(params),
      transformResponse: unwrapApiResponse,
    }),
  }),
});

export const { useGetAuditLogsQuery } = auditApi;
