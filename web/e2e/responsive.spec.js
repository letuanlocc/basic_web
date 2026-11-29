import path from 'node:path';
import fs from 'node:fs';
import { test, expect } from '@playwright/test';
import { loginAsSeeker, resetMockState } from './fixtures.mjs';

const SCREENSHOT_DIR = path.resolve(__dirname, '../../docs/e2e');

const VIEWPORTS = [
  { key: 'mobile-375', label: 'Mobile (375px)', width: 375, height: 812, expectBottomNav: true },
  { key: 'tablet-768', label: 'Tablet (768px)', width: 768, height: 1024, expectBottomNav: false },
  { key: 'desktop-1280', label: 'Desktop (1280px)', width: 1280, height: 800, expectBottomNav: false },
];

async function assertNoHorizontalOverflow(page) {
  const dims = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(dims.scrollWidth, `Tràn ngang: scrollWidth=${dims.scrollWidth} > clientWidth=${dims.clientWidth}`).toBeLessThanOrEqual(
    dims.clientWidth
  );
}

async function capture(page, routeName, viewport) {
  await page.evaluate(async () => { await document.fonts.ready; });
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, routeName + '-' + viewport.key + '.png'),
    animations: 'disabled',
    fullPage: routeName === 'register',
  });
}

test.describe('Luồng 4 - Kiểm thử Responsive 375px / 768px / 1280px & chụp bằng chứng', () => {
  test.beforeAll(() => {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  });

  test.beforeEach(async ({ request }) => {
    await resetMockState(request);
  });

  for (const vp of VIEWPORTS) {
    test(`TC-RESP-${vp.key}: Kiểm tra bố cục, điều hướng và chụp màn hình ở ${vp.label}`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });

      // 1. Trang đăng nhập (/login)
      await page.goto('/login');
      await expect(page.getByRole('heading', { name: 'Chào mừng quay lại' })).toBeVisible();
      await assertNoHorizontalOverflow(page);
      await capture(page, 'login', vp);

      await page.goto('/register');
      await expect(page.getByLabel('Nhập lại mật khẩu', { exact: true })).toHaveAttribute('placeholder', 'Nhập lại mật khẩu');
      await assertNoHorizontalOverflow(page);
      await capture(page, 'register', vp);

      // Đăng nhập để kiểm tra các trang seeker có header + bottomnav
      await loginAsSeeker(page);

      // 2. Trang danh sách việc (/jobs)
      await expect(page.getByRole('heading', { name: 'Việc làm dành cho bạn' })).toBeVisible();
      await assertNoHorizontalOverflow(page);

      const desktopNav = page.locator('header nav[aria-label="Người tìm việc"]');
      const bottomNav = page.locator('nav.bottomnav');

      if (vp.expectBottomNav) {
        await expect(desktopNav).toBeHidden();
        await expect(bottomNav).toBeVisible();
        const itemHeights = await bottomNav.locator('a, button').evaluateAll((els) =>
          els.map((el) => Math.round(el.getBoundingClientRect().height))
        );
        for (const h of itemHeights) {
          expect(h).toBeGreaterThanOrEqual(48);
        }
      } else {
        await expect(desktopNav).toBeVisible();
        await expect(bottomNav).toBeHidden();
      }

      await expect(page.getByText('Làm việc từ xa', { exact: true }).first()).toBeVisible();
      await capture(page, 'jobs', vp);

      // 3. Trang chi tiết việc làm (/jobs/1)
      await page.goto('/jobs/1');
      await expect(page.getByRole('heading', { name: 'Nhân viên pha chế ca sáng' })).toBeVisible();
      await assertNoHorizontalOverflow(page);
      await capture(page, 'job-detail', vp);

      // 4. Trang đăng ký lịch làm (/schedule?position=3)
      await page.goto('/schedule?position=3');
      await expect(page.getByRole('heading', { name: 'Đăng ký lịch làm' })).toBeVisible();
      await expect(page.locator('.sched-wrap')).toBeVisible();
      await assertNoHorizontalOverflow(page);
      await capture(page, 'schedule', vp);
    });
  }
});
