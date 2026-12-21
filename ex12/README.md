# Bài tập 12 (ex12) — Ứng dụng in lịch tờ theo Ngày – Tháng – Năm

Bài tập thực hành thuộc học phần **Lập trình Web cơ bản (CSE122)**, xây dựng ứng dụng in lịch tờ: người dùng nhập ngày, tháng, năm và trang hiển thị tờ lịch tương ứng kèm lời chào theo khung giờ trong ngày.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Thị Phương Thảo
- **Mã sinh viên:** `2551271219`
- **Repository:** [`thaokey289-spec/cse122-2551271219`](https://github.com/thaokey289-spec/cse122-2551271219)
- **Video demo (OBS):** `cse122_2551271219_HoangThiPhuongThao`

## Mô tả chi tiết bài tập

**Cấu trúc HTML (`index.html`)**

- Khối `.khung-bai` bao bọc toàn bộ giao diện.
- Tờ lịch `.to-lich` (`#ket-qua`) gồm 4 thành phần hiển thị: `#hien-nam`, `#hien-thang`, `#hien-ngay`, `#hien-thu`.
- Đoạn `#loi-chao` hiển thị lời chào theo thời điểm trong ngày.
- Form `#form-lich` gồm 3 ô nhập kiểu `number`: `#nhap-ngay` (1–31), `#nhap-thang` (1–12), `#nhap-nam`, cùng nút submit `.btn-in-lich` ("In lịch").

**Giao diện (`css/style.css`)**

- Liên kết qua `<link rel="stylesheet" href="css/style.css">`.
- Bố cục dùng Flexbox cho `.khung-bai`, `#form-lich` và `.nhom-input`; tờ lịch được căn giữa và phân tầng theo thứ tự năm → tháng → ngày → thứ.

**Xử lý tương tác (`js/script.js`)**

- `capNhatLoiChao()` đọc giờ hiện tại bằng `new Date().getHours()` và gán "Chào buổi sáng!" (trước 12h), "Chào buổi chiều!" (trước 18h) hoặc "Chào buổi tối!".
- `inLich(ngay, thang, nam)` tạo đối tượng `Date`, đối chiếu lại `getFullYear()`, `getMonth()`, `getDate()` để chặn ngày không tồn tại (ví dụ 31/02) và hiện `alert` khi dữ liệu sai.
- Thứ trong tuần lấy bằng `Intl.DateTimeFormat("vi-VN", { weekday: "long" })`.
- Sự kiện `submit` của form chặn tải lại trang (`preventDefault`), đọc 3 ô nhập bằng `parseInt` rồi gọi `inLich`.
- Khi tải trang, chương trình tự gọi `capNhatLoiChao()` và `inLich(24, 12, 2026)`.

## Công nghệ sử dụng

- HTML5
- CSS3 (Flexbox)
- JavaScript (ES6+, `Date`, `Intl.DateTimeFormat`)
- Git & GitHub
- OBS Studio

## Hướng dẫn chạy bài tập

1. Clone repository về máy:

   ```bash
   git clone https://github.com/thaokey289-spec/cse122-2551271219.git
   ```

2. Di chuyển vào thư mục bài tập:

   ```bash
   cd cse122-2551271219/ex12
   ```

3. Mở trực tiếp `index.html` bằng trình duyệt (Chrome, Safari, Edge, …) hoặc dùng tiện ích **Live Server** trong VS Code.
4. Nhập ngày, tháng, năm rồi bấm **In lịch** để xem tờ lịch tương ứng.

## Cấu trúc thư mục

```text
ex12/
├── css/
│   └── style.css   # Định dạng tờ lịch, form nhập và lời chào
├── js/
│   └── script.js   # Lời chào theo giờ, kiểm tra ngày hợp lệ và in lịch
├── index.html      # Khung giao diện tờ lịch và form nhập
├── README.md       # Tài liệu mô tả bài tập
└── .gitignore      # Danh sách tệp/thư mục loại trừ khi đẩy lên Git
```
