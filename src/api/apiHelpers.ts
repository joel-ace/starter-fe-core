import type { ApiResponse } from '../types/api.types';

// Utility to unwrap backend API responses
export const unwrapApiResponse = <T>(response: { data: T }): T => {
  return response.data;
};

export const unwrapApiResponseOrThrow = <T>(response: ApiResponse<T> | undefined): T => {
  if (!response?.data) {
    throw new Error('No data in API response');
  }
  return response.data;
};
