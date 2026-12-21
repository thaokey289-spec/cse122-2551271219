# Bài tập 15 (ex15) — Máy tính bỏ túi đơn giản

Bài tập thực hành thuộc học phần **Lập trình Web cơ bản (CSE122)**, xây dựng máy tính bỏ túi trên trình duyệt: nhập biểu thức bằng bàn phím ảo, tính kết quả và hiển thị lỗi khi biểu thức không hợp lệ.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Thị Phương Thảo
- **Mã sinh viên:** `2551271219`
- **Repository:** [`thaokey289-spec/cse122-2551271219`](https://github.com/thaokey289-spec/cse122-2551271219)
- **Video demo (OBS):** `cse122_2551271219_HoangThiPhuongThao`

## Mô tả chi tiết bài tập

**Cấu trúc HTML (`index.html`)**

- Khối `.may-tinh` gồm màn hình `.man-hinh` và bàn phím `.ban-phim`.
- Màn hình có 2 dòng: `#phep-tinh` (biểu thức đang nhập) và `#ket-qua` (kết quả).
- Bàn phím gồm 19 nút `<button>` chia theo class: `.nut-so` (chữ số và dấu chấm), `.nut-phep` (toán tử và dấu ngoặc), `.nut-xoa` (xoá), `.nut-bang` (bằng), `.nut-0` (số 0 mở rộng).
- Mỗi nút mang `data-value` (giá trị nhập vào) hoặc `data-action` (`clear`, `equals`).

**Xử lý tương tác (`js/script.js`)**

- Biến `bieuThuc` lưu chuỗi biểu thức đang nhập.
- `hienThiBieuThuc()` đổi ký tự thô sang ký hiệu hiển thị: `*` → `×`, `/` → `÷`, `+` → `+`, `-` → `−`.
- `tinhAnToan()` chỉ cho phép biểu thức khớp mẫu `/^[0-9+\-*/().\s]+$/`, sau đó tính bằng `new Function`; nếu kết quả không phải số hoặc không hữu hạn thì ném lỗi. Kết quả không nguyên được làm tròn 6 chữ số thập phân.
- Sự kiện `click` trên từng nút: `clear` xoá biểu thức và đặt kết quả về `0`; `equals` tính toán trong khối `try/catch`, hiển thị "Lỗi" khi thất bại; các nút còn lại nối `data-value` vào `bieuThuc`.

**Giao diện (`css/style.css`)**

- Bố cục màn hình và bàn phím dạng lưới, nút bấm được phân biệt màu theo từng nhóm chức năng.

## Công nghệ sử dụng

- HTML5
- CSS3 (Grid)
- JavaScript (ES6+, sự kiện DOM, regex, `try/catch`)
- Git & GitHub
- OBS Studio

## Hướng dẫn chạy bài tập

1. Clone repository về máy:

   ```bash
   git clone https://github.com/thaokey289-spec/cse122-2551271219.git
   ```

2. Di chuyển vào thư mục bài tập:

   ```bash
   cd cse122-2551271219/ex15
   ```

3. Mở `index.html` bằng trình duyệt hoặc dùng tiện ích **Live Server** trong VS Code.
4. Bấm các nút số và toán tử để nhập biểu thức, bấm `=` để xem kết quả, bấm `C` để xoá.

## Cấu trúc thư mục

```text
ex15/
├── css/
│   └── style.css   # Định dạng màn hình và bàn phím máy tính
├── js/
│   └── script.js   # Xử lý nhập liệu, kiểm tra biểu thức và tính kết quả
├── index.html      # Khung giao diện máy tính bỏ túi
├── README.md       # Tài liệu mô tả bài tập
└── .gitignore      # Danh sách tệp/thư mục loại trừ khi đẩy lên Git
```
