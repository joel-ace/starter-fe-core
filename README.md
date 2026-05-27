# @ikerile/fe-core

Private npm package containing shared frontend code for Ikerile's web and mobile applications. Provides a complete state management solution with Redux Toolkit, RTK Query API clients, authentication flows, role-based access control (RBC), audit log access, form validation, and custom hooks.

**Published to**: GitHub Package Registry (`npm.pkg.github.com`)  
**Consumers**: `frontend` (web), future React Native mobile app

## Package Exports

| Export | Contents |
|---|---|
| `@ikerile/fe-core` | `createAppStore`, store types |
| `@ikerile/fe-core/api` | RTK Query endpoints and helpers (`authApi`, `usersApi`, `rbcApi`, `auditApi`) |
| `@ikerile/fe-core/hooks` | All custom hooks |
| `@ikerile/fe-core/state` | Redux slices and memoized selectors |
| `@ikerile/fe-core/types` | TypeScript types |
| `@ikerile/fe-core/schemas` | Zod validation schemas |
| `@ikerile/fe-core/utils` | `parseCookies`, `areAbilitiesEqual`, `shallowEqual`, `useStableReference`, RBC helpers |
| `@ikerile/fe-core/permissions` | `useRolePermissions`, `useUserPermissions` |
| `@ikerile/fe-core/constants` | `ABILITY_IDS_FIELD`, `MANAGE_ALL`, `CURRENT_USER_ID`, `CREATE_ROLE_TOAST_KEY`, `REFRESH_TOKEN_URL` |

## Installation

### From GitHub Packages

Create a `.npmrc` file in your project root:

```
@ikerile:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_GITHUB_TOKEN
```

Requires a GitHub PAT with `read:packages` scope.

```bash
yarn add @ikerile/fe-core
# or
npm install @ikerile/fe-core
```

## Quick Start

### Web App

```typescript
import { createAppStore, CredentialsType, AppType } from '@ikerile/fe-core';
import { Provider } from 'react-redux';

const store = createAppStore({
  baseUrl: 'https://localhost:443',
  credentials: CredentialsType.Include,
  appType: AppType.Web,
  devTools: true,
});

function App() {
  return <Provider store={store}>{/* ... */}</Provider>;
}
```

### React Native App

```typescript
import { createAppStore, AppType } from '@ikerile/fe-core';
import CookieManager from '@react-native-cookies/cookies';

const store = createAppStore({
  baseUrl: 'https://localhost:443',
  appType: AppType.Mobile,
  cookieHandler: {
    get: () => CookieManager.get('https://localhost:443'),
    set: (cookies) => CookieManager.set('https://localhost:443', cookies),
  },
  devTools: __DEV__,
});
```

## Development Commands

```bash
yarn dev           # Watch mode — rebuilds on changes (no auto-push)
yarn dev:push      # Watch mode + auto-push to linked apps on every rebuild
yarn build         # Production build (auto-runs yalc push --private via postbuild)
yarn type-check    # TypeScript type checking without emit
yarn lint          # ESLint on src/
yarn clean         # Remove dist/
```

### Local Development Workflow

```bash
# One-time setup in consuming app:
npm install -g yalc
yalc add @ikerile/fe-core
yarn install

# Daily development (two terminals):
# Terminal 1 — fe-core:
yarn dev:push       # Rebuilds and pushes on every change

# Terminal 2 — consuming app:
yarn dev            # HMR picks up changes automatically

# When done — restore published package:
yalc remove @ikerile/fe-core
yarn install
```

## API Endpoints

### Auth (`authApi`) — 12 endpoints
`login`, `logout`, `refreshToken`, `verifyEmail`, `resendVerificationEmail`, `forgotPassword`, `validateResetToken`, `resetPassword`, `changePassword`, `changeEmail`, `verifyEmailChange`, `cancelEmailChange`

### Users (`usersApi`) — 6 endpoints
`register`, `getCurrentUser`, `getUserById`, `getUsers`, `updateUser`, `deleteUser`

### RBC (`rbcApi`) — 12 endpoints
`createRole`, `getAllRoles`, `getRoleById`, `updateRole`, `deleteRole`, `getRbcMetadata`, `assignRole`, `removeRole`, `getUserRole`, `setDirectAbilities`, `getUserAbilities`, `checkPermissions`

### Audit (`auditApi`) — 1 endpoint
`getAuditLogs` — cursor-paginated, supports filtering by `actorId`, `action`, `subject`, `outcome`, date range, and `excludeActions`

## Hooks Reference

### Store hooks
- `useAppDispatch()` — typed Redux dispatch
- `useAppSelector()` — typed Redux selector

### Auth state
- `useIsAuthenticated()` → `boolean`
- `useIsLoading()` → `boolean`
- `useAuthState()` → full `AuthState`

### User state
- `useCurrentUser()` → `User | null`
- `useCurrentUserId()`, `useCurrentUserEmail()`, `useCurrentUserFullName()`
- `useIsEmailVerified()` → `boolean`
- `useUserState()` → full `UserState`

### RBC (`useRbc.ts`)
- `useRoles()` — all roles + loading flag
- `useRole(roleId)` — single role by ID from Redux store
- `useSystemRoles()` — system roles only
- `useCustomRoles()` — custom roles only
- `useRoleByName(name)` — find role by name
- `useUserAbilitiesState(userId, format?)` — fetches and returns user abilities
- `useUserRoleState(userId)` — fetches and returns user's assigned role
- `useRbcMetadata()` — metadata + `actions` + `subjects` arrays
- `useAbilitySelector(watch, setValue, roleAbilities?)` — ability toggle logic for role forms

### User data (`useUsers.ts`)
- `useUsers(params?)` — paginated user list
- `useUser(userId)` — single user by ID
- `useAssignableRoles()` — roles the current user can assign (excludes SUPER_ADMIN unless current user is SUPER_ADMIN)

### Audit logs (`useAuditLogs.ts`)
- `useRecentUserAuditLogs()` — fetches the current user's recent activity (actorId `'me'`, excludes token refresh events, limit 10); returns `{ logs, isLoading, error }`

### Permissions
- `usePermissions(userId)` — client-side checks; supports `'me'` as userId
  - `hasPermission(action, subject)` → `boolean`
  - `hasAnyPermission(permissions[])` → `boolean`
  - `hasAllPermissions(permissions[])` → `boolean`
- `useCheckPermission(action, subject)` — synchronous single permission check from `selectMyAbilities`
- `useLogout()` — calls logout mutation; returns `{ logout, isLoading }`

### Permission helpers (`@ikerile/fe-core/permissions`)
- `useRolePermissions()` → `{ canCreateRole, canReadRole, canUpdateRole, canDeleteRole, canManageRole, isLoading }`
- `useUserPermissions()` → `{ canCreateUser, canReadUser, canUpdateUser, canDeleteUser, canManageUser, isLoading }`

## Form Hooks

All form hooks use the `createFormHook` factory — combines Zod schema, RTK Query mutation, and default values into a `{ form, submit, isLoading }` tuple.

### Auth forms (`useAuthForms.ts`)
- `useLoginForm()`
- `useChangePasswordForm()`
- `useForgotPasswordForm()`
- `useResetPasswordForm(token)` — factory-style, takes token and returns result directly

### User forms (`useUserForms.ts`)
- `useRegisterForm()`
- `useUpdateProfileForm()`

### RBC forms (`useRbcForms.ts`)
- `useCreateRoleForm()`
- `useUpdateRoleForm(roleId, initialData?)`
- `useAssignRoleForm()`
- `useGrantAbilityForm()`
- `useGrantRoleAbilityForm()`

## Redux Store

**Core reducers**: `authSlice`, `userSlice`, `rbcSlice`, `auditSlice`

The `auditSlice` stores logs keyed by `actorId` — populated automatically when `getAuditLogs` queries resolve.

**Consumer apps can inject custom reducers and middleware** via `extensions`:
```typescript
createAppStore({
  ...config,
  extensions: {
    reducers: { ui: uiReducer },
    middleware: [customMiddleware],
  },
})
```

**Automatic token refresh**: The base query intercepts 401 "Missing access token" errors, calls `/auth/refresh-token`, and retries — with promise deduplication for concurrent requests.

## Publishing

```bash
npm version patch   # 0.1.0 → 0.1.1
yarn build          # Builds and auto-pushes to any linked yalc apps
npm publish         # Publish to GitHub Packages
```

## License

UNLICENSED — Private package for Ikerile organization only.
