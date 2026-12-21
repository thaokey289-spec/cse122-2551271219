# Bài tập 16 (ex16) — Danh sách việc cần làm

Bài tập thực hành thuộc học phần **Lập trình Web cơ bản (CSE122)**, xây dựng ứng dụng quản lý danh sách việc cần làm: thêm việc mới, đánh dấu hoàn thành, xoá việc và đếm số việc còn lại, tất cả xử lý bằng JavaScript thuần.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Thị Phương Thảo
- **Mã sinh viên:** `2551271219`
- **Repository:** [`thaokey289-spec/cse122-2551271219`](https://github.com/thaokey289-spec/cse122-2551271219)
- **Video demo (OBS):** `cse122_2551271219_HoangThiPhuongThao`

## Mô tả chi tiết bài tập

**Cấu trúc HTML (`index.html`)**

- Thẻ `article.ung-dung` bao bọc toàn bộ ứng dụng.
- Phần `header` gồm tiêu đề `<h1>` "Danh sách việc cần làm" và đoạn hướng dẫn ngắn.
- Form `.thanh-nhap` (`#form-nhap`) gồm ô nhập `#o-nhap` và nút `.nut-them`.
- Danh sách `ul.danh-sach` (`#danh-sach`) để trống, các mục được JavaScript dựng ra.
- Khối `.chan-trang` (`#chan-trang`) hiển thị số việc chưa hoàn thành.

**Xử lý tương tác (`js/script.js`)**

- Mảng `danhSachViec` lưu các việc, mỗi phần tử có `id`, `ten` và `done`.
- `renderDanhSach()` dựng DOM bằng `createElement`: mỗi việc là một `<li>` chứa `.muc-trai` (ô kiểm `.o-kiem` hiển thị dấu ✓ khi hoàn thành và `.ten-viec`) cùng nút `.nut-xoa`.
- Bấm vào một mục sẽ đảo trạng thái `done` và vẽ lại danh sách.
- Bấm nút **Xoá** dùng `stopPropagation()` để không kích hoạt sự kiện của mục cha, sau đó lọc bỏ việc theo `id`.
- `capNhatBoDem()` lọc các việc chưa hoàn thành và cập nhật nội dung `#chan-trang`.
- Sự kiện `submit` của form chặn tải lại trang, loại bỏ khoảng trắng thừa, bỏ qua chuỗi rỗng, thêm việc mới với `id` lấy từ `Date.now()`, xoá ô nhập và đặt lại con trỏ.

**Giao diện (`css/style.css`)**

- Định dạng khung ứng dụng, thanh nhập, từng mục công việc (kèm trạng thái hoàn thành `.done`) và dòng đếm ở cuối trang.

## Công nghệ sử dụng

- HTML5
- CSS3
- JavaScript (ES6+, thao tác DOM, sự kiện, `filter`, arrow function)
- Git & GitHub
- OBS Studio

## Hướng dẫn chạy bài tập

1. Clone repository về máy:

   ```bash
   git clone https://github.com/thaokey289-spec/cse122-2551271219.git
   ```

2. Di chuyển vào thư mục bài tập:

   ```bash
   cd cse122-2551271219/ex16
   ```

3. Mở `index.html` bằng trình duyệt hoặc dùng tiện ích **Live Server** trong VS Code.
4. Nhập nội dung rồi bấm **Thêm**; bấm vào một mục để đánh dấu hoàn thành, bấm **Xoá** để xoá mục đó.

## Cấu trúc thư mục

```text
ex16/
├── css/
│   └── style.css   # Định dạng khung ứng dụng, thanh nhập và danh sách việc
├── js/
│   └── script.js   # Thêm, đánh dấu hoàn thành, xoá việc và đếm số việc còn lại
├── index.html      # Khung giao diện ứng dụng
├── README.md       # Tài liệu mô tả bài tập
└── .gitignore      # Danh sách tệp/thư mục loại trừ khi đẩy lên Git
```
