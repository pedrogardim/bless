import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { httpBatchLink } from '@trpc/client';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useState } from 'react';

import { createTRPCReact } from '@trpc/react-query';
import type { AppRouter } from '@bless/types/common/type';

export const trpc = createTRPCReact<AppRouter>();

export const TRPCContext = ({ children }: { children: React.ReactNode }) => {
  const [queryClient] = useState(() => new QueryClient());
  const [trpcClient] = useState(() =>
    trpc.createClient({
      links: [
        httpBatchLink({
          url: 'http://localhost:8080/trpc',
          async headers() {
            const jwtToken = await AsyncStorage.getItem('jwtToken');
            return {
              Authorization: `Bearer ${jwtToken}`
            };
          }
        })
      ]
    })
  );

  return (
    <trpc.Provider client={trpcClient} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </trpc.Provider>
  );
};
