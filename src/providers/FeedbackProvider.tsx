import type { PropsWithChildren } from 'react';
import { View } from 'react-native';

import { GlobalDialog } from '@/components/feedback/GlobalDialog';
import { GlobalLoading } from '@/components/feedback/GlobalLoading';
import { GlobalToast } from '@/components/feedback/GlobalToast';

export function FeedbackProvider({ children }: PropsWithChildren) {
  return (
    <View style={{ flex: 1 }}>
      {children}
      <GlobalDialog />
      <GlobalLoading />
      <GlobalToast />
    </View>
  );
}
