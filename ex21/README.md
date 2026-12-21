# Bài tập 21 (ex21) — Hệ thống bài tập Lập trình Web

Bài tập thực hành thuộc học phần **Lập trình Web cơ bản (CSE122)**, xây dựng trang cổng thông tin bài tập gồm banner, menu điều hướng, vùng nội dung chính, cột quảng cáo và chân trang; nội dung chính được đổi động bằng JavaScript khi bấm menu.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Thị Phương Thảo
- **Mã sinh viên:** `2551271219`
- **Repository:** [`thaokey289-spec/cse122-2551271219`](https://github.com/thaokey289-spec/cse122-2551271219)
- **Video demo (OBS):** `cse122_2551271219_HoangThiPhuongThao`

## Mô tả chi tiết bài tập

**Cấu trúc HTML (`index.html`)**

- Khối `.portal-container` bao bọc toàn bộ trang.
- `header.banner` gồm logo (`images/logott.gif`) và tiêu đề `<h1 class="banner-title">`.
- `nav.menu` gồm 4 liên kết mang `data-page`: `html`, `js`, `js-obj`, `css`; mục đang chọn có class `active`.
- `main#main-content` chứa `section.content-section` mặc định: tiêu đề `<h2>` "Bài tập HTML cơ bản", `nav.sub-links` với 3 liên kết con, đoạn `.intro-text` và khối `.center-box` hiển thị tên trung tâm cùng lời chào.
- `aside.qc` gồm 2 mục quảng cáo `.ad-item` (ảnh và chú thích).
- `footer.site-footer` hiển thị dòng bản quyền.

**Giao diện (`css/style.css`)**

- Kích thước các vùng được khai báo bằng biến CSS (`--menu-width`, `--qc-width`, `--banner-height`, `--footer-height`, `--frame-width`, `--frame-ratio`).
- `.portal-container` dùng CSS Grid với `grid-template-areas`:
  - hàng 1: `banner banner banner`
  - hàng 2: `menu main qc`
  - hàng 3: `footer footer footer`
- Banner dùng nền kết hợp `linear-gradient` và ảnh `../images/nen_banner.jpg`; menu dùng gradient đỏ.
- Có `@media (prefers-color-scheme: dark)` để đổi bảng màu khi hệ điều hành bật chế độ tối.
- Ở màn hình nhỏ hơn 768px, lưới chuyển về 1 cột và chiều cao các hàng tự động.

**Xử lý tương tác (`js/script.js`)**

- Đối tượng `contentData` chứa 4 chuỗi HTML tương ứng với 4 mục menu.
- Khi bấm một liên kết menu: chặn hành vi mặc định, gỡ class `active` khỏi mọi liên kết, thêm `active` cho liên kết vừa bấm và gán `innerHTML` của `#main-content` bằng nội dung tương ứng với `data-page`.

> **Lưu ý:** `index.html` tham chiếu `images/logott.gif`, `images/qcao01.gif`, `images/qcao02.gif` (chữ thường) trong khi tệp thực tế là `LogoTT.gif`, `Qcao01.gif`, `Qcao02.gif`. Trên máy phân biệt hoa thường (Linux, GitHub Pages) các ảnh này sẽ không hiển thị. Tệp `Nen6.GIF` hiện chưa được dùng.

## Công nghệ sử dụng

- HTML5 (thẻ ngữ nghĩa `header`, `nav`, `main`, `aside`, `footer`)
- CSS3 (CSS Grid Areas, biến CSS, gradient, `aspect-ratio`, dark mode, responsive)
- JavaScript (sự kiện DOM, thay đổi `innerHTML`)
- Git & GitHub
- OBS Studio

## Hướng dẫn chạy bài tập

1. Clone repository về máy:

   ```bash
   git clone https://github.com/thaokey289-spec/cse122-2551271219.git
   ```

2. Di chuyển vào thư mục bài tập:

   ```bash
   cd cse122-2551271219/ex21
   ```

3. Mở `index.html` bằng trình duyệt hoặc dùng tiện ích **Live Server** trong VS Code.
4. Bấm các mục trên menu (Ngôn ngữ HTML, Ngôn ngữ JavaScript, Các đối tượng trong JavaScript, CSS và bố cục hiện đại) để đổi nội dung vùng chính.

## Cấu trúc thư mục

```text
ex21/
├── css/
│   └── style.css          # Bố cục Grid Areas, banner, menu, dark mode và responsive
├── images/
│   ├── LogoTT.gif         # Logo trung tâm
│   ├── Nen6.GIF           # Ảnh nền dự phòng (chưa dùng)
│   ├── Nen_banner.jpg     # Ảnh nền banner
│   ├── Qcao01.gif         # Ảnh quảng cáo 1
│   └── Qcao02.gif         # Ảnh quảng cáo 2
├── js/
│   └── script.js          # Dữ liệu 4 trang và xử lý đổi nội dung khi bấm menu
├── index.html             # Khung cổng thông tin bài tập
├── README.md              # Tài liệu mô tả bài tập
└── .gitignore             # Danh sách tệp/thư mục loại trừ khi đẩy lên Git
```
