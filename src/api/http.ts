import { create, type AxiosError, type InternalAxiosRequestConfig } from 'axios';

import { env } from '@/config/env';
import { useAppStore } from '@/store/useAppStore';
import { feedback } from '@/utils/feedback';

type RequestConfig = InternalAxiosRequestConfig & {
  showLoading?: boolean;
  skipErrorToast?: boolean;
};

export const http = create({
  baseURL: env.apiBaseUrl,
  timeout: 15000,
});

http.interceptors.request.use((config: RequestConfig) => {
  const token = useAppStore.getState().token;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  if (config.showLoading) {
    feedback.showLoading();
  }

  return config;
});

http.interceptors.response.use(
  (response) => {
    const config = response.config as RequestConfig;
    if (config.showLoading) {
      feedback.hideLoading();
    }

    return response.data;
  },
  (error: AxiosError<{ message?: string }>) => {
    const config = error.config as RequestConfig | undefined;
    if (config?.showLoading) {
      feedback.hideLoading();
    }

    if (!config?.skipErrorToast) {
      const message = error.response?.data?.message ?? error.message ?? '请求失败';
      feedback.showToast(message, 'error');
    }

    return Promise.reject(error);
  },
);
