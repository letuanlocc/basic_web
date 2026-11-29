
import { test, expect } from '@playwright/test';
import { loginAsSeeker, resetMockState } from './fixtures.mjs';

test.describe('Luồng 3 - Lưu việc, Ứng tuyển & Lưu lịch làm (/jobs/[id], /my-jobs, /schedule)', () => {
  test.beforeEach(async ({ request, page }) => {
    await resetMockState(request);
    await loginAsSeeker(page);
  });

  test('TC-APP-01: Lưu việc và bỏ lưu việc tại /jobs/[id] đồng bộ với tab Đã lưu ở /my-jobs', async ({ page }) => {
    await page.goto('/jobs/1');

    await expect(
      page.getByRole('heading', {
        name: 'Nhân viên pha chế ca sáng'
      })
    ).toBeVisible();

    const saveBtn = page.getByRole('button', {
      name: 'Lưu việc',
      exact: true
    });

    await expect(saveBtn).toBeEnabled();
    await saveBtn.click();

    const unsaveBtn = page.getByRole('button', {
      name: 'Bỏ lưu việc',
      exact: true
    });

    await expect(unsaveBtn).toBeVisible();
    await expect(unsaveBtn).toHaveAttribute('aria-pressed', 'true');

    // Kiểm tra ở /my-jobs
    await page.goto('/my-jobs');

    await expect(
      page.getByRole('heading', { name: 'Công việc của tôi' })
    ).toBeVisible();

    const savedTab = page.getByRole('tab', { name: /Đã lưu/i });

    await expect(savedTab).toContainText('1');
    await savedTab.click();
    await expect(savedTab).toHaveAttribute('aria-selected', 'true');

    await expect(
      page.getByRole('link', {
        name: 'Nhân viên pha chế ca sáng'
      })
    ).toBeVisible();

    await page.getByRole('button', { name: 'Bỏ lưu' }).click();

    await expect(page.getByText('Chưa lưu việc nào')).toBeVisible();
    await expect(savedTab).toContainText('0');
  });

  test('TC-APP-02: Ứng tuyển công việc thành công, hiển thị liên hệ và quản lý ở /my-jobs', async ({ page }) => {
    await page.goto('/jobs/1');

    const applyBtn = page.getByRole('button', {
      name: 'Ứng tuyển ngay'
    });

    await expect(applyBtn).toBeVisible();
    await applyBtn.click();

    await expect(
      page.getByText('Bạn đã ứng tuyển · đang chờ phản hồi')
    ).toBeVisible();

    await expect(
      page.getByText(/Người liên hệ phỏng vấn:/)
    ).toContainText('Chị Lan (Quản lý)');

    // Kiểm tra trong /my-jobs
    await page.goto('/my-jobs');

    const appsTab = page.getByRole('tab', {
      name: /Đã ứng tuyển/i
    });

    await expect(appsTab).toHaveAttribute('aria-selected', 'true');
    await expect(appsTab).toContainText('2');

    const card = page.locator('article.card', {
      hasText: 'Nhân viên pha chế ca sáng'
    });

    await expect(card).toContainText('Đang chờ');

    // Hủy hồ sơ đang chờ
    page.once('dialog', (dialog) => dialog.accept());

    await card.getByRole('button', {
      name: 'Hủy hồ sơ'
    }).click();

    await expect(card).toHaveCount(0);
    await expect(appsTab).toContainText('1');
  });

  // NEW: Saved job persistence after page reload
  test('TC-APP-03: Kiểm tra trạng thái lưu và bỏ lưu việc sau khi tải lại trang', async ({ page }) => {
    await page.goto('/jobs/1');

    await expect(
      page.getByRole('heading', {
        name: 'Nhân viên pha chế ca sáng'
      })
    ).toBeVisible();

    const saveBtn = page.getByRole('button', {
      name: 'Lưu việc',
      exact: true
    });

    const unsaveBtn = page.getByRole('button', {
      name: 'Bỏ lưu việc',
      exact: true
    });

    // Kiểm tra trạng thái ban đầu
    await expect(saveBtn).toBeVisible();
    await expect(saveBtn).toBeEnabled();

    // Lưu công việc
    await saveBtn.click();

    await expect(unsaveBtn).toBeVisible();
    await expect(unsaveBtn).toHaveAttribute('aria-pressed', 'true');

    // Xác minh trạng thái được giữ nguyên sau khi reload
    await page.reload();

    await expect(unsaveBtn).toBeVisible();
    await expect(unsaveBtn).toHaveAttribute('aria-pressed', 'true');

    // Kiểm tra đồng bộ với danh sách công việc đã lưu
    await page.goto('/my-jobs');

    const savedTab = page.getByRole('tab', {
      name: /Đã lưu/i
    });

    await expect(savedTab).toContainText('1');
    await savedTab.click();

    await expect(savedTab).toHaveAttribute('aria-selected', 'true');

    await expect(
      page.getByRole('link', {
        name: 'Nhân viên pha chế ca sáng'
      })
    ).toBeVisible();

    // Quay lại trang chi tiết và bỏ lưu
    await page.goto('/jobs/1');

    await expect(unsaveBtn).toBeVisible();
    await unsaveBtn.click();

    await expect(saveBtn).toBeVisible();
    await expect(unsaveBtn).toHaveCount(0);

    // Xác minh trạng thái bỏ lưu sau khi reload
    await page.reload();

    await expect(saveBtn).toBeVisible();
    await expect(unsaveBtn).toHaveCount(0);

    // Kiểm tra danh sách đã lưu không còn công việc
    await page.goto('/my-jobs');

    await savedTab.click();

    await expect(savedTab).toHaveAttribute('aria-selected', 'true');
    await expect(savedTab).toContainText('0');

    await expect(
      page.getByText('Chưa lưu việc nào')
    ).toBeVisible();
  });

  test('TC-SCH-01: Chọn ca làm, kiểm tra cảnh báo giờ tối thiểu và lưu lịch làm thành công', async ({ page }) => {
    await page.goto('/my-jobs');

    const acceptedCard = page.locator('article.card', {
      hasText: 'Phục vụ bàn và thu ngân'
    });

    await expect(acceptedCard).toContainText('Đã được nhận');

    await acceptedCard.getByRole('link', {
      name: 'Chọn lịch làm'
    }).click();

    await expect(page).toHaveURL(/\/schedule\?position=3$/);

    await expect(
      page.getByRole('heading', { name: 'Đăng ký lịch làm' })
    ).toBeVisible();

    await expect(
      page.locator('#google-calendar')
    ).toContainText('Chưa kết nối');

    // Chuyển sang tuần sau
    const nextWeekTab = page.getByRole('tab', {
      name: 'Tuần sau'
    });

    await nextWeekTab.click();

    await expect(nextWeekTab).toHaveAttribute(
      'aria-selected',
      'true'
    );

    const shift1 = page.getByRole('button', {
      name: /Ca sáng, Thứ hai/i
    });

    const shift2 = page.getByRole('button', {
      name: /Ca chiều, Thứ ba/i
    });

    // Chọn một ca, chưa đủ số giờ tối thiểu
    await shift1.click();

    await expect(shift1).toHaveAttribute('aria-pressed', 'true');

    await expect(
      page.getByText('1 ca · 4 giờ')
    ).toBeVisible();

    await expect(
      page.getByText(/thấp hơn mức tối thiểu 8 giờ/)
    ).toBeVisible();

    // Chọn thêm một ca để đủ 8 giờ
    await shift2.click();

    await expect(shift2).toHaveAttribute('aria-pressed', 'true');

    await expect(
      page.getByText('2 ca · 8 giờ')
    ).toBeVisible();

    // Lưu lịch làm
    await page.getByRole('button', {
      name: 'Lưu lịch làm'
    }).click();

    await expect(
      page.getByText(/Đăng ký ca thành công/)
    ).toBeVisible();

    await expect(
      page.getByText(/Tổng 8 giờ trong tuần/)
    ).toBeVisible();

    // Xác minh dữ liệu được giữ nguyên sau reload
    await page.reload();

    await page.getByRole('tab', {
      name: 'Tuần sau'
    }).click();

    await expect(
      page.getByRole('button', {
        name: /Ca sáng, Thứ hai/i
      })
    ).toHaveAttribute('aria-pressed', 'true');

    await expect(
      page.getByRole('button', {
        name: /Ca chiều, Thứ ba/i
      })
    ).toHaveAttribute('aria-pressed', 'true');
  });

  test('TC-SCH-02: Chuyển sang chế độ Báo bận, tô ca bận và lưu thành công', async ({ page }) => {
    await page.goto('/schedule?position=3');

    await page.getByRole('tab', {
      name: 'Tuần sau'
    }).click();

    const busyTab = page.getByRole('tab', {
      name: 'Báo bận'
    });

    await busyTab.click();

    await expect(busyTab).toHaveAttribute(
      'aria-selected',
      'true'
    );

    const busyCell = page.getByRole('button', {
      name: /Ca tối, Thứ tư/i
    });

    await busyCell.click();

    await expect(busyCell).toHaveAttribute(
      'aria-pressed',
      'true'
    );

    await expect(
      page.getByText('1 ca', { exact: false })
    ).toBeVisible();

    await page.getByRole('button', {
      name: 'Lưu ca bận'
    }).click();

    await expect(
      page.getByText(
        'Đã lưu ca bận. Chủ quán sẽ không xếp bạn vào những ca này.'
      )
    ).toBeVisible();
  });
});
