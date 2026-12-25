# Bài 07 — Trang khuyến mãi "Double Rich"

## Mở đầu

Bài 7 là trang khuyến mãi dầu gội Double Rich: đầu trang là dải đỏ có tiêu đề, dưới là dải phụ màu hồng, phần thân chia **2 cột có vạch phân cách ở giữa** bằng Grid 3 cột. Thuần HTML + CSS.

## HTML

- `<article class="khung-km">` gồm:
  - `<header><h1>Công nghệ dầu gội dưỡng tóc mới</h1></header>`
  - `<p class="dai-phu">TỎA SÁNG CÙNG DOUBLE RICH</p>`
  - `<div class="than">` có đúng 3 con:
    1. `<section class="cot-trai">`: ảnh `DoubleRich.jpg` 150×150, 2 tiêu đề `<h2>` kèm 2 danh sách `<ul>`.
    2. `<div class="vach" role="separator" aria-hidden="true"></div>`: một thẻ rỗng đóng vai trò đường kẻ dọc.
    3. `<section class="cot-phai">`: `<h2>Cách thức nhận giải</h2>` + `<ul>`.

## CSS (giải thích kỹ)

Khung ngoài và hai dải đầu:

```css
.khung-km {
  width: 100%;
  max-width: 860px;
  margin: 0 auto;
  background: var(--surface);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
}
header {
  background: var(--brand-red);
  color: var(--surface);
  padding: 14px;
  text-align: center;
}
.dai-phu {
  margin: 0;
  background: var(--accent-pink);
  color: var(--brand-red);
  font-weight: 700;
  padding: 7px 12px;
  text-align: center;
}
```

- Khung trắng rộng tối đa 860px, căn giữa nhờ `margin: 0 auto`, có bóng đổ.
- `header` nền đỏ thương hiệu `#C8102E`, chữ trắng, căn giữa, đệm 14px; bên trong `header h1` em đặt `margin: 0` cho sát.
- `.dai-phu` là "dải phụ" nền hồng nhạt, chữ đỏ đậm, nhỏ hơn — tạo nhịp hai tầng đỏ – hồng rất giống banner quảng cáo thật.

Bố cục 3 cột — điểm nhấn bài này:

```css
.than {
  display: grid;
  grid-template-columns: 1fr 1px 1fr;
  gap: 20px;
  padding: 20px;
}
.vach {
  background: var(--divider);
}
```

- `grid-template-columns: 1fr 1px 1fr` chia hàng thành **cột trái co giãn – cột vạch đúng 1px – cột phải co giãn**. Thẻ `<div class="vach">` rơi đúng vào ô giữa rộng 1px nên nó tự vẽ thành đường kẻ dọc mảnh xuyên suốt chiều cao. Không cần `border-right` hay pseudo-element nào cả, chỉ cần đặt nền cho nó.
- `gap: 20px` tạo khoảng cách đều từ 2 cột nội dung tới vạch.
- `padding: 20px` cho phần thân có đệm quanh.

Cột trái — ảnh nổi và clearfix:

```css
.cot-trai::after {
  content: "";
  display: block;
  clear: both;
}
.cot-trai img {
  float: right;
  width: 150px;
  height: auto;
  margin: 0 0 8px 12px;
}
```

- Ảnh `float: right` nổi bên phải cột trái, chữ các `<h2>` và `<ul>` chảy vòng bên trái.
- Vì ảnh float có thể tràn ra ngoài section, em dùng **clearfix** bằng pseudo-element `::after`: tạo một khối rỗng `display: block` với **`clear: both`**. Nó buộc section phải tự mở rộng bao trọn cả ảnh nổi bên trong. Cách cũ kinh điển nhưng vẫn đáng biết.
- `margin: 0 0 8px 12px` để chữ bên trái và bên dưới cách ảnh 12px/8px.

Tiêu đề mục có ô vuông:

```css
h2 {
  color: var(--brand-red);
  font-size: 16px;
  margin: 0 0 6px;
}
h2::before {
  content: "□ ";
  font-size: 12px;
}
```

`h2::before` chèn thêm nội dung `"□ "` (một ô vuông ký hiệu) trước mọi tiêu đề `h2`, chỉ cỡ 12px để làm bullet trang trí — không cần đưa ký tự này vào HTML.

Danh sách:

```css
ul {
  margin: 0 0 16px;
  padding-left: 20px;
  line-height: 1.6;
  font-size: 14px;
}
.cot-phai ul:last-child { margin-bottom: 0; }
```

`ul` có lề dưới 16px để phân cách các mục; nhưng danh sách cuối ở cột phải thì em bỏ lề dưới bằng `:last-child` để đáy khung không bị hụt khoảng trắng thừa.

Responsive:

```css
@media (max-width: 768px) {
  body { padding: 16px 12px; }
  .than { grid-template-columns: 1fr; gap: 16px; padding: 16px; }
  .vach { display: none; }
  .cot-trai img { float: none; display: block; margin: 0 auto 12px; }
}
```

Dưới 768px:
- `.than` gộp còn **1 cột**, hai section xếp chồng.
- `.vach { display: none }` — đường kẻ dọc ở giữa giờ thành một gạch ngang lạc lõng, nên ẩn hẳn.
- Ảnh bỏ float, `display: block` + `margin: 0 auto 12px` để ảnh đứng riêng căn giữa.

## Chốt

Bài này hay ở chỗ: Grid `1fr 1px 1fr` biến một thẻ rỗng thành vạch phân cách, clearfix `::after` + `clear: both` để bao ảnh float, và pseudo-element `::before` chèn ký hiệu trước tiêu đề. Cảm ơn mọi người.
