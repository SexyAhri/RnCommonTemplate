import { ActivityIndicator, Modal, StyleSheet, Text, View } from 'react-native';

import { useFeedbackStore } from '@/store/useFeedbackStore';
import { radius, spacing, typography } from '@/styles/theme';

export function GlobalLoading() {
  const loadingCount = useFeedbackStore((state) => state.loadingCount);
  const loadingText = useFeedbackStore((state) => state.loadingText);

  return (
    <Modal animationType="fade" transparent visible={loadingCount > 0}>
      <View style={styles.backdrop}>
        <View style={styles.box}>
          <ActivityIndicator color="#FFFFFF" size="large" />
          <Text style={styles.text}>{loadingText ?? '加载中...'}</Text>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  box: {
    minWidth: 132,
    minHeight: 112,
    borderRadius: radius.lg,
    backgroundColor: 'rgba(0, 0, 0, 0.72)',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    boxShadow: '0 8px 16px rgba(0, 0, 0, 0.12)',
    elevation: 8,
  },
  text: {
    color: '#FFFFFF',
    fontSize: typography.caption,
  },
});
