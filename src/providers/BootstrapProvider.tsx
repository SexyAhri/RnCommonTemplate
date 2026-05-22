import type { PropsWithChildren } from 'react';
import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { useAppStore } from '@/store/useAppStore';
import { colors, spacing, typography } from '@/styles/theme';
import { session } from '@/utils/session';

export function BootstrapProvider({ children }: PropsWithChildren) {
  const isBootstrapped = useAppStore((state) => state.isBootstrapped);

  useEffect(() => {
    void session.bootstrap();
  }, []);

  if (!isBootstrapped) {
    return (
      <View style={styles.container}>
        <ActivityIndicator color={colors.primary} />
        <Text style={styles.text}>正在启动...</Text>
      </View>
    );
  }

  return children;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    backgroundColor: colors.background,
  },
  text: {
    color: colors.textMuted,
    fontSize: typography.caption,
  },
});
