import type { PropsWithChildren, ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ChevronLeft } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, radius, spacing, typography } from '@/styles/theme';

type ScreenProps = PropsWithChildren<{
  scroll?: boolean;
  title?: string;
  description?: string;
  headerShown?: boolean;
  headerLeft?: ReactNode;
  headerRight?: ReactNode;
  showBack?: boolean;
  onBack?: () => void;
  contentPadding?: 'none' | 'compact' | 'normal';
  contentStyle?: StyleProp<ViewStyle>;
  footer?: ReactNode;
}>;

export function Screen({
  children,
  scroll = true,
  title,
  description,
  headerShown = true,
  headerLeft,
  headerRight,
  showBack,
  onBack,
  contentPadding = 'none',
  contentStyle,
  footer,
}: ScreenProps) {
  const navigation = useNavigation();
  const canGoBack = navigation.canGoBack();
  const shouldShowBack = showBack ?? false;
  const contentPaddingStyle = contentPaddingStyles[contentPadding];

  const handleBack = () => {
    if (onBack) {
      onBack();
      return;
    }

    if (canGoBack) {
      navigation.goBack();
    }
  };

  if (scroll) {
    return (
      <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
        {headerShown ? (
          <ScreenHeader
            description={description}
            headerLeft={headerLeft}
            headerRight={headerRight}
            onBack={handleBack}
            showBack={shouldShowBack}
            title={title}
          />
        ) : null}
        <ScrollView
          contentContainerStyle={[styles.content, contentPaddingStyle, contentStyle]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
        {footer}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
      {headerShown ? (
        <ScreenHeader
          description={description}
          headerLeft={headerLeft}
          headerRight={headerRight}
          onBack={handleBack}
          showBack={shouldShowBack}
          title={title}
        />
      ) : null}
      <View style={[styles.content, styles.staticContent, contentPaddingStyle, contentStyle]}>
        {children}
      </View>
      {footer}
    </SafeAreaView>
  );
}

type ScreenHeaderProps = {
  title?: string;
  description?: string;
  headerLeft?: ReactNode;
  headerRight?: ReactNode;
  showBack: boolean;
  onBack: () => void;
};

function ScreenHeader({
  title,
  description,
  headerLeft,
  headerRight,
  showBack,
  onBack,
}: ScreenHeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.headerSide}>
        {headerLeft ??
          (showBack ? (
            <Pressable accessibilityRole="button" onPress={onBack} style={styles.backButton}>
              <ChevronLeft color={colors.text} size={26} />
            </Pressable>
          ) : null)}
      </View>

      <View style={styles.headerCenter}>
        {title ? (
          <Text numberOfLines={1} style={styles.headerTitle}>
            {title}
          </Text>
        ) : null}
        {description ? (
          <Text numberOfLines={1} style={styles.headerDescription}>
            {description}
          </Text>
        ) : null}
      </View>

      <View style={[styles.headerSide, styles.headerRight]}>{headerRight}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.sm,
  },
  headerSide: {
    width: 64,
    minHeight: 52,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  headerRight: {
    alignItems: 'flex-end',
  },
  headerCenter: {
    flex: 1,
    minWidth: 0,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 1,
  },
  headerTitle: {
    maxWidth: '100%',
    color: colors.text,
    fontSize: typography.navTitle,
    fontWeight: '600',
    lineHeight: 22,
  },
  headerDescription: {
    maxWidth: '100%',
    color: colors.textMuted,
    fontSize: typography.tab,
    lineHeight: 14,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flexGrow: 1,
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
    gap: spacing.md,
  },
  staticContent: {
    flex: 1,
  },
});

const contentPaddingStyles = StyleSheet.create({
  none: {
    paddingHorizontal: 0,
  },
  compact: {
    paddingHorizontal: spacing.sm,
  },
  normal: {
    paddingHorizontal: spacing.lg,
  },
});
