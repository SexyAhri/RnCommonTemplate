import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { Bell, LogIn, LogOut, LoaderCircle } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { AppButton } from '@/components/AppButton';
import { ListGroup } from '@/components/list/ListGroup';
import { ListItem } from '@/components/list/ListItem';
import { SectionTitle } from '@/components/list/SectionTitle';
import { Screen } from '@/components/Screen';
import type { RootStackParamList } from '@/navigation/types';
import { useAppStore } from '@/store/useAppStore';
import { colors, spacing } from '@/styles/theme';
import { feedback } from '@/utils/feedback';
import { session } from '@/utils/session';

type Navigation = NativeStackNavigationProp<RootStackParamList>;

export function HomePage() {
  const navigation = useNavigation<Navigation>();
  const token = useAppStore((state) => state.token);
  const user = useAppStore((state) => state.user);

  const handleDialog = () => {
    feedback.showDialog({
      title: '通用弹窗',
      message: '这里适合做确认删除、退出登录、权限说明等通用交互。',
      cancelText: '取消',
      confirmText: '知道了',
      onConfirm: () => feedback.showToast('已确认', 'success'),
    });
  };

  const handleLoading = () => {
    feedback.showLoading('模拟加载中');
    setTimeout(() => {
      feedback.hideLoading();
      feedback.showToast('加载完成', 'success');
    }, 1200);
  };

  const handleSession = async () => {
    if (token) {
      await session.clear();
      feedback.showToast('已退出登录', 'info');
      return;
    }

    navigation.navigate('Login');
  };

  return (
    <Screen title="React Native 通用模板" description="导航、状态、请求、弹窗、加载和本地存储已经串好">
      <SectionTitle>模板能力</SectionTitle>
      <ListGroup>
        <Capability label="TypeScript 严格模式" />
        <Capability label="React Navigation 栈 + 底部标签" />
        <Capability label="Zustand 全局状态" />
        <Capability label="Axios + React Query 请求基础" />
        <Capability label="AsyncStorage 本地存储工具" />
        <Capability label="全局弹窗、加载和 Toast" isLast />
      </ListGroup>

      <View style={styles.actions}>
        <AppButton title="打开弹窗" icon={<Bell color="#FFFFFF" size={18} />} onPress={handleDialog} />
        <AppButton
          title="显示加载"
          icon={<LoaderCircle color={colors.primary} size={18} />}
          variant="secondary"
          onPress={handleLoading}
        />
        <AppButton
          title={token ? '退出登录' : '去登录'}
          icon={
            token ? (
              <LogOut color={colors.primary} size={18} />
            ) : (
              <LogIn color={colors.primary} size={18} />
            )
          }
          variant="secondary"
          onPress={() => void handleSession()}
        />
      </View>

      <SectionTitle>当前会话</SectionTitle>
      <ListGroup>
        <ListItem
          description={token ?? '暂无 Token'}
          isLast
          title={user?.name ?? '未登录'}
          value={token ? '已登录' : '未登录'}
        />
      </ListGroup>
    </Screen>
  );
}

function Capability({ label, isLast = false }: { label: string; isLast?: boolean }) {
  return <ListItem isLast={isLast} left={<View style={styles.dot} />} title={label} />;
}

const styles = StyleSheet.create({
  dot: {
    width: 5,
    height: 5,
    borderRadius: 999,
    backgroundColor: colors.primary,
  },
  actions: {
    marginTop: spacing.md,
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
  },
});
