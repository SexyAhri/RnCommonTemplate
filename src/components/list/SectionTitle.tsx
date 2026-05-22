import type { PropsWithChildren } from 'react';
import { StyleSheet, Text } from 'react-native';

import { colors, spacing, typography } from '@/styles/theme';

export function SectionTitle({ children }: PropsWithChildren) {
  return <Text style={styles.title}>{children}</Text>;
}

const styles = StyleSheet.create({
  title: {
    paddingHorizontal: spacing.lg,
    color: colors.textMuted,
    fontSize: typography.caption,
  },
});
