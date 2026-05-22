import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LockKeyhole, Smartphone } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/AppButton';
import { AppInput } from '@/components/AppInput';
import { Screen } from '@/components/Screen';
import type { RootStackParamList } from '@/navigation/types';
import { colors, spacing, typography } from '@/styles/theme';
import { feedback } from '@/utils/feedback';
import { session } from '@/utils/session';
import { isPhone, minLength } from '@/utils/validators';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

type FormErrors = {
  phone?: string;
  password?: string;
};

export function LoginPage({ navigation }: Props) {
  const [phone, setPhone] = useState('13800138000');
  const [password, setPassword] = useState('123456');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const nextErrors: FormErrors = {};

    if (!isPhone(phone)) {
      nextErrors.phone = '请输入 11 位手机号';
    }

    if (!minLength(password, 6)) {
      nextErrors.password = '密码至少 6 位';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) {
      return;
    }

    try {
      setSubmitting(true);
      await new Promise((resolve) => setTimeout(resolve, 500));
      await session.save(`demo-token-${Date.now()}`, {
        id: '1',
        name: '模板用户',
        phone,
      });
      feedback.showToast('登录成功', 'success');
      navigation.goBack();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Screen title="登录" description="演示登录态写入与启动恢复" showBack contentPadding="normal">
      <View style={styles.hero}>
        <Text style={styles.title}>欢迎回来</Text>
        <Text style={styles.subtitle}>这里是模板登录页示例，接真实接口时替换提交逻辑即可。</Text>
      </View>

      <View style={styles.form}>
        <AppInput
          error={errors.phone}
          keyboardType="phone-pad"
          label="手机号"
          left={<Smartphone color={colors.textMuted} size={20} />}
          maxLength={11}
          onChangeText={setPhone}
          placeholder="请输入手机号"
          value={phone}
        />
        <AppInput
          error={errors.password}
          label="密码"
          left={<LockKeyhole color={colors.textMuted} size={20} />}
          onChangeText={setPassword}
          placeholder="请输入密码"
          secureToggle
          value={password}
        />
        <AppButton loading={submitting} title="登录" onPress={() => void handleSubmit()} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    marginTop: spacing.lg,
    gap: spacing.sm,
  },
  title: {
    color: colors.text,
    fontSize: typography.title,
    fontWeight: '700',
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: typography.body,
    lineHeight: 23,
  },
  form: {
    marginTop: spacing.xl,
    gap: spacing.lg,
  },
});
