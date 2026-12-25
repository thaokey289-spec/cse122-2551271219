# Bài 04 — Trang "Đà Nẵng – Thành phố đáng sống"

## Mở đầu

Bài 4 là trang giới thiệu Đà Nẵng với ảnh banner lớn chạy ngang, chữ cái đầu đỏ, và một dòng tiêu đề phụ nền xanh căn phải. Thuần HTML + CSS.

## HTML

- `<header>` chứa `<h1>Đà Nẵng <span>Thành phố đáng sống</span></h1>` — chữ "Đà Nẵng" và phần phụ nằm trong `<span>`.
- `<main class="noi-dung"><section>` gồm:
  - `<img class="anh-banner" src="images/da-nang.jpg" width="800" height="280">`
  - 2 đoạn `<p>`, đoạn đầu có vài từ `<strong>`.
  - Ở giữa là `<div class="tieu-de-phu">Cầu Rồng – biểu tượng sông Hàn</div>`.

## CSS (giải thích kỹ)

Khối biến và body:

```css
:root {
  --primary-color: #1565C0;
  --dropcap-color: #C62828;
  --text-light: #fff;
}
body {
  max-width: 800px;
  margin: 0 auto;
  padding: 16px;
  font-family: "Times New Roman", serif;
  line-height: 1.8;
}
```

Ở bài này em không dùng Flexbox căn giữa mà cho body `max-width: 800px; margin: 0 auto` — chiều rộng giới hạn, tự căn giữa theo chiều ngang. `line-height: 1.8` giãn dòng thoáng cho dễ đọc.

Tiêu đề chính:

```css
h1 {
  font-size: 26px;
  color: var(--primary-color);
  text-align: center;
  text-transform: uppercase;
}
h1 span {
  display: block;
  font-size: 0.7em;
}
```

- `text-transform: uppercase` tự viết hoa toàn bộ chữ trong `h1` mà không cần sửa HTML.
- `h1 span { display: block; }`: vì `<span>` vốn là phần tử inline, đặt `display: block` biến nó thành khối riêng, **buộc xuống dòng** dưới chữ "Đà Nẵng". `font-size: 0.7em` làm dòng phụ nhỏ bằng 70% tiêu đề.

Ảnh banner:

```css
.anh-banner {
  display: block;
  width: 100%;
  height: auto;
  max-height: 280px;
  object-fit: cover;
  border-radius: 8px;
  margin: 16px 0;
  transform: scale(1.02);
  transition: transform 0.25s ease;
}
.anh-banner:hover {
  transform: scale(1.03);
}
```

- `width: 100%` cho ảnh rộng hết nội dung. `max-height: 280px` giới hạn chiều cao. Kết hợp với **`object-fit: cover`**: ảnh sẽ lấp đầy khung mà vẫn giữ tỉ lệ, phần thừa bị cắt — tránh ảnh bị bẹp.
- `display: block` bỏ khoảng trắng kiểu inline bên dưới ảnh, `border-radius: 8px` bo góc.
- `transform: scale(1.02)` phóng nhẹ ảnh lên 2% ngay từ đầu; khi hover đổi thành `scale(1.03)` — chênh lệch nhỏ thôi nhưng có `transition: transform 0.25s ease` nên ảnh "thở" nhẹ, tạo cảm giác sống động.

Drop cap cho đoạn văn:

```css
p::first-letter {
  float: left;
  font-size: 3rem;
  font-weight: bold;
  color: var(--dropcap-color);
  line-height: 0.85;
  padding: 0.1rem 0.35rem 0 0;
}
```

Giống bài 3 nhưng tô đỏ `#C62828`. Điểm cần lưu ý: selector là `p::first-letter` **không giới hạn trong `.noi-dung`**, nên nó áp dụng cho mọi thẻ `<p>` trên trang — ở đây cả 2 đoạn đều có chữ cái đầu to đỏ. `float: left` cho chữ nổi bên trái, chữ khác chảy vòng bên phải; `line-height: 0.85` kéo chiều cao dòng xuống cho gọn.

Dòng tiêu đề phụ:

```css
.tieu-de-phu {
  background: var(--primary-color);
  color: var(--text-light);
  text-align: right;
  padding: 8px 16px;
  margin: 16px 0;
}
```

Nền xanh dương, chữ trắng, **`text-align: right`** — đây chính là dòng "Cầu Rồng – biểu tượng sông Hàn" nằm lệch phải, khác hẳn các đoạn văn căn đều hai bên.

Responsive:

```css
@media (max-width: 768px) {
  body { padding: 12px; }
  h1 { font-size: 21px; }
  .anh-banner { max-height: 220px; transform: none; }
  .tieu-de-phu { text-align: center; }
}
```

Dưới 768px: giảm đệm, tiêu đề nhỏ lại, ảnh cao tối đa 220px, và tắt `transform` ban đầu để ảnh không tràn/viền khó chịu trên màn nhỏ. Dòng tiêu đề phụ chuyển căn giữa cho cân đối.

## Chốt

Các ý chính: `span` + `display: block` để xuống dòng tiêu đề phụ, `object-fit: cover` + `max-height` cho ảnh banner, `transform` + `transition` cho hiệu ứng hover, `p::first-letter` cho chữ cái đầu. Cảm ơn mọi người.
