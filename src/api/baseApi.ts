import {
  fetchBaseQuery,
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
  QueryReturnValue
} from '@reduxjs/toolkit/query/react';
import type { CookieHandler, ApiErrorData } from '../types/api.types';
import { AppType, CredentialsType } from '../types/api.types';
import { REFRESH_TOKEN_URL } from '../constants';
import { sessionFlag } from '../store/sessionFlag';

type BaseQueryResult = QueryReturnValue<unknown, FetchBaseQueryError, unknown>;

let cookieHandler: CookieHandler | undefined;
let configuredBaseUrl = '/';
let configuredCredentials: CredentialsType = CredentialsType.Include;
let configuredAppType: AppType = AppType.Web;

let refreshPromise: Promise<BaseQueryResult> | null = null;

export function setCookieHandler(handler: CookieHandler | undefined) {
  cookieHandler = handler;
}

export function configureBaseQuery(
  baseUrl: string,
  credentials?: CredentialsType,
  appType?: AppType
): void {
  configuredBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  if (credentials) {
    configuredCredentials = credentials;
  }
  if (appType) {
    configuredAppType = appType;
  }
}

let cachedBaseQuery: ReturnType<typeof fetchBaseQuery> | null = null;

export const createDynamicBaseQuery = (): BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> => {
  return async (args, api, extraOptions) => {
    // Create baseQuery once and cache it
    if (!cachedBaseQuery) {
      cachedBaseQuery = fetchBaseQuery({
        baseUrl: configuredBaseUrl,
        credentials: configuredCredentials,
        prepareHeaders: async (headers) => {
          headers.set('x-app-type', configuredAppType);

          // If cookie handler is provided (React Native), manually inject cookies
          if (cookieHandler) {
            try {
              const cookies = await cookieHandler.get();

              const cookieString = Object.entries(cookies)
                .map(([name, cookie]) => {
                  const value = typeof cookie === 'string' ? cookie : (cookie as { value: string }).value;
                  return `${name}=${value}`;
                })
                .join('; ');

              if (cookieString) {
                headers.set('Cookie', cookieString);
              }
            } catch (error) {
              console.error('Failed to get cookies:', error);
            }
          }

          return headers;
        },
      });
    }

    const baseQuery = cachedBaseQuery;

    // Execute the initial request
    let result = await baseQuery(args, api, extraOptions);

    // Check if we got a 401 "Missing access token" error
    if (result.error) {
      const errorData = result.error.data as ApiErrorData | undefined;

      const is401MissingToken =
        result.error.status === 401 &&
        errorData?.success === false &&
        errorData?.message === 'Missing access token' &&
        errorData?.statusCode === 401;

      if (is401MissingToken) {
        if (!sessionFlag.get()) {
          return result;
        }

        if (!refreshPromise) {
          refreshPromise = Promise.resolve(
            baseQuery(
              { url: REFRESH_TOKEN_URL, method: 'POST' },
              api,
              extraOptions
            )
          ).finally(() => {
            refreshPromise = null;
          });
        }

        const refreshResult = await refreshPromise;

        if (!refreshResult || refreshResult.error) {
          sessionFlag.clear();
          api.dispatch({ type: 'auth/logout' });
          return result;
        }

        result = await baseQuery(args, api, extraOptions);
      }
    }

    return result;
  };
};
