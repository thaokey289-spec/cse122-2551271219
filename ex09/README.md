# Bài 9 — Trang hồ sơ cá nhân (CV)

* **Sinh viên thực hiện:** Hoàng Thị Phương Thảo
* **Mã sinh viên:** 2551271219
* **Chương:** Chương 1 — HTML5 Cơ bản
Mục tiêu bài học
Vận dụng các thẻ ngữ nghĩa HTML5 (<aside>, <main>, <section>) và CSS Grid/Flexbox để thiết kế giao diện CV 2 cột hiện đại.
Yêu cầu & Kỹ thuật thực hiện
Giao diện & Bố cục:
Thẻ hồ sơ nền trắng (#FFFFFF), có đổ bóng, chia 2 cột (280px + 1fr).
Cột trái nền chuyển sắc xanh (#1565C0 → #0d3f7a), chữ trắng, chứa khung ảnh đại diện tròn (border-radius: 50%), họ tên, chức danh và thông tin liên hệ.
Cột phải gồm các mục Giới thiệu, Kỹ năng, Học vấn, Liên kết với tiêu đề màu xanh (#1565C0) gạch chân.
Danh sách kỹ năng hiển thị dạng thẻ chip bo tròn (nền #e3f0ff, chữ #0d3f7a).
Nộp bài & Nghiệm thu
Video giải thích (OBS Studio): CSE122_2551271219_HoangThiPhuongThao_Bai9.mp4
## Cấu trúc thư mục
```text
Bai09/
├── css/
│   └── style.css          # Tệp định dạng giao diện cho Bài 9
├── images/                # Thư mục chứa tài nguyên ảnh (Bài 9 vẽ avatar bằng CSS)
├── bai9.html              # Tệp mã nguồn HTML chính
├── .gitignore             # Cấu hình loại trừ tệp rác & video OBS
└── README.md              # Tài liệu mô tả bài tập
