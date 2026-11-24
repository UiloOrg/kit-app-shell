import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('app-shell：头部、侧栏与主内容渲染', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');

  await expect(page.locator('.u-app-shell').first()).toBeVisible();
  await expect(page.locator('.shell__header')).toHaveText('页头');
  await expect(page.locator('.shell__aside')).toHaveText('侧栏');
  await expect(page.locator('.shell__main')).toHaveText('主内容');
  await captureStep(page, testInfo, '01-entry');
  expect(errors).toEqual([]);
});
