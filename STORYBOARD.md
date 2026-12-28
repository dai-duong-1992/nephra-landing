# NEPHRA — Kịch bản video xuyên suốt

## Câu chuyện trung tâm

**“Một giọt nước đi qua quả thận.”**

Một hành trình liên tục từ hình ảnh vĩ mô của quả thận thủy tinh → đi vào bên trong bộ lọc → chạm vào sự cân bằng dịch/điện giải → theo nhịp mạch điều phối → lắng lại ở một tín hiệu rất nhỏ → trở về thói quen uống nước mỗi ngày.

Mỗi cảnh kết thúc bằng đúng chất liệu/ánh sáng mà cảnh sau mở đầu, để khi cuộn lên/xuống người xem cảm thấy một chuyển động liền mạch chứ không phải các clip rời.

## Nguyên tắc nối cảnh

1. **Kết thúc = bắt đầu:** frame cuối của cảnh trước là **start_image** cho cảnh sau (hoặc match cut cùng ánh sáng, vật liệu, hướng chuyển động).
2. **Một hướng chuyển động:** mỗi cảnh chỉ có một chuyển động chính (push-in chậm hoặc một dòng sáng đi qua), không đổi camera đột ngột.
3. **Bảng màu khóa:** xanh jade tối `#061712` → ánh vàng đồng `#d7b17a`; cảnh cân bằng nhấn thêm hổ phách; cảnh thói quen ánh sáng cửa sổ ấm.
4. **Không chữ trong video:** toàn bộ tiêu đề/ký hiệu nằm ở HTML để giữ dấu tiếng Việt chính xác.
5. **Scroll-scrub:** mỗi video là một chuỗi frame; cuộn xuống phát tiến, cuộn lên tua lùi đúng theo tiến độ cảnh.

## Danh sách cảnh

| # | Vùng trang | Vai trò | Frame mở đầu | Diễn biến | Frame kết thúc | Nối sang cảnh sau |
|---|---|---|---|---|---|---|
| 01 | Hero | Giới thiệu quả thận | Thận thủy tinh trên bệ đá, ánh vàng bên phải, khoảng tối bên trái | Camera tiến chậm về phía rốn thận; mạch vàng bên trong sáng dần | Cận cảnh rốn thận, một điểm sáng vàng ở giữa | Điểm sáng đó trở thành chùm sáng đi vào nephron ở card 01 |
| 02 | Card 01 — Lọc | Đi vào bộ lọc | Cận cảnh chùm sáng vàng đi vào ống thận | Dòng sáng chảy qua mạng nephron, các nhánh trong mờ dần | Dòng sáng thu thành một sợi mảnh | Sợi sáng rơi xuống thành mặt nước ở card 02 |
| 03 | Card 02 — Cân bằng | Dịch và điện giải | Sợi sáng chạm mặt nước trong ly thủy tinh, các lớp hổ phách/jade | Sóng đồng tâm lan chậm, bọt khí và tinh thể dịch chuyển nhẹ | Mặt nước phẳng, vòng sóng cuối cùng | Vòng sóng cuối biến thành vòng mạch đập ở card 03 |
| 04 | Card 03 — Điều phối | Nhịp mạch và điều hòa | Vòng sóng thành vòng ánh sáng quanh thận thủy tinh | Xung ấm chạy qua mạng mạch đồng đỏ, hạt sáng trôi theo nhịp | Một điểm sáng ấm rời khỏi mạch | Điểm sáng hạ xuống thành một cầu thận phát sáng trong bóng tối |
| 05 | Dấu hiệu | Tín hiệu âm thầm | Cầu thận vàng phát sáng giữa nền tối | Rất chậm: hạt sáng trôi, mao mạch thở nhẹ | Vùng sáng thu lại, chuyển thành mặt nước tối | Mặt nước tối sáng dần thành ly nước buổi sáng |
| 06 | Thói quen | Trở về hành động | Ly nước trên bàn đá, ánh cửa sổ, vải lanh và trái cây | Gợn nước lan nhẹ, ánh sáng khúc xạ, một chiếc lá khẽ lay | Ly nước đứng yên, vòng sóng tan vào ánh sáng | Kết thúc vòng lặp: quay lại tinh thần “Hiểu thận” ở hero |

## Prompt dựng từng cảnh

### 01 — Hero: Quả thận thủy tinh
```text
Animate the supplied first frame. Keep the glass kidney sculpture, jade stone plinth, warm golden rim light, deep emerald background and fine floating dust. Slow steady push-in toward the renal hilum; the golden internal channels brighten gradually; a soft point of warm light grows at the hilum. Camera: one slow push-in, no shake. End on a close-up of the glowing hilum, centered and luminous. No text, no letters, no logos, no people, no extra objects.
```

### 02 — Card 01: Đi vào bộ lọc
```text
Animate the supplied first frame, continuing the warm hilum light from the previous shot. The golden light becomes a thin luminous stream entering a translucent nephron network; fluid moves slowly through branching jade and gold channels; tiny particles drift. Camera: gentle push-in following the stream. End with the light narrowing into one slender glowing thread at the bottom of frame. No text, no letters, no logos, no people.
```

### 03 — Card 02: Cân bằng
```text
Animate the supplied first frame. The slender golden thread drops into a clear glass vessel and becomes a calm water surface with layered amber and jade liquids, suspended mineral crystals and tiny bubbles. Slow concentric ripples spread from the point of contact; light refracts through the glass. Camera: very slow push-in. End with the surface settling into one last concentric ripple. No text, no letters, no logos, no people.
```

### 04 — Card 03: Điều phối
```text
Animate the supplied first frame. The last ripple becomes a luminous pulse ring around a translucent glass kidney; the warm pulse travels slowly through branching copper-gold vessels, like one calm heartbeat; tiny particles follow the flow. Camera: slow lateral drift and slight push-in. End with a single warm point of light leaving the vessel network. No text, no letters, no logos, no people.
```

### 05 — Dấu hiệu
```text
Animate the supplied first frame. The single warm point of light settles into a glowing glomerulus suspended in deep emerald darkness; capillaries breathe very slowly, particles drift, the glow pulses once. Camera: static with microscopic drift. End with the glow contracting toward the water surface below. No text, no letters, no logos, no people.
```

### 06 — Thói quen
```text
Animate the supplied first frame. A clear glass of water on a dark green stone table, linen cloth, ceramic bowl with citrus and herbs, soft morning window light. Water surface makes slow concentric ripples; light refracts through the glass; a small citrus leaf sways; dust motes drift in the light. Camera: very slow push-in. End calm, with the ripples fading into the morning light. No text, no letters, no logos, no people.
```

## Mô hình Higgsfield đề xuất

- **Mô hình chính cho bản final:** **Google Veo 3.1 (`veo3_1`)**, variant `veo-3-1-preview`, quality `ultra`, 16:9, 6 giây, không audio. Đây là mô hình cho chất lượng cinematic/ultra-realistic cao nhất trong catalog hiện có; phù hợp với vật liệu thủy tinh, ánh sáng và chuyển động camera chậm.
- **Mô hình khóa continuity frame-first/last:** **FLUX 3 Video (`flux_3_video`)** hoặc **Seedance 2.6 (`seedance_2_6`)** khi cần truyền `start_image` + `end_image`/`image_references` giữa các cảnh. Dùng cho các mối nối quan trọng (01→02, 02→03, 03→04, 04→05).
- **Không dùng `auto` mặc định cho bản final.** Các clip hiện có trong `assets/video/` là bản draft dựng từ `seedance_2_6` và `kling2_6` khi credit còn hạn; cần dựng lại theo kịch bản trên khi có đủ credit.

## Cách triển khai trên trang

- Mỗi video gắn `data-scroll-video="scrub"`; JS ánh xạ tiến độ `ScrollTrigger` của section/article sang `video.currentTime`.
- Cuộn xuống: frame tiến; cuộn lên: frame lùi. Mobile cũng scrub theo touch scroll.
- `prefers-reduced-motion`: dừng video, giữ poster tĩnh.
- Hero dùng `data-video-start="top top"` để frame 0 xuất hiện đúng lúc đầu trang.
