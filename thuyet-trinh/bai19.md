# Bài 19 — Trang "Mũi Né – Huyền bí và quyến rũ"

## Mở đầu

Bài 19 là trang giới thiệu Mũi Né: ảnh bên trái, nội dung bên phải, tiêu đề vàng có bóng chữ, các đoạn văn nằm trong khung viền cam nét đứt và những từ khóa được **tô đậm màu nâu cam**. Thuần HTML + CSS.

## HTML

```html
<main class="trang-mui-ne">
  <aside class="cot-anh">
    <img src="images/muine.jpg" alt="Đồi cát Mũi Né">
  </aside>
  <section class="cot-noi-dung">
    <h1>Mũi Né – Huyền bí và quyến rũ</h1>
    <div class="khung-noi-dung">
      <p>Biển và cát là những gì mà <span class="tu-khoa">Phan Thiết</span> hào hiệp ban tặng...</p>
      <p>Từ nhiều năm qua, <span class="tu-khoa">đồi cát Mũi Né</span> là đề tài quen thuộc...</p>
    </div>
  </section>
</main>
```

Các từ khóa như "Phan Thiết", "đồi cát Mũi Né", "Bình Thuận", "Hòn Rơm" được bọc trong `<span class="tu-khoa">` để tô màu riêng mà không cần dùng `<strong>`.

## CSS (giải thích kỹ)

Body và bố cục:

```css
body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 24px;
  font-family: Georgia, "Times New Roman", serif;
  color: var(--text-main);
  line-height: 1.65;
}
.trang-mui-ne {
  width: 100%;
  max-width: 960px;
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 28px;
  align-items: start;
}
```

- Body Flexbox căn giữa trang theo cả hai chiều; font Georgia cho chất tạp chí; `line-height: 1.65` giãn dòng.
- Grid 2 cột: ảnh cố định 300px, nội dung `1fr`; `gap: 28px`; `align-items: start` để hai cột cùng bắt đầu từ trên.

Ảnh:

```css
.cot-anh img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  display: block;
  border-radius: 8px;
  box-shadow: var(--shadow-img);
}
```

- `width: 100%` ảnh lấp cột 300px.
- **`aspect-ratio: 4 / 3`**: khai báo thẳng tỉ lệ khung mong muốn 4:3, không cần biết chiều cao cụ thể — trình duyệt tự tính cao = 300 × 3/4 = 225px.
- `object-fit: cover` cắt ảnh cho vừa khung 4:3 mà không méo. Hai thuộc tính này đi cặp rất đẹp: `aspect-ratio` định hình khung, `object-fit` quyết định ảnh lấp khung thế nào.
- Bo góc 8px, bóng đổ lấy từ biến.

Tiêu đề vàng có bóng:

```css
.cot-noi-dung h1 {
  margin: 0 0 14px;
  font-size: 28px;
  font-weight: bold;
  color: var(--gold-title); /* #C9A227 */
  text-shadow: var(--shadow-title);
}
```

Biến `--shadow-title` được khai báo là `1px 1px 0 #8a6a12, 2px 2px 5px rgba(0, 0, 0, 0.25)` — **bóng hai lớp cách nhau bằng dấu phẩy**:
- Lớp 1: `1px 1px 0` màu vàng nâu đậm, độ mờ 0 → bóng "cứng" sắc nét như viền lệch xuống phải.
- Lớp 2: `2px 2px 5px` đen mờ → bóng mềm tạo chiều sâu.
Kết hợp thành chữ vàng nổi như kim loại.

Khung nội dung viền nét đứt:

```css
.khung-noi-dung {
  border: 2px dashed var(--orange-dash); /* #E07B00 */
  border-radius: 8px;
  background-color: var(--bg-box);       /* #fffdf7 */
  padding: 18px 20px;
}
.khung-noi-dung p {
  margin: 0 0 12px;
  font-size: 14.5px;
}
.khung-noi-dung p:last-child { margin-bottom: 0; }
```

- Viền **`2px dashed`** màu cam `#E07B00` (nét đứt khác hẳn các bài trước dùng solid), nền trắng ngà `#fffdf7`, đệm 18px 20px.
- Đoạn văn có lề dưới 12px, nhưng **`:last-child`** bỏ lề dưới của đoạn cuối để khoảng đệm trong khung đều hai phía trên/dưới.

Từ khóa:

```css
.tu-khoa {
  font-weight: bold;
  color: var(--keyword-color); /* #b45309 */
}
```

Chỉ 2 dòng: in đậm + màu nâu cam, đủ để các địa danh nổi lên trong đoạn chữ.

Responsive:

```css
@media (max-width: 768px) {
  body { padding: 14px; }
  .trang-mui-ne { grid-template-columns: 1fr; gap: 16px; }
  .cot-noi-dung h1 { font-size: 24px; }
}
```

Dưới 768px: 2 cột gộp 1 cột — ảnh lên trên, tiêu đề và nội dung xuống dưới; giảm đệm và cỡ tiêu đề.

## Chốt

Bài 19 nhấn mạnh: `aspect-ratio` kết hợp `object-fit: cover`, `text-shadow` nhiều lớp cho chữ vàng, viền `dashed` cho khung, và `:last-child` để bỏ lề thừa. Cảm ơn mọi người.
