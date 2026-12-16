# Bài 11 — Thư viện ảnh (figure / figcaption)

* **Sinh viên thực hiện:** Hoàng Thị Phương Thảo
* **Mã sinh viên:** 2551271219
* **Chương:** Chương 1 — HTML5 Cơ bản
Mục tiêu bài học
Sử dụng cặp thẻ ngữ nghĩa <figure> và <figcaption> để biểu diễn hình ảnh kèm chú thích, kết hợp CSS Grid tạo lưới thư viện ảnh chuẩn tỉ lệ.
Yêu cầu & Kỹ thuật thực hiện
Giao diện & Bố cục:
Giao diện nền tối (#0f172a), chữ sáng (#e2e8f0), tiêu đề và mô tả căn giữa đầu trang.
Lưới thư viện 3 cột (grid-template-columns: repeat(3, 1fr)), khoảng cách gap: 18px (tự động co giãn trên màn hình nhỏ).
Mỗi khối <figure> có nền #1e293b, ảnh được cố định chiều cao và chống méo bằng object-fit: cover, bên dưới là thẻ <figcaption> cỡ chữ 13px.
Nộp bài & Nghiệm thu
Video giải thích (OBS Studio): CSE122_2551271219_HoangThiPhuongThao_Bai11.mp4
## Cấu trúc thư mục
```text
Bai11/
├── css/
│   └── style.css          # Tệp định dạng giao diện cho Bài 11
├── images/                # Thư mục chứa 6 ảnh danh thắng Việt Nam
├── bai11.html             # Tệp mã nguồn HTML chính
├── .gitignore             # Cấu hình loại trừ tệp rác & video OBS
└── README.md              # Tài liệu mô tả bài tập
