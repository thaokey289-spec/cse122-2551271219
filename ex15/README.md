# Bài tập 15 (ex15) — Máy tính bỏ túi đơn giản

Bài tập thực hành thuộc học phần **Lập trình Web cơ bản (CSE122)**, xây dựng máy tính bỏ túi trên trình duyệt: nhập biểu thức bằng bàn phím ảo hoặc bàn phím vật lý, tính kết quả, hỗ trợ phép tính phần trăm và hiển thị thông báo lỗi cụ thể khi biểu thức không hợp lệ.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Thị Phương Thảo
- **Mã sinh viên:** `2551271219`
- **Repository:** [`thaokey289-spec/cse122-2551271219`](https://github.com/thaokey289-spec/cse122-2551271219)
- **Video demo (OBS):** [Xem trích đoạn demo 30 giây](screenshots/demo.mp4) (bản quay đầy đủ không đưa lên Git vì dung lượng lớn)

## Ảnh chụp giao diện

![Giao diện máy tính bỏ túi](screenshots/giao-dien.png)

## Mô tả chi tiết bài tập

**Cấu trúc HTML (`index.html`)**

- Khối chính `<main class="may-tinh">` gồm màn hình `<section class="man-hinh" aria-live="polite" aria-label="Màn hình máy tính">` và bàn phím `<div class="ban-phim" role="group" aria-label="Bàn phím máy tính">`.
- Màn hình có 2 dòng: `#phep-tinh` (biểu thức đang nhập) và `#ket-qua` (kết quả). Trạng thái khởi tạo khớp với logic: biểu thức rỗng, kết quả `0`.
- Bàn phím gồm 20 nút `<button>` chia theo class: `.nut-so` (chữ số và dấu chấm), `.nut-phep` (toán tử `+`, `−`, `×`, `÷`, `%` và dấu ngoặc), `.nut-xoa` (xoá), `.nut-bang` (bằng).
- Mỗi nút mang `data-value` (giá trị nhập vào) hoặc `data-action` (`clear`, `equals`); các nút phép tính, dấu chấm, xoá và bằng có thêm `aria-label` để trình đọc màn hình đọc đúng tên.

**Xử lý tương tác (`js/script.js`)**

- Biến `bieuThuc` lưu chuỗi biểu thức đang nhập, `vuaTinhXong` theo dõi trạng thái ngay sau khi bấm `=` để trạng thái màn hình luôn rõ ràng.
- `hienThiBieuThuc()` đổi ký tự thô sang ký hiệu hiển thị: `*` → `×`, `/` → `÷`, `+` → `+`, `-` → `−`.
- `tinhAnToan()` không dùng `new Function` hay `eval`: biểu thức được kiểm tra bằng regex whitelist `/^[0-9+\-*/().%]+$/` (cho phép `%`) rồi tính bằng bộ phân tích đệ quy tự viết (số thực, `+`, `-`, `*`, `/`, ngoặc, dấu âm, phần trăm hậu tố `50%` = `0,5`).
- Các lỗi được thông báo cụ thể: `"Không thể chia cho 0"`, `"Biểu thức chưa hoàn chỉnh"`, `"Thiếu dấu đóng ngoặc"`, `"Biểu thức không hợp lệ"`; kết quả không nguyên được làm tròn tối đa 6 chữ số thập phân.
- Chặn nhập liên tiếp toán tử, chặn đóng ngoặc khi chưa mở, chặn toán tử khi biểu thức đang rỗng (trừ dấu âm đầu biểu thức).
- Sau khi bấm `=`: dòng biểu thức hiển thị `biểu thức =`, dòng kết quả hiển thị giá trị; nhập số tiếp theo sẽ bắt đầu biểu thức mới, nhập toán tử tiếp theo sẽ tính tiếp từ kết quả cũ.
- Hỗ trợ bàn phím vật lý qua `document.addEventListener("keydown", ...)`: chữ số, `+ - * / % ( ) .` để nhập; `Enter` hoặc `=` để tính; `Escape` hoặc `C` để xoá.

**Giao diện (`css/style.css`)**

- Bố cục màn hình và bàn phím dạng lưới 4 cột, nút bấm được phân biệt màu theo từng nhóm chức năng, có `:focus-visible` cho điều hướng bằng bàn phím.
- `.ket-qua.loi` hiển thị thông báo lỗi gọn hơn với màu riêng (`--text-error`).
- `@media (max-width: 360px)` giảm padding, kích thước chữ nút và khoảng cách để giao diện vừa khít màn hình 320px, không tràn ngang.

## Công nghệ sử dụng

- HTML5 (thẻ semantic `main`, `section`, thuộc tính ARIA)
- CSS3 (Grid, biến CSS, `:focus-visible`, `@media` responsive)
- JavaScript (ES6+, sự kiện DOM, bàn phím, regex, bộ phân tích biểu thức không dùng `eval`)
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
4. Bấm các nút hoặc gõ trực tiếp bằng bàn phím để nhập biểu thức, bấm `=` / `Enter` để xem kết quả, bấm `C` / `Escape` để xoá.

## Cấu trúc thư mục

```text
ex15/
├── css/
│   └── style.css            # Định dạng màn hình, bàn phím và responsive
├── js/
│   └── script.js            # Nhập liệu, kiểm tra biểu thức, tính toán an toàn
├── screenshots/
│   ├── giao-dien.png        # Ảnh chụp giao diện máy tính
│   └── demo.mp4             # Trích đoạn video demo OBS (30 giây)
├── index.html               # Khung giao diện máy tính bỏ túi
├── README.md                # Tài liệu mô tả bài tập
└── .gitignore               # Danh sách tệp/thư mục loại trừ khi đẩy lên Git
```
