import { test, expect } from '@playwright/test';
import { resetMockState } from './fixtures.mjs';

test.describe('Luồng 2 - Tìm kiếm & Lọc danh sách việc làm (/jobs)', () => {
  test.beforeEach(async ({ request }) => {
    await resetMockState(request);
  });

  test('TC-JOB-01: Hiển thị danh sách việc làm và tải thêm phân trang', async ({ page }) => {
    await page.goto('/jobs');

    await expect(page.getByRole('heading', { name: 'Việc làm dành cho bạn' })).toBeVisible();
    await expect(page.getByText('12+ việc')).toBeVisible();

    const cards = page.locator('article.card');
    await expect(cards).toHaveCount(12);
    await expect(page.getByRole('heading', { name: 'Nhân viên pha chế ca sáng' })).toBeVisible();

    const loadMoreBtn = page.getByRole('button', { name: 'Xem thêm' });
    await expect(loadMoreBtn).toBeVisible();
    await loadMoreBtn.click();

    await expect(cards).toHaveCount(13);
    await expect(page.getByText('13 việc')).toBeVisible();
    await expect(loadMoreBtn).toBeHidden();
  });

  test('TC-JOB-02: Lọc theo Online, Offline, Tất cả và sắp xếp Lương cao nhất', async ({ page }) => {
    await page.goto('/jobs');

    const group = page.getByRole('group', { name: 'Lọc việc' });
    const onlineBtn = group.getByRole('button', { name: 'Online', exact: true });
    const offlineBtn = group.getByRole('button', { name: 'Offline', exact: true });
    const salaryBtn = group.getByRole('button', { name: 'Lương cao nhất', exact: true });
    const allBtn = group.getByRole('button', { name: 'Tất cả', exact: true });

    // Lọc Online
    await onlineBtn.click();
    await expect(onlineBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByText('5 việc')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Trợ giảng tiếng Anh Online' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Nhân viên pha chế ca sáng' })).toHaveCount(0);

    // Lọc Offline
    await offlineBtn.click();
    await expect(offlineBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByText('8 việc')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Nhân viên pha chế ca sáng' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Trợ giảng tiếng Anh Online' })).toHaveCount(0);

    // Sắp xếp Lương cao nhất
    await salaryBtn.click();
    await expect(salaryBtn).toHaveAttribute('aria-pressed', 'true');
    const firstCard = page.locator('article.card').first();
    await expect(firstCard).toContainText('Trợ giảng tiếng Anh Online');
    await expect(firstCard).toContainText('60.000đ/giờ');

    // Quay về Tất cả
    await allBtn.click();
    await expect(allBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('article.card')).toHaveCount(12);
  });

  test('TC-JOB-03: Tìm kiếm theo từ khóa và hiển thị trạng thái rỗng khi không có kết quả', async ({ page }) => {
    await page.goto('/jobs');

    const searchBox = page.getByRole('searchbox', { name: 'Tìm kiếm' });
    await searchBox.fill('pha chế');

    await expect(page.getByText('1 việc')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Nhân viên pha chế ca sáng' })).toBeVisible();

    await searchBox.fill('phi hành gia');
    await expect(page.getByText('0 việc')).toBeVisible();
    await expect(page.getByText('Chưa có việc phù hợp')).toBeVisible();
  });

  test('TC-JOB-04: Nhấn Enter tìm bằng AI tạo chip lọc và bấm chip để bỏ lọc', async ({ page }) => {
    await page.goto('/jobs');

    const searchBox = page.getByRole('searchbox', { name: 'Tìm kiếm' });
    await searchBox.fill('pha chế Hải Châu');
    await searchBox.press('Enter');

    const aiGroup = page.getByRole('group', { name: 'Bộ lọc từ AI' });
    await expect(aiGroup).toBeVisible();

    const locChip = aiGroup.getByRole('button', { name: /Bỏ lọc Khu vực Hải Châu/i });
    const jobChip = aiGroup.getByRole('button', { name: /Bỏ lọc Việc pha chế/i });
    await expect(locChip).toBeVisible();
    await expect(jobChip).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Nhân viên pha chế ca sáng' })).toBeVisible();

    // Bỏ chip lọc Việc
    await jobChip.click();
    await expect(jobChip).toHaveCount(0);
    await expect(locChip).toBeVisible();
  });
});
