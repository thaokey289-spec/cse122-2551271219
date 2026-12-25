# Bài tập 13 (ex13) — Đồng hồ số điện tử thời gian thực

Bài tập thực hành thuộc học phần **Lập trình Web cơ bản (CSE122)**, xây dựng giao diện đồng hồ số điện tử hiển thị giờ, phút, giây bằng ảnh GIF kết hợp khung lời chào thay đổi theo thời điểm trong ngày.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Thị Phương Thảo
- **Mã sinh viên:** `2551271219`
- **Repository:** [`thaokey289-spec/cse122-2551271219`](https://github.com/thaokey289-spec/cse122-2551271219)
- **Video demo (OBS):** `cse122_2551271219_HoangThiPhuongThao`

## Mô tả chi tiết bài tập

**Cấu trúc HTML (`index.html`)**

- Khối `.wrapper` bao bọc toàn bộ giao diện, gồm `.dong-ho` và `.khung-chao`.
- Cụm chữ số giờ, phút, giây tách riêng từng hàng chục và hàng đơn vị qua các thẻ `<img>`: `#gio-chuc`, `#gio-dv`, `#phut-chuc`, `#phut-dv`, `#giay-chuc`, `#giay-dv` (mặc định trỏ tới `images/00.gif`), xen kẽ dấu phân tách `.dau-hai-cham` (`images/haicham.gif`).
- Khối lời chào `#loi-chao` nằm trong `.khung-chao`, giá trị ban đầu là "Chào buổi sáng" và sẵn sàng cập nhật theo khung giờ thực tế.

**Giao diện (`css/style.css`)**

- Liên kết qua `<link rel="stylesheet" href="css/style.css">` để căn chỉnh đồng hồ, kích thước ảnh số và khung lời chào.

**Xử lý tương tác (`js/script.js`)**

- Nạp ở cuối `<body>` để cập nhật `src` của các thẻ `<img>` theo thời gian thực và đổi nội dung `#loi-chao` theo khung giờ.
- Hàm `layTenAnhSo(chuSo)` ghép tên ảnh `images/0<chữ số>.gif`; `capNhat()` lấy giờ/phút/giây từ `new Date()`, tách hàng chục (`Math.floor(x / 10)`) và hàng đơn vị (`x % 10`) để gán `src` cho 6 ảnh số.
- `#loi-chao` đổi theo giờ: `< 12` "Chào buổi sáng", `< 18` "Chào buổi chiều", còn lại "Chào buổi tối".
- Gọi `capNhat()` ngay khi tải trang và lặp lại mỗi giây bằng `setInterval(capNhat, 1000)`.

## Công nghệ sử dụng

- HTML5
- CSS3
- JavaScript
- Git & GitHub
- OBS Studio

## Hướng dẫn chạy bài tập

1. Clone repository về máy:

   ```bash
   git clone https://github.com/thaokey289-spec/cse122-2551271219.git
   ```

2. Di chuyển vào thư mục bài tập:

   ```bash
   cd cse122-2551271219/ex13
   ```

3. Mở `index.html` bằng trình duyệt hoặc dùng tiện ích **Live Server** trong VS Code.
4. Giữ nguyên cấu trúc thư mục `images/` để tránh lỗi ảnh vỡ.

## Cấu trúc thư mục

```text
ex13/
├── css/
│   └── style.css     # Định dạng bố cục (.wrapper, .dong-ho, .khung-chao, .dau-hai-cham)
├── images/
│   ├── 00.gif–09.gif # Ảnh chữ số 0–9
│   └── haicham.gif   # Dấu hai chấm phân tách giờ – phút – giây
├── js/
│   └── script.js     # Cập nhật đồng hồ theo giờ thực và lời chào
├── index.html        # Khung giao diện đồng hồ và lời chào
├── README.md         # Tài liệu mô tả bài tập
└── .gitignore        # Danh sách tệp/thư mục loại trừ khi đẩy lên Git
```
