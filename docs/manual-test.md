# Bảng test thủ công giao diện

## Bằng chứng kiểm thử Playwright tự động

**Ngày chạy:** 29/11/2026

**Môi trường:** Chrome 158 trên Windows, Next.js production build và API giả lập trong `web/e2e/`. Ảnh dùng dữ liệu fixture.

**Chạy lại:** `npm --prefix web run test:e2e` (cài Chromium Playwright trước nếu chưa có). Lượt ghi nhận dùng Chrome cài sẵn và hai máy chủ thử cục bộ ở cổng 31528/31527.

**Kết quả:** **18/18 test đạt**

| Nhóm test | Số test | Kết quả |
|---|---:|---|
| Lưu việc, ứng tuyển và lịch làm | 5 | Đạt |
| Xác thực và validation | 6 | Đạt |
| Tìm kiếm, lọc và phân trang | 4 | Đạt |
| Responsive 375px / 768px / 1280px | 3 | Đạt |
| **Tổng cộng** | **18** | **Đạt** |

Các luồng đã được Playwright kiểm tra:

- Đăng ký trống, sai định dạng, trùng email, đăng ký thành công.
- Đăng nhập sai, đăng nhập thành công và đăng xuất.
- Lưu/bỏ lưu việc, ứng tuyển/hủy hồ sơ và quản lý ở `/my-jobs`.
- Chọn ca, cảnh báo giờ tối thiểu, báo bận và lưu lịch.
- Tìm kiếm, lọc Online/Offline, sắp xếp lương và phân trang.
- Kiểm tra không tràn ngang tại ba kích thước màn hình.

### Screenshot bằng chứng responsive

Ảnh dưới đây được Playwright tạo từ mã giao diện và test tại commit [8bd669c](https://github.com/letuanlocc/basic_web/commit/8bd669c) của [issue #120](https://github.com/letuanlocc/basic_web/issues/120), sau khi font ổn định và tắt animation cho lúc chụp. Ảnh đăng ký chụp toàn trang để thấy ô nhập lại mật khẩu. Các ảnh còn lại chụp vùng hiển thị.

| Trang | 375px | 768px | 1280px |
|---|---|---|---|
| Đăng nhập | [login-mobile-375.png](e2e/login-mobile-375.png) | [login-tablet-768.png](e2e/login-tablet-768.png) | [login-desktop-1280.png](e2e/login-desktop-1280.png) |
| Đăng ký | [register-mobile-375.png](e2e/register-mobile-375.png) | [register-tablet-768.png](e2e/register-tablet-768.png) | [register-desktop-1280.png](e2e/register-desktop-1280.png) |
| Danh sách việc | [jobs-mobile-375.png](e2e/jobs-mobile-375.png) | [jobs-tablet-768.png](e2e/jobs-tablet-768.png) | [jobs-desktop-1280.png](e2e/jobs-desktop-1280.png) |
| Chi tiết việc | [job-detail-mobile-375.png](e2e/job-detail-mobile-375.png) | [job-detail-tablet-768.png](e2e/job-detail-tablet-768.png) | [job-detail-desktop-1280.png](e2e/job-detail-desktop-1280.png) |
| Đăng ký lịch làm | [schedule-mobile-375.png](e2e/schedule-mobile-375.png) | [schedule-tablet-768.png](e2e/schedule-tablet-768.png) | [schedule-desktop-1280.png](e2e/schedule-desktop-1280.png) |

Kết quả dưới đây do Claude chạy thật (riêng ca 7, 8 và phần giới hạn giờ/ngày của ca 14 do Lê Tuấn Lộc tự test, vì Claude không được nhập mật khẩu) bằng Chrome trên bản triển khai, bằng cách thao tác DOM và đo bằng script. Ảnh chụp 3 kích thước (điện thoại 375px, tablet 768px, desktop 1280px) ở `docs/screenshots/test/`. Ca ghi **Chưa test** là chưa chạy.

**Môi trường:** Chrome, bản triển khai https://basic-web-rho.vercel.app. **Ngày test:** 25/11/2026 · **Người test:** Lê Tuấn Lộc (Claude thao tác trên phiên đã đăng nhập của Lộc, có sự cho phép ghi vào dữ liệu thật)

| # | Thành phần | Thao tác | Kết quả mong đợi | Thực tế | Đạt? |
|---|---|---|---|---|---|
| 1 | Hộp thoại dùng chung | Bấm nút có `data-todo` | Hiện hộp thoại "Tính năng chưa có sẵn" | Gọi `window.crDialog(...)` trên trang Hồ sơ: hộp thoại mở, tiêu đề "Tính năng chưa có sẵn" (bản production không còn nút `data-todo` để bấm) | Đạt |
| 2 | Hộp thoại | Nhấn Esc khi hộp thoại mở | Hộp thoại đóng | Nhấn Esc: hộp thoại đóng | Đạt |
| 3 | Hộp thoại | Bấm vào nền tối | Hộp thoại đóng | Bấm nền tối: đóng; bấm nút Đóng: đóng | Đạt |
| 4 | Đăng ký | Gửi form trống | Báo lỗi tại chỗ, không tự ẩn | Sau issue #69, Claude chạy bản local (localhost:3001, Chrome headless), chưa chạy trên bản triển khai: cả 5 ô (họ tên, SĐT, email, mật khẩu, nhập lại mật khẩu) viền đỏ, lỗi ngay dưới ô, con trỏ vào ô Họ và tên; sau 6 giây lỗi vẫn còn; không gửi yêu cầu đăng ký. Thử thêm: SĐT "0905 12", email "abc", mật khẩu "123" → chỉ 3 ô đó báo lỗi, con trỏ vào SĐT; chỉ sai nhập lại → "Mật khẩu nhập lại không khớp", con trỏ vào ô đó. 375px không cuộn ngang | Đạt (local) |
| 5 | Đăng ký | Số điện thoại "0905 12" | Báo lỗi số điện thoại | "Số điện thoại phải gồm 10 chữ số, bắt đầu bằng 0" | Đạt |
| 6 | Đăng ký | Mật khẩu "123" | Báo lỗi mật khẩu | "Mật khẩu tối thiểu 8 ký tự, gồm cả chữ và số" | Đạt |
| 7 | Đăng ký | Email hoặc SĐT đã tồn tại | Báo trùng ngay dưới ô Email hoặc ô SĐT, ô đó viền đỏ và được focus | Trước issue #69, Lộc tự test trên bản triển khai: email đã dùng hiện "Email này đã được sử dụng" ở khung chung trên nút. Ảnh: `screenshots/test/dang-ky-trung-email.png`. Sau issue #69, Claude chạy bản local (localhost:3001) với phản hồi server giả lập, không tạo tài khoản: trùng email → lỗi dưới ô Email, con trỏ vào ô Email; trùng SĐT → "Số điện thoại này đã được đăng ký" dưới ô SĐT; lỗi không thuộc ô nào (quá tải gửi mail, thao tác quá nhanh, lỗi 500) vẫn ở khung chung. Cần test lại trên bản triển khai bằng email và SĐT đã có thật | Đạt (local) |
| 8 | Đăng nhập | Sai mật khẩu | Báo lỗi tại form | Lộc tự test: sai mật khẩu, hiện "Email/số điện thoại hoặc mật khẩu không đúng" ngay trên form. Ảnh: `screenshots/test/dang-nhap-sai-mat-khau.png` | Đạt |
| 9 | Đăng nhập | Đúng thông tin | Chuyển tới trang theo vai trò | Thành viên nhóm tự đăng nhập; vào được `my-jobs.html` với tên người dùng ở header | Đạt |
| 10 | Hồ sơ | Xóa trường bắt buộc rồi lưu | Báo lỗi, không lưu | Xóa họ tên: "Vui lòng nhập họ và tên"; SĐT "123": "Số điện thoại phải gồm 10 chữ số, bắt đầu bằng 0". Không có yêu cầu ghi nào được gửi (đã chặn fetch khi test) | Đạt |
| 11 | Tải ảnh | Chọn ảnh lớn | Ảnh được nén | Ảnh PNG 4000×3000 (247 KB) được nén thành JPEG 360×480 (23 KB), ảnh xem trước hiện; không lưu | Đạt |
| 12 | Công việc của tôi | Bấm lần lượt 3 tab | Nội dung đổi, tab đang mở được đánh dấu | `aria-selected` chuyển đúng theo từng tab; nội dung đổi (Đã ứng tuyển, Lời mời, Đã lưu) | Đạt |
| 13 | Lịch tuần | Bấm một ô ca rồi bấm lại | Chọn rồi bỏ chọn, tổng giờ cập nhật | Chọn: "2 ca · 16 giờ"; bỏ chọn: "1 ca · 8 giờ"; `aria-pressed` đổi true/false | Đạt |
| 14 | Lịch tuần | Chọn ít hơn mức tối thiểu | Cảnh báo trước khi lưu | Cảnh báo dưới mức tối thiểu 40 giờ hiện đúng. Lộc tự test thêm: chọn 2 ca một ngày, hiện "Bạn đã chọn 16 giờ trong Thứ tư, vượt quá số giờ tối đa mỗi ngày (8 giờ). Hãy bỏ bớt ca trong ngày này." Ảnh: `screenshots/test/lich-vuot-gio-ngay.png` | Đạt |
| 15 | Lịch tuần | Bấm "Lưu lịch làm" | Lưu thành công, tải lại còn ca | Chọn thêm 1 ca (Thứ sáu 27/11, ca sáng) rồi lưu: báo "Đăng ký ca thành công"; tải lại vẫn còn ca. Sau đó bỏ ca, lưu lại: lịch về rỗng như ban đầu | Đạt |
| 16 | Danh sách việc | Lọc, sắp xếp, tìm, phân trang | Danh sách đổi đúng | Lọc Online: 1 việc; Offline: 4; Tất cả: 5. "Lương cao nhất" sắp lại theo lương. Tìm "pha chế": 0 kết quả (dữ liệu không có việc phù hợp). Chỉ có 1 trang nên chưa thử phân trang | Đạt một phần |
| 17 | Responsive | Rộng 375px và ≥ 720px | Dưới 720px hiện thanh dưới, từ 720px ẩn | 375px: thanh dưới hiện, mục cao 53px (≥ 48). 768px, 1280px: ẩn. Chỉ có ở trang chủ và danh sách việc | Đạt |
| 18 | Responsive | Xem 5 trang ở 375, 768, 1280px | Không cuộn ngang | Không trang nào cuộn ngang. Ảnh: `screenshots/test/` (trang chủ, danh sách việc) | Đạt |
| 19 | Bàn phím | Tab qua form đăng nhập | Thứ tự hợp lý, thấy viền focus | Trang đăng nhập (chưa đăng nhập, Chrome headless): Tab đi theo thứ tự logo → Đăng ký → Trang chủ → Email → Quên mật khẩu → Mật khẩu → Hiện → Ghi nhớ; mỗi mục có viền focus (outline xanh hoặc bóng đổ) | Đạt |

## Phát hiện cần sửa
- ~~Form đăng ký chỉ có một thông báo lỗi chung ở đầu form, chưa báo từng ô (ca 4).~~ Đã sửa trong issue #69 (lỗi đặt dưới từng ô); cần chạy lại ca 4 trên bản triển khai.
- Cửa sổ trình duyệt điều khiển không đổi được viewport, nên responsive đo bằng Chrome headless (Puppeteer) trên các trang công khai.

Ghi chú: `npm test` chạy test nghiệp vụ phía server. Bộ Playwright ở đầu tài liệu chạy riêng để kiểm tra giao diện Next.js.
