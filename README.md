# NEPHRA — Hiểu thận. Trước khi triệu chứng lên tiếng.

Landing page editorial điện ảnh về sức khỏe thận, xây bằng skill `cinematic-scroll-storytelling` và lấy cảm hứng cấu trúc nội dung từ [kidneyfailurerisk.com](https://www.kidneyfailurerisk.com/), nhưng là một thiết kế/thương hiệu khác hoàn toàn.

## Xem trực tuyến

- GitHub Pages: https://dai-duong-1992.github.io/nephra-landing/
- Repo: https://github.com/dai-duong-1992/nephra-landing

## Chạy trang

```bash
cd /opt/data/landing-nephra
npx --yes serve . -l 4173
# mở http://127.0.0.1:4173/
```

Có thể mở trực tiếp `index.html` để xem nội dung tĩnh; tuy nhiên với video cuộn theo trang (scroll-scrub), nên dùng server có hỗ trợ HTTP Range như `npx serve` hoặc GitHub Pages. `python3 -m http.server` không hỗ trợ Range nên trình duyệt có thể không seek được video.

## Nội dung & tính năng

- Hero hiển thị ngay: giữ parallax, chữ reveal nhẹ và canvas cuộn hai chiều; mục lục 4 chương thay ticker tự chạy.
- Điều hướng giữ URL hash và hỗ trợ bàn phím. Bảng tương tác có giá trị minh họa, không gửi dữ liệu; câu hỏi cho bác sĩ vẫn đọc được khi tắt JavaScript.
- Xem `REVIEW.md` để đối chiếu cải tiến và phạm vi QA.
- Các section reveal theo từng từ và từng khối; chuyển động dùng transform/opacity.
- Sticky card stack 3 thẻ “Lọc / Cân bằng / Điều phối” — mỗi thẻ có video nền riêng; tất cả video được scroll-scrub frame-by-frame theo tiến độ cuộn (cuộn xuống tiến, cuộn lên lùi), trên cả desktop và mobile.
- Pinned scene “Không phải lúc nào cũng có triệu chứng” với ảnh glomerulus riêng.
- Bốn chỉ số: eGFR, ACR, huyết áp, đường huyết.
- Section thói quen với video tĩnh vật; cảnh báo cá nhân hóa cho người đã có bệnh thận.
- **Bản đồ ưu tiên giáo dục** tương tác bằng 4 slider (tuổi, huyết áp tâm thu, eGFR, ACR) — cố ý **không phải công thức KFRE**, không đưa ra chẩn đoán hay đơn thuốc.
- Footer với nguồn tham khảo; hỗ trợ `prefers-reduced-motion` (dừng video, giữ poster), fallback khi JavaScript tắt và layout mobile.
- Phase script dùng GSAP 3.15.1 + ScrollTrigger + Lenis 1.3.32, tất cả được lưu cục bộ trong `assets/vendor/`.

## Tài nguyên Higgsfield

Ảnh và video đều được tạo bằng MCP Higgsfield (Composio toolkit `higgsfield_mcp`, account `higgsfield_mcp_chance-mainly`). Ảnh dùng `gpt_image_2`; video dùng `seedance_2_6` hoặc `kling2_6`, 720p, không có chữ/logo/người.

### Ảnh

| Ảnh | Mục đích | Job ID |
|---|---|---|
| `hero-kidney.webp` | Poster hero — thận thủy tinh trên đá ngọc | `9b7c49a8-a623-424c-80b3-2815b2599e81` |
| `ritual-water.webp` | Poster section thói quen — ly nước, vải lanh, trái cây | `96f7729c-9b43-44c0-b969-f5028a29bec8` |
| `nephron-abstract.webp` | Poster card 01 — nephron trừu tượng | `76e1ff55-6cd4-4dfd-a6cb-66372de725c6` |
| `balance-electrolytes.webp` | Poster card 02 — ly nước, tinh thể khoáng, sóng đồng tâm | `9eedaccc-d72f-44fe-afa0-c17797b31c66` |
| `coordination-vessels.webp` | Poster card 03 — thận thủy tinh và hệ mạch đồng đỏ | `cde18fa9-9332-4741-a65a-91ebfffd0be9` |
| `quiet-glomerulus.webp` | Nền pinned scene — cầu thận phát sáng | `7bc621a0-5364-4422-bfd8-8e47d26722ff` |

### Video

| Video | Mục đích | Model | Job ID |
|---|---|---|---|
| `assets/video/hero-kidney.mp4` | Hero — thận thủy tinh, ánh sáng và hạt bụi chuyển động | `seedance_2_6` · 5s | `4f6e4e70-66b0-407e-98d6-452902870dd3` |
| `assets/video/filtration-flow.mp4` | Card 01 Lọc — dòng sáng chảy qua nephron | `kling2_6` · 5s | `05dda5aa-682c-40ba-a234-ebcc492b83c8` |
| `assets/video/balance-electrolytes.mp4` | Card 02 Cân bằng — sóng nước, bọt khí, tinh thể | `kling2_6` · 5s | `73bc97b1-e944-4395-8c1d-c8ed262c4d08` |
| `assets/video/coordination-vessels.mp4` | Card 03 Điều phối — nhịp sáng lan qua mạch máu | `seedance_2_6` · 4s | `6c84501b-f527-4e87-b48a-285eff0b5b92` |
| `assets/video/ritual-water.mp4` | Section thói quen — gợn nước, ánh sáng cửa sổ | `seedance_2_6` · 5s | `89dfdec5-fc0b-4a03-96ab-9f4a409cead5` |

Video gốc chất lượng cao hơn được giữ ngoài site tại `video-masters/` (không đưa lên GitHub Pages); bản trong `assets/video/` đã nén còn khoảng 960–1280px, không âm thanh, có `faststart`.

## Cấu trúc

```text
index.html
styles.css
main.js
STORYBOARD.md      # kịch bản video xuyên suốt + prompt + model đề xuất
preview-desktop.png
preview-mobile.png
preview-card1.png
preview-card2.png
preview-card3.png
preview-quiet.png
assets/
  hero-kidney.webp
  ritual-water.webp
  nephron-abstract.webp
  balance-electrolytes.webp
  coordination-vessels.webp
  quiet-glomerulus.webp
  video/
    hero-kidney.mp4
    filtration-flow.mp4
    balance-electrolytes.mp4
    coordination-vessels.mp4
    ritual-water.mp4
  fonts/            # Playfair Display + Manrope (woff2 + fonts.css)
  vendor/           # gsap.min.js, ScrollTrigger.min.js, lenis.min.js
video-masters/      # video gốc, không đưa lên site
README.md
```

## Ghi chú an toàn nội dung

Đây là trang minh họa/giáo dục sức khỏe, không phải dịch vụ y tế. Điểm ưu tiên trong form là thang giáo dục đơn giản để gợi mở câu hỏi với bác sĩ; không thay thế công thức KFRE, xét nghiệm hay đánh giá lâm sàng. Hình ảnh và video do AI tạo, mang tính khái niệm, không phải minh họa giải phẫu chính xác. Toàn bộ chữ tiếng Việt nằm trong HTML (có dấu đầy đủ); không đưa chữ vào ảnh/video.
