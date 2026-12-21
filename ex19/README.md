# Bài tập 19 (ex19) — Mũi Né, huyền bí và quyến rũ

Bài tập thực hành thuộc học phần **Lập trình Web cơ bản (CSE122)**, xây dựng trang giới thiệu du lịch Mũi Né với bố cục hai cột bằng CSS Grid (cột ảnh cố định, cột nội dung co giãn) và làm nổi bật từ khoá trong đoạn văn.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Thị Phương Thảo
- **Mã sinh viên:** `2551271219`
- **Repository:** [`thaokey289-spec/cse122-2551271219`](https://github.com/thaokey289-spec/cse122-2551271219)
- **Video demo (OBS):** `cse122_2551271219_HoangThiPhuongThao`

## Mô tả chi tiết bài tập

**Cấu trúc HTML (`index.html`)**

- Thẻ `main.trang-mui-ne` bao bọc toàn bộ nội dung.
- Cột ảnh `aside.cot-anh` chứa ảnh `images/muine.jpg` (đồi cát Mũi Né).
- Cột nội dung `section.cot-noi-dung` gồm tiêu đề `<h1>` "Mũi Né – Huyền bí và quyến rũ" và khối `.khung-noi-dung` chứa 2 đoạn văn.
- Các cụm từ quan trọng (Phan Thiết, đồi cát Mũi Né, Bình Thuận, Hòn Rơm) được bọc trong `<span class="tu-khoa">`.

**Giao diện (`css/style.css`)**

- `.trang-mui-ne` dùng CSS Grid với `grid-template-columns: 300px 1fr`: cột ảnh rộng cố định 300px, cột nội dung chiếm phần còn lại.
- Ảnh trong `.cot-anh` được định dạng hiển thị trọn khung.
- `.tu-khoa` in đậm và tô màu bằng biến CSS `--keyword-color`.
- Khi màn hình nhỏ hơn 768px, lưới chuyển về 1 cột, tiêu đề giảm cỡ chữ và khoảng đệm trang thu gọn.

Bài tập không dùng JavaScript.

## Công nghệ sử dụng

- HTML5 (thẻ ngữ nghĩa `main`, `aside`, `section`, `span`)
- CSS3 (CSS Grid, biến CSS, responsive với `@media`)
- Git & GitHub
- OBS Studio

## Hướng dẫn chạy bài tập

1. Clone repository về máy:

   ```bash
   git clone https://github.com/thaokey289-spec/cse122-2551271219.git
   ```

2. Di chuyển vào thư mục bài tập:

   ```bash
   cd cse122-2551271219/ex19
   ```

3. Mở `index.html` bằng trình duyệt hoặc dùng tiện ích **Live Server** trong VS Code.
4. Thu nhỏ cửa sổ trình duyệt dưới 768px để kiểm tra bố cục một cột.

## Cấu trúc thư mục

```text
ex19/
├── css/
│   └── style.css     # Bố cục hai cột, định dạng từ khoá và responsive
├── images/
│   └── muine.jpg     # Ảnh đồi cát Mũi Né
├── index.html        # Nội dung bài viết giới thiệu Mũi Né
├── README.md         # Tài liệu mô tả bài tập
└── .gitignore        # Danh sách tệp/thư mục loại trừ khi đẩy lên Git
```
