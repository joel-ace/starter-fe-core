# @ikerile/fe-core

Shared frontend core library for Ikerile web and mobile applications.

## Features

- **Authentication & User Management** - Complete auth flow with cookie-based sessions
- **Redux Store** - Pre-configured Redux Toolkit store with extension API
- **RTK Query API Client** - Type-safe API calls with automatic caching and token refresh
- **Form Validation** - Zod schemas with React Hook Form integration
- **Custom Hooks** - Ready-to-use hooks for auth, users, RBC, and permissions
- **Permissions** - Client-side and server-side permission checking helpers
- **Platform Agnostic** - Works with both React web and React Native

## Package Exports

| Export | Contents |
|---|---|
| `@ikerile/fe-core` | `createAppStore`, store types |
| `@ikerile/fe-core/api` | RTK Query endpoints and helpers |
| `@ikerile/fe-core/hooks` | All custom hooks |
| `@ikerile/fe-core/state` | Redux slices and memoized selectors |
| `@ikerile/fe-core/types` | TypeScript types |
| `@ikerile/fe-core/schemas` | Zod validation schemas |
| `@ikerile/fe-core/utils` | Utility functions (`parseCookies`, `areAbilitiesEqual`, `shallowEqual`, `useStableReference`, RBC helpers) |
| `@ikerile/fe-core/permissions` | `useRolePermissions`, `useUserPermissions` |
| `@ikerile/fe-core/constants` | `ABILITY_IDS_FIELD`, `MANAGE_ALL`, `CURRENT_USER_ID`, `CREATE_ROLE_TOAST_KEY` |

## Installation

### Prerequisites

You need a GitHub Personal Access Token (PAT) with `read:packages` scope.

1. Create a `.npmrc` file in your project root:

```bash
@ikerile:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_GITHUB_TOKEN
```

2. Install the package:

```bash
# Using yarn
yarn add @ikerile/fe-core

# Using npm
npm install @ikerile/fe-core
```

## Quick Start

### Web App Setup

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
  return (
    <Provider store={store}>
      {/* Your app */}
    </Provider>
  );
}
```

### React Native App Setup

```typescript
import { createAppStore, AppType } from '@ikerile/fe-core';
import { Provider } from 'react-redux';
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

function App() {
  return (
    <Provider store={store}>
      {/* Your app */}
    </Provider>
  );
}
```

## Development

This package is designed for local development using `yalc`.

### Local Development Workflow

**One-time setup** — install yalc globally and link fe-core into the consuming app:
```bash
npm install -g yalc

# In consuming app
yalc add @ikerile/fe-core
yarn install
```

**Daily development** — start both in separate terminals:
```bash
# Terminal 1: fe-core (rebuilds and pushes to consuming app on every change)
yarn dev:push

# Terminal 2: consuming app (HMR picks up changes automatically)
yarn dev
```

**One-off build** — builds and auto-pushes via the `postbuild` hook:
```bash
yarn build
```

**When done** — restore the published package in the consuming app:
```bash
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

## Hooks Reference

### Store hooks (`store.hooks.ts`)
- `useAppDispatch()` — typed Redux dispatch
- `useAppSelector()` — typed Redux selector

### Auth state (`authSlice`)
- `useIsAuthenticated()` → `boolean`
- `useIsLoading()` → `boolean`
- `useAuthState()` → full `AuthState`

### User state (`userSlice`)
- `useCurrentUser()` → `User | null`
- `useCurrentUserId()`, `useCurrentUserEmail()`, `useCurrentUserFullName()`
- `useIsEmailVerified()` → `boolean`
- `useUserState()` → full `UserState`

### RBC state (`useRbc.ts`)
- `useRoles()` — all roles + loading flag
- `useRole(roleId)` — single role by ID from store
- `useSystemRoles()` — system roles only
- `useCustomRoles()` — custom roles only
- `useRoleByName(name)` — find role by name
- `useUserAbilitiesState(userId, format?)` — fetches and returns user abilities
- `useUserRoleState(userId)` — fetches and returns user's assigned role
- `useRbcMetadata()` — metadata + `actions` + `subjects` arrays
- `useAbilitySelector(watch, setValue, roleAbilities?)` — ability toggle logic for role forms

### User data hooks (`useUsers.ts`)
- `useUsers(params?)` — paginated user list
- `useUser(userId)` — single user by ID
- `useAssignableRoles()` — roles the current user can assign (excludes SUPER_ADMIN unless current user is SUPER_ADMIN)

### Permission hooks (`usePermissions.ts`)
- `usePermissions(userId)` — client-side permission checks using cached abilities
  - `hasPermission(action, subject)` → `boolean`
  - `hasAnyPermission(permissions[])` → `boolean`
  - `hasAllPermissions(permissions[])` → `boolean`
  - Skips conditional abilities; handles `manage:all` wildcard; supports `'me'` as userId
- `useCheckPermission(action, subject)` — client-side single permission check using `selectMyAbilities`

### Permission helpers (`@ikerile/fe-core/permissions`)
- `useRolePermissions()` → `{ canCreateRole, canReadRole, canUpdateRole, canDeleteRole, canManageRole, isLoading }`
- `useUserPermissions()` → `{ canCreateUser, canReadUser, canUpdateUser, canDeleteUser, canManageUser, isLoading }`

### Utility hook
- `useLogout()` — calls logout mutation, returns `{ logout, isLoading }`

## Form Hooks

All form hooks use the `createFormHook` factory (`src/hooks/forms/createFormHook.ts`), which combines a Zod schema, RTK Query mutation, and default values into a `{ form, submit, isLoading }` tuple.

### Auth forms (`useAuthForms.ts`)
- `useLoginForm()`
- `useChangePasswordForm()`
- `useForgotPasswordForm()`
- `useResetPasswordForm(token)` — factory-style, takes a token and returns hook result directly

### User forms (`useUserForms.ts`)
- `useRegisterForm()`
- `useUpdateProfileForm()`

### RBC forms (`useRbcForms.ts`)
- `useCreateRoleForm()`
- `useUpdateRoleForm(roleId, initialData?)`
- `useAssignRoleForm()`
- `useGrantAbilityForm()`
- `useGrantRoleAbilityForm()`

## Publishing

This package is published to GitHub Packages.

### Manual Publishing

```bash
yarn build
npm publish
```

### Version Management

```bash
npm version patch   # 0.1.0 -> 0.1.1
npm version minor   # 0.1.1 -> 0.2.0
npm version major   # 0.2.0 -> 1.0.0
```

## License

UNLICENSED - Private package for Ikerile organization only.
