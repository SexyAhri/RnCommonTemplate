import type { ReactNode } from 'react';
import { Eye, EyeOff } from 'lucide-react-native';
import { useState } from 'react';
import type { TextInputProps } from 'react-native';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { colors, radius, spacing, typography } from '@/styles/theme';

type AppInputProps = TextInputProps & {
  label?: string;
  error?: string;
  left?: ReactNode;
  secureToggle?: boolean;
};

export function AppInput({
  label,
  error,
  left,
  secureToggle = false,
  secureTextEntry,
  style,
  ...props
}: AppInputProps) {
  const [visible, setVisible] = useState(false);
  const shouldSecure = secureToggle ? !visible : secureTextEntry;

  return (
    <View style={styles.wrap}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={[styles.inputWrap, error ? styles.inputError : null]}>
        {left ? <View style={styles.left}>{left}</View> : null}
        <TextInput
          placeholderTextColor={colors.placeholder}
          secureTextEntry={shouldSecure}
          style={[styles.input, style]}
          {...props}
        />
        {secureToggle ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => setVisible((current) => !current)}
            style={styles.eyeButton}
          >
            {visible ? (
              <EyeOff color={colors.textMuted} size={20} />
            ) : (
              <Eye color={colors.textMuted} size={20} />
            )}
          </Pressable>
        ) : null}
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.sm,
  },
  label: {
    color: colors.textMuted,
    fontSize: typography.caption,
  },
  inputWrap: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.sm,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
  },
  inputError: {
    borderColor: colors.danger,
  },
  left: {
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    minWidth: 0,
    color: colors.text,
    fontSize: typography.body,
    paddingVertical: 0,
  },
  eyeButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  error: {
    color: colors.danger,
    fontSize: typography.caption,
  },
});
