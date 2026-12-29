# NEPHRA — Rà soát giao diện

Đối chiếu Vercel Web Interface Guidelines 1.1.0 (bản đóng gói) với thiết kế cinematic hiện có. Các mục dưới đây ghi vị trí sau cập nhật.

## index.html

- index.html:5 - Thêm safe area cho màn hình có tai thỏ, không khóa zoom.
- index.html:10 - Preload Playfair Display, gồm subset tiếng Việt.
- index.html:43 - Tiêu đề mở đầu gọn hơn; bỏ màn hình chờ nhân tạo.
- index.html:67 - Ticker tự chạy → mục lục 4 chương, hỗ trợ bàn phím và liên kết trực tiếp.
- index.html:254 - Làm rõ đây là bảng minh họa, không gửi dữ liệu; có đường dẫn tới câu hỏi nếu tắt JavaScript.
- index.html:290 - Tách vùng thông báo trình đọc màn hình khỏi toàn bộ thẻ kết quả.

## main.js

- main.js:113 - Cuộn mục bằng liên kết gốc, URL hash và focus được giữ.
- main.js:185 - Bỏ blur trong reveal, không giấu nhóm chứa thao tác tương tác.
- main.js:282 - Hero reveal ngắn bằng transform/opacity; bỏ nếu vào bằng liên kết chương hoặc giảm chuyển động.

## styles.css

- styles.css:2221 - Chừa khoảng cho header cố định, viền focus rõ, hỗ trợ safe area.
- styles.css:2236 - Mục lục 4 cột trên desktop, 2 cột trên mobile và vùng bấm rộng hơn.

## QA

- Chromium 1440 × 900, 390 × 844 và 320 × 720: không tràn ngang; kiểm tra Tab/Enter, skip link, liên kết chương, giá trị biên 0/10 và 10/10 rồi đặt lại về 3/10.
- Hero và Cân bằng trên desktop/mobile: khung hình vẽ khớp khi cuộn tiến/lùi 42 → 78 → 42.
- Chế độ giảm chuyển động: hiển thị poster, không tải atlas. Tắt JavaScript: thông báo thay thế và phần câu hỏi vẫn đọc được.
- Giữ assets, palette và điểm số minh họa hiện có. Không có tuyên bố đạt chứng nhận WCAG hay thử nghiệm với thiết bị/phần mềm đọc màn hình thật.
