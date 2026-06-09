const { devices } = require('@playwright/test');
 
const config = {
  testDir: './tests',
  timeout: 30*1000,
  expect:{
    timeout: 5000
  },
 
  reporter: 'html',
 
  use: {
      browserName: 'chromium',
      headless: false,
      screenshot: 'on',
      trace: 'on'
    },
 
   /* {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
 
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },*/
  };
    module.exports = config;