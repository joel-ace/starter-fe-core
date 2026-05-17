# @ikerile/fe-core

Shared frontend core library for Ikerile web and mobile applications.

## Features

- 🔐 **Authentication & User Management** - Complete auth flow with cookie-based sessions
- 🏪 **Redux Store** - Pre-configured Redux Toolkit store with extension API
- 📡 **RTK Query API Client** - Type-safe API calls with automatic caching
- 📝 **Form Validation** - Zod schemas with React Hook Form integration
- 🎣 **Custom Hooks** - Ready-to-use hooks for auth, user, and forms
- 📱 **Platform Agnostic** - Works with both React web and React Native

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
import { createAppStore } from '@ikerile/fe-core';
import { Provider } from 'react-redux';

// Create store with web-specific configuration
const store = createAppStore({
  baseUrl: 'https://localhost:443',
  credentials: 'include', // Auto-handle cookies in browser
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
import { createAppStore } from '@ikerile/fe-core';
import { Provider } from 'react-redux';
import CookieManager from '@react-native-cookies/cookies';

// Create store with mobile-specific configuration
const store = createAppStore({
  baseUrl: 'https://localhost:443',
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
yarn dev

# Terminal 2: consuming app (HMR picks up changes automatically)
yarn dev
```

**When done** — restore the published package in the consuming app:
```bash
yalc remove @ikerile/fe-core
yarn install
```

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
