import { subject } from '@casl/ability';
import { usePermissions } from '../hooks/usePermissions';
import { useOwnAbility } from '../hooks/usePermissions';
import { Action, Subject } from '../types/rbc.types';

export interface RolePermissions {
  canCreateRole: boolean;
  canReadRole: boolean;
  canUpdateRole: boolean;
  canDeleteRole: boolean;
  canManageRole: boolean;
  isLoading: boolean;
}

export interface UserPermissions {
  canCreateUser: boolean;
  canReadUser: boolean;
  // true if the user can update ANY user, not just their own profile.
  // For own-profile editing, use useOwnProfilePermissions() instead.
  canUpdateUser: boolean;
  canDeleteUser: boolean;
  canManageUser: boolean;
  isLoading: boolean;
}

export function useRolePermissions(): RolePermissions {
  const { hasPermission, isLoading } = usePermissions('me');

  return {
    canCreateRole: hasPermission(Action.CREATE, Subject.ROLE),
    canReadRole: hasPermission(Action.READ, Subject.ROLE),
    canUpdateRole: hasPermission(Action.UPDATE, Subject.ROLE),
    canDeleteRole: hasPermission(Action.DELETE, Subject.ROLE),
    canManageRole: hasPermission(Action.MANAGE, Subject.ROLE),
    isLoading,
  };
}

export function useUserPermissions(): UserPermissions {
  const { hasPermission, isLoading } = usePermissions('me');

  return {
    canCreateUser: hasPermission(Action.CREATE, Subject.USER),
    canReadUser: hasPermission(Action.READ, Subject.USER),
    canUpdateUser: hasPermission(Action.UPDATE, Subject.USER),
    canDeleteUser: hasPermission(Action.DELETE, Subject.USER),
    canManageUser: hasPermission(Action.MANAGE, Subject.USER),
    isLoading,
  };
}

export interface OwnProfilePermissions {
  canEditProfile: boolean;
  canChangePassword: boolean;
  canChangeEmail: boolean;
  isLoading: boolean;
}

/**
 * Checks what the current user can do on their own profile using CASL condition
 * evaluation. Unlike useCheckPermission, this correctly handles conditional
 * abilities (e.g. `update:User` with `{ id: '${userId}' }`).
 *
 * Abilities prefetched by AppContainer are used directly — no extra fetch.
 */
export function useOwnProfilePermissions(): OwnProfilePermissions {
  const { ability, userId, isLoading } = useOwnAbility();

  const denied = { canEditProfile: false, canChangePassword: false, canChangeEmail: false, isLoading };
  if (!ability || !userId) return denied;

  // Conditions were interpolated with the real userId by useOwnAbility, so we
  // pass a tagged User instance with the same id for CASL to match against.
  const self = subject(Subject.USER, { id: userId });

  return {
    canEditProfile: ability.can(Action.UPDATE, self, 'firstName') && ability.can(Action.UPDATE, self, 'lastNames'),
    canChangePassword: ability.can(Action.UPDATE, self, 'password'),
    canChangeEmail: ability.can(Action.UPDATE, self, 'email'),
    isLoading,
  };
}

export interface AdminPortalPermissions {
  canAccessAdminPortal: boolean;
  isLoading: boolean;
}

/**
 * Checks whether the current user has the `access:Admin` ability, which gates
 * entry to the admin portal. Only super_admin holds this ability by default.
 * Custom roles can be granted it via direct abilities.
 */
export function useAdminPortalPermissions(): AdminPortalPermissions {
  const { hasPermission, isLoading } = usePermissions('me');

  return {
    canAccessAdminPortal: hasPermission(Action.ACCESS, Subject.ADMIN),
    isLoading,
  };
}

export interface AuditLogPermissions {
  canReadAuditLog: boolean;
  canReadOwnAuditLog: boolean;
  isLoading: boolean;
}

/**
 * Checks audit log read permissions via CASL so that conditions are honoured.
 *
 * - `canReadOwnAuditLog` — true when the user has `read:AuditLog` with
 *   `{ actorId: userId }` (the `audit-log:read:own` ability) OR unrestricted.
 * - `canReadAuditLog` — true only for the unrestricted `read:AuditLog` (no
 *   conditions), meaning the user can view any user's logs.
 *
 * The condition template `{ actorId: '${userId}' }` is resolved to the real
 * user ID by `useOwnAbility` before CASL evaluates it, matching the backend's
 * `interpolateConditions` behaviour exactly.
 */
export function useAuditLogPermissions(): AuditLogPermissions {
  const { ability, userId, isLoading } = useOwnAbility();

  const denied = { canReadAuditLog: false, canReadOwnAuditLog: false, isLoading };
  if (!ability || !userId) return denied;

  // For the unrestricted check we pass the plain subject string — CASL will
  // match any rule that grants read:AuditLog regardless of conditions.
  // But a rule with conditions only matches when the subject object satisfies
  // those conditions, so we also test with a tagged instance carrying actorId.
  const ownLog = subject(Subject.AUDIT_LOG, { actorId: userId });

  const canReadOwnAuditLog = ability.can(Action.READ, ownLog);
  const canReadAuditLog = ability.can(Action.READ, Subject.AUDIT_LOG);

  return { canReadAuditLog, canReadOwnAuditLog, isLoading };
}
