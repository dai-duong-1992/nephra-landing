# NEPHRA — Hiểu thận. Trước khi triệu chứng lên tiếng.

Landing page editorial điện ảnh về sức khỏe thận, xây bằng skill `cinematic-scroll-storytelling` và lấy cảm hứng cấu trúc nội dung từ [kidneyfailurerisk.com](https://www.kidneyfailurerisk.com/), nhưng là một thiết kế/thương hiệu khác hoàn toàn.

## Chạy trang

```bash
cd /opt/data/landing-nephra
python3 -m http.server 4173 --bind 127.0.0.1
# mở http://127.0.0.1:4173/
```

Có thể mở trực tiếp `index.html` vì toàn bộ CSS, JS và font đã nằm trong thư mục dự án; không cần build.

## Nội dung & tính năng

- Preloader tiến trình, hero parallax + chữ reveal theo dòng.
- Ticker chuyển động nhẹ; các section reveal theo từng từ và từng khối.
- Sticky card stack 3 thẻ “Lọc / Cân bằng / Điều phối”.
- Pinned scene “Không phải lúc nào cũng có triệu chứng” với ảnh nephron trừu tượng.
- Bốn chỉ số: eGFR, ACR, huyết áp, đường huyết.
- Section thói quen với ảnh tĩnh vật; cảnh báo cá nhân hóa cho người đã có bệnh thận.
- **Bản đồ ưu tiên giáo dục** tương tác bằng 4 slider (tuổi, huyết áp tâm thu, eGFR, ACR) — cố ý **không phải công thức KFRE**, không đưa ra chẩn đoán hay đơn thuốc.
- Footer với nguồn tham khảo; hỗ trợ `prefers-reduced-motion`, fallback khi JavaScript tắt và layout mobile.
- Phase script dùng GSAP 3.15.1 + ScrollTrigger + Lenis 1.3.32, tất cả được lưu cục bộ trong `assets/vendor/`.

## Tài nguyên Higgsfield

Ba hình ảnh trong `assets/` được tạo bằng MCP Higgsfield (Composio toolkit `higgsfield_mcp`, account `higgsfield_mcp_chance-mainly`, model `gpt_image_2`):

| Ảnh | Mục đích | Job ID |
|---|---|---|
| `hero-kidney.webp` | Hero — thận thủy tinh trên đá ngọc, 2K | `9b7c49a8-a623-424c-80b3-2815b2599e81` |
| `ritual-water.webp` | Section thói quen — ly nước, vải lanh, trái cây | `96f7729c-9b43-44c0-b969-f5028a29bec8` |
| `nephron-abstract.webp` | Sticky card & pinned scene — nephron trừu tượng | `76e1ff55-6cd4-4dfd-a6cb-66372de725c6` |

Ảnh gốc PNG được chuyển sang WebP bằng ffmpeg để giảm dung lượng.

## Cấu trúc

```text
index.html
styles.css
main.js
preview-desktop.png
preview-mobile.png
assets/
  hero-kidney.webp
  ritual-water.webp
  nephron-abstract.webp
  fonts/            # Playfair Display + Manrope (woff2 + fonts.css)
  vendor/           # gsap.min.js, ScrollTrigger.min.js, lenis.min.js
README.md
```

## Ghi chú an toàn nội dung

Đây là trang minh họa/giáo dục sức khỏe, không phải dịch vụ y tế. Điểm ưu tiên trong form là thang giáo dục đơn giản để gợi mở câu hỏi với bác sĩ; không thay thế công thức KFRE, xét nghiệm hay đánh giá lâm sàng. Hình ảnh do AI tạo và mang tính khái niệm, không phải minh họa giải phẫu chính xác.
