import { expect, test } from '@playwright/test';

import {
  captureFor,
  checkLayout,
  checkSpecial,
  checkTouchAndFont,
  hasFontAudit,
  hasSpecialAudit,
  hasTouchAudit,
  openMobilePage,
} from '../../../../../tests/mobile/audit';

test.use({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  hasTouch: true,
});

test('移动端 · 布局：无横向溢出', async ({ page }, testInfo) => {
  await openMobilePage(expect, page);
  await checkLayout(expect, page, 'app-shell');
  await captureFor(page, testInfo, '.u-app-shell', '01-layout');
});

test('移动端 · 触控与输入字号：≥44px / ≥16px', async ({ page }, testInfo) => {
  test.skip(
    !hasTouchAudit('app-shell') && !hasFontAudit('app-shell'),
    '该组件不包含可交互控件或输入',
  );
  await openMobilePage(expect, page);
  await checkTouchAndFont(expect, page, 'app-shell');
  await captureFor(page, testInfo, '.u-app-shell', '02-touch');
});

test('移动端 · 组件专项行为', async ({ page }, testInfo) => {
  test.skip(!hasSpecialAudit('app-shell'), '该组件无移动端专项行为');
  await openMobilePage(expect, page);
  await checkSpecial(expect, page, 'app-shell');
  await captureFor(page, testInfo, '.u-app-shell', '03-special');
});

test('移动端 · 侧栏 overlay 模式与折叠位移', async ({ page }, testInfo) => {
  await openMobilePage(expect, page);
  await page.goto('/?demo=overlay');
  const aside = page.locator('#overlay-aside');
  await expect(aside).toBeVisible();
  await expect
    .poll(() => aside.evaluate((element) => getComputedStyle(element).width))
    .toBe('240px');
  await expect.poll(() => aside.evaluate((element) => getComputedStyle(element).left)).toBe('0px');
  await aside.locator('.u-app-aside__toggle').click();
  await expect(aside).toHaveClass(/is-collapsed/);
  await expect
    .poll(() => aside.evaluate((element) => getComputedStyle(element).left))
    .toBe('-240px');
  await captureFor(page, testInfo, '#overlay-shell', '04-overlay');
});
