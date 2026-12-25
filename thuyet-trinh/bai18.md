# Bài 18 — Trang "Bông điên điển – Món ngon mùa nước nổi"

## Mở đầu

Bài 18 là trang bài viết về bông điên điển: tiêu đề cam có dòng phụ, bố cục 2 cột (chữ trái – ảnh phải), đoạn đầu có chữ cái đầu to, cuối bài có khung danh sách món ăn miền Nam chia **2 cột chữ**. Thuần HTML + CSS.

## HTML

- `<div class="container">`:
  - `<h1>Bông điên điển <span>Món ngon mùa nước nổi</span></h1>` — dòng phụ trong `<span>`.
  - `<div class="cot-bai">` gồm 2 `<div>`: một div chứa 2 `<p>` (chữ), một div chứa `<img src="images/Diendien.jpg">`.
  - `<aside class="aside-box">` gồm `<h2>Hương vị miền Nam</h2>` và `<ul class="food-list">` 7 món.

## CSS (giải thích kỹ)

Khung trang:

```css
body {
  margin: 0;
  padding: 20px;
  background-color: var(--bg-page);
  font-family: Arial, sans-serif;
  color: var(--text-color);
  line-height: 1.6;
}
.container {
  max-width: 800px;
  margin: 0 auto;
  background-color: var(--bg-card);
  padding: 28px;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}
```

Khung trắng rộng tối đa 800px, căn giữa nhờ `margin: 0 auto`, đệm 28px, bo góc và bóng nhẹ.

Tiêu đề có dòng phụ:

```css
h1 {
  margin: 0 0 20px;
  font-size: 30px;
  color: var(--orange-dark); /* #E65100 */
  line-height: 1.3;
}
h1 span {
  display: block;
  font-size: 0.6em;
  font-weight: 400;
}
```

- Tiêu đề chính 30px màu cam đậm.
- `h1 span { display: block }` đẩy dòng "Món ngon mùa nước nổi" xuống dòng riêng; `font-size: 0.6em` nhỏ bằng 60% tiêu đề (đơn vị `em` tính theo cỡ chữ của cha), `font-weight: 400` cho mảnh hơn, tạo phân cấp rõ.

Bố cục 2 cột:

```css
.cot-bai {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;
  align-items: start;
  margin-bottom: 24px;
}
```

- `grid-template-columns: 2fr 1fr` — cột chữ rộng gấp **đôi** cột ảnh, tỉ lệ 2:1. Đây là điểm khác các bài trước: dùng `fr` cho cả hai cột thay vì px cố định.
- `align-items: start` để ảnh không kéo giãn chiều cao.
- `margin-bottom: 24px` tách khỏi khung aside bên dưới.

Chữ cái đầu của đoạn mở đầu:

```css
.cot-bai p {
  margin: 0 0 12px;
  text-align: justify;
}
.cot-bai p:first-of-type::first-letter {
  font-size: 3rem;
  font-weight: bold;
  color: var(--orange-dark);
  float: left;
  line-height: 0.9;
  margin-right: 6px;
}
```

- **`:first-of-type`** chọn `<p>` đầu tiên trong khối, rồi `::first-letter` lấy chữ đầu — nên **chỉ đoạn 1** có chữ cái to, đoạn 2 bình thường (khác với bài 3/bài 4 áp cho mọi đoạn).
- `float: left` cho chữ nổi sang trái, `font-size: 3rem` to gấp mấy lần, màu cam, `line-height: 0.9` cho khít, `margin-right: 6px` cách chữ bên cạnh.

Ảnh:

```css
.cot-bai img {
  width: 100%;
  display: block;
  border-radius: 8px;
}
```

Ảnh lấp đầy cột `1fr`, bo góc 8px, `display: block` bỏ khe dưới ảnh.

Khung aside và danh sách chia cột:

```css
.aside-box {
  border: 2px solid var(--green-border); /* #2E7D32 */
  background-color: var(--green-bg);     /* #f4fbf4 */
  padding: 16px 20px;
  border-radius: 8px;
}
.aside-box h2 {
  margin: 0 0 12px;
  color: var(--green-border);
  font-style: italic;
}
.food-list {
  margin: 0;
  padding-left: 20px;
  column-count: 2;
  column-gap: 32px;
}
.food-list li { margin-bottom: 6px; }
```

- Khung viền xanh lá 2px, nền xanh rất nhạt, bo góc 8px; tiêu đề xanh nghiêng.
- **`column-count: 2`** là tính năng ít gặp: nó chia nội dung danh sách thành **2 cột báo chí**, trình duyệt tự cân số dòng giữa hai cột (7 món sẽ thành 4 – 3). `column-gap: 32px` tạo khe rộng 32px giữa hai cột. Khác với Grid/Flex, đây là bố cục nhiều cột dạng chữ chảy tự động.

Responsive:

```css
@media (max-width: 768px) {
  body { padding: 12px; }
  .container { padding: 18px; }
  h1 { font-size: 24px; }
  .cot-bai { grid-template-columns: 1fr; gap: 16px; }
  .food-list { column-count: 1; }
}
```

Dưới 768px: 2 cột bài gộp còn 1 cột (chữ trên, ảnh dưới), và danh sách món cũng gom về 1 cột (`column-count: 1`) cho dễ đọc trên màn hẹp.

## Chốt

Bài 18 có 3 ý mới: Grid tỉ lệ `2fr 1fr`, `:first-of-type::first-letter` cho drop cap duy nhất ở đoạn đầu, và `column-count` chia danh sách thành 2 cột. Cảm ơn mọi người.
