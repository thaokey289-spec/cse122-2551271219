# Bài tập 30 (ex30) — Bảng điều khiển quản trị với Bootstrap

Bài tập thực hành thuộc học phần **Lập trình Web cơ bản (CSE122)**, xây dựng giao diện dashboard "CSE.TLU Admin" bằng **Bootstrap 6**: sidebar điều hướng cố định bên trái, 4 thẻ thống kê có thanh tiến độ và danh sách tiến độ theo chương.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Thị Phương Thảo
- **Mã sinh viên:** `2551271219`
- **Repository:** [`thaokey289-spec/cse122-2551271219`](https://github.com/thaokey289-spec/cse122-2551271219)

## Mô tả chi tiết bài tập

**Cấu trúc HTML (`index.html`)**

- Nạp Bootstrap 6.0.0-alpha.2 từ CDN jsDelivr (CSS + JS bundle ES module) và `css/style.css`.
- `.container-fluid.px-0` > `.row.g-0.min-vh-100` chia bố cục làm 2 phần:
  - `aside.sidebar.bg-inverse.fg-white.p-5` (sidebar):
    - Tiêu đề "CSE.TLU Admin".
    - `ul.nav.flex-column` gồm 4 liên kết: Tổng quan (đang `active`, `aria-current="page"`), Sinh viên, Bài tập, Báo cáo (các mục sau dùng `fg-opacity-50`).
  - `main.col.p-7` (vùng nội dung):
    - Hàng tiêu đề: `<h3>` "Bảng điều khiển học phần Web" và nút "＋ Thêm bài tập" (`.btn-solid.theme-primary.btn-sm`).
    - `.row.g-5` gồm 4 thẻ thống kê `.md:col-3`, mỗi thẻ `div.card.shadow-sm.border-0.h-100` gồm nhãn, số liệu lớn và thanh tiến độ `.progress` (có `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`):
      - **Sinh viên:** 128 — 80% (`.theme-primary`)
      - **Đã nộp:** 96 — 75% (`.theme-success`)
      - **Chưa nộp:** 32 — 25% (`.theme-warning`)
      - **Điểm TB:** 7.8 — 78% (`.theme-danger`)
    - Thẻ `div.card.shadow-sm.border-0` "Tiến độ theo chương" chứa `ul.list-group.list-group-flush` với 4 mục, mỗi mục có tên chương và badge trạng thái:
      - Chương 1: HTML5 Cơ bản — badge "Hoàn thành 100%" (`.theme-success`)
      - Chương 2: JavaScript DOM — badge "Đang học 85%" (`.theme-primary`)
      - Chương 3: CSS3 Hiện đại — badge "Đang học 70%" (`.theme-info`)
      - Chương 4: Bootstrap 6 — badge "Mới mở 50%" (`.theme-warning`)

**Giao diện (`css/style.css`)**

- `.sidebar` đặt `width: 230px` cố định chiều rộng thanh bên.
- `.progress` ghi đè biến `--bs-progress-height: 6px` để thanh tiến độ mảnh hơn mặc định.

Bài tập không viết JavaScript riêng; chỉ nạp Bootstrap bundle.

## Công nghệ sử dụng

- HTML5 (thuộc tính ARIA cho progressbar)
- Bootstrap 6 (alpha) — Grid, Card, Nav, Progress, List group, Badge, tiện ích
- CSS3 (biến CSS của Bootstrap, kích thước sidebar)
- Git & GitHub

## Hướng dẫn chạy bài tập

1. Clone repository về máy:

   ```bash
   git clone https://github.com/thaokey289-spec/cse122-2551271219.git
   ```

2. Di chuyển vào thư mục bài tập:

   ```bash
   cd cse122-2551271219/ex30
   ```

3. Mở `index.html` bằng trình duyệt hoặc dùng tiện ích **Live Server** trong VS Code (cần có Internet để tải Bootstrap từ CDN).
4. Thu nhỏ / mở rộng cửa sổ để xem lưới 4 thẻ thống kê tự xuống dòng.

## Cấu trúc thư mục

```text
ex30/
├── css/
│   └── style.css   # Kích thước sidebar và chiều cao thanh tiến độ
├── index.html      # Sidebar, 4 thẻ thống kê, tiến độ theo chương
├── README.md       # Tài liệu mô tả bài tập
└── .gitignore      # Danh sách tệp/thư mục loại trừ khi đẩy lên Git
```
