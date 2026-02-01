const { test } = require('@playwright/test');

test('Google autosuggest', async ({ page }) => {
  await page.goto('https://www.google.com');

  const searchBox = page.locator('textarea[name="q"]');

  await searchBox.click();          // ensure focus
  await searchBox.type('Mukesh Otwani', { delay: 100 });

  // wait until suggestions are visible
  await page.waitForSelector('ul[role="listbox"]', { state: 'visible' });

  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
});
