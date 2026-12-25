# Bài 08 — Trang "Ai? Cái gì? Ở đâu?"

## Mở đầu

Bài 8 là trang tạp chí 4 chuyên mục: "Ai?", "Cái gì?", "Ở đâu?", "Du lịch". Có menu bên trái bấm để nhảy tới chuyên mục, nút "Về đầu trang", cuộn mượt và dark mode. Thuần HTML + CSS, không JS.

## HTML

- `<body id="top">` — gắn id cho đầu trang để làm điểm quay về.
- `<header class="site-header"><h1>Ai? Cái gì? Ở đâu?</h1></header>`
- `<div class="layout">` gồm 2 cột:
  - `<nav class="sidebar">` có 4 liên kết neo: `#ai`, `#cai-gi`, `#o-dau`, `#du-lich`.
  - `<main class="content">` có 4 `<section class="category-section" id="...">`. Mỗi section gồm:
    - `.category-bar` chứa `<h2>` tên chuyên mục
    - `.article-list` chứa 1 `<article class="article-item">`: ảnh 140×100 trong `.article-img` và tiêu đề + mô tả trong `.article-body`
    - `<p class="back-to-top"><a href="#top">Về đầu trang</a></p>`

*Ghi chú nhỏ:* album ảnh trong repo tên khác với `src` trong HTML (ví dụ `ai-1.jpg`), nên khi mở thử có thể ảnh không hiện — lỗi dữ liệu ảnh, không phải lỗi code.

## CSS (giải thích kỹ)

Cuộn mượt:

```css
html {
  scroll-behavior: smooth;
}
```

Một dòng duy nhất trên thẻ `html`: khi bấm liên kết neo `#ai`, trình duyệt **cuộn từ từ** tới chuyên mục thay vì nhảy cái bụp.

Bố cục:

```css
.layout {
  max-width: 1040px;
  margin: 24px auto;
  padding: 0 16px;
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 24px;
  align-items: start;
}
```

Grid 2 cột: sidebar 220px, nội dung `1fr`, cách nhau 24px, `align-items: start` để sidebar không bị kéo dài theo nội dung bên phải.

Sidebar:

```css
.sidebar {
  background: var(--nav-bg);
  border: 1px solid var(--border-color);
  border-radius: 6px;
  padding: 12px;
}
.sidebar ul { list-style: none; margin: 0; padding: 0; }
.sidebar a {
  display: block;
  padding: 8px 10px;
  color: var(--text-main);
  text-decoration: none;
  border-radius: 4px;
}
.sidebar a:hover {
  background: var(--nav-hover);
  color: var(--primary-blue);
}
```

- Bỏ bullet, bỏ padding mặc định của `ul`.
- Liên kết `display: block` để cả hàng bấm được, đệm 8px 10px, bo góc 4px; hover đổi nền xanh nhạt + chữ xanh.

Khối chuyên mục:

```css
.category-section {
  background: var(--surface);
  border: 1px solid var(--border-color);
  border-radius: 6px;
  margin-bottom: 20px;
  overflow: hidden;
}
.category-bar {
  background-color: #1668C1;
  color: #ffffff;
  padding: 10px 16px;
}
```

- Mỗi section là một thẻ trắng bo góc, cách nhau 20px. `overflow: hidden` để thanh tiêu đề xanh bên trong bị cắt cong theo bo góc của thẻ.
- `.category-bar` là thanh tiêu đề nền xanh `#1668C1`, chữ trắng, đệm 10px 16px.

Dòng bài viết:

```css
.article-list { padding: 16px; }
.article-item {
  display: flex;
  gap: 16px;
  align-items: flex-start;
}
.article-img { width: 140px; flex-shrink: 0; }
.article-img img {
  display: block;
  width: 140px;
  height: auto;
  border-radius: 4px;
}
```

- `article-item` xếp ảnh và chữ **ngang hàng** bằng Flexbox, cách 16px.
- `.article-img` rộng 140px và có **`flex-shrink: 0`** — điều này rất quan trọng: mặc định flex item có thể bị co lại, thêm `flex-shrink: 0` là khóa cứng nó ở 140px để chữ dài không ép ảnh nhỏ đi.

Nút "Về đầu trang":

```css
.back-to-top {
  margin: 0;
  padding: 0 16px 14px;
  text-align: right;
  font-size: 13px;
}
.back-to-top a { color: var(--primary-blue); text-decoration: none; }
```

Lệch phải, cỡ nhỏ, màu xanh link.

Dark mode và responsive:

```css
@media (prefers-color-scheme: dark) {
  :root {
    --bg-page: #0f172a; --surface: #1e293b;
    --text-main: #e2e8f0; --border-color: #334155;
    --nav-bg: #1e293b; --nav-hover: #273852;
  }
}
@media (max-width: 768px) {
  .layout { grid-template-columns: 1fr; }
}
@media (max-width: 600px) {
  .article-item { flex-direction: column; }
  .article-img { width: 100%; }
  .article-img img { width: 140px; }
}
```

- Dark mode chỉ cần ghi đè biến màu trong `:root`.
- Dưới 768px: sidebar và nội dung xếp dọc (`grid-template-columns: 1fr`).
- Dưới 600px: mỗi bài đổi từ hàng ngang sang cột (`flex-direction: column`), ảnh vẫn giữ 140px.

## Chốt

Bài 8 dạy: liên kết neo + `scroll-behavior: smooth`, Grid 2 cột, Flexbox `flex-shrink: 0` giữ kích thước ảnh, dark mode qua biến. Cảm ơn mọi người.
