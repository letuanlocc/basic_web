import { expect } from '@playwright/test';

export const MOCK_API_URL = `http://127.0.0.1:${process.env.E2E_API_PORT || '3199'}`;

export const DEMO_SEEKER = {
  email: 'seeker@caranh-demo.test',
  phone: '0905111222',
  password: 'Password123',
  fullName: 'Nguyễn Minh An',
};

export async function resetMockState(request) {
  const res = await request.post(`${MOCK_API_URL}/__e2e/reset`);
  expect(res.ok()).toBeTruthy();
}

export async function loginAsSeeker(page, { email = DEMO_SEEKER.email, password = DEMO_SEEKER.password } = {}) {
  await page.goto('/login');
  await page.getByLabel('Email hoặc số điện thoại').fill(email);
  await page.getByLabel('Mật khẩu', { exact: true }).fill(password);
  await page.getByRole('button', { name: 'Đăng nhập' }).click();
  await expect(page).toHaveURL(/\/jobs$/);
  await expect(page.getByRole('heading', { name: 'Việc làm dành cho bạn' })).toBeVisible();
}
