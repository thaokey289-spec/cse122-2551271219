# Bài tập 25 (ex25) — Trang du lịch với Bootstrap Navbar và Grid 12 cột

Bài tập thực hành thuộc học phần **Lập trình Web cơ bản (CSE122)**, xây dựng trang giới thiệu du lịch "CSE.TLU Travel" bằng **Bootstrap 6**: thanh điều hướng (navbar) có menu dạng drawer trên màn hình nhỏ, lưới 12 cột và 3 thẻ card điểm đến.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Thị Phương Thảo
- **Mã sinh viên:** `2551271219`
- **Repository:** [`thaokey289-spec/cse122-2551271219`](https://github.com/thaokey289-spec/cse122-2551271219)

## Mô tả chi tiết bài tập

**Cấu trúc HTML (`index.html`)**

- Nạp Bootstrap 6.0.0-alpha.2 từ CDN jsDelivr (CSS trong `<head>`, JS bundle dạng ES module trước `</body>`) và file `css/style.css` riêng.
- `nav.navbar.lg:navbar-expand.bg-primary` (kèm `data-bs-theme="dark"`):
  - `a.navbar-brand` ghi "CSE.TLU Travel".
  - Nút `button.navbar-toggler` dùng `data-bs-toggle="drawer"` mở `dialog#menu.drawer.drawer-end` — menu dạng drawer trượt từ cạnh phải trên màn hình nhỏ, gồm 3 liên kết: Trang chủ (đang active), Điểm đến, Liên hệ.
- Khối `.container.py-7` gồm:
  - Hộp tiêu đề nền trắng bo góc `p-7 mb-7 bg-white rounded-5 shadow-sm` với `<h1>` "Khám phá Việt Nam" và dòng mô tả.
  - `.row.g-7` gồm 3 cột `.md:col-4` (3 cột trên màn hình ≥ md, xếp dọc trên màn hình nhỏ). Mỗi cột là `div.card.h-100.shadow-sm` gồm ảnh `img.card-img-top`, tiêu đề `<h5>`, đoạn mô tả `.card-text.fg-3` và nút `a.btn-outline.theme-primary.btn-sm` "Xem thêm":
    - Vịnh Hạ Long (`images/1-vinh-ha-long.jpg`)
    - Thác Bản Giốc (`images/3-thac-ban-gioc.jpg`)
    - Đỉnh Fansipan (`images/4-fansipan.jpg`)
- `footer.bg-black.fg-white.text-center.py-5` ghi "© 2026 CSE.TLU - Bootstrap 6".

**Giao diện (`css/style.css`)**

- `.card-img-top` đặt `height: 180px` và `object-fit: cover` để 3 ảnh card cùng chiều cao mà không bị méo.

Bài tập không viết JavaScript riêng; tương tác navbar/drawer do Bootstrap bundle đảm nhiệm.

## Công nghệ sử dụng

- HTML5
- Bootstrap 6 (alpha) — Navbar, Drawer, Grid 12 cột, Card, tiện ích spacing/flex
- CSS3 (`object-fit`)
- Git & GitHub

## Hướng dẫn chạy bài tập

1. Clone repository về máy:

   ```bash
   git clone https://github.com/thaokey289-spec/cse122-2551271219.git
   ```

2. Di chuyển vào thư mục bài tập:

   ```bash
   cd cse122-2551271219/ex25
   ```

3. Mở `index.html` bằng trình duyệt hoặc dùng tiện ích **Live Server** trong VS Code (cần có Internet để tải Bootstrap từ CDN).
4. Thu nhỏ cửa sổ trình duyệt để thấy nút menu chuyển thành nút hamburger mở drawer.

## Cấu trúc thư mục

```text
ex25/
├── css/
│   └── style.css                 # Chiều cao và cách cắt ảnh card
├── images/                       # 3 ảnh điểm đến
│   ├── 1-vinh-ha-long.jpg
│   ├── 3-thac-ban-gioc.jpg
│   └── 4-fansipan.jpg
├── index.html                    # Navbar, drawer menu, lưới card điểm đến
├── README.md                     # Tài liệu mô tả bài tập
└── .gitignore                    # Danh sách tệp/thư mục loại trừ khi đẩy lên Git
```
