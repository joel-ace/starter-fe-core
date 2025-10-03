// Utility to unwrap backend API responses
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  status: number;
}

export const unwrapApiResponse = <T>(response: ApiResponse<T> | undefined): T | undefined => {
  return response?.data;
};

export const unwrapApiResponseOrThrow = <T>(response: ApiResponse<T> | undefined): T => {
  if (!response?.data) {
    throw new Error('No data in API response');
  }
  return response.data;
};
