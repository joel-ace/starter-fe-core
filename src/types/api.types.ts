import { BaseQueryFn, EndpointBuilder } from '@reduxjs/toolkit/query/react';
import { Reducer, Middleware } from '@reduxjs/toolkit';

export interface AppCoreConfig {
  baseUrl: string;
  credentials?: 'include' | 'omit' | 'same-origin';
  cookieHandler?: CookieHandler;
  devTools?: boolean;
}

export interface CookieHandler {
  get: () => Promise<Record<string, unknown>>;
  set: (cookies: Record<string, unknown>) => Promise<void>;
}

export type ApiBuilder = EndpointBuilder<BaseQueryFn, string, string>;

export interface BaseApi {
  reducerPath: string;
  reducer: Reducer;
  middleware: Middleware;
  injectEndpoints: <Endpoints>(options: {
    endpoints: (build: ApiBuilder) => Endpoints
  }) => BaseApi & Endpoints;
}
