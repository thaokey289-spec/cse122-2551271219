# Bài tập 29 (ex29) — Bảng kết quả học tập với Table và Pagination

Bài tập thực hành thuộc học phần **Lập trình Web cơ bản (CSE122)**, hiển thị bảng điểm học kỳ 2 – 2026 gồm 5 sinh viên bằng bảng Bootstrap 6 có sọc xen kẽ, badge trạng thái và thanh phân trang; JavaScript xử lý chuyển trang giả lập.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Thị Phương Thảo
- **Mã sinh viên:** `2551271219`
- **Repository:** [`thaokey289-spec/cse122-2551271219`](https://github.com/thaokey289-spec/cse122-2551271219)

## Mô tả chi tiết bài tập

**Cấu trúc HTML (`index.html`)**

- Nạp Bootstrap 6.0.0-alpha.2 từ CDN jsDelivr (CSS + JS bundle ES module) và `css/style.css`.
- `div.card.shadow-sm` > `.card-body.p-7`:
  - Hàng tiêu đề gồm `<h4>` "Bảng kết quả học tập" và badge `.badge.badge-lg.theme-primary` "Học kỳ 2 - 2026".
  - `.table-responsive` bọc `table.table.table-striped.table-hover.align-middle`:
    - `thead` đặt `data-bs-theme="dark"` với 6 cột: #, Mã SV, Họ và tên, Lớp, Điểm TB, Trạng thái.
    - `tbody` gồm 5 dòng sinh viên (2251172001 – 2251172005); cột Trạng thái dùng badge `.theme-success` "Đạt" hoặc `.theme-warning` "Thi lại" (riêng sinh viên điểm 4.2 là "Thi lại").
  - `nav` có `aria-label` bọc `ul.pagination.justify-content-center`: nút "Trước" (disabled, `tabindex="-1"`, `aria-disabled="true"`), các trang 1 (active, `aria-current="page"`), 2, 3 và nút "Sau".

**Xử lý JavaScript (inline trong `index.html`)**

- Chọn toàn bộ `.pagination .page-item`.
- Với các mục có nhãn "1", "2", "3": lắng nghe sự kiện `click` trên `.page-link`, gọi `e.preventDefault()`, xoá class `active` và thuộc tính `aria-current` khỏi mọi mục, rồi gán `active` và `aria-current="page"` cho mục vừa bấm. (Chỉ đổi trạng thái nút phân trang, chưa lọc lại dữ liệu bảng.)

**Giao diện (`css/style.css`)**

- `index.html` có thẻ `<link rel="stylesheet" href="css/style.css">` nhưng trong bài này **chưa có** thư mục `css/` — trang vẫn hiển thị bình thường bằng CSS của Bootstrap, chỉ ghi nhận 404 cho file CSS riêng (nếu cần, có thể bổ sung sau).

## Công nghệ sử dụng

- HTML5 (bảng, `thead`/`tbody`, thuộc tính ARIA)
- Bootstrap 6 (alpha) — Card, Table (striped, hover), Badge, Pagination, tiện ích
- CSS3 (qua Bootstrap)
- JavaScript thuần (DOM, `classList`, `setAttribute`/`removeAttribute`, sự kiện `click`)
- Git & GitHub

## Hướng dẫn chạy bài tập

1. Clone repository về máy:

   ```bash
   git clone https://github.com/thaokey289-spec/cse122-2551271219.git
   ```

2. Di chuyển vào thư mục bài tập:

   ```bash
   cd cse122-2551271219/ex29
   ```

3. Mở `index.html` bằng trình duyệt hoặc dùng tiện ích **Live Server** trong VS Code (cần có Internet để tải Bootstrap từ CDN).
4. Bấm các số 1, 2, 3 ở thanh phân trang để thấy nút đang chọn đổi trạng thái.

## Cấu trúc thư mục

```text
ex29/
├── css/
│   └── style.css   # Độ rộng khung nội dung và chiều cao
├── index.html      # Bảng kết quả học tập, badge trạng thái, phân trang
├── README.md       # Tài liệu mô tả bài tập
└── .gitignore      # Danh sách tệp/thư mục loại trừ khi đẩy lên Git
```
