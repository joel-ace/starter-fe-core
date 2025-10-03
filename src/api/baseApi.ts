import { fetchBaseQuery, BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import type { CookieHandler } from '../types/api.types';

let cookieHandler: CookieHandler | undefined;
let configuredBaseUrl = '/';
let configuredCredentials: 'include' | 'omit' | 'same-origin' = 'include';
let configuredAppType: 'Web' | 'Mobile' = 'Web';

export function setCookieHandler(handler: CookieHandler | undefined) {
  cookieHandler = handler;
}

export function configureBaseQuery(
  baseUrl: string,
  credentials?: 'include' | 'omit' | 'same-origin',
  appType?: 'Web' | 'Mobile'
) {
  configuredBaseUrl = baseUrl;
  if (credentials) {
    configuredCredentials = credentials;
  }
  if (appType) {
    configuredAppType = appType;
  }
}

export const createDynamicBaseQuery = (): BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> => {
  return async (args, api, extraOptions) => {
    const baseQuery = fetchBaseQuery({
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

    return baseQuery(args, api, extraOptions);
  };
};
