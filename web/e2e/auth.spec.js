import { test, expect } from '@playwright/test';
import { DEMO_SEEKER, resetMockState } from './fixtures.mjs';

test.describe('Luồng 1 - Xác thực & Validation (/register, /login)', () => {
  test.beforeEach(async ({ request }) => {
    await resetMockState(request);
  });

  test('TC-AUTH-01: Bỏ trống các trường bắt buộc khi đăng ký báo lỗi từng ô và focus vào ô đầu tiên', async ({ page }) => {
    let registerCalled = false;
    await page.route('**/api/auth/register', async (route) => {
      registerCalled = true;
      await route.continue();
    });

    await page.goto('/register');
    await expect(page.getByRole('heading', { name: 'Tạo tài khoản' })).toBeVisible();

    await page.getByRole('button', { name: /Tiếp tục · Hồ sơ người tìm việc/i }).click();

    await expect(page.locator('#name-err')).toHaveText('Vui lòng nhập họ và tên');
    await expect(page.locator('#phone-err')).toHaveText('Vui lòng nhập số điện thoại');
    await expect(page.locator('#email-err')).toHaveText('Vui lòng nhập email');
    await expect(page.locator('#pw-err')).toHaveText('Vui lòng nhập mật khẩu');
    await expect(page.locator('#pw2-err')).toHaveText('Vui lòng nhập lại mật khẩu');

    await expect(page.locator('#name')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('#name')).toBeFocused();
    expect(registerCalled).toBe(false);
  });

  test('TC-AUTH-02: Kiểm tra định dạng SĐT, email, mật khẩu yếu và mật khẩu nhập lại không khớp', async ({ page }) => {
    await page.goto('/register');

    await page.getByLabel('Họ và tên').fill('Trần Văn Bình');
    await page.getByLabel('Số điện thoại').fill('0905 12');
    await page.getByLabel('Email').fill('abc');
    await page.getByLabel('Mật khẩu', { exact: true }).fill('123');
    await page.getByLabel('Nhập lại mật khẩu', { exact: true }).fill('123');

    await expect(page.locator('.pw-meter')).toContainText('Độ mạnh: Yếu');

    await page.getByRole('button', { name: /Tiếp tục · Hồ sơ người tìm việc/i }).click();

    await expect(page.locator('#name-err')).toHaveCount(0);
    await expect(page.locator('#phone-err')).toHaveText('Số điện thoại phải gồm 10 chữ số, bắt đầu bằng 0');
    await expect(page.locator('#email-err')).toHaveText('Email không hợp lệ');
    await expect(page.locator('#pw-err')).toHaveText('Mật khẩu tối thiểu 8 ký tự, gồm cả chữ và số');
    await expect(page.locator('#phone')).toBeFocused();

    // Sửa SĐT, email, mật khẩu hợp lệ nhưng nhập lại mật khẩu khác nhau
    await page.getByLabel('Số điện thoại').fill('0905123456');
    await page.getByLabel('Email').fill('binh@example.com');
    await page.getByLabel('Mật khẩu', { exact: true }).fill('Abc12345');
    await page.getByLabel('Nhập lại mật khẩu', { exact: true }).fill('Abc99999');

    await page.getByRole('button', { name: /Tiếp tục · Hồ sơ người tìm việc/i }).click();

    await expect(page.locator('#pw-err')).toHaveCount(0);
    await expect(page.locator('#pw2-err')).toHaveText('Mật khẩu nhập lại không khớp');
    await expect(page.locator('#pw2')).toBeFocused();
  });

  test('TC-AUTH-03: Đăng ký trùng email từ API hiển thị lỗi ngay dưới ô Email', async ({ page }) => {
    await page.route('**/api/auth/register', async (route) => {
      await route.fulfill({
        status: 400,
        contentType: 'application/json',
        body: JSON.stringify({ success: false, message: 'Email này đã được sử dụng' }),
      });
    });

    await page.goto('/register');
    await page.getByLabel('Họ và tên').fill('Nguyễn Minh An');
    await page.getByLabel('Số điện thoại').fill('0905888999');
    await page.getByLabel('Email').fill(DEMO_SEEKER.email);
    await page.getByLabel('Mật khẩu', { exact: true }).fill('Password123');
    await page.getByLabel('Nhập lại mật khẩu', { exact: true }).fill('Password123');

    await page.getByRole('button', { name: /Tiếp tục · Hồ sơ người tìm việc/i }).click();

    await expect(page.locator('#email-err')).toHaveText('Email này đã được sử dụng');
    await expect(page.locator('#email')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('#email')).toBeFocused();
  });

  test('TC-AUTH-04: Đăng ký thành công vai trò Người tìm việc chuyển tới bước hoàn thiện hồ sơ', async ({ page }) => {
    await page.goto('/register');

    await page.getByLabel('Họ và tên').fill('Lê Hoàng Nam');
    await page.getByLabel('Số điện thoại').fill('0905777888');
    await page.getByLabel('Email').fill('nam.le@example.com');
    await page.getByLabel('Mật khẩu', { exact: true }).fill('NamPass123!');
    await page.getByLabel('Nhập lại mật khẩu', { exact: true }).fill('NamPass123!');

    await expect(page.locator('.pw-meter')).toContainText('Độ mạnh: Mạnh');

    await page.getByRole('button', { name: /Tiếp tục · Hồ sơ người tìm việc/i }).click();

    await expect(page).toHaveURL(/\/setup-seeker$/);
    await expect(page.getByRole('heading', { name: 'Hoàn thiện hồ sơ của bạn' })).toBeVisible();

    const storedSession = await page.evaluate(() => localStorage.getItem('cr_session'));
    expect(storedSession).toBeTruthy();

    await page.getByRole('link', { name: 'Bỏ qua' }).click();
    await expect(page).toHaveURL(/\/jobs$/);
  });

  test('TC-AUTH-05: Validation đăng nhập trống, bật/tắt hiện mật khẩu và báo lỗi sai thông tin', async ({ page }) => {
    await page.goto('/login');
    await expect(page.getByRole('heading', { name: 'Chào mừng quay lại' })).toBeVisible();

    // Bỏ trống
    await page.getByRole('button', { name: 'Đăng nhập' }).click();
    const formAlert = page.locator('form p.msg[role="alert"]');
    await expect(formAlert).toHaveText('Vui lòng nhập email (hoặc số điện thoại) và mật khẩu');

    // Bật/tắt hiện mật khẩu
    const pwInput = page.getByLabel('Mật khẩu', { exact: true });
    await pwInput.fill('SaiMatKhau1');
    await expect(pwInput).toHaveAttribute('type', 'password');
    await page.getByRole('button', { name: 'Hiện mật khẩu' }).click();
    await expect(pwInput).toHaveAttribute('type', 'text');
    await page.getByRole('button', { name: 'Ẩn mật khẩu' }).click();
    await expect(pwInput).toHaveAttribute('type', 'password');

    // Sai mật khẩu
    await page.getByLabel('Email hoặc số điện thoại').fill(DEMO_SEEKER.email);
    await page.getByRole('button', { name: 'Đăng nhập' }).click();
    await expect(formAlert).toHaveText('Email/số điện thoại hoặc mật khẩu không đúng');
  });

  test('TC-AUTH-06: Đăng nhập thành công và đăng xuất xóa phiên', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Email hoặc số điện thoại').fill(DEMO_SEEKER.phone);
    await page.getByLabel('Mật khẩu', { exact: true }).fill(DEMO_SEEKER.password);
    await page.getByRole('button', { name: 'Đăng nhập' }).click();

    await expect(page).toHaveURL(/\/jobs$/);
    await expect(page.getByRole('heading', { name: 'Việc làm dành cho bạn' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Xem công việc' })).toBeVisible();
    await expect(page.getByRole('link', { name: /Tài khoản/ })).toBeVisible();

    await page.getByRole('link', { name: 'Đăng xuất' }).click();
    await expect(page).toHaveURL(/\/$/);
    const sessionAfterLogout = await page.evaluate(
      () => localStorage.getItem('cr_session') || sessionStorage.getItem('cr_session')
    );
    expect(sessionAfterLogout).toBeNull();
  });
});
