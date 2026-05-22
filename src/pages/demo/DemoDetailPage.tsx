import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { StateView } from '@/components/StateView';
import type { RootStackParamList } from '@/navigation/types';
import { getDemoItem } from '@/pages/demo/mockData';
import { colors, spacing, typography } from '@/styles/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'DemoDetail'>;

export function DemoDetailPage({ route }: Props) {
  const item = getDemoItem(route.params.id);

  if (!item) {
    return (
      <Screen title="详情" showBack scroll={false}>
        <StateView type="empty" description="这条数据不存在或已被删除。" />
      </Screen>
    );
  }

  return (
    <Screen title={route.params.title} description="详情页演示自定义返回页头" showBack>
      <View style={styles.group}>
        <Text style={styles.label}>标题</Text>
        <Text style={styles.value}>{item.title}</Text>
      </View>
      <View style={styles.group}>
        <Text style={styles.label}>描述</Text>
        <Text style={styles.value}>{item.description}</Text>
      </View>
      <View style={styles.group}>
        <Text style={styles.label}>时间</Text>
        <Text style={styles.value}>{item.time}</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  group: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    gap: spacing.sm,
  },
  label: {
    color: colors.textMuted,
    fontSize: typography.caption,
  },
  value: {
    color: colors.text,
    fontSize: typography.body,
    lineHeight: 24,
  },
});
