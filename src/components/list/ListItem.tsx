import type { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, spacing, typography } from '@/styles/theme';

type ListItemProps = {
  title: string;
  description?: string;
  value?: string;
  left?: ReactNode;
  right?: ReactNode;
  isLast?: boolean;
  showChevron?: boolean;
  onPress?: () => void;
};

export function ListItem({
  title,
  description,
  value,
  left,
  right,
  isLast = false,
  showChevron,
  onPress,
}: ListItemProps) {
  const clickable = Boolean(onPress);

  return (
    <Pressable
      accessibilityRole={clickable ? 'button' : undefined}
      disabled={!clickable}
      onPress={onPress}
      style={({ pressed }) => [styles.wrap, pressed && clickable ? styles.pressed : null]}
    >
      <View style={[styles.inner, isLast ? styles.lastInner : null]}>
        {left ? <View style={styles.left}>{left}</View> : null}
        <View style={styles.textBox}>
          <Text numberOfLines={1} style={styles.title}>
            {title}
          </Text>
          {description ? (
            <Text numberOfLines={1} style={styles.description}>
              {description}
            </Text>
          ) : null}
        </View>
        {value ? (
          <Text numberOfLines={1} style={styles.value}>
            {value}
          </Text>
        ) : null}
        {right}
        {showChevron || clickable ? <ChevronRight color={colors.textMuted} size={18} /> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: colors.surface,
  },
  pressed: {
    backgroundColor: colors.surfaceMuted,
  },
  inner: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginLeft: spacing.lg,
    paddingRight: spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  lastInner: {
    borderBottomWidth: 0,
  },
  left: {
    width: 24,
    alignItems: 'center',
  },
  textBox: {
    flex: 1,
    minWidth: 0,
    gap: spacing.xs,
    paddingVertical: spacing.md,
  },
  title: {
    color: colors.text,
    fontSize: typography.body,
    fontWeight: '500',
  },
  description: {
    color: colors.textMuted,
    fontSize: typography.caption,
    lineHeight: 18,
  },
  value: {
    maxWidth: 120,
    color: colors.textMuted,
    fontSize: typography.caption,
  },
});
