# Kế hoạch dự án CaRảnh

## Phạm vi
Nền tảng việc làm part-time: chủ quán đăng tin tuyển và xếp ca; người tìm việc ứng tuyển, đăng ký ca và đồng bộ lịch sang Google Calendar. Chi tiết tính năng: [README](../README.md).

**Sản phẩm bàn giao:** web triển khai trên Vercel, mã nguồn GitHub, README (ERD, ảnh chụp, báo cáo tối ưu), video demo ≤ 10 phút.

## Vai trò và trách nhiệm

| Thành viên | GitHub | Vai trò | Trách nhiệm chính |
|---|---|---|---|
| Lê Tuấn Lộc | letuanlocc | Nhóm trưởng · Backend và triển khai | Kiến trúc Express + Supabase, giao diện chung và Tailwind, chuyển sang Next.js, triển khai Vercel, tối ưu Lighthouse, Sentry và GA4, README và ERD, quản lý issue và duyệt PR |
| Nguyễn Thanh Tấn Tài | NguyenThanhTanTai | Tin tuyển và hồ sơ cửa hàng | Sửa tin tuyển (giờ có phút, tải ảnh từ máy), kiểm tra hồ sơ cửa hàng trước khi đăng tin; góp ý UI/UX cho nhóm Remi |
| Nguyễn Thanh Tân | nguyenthanhtan16306-sudo | Lịch làm theo ca | Đăng ký ca, giới hạn giờ theo ngày/tuần, chủ quán chỉnh lịch nhân viên, ghi chú quy định của chủ quán ở trang lịch, test và sửa lỗi tìm việc; video demo |
| Nguyễn Tuấn Tài (Hades) | hadess-95 | Tích hợp và dữ liệu | Tích hợp Google Calendar, tìm ứng viên cho chủ quán, hiển thị lương theo đơn vị, dữ liệu mẫu trên Supabase, test; góp ý UI/UX cho nhóm NutriVN; đo Lighthouse các trang cần đăng nhập |
| Hoàng Bùi Anh Tài | AnhTai0307 | Tài khoản và kiểm thử giao diện | Đăng nhập, đăng ký, hồ sơ, kiểm tra trùng email/SĐT, báo lỗi tại từng ô của form đăng ký, kiểm thử form và sửa giao diện |

## Cột mốc (milestone)
Các ngày dưới đây là mốc đã ghi trong kế hoạch của nhóm. [Các GitHub Milestone](https://github.com/letuanlocc/basic_web/milestones?state=all) được tạo ngày 25/11/2026, sau các hạn M1-M4 trong bảng. Hai issue mở trước ngày đó là [#16](https://github.com/letuanlocc/basic_web/issues/16) và [#29](https://github.com/letuanlocc/basic_web/issues/29).

| Mốc | Hạn | Nội dung | Trạng thái |
|---|---|---|---|
| M1 – Thiết kế | 06/11/2026 | Wireframe/prototype, token thiết kế, schema CSDL | Xong |
| M2 – Chức năng lõi | 13/11/2026 | Đăng nhập, hồ sơ, đăng tin, ứng tuyển, lịch làm | Xong |
| M3 – Tích hợp | 20/11/2026 | Google Calendar, tìm ứng viên, seeder | Xong |
| M4 – Tối ưu & theo dõi | 24/11/2026 | Lighthouse, Sentry, GA4, Next.js | Xong |
| M5 – Hoàn thiện nộp bài | 01/12/2026 | Góp ý chéo (Task 5), bảng test, video demo | Đang làm |

## Quy trình làm việc
- Mỗi việc có một issue (nhãn + người nhận + milestone) → nhánh `feature/...` hoặc `fix/...` → Pull Request ghi `Closes #n` → review → merge vào `develop`/`main`. Mẫu issue/PR ở thư mục [.github/](../.github/).
- Commit theo dạng `feat:`, `fix:`, `docs:`, `test:`, `perf:`, một commit một việc và có số issue. Mời một thành viên khác review PR trước khi merge theo [#102](https://github.com/letuanlocc/basic_web/issues/102).

## Biên bản họp
Điền sau mỗi buổi họp (mẫu ở [meeting-notes.md](meeting-notes.md)).

## Issue theo dõi
Việc còn lại của M5 nằm trong GitHub Issues (có nhãn, người nhận, milestone): [danh sách issue mở](https://github.com/letuanlocc/basic_web/issues). Issue #16 (sửa tin tuyển) và #29 (Google Calendar) thuộc M2 và M3.

## Hoàn thiện hồ sơ nộp bài

Nguyễn Tuấn Tài ([hadess-95](https://github.com/hadess-95)) phụ trách [issue #120](https://github.com/letuanlocc/basic_web/issues/120) trong M5. Bằng chứng gồm [wireframe bổ sung](wireframes.md), [Tailwind component](../web/app/tailwind.css), [ảnh responsive và test](manual-test.md), [mục lục Lighthouse](lighthouse/README.md) và [bảng xử lý góp ý](feedback/received.md). Xem issue để theo dõi PR và lượt review.
