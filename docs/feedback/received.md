# Góp ý nhận được và cách xử lý

## Nhóm 2 (Remi) · Bản Next.js

[Góp ý #77](https://github.com/letuanlocc/basic_web/issues/77) · [Phản hồi ban đầu](https://github.com/letuanlocc/basic_web/issues/77#issuecomment-7196154354) · [Cập nhật về video](https://github.com/letuanlocc/basic_web/issues/77#issuecomment-7196263933)

| Mục | Quyết định và kết quả | Bằng chứng |
|---|---|---|
| 1. Gộp API vào Next.js | Giữ Express làm backend chung cho nghiệp vụ và test. | [Kiến trúc](../../README.md) |
| 2. Đọc dữ liệu phía server | Chuyển `/jobs` và `/jobs/[id]` sang Server Component. Các trang cần phiên đăng nhập vẫn dùng luồng hiện tại. | [PR #88](https://github.com/letuanlocc/basic_web/pull/88) |
| 3. Giới thiệu hoặc Liên hệ | Có trang Giới thiệu `/overview`. Nhóm ưu tiên luồng chính, chưa thêm trang Liên hệ riêng. | [Trang Giới thiệu](../../web/app/overview/page.jsx) |
| 4. Hai giao diện song song | README xác định Next.js là bản chính. Bản HTML chạy cùng backend Express được giữ để tham chiếu. | [README](../../README.md) |
| 5. README còn ghi thiếu video demo | Xóa dòng giữ chỗ trong PR #81. Issue #120 sửa cú pháp link bị lỗi lại. | [PR #81](https://github.com/letuanlocc/basic_web/pull/81) · [Issue #120](https://github.com/letuanlocc/basic_web/issues/120) |

## Nhóm 1 (NutriVN) · Góp ý UI/UX

[Góp ý #83](https://github.com/letuanlocc/basic_web/issues/83) · [Phản hồi từng mục](https://github.com/letuanlocc/basic_web/issues/83#issuecomment-7197387822) · [PR #85](https://github.com/letuanlocc/basic_web/pull/85)

| Mục | Quyết định và kết quả | Bằng chứng |
|---|---|---|
| 1. Thẻ mẫu ở `/overview` trống | Thay bằng thẻ việc minh họa. | [Trang Giới thiệu](../../web/app/overview/page.jsx) |
| 2. Link xem trước bước 2 ở `/register` | Bỏ link dẫn đến màn hình cần đăng nhập. | [Form đăng ký](../../web/app/register/page.jsx) |
| 3. Đường dẫn OAuth và đặt lại mật khẩu | Hoãn do cần phối hợp cấu hình Vercel, Supabase Auth và Google OAuth, rồi thử luồng thật. | [Phản hồi #83](https://github.com/letuanlocc/basic_web/issues/83#issuecomment-7197387822) |
| 4. Khách xem Chi tiết việc | Khách được xem tin, lưu hoặc ứng tuyển yêu cầu đăng nhập. Chế độ xem riêng cho chủ quán chưa thuộc PR #85. | [PR #85](https://github.com/letuanlocc/basic_web/pull/85) |
| 5. Hộp thoại xác nhận | Hoãn thay `window.confirm` và `window.alert`, cần thử lại các luồng hủy và xóa trên nhiều trang. | [Phản hồi #83](https://github.com/letuanlocc/basic_web/issues/83#issuecomment-7197387822) |
| 6. Chữ Prototype ở footer | Đã bỏ nhãn ở trang Giới thiệu. | [Footer](../../web/components/Page.jsx) |
| 7. Tailwind và inline style | Cập nhật sau lần phản hồi đầu. Layout chuyển trong PR #111. Các lớp component dùng chung chuyển sang Tailwind theo #120. | [PR #111](https://github.com/letuanlocc/basic_web/pull/111) · [Issue #120](https://github.com/letuanlocc/basic_web/issues/120) |
| 8. Dòng thời gian “chưa lọc được” | Ẩn thông báo để phản ánh khả năng lọc hiện tại. Chưa triển khai lọc theo ca. | [Danh sách việc](../../web/components/JobList.jsx) |
| 9. Link video demo hỏng | PR #85 từng sửa link. Issue #120 khắc phục cú pháp Markdown bị lỗi lại. | [README](../../README.md) · [Issue #120](https://github.com/letuanlocc/basic_web/issues/120) |
| 10. Tiêu đề tab trình duyệt | PR #88 đã thêm metadata riêng cho danh sách và chi tiết việc. Metadata các trang còn lại được hoãn. | [PR #88](https://github.com/letuanlocc/basic_web/pull/88) |

## Nhóm 2 (Remi) · Dùng thử trên điện thoại

[Góp ý #112](https://github.com/letuanlocc/basic_web/issues/112) · [Phản hồi CaRảnh](https://github.com/letuanlocc/basic_web/issues/112#issuecomment-7254737976) · [Remi kiểm tra lại](https://github.com/letuanlocc/basic_web/issues/112#issuecomment-7255540849)

| Mục | Quyết định và kết quả | Bằng chứng |
|---|---|---|
| 1. Trang chủ báo 0 việc lúc tải | Thêm skeleton và chữ “Đang tải việc làm…”. Remi cho biết lần kiểm lại dữ liệu về nhanh nên chưa quan sát được skeleton. | [PR #115](https://github.com/letuanlocc/basic_web/pull/115) |
| 2. Avatar hiện dấu `[` | Đã lấy ký tự đại diện phù hợp từ tên quán. Remi xác nhận trên bản deploy. | [PR #115](https://github.com/letuanlocc/basic_web/pull/115) · [Remi kiểm tra lại](https://github.com/letuanlocc/basic_web/issues/112#issuecomment-7255540849) |
| 3. Công việc Online hiện địa điểm trống | Thêm “Làm việc từ xa” ở thẻ và chi tiết. Remi xác nhận trên bản deploy. | [PR #115](https://github.com/letuanlocc/basic_web/pull/115) · [Ảnh E2E danh sách](../e2e/jobs-desktop-1280.png) |
| 4. CTA ứng tuyển xa phần đầu trên điện thoại | Hoãn thay thứ tự và CTA cố định. Cần kiểm tra tương tác với thanh điều hướng dưới và các trạng thái lưu, ứng tuyển, đăng nhập. | [Mục 4 trong #112](https://github.com/letuanlocc/basic_web/issues/112) |
| 5. Placeholder ô nhập lại mật khẩu là dấu chấm | Đổi thành “Nhập lại mật khẩu” theo #120. | [Issue #120](https://github.com/letuanlocc/basic_web/issues/120) · [Ảnh đăng ký 375 px](../e2e/register-mobile-375.png) |
| 6. “Xem công việc” và “Việc làm mới nhất” | Hai nhãn dùng cùng nguồn dữ liệu. “Xem công việc” dẫn đến danh sách, “Việc làm mới nhất” là tiêu đề khu vực. Remi xác nhận đã hiểu. | [Trao đổi trong #112](https://github.com/letuanlocc/basic_web/issues/112#issuecomment-7255540849) |

## Nhóm 4 (ShopEasy) · Bộ lọc việc

[Góp ý #114](https://github.com/letuanlocc/basic_web/issues/114)

| Mục | Đối chiếu và quyết định | Bằng chứng |
|---|---|---|
| 1. Bộ lọc thời gian | Chưa lọc theo ca hoặc giờ. Đề xuất theo dõi riêng vì cần lọc phía server để giữ phân trang đúng. | [JobList](../../web/components/JobList.jsx) |
| 2. Trạng thái khi bấm “Xem thêm” | PR #115 xử lý lúc tải danh sách lần đầu. Góp ý về tải trang tiếp theo vẫn cần kiểm thử trên bản triển khai. | [PR #115](https://github.com/letuanlocc/basic_web/pull/115) · [JobList](../../web/components/JobList.jsx) |
| 3. Xóa toàn bộ bộ lọc | Hiện gỡ từng chip. Để lại cho một thay đổi riêng có test từ khóa và trạng thái các bộ lọc. | [Test tìm kiếm](../../web/e2e/jobs.spec.js) |
