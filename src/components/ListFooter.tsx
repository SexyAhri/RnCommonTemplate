import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { colors, spacing, typography } from '@/styles/theme';

type ListFooterProps = {
  loading?: boolean;
  finished?: boolean;
};

export function ListFooter({ loading = false, finished = false }: ListFooterProps) {
  if (!loading && !finished) {
    return <View style={styles.spacer} />;
  }

  return (
    <View style={styles.container}>
      {loading ? <ActivityIndicator color={colors.primary} size="small" /> : null}
      <Text style={styles.text}>{loading ? '加载更多...' : '没有更多了'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  spacer: {
    height: spacing.xl,
  },
  container: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  text: {
    color: colors.textMuted,
    fontSize: typography.caption,
  },
});
