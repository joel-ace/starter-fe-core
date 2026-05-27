import { configureStore, Reducer, Middleware } from '@reduxjs/toolkit';
import { baseApi } from '../api/apiInstance';
import authReducer from './slices/authSlice';
import userReducer from './slices/userSlice';
import rbcReducer from './slices/rbcSlice';
import auditReducer from './slices/auditSlice';
import type { CookieHandler } from '../types/api.types';
import { AppType, CredentialsType } from '../types/api.types';
import { setCookieHandler, configureBaseQuery } from '../api/baseApi';
import { sessionResetMiddleware } from './middleware/sessionReset.middleware';

export interface StoreConfig {
  baseUrl: string;
  credentials?: CredentialsType;
  appType?: AppType;
  cookieHandler?: CookieHandler;
  extensions?: {
    reducers?: Record<string, Reducer>;
    middleware?: Middleware[];
  };
  devTools?: boolean;
}

export function createAppStore(config: StoreConfig) {
  const { baseUrl, credentials, appType, cookieHandler, extensions, devTools = true } = config;

  configureBaseQuery(baseUrl, credentials, appType);
  setCookieHandler(cookieHandler);

  const store = configureStore({
    reducer: {
      auth: authReducer,
      user: userReducer,
      rbc: rbcReducer,
      audit: auditReducer,
      [baseApi.reducerPath]: baseApi.reducer,
      ...extensions?.reducers,
    },
    middleware: (getDefaultMiddleware) => {
      const defaultMiddleware = getDefaultMiddleware();
      const apiMiddleware = baseApi.middleware;
      const extensionMiddleware = extensions?.middleware || [];

      return defaultMiddleware.concat(apiMiddleware, sessionResetMiddleware, ...extensionMiddleware);
    },
    devTools,
  });

  return store;
}

export type AppStore = ReturnType<typeof createAppStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
