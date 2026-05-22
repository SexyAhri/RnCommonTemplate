import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Home, ListTodo, Settings } from 'lucide-react-native';
import type { ComponentType } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, radius, spacing, typography } from '@/styles/theme';

const icons: Record<string, ComponentType<{ color: string; size: number; strokeWidth?: number }>> = {
  Home,
  DemoList: ListTodo,
  Settings,
};

export function AppTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, spacing.xs) }]}>
      {state.routes.map((route, index) => {
        const options = descriptors[route.key].options;
        const isFocused = state.index === index;
        const title =
          typeof options.tabBarLabel === 'string'
            ? options.tabBarLabel
            : options.title ?? route.name;
        const Icon = icons[route.name] ?? Home;
        const color = isFocused ? colors.tabActive : colors.tabInactive;

        const handlePress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const handleLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        return (
          <Pressable
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            onLongPress={handleLongPress}
            onPress={handlePress}
            style={({ pressed }) => [styles.item, pressed ? styles.pressed : null]}
          >
            <View style={styles.iconBox}>
              <Icon color={color} size={25} strokeWidth={isFocused ? 2.35 : 2.05} />
            </View>
            <Text style={[styles.label, isFocused ? styles.activeLabel : null]}>{title}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.sm,
    paddingTop: 3,
  },
  item: {
    flex: 1,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 1,
    borderRadius: radius.sm,
  },
  pressed: {
    opacity: 0.68,
  },
  iconBox: {
    width: 32,
    height: 29,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    color: colors.tabInactive,
    fontSize: typography.tab,
    fontWeight: '500',
    lineHeight: 14,
  },
  activeLabel: {
    color: colors.tabActive,
    fontWeight: '500',
  },
});
