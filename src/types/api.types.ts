import { BaseQueryFn, EndpointBuilder } from '@reduxjs/toolkit/query/react';
import { Reducer, Middleware } from '@reduxjs/toolkit';

export enum AppType {
  Web = 'Web',
  Mobile = 'Mobile'
}

export enum CredentialsType {
  Include = 'include',
  Omit = 'omit',
  SameOrigin = 'same-origin'
}

export interface CookieHandler {
  get: () => Promise<Record<string, unknown>>;
  set: (cookies: Record<string, unknown>) => Promise<void>;
}

export interface AppCoreConfig {
  baseUrl: string;
  credentials?: CredentialsType;
  cookieHandler?: CookieHandler;
  devTools?: boolean;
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

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  status: number;
}

export interface ApiErrorData {
  success?: boolean;
  message?: string;
  statusCode?: number;
}
