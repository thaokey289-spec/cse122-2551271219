# Bài tập 23 (ex23) — Thư viện ảnh với hiệu ứng hover

Bài tập thực hành thuộc học phần **Lập trình Web cơ bản (CSE122)**, xây dựng thư viện 6 ảnh trong đó mỗi ô ảnh có hiệu ứng khi rê chuột: ảnh phóng to, bóng đổ đậm hơn và lớp phủ chú thích.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Thị Phương Thảo
- **Mã sinh viên:** `2551271219`
- **Repository:** [`thaokey289-spec/cse122-2551271219`](https://github.com/thaokey289-spec/cse122-2551271219)
- **Video demo (OBS):** `cse122_2551271219_HoangThiPhuongThao`

## Ảnh chụp giao diện

![Demo](screenshots/demo.png)

## Mô tả chi tiết bài tập

**Cấu trúc HTML (`index.html`)**

- Khối `.khung-trang` bao bọc toàn bộ nội dung.
- `header.tieu-de` gồm tiêu đề `<h1>` "Thư viện ảnh — Hiệu ứng Hover" và đoạn hướng dẫn.
- `main.luoi-anh` chứa 6 khối `.o-anh`, mỗi khối gồm thẻ `<img>` và lớp phủ `.lop-phu` ghi chú thích (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha).
- Mỗi `<img>` có `alt`, `width`, `height` đúng kích thước ảnh gốc để tránh nhảy bố cục khi tải; mỗi `.o-anh` có `tabindex="0"` để điều hướng bằng bàn phím.

**Giao diện (`css/style.css`)**

- Các thông số dùng chung được khai báo bằng biến CSS: `--grid-gap`, `--card-radius`, `--card-shadow`, `--card-shadow-hover`, `--img-height`, `--zoom-scale`, `--transition-speed: 0.4s`, `--overlay-start`, `--overlay-end: rgba(0, 0, 0, 0.75)`.
- `.luoi-anh` dùng CSS Grid với `grid-template-columns: repeat(3, 1fr)`.
- `.o-anh` có `position: relative` và `overflow: hidden` để ảnh phóng to không tràn ra ngoài khung; có `transition` cho `box-shadow`.
- Khi rê chuột hoặc focus: `.o-anh:hover, .o-anh:focus-within` đổi sang bóng đổ đậm hơn, `.o-anh:hover img, .o-anh:focus-within img` phóng to bằng `transform: scale(var(--zoom-scale))`; `.o-anh:focus-visible` hiện viền focus rõ ràng.
- `.lop-phu` nằm sát đáy khung ảnh với nền `linear-gradient` và `pointer-events: none` để không chặn thao tác chuột.
- Responsive: 2 cột khi màn hình ≤ 768px và 1 cột khi ≤ 480px.
- Hỗ trợ `@media (prefers-color-scheme: dark)` đổi bộ biến màu sang nền tối `#0f172a`, chữ sáng `#f9fafb`; `@media (prefers-reduced-motion: reduce)` tắt transition và bỏ hiệu ứng phóng to cho người dùng cần giảm chuyển động.

Bài tập không dùng JavaScript.

## Công nghệ sử dụng

- HTML5
- CSS3 (CSS Grid, biến CSS, `:hover`, `:focus-within`, `:focus-visible`, `transform`, `transition`, `object-fit`, responsive, dark mode `prefers-color-scheme`, `prefers-reduced-motion`)
- Git & GitHub
- OBS Studio

## Hướng dẫn chạy bài tập

1. Clone repository về máy:

   ```bash
   git clone https://github.com/thaokey289-spec/cse122-2551271219.git
   ```

2. Di chuyển vào thư mục bài tập:

   ```bash
   cd cse122-2551271219/ex23
   ```

3. Mở `index.html` bằng trình duyệt hoặc dùng tiện ích **Live Server** trong VS Code.
4. Rê chuột lên từng ảnh để xem hiệu ứng phóng to và lớp phủ chú thích.

## Cấu trúc thư mục

```text
ex23/
├── css/
│   └── style.css                 # Lưới ảnh, hiệu ứng hover và responsive
├── images/                       # 6 ảnh kỳ quan thiên nhiên Việt Nam
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
├── screenshots/
│   └── demo.png                  # Ảnh chụp giao diện thư viện ảnh
├── index.html                    # Khung trang và 6 ô ảnh kèm chú thích
├── README.md                     # Tài liệu mô tả bài tập
└── .gitignore                    # Danh sách tệp/thư mục loại trừ khi đẩy lên Git
```
