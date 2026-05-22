import { Trash2 } from 'lucide-react-native';

import { AppButton } from '@/components/AppButton';
import { ListGroup } from '@/components/list/ListGroup';
import { SettingSwitchItem } from '@/components/list/SettingSwitchItem';
import { Screen } from '@/components/Screen';
import { colors } from '@/styles/theme';
import { feedback } from '@/utils/feedback';
import { session } from '@/utils/session';

export function SettingsPage() {
  const handleClear = () => {
    feedback.showDialog({
      title: '清除应用数据',
      message: '这会清除模板里预置的本地缓存键，并重置当前登录态。',
      cancelText: '取消',
      confirmText: '清除',
      onConfirm: async () => {
        await session.clear();
        feedback.showToast('已清除应用数据', 'success');
      },
    });
  };

  return (
    <Screen title="设置" description="账号、偏好、缓存和版本信息">
      <ListGroup>
        <SettingSwitchItem title="消息通知" description="示例开关，可替换成真实偏好存储。" />
        <SettingSwitchItem title="自动登录" description="结合本地 token 和接口校验实现。" defaultValue isLast />
      </ListGroup>

      <AppButton
        title="清除应用数据"
        icon={<Trash2 color={colors.primary} size={18} />}
        variant="secondary"
        onPress={handleClear}
      />
    </Screen>
  );
}
