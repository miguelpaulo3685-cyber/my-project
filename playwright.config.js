const { defineConfig } = require('@playwright/test');
const fs = require('fs');

// Neste ambiente o Chromium já vem instalado fora do lugar padrão do Playwright.
const chromium = ['/opt/pw-browsers/chromium'].find(c => fs.existsSync(c));

module.exports = defineConfig({
  testDir: 'telas',
  timeout: 60000,
  workers: 2,
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:8790',
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    trace: 'off',
    launchOptions: chromium ? { executablePath: chromium } : {}
  },
  webServer: { command: 'node telas/servidor.js', url: 'http://localhost:8790/index.html', reuseExistingServer: true }
});
