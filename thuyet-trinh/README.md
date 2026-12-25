# 24 bài thuyết trình — Giải thích mã nguồn HTML / CSS / JS

Mỗi file là kịch bản thuyết trình **ngắn gọn 3–5 phút** cho một bài tập `exNN`, giọng nói tự nhiên, giải thích code **từ trên xuống dưới** theo HTML → CSS (chi tiết) → JavaScript (nếu có), kết thúc bằng phần chốt. Có thể vừa đọc file vừa mở mã nguồn `exNN/index.html`, `exNN/css/style.css`, `exNN/js/script.js`.

| Bài | File | Chủ đề | Có JS |
|-----|------|--------|:-----:|
| 01 | [bai01.md](bai01.md) | Thơ "Bốn mùa" — card thơ, Flexbox, `::first-letter` | Không |
| 02 | [bai02.md](bai02.md) | Tour Trung Hoa — `float` + clearfix, banner gradient | Không |
| 03 | [bai03.md](bai03.md) | Vịnh Hạ Long — drop cap, dark mode | Không |
| 04 | [bai04.md](bai04.md) | Đà Nẵng — banner `object-fit`, hover zoom | Không |
| 05 | [bai05.md](bai05.md) | Hoa tươi Nhân Ái — CSS Grid 2 cột, danh sách | Không |
| 06 | [bai06.md](bai06.md) | Món ngon Hà Nội — bảng zebra | Không |
| 07 | [bai07.md](bai07.md) | Double Rich — grid 3 cột có vạch phân cách | Không |
| 08 | [bai08.md](bai08.md) | "Ai? Cái gì? Ở đâu?" — anchor, `scroll-behavior` | Không |
| 09 | [bai09.md](bai09.md) | CV Nguyễn Văn An — Grid, accessibility, favicon SVG | Không |
| 10 | [bai10.md](bai10.md) | Form liên hệ — validation, `:focus-visible`, ARIA | Không |
| 11 | [bai11.md](bai11.md) | Thư viện ảnh — grid 3 cột, hover, reduced-motion | Không |
| 12 | [bai12.md](bai12.md) | Lịch vạn niên — `Date`, `Intl.DateTimeFormat` | Có |
| 13 | [bai13.md](bai13.md) | Đồng hồ số — `@keyframes`, `steps()` | Có |
| 14 | [bai14.md](bai14.md) | 6 kỳ quan — render từ mảng bằng `map` | Có |
| 15 | [bai15.md](bai15.md) | Máy tính — `data-*`, `new Function` an toàn | Có |
| 16 | [bai16.md](bai16.md) | Todo list — CRUD, `stopPropagation` | Có |
| 17 | [bai17.md](bai17.md) | Đăng ký — kiểm tra form bằng regex | Có |
| 18 | [bai18.md](bai18.md) | Bông điên điển — `column-count`, drop cap | Không |
| 19 | [bai19.md](bai19.md) | Mũi Né — Grid, `aspect-ratio`, khung nội dung | Không |
| 20 | [bai20.md](bai20.md) | Hiệu ứng ảnh — 13 bộ lọc, SVG filter, `background-clip: text` | Có |
| 21 | [bai21.md](bai21.md) | Portal Lập trình Web — `grid-template-areas`, đổi nội dung | Có |
| 22 | [bai22.md](bai22.md) | Chế độ Tối / Sáng — biến CSS, nút toggle | Có |
| 23 | [bai23.md](bai23.md) | Thư viện ảnh Hover — zoom + lớp phủ gradient | Không |
| 24 | [bai24.md](bai24.md) | Bảng giá khoá học — Pricing table, gói `.hot` | Không |

## Ghi chú dữ liệu repo

- `ex08`: tên file ảnh thực tế không khớp `src` trong HTML.
- `ex12`: `style.css` tham chiếu `../images/Nen.gif` không tồn tại.
- `ex21`: HTML/CSS tham chiếu ảnh chữ thường (`logott.gif`, `nen_banner.jpg`, `qcao01.gif`, `qcao02.gif`) trong khi file thực tế là `LogoTT.gif`, `Nen_banner.jpg`, `Qcao01.gif`, `Qcao02.gif` (Linux phân biệt hoa/thường).
