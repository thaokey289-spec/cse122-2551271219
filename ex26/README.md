# Bài tập 26 (ex26) — Form đăng ký câu lạc bộ với Bootstrap

Bài tập thực hành thuộc học phần **Lập trình Web cơ bản (CSE122)**, xây dựng biểu mẫu đăng ký "Câu lạc bộ Lập trình Web" bằng **Bootstrap 6** kết hợp JavaScript kiểm tra hợp lệ và hiển thị kết quả đăng ký.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Thị Phương Thảo
- **Mã sinh viên:** `2551271219`
- **Repository:** [`thaokey289-spec/cse122-2551271219`](https://github.com/thaokey289-spec/cse122-2551271219)

## Mô tả chi tiết bài tập

**Cấu trúc HTML (`index.html`)**

- Nạp Bootstrap 6.0.0-alpha.2 từ CDN jsDelivr, `css/style.css` riêng và `js/script.js`.
- `div.card.club-card.shadow-sm` đặt giữa trang (`mx-auto`), header `bg-success` ghi "Đăng ký Câu lạc bộ Lập trình Web".
- `form#frmClb.row.g-5` (có `data-bs-validate`) gồm:
  - **Họ và tên** (`#hoTen`, `type="text"`, `required`)
  - **Mã sinh viên** (`#maSv`, `type="text"`, `required`)
  - **Email** (`#email`, `type="email"`, `required`)
  - **Lớp** (`#lop`, `select` với 4 lựa chọn: 64KTPM1, 64KTPM2, 64CNTT1, 64HTTT1)
  - **Kỹ năng yêu thích**: 3 nút radio cùng `name="kn"` — HTML5/CSS3 (chọn sẵn), JavaScript, Bootstrap 6
  - **Mục tiêu tham gia** (`#mucTieu`, `textarea` 3 dòng)
  - **Cam kết** (`#camKet`, `type="checkbox"`, `required`, chọn sẵn)
  - Hai nút: `type="reset"` "Nhập lại" (`.btn-solid.theme-secondary`) và `type="submit"` "Đăng ký ngay" (`.btn-solid.theme-success`).
- `div#ketQua.alert.theme-success.d-none` (`role="alert"`) là vùng hiển thị kết quả sau khi đăng ký.

**Xử lý JavaScript (`js/script.js`)**

- Lấy hai phần tử `#frmClb` và `#ketQua`.
- Lắng nghe sự kiện `submit` của form:
  - `e.preventDefault()` chặn tải lại trang.
  - Nếu `frmClb.checkValidity()` trả về `false` thì dừng, để trình duyệt hiển thị thông báo lỗi của các trường `required`.
  - Đọc `hoTen`, `maSv`, `lop` và giá trị radio đang chọn (`input[name="kn"]:checked`), ghép chuỗi "Đăng ký thành công: ..." rồi gán vào `#ketQua.textContent`, sau đó bỏ class `d-none` để hiện thông báo.
- Lắng nghe sự kiện `reset` để thêm lại class `d-none`, ẩn thông báo khi người dùng nhập lại.

**Giao diện (`css/style.css`)**

- `.club-card` đặt `max-width: 720px` để thẻ form không quá rộng trên màn hình lớn.

## Công nghệ sử dụng

- HTML5 (form, các loại input, `required`, `checkValidity`)
- Bootstrap 6 (alpha) — Card, Grid, Form, Alert
- CSS3
- JavaScript thuần (DOM, sự kiện `submit`/`reset`, `textContent`, `classList`)
- Git & GitHub

## Hướng dẫn chạy bài tập

1. Clone repository về máy:

   ```bash
   git clone https://github.com/thaokey289-spec/cse122-2551271219.git
   ```

2. Di chuyển vào thư mục bài tập:

   ```bash
   cd cse122-2551271219/ex26
   ```

3. Mở `index.html` bằng trình duyệt hoặc dùng tiện ích **Live Server** trong VS Code (cần có Internet để tải Bootstrap từ CDN).
4. Thử bấm "Đăng ký ngay" khi bỏ trống các trường bắt buộc để xem thông báo lỗi, sau đó nhập đầy đủ để thấy dòng xác nhận màu xanh.

## Cấu trúc thư mục

```text
ex26/
├── css/
│   └── style.css    # Giới hạn chiều rộng thẻ form
├── js/
│   └── script.js    # Bắt sự kiện submit/reset, kiểm tra và hiện kết quả
├── index.html       # Thẻ form đăng ký câu lạc bộ
├── README.md        # Tài liệu mô tả bài tập
└── .gitignore       # Danh sách tệp/thư mục loại trừ khi đẩy lên Git
```
