'use client';

import { ChakraProvider } from '@chakra-ui/react';
import { system } from '@/theme';
import { type ReactNode } from 'react';

interface ProviderProps {
    children: ReactNode;
}

/**
 * Root providers wrapper for the application
 * Includes Chakra UI with custom theme and color mode support
 */
export function Providers({ children }: ProviderProps) {
    return (
        <ChakraProvider value={system}>
            {children}
        </ChakraProvider>
    );
}