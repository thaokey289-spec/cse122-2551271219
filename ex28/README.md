# Bài tập 28 (ex28) — Carousel ảnh và Tab nội dung với Bootstrap

Bài tập thực hành thuộc học phần **Lập trình Web cơ bản (CSE122)**, xây dựng trang "Khám phá điểm đến" gồm một carousel trình chiếu 3 ảnh tự động chạy kèm chú thích nổi và bộ 3 thẻ tab (Giới thiệu / Lịch trình / Chi phí) bằng **Bootstrap 6**.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Thị Phương Thảo
- **Mã sinh viên:** `2551271219`
- **Repository:** [`thaokey289-spec/cse122-2551271219`](https://github.com/thaokey289-spec/cse122-2551271219)

## Mô tả chi tiết bài tập

**Cấu trúc HTML (`index.html`)**

- Nạp Bootstrap 6.0.0-alpha.2 từ CDN jsDelivr (CSS + JS bundle ES module) và `css/style.css`.
- Tiêu đề `<h1>` "Khám phá điểm đến" căn giữa.
- Carousel `#trinh.carousel.carousel-overlay.slide` với `data-bs-autoplay="true"`:
  - `.carousel-inner` gồm 3 `div.carousel-item` (mục đầu có `active`), mỗi mục có ảnh `img.d-block.w-100` và khối chú thích định vị `position-absolute` giữa cạnh dưới, nền đen mờ `bg-opacity-50`:
    1. Vịnh Hạ Long — "Kỳ quan thiên nhiên thế giới" (`1-vinh-ha-long.jpg`)
    2. Hang Sơn Đoòng — "Khám phá lòng đất kỳ vĩ" (`2-son-doong.jpg`)
    3. Thác Bản Giốc — "Vẻ đẹp biên cương Việt Nam" (`3-thac-ban-gioc.jpg`)
  - `.carousel-overlay-controls` gồm nút trước/tiếp (`data-bs-slide="prev"` / `"next"`) có nhãn ẩn `.visually-hidden` và 3 nút chỉ mục `.carousel-indicators` (`data-bs-slide-to="0"`, `1`, `2`).
- Thanh tab `ul.nav.nav-pills` (`role="tablist"`) gồm 3 nút tab `data-bs-toggle="tab"` trỏ tới `#t1`, `#t2`, `#t3`: Giới thiệu (active), Lịch trình, Chi phí.
- `.tab-content.bg-body.border.p-7` chứa 3 `div.tab-pane` khớp với các nút tab, mỗi pane có `role="tabpanel"` và `aria-labelledby` trỏ ngược lại tab.

Bài tập không viết JavaScript riêng; carousel và tab do Bootstrap bundle xử lý.

**Giao diện (`css/style.css`)**

- `.container` giới hạn `max-width: 900px` để trang gọn trên màn hình lớn.
- `.carousel-item img` đặt `height: 360px` và `object-fit: cover` để ảnh trình chiếu cao đều, không méo.

## Công nghệ sử dụng

- HTML5 (thuộc tính `data-*`, ARIA cho tab/carousel)
- Bootstrap 6 (alpha) — Carousel, Nav pills/Tabs, Card, Grid, tiện ích
- CSS3 (`object-fit`, `position-absolute`)
- Git & GitHub

## Hướng dẫn chạy bài tập

1. Clone repository về máy:

   ```bash
   git clone https://github.com/thaokey289-spec/cse122-2551271219.git
   ```

2. Di chuyển vào thư mục bài tập:

   ```bash
   cd cse122-2551271219/ex28
   ```

3. Mở `index.html` bằng trình duyệt hoặc dùng tiện ích **Live Server** trong VS Code (cần có Internet để tải Bootstrap từ CDN).
4. Quan sát carousel tự chuyển ảnh, dùng nút mũi tên và các chấm chỉ mục; bấm các tab Giới thiệu / Lịch trình / Chi phí để đổi nội dung bên dưới.

## Cấu trúc thư mục

```text
ex28/
├── css/
│   └── style.css                 # Độ rộng khung nội dung và chiều cao ảnh carousel
├── images/                       # 4 ảnh điểm đến (3 ảnh dùng trong carousel)
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   └── 6-phong-nha.jpg
├── index.html                    # Carousel, chấm chỉ mục và 3 tab nội dung
├── README.md                     # Tài liệu mô tả bài tập
└── .gitignore                    # Danh sách tệp/thư mục loại trừ khi đẩy lên Git
```
