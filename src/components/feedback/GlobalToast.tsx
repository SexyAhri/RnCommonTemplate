import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useFeedbackStore } from '@/store/useFeedbackStore';
import { colors, radius, spacing, typography } from '@/styles/theme';

const toastColors = {
  info: colors.text,
  success: colors.success,
  error: colors.danger,
};

export function GlobalToast() {
  const toast = useFeedbackStore((state) => state.toast);
  const hideToast = useFeedbackStore((state) => state.hideToast);

  useEffect(() => {
    if (!toast) {
      return;
    }

    const timer = setTimeout(hideToast, 1800);
    return () => clearTimeout(timer);
  }, [hideToast, toast]);

  if (!toast) {
    return null;
  }

  return (
    <View style={styles.wrap}>
      <View style={[styles.toast, { borderLeftColor: toastColors[toast.type ?? 'info'] }]}>
        <Text style={styles.text}>{toast.message}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    top: 64,
    left: spacing.lg,
    right: spacing.lg,
    alignItems: 'center',
    pointerEvents: 'none',
  },
  toast: {
    maxWidth: 360,
    borderLeftWidth: 4,
    borderRadius: radius.md,
    backgroundColor: 'rgba(0, 0, 0, 0.78)',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    boxShadow: '0 6px 12px rgba(0, 0, 0, 0.12)',
    elevation: 6,
  },
  text: {
    color: '#FFFFFF',
    fontSize: typography.caption,
    fontWeight: '700',
  },
});
