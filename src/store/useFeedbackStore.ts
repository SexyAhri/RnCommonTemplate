import { create } from 'zustand';

export type DialogOptions = {
  title: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
};

export type ToastOptions = {
  message: string;
  type?: 'info' | 'success' | 'error';
};

type FeedbackState = {
  loadingCount: number;
  loadingText?: string;
  dialog: DialogOptions | null;
  toast: ToastOptions | null;
  showLoading: (text?: string) => void;
  hideLoading: () => void;
  showDialog: (options: DialogOptions) => void;
  hideDialog: () => void;
  showToast: (options: ToastOptions) => void;
  hideToast: () => void;
};

export const useFeedbackStore = create<FeedbackState>((set) => ({
  loadingCount: 0,
  loadingText: undefined,
  dialog: null,
  toast: null,
  showLoading: (text) =>
    set((state) => ({
      loadingCount: state.loadingCount + 1,
      loadingText: text,
    })),
  hideLoading: () =>
    set((state) => {
      const nextCount = Math.max(0, state.loadingCount - 1);

      return {
        loadingCount: nextCount,
        loadingText: nextCount === 0 ? undefined : state.loadingText,
      };
    }),
  showDialog: (dialog) => set({ dialog }),
  hideDialog: () => set({ dialog: null }),
  showToast: (toast) => set({ toast }),
  hideToast: () => set({ toast: null }),
}));
