# Bài tập 24 (ex24) — Bảng giá khoá học

Bài tập thực hành thuộc học phần **Lập trình Web cơ bản (CSE122)**, xây dựng bảng giá 3 gói khoá học bằng CSS Grid, có hiệu ứng nổi khi rê chuột và làm nổi bật gói phổ biến nhất.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Thị Phương Thảo
- **Mã sinh viên:** `2551271219`
- **Repository:** [`thaokey289-spec/cse122-2551271219`](https://github.com/thaokey289-spec/cse122-2551271219)
- **Video demo (OBS):** `cse122_2551271219_HoangThiPhuongThao`

## Mô tả chi tiết bài tập

**Cấu trúc HTML (`index.html`)**

- Khối `section.pricing-section` bao bọc toàn bộ nội dung.
- `header.pricing-header` gồm tiêu đề `<h1>` "Bảng giá khoá học" và đoạn mô tả.
- `.pricing-grid` chứa 3 khối `.plan`, mỗi khối gồm nhãn `.plan-badge`, tên gói `<h2 class="plan-name">`, giá `.plan-price`, danh sách quyền lợi `ul.plan-features` và nút `a.plan-btn`:
  - **Starter** — nhãn "CƠ BẢN", giá 0 đ, 3 quyền lợi, nút "Bắt đầu".
  - **Pro** — nhãn "PHỔ BIẾN NHẤT", giá 499 k/tháng, 4 quyền lợi, nút "Đăng ký ngay"; có thêm class `hot`.
  - **Team** — nhãn "NÂNG CAO", giá 1.2 tr/tháng, 3 quyền lợi, nút "Liên hệ".

**Giao diện (`css/style.css`)**

- `.pricing-grid` dùng CSS Grid với `grid-template-columns: repeat(3, 1fr)` và `align-items: stretch` để 3 thẻ cao bằng nhau.
- `.plan` dùng Flexbox cột, căn giữa nội dung, có `transition` cho `transform` và `box-shadow`.
- Khi rê chuột, `.plan:hover` nâng thẻ lên 4px bằng `transform: translateY(-4px)` và tăng bóng đổ.
- `.plan.hot` có viền dày màu chính, nâng sẵn 10px và bóng đổ màu; khi rê chuột nâng lên 14px. Nút bấm và nhãn của gói này dùng màu nổi bật.
- Ở màn hình ≤ 768px, lưới chuyển về 1 cột và gói `hot` không còn hiệu ứng nâng (`transform: none`).

Bài tập không dùng JavaScript.

## Công nghệ sử dụng

- HTML5
- CSS3 (CSS Grid, Flexbox, biến CSS, `:hover`, `transform`, `transition`, responsive)
- Git & GitHub
- OBS Studio

## Hướng dẫn chạy bài tập

1. Clone repository về máy:

   ```bash
   git clone https://github.com/thaokey289-spec/cse122-2551271219.git
   ```

2. Di chuyển vào thư mục bài tập:

   ```bash
   cd cse122-2551271219/ex24
   ```

3. Mở `index.html` bằng trình duyệt hoặc dùng tiện ích **Live Server** trong VS Code.
4. Rê chuột lên từng gói để xem hiệu ứng nâng thẻ; thu nhỏ cửa sổ để xem bố cục một cột.

## Cấu trúc thư mục

```text
ex24/
├── css/
│   └── style.css   # Lưới 3 gói, hiệu ứng hover, gói nổi bật và responsive
├── index.html      # Cấu trúc bảng giá 3 gói khoá học
├── README.md       # Tài liệu mô tả bài tập
└── .gitignore      # Danh sách tệp/thư mục loại trừ khi đẩy lên Git
```
