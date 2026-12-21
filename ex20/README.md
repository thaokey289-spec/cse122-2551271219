# Bài tập 20 (ex20) — Phòng thí nghiệm hiệu ứng ảnh CSS3 & SVG Filter

Bài tập thực hành thuộc học phần **Lập trình Web cơ bản (CSE122)**, xây dựng trang thử nghiệm hiệu ứng ảnh: người dùng bấm các nút để áp dụng 13 hiệu ứng CSS filter, transform, mask và bộ lọc SVG lên cùng một ảnh.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Thị Phương Thảo
- **Mã sinh viên:** `2551271219`
- **Repository:** [`thaokey289-spec/cse122-2551271219`](https://github.com/thaokey289-spec/cse122-2551271219)
- **Video demo (OBS):** `cse122_2551271219_HoangThiPhuongThao`

## Mô tả chi tiết bài tập

**Cấu trúc HTML (`index.html`)**

- Phần tử `svg.bo-loc-svg` (ẩn, `aria-hidden`) khai báo bộ lọc `#song` gồm `feTurbulence` và `feDisplacementMap` để tạo hiệu ứng gợn sóng.
- Khối `main.container` gồm tiêu đề `<h1 class="sr-only">` (chỉ dành cho trình đọc màn hình).
- Khung trưng bày `section.khung-anh` chứa ảnh `#anh-hieu-ung` (`images/hoahong.gif`, mặc định mang class `fx-gray`) và dòng chữ `.chu-nghe-thuat` "Special For You".
- Thanh nút `nav.thanh-nut` gồm 13 nút `.btn`, mỗi nút có `data-fx` tương ứng với một class hiệu ứng và thuộc tính `aria-pressed`.

**Xử lý tương tác (`js/script.js`)**

- Lắng nghe sự kiện `click` trên từng nút trong `.thanh-nut .btn`.
- Khi bấm: gỡ class `active`, đặt `aria-pressed="false"` ở tất cả nút và gỡ class hiệu ứng cũ khỏi ảnh; sau đó thêm class `active`, đặt `aria-pressed="true"` cho nút vừa bấm và thêm class hiệu ứng mới vào ảnh.

**Giao diện (`css/style.css`)**

- Ảnh có `transition: filter 0.35s ease, transform 0.35s ease` để hiệu ứng chuyển mượt.
- 13 class hiệu ứng:
  - `fx-gray`, `fx-xray`, `fx-invert`: kết hợp `grayscale()` và `invert()`.
  - `fx-fliph`, `fx-flipv`: lật ảnh bằng `transform`.
  - `fx-glow`, `fx-shadow`, `fx-bold-shadow`, `fx-dropshadow`: đổ bóng bằng `drop-shadow()`.
  - `fx-blur`: làm mờ 3px.
  - `fx-wave`: áp dụng bộ lọc SVG `filter: url(#song)`.
  - `fx-mask`: che ảnh bằng `mask-image` là gradient hình tròn.
  - `fx-alpha`: giảm độ đậm với `opacity: 0.4`.

## Công nghệ sử dụng

- HTML5 (SVG nội tuyến, thuộc tính `aria-*`)
- CSS3 (`filter`, `transform`, `mask-image`, `transition`)
- SVG Filter (`feTurbulence`, `feDisplacementMap`)
- JavaScript (thao tác class và thuộc tính DOM)
- Git & GitHub
- OBS Studio

## Hướng dẫn chạy bài tập

1. Clone repository về máy:

   ```bash
   git clone https://github.com/thaokey289-spec/cse122-2551271219.git
   ```

2. Di chuyển vào thư mục bài tập:

   ```bash
   cd cse122-2551271219/ex20
   ```

3. Mở `index.html` bằng trình duyệt hoặc dùng tiện ích **Live Server** trong VS Code.
4. Bấm lần lượt các nút Gray, Xray, Invert, FlipH, FlipV, Glow Shadow, Shadow, Bold Shadow, DropShadow, Blur, Wave, Mask, Alpha để xem từng hiệu ứng.

## Cấu trúc thư mục

```text
ex20/
├── css/
│   └── style.css       # 13 class hiệu ứng ảnh và định dạng thanh nút
├── images/
│   └── hoahong.gif     # Ảnh dùng để thử nghiệm hiệu ứng
├── js/
│   └── script.js       # Đổi class hiệu ứng khi bấm nút
├── index.html          # Bộ lọc SVG, khung ảnh và thanh nút hiệu ứng
├── README.md           # Tài liệu mô tả bài tập
└── .gitignore          # Danh sách tệp/thư mục loại trừ khi đẩy lên Git
```
