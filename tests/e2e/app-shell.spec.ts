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

test('app-shell：侧栏折叠联动图标菜单', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?demo=menu-layout');

  const aside = page.locator('.shell__aside');
  const menu = page.locator('.u-menu');
  const labels = menu.locator('.u-menu__label');

  await expect(aside).toBeVisible();
  await expect(labels.first()).toHaveText('仪表盘');
  await expect(labels).toHaveCount(3);
  await captureStep(page, testInfo, '01-expanded', {
    selector: '.shell__aside',
    kind: 'before',
  });

  await page.locator('.u-app-aside__toggle').click();

  await expect(aside).toHaveClass(/is-collapsed/);
  await expect(menu).toHaveClass(/is-collapsed/);
  await expect(labels).toHaveCount(0);
  await expect(menu.locator('.u-menu__icon').first()).toBeVisible();
  await expect(menu.locator('button').first()).toHaveAttribute('aria-label', '仪表盘');
  await expect.poll(() => aside.evaluate((el) => getComputedStyle(el).width)).toBe('64px');
  await captureStep(page, testInfo, '02-collapsed', {
    selector: '.shell__aside',
    kind: 'after',
  });

  const shellBox = await page.locator('.shell').boundingBox();
  const footerBox = await page.locator('.shell__footer').boundingBox();
  expect(shellBox).not.toBeNull();
  expect(footerBox).not.toBeNull();
  expect(footerBox!.y + footerBox!.height).toBeLessThanOrEqual(shellBox!.y + shellBox!.height + 1);

  expect(errors).toEqual([]);
});
