# Bài tập 18 (ex18) — Bông điên điển, món ngon mùa nước nổi

Bài tập thực hành thuộc học phần **Lập trình Web cơ bản (CSE122)**, xây dựng trang bài viết giới thiệu món ăn vùng Đồng bằng sông Cửu Long với bố cục hai cột bằng CSS Grid, chữ cái đầu đoạn phóng to và khối thông tin phụ.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Thị Phương Thảo
- **Mã sinh viên:** `2551271219`
- **Repository:** [`thaokey289-spec/cse122-2551271219`](https://github.com/thaokey289-spec/cse122-2551271219)
- **Video demo (OBS):** `cse122_2551271219_HoangThiPhuongThao`

## Mô tả chi tiết bài tập

**Cấu trúc HTML (`index.html`)**

- Khối `.container` bao bọc toàn bộ nội dung.
- Tiêu đề `<h1>` gồm dòng chính "Bông điên điển" và thẻ `<span>` phụ "Món ngon mùa nước nổi".
- Khối `.cot-bai` gồm 2 phần: cột văn bản với 2 đoạn giới thiệu và cột ảnh `images/Diendien.jpg`.
- Khối `aside.aside-box` chứa tiêu đề `<h2>` "Hương vị miền Nam" và danh sách `ul.food-list` gồm 7 món ăn miền Nam.

**Giao diện (`css/style.css`)**

- Màu sắc được khai báo bằng biến CSS (ví dụ `--bg-page`, `--bg-card`, `--green-bg`).
- `.cot-bai` dùng CSS Grid với `grid-template-columns: 2fr 1fr` để phần văn bản rộng gấp đôi phần ảnh.
- Chữ cái đầu tiên của đoạn đầu được phóng to bằng `.cot-bai p:first-of-type::first-letter` kết hợp `float: left`.
- `.aside-box` và `.food-list` được định dạng thành khối thông tin nổi bật.
- Khi màn hình nhỏ, `.cot-bai` chuyển về 1 cột.

> **Lưu ý:** thư mục `images/` có thêm tệp `icon_list_c.gif` nhưng hiện chưa được tham chiếu trong `index.html` hay `style.css`.

## Công nghệ sử dụng

- HTML5 (thẻ ngữ nghĩa `aside`, `h1`, `h2`, `ul`)
- CSS3 (CSS Grid, biến CSS, `::first-letter`, responsive)
- Git & GitHub
- OBS Studio

## Hướng dẫn chạy bài tập

1. Clone repository về máy:

   ```bash
   git clone https://github.com/thaokey289-spec/cse122-2551271219.git
   ```

2. Di chuyển vào thư mục bài tập:

   ```bash
   cd cse122-2551271219/ex18
   ```

3. Mở `index.html` bằng trình duyệt hoặc dùng tiện ích **Live Server** trong VS Code.
4. Thu nhỏ cửa sổ trình duyệt để kiểm tra bố cục chuyển sang một cột.

## Cấu trúc thư mục

```text
ex18/
├── css/
│   └── style.css          # Bố cục hai cột, chữ cái đầu đoạn và khối thông tin phụ
├── images/
│   ├── Diendien.jpg       # Ảnh minh hoạ bông điên điển
│   └── icon_list_c.gif    # Icon dự phòng (chưa dùng)
├── index.html             # Nội dung bài viết và danh sách món ăn
├── README.md              # Tài liệu mô tả bài tập
└── .gitignore             # Danh sách tệp/thư mục loại trừ khi đẩy lên Git
```
