import type { ReactNode } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { AlertCircle, Inbox } from 'lucide-react-native';

import { AppButton } from '@/components/AppButton';
import { colors, spacing, typography } from '@/styles/theme';

type StateViewProps = {
  type?: 'empty' | 'error' | 'loading';
  title?: string;
  description?: string;
  actionText?: string;
  onAction?: () => void;
  icon?: ReactNode;
};

export function StateView({
  type = 'empty',
  title,
  description,
  actionText,
  onAction,
  icon,
}: StateViewProps) {
  const fallbackTitle = {
    empty: '暂无数据',
    error: '加载失败',
    loading: '加载中...',
  }[type];

  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}>
        {icon ??
          (type === 'loading' ? (
            <ActivityIndicator color={colors.primary} />
          ) : type === 'error' ? (
            <AlertCircle color={colors.textMuted} size={34} />
          ) : (
            <Inbox color={colors.textMuted} size={34} />
          ))}
      </View>
      <Text style={styles.title}>{title ?? fallbackTitle}</Text>
      {description ? <Text style={styles.description}>{description}</Text> : null}
      {actionText && onAction ? (
        <View style={styles.action}>
          <AppButton title={actionText} variant="secondary" onPress={onAction} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    minHeight: 220,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    gap: spacing.sm,
  },
  iconWrap: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: colors.text,
    fontSize: typography.body,
    fontWeight: '500',
  },
  description: {
    color: colors.textMuted,
    fontSize: typography.caption,
    lineHeight: 19,
    textAlign: 'center',
  },
  action: {
    minWidth: 120,
    marginTop: spacing.sm,
  },
});
