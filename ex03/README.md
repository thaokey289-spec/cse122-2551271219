# Bài 3 — Trang giới thiệu Vịnh Hạ Long

* **Sinh viên thực hiện:** Hoàng Thị Phương Thảo
* **Mã sinh viên:** 2551271219
* **Chương:** Chương 1 — HTML5 Cơ bản

## Mục tiêu bài học
Sử dụng dải màu chuyển sắc (`linear-gradient`) làm nền trang, tạo khối nội dung nhấn mạnh, định dạng chữ cái đầu dòng lớn (`::first-letter`) và bo góc hình ảnh.

## Yêu cầu & Kỹ thuật thực hiện
* **Tệp mã nguồn:** `bai3.html`
* **Tài nguyên ảnh:** `Anh/Bai03/vinh-ha-long.jpg`
* **Giao diện & Bố cục:**
  * Nền toàn trang sử dụng gradient xanh biển (`#7ec8e3` → `#0a5c8a`).
  * Tiêu đề chính in đậm, căn giữa, màu xanh đậm (`#0b3d5c`).
  * Đoạn mở đầu đặt trong khối nền xanh đậm (`#0b3d5c`), chữ trắng in nghiêng, bo góc.
  * Hai đoạn nội dung bên dưới căn đều, chữ cái đầu tiên phóng to và tô đậm màu xanh (`#0b3d5c`) bằng pseudo-element `p::first-letter`.
  * Ảnh Vịnh Hạ Long bo góc `8px`, chèn nổi bên phải (`float: right`).

## Nộp bài & Nghiệm thu
* **Video giải thích (OBS Studio):** CSE122_2551271219_HoangThiPhuongThao_Bai3.mp4
## Cấu trúc thư mục
```text
Bai03/
├── css/
│   └── style.css          # Tệp định dạng giao diện cho Bài 3
├── images/
│   └── vinh-ha-long.jpg   # Ảnh minh họa Vịnh Hạ Long
├── bai3.html              # Tệp mã nguồn HTML chính
├── .gitignore             # Cấu hình loại trừ tệp rác & video OBS
└── README.md              # Tài liệu mô tả bài tập
