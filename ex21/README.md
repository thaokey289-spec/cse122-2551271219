# Bài tập 21 (ex21) — Hệ thống bài tập Lập trình Web

Bài tập thực hành thuộc học phần **Lập trình Web cơ bản (CSE122)**, xây dựng trang cổng thông tin bài tập gồm banner, menu điều hướng, vùng nội dung chính, cột quảng cáo và chân trang; nội dung chính được đổi động bằng JavaScript khi bấm menu.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Thị Phương Thảo
- **Mã sinh viên:** `2551271219`
- **Repository:** [`thaokey289-spec/cse122-2551271219`](https://github.com/thaokey289-spec/cse122-2551271219)
- **Video demo (OBS):** `cse122_2551271219_HoangThiPhuongThao`
- **Kịch bản thuyết trình:** [`thuyet-trinh/bai21.md`](../thuyet-trinh/bai21.md)

## Mô tả chi tiết bài tập

**Cấu trúc HTML (`index.html`)**

- Khối `.portal-container` bao bọc toàn bộ trang.
- `header.banner` gồm logo (`images/LogoTT.gif`) và tiêu đề `<h1 class="banner-title">`.
- `nav.menu` gồm 4 liên kết mang `data-page`: `html`, `js`, `js-obj`, `css`; mục đang chọn có class `active`.
- `main#main-content` chứa đủ 4 khối `<section class="content-section" data-page="...">`; mặc định chỉ section `html` hiển thị, 3 section còn lại có thuộc tính `hidden`.
- Section `html` gồm: tiêu đề `<h2>` "Bài tập HTML cơ bản", khối `.sub-links-box` (hộp màu vàng `#FFE082`) chứa `nav.sub-links` với 3 liên kết con ("Đảo chuỗi", "Phân tích chuỗi", "Tìm và thay thế"), đoạn `.intro-text` và khối `.center-box` hiển thị tên trung tâm cùng lời chào.
- `aside.qc` gồm 2 nút quảng cáo `.ad-item` (ảnh `images/Qcao01.gif`, `images/Qcao02.gif` và chú thích).
- `footer.site-footer` hiển thị dòng bản quyền.
- `#toast` (`role="status"`, `aria-live="polite"`, ẩn mặc định) hiển thị thông báo tạm thời cho người dùng.
- Script nạp ở cuối trang với thuộc tính `defer`: `<script src="js/script.js" defer></script>`.

**Giao diện (`css/style.css`)**

- Chỉ **màu** được khai báo bằng biến CSS trong `:root` (`--banner-red`, `--menu-red-start`, `--menu-red-end`, `--text-light`, `--text-dark`, `--title-red`, `--link-orange`, `--active-yellow`, `--submenu-bg`, `--bg-page`, `--bg-main`, `--bg-qc`, `--bg-footer`, `--border-light`); kích thước bố cục dùng giá trị trực tiếp trong từng rule.
- `.portal-container` dùng CSS Grid với `grid-template-areas`:
  - cột `200px | minmax(0, 1fr) | 160px`, hàng `92px | minmax(0, 1fr) | 40px`;
  - hàng 1: `banner banner banner`
  - hàng 2: `menu main qc`
  - hàng 3: `footer footer footer`
- Khung có `min-height: 750px` (không cố định `aspect-ratio`) nên nội dung dài vẫn đủ chỗ, tránh cuộn lồng hai lớp trên màn hình thấp.
- Nền trang dùng ảnh họa tiết `images/Nen6.GIF` lặp lại (`background-repeat: repeat`), tắt trong dark mode.
- Banner dùng nền kết hợp `linear-gradient` và ảnh `../images/Nen_banner.jpg`; menu dùng gradient đỏ.
- `.sub-links-box` là hộp màu vàng `#FFE082` (`padding: 12px 16px; border-radius: 6px;`) chứa menu con nằm ngang.
- Có `@media (prefers-color-scheme: dark)` để đổi bảng màu khi hệ điều hành bật chế độ tối.
- Ở màn hình nhỏ hơn 768px, lưới chuyển về 1 cột, `min-height: 0` và chiều cao các hàng tự động.
- `.toast` cố định ở giữa cạnh dưới để hiển thị thông báo.

**Xử lý tương tác (`js/script.js`)**

- Không lưu HTML trong JavaScript và không dùng `innerHTML`; nội dung 4 trang nằm sẵn trong `index.html` và được ẩn/hiện bằng thuộc tính `hidden`.
- Khi bấm một liên kết menu: chặn hành vi mặc định, gỡ class `active` khỏi mọi liên kết, thêm `active` cho liên kết vừa bấm và hiện đúng section có `data-page` tương ứng.
- Khi bấm liên kết con trong `.sub-links` hoặc nút quảng cáo `.ad-item`: hiển thị thông báo qua `#toast` (tự ẩn sau 2,5 giây).

## Công nghệ sử dụng

- HTML5 (thẻ ngữ nghĩa `header`, `nav`, `main`, `aside`, `footer`, thuộc tính `hidden`, ARIA `aria-live`)
- CSS3 (CSS Grid Areas, biến màu CSS, gradient, ảnh nền lặp, dark mode, responsive)
- JavaScript (sự kiện DOM, ẩn/hiện section, thông báo toast)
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
4. Bấm các mục trên menu (Ngôn ngữ HTML, Ngôn ngữ JavaScript, Các đối tượng trong JavaScript, CSS và bố cục hiện đại) để đổi nội dung vùng chính; bấm liên kết con hoặc quảng cáo để xem thông báo.

## Cấu trúc thư mục

```text
ex21/
├── css/
│   └── style.css          # Bố cục Grid Areas, banner, menu, hộp vàng, dark mode và responsive
├── images/
│   ├── LogoTT.gif         # Logo trung tâm
│   ├── Nen6.GIF           # Họa tiết nền trang
│   ├── Nen_banner.jpg     # Ảnh nền banner
│   ├── Qcao01.gif         # Ảnh quảng cáo 1
│   └── Qcao02.gif         # Ảnh quảng cáo 2
├── js/
│   └── script.js          # Ẩn/hiện 4 section theo menu và thông báo toast
├── index.html             # Khung cổng thông tin bài tập
├── README.md              # Tài liệu mô tả bài tập
└── .gitignore             # Danh sách tệp/thư mục loại trừ khi đẩy lên Git
```
