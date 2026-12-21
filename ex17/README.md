# Bài tập 17 (ex17) — Form đăng ký tài khoản

Bài tập thực hành thuộc học phần **Lập trình Web cơ bản (CSE122)**, xây dựng form đăng ký tài khoản có kiểm tra dữ liệu bằng JavaScript: báo lỗi ngay khi đang nhập và kiểm tra lại toàn bộ khi gửi form.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Thị Phương Thảo
- **Mã sinh viên:** `2551271219`
- **Repository:** [`thaokey289-spec/cse122-2551271219`](https://github.com/thaokey289-spec/cse122-2551271219)
- **Video demo (OBS):** `cse122_2551271219_HoangThiPhuongThao`

## Mô tả chi tiết bài tập

**Cấu trúc HTML (`index.html`)**

- Form `.the-dk` (`#form-dang-ky`) có thuộc tính `novalidate` để tự xử lý kiểm tra bằng JavaScript.
- Tiêu đề `<h1>` "Đăng ký tài khoản" và đoạn `.mo-ta`.
- 4 khối `.nhom-truong`, mỗi khối gồm `label`, `input` và thẻ thông báo `.tb`: `#fullname` / `#tb-fullname`, `#email` / `#tb-email`, `#password` / `#tb-password`, `#confirm-password` / `#tb-confirm`.
- Nút `.btn-submit` và dòng thông báo tổng `#thong-bao-chung`.

**Xử lý kiểm tra (`js/script.js`)**

- `datTrangThai(input, tbEl, hopLe, thongDiep)` xoá class cũ rồi gán class `ok` / `loi` cho ô nhập và `tb-ok` / `tb-loi` cho thông báo, kèm tiền tố `✓` hoặc `✗`.
- `kiemTraHoTen()` yêu cầu tối thiểu 2 ký tự sau khi cắt khoảng trắng.
- `kiemTraEmail()` kiểm tra rỗng và khớp mẫu `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`.
- `kiemTraMatKhau()` yêu cầu ít nhất 6 ký tự.
- `kiemTraXacNhanMatKhau()` kiểm tra không rỗng và trùng với mật khẩu đã nhập.
- Các sự kiện `input` kiểm tra ngay khi gõ; khi đổi mật khẩu, ô xác nhận được kiểm tra lại nếu đã có dữ liệu.
- Sự kiện `submit` chặn tải lại trang, chạy cả 4 hàm kiểm tra và hiển thị thông báo tổng hợp hợp lệ hoặc báo lỗi.

**Giao diện (`css/style.css`)**

- Định dạng thẻ form, các ô nhập và trạng thái màu cho lỗi / hợp lệ của từng trường cũng như dòng thông báo chung.

## Công nghệ sử dụng

- HTML5 (form, `novalidate`)
- CSS3
- JavaScript (ES6+, sự kiện `input` / `submit`, regex)
- Git & GitHub
- OBS Studio

## Hướng dẫn chạy bài tập

1. Clone repository về máy:

   ```bash
   git clone https://github.com/thaokey289-spec/cse122-2551271219.git
   ```

2. Di chuyển vào thư mục bài tập:

   ```bash
   cd cse122-2551271219/ex17
   ```

3. Mở `index.html` bằng trình duyệt hoặc dùng tiện ích **Live Server** trong VS Code.
4. Thử nhập sai (bỏ trống họ tên, email sai định dạng, mật khẩu ngắn, xác nhận không khớp) để xem thông báo lỗi, sau đó nhập đúng và bấm **Đăng ký**.

## Cấu trúc thư mục

```text
ex17/
├── css/
│   └── style.css   # Định dạng form và trạng thái lỗi / hợp lệ
├── js/
│   └── script.js   # Kiểm tra dữ liệu từng trường và khi gửi form
├── index.html      # Cấu trúc form đăng ký tài khoản
├── README.md       # Tài liệu mô tả bài tập
└── .gitignore      # Danh sách tệp/thư mục loại trừ khi đẩy lên Git
```
