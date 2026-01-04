import axios, { AxiosError, AxiosInstance } from 'axios';
import type { ApiResponse } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiResponse<unknown>>) => {
    const message = error.response?.data?.error?.message || 'An unexpected error occurred';
    console.error('API Error:', message, error.response?.data);
    return Promise.reject(error);
  }
);

// Helper function to extract data from response
export async function fetchApi<T>(url: string, config?: Parameters<typeof apiClient.get>[1]): Promise<T> {
  const response = await apiClient.get<ApiResponse<T>>(url, config);
  if (!response.data.success || !response.data.data) {
    throw new Error(response.data.error?.message || 'Request failed');
  }
  return response.data.data;
}

export async function postApi<T, D = unknown>(url: string, data?: D): Promise<T> {
  const response = await apiClient.post<ApiResponse<T>>(url, data);
  if (!response.data.success || !response.data.data) {
    throw new Error(response.data.error?.message || 'Request failed');
  }
  return response.data.data;
}

export async function putApi<T, D = unknown>(url: string, data?: D): Promise<T> {
  const response = await apiClient.put<ApiResponse<T>>(url, data);
  if (!response.data.success || !response.data.data) {
    throw new Error(response.data.error?.message || 'Request failed');
  }
  return response.data.data;
}

export async function deleteApi<T>(url: string): Promise<T> {
  const response = await apiClient.delete<ApiResponse<T>>(url);
  if (!response.data.success || !response.data.data) {
    throw new Error(response.data.error?.message || 'Request failed');
  }
  return response.data.data;
}
