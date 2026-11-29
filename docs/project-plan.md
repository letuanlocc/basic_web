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
| Nguyễn Tuấn Tài (Hades) | hadess-95 | Tích hợp và dữ liệu | Tích hợp Google Calendar, tìm ứng viên, hiển thị lương theo đơn vị, tạo dữ liệu mẫu trên Supabase, kiểm thử, góp ý cho NutriVN, chuyển bố cục sang Tailwind, đo Lighthouse và sửa CLS. [Minh chứng](#minh-chứng-đóng-góp-của-nguyễn-tuấn-tài) |
| Hoàng Bùi Anh Tài | AnhTai0307 | Tài khoản và kiểm thử giao diện | Đăng nhập, đăng ký, hồ sơ, kiểm tra trùng email/SĐT, báo lỗi tại từng ô của form đăng ký, kiểm thử form và sửa giao diện |

### Minh chứng đóng góp của Nguyễn Tuấn Tài

Mình dùng tài khoản GitHub `hadess-95` cho các phần dưới đây. Kết quả kiểm thử và thay đổi cụ thể nằm trong từng PR hoặc báo cáo.

| Phần mình thực hiện | Kết quả và minh chứng |
|---|---|
| Đồng bộ lịch làm sang Google Calendar | Tích hợp kết nối, ngắt kết nối và đồng bộ ca đã lưu. Đã thử đúng giờ Việt Nam, lưu lại không tạo sự kiện trùng và lịch cập nhật khi ca thay đổi. [Issue #29](https://github.com/letuanlocc/basic_web/issues/29) · [PR #30](https://github.com/letuanlocc/basic_web/pull/30) |
| Tìm ứng viên cho chủ quán | Thêm tìm kiếm có hoặc không dấu và kết hợp bộ lọc ngoại ngữ. Mục “Chưa có” lọc đúng mức 0. [PR #20](https://github.com/letuanlocc/basic_web/pull/20) · [Cách kiểm tra](hr-candidate-search.md) |
| Hiển thị lương | Định dạng lương theo giờ, ca, ngày, tháng hoặc thỏa thuận từ `salary_unit`. [PR #11](https://github.com/letuanlocc/basic_web/pull/11) |
| Dữ liệu mẫu Supabase | Viết script cho tài khoản, cửa hàng, vị trí tuyển, ứng tuyển và lịch ca mẫu. PR #3 đã đóng, chưa merge. Script và hướng dẫn trên `main` khớp phiên bản trong PR. [PR #3](https://github.com/letuanlocc/basic_web/pull/3) · [Script](../scripts/seed-demo.js) · [Hướng dẫn](seed-data.md) |
| Góp ý UI/UX cho NutriVN (5a) | Thử đăng ký và đăng nhập ở Desktop và Mobile, ghi ba góp ý kèm ảnh. Nhóm NutriVN đã phản hồi trên issue gốc. [Issue #66](https://github.com/letuanlocc/basic_web/issues/66) · [Góp ý và phản hồi](https://github.com/Tl4826/Myproject/issues/38) · [PR #76](https://github.com/letuanlocc/basic_web/pull/76) |
| Đo Lighthouse và sửa thứ tự heading (4a) | Đo Tìm ứng viên và Lịch làm trên bản HTML. Trên Next.js, đo Desktop và Mobile cho `/jobs/5`, `/candidates` và `/schedule`. Sau khi sửa heading trang Tìm ứng viên, Accessibility đạt 100 ở cả hai kích thước trên bản build cục bộ. [Issue #68](https://github.com/letuanlocc/basic_web/issues/68) · [PR #75](https://github.com/letuanlocc/basic_web/pull/75) · [Issue #92](https://github.com/letuanlocc/basic_web/issues/92) · [PR #97](https://github.com/letuanlocc/basic_web/pull/97) · [Bảng và báo cáo](lighthouse/README.md) |
| Chuyển bố cục sang Tailwind (2b) | Chuyển bố cục các phần chính sang `tw-*`. Bản ở PR #111 giảm `web/app/style.css` từ **323 xuống 145 dòng**. Đã đối chiếu giao diện ở 375, 768 và 1280 px. Cả hai PR đã merge vào `main`. [Issue #94](https://github.com/letuanlocc/basic_web/issues/94) · [PR #98](https://github.com/letuanlocc/basic_web/pull/98) · [Issue #100](https://github.com/letuanlocc/basic_web/issues/100) · [PR #111](https://github.com/letuanlocc/basic_web/pull/111) |
| Giảm CLS Desktop ở trang Chi tiết việc (4a) | Sửa hiện tượng dịch chuyển do font tải muộn trên `/jobs/5`. Ba lượt đo trước và ba lượt đo sau trên bản build cục bộ dùng cùng điều kiện. CLS trung vị từ **0,466 xuống 0**, đạt ngưỡng dưới 0,1. PR đã merge vào `main`. [Issue #101](https://github.com/letuanlocc/basic_web/issues/101) · [PR #110](https://github.com/letuanlocc/basic_web/pull/110) · [HTML trước sửa](lighthouse/next-job-detail-cls-before-local-desktop-2026-11-29.html) · [HTML sau sửa](lighthouse/next-job-detail-cls-after-local-desktop-2026-11-29.html) |

## Cột mốc (milestone)
Ngày được tính theo hạn nộp bài; chỉnh nếu giảng viên công bố ngày khác.

| Mốc | Hạn | Nội dung | Trạng thái |
|---|---|---|---|
| M1 – Thiết kế | 06/11/2026 | Wireframe/prototype, token thiết kế, schema CSDL | Xong |
| M2 – Chức năng lõi | 13/11/2026 | Đăng nhập, hồ sơ, đăng tin, ứng tuyển, lịch làm | Xong |
| M3 – Tích hợp | 20/11/2026 | Google Calendar, tìm ứng viên, seeder | Xong |
| M4 – Tối ưu & theo dõi | 24/11/2026 | Lighthouse, Sentry, GA4, Next.js | Xong |
| M5 – Hoàn thiện nộp bài | 01/12/2026 | Góp ý chéo (Task 5), bảng test, video demo | Đang làm |

## Quy trình làm việc
- Mỗi việc có một issue (nhãn + người nhận + milestone) → nhánh `feature/...` hoặc `fix/...` → Pull Request ghi `Closes #n` → review → merge vào `develop`/`main`. Mẫu issue/PR ở thư mục [.github/](../.github/).
- Commit theo dạng `feat:`, `fix:`, `docs:`, `test:`, `perf:`, một commit một việc.

## Biên bản họp
Điền sau mỗi buổi họp (mẫu ở [meeting-notes.md](meeting-notes.md)).

## Issue theo dõi
Việc còn lại của M5 nằm trong GitHub Issues (có nhãn, người nhận, milestone): [danh sách issue mở](https://github.com/letuanlocc/basic_web/issues). Issue #16 (sửa tin tuyển) và #29 (Google Calendar) thuộc M2 và M3.
