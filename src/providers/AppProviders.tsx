import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { PropsWithChildren } from 'react';
import { useState } from 'react';

import { BootstrapProvider } from '@/providers/BootstrapProvider';
import { FeedbackProvider } from '@/providers/FeedbackProvider';

export function AppProviders({ children }: PropsWithChildren) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            retry: 1,
            staleTime: 1000 * 30,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      <FeedbackProvider>
        <BootstrapProvider>{children}</BootstrapProvider>
      </FeedbackProvider>
    </QueryClientProvider>
  );
}
