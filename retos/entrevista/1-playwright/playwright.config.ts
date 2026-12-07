import { defineConfig } from '@playwright/test';

const puerto = Number(process.env.PORT ?? 4310);

export default defineConfig({
  testDir: process.env.SOLUCION ?? './mi-solucion',
  testMatch: '**/*.spec.ts',
  workers: 1,
  retries: 0,
  timeout: 15_000,
  reporter: process.env.REPORTER ?? 'list',
  outputDir: './test-results',
  use: { baseURL: `http://127.0.0.1:${puerto}`, browserName: 'chromium', headless: true },
  webServer: {
    command: 'node servidor.mjs',
    url: `http://127.0.0.1:${puerto}`,
    reuseExistingServer: false,
    env: { PORT: String(puerto), MUTANTE: process.env.MUTANTE ?? '' },
  },
});
