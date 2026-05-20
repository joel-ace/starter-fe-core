// RBC (Role-Based Capabilities) Types

export interface Ability {
  id?: string;
  action: string;
  subject: string;
  conditions?: Record<string, unknown>;
  fields?: string[];
  inverted?: boolean;
}

export interface UserAbilities {
  roleAbilities: Ability[];
  directAbilities: Ability[];
  computedAbilities: Ability[];
}

export interface RoleWithAbilities {
  id: string;
  name: string;
  displayName: string;
  description?: string;
  abilities: Ability[];
  isSystem: boolean;
  isActive: boolean;
  userCount?: number;
}

export interface AbilityContext {
  user: {
    id: string;
    email: string;
    roleId?: string;
  };
  resource?: Record<string, unknown>;
  environment?: Record<string, unknown>;
}

export interface PermissionCheckResult {
  action: string;
  subject: string;
  hasPermission: boolean;
}

export interface AbilityDefinition {
  id?: string;
  action: string;
  subject: string;
  description?: string;
  displayName?: string;
}

export interface RbcMetadata {
  abilities: AbilityDefinition[];
  subjects: string[];
  actions: string[];
}

// Enums
export enum Action {
  CREATE = 'create',
  READ = 'read',
  UPDATE = 'update',
  DELETE = 'delete',
  MANAGE = 'manage',
}

export enum Subject {
  USER = 'User',
  ROLE = 'Role',
  ALL = 'all',
}

export enum SystemRole {
  SUPER_ADMIN = 'super_admin',
  ADMIN = 'admin',
  USER = 'user',
}

// Request DTOs
export interface CreateRoleRequest {
  displayName: string;
  description?: string;
  abilityIds?: string[];
}

export interface UpdateRoleRequest {
  name?: string;
  displayName?: string;
  description?: string;
  abilityIds?: string[];
  isSystem?: boolean;
}

export interface AssignRoleRequest {
  userId: string;
  roleId: string;
}

export interface GrantAbilityRequest {
  userId: string;
  abilityId: string;
}

export interface PermissionCheck {
  action: string;
  subject: string;
}

export interface CheckPermissionsRequest {
  userId: string;
  checks: PermissionCheck[];
}

export interface CheckMyPermissionRequest {
  action: string;
  subject: string;
}

// Response types
export interface CreateRoleResponse extends RoleWithAbilities {}

export interface GetRoleResponse extends RoleWithAbilities {}

export interface GetAllRolesResponse {
  data: RoleWithAbilities[];
}

export interface GetUserAbilitiesResponse extends UserAbilities {}

export interface GetUserRoleResponse extends RoleWithAbilities {}

export interface GrantAbilityResponse {
  message: string;
  abilityId: string;
}

export interface CheckPermissionsResponse {
  results: PermissionCheckResult[];
}

export interface CheckMyPermissionResponse {
  hasPermission: boolean;
}

export interface RbcMessageResponse {
  message: string;
}

export interface GetAbilitiesBySubjectResponse {
  subject: string;
  abilities: AbilityDefinition[];
}

export interface AbilityGroup {
  subject: string;
  abilities: AbilityDefinition[];
}
