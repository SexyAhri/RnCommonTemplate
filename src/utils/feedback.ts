import { useFeedbackStore } from '@/store/useFeedbackStore';
import type { DialogOptions } from '@/store/useFeedbackStore';

export const feedback = {
  showLoading(text?: string) {
    useFeedbackStore.getState().showLoading(text);
  },

  hideLoading() {
    useFeedbackStore.getState().hideLoading();
  },

  showDialog(options: DialogOptions) {
    useFeedbackStore.getState().showDialog(options);
  },

  showToast(message: string, type: 'info' | 'success' | 'error' = 'info') {
    useFeedbackStore.getState().showToast({ message, type });
  },
};
