import { useState } from 'react';
import { Switch } from 'react-native';

import { ListItem } from '@/components/list/ListItem';
import { colors } from '@/styles/theme';

type SettingSwitchItemProps = {
  title: string;
  description?: string;
  defaultValue?: boolean;
  isLast?: boolean;
  onValueChange?: (value: boolean) => void;
};

export function SettingSwitchItem({
  title,
  description,
  defaultValue = false,
  isLast = false,
  onValueChange,
}: SettingSwitchItemProps) {
  const [enabled, setEnabled] = useState(defaultValue);

  const handleChange = (value: boolean) => {
    setEnabled(value);
    onValueChange?.(value);
  };

  return (
    <ListItem
      description={description}
      isLast={isLast}
      right={
        <Switch
          thumbColor={colors.surface}
          trackColor={{ false: colors.surfaceMuted, true: colors.primary }}
          value={enabled}
          onValueChange={handleChange}
        />
      }
      title={title}
    />
  );
}
