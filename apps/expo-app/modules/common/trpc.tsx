import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { httpBatchLink } from '@trpc/client';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useState } from 'react';
import superjson from 'superjson';

import { createTRPCReact } from '@trpc/react-query';
import type { AppRouter } from '@bless/types/common/type';
import Constants from 'expo-constants';


export const trpc = createTRPCReact<AppRouter>();

export const TRPCContext = ({ children }: { children: React.ReactNode }) => {
    const [queryClient] = useState(() => new QueryClient());
    const [trpcClient] = useState(() =>
        trpc.createClient({
            links: [
                httpBatchLink({
                    url: Constants.expoConfig?.extra?.trpcUrl || '',
                    transformer: superjson,
                    async headers() {
                        const jwtToken = await AsyncStorage.getItem('jwtToken');
                        return {
                            ...(jwtToken ? { Authorization: `Bearer ${jwtToken}` } : {}),
                        };
                    },
                    fetch: async (url, options) => {
                        try {
                            return await fetch(url, options);
                        } catch (cause) {
                            console.error('[tRPC] fetch failed', { url, cause });
                            throw cause;
                        }
                    },
                })
            ],
        })
    );

    return (
        <trpc.Provider client={trpcClient} queryClient={queryClient}>
            <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
        </trpc.Provider>
    );
};
