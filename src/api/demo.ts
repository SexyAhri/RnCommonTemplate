import { request } from '@/api/request';

type HealthResponse = {
  status: string;
};

export function getHealth() {
  return request.get<HealthResponse>('/health', {
    showLoading: true,
    skipErrorToast: true,
  });
}
