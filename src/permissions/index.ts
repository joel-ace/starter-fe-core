import { usePermissions } from '../hooks/usePermissions';
import { Action, Subject } from '../types/rbc.types';

export interface RolePermissions {
  canCreateRole: boolean;
  canReadRole: boolean;
  canUpdateRole: boolean;
  canDeleteRole: boolean;
  canManageRole: boolean;
  isLoading: boolean;
}

export function useRolePermissions(userId?: string): RolePermissions {
  const { hasPermission, isLoading } = usePermissions(userId);

  return {
    canCreateRole: hasPermission(Action.CREATE, Subject.ROLE),
    canReadRole:   hasPermission(Action.READ,   Subject.ROLE),
    canUpdateRole: hasPermission(Action.UPDATE, Subject.ROLE),
    canDeleteRole: hasPermission(Action.DELETE, Subject.ROLE),
    canManageRole: hasPermission(Action.MANAGE, Subject.ROLE),
    isLoading,
  };
}
