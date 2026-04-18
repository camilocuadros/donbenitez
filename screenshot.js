const { chromium } = require('playwright-core');
const path = require('path');

const executablePath = '/home/camilo/.cache/ms-playwright/chromium-1217/chrome-linux/chrome';
const url = 'https://donbenitez.wordifysites.com/all-you-can-eat-don-benitez/';

(async () => {
  const browser = await chromium.launch({ executablePath, headless: true });
  
  // Desktop
  const pageDesktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await pageDesktop.goto(url, { waitUntil: 'networkidle' });
  await pageDesktop.screenshot({ path: '/home/camilo/DEVS/donbenitez/backups/screenshot-desktop-before.png', fullPage: true });
  console.log('Desktop screenshot saved');
  
  // Mobile iPhone 12 Pro
  const pageMobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await pageMobile.goto(url, { waitUntil: 'networkidle' });
  await pageMobile.screenshot({ path: '/home/camilo/DEVS/donbenitez/backups/screenshot-mobile-before.png', fullPage: true });
  console.log('Mobile screenshot saved');
  
  await browser.close();
})();
