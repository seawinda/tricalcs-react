import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'http://localhost:4173/tricalcs-react/',
    ...(process.env.CHROME_EXECUTABLE ? {
      launchOptions: { executablePath: process.env.CHROME_EXECUTABLE },
    } : {}),
  },
  webServer: {
    command: 'npm run build && npm run preview -- --port 4173 --strictPort',
    url: 'http://localhost:4173/tricalcs-react/',
    reuseExistingServer: false,
    timeout: 120000,
  },
});
