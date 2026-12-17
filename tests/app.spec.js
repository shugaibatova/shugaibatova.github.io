const { test, expect } = require('@playwright/test');
const path = require('path');
const url = 'file://' + path.resolve(__dirname, '..', 'index.html');

test('profile is saved and a workout plan is generated', async ({ page }) => {
  await page.goto(url);
  await page.fill('#age', '25');
  await page.fill('#weight', '70');
  await page.fill('#height', '175');
  await page.selectOption('#level', 'mid');
  await page.selectOption('#goal', 'muscle');
  await page.click('#save');
  await expect(page.locator('#pok')).toHaveText('Saved ✓');
  await page.click('button[data-t="workout"]');
  await expect(page.locator('#plan')).toContainText('sets');
});

test('profile persists after reload', async ({ page }) => {
  await page.goto(url);
  await page.fill('#age', '30');
  await page.fill('#weight', '80');
  await page.fill('#height', '180');
  await page.click('#save');
  await page.reload();
  await expect(page.locator('#age')).toHaveValue('30');
});

test('steps are added and dashboard updates', async ({ page }) => {
  await page.goto(url);
  await page.click('button[data-t="dash"]');
  await page.fill('#addSteps', '8000');
  await page.click('#addBtn');
  await expect(page.locator('#sSteps')).toHaveText('8,000');
});

test('progress tab shows 7-day chart', async ({ page }) => {
  await page.goto(url);
  await page.click('button[data-t="week"]');
  await expect(page.locator('#wChart rect.wbar')).toHaveCount(7);
});
