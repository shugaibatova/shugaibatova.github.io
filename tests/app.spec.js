const { test, expect } = require('@playwright/test');
const path = require('path');
const url = 'file://' + path.resolve(__dirname, '..', 'index.html');

test('profile is saved and a plan is shown', async ({ page }) => {
  await page.goto(url);
  await page.fill('#name', 'Test');
  await page.selectOption('#goal', 'muscle');
  await page.click('#save');
  await expect(page.locator('#planText')).toContainText('Push-ups');
});

test('profile persists after reload', async ({ page }) => {
  await page.goto(url);
  await page.fill('#name', 'Persist');
  await page.click('#save');
  await page.reload();
  await expect(page.locator('#name')).toHaveValue('Persist');
});

test('steps are added to the chart', async ({ page }) => {
  await page.goto(url);
  await page.fill('#steps', '8000');
  await page.click('#add');
  await expect(page.locator('#chart')).toContainText('8000');
});

test('chart shows 7 bars and demo mode fills data', async ({ page }) => {
  await page.goto(url);
  await page.check('#demo');
  await expect(page.locator('#chart rect.bar')).toHaveCount(7);
});
