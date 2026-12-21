# Bài tập 14 (ex14) — 6 kỳ quan thiên nhiên Việt Nam

Bài tập thực hành thuộc học phần **Lập trình Web cơ bản (CSE122)**, xây dựng trang giới thiệu 6 kỳ quan thiên nhiên Việt Nam, trong đó danh sách thẻ nội dung được sinh động bằng JavaScript từ một mảng dữ liệu.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Thị Phương Thảo
- **Mã sinh viên:** `2551271219`
- **Repository:** [`thaokey289-spec/cse122-2551271219`](https://github.com/thaokey289-spec/cse122-2551271219)
- **Video demo (OBS):** `cse122_2551271219_HoangThiPhuongThao`

## Mô tả chi tiết bài tập

**Cấu trúc HTML (`index.html`)**

- Khối `.khung-trang` bao bọc toàn bộ nội dung.
- Phần `header` chứa tiêu đề `<h1>` "6 kỳ quan thiên nhiên Việt Nam".
- Đoạn `.dan-nhap` giới thiệu tổng quan.
- Thẻ `main` chứa `.luoi-ky-quan` (`#luoi-ky-quan`) để trống — toàn bộ thẻ con được JavaScript sinh ra khi tải trang.

**Xử lý dữ liệu (`js/script.js`)**

- Mảng `danhSachKyQuan` gồm 6 phần tử, mỗi phần tử có `ten`, `moTa` và đường dẫn `anh`.
- Nội dung được duyệt bằng `.map()` rồi nối lại bằng `.join("")` và gán vào `innerHTML` của `#luoi-ky-quan`.
- Mỗi phần tử sinh ra một `<article class="the">` gồm ảnh, khối `.the-noi-dung` chứa `<h2>` (tên) và `<p>` (mô tả).

**Giao diện (`css/style.css`)**

- `.luoi-ky-quan` dùng CSS Grid với `grid-template-columns: repeat(3, 1fr)` để xếp 6 thẻ thành 3 cột.
- Khi màn hình nhỏ, lưới chuyển về 1 cột (`grid-template-columns: 1fr`).
- `.the` định dạng khung thẻ, ảnh bên trong được căn chỉnh kích thước và bo góc.

## Công nghệ sử dụng

- HTML5
- CSS3 (CSS Grid, responsive)
- JavaScript (ES6+, mảng, `map`, template string)
- Git & GitHub
- OBS Studio

## Hướng dẫn chạy bài tập

1. Clone repository về máy:

   ```bash
   git clone https://github.com/thaokey289-spec/cse122-2551271219.git
   ```

2. Di chuyển vào thư mục bài tập:

   ```bash
   cd cse122-2551271219/ex14
   ```

3. Mở `index.html` bằng trình duyệt hoặc dùng tiện ích **Live Server** trong VS Code.
4. Giữ nguyên thư mục `images/` để ảnh hiển thị đúng.

## Cấu trúc thư mục

```text
ex14/
├── css/
│   └── style.css                 # Định dạng lưới 3 cột và thẻ kỳ quan
├── images/                       # Ảnh 6 kỳ quan thiên nhiên Việt Nam
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
├── js/
│   └── script.js                 # Mảng dữ liệu và hàm sinh thẻ HTML động
├── index.html                    # Khung trang và vùng chứa lưới kỳ quan
├── README.md                     # Tài liệu mô tả bài tập
└── .gitignore                    # Danh sách tệp/thư mục loại trừ khi đẩy lên Git
```
