import { existsSync } from 'node:fs';

import { fileURLToPath, URL } from 'node:url';

import react from '@vitejs/plugin-react';

import { defineConfig } from 'vite';

const resumePath = fileURLToPath(new URL('./public/assets/documents/resume.pdf', import.meta.url));

export default defineConfig({
    base: process.env.VITE_BASE_PATH || '/',

    plugins: [react()],

    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url)),
        },
    },

    define: {
        __HAS_PUBLIC_RESUME__: JSON.stringify(existsSync(resumePath)),
    },

    build: {
        assetsDir: 'bundles',

        sourcemap: false,
    },
});
