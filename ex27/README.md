# Bài tập 27 (ex27) — Danh lam thắng cảnh: Card, Dialog và Accordion

Bài tập thực hành thuộc học phần **Lập trình Web cơ bản (CSE122)**, hiển thị 3 điểm danh lam thắng cảnh dưới dạng card Bootstrap 6; bấm "Chi tiết" sẽ mở hộp thoại `dialog` với thông tin tương ứng, bên dưới có accordion dùng thẻ `<details>` gốc của HTML.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Thị Phương Thảo
- **Mã sinh viên:** `2551271219`
- **Repository:** [`thaokey289-spec/cse122-2551271219`](https://github.com/thaokey289-spec/cse122-2551271219)

## Mô tả chi tiết bài tập

**Cấu trúc HTML (`index.html`)**

- Nạp Bootstrap 6.0.0-alpha.2 từ CDN jsDelivr và `css/style.css`.
- Tiêu đề `<h2>` "Danh lam thắng cảnh" căn giữa.
- `.row.g-7` gồm 3 cột `.sm:col-6.lg:col-4` (2 cột ở màn hình nhỏ – vừa, 3 cột ở màn hình lớn). Mỗi cột là `div.card.h-100.shadow-sm` gồm:
  - Ảnh `img.card-img-top` (`2-son-doong.jpg`, `5-mekong.jpg`, `6-phong-nha.jpg`), tiêu đề và mô tả ngắn.
  - Nút `button.btn-solid.theme-danger` "Chi tiết" với các thuộc tính `data-bs-toggle="dialog"`, `data-bs-target="#md"`, `data-title` và `data-info` chứa nội dung riêng của từng điểm đến.
- Accordion `#ac.theme-primary` dùng 2 thẻ `<details class="accordion-item" name="ac">` gốc của HTML (thuộc tính `name="ac"` giúp chỉ mở một mục tại một thời điểm):
  - "Kinh nghiệm du lịch" (mở sẵn bằng `open`)
  - "Chi phí dự kiến"
  - Mỗi mục có `summary.accordion-header` kèm icon mũi tên SVG (`aria-hidden="true"`) và `div.accordion-body`.
- Hộp thoại `<dialog class="dialog" id="md">` gồm `#mdTitle`, `#mdBody`, nút đóng `data-bs-dismiss="dialog"` và nút "Đóng" ở chân hộp thoại.

**Xử lý JavaScript (inline trong `index.html`)**

- Script module lắng nghe sự kiện `show.bs.dialog` trên `#md`; khi hộp thoại mở, đọc `event.relatedTarget` (chính là nút "Chi tiết" vừa bấm) để lấy `data-title` và `data-info`, gán lần lượt vào `#mdTitle.textContent` và `#mdBody.textContent`.

**Giao diện (`css/style.css`)**

- `.card-img-top` đặt `height: 175px` và `object-fit: cover` để ảnh trong các card cao đều nhau.

## Công nghệ sử dụng

- HTML5 (`<details>`/`<summary>`, `<dialog>`, thuộc tính `data-*`, SVG)
- Bootstrap 6 (alpha) — Card, Grid, Dialog, Accordion
- CSS3 (`object-fit`)
- JavaScript thuần (module, sự kiện `show.bs.dialog`, `textContent`)
- Git & GitHub

## Hướng dẫn chạy bài tập

1. Clone repository về máy:

   ```bash
   git clone https://github.com/thaokey289-spec/cse122-2551271219.git
   ```

2. Di chuyển vào thư mục bài tập:

   ```bash
   cd cse122-2551271219/ex27
   ```

3. Mở `index.html` bằng trình duyệt hoặc dùng tiện ích **Live Server** trong VS Code (cần có Internet để tải Bootstrap từ CDN).
4. Bấm nút "Chi tiết" ở từng card để xem hộp thoại thay đổi nội dung; bấm mở/đóng các mục accordion bên dưới.

## Cấu trúc thư mục

```text
ex27/
├── css/
│   └── style.css                 # Chiều cao và cách cắt ảnh card
├── images/                       # 3 ảnh danh lam thắng cảnh
│   ├── 2-son-doong.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
├── index.html                    # Card điểm đến, dialog chi tiết, accordion
├── README.md                     # Tài liệu mô tả bài tập
└── .gitignore                    # Danh sách tệp/thư mục loại trừ khi đẩy lên Git
```
