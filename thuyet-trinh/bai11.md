# Bài 11 — Thư viện ảnh Việt Nam (figure/figcaption)

## Mở đầu

Bài 11 là thư viện 6 ảnh danh thắng xếp lưới 3 cột, nền tối, mỗi ảnh nằm trong thẻ `figure` có chú thích `figcaption`, rê chuột thì thẻ nhấc lên nhẹ kèm bóng đổ. Có hỗ trợ bàn phím (`tabindex`, `:focus-visible`) và tôn trọng người dùng tắt hiệu ứng chuyển động. Thuần HTML + CSS.

## HTML

```html
<main class="thu-vien">
  <header>
    <h1>Thư viện ảnh Việt Nam</h1>
    <p class="mo-ta">Bộ sưu tập 6 danh thắng tiêu biểu — minh hoạ thẻ figure / figcaption.</p>
  </header>
  <div class="luoi-anh">
    <figure class="card" tabindex="0">
      <img src="images/1-vinh-ha-long.jpg" alt="Vịnh Hạ Long" width="320" height="170">
      <figcaption>Hình 1. Vịnh Hạ Long</figcaption>
    </figure>
    ... (6 figure tương tự)
  </div>
  <footer class="chan-trang">...</footer>
</main>
```

- Mỗi ảnh là một `<figure class="card" tabindex="0">` — `tabindex="0"` cho phép người dùng **Tab được vào thẻ** (vì figure vốn không nhận focus).
- Ảnh có `alt`, `width`/`height` định trước để giữ chỗ; `figcaption` là dòng chú thích.

## CSS (giải thích kỹ)

Đây là giao diện nền tối nên em khai báo thẳng biến tối chứ không cần media query:

```css
:root {
  --bg-page: #0f172a;
  --bg-card: #1e293b;
  --text-main: #e2e8f0;
  --text-muted: #94a3b8;
  --focus-ring: #38bdf8;
  --radius-card: 10px;
  --grid-gap: 18px;
}
```

Nền xanh đen `#0f172a`, thẻ `#1e293b`, chữ sáng, màu viền focus xanh trời `#38bdf8`.

Lưới ảnh:

```css
.thu-vien { width: 100%; max-width: 1000px; margin: 0 auto; padding: 30px 0; }
.luoi-anh {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--grid-gap);
}
```

`repeat(3, 1fr)` là cách viết gọn của `1fr 1fr 1fr` — 3 cột rộng bằng nhau; `gap: 18px` lấy từ biến.

Thẻ ảnh và hover:

```css
.card {
  margin: 0;
  background: var(--bg-card);
  border-radius: var(--radius-card);
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.35);
}
.card:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 3px;
}
```

- `<figure>` mặc định có margin hai bên, nên `margin: 0` để thẻ khít lưới.
- `overflow: hidden` để ảnh bị cắt theo góc bo 10px.
- `transition: transform 0.2s ease, box-shadow 0.2s ease` khai báo trước để hai hiệu ứng dưới chạy mượt.
- Hover: **`translateY(-3px)`** dịch thẻ lên 3px (tạo cảm giác nổi) và bóng đổ tối, lớn hơn.
- `:focus-visible` cho người dùng bàn phím: viền xanh trời 2px cách thẻ 3px (`outline-offset: 3px`), tương ứng với `tabindex="0"` trong HTML.

Ảnh và chú thích:

```css
.card img {
  display: block;
  width: 100%;
  height: 170px;
  object-fit: cover;
}
.card figcaption {
  padding: 10px 14px;
  font-size: 14px;
  color: var(--text-muted);
}
```

- Ảnh cao cố định 170px, rộng 100%, **`object-fit: cover`** cắt ảnh cho vừa khung mà không méo — nhờ vậy các thẻ trong lưới cao đều nhau dù ảnh gốc tỉ lệ khác nhau. `display: block` bỏ khe hở dưới ảnh.
- Chú thích nền thẻ tối, chữ xám nhạt 14px, đệm 10px 14px.

Responsive và giảm chuyển động:

```css
@media (max-width: 820px) {
  .luoi-anh { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 540px) {
  .luoi-anh { grid-template-columns: 1fr; }
}
@media (prefers-reduced-motion: reduce) {
  .card { transition: none; }
  .card:hover { transform: none; }
}
```

- 820px: còn 2 cột; 540px: còn 1 cột.
- **`prefers-reduced-motion: reduce`**: nếu người dùng đã bật chế độ giảm chuyển động (trong hệ điều hành), em tắt transition và tắt luôn dịch thẻ khi hover — tôn trọng người nhạy cảm với chuyển động, một tiêu chuẩn accessibility.

## Chốt

Bài 11 tổng hợp: Grid `repeat(3, 1fr)`, `object-fit: cover` cho ảnh đều khung, hover `translateY` + bóng, `tabindex` + `:focus-visible` cho bàn phím, và `prefers-reduced-motion` để giảm hiệu ứng. Cảm ơn mọi người.
