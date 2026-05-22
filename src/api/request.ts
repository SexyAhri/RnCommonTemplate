import type { AxiosRequestConfig } from 'axios';

import { http } from '@/api/http';

export const request = {
  get<T>(url: string, config?: AxiosRequestConfig) {
    return http.get<unknown, T>(url, config);
  },

  post<T, D = unknown>(url: string, data?: D, config?: AxiosRequestConfig) {
    return http.post<unknown, T>(url, data, config);
  },

  put<T, D = unknown>(url: string, data?: D, config?: AxiosRequestConfig) {
    return http.put<unknown, T>(url, data, config);
  },

  delete<T>(url: string, config?: AxiosRequestConfig) {
    return http.delete<unknown, T>(url, config);
  },
};
