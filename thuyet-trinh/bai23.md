# Bài 23 — Thư viện ảnh với hiệu ứng Hover

## Mở đầu

Bài 23 là lưới 6 ảnh danh thắng, 3 cột. Khi rê chuột vào một ô: ảnh phóng to 1.12 lần, thẻ đổ bóng đậm hơn, và lớp phủ gradient tối chứa tên danh thắng nằm ở đáy ảnh. Bài này **không có JS** — mọi hiệu ứng làm bằng CSS.

## HTML

```html
<div class="khung-trang">
  <header class="tieu-de">
    <h1>Thư viện ảnh — Hiệu ứng Hover</h1>
    <p>Rê chuột lên ảnh để thấy hiệu ứng phóng to (zoom) và lớp phủ chú thích.</p>
  </header>
  <main class="luoi-anh">
    <div class="o-anh" tabindex="0">
      <img src="images/1-vinh-ha-long.jpg" alt="Vịnh Hạ Long" width="1280" height="855">
      <div class="lop-phu">Vịnh Hạ Long</div>
    </div>
    ... (6 ô, mỗi ô img + .lop-phu)
  </main>
</div>
```

Mỗi ô `.o-anh` có `tabindex="0"` để nhận focus bằng bàn phím và gồm 2 con: `<img>` (có `width`/`height` gốc để tránh nhảy bố cục) và `<div class="lop-phu">` (lớp phủ chứa tên danh thắng).

## CSS (giải thích kỹ)

Khối biến — bài này tham số hóa gần như mọi thứ:

```css
:root {
  --bg-page: #ffffff; --bg-card: #e5e7eb; --text-title: #111827; --text-subtitle: #6b7280; --text-overlay: #ffffff;
  --overlay-start: rgba(0, 0, 0, 0);
  --overlay-end: rgba(0, 0, 0, 0.75);
  --card-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  --card-shadow-hover: 0 10px 22px rgba(0, 0, 0, 0.2);
  --card-radius: 12px; --img-height: 180px; --grid-gap: 16px;
  --zoom-scale: 1.12; --transition-speed: 0.4s; --focus-color: #2563eb;
  --container-width: 960px;
}
```

Đáng chú ý: `--overlay-start` trong suốt hoàn toàn `rgba(0,0,0,0)` và `--overlay-end` đen mờ 75%; `--zoom-scale: 1.12` tỉ lệ phóng; `--transition-speed: 0.4s` thời gian chuyển.

Lưới:

```css
.khung-trang { max-width: var(--container-width); margin: 0 auto; }
.luoi-anh {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--grid-gap);
}
```

Grid 3 cột bằng nhau, gap 16px (biến). 6 ô → 2 hàng × 3 cột.

Ô ảnh:

```css
.o-anh {
  position: relative;
  border-radius: var(--card-radius);
  overflow: hidden;
  box-shadow: var(--card-shadow);
  transition: box-shadow var(--transition-speed) ease;
  background-color: var(--bg-card);
}
.o-anh:hover,
.o-anh:focus-within { box-shadow: var(--card-shadow-hover); }
.o-anh:focus-visible { outline: 3px solid var(--focus-color); outline-offset: 2px; }
```

- **`position: relative`** là gốc định vị để lớp phủ `position: absolute` bên trong bám vào ô ảnh (bài học kinh điển: absolute cần relative ở cha).
- **`overflow: hidden`** cắt phần ảnh bị phóng to tràn ra ngoài bo góc 12px — thiếu cái này ảnh zoom sẽ đè lên các ô bên cạnh.
- Nền xám `var(--bg-card)` hiện trong lúc chờ ảnh tải.
- Hover hoặc focus đổi bóng từ nhẹ sang đậm hơn; `transition: box-shadow 0.4s` cho bóng chuyển mượt; `:focus-visible` hiện viền xanh khi tab bằng bàn phím.

Ảnh zoom khi hover:

```css
.o-anh img {
  width: 100%;
  height: var(--img-height);   /* 180px */
  object-fit: cover;
  display: block;
  transition: transform var(--transition-speed) ease;
}
.o-anh:hover img,
.o-anh:focus-within img {
  transform: scale(var(--zoom-scale)); /* 1.12 */
}
```

- Ảnh rộng 100%, cao cố định 180px, `object-fit: cover` cắt cho vừa khung không méo; `display: block` bỏ khe dưới ảnh.
- `transition: transform 0.4s` chuẩn bị cho hiệu ứng phóng.
- Khi rê chuột hoặc focus vào `.o-anh` (`.o-anh:hover img`, `.o-anh:focus-within img`), ảnh `scale(1.12)` lớn thêm 12%; phần tràn bị `overflow: hidden` của ô cắt mất nên hiệu ứng trông như ảnh zoom ngay trong khung.

Lớp phủ chú thích:

```css
.lop-phu {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 28px 14px 12px;
  background: linear-gradient(to bottom, var(--overlay-start), var(--overlay-end));
  color: var(--text-overlay);
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.2px;
  pointer-events: none;
}
```

- **`position: absolute; left: 0; right: 0; bottom: 0`**: ghim lớp phủ vào **mép dưới** ô ảnh và kéo rộng hết chiều ngang (từ trái 0 tới phải 0).
- **`background: linear-gradient(to bottom, trong suốt, đen 75%)`**: phía trên chuyển từ trong suốt để lộ ảnh, càng xuống đáy càng tối để chữ trắng đọc rõ.
- `padding: 28px 14px 12px`: đệm trên 28px để vùng gradient có chỗ chuyển màu trước khi tới dòng chữ.
- Chữ trắng 14px đậm, giãn ký tự nhẹ.
- **`pointer-events: none`**: lớp phủ không nhận sự kiện chuột, để không cản trở thao tác trên ảnh bên dưới (kể cả việc rê chuột vẫn tính vào `.o-anh`).

Responsive:

```css
@media (max-width: 768px) { .luoi-anh { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 480px) { .luoi-anh { grid-template-columns: 1fr; } }
```

≤768px: 2 cột; ≤480px: 1 cột.

Dark mode và giảm chuyển động:

```css
@media (prefers-color-scheme: dark) {
  :root {
    --bg-page: #0f172a;
    --text-title: #f9fafb;
    --text-subtitle: #9ca3af;
    --bg-card: #1e293b;
    --focus-color: #93c5fd;
  }
}

@media (prefers-reduced-motion: reduce) {
  .o-anh,
  .o-anh img { transition: none; }
  .o-anh:hover img,
  .o-anh:focus-within img { transform: none; }
}
```

- Chỉ cần đổi giá trị biến CSS trong `@media (prefers-color-scheme: dark)` là toàn trang chuyển nền tối, chữ sáng — đó là lợi ích của việc biến hóa màu từ đầu.
- Với người dùng bật giảm chuyển động, tắt `transition` và bỏ `transform: scale()` để ảnh không phóng to, tránh gây khó chịu.

## JavaScript

Không có — toàn bộ hover/zoom/overlay thuần CSS.

## Chốt

Bài 23 dạy bộ đôi `position: relative` + `absolute` để phủ lớp chú thích, `overflow: hidden` + `transform: scale()` tạo zoom gọn gàng, `transition` cho bóng và zoom, gradient trong suốt dần để chữ nổi, `:focus-within`/`:focus-visible` cho bàn phím, dark mode bằng biến CSS và `prefers-reduced-motion`. Cảm ơn mọi người.
