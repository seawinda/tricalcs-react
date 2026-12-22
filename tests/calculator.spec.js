import { expect, test } from '@playwright/test';

test('production calculator loads under the GitHub Pages base path', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const failedRequests = [];
  page.on('response', response => {
    if (response.url().startsWith('http://localhost:4173/') && !response.ok())
      failedRequests.push(`${response.status()} ${response.url()}`);
  });
  await page.goto('./');
  await expect(page.locator('h2.calcs__title')).toHaveText('Калькулятор бега');
  await expect(page.locator('input[name="distanceInput"]')).toHaveValue('10');
  await expect(page.locator('.scale-data__label').filter({ hasText: 'Средний темп' })).toContainText('04:00');
  await expect(page.locator('.slide-handle__input')).toHaveCount(2);
  await page.locator('input[name="distanceInput"]').fill('8');
  await expect(page.locator('.scale-data__label').filter({ hasText: 'Средний темп' })).toContainText('05:00');
  await page.locator('input[name="cutsCount"]').fill('3');
  await expect(page.locator('.slide-handle__input')).toHaveCount(3);
  await expect(page.locator('.slider-handles__item')).toHaveCount(2);
  expect(errors).toEqual([]);
  expect(failedRequests).toEqual([]);
});
