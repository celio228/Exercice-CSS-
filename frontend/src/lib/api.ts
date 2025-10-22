import axios, { AxiosError } from 'axios';
import type { ApiError } from '../types';

const rawBaseUrl = import.meta.env.VITE_API_BASE_URL as string | undefined;
export const API_BASE_URL = (rawBaseUrl ?? '').replace(/\/$/, '');

export const api = axios.create({
  baseURL: API_BASE_URL || 'http://localhost:8000/api',
  withCredentials: false,
});

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const apiError: ApiError = {
      message:
        (error.response?.data as any)?.message || error.message || 'Unknown error',
      errors: (error.response?.data as any)?.errors,
      status: error.response?.status,
    };
    return Promise.reject(apiError);
  }
);

export function resolveImageUrl(path?: string | null): string | undefined {
  if (!path) return undefined;
  if (/^https?:\/\//i.test(path)) return path;
  if (!API_BASE_URL) return path;
  const originBase = API_BASE_URL.replace(/\/api$/, '');
  return `${originBase}${path.startsWith('/') ? path : `/${path}`}`;
}
