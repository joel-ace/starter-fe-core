import { createApi } from '@reduxjs/toolkit/query/react';
import { createDynamicBaseQuery } from './baseApi';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: createDynamicBaseQuery(),
  tagTypes: ['User', 'Auth', 'Role'],
  endpoints: () => ({}),
});

export const baseApi = api;
