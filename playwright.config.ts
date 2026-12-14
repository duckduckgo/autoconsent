import { PlaywrightTestConfig, devices } from '@playwright/test';

// Oxylabs sessions bring their own regional proxy and reject contexts that set another one.
const proxy = process.env.PROXY_SERVER && process.env.OXYLABS !== '1' ? { server: process.env.PROXY_SERVER } : undefined;

const config: PlaywrightTestConfig = {
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    // Remote Oxylabs sessions load pages more slowly and may wait up to 60s for the captcha solver.
    timeout: process.env.OXYLABS === '1' ? 240000 : undefined,
    testDir: 'tests',
    use: {
        trace: 'off',
    },
    projects: [
        {
            name: 'webkit',
            use: {
                ...devices['Desktop Safari'],
                proxy,
                userAgent:
                    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.1 Safari/605.1.15',
            },
        },
        {
            name: 'iphoneSE',
            use: {
                ...devices['iPhone SE'],
                proxy,
                userAgent:
                    'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Mobile/15E148 Safari/604.1',
            },
        },
        {
            name: 'firefox',
            use: {
                ...devices['Desktop Firefox'],
                proxy,
            },
        },
        {
            name: 'chrome',
            use: {
                ...devices['Desktop Chrome'],
                proxy,
                // Some CMPs (e.g. CookieConsent v3) hide their banner when navigator.webdriver is true.
                launchOptions: { args: ['--disable-blink-features=AutomationControlled'] },
            },
        },
    ],
};
export default config;
