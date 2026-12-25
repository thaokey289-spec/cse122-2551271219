# Bài 21 — Hệ thống bài tập Lập trình Web (Portal)

## Mở đầu

Bài 21 là trang cổng thông tin 5 vùng: banner trên, menu dọc trái, nội dung giữa, cột quảng cáo phải, footer dưới. Bố cục dựng bằng **CSS Grid `grid-template-areas`**; JS đổi nội dung vùng giữa khi bấm menu.

## HTML

- `.portal-container` bọc toàn bộ:
  - `<header class="banner">`: `<img class="logo" src="images/logott.gif" width="58" height="58">` + `<h1 class="banner-title">Hệ thống bài tập Lập trình Web</h1>`.
  - `<nav class="menu">`: `<ul>` 4 `<li><a href="#" data-page="...">` — `html` (class `active`), `js`, `js-obj`, `css`.
  - `<main class="main-content" id="main-content">`: `<section class="content-section">` với `h2#section-heading`, `nav.sub-links` 3 link bài con, `p.intro-text`, `div.center-box` 2 dòng căn giữa.
  - `<aside class="qc">`: 2 `<a class="ad-item">` gồm ảnh quảng cáo 136×102 và chữ.
  - `<footer class="site-footer"><p>© 2026 ...</p></footer>`.

*Ghi chú:* tên ảnh thực tế trong repo là `LogoTT.gif`, `Nen_banner.jpg`, `Qcao01.gif`... khác chữ hoa/thường so với HTML/CSS (`logott.gif`, `qcao01.gif`, `nen_banner.jpg`) nên ảnh có thể không hiện — lỗi dữ liệu, không phải lỗi bố cục.

## CSS (giải thích kỹ)

Biến màu + biến kích thước:

```css
:root {
  --banner-red: #C62828;
  --menu-red-start: #C62828; --menu-red-end: #8E0000;
  --title-red: #C62828; --link-orange: #D84315; --active-yellow: #FFF176;
  --bg-main: #FFFFFF; --bg-qc: #F7F7F7; --bg-footer: #F1F1F1;
  --frame-width: 1000px; --frame-ratio: 4 / 3;
  --banner-height: 92px; --footer-height: 40px;
  --menu-width: 200px; --qc-width: 160px;
}
```

Điểm mới ở bài này: không chỉ màu, em còn đưa **kích thước bố cục** vào biến (`--banner-height`, `--menu-width`, `--qc-width`...) để một chỗ sửa là cả grid đổi theo. Dark mode ở cuối phần đầu file ghi đè biến màu trong `@media (prefers-color-scheme: dark)`.
Khung portal — phần quan trọng nhất:

```css
.portal-container {
  width: 100%;
  max-width: var(--frame-width);
  aspect-ratio: var(--frame-ratio);           /* 4 / 3 */
  display: grid;
  grid-template-columns: var(--menu-width) minmax(0, 1fr) var(--qc-width);
  grid-template-rows: var(--banner-height) minmax(0, 1fr) var(--footer-height);
  grid-template-areas:
    "banner banner banner"
    "menu   main   qc"
    "footer footer footer";
  background-color: var(--bg-main);
  border: 1px solid var(--border-light);
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.12);
  overflow: hidden;
}
```

- **`aspect-ratio: 4 / 3`**: khung luôn giữ tỉ lệ rộng:cao = 4:3, ví dụ rộng 1000px thì cao 750px.
- **Cột:** `200px | minmax(0, 1fr) | 160px`. Hàng: `92px | minmax(0, 1fr) | 40px`. `minmax(0, 1fr)` thay vì `1fr` để ô co giãn **không bị nội dung đẩy phình** (bản chất `1fr` có min-content, còn `minmax(0, 1fr)` cho phép co về 0).
- **`grid-template-areas`** vẽ sơ đồ bằng chữ: hàng 1 banner trải 3 cột; hàng 2 `menu main qc`; hàng 3 footer trải 3 cột. Mỗi khối con chỉ cần khai báo `grid-area: banner` / `menu` / `main` / `qc` / `footer` là tự vào đúng chỗ — không phải đếm cột dòng như `grid-column: 1 / 2`.
- `overflow: hidden` cắt mọi thứ theo khung.

Banner:

```css
.banner {
  grid-area: banner;
  background-color: var(--banner-red);
  background-image: linear-gradient(90deg, rgba(198,40,40,.88), rgba(142,0,0,.88)), url('../images/nen_banner.jpg');
  background-size: cover;
  background-position: center;
  color: var(--text-light);
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 0 22px;
}
```

`background-image` xếp **2 lớp chồng nhau**: lớp trên là gradient đỏ trong suốt ~88%, lớp dưới là ảnh nền `nen_banner.jpg` phủ đầy (`cover`) — kết quả là banner đỏ có họa tiết chìm thay vì đỏ trơn. Flexbox xếp logo + tiêu đề, `gap: 18px`.

Menu, nội dung, quảng cáo, footer lần lượt:

- `.menu`: nền `linear-gradient(180deg, #C62828, #8E0000)`, `overflow-y: auto`; `a { display: block; padding: 13px 16px; border-bottom: 1px solid rgba(255,255,255,.16); transition: ... }`; `a:hover, a.active { background: rgba(0,0,0,.22); color: #FFF176; font-weight: 700; }`.
- `.main-content`: `padding: 22px 28px; overflow-y: auto;` — nội dung dài cuộn **bên trong ô main** chứ không làm phình khung. `.sub-links ul` dùng `display: flex; flex-wrap: wrap; gap: 8px 16px`, `li::before { content: "\2022"; color: var(--link-orange); }` (ký tự Unicode dấu chấm tròn) chèn bullet màu cam.
- `.qc`: `border-left: 1px solid; padding: 14px 12px; display: flex; flex-direction: column; justify-content: space-between; gap: 14px;` — 2 ô quảng cáo `.ad-item { flex: 1 }` chia đều chiều cao, ảnh `aspect-ratio: 4/3; object-fit: cover`.
- `.site-footer`: Flexbox `align-items: center; justify-content: center; font-size: 13px;`.

Responsive đổi cả sơ đồ areas:

```css
@media (max-width: 768px) {
  .portal-container {
    aspect-ratio: auto;
    grid-template-columns: 1fr;
    grid-template-rows: auto;
    grid-template-areas: "banner" "menu" "main" "qc" "footer";
    overflow: visible;
  }
  .menu ul { display: flex; flex-wrap: wrap; }
  .menu li { flex: 1 1 50%; }
  .qc { border-left: none; border-top: 1px solid; flex-direction: row; }
}
```

Đây là cái lợi của `grid-template-areas`: trên mobile chỉ cần **vẽ lại sơ đồ thành 1 cột dọc** banner → menu → main → qc → footer, bỏ tỉ lệ cố định (`aspect-ratio: auto`), menu chuyển thành lưới 2 cột ngang (`li { flex: 1 1 50% }`), cột quảng cáo nằm ngang (`flex-direction: row`).

## JavaScript (tóm gọn)

```js
const contentData = {
  html: `<section class="content-section">...nội dung HTML mặc định...</section>`,
  js: `<section class="content-section">...Ngôn ngữ JavaScript...</section>`,
  "js-obj": `...Các đối tượng trong JavaScript...`,
  css: `...CSS và bố cục hiện đại...`
};
```

`contentData` là object 4 khóa, mỗi giá trị là **chuỗi HTML** (template string nhiều dòng). Khóa `'js-obj'` phải để trong nháy kép vì có dấu gạch nối.

```js
const menuLinks = document.querySelectorAll('.menu li a');
const mainContent = document.getElementById('main-content');
menuLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();                          // chặn href="#"
    menuLinks.forEach((item) => item.classList.remove('active'));
    link.classList.add('active');                    // chỉ 1 mục sáng
    const page = link.dataset.page;
    if (contentData[page]) mainContent.innerHTML = contentData[page];
  });
});
```

Bấm menu: chặn nhảy trang, chuyển class `active` sang mục vừa bấm, đọc `data-page`, tra trong `contentData` rồi thay toàn bộ `innerHTML` của `#main-content` — đổi nội dung mà không tải lại trang, CSS vẫn áp dụng vì class giữ nguyên.

## Chốt

Bài 21 trọng tâm là **Grid areas + biến kích thước**, `background-image` nhiều lớp, `overflow-y: auto` cho từng vùng, và JS đổi `innerHTML` theo `dataset.page`. Cảm ơn mọi người.
