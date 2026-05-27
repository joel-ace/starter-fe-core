export enum AuditAction {
  // Auth
  LOGIN = 'login',
  LOGOUT = 'logout',
  TOKEN_REFRESH = 'token_refresh',
  PASSWORD_RESET_REQUESTED = 'password_reset_requested',
  PASSWORD_RESET_COMPLETED = 'password_reset_completed',
  EMAIL_VERIFICATION_SENT = 'email_verification_sent',
  EMAIL_VERIFIED = 'email_verified',
  EMAIL_CHANGE_REQUESTED = 'email_change_requested',
  EMAIL_CHANGE_VERIFIED = 'email_change_verified',
  EMAIL_CHANGE_CANCELLED = 'email_change_cancelled',
  // Users
  USER_CREATED = 'user_created',
  USER_UPDATED = 'user_updated',
  USER_DEACTIVATED = 'user_deactivated',
  USER_DELETED = 'user_deleted',
  // RBC
  ROLE_CREATED = 'role_created',
  ROLE_UPDATED = 'role_updated',
  ROLE_DELETED = 'role_deleted',
  ROLE_ASSIGNED = 'role_assigned',
  ABILITY_GRANTED = 'ability_granted',
  ABILITY_REVOKED = 'ability_revoked',
  // Access
  PERMISSION_DENIED = 'permission_denied',
}

export enum AuditOutcome {
  SUCCESS = 'success',
  FAILURE = 'failure',
}

export enum AuditSubject {
  USER = 'User',
  ROLE = 'Role',
  ABILITY = 'Ability',
  SESSION = 'Session',
  EMAIL = 'Email',
  PASSWORD = 'Password',
}

export interface AuditLog {
  id: string;
  actorId: string | null;
  actorEmail: string | null;
  action: string;
  subject: string;
  subjectId: string | null;
  outcome: string;
  ipAddress: string | null;
  userAgent: string | null;
  appType: string | null;
  requestId: string | null;
  requestPath: string | null;
  metadata: Record<string, unknown> | null;
  createdAt: string;
}

export interface GetAuditLogsParams {
  actorId?: string;
  subject?: AuditSubject;
  action?: AuditAction;
  excludeActions?: AuditAction[];
  outcome?: AuditOutcome;
  fromDate?: string;
  toDate?: string;
  cursor?: string;
  limit?: number;
}

export interface AuditLogPage {
  items: AuditLog[];
  nextCursor?: string;
  total: number;
}
