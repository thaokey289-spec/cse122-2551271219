# Bài tập 22 (ex22) — Chế độ Tối / Sáng

Bài tập thực hành thuộc học phần **Lập trình Web cơ bản (CSE122)**, xây dựng trang chuyển đổi giao diện tối/sáng bằng biến CSS: toàn bộ màu sắc khai báo trong `:root` và được ghi đè khi thêm class `.toi` lên thẻ `<body>`.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Thị Phương Thảo
- **Mã sinh viên:** `2551271219`
- **Repository:** [`thaokey289-spec/cse122-2551271219`](https://github.com/thaokey289-spec/cse122-2551271219)
- **Video demo (OBS):** `cse122_2551271219_HoangThiPhuongThao`

## Mô tả chi tiết bài tập

**Cấu trúc HTML (`index.html`)**

- Thẻ `<body>` mang sẵn class `toi` (mặc định ở chế độ tối).
- Khối `.khung` gồm 3 phần:
  - `header.thanh-dau`: tiêu đề `<h1>` "Chế độ Tối / Sáng" và nút gạt `button.cong-gat` (`#cong-gat`) chứa `.nut-tron`, có `aria-label` và `aria-pressed`.
  - `main.danh-sach`: 3 thẻ `section.the` giới thiệu biến CSS, cách chuyển đổi bằng JavaScript và hiệu ứng chuyển màu.
  - `p.trang-thai` (`#trang-thai`) hiển thị chế độ đang bật.

**Giao diện (`css/style.css`)**

- `:root` khai báo bảng màu sáng: `--nen`, `--chu`, `--the`, `--vien`, `--nhan`.
- `body.toi` ghi đè các biến trên bằng bảng màu tối.
- `body` dùng `background-color: var(--nen)` và `color: var(--chu)` kèm `transition: background-color 0.3s ease, color 0.3s ease` để màu chuyển dần.
- Các thành phần con (viền, thẻ, nút gạt) cũng dùng biến CSS và có `transition` riêng; `.nut-tron` trượt bằng `transform`.

**Xử lý tương tác (`js/script.js`)**

- `capNhatTrangThai()` kiểm tra `document.body.classList.contains("toi")`, cập nhật `aria-pressed` cho nút gạt và nội dung `#trang-thai`.
- Sự kiện `click` trên nút gạt dùng `classList.toggle("toi")` rồi gọi lại `capNhatTrangThai()`.
- Hàm được gọi một lần khi tải trang để đồng bộ trạng thái ban đầu.

## Công nghệ sử dụng

- HTML5 (thuộc tính `aria-*`)
- CSS3 (biến CSS, `transition`, `transform`)
- JavaScript (`classList.toggle`, sự kiện DOM)
- Git & GitHub
- OBS Studio

## Hướng dẫn chạy bài tập

1. Clone repository về máy:

   ```bash
   git clone https://github.com/thaokey289-spec/cse122-2551271219.git
   ```

2. Di chuyển vào thư mục bài tập:

   ```bash
   cd cse122-2551271219/ex22
   ```

3. Mở `index.html` bằng trình duyệt hoặc dùng tiện ích **Live Server** trong VS Code.
4. Bấm nút gạt ở góc trên để chuyển giữa chế độ tối và sáng.

## Cấu trúc thư mục

```text
ex22/
├── css/
│   └── style.css   # Bảng màu bằng biến CSS cho hai chế độ và hiệu ứng chuyển màu
├── js/
│   └── script.js   # Bật/tắt class .toi và cập nhật trạng thái hiển thị
├── index.html      # Khung giao diện, nút gạt và các thẻ nội dung
├── README.md       # Tài liệu mô tả bài tập
└── .gitignore      # Danh sách tệp/thư mục loại trừ khi đẩy lên Git
```
