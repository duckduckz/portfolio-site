import { defineConfig, devices } from '@playwright/test';

const host = '127.0.0.1';
const port = 4174;
const baseURL = `http://${host}:${port}`;

export default defineConfig({
    testDir: './e2e',

    fullyParallel: true,

    forbidOnly: Boolean(process.env.CI),

    retries: process.env.CI ? 2 : 0,

    workers: process.env.CI ? 2 : undefined,

    reporter: [['list'], ['html', { open: 'never' }]],

    use: {
        baseURL,

        trace: 'on-first-retry',

        screenshot: 'only-on-failure',

        video: 'retain-on-failure',
    },

    projects: [
        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome'],
            },
        },
        {
            name: 'firefox',
            use: {
                ...devices['Desktop Firefox'],
            },
        },
        {
            name: 'webkit',
            use: {
                ...devices['Desktop Safari'],
            },
        },
    ],

    webServer: {
        command: `npm run dev -- --host ${host} --port ${port} --strictPort`,

        url: baseURL,

        reuseExistingServer: false,

        timeout: 120_000,
    },
});
