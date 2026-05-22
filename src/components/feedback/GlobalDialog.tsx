import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { useFeedbackStore } from '@/store/useFeedbackStore';
import { colors, radius, spacing, typography } from '@/styles/theme';

export function GlobalDialog() {
  const dialog = useFeedbackStore((state) => state.dialog);
  const hideDialog = useFeedbackStore((state) => state.hideDialog);

  const handleCancel = () => {
    dialog?.onCancel?.();
    hideDialog();
  };

  const handleConfirm = () => {
    dialog?.onConfirm?.();
    hideDialog();
  };

  return (
    <Modal animationType="fade" transparent visible={Boolean(dialog)} onRequestClose={handleCancel}>
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.title}>{dialog?.title}</Text>
          {dialog?.message ? <Text style={styles.message}>{dialog.message}</Text> : null}
          <View style={styles.actions}>
            {dialog?.cancelText ? (
              <Pressable style={[styles.action, styles.cancel]} onPress={handleCancel}>
                <Text style={styles.cancelText}>{dialog.cancelText}</Text>
              </Pressable>
            ) : null}
            <Pressable style={[styles.action, styles.confirm]} onPress={handleConfirm}>
              <Text style={styles.confirmText}>{dialog?.confirmText ?? '确定'}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    padding: spacing.xl,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
  },
  card: {
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    padding: spacing.xl,
    gap: spacing.lg,
  },
  title: {
    color: colors.text,
    fontSize: typography.subtitle,
    fontWeight: '800',
  },
  message: {
    color: colors.textMuted,
    fontSize: typography.body,
    lineHeight: 22,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: spacing.md,
  },
  action: {
    minWidth: 84,
    minHeight: 40,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  cancel: {
    backgroundColor: colors.surfaceMuted,
  },
  confirm: {
    backgroundColor: colors.primary,
  },
  cancelText: {
    color: colors.text,
    fontWeight: '700',
  },
  confirmText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
