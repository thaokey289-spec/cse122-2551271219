# Bài tập 13 (ex13) — Đồng hồ số điện tử thời gian thực

Bài tập thực hành thuộc học phần **Lập trình Web cơ bản (CSE122)**, xây dựng giao diện đồng hồ số điện tử hiển thị giờ, phút, giây bằng ảnh GIF kết hợp khung lời chào thay đổi theo thời điểm trong ngày.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Thị Phương Thảo
- **Mã sinh viên:** `2551271219`
- **Repository:** [`thaokey289-spec/cse122-2551271219`](https://github.com/thaokey289-spec/cse122-2551271219)
- **Video demo (OBS):** [Xem trích đoạn demo 30 giây](images/demo.mp4) (bản quay đầy đủ không đưa lên Git vì dung lượng lớn)

## Ảnh chụp giao diện

![Giao diện đồng hồ số điện tử](images/giao-dien.png)

## Mô tả chi tiết bài tập

**Cấu trúc HTML (`index.html`)**

- Trang dùng thẻ semantic: `<main class="wrapper">` bao bọc toàn bộ giao diện, gồm `<section class="dong-ho" id="dong-ho" aria-label="Đồng hồ số">` và `<section class="khung-chao" aria-live="polite">`.
- Cụm chữ số giờ, phút, giây tách riêng từng hàng chục và hàng đơn vị qua các thẻ `<img>`: `#gio-chuc`, `#gio-dv`, `#phut-chuc`, `#phut-dv`, `#giay-chuc`, `#giay-dv` (mặc định trỏ tới `images/00.gif`), xen kẽ dấu phân tách `.dau-hai-cham` (`images/haicham.gif`).
- Mỗi ảnh có `width="16"` và `height="21"` đúng kích thước gốc của GIF để tránh nhảy bố cục khi tải, và `alt` mô tả ngữ cảnh (ví dụ "Chữ số hàng chục của giờ", "Dấu hai chấm phân tách giờ, phút và giây").
- Khối lời chào `#loi-chao` nằm trong `.khung-chao`, giá trị ban đầu là "Chào buổi sáng!" và sẵn sàng cập nhật theo khung giờ thực tế; `aria-live="polite"` giúp trình đọc màn hình thông báo khi lời chào đổi.
- Thẻ `<script src="js/script.js" defer></script>` tải script bất đồng bộ, chạy sau khi HTML được phân tích xong.

**Giao diện (`css/style.css`)**

- Liên kết qua `<link rel="stylesheet" href="css/style.css">` để căn chỉnh đồng hồ, kích thước ảnh số và khung lời chào.
- Hộp lời chào dùng nền trắng `--bg-chao: #ffffff` và chữ đỏ `--text-red: #c62828` đúng bảng màu thiết kế.
- Dấu hai chấm nhấp nháy bằng `@keyframes nhap-nhay` kết hợp `steps(2, start) infinite`.
- `@media (max-width: 768px)` thu nhỏ ảnh số, dấu hai chấm, chữ chào và khoảng cách cho màn hình nhỏ.

**Xử lý tương tác (`js/script.js`)**

- `layTenAnhSo` là arrow function ghép tên ảnh `images/0<chữ số>.gif`.
- `capNhat` là arrow function lấy giờ/phút/giây từ `new Date()`, tách hàng chục (`Math.floor(x / 10)`) và hàng đơn vị (`x % 10`) để gán `src` cho 6 ảnh số.
- Cập nhật `aria-label` của `#dong-ho` mô tả giờ hiện tại, ví dụ "Đồng hồ số chỉ 9 giờ 48 phút 30 giây".
- `#loi-chao` đổi theo giờ: `< 12` "Chào buổi sáng!", `< 18` "Chào buổi chiều!", còn lại "Chào buổi tối!".
- Gọi `capNhat()` ngay khi tải trang và lặp lại mỗi giây bằng `setInterval(capNhat, 1000)`.

## Công nghệ sử dụng

- HTML5 (thẻ semantic `main`, `section`, thuộc tính ARIA)
- CSS3 (Flexbox, biến CSS, `@keyframes`, `steps()`, `@media` responsive)
- JavaScript (ES6+, arrow function, `Date`, `setInterval`, thao tác DOM)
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
│   └── style.css            # Định dạng bố cục và responsive
├── images/
│   ├── 00.gif–09.gif        # Ảnh chữ số 0–9
│   ├── haicham.gif          # Dấu hai chấm phân tách giờ – phút – giây
│   ├── giao-dien.png        # Ảnh chụp giao diện đồng hồ
│   └── demo.mp4             # Trích đoạn video demo OBS (30 giây)
├── js/
│   └── script.js            # Cập nhật đồng hồ theo giờ thực và lời chào
├── index.html               # Khung giao diện đồng hồ và lời chào
├── README.md                # Tài liệu mô tả bài tập
└── .gitignore               # Danh sách tệp/thư mục loại trừ khi đẩy lên Git
```
