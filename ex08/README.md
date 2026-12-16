# Bài 8 — Trang tin nhiều chuyên mục

* **Sinh viên thực hiện:** Hoàng Thị Phương Thảo
* **Mã sinh viên:** 2551271219
* **Chương:** Chương 1 — HTML5 Cơ bản
Mục tiêu bài học
Xây dựng trang tin tức 2 cột (thanh điều hướng dọc và vùng nội dung chính), áp dụng liên kết neo nội trang (#anchor) để di chuyển nhanh giữa các chuyên mục.
Yêu cầu & Kỹ thuật thực hiện
Giao diện & Bố cục:
Tiêu đề trang màu xanh (#1668C1) có đường gạch chân.
Bố cục 2 cột bằng Flexbox/Grid: cột trái là menu dọc liên kết tới 5 chuyên mục; cột phải là nội dung chi tiết.
Mỗi chuyên mục có thanh tiêu đề nền xanh (#1668C1), chữ trắng bo góc; bên trong gồm các bài viết kèm ảnh minh họa bo góc bên phải.
Cuối mỗi chuyên mục có nút liên kết “Về đầu trang” căn phải và đường kẻ phân cách mảnh.
Nộp bài & Nghiệm thu
Video giải thích (OBS Studio): CSE122_2551271219_HoangThiPhuongThao_Bai8.mp4
## Cấu trúc thư mục
```text
Bai08/
├── css/
│   └── style.css          # Tệp định dạng giao diện cho Bài 8
├── images/
│   ├── traucau.jpg
│   ├── comtrua.jpg
│   ├── nosmoke.jpg
│   ├── Suc_khoe_03.jpg
│   ├── Am_thuc.jpg
│   ├── nhac_thieu_nhi.jpg
│   └── Nhac_dan_ca.jpg
├── bai8.html              # Tệp mã nguồn HTML chính
├── .gitignore             # Cấu hình loại trừ tệp rác & video OBS
└── README.md              # Tài liệu mô tả bài tập
