import { mergeConfig } from 'vite';
import { defineConfig } from 'vitest/config';

import viteConfig from './vite.config.ts';

export default mergeConfig(
    viteConfig,
    defineConfig({
        test: {
            environment: 'jsdom',

            globals: false,

            setupFiles: ['./src/test/setup.ts'],

            include: ['src/**/*.{test,spec}.{ts,tsx}'],

            coverage: {
                provider: 'v8',
                reporter: ['text', 'html', 'lcov'],
                reportsDirectory: './coverage',

                include: ['src/**/*.{ts,tsx}'],

                exclude: [
                    'src/main.tsx',
                    'src/test/**',
                    'src/**/*.d.ts',
                    'src/**/*.test.ts',
                    'src/**/*.test.tsx',
                    'src/**/*.spec.ts',
                    'src/**/*.spec.tsx',
                ],
            },
        },
    }),
);
