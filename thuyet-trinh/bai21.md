# Bài 21 — Hệ thống bài tập Lập trình Web (Portal)

## Mở đầu

Bài 21 là trang cổng thông tin 5 vùng: banner trên, menu dọc trái, nội dung giữa, cột quảng cáo phải, footer dưới. Bố cục dựng bằng **CSS Grid `grid-template-areas`**; JS đổi nội dung vùng giữa khi bấm menu bằng cách ẩn/hiện 4 `<section>` có sẵn.

## HTML

- `.portal-container` bọc toàn bộ:
  - `<header class="banner">`: `<img class="logo" src="images/LogoTT.gif" width="58" height="58">` + `<h1 class="banner-title">Hệ thống bài tập Lập trình Web</h1>`.
  - `<nav class="menu">`: `<ul>` 4 `<li><a href="#" data-page="...">` — `html` (class `active`), `js`, `js-obj`, `css`.
  - `<main class="main-content" id="main-content">`: chứa **4 `<section class="content-section" data-page="...">`** — mặc định chỉ section `html` hiển thị, 3 section còn lại có thuộc tính `hidden`. Trong section `html` có `h2#section-heading-html`, khối `.sub-links-box` (nền vàng `#FFE082`) bọc `nav.sub-links` 3 link bài con, `p.intro-text`, `div.center-box` 2 dòng căn giữa.
  - `<aside class="qc">`: 2 `<button type="button" class="ad-item" data-ad="Quảng cáo 1/2">` gồm ảnh quảng cáo (`images/Qcao01.gif`, `images/Qcao02.gif`, 136×102) và chữ.
  - `<footer class="site-footer"><p>© 2026 ...</p></footer>`.
- Ngoài khung là `<div class="toast" id="toast" role="status" aria-live="polite" hidden>` để báo thông tin cho người dùng.
- Script đặt cuối trang kèm `defer`: `<script src="js/script.js" defer></script>`.

*Lưu ý:* tên ảnh trong HTML/CSS đã viết đúng chữ hoa–thường với file thật (`LogoTT.gif`, `Nen_banner.jpg`, `Qcao01.gif`, `Qcao02.gif`) nên ảnh luôn hiển thị kể cả trên môi trường phân biệt hoa/thường.

## CSS (giải thích kỹ)

Biến màu + biến kích thước:

```css
:root {
  --banner-red: #C62828;
  --menu-red-start: #C62828; --menu-red-end: #8E0000;
  --title-red: #C62828; --link-orange: #D84315; --active-yellow: #FFF176;
  --submenu-bg: #FFE082;
  --bg-main: #FFFFFF; --bg-qc: #F7F7F7; --bg-footer: #F1F1F1;
  --frame-width: 1000px; --frame-min-height: 750px;
  --banner-height: 92px; --footer-height: 40px;
  --menu-width: 200px; --qc-width: 160px;
}
```

Điểm mới ở bài này: không chỉ màu, em còn đưa **kích thước bố cục** vào biến (`--banner-height`, `--menu-width`, `--qc-width`...) để một chỗ sửa là cả grid đổi theo. Dark mode ở cuối phần đầu file ghi đè biến màu trong `@media (prefers-color-scheme: dark)` và tắt ảnh nền họa tiết của trang.

Ngoài khung:

```css
body {
  font-family: var(--font-family);
  background-color: var(--bg-page);
  background-image: url('../images/Nen6.GIF');
  background-repeat: repeat;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 16px;
}
```

Ảnh `Nen6.GIF` là họa tiết nền nhạt được lặp lại (`repeat`) phủ quanh khung portal; ở dark mode đặt `background-image: none` để nền tối sạch sẽ.

Khung portal — phần quan trọng nhất:

```css
.portal-container {
  width: 100%;
  max-width: var(--frame-width);
  min-height: var(--frame-min-height);        /* 750px */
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

- **`min-height: 750px`** thay vì `aspect-ratio: 4/3` cố định: khung tối thiểu cao 750px (bằng 4:3 khi rộng 1000px), nhưng nội dung dài hơn thì khung được phép cao lên — tránh phải cuộn lồng trong từng ô trên màn hình thấp.
- **Cột:** `200px | minmax(0, 1fr) | 160px`. Hàng: `92px | minmax(0, 1fr) | 40px`. `minmax(0, 1fr)` thay vì `1fr` để ô co giãn **không bị nội dung đẩy phình** (bản chất `1fr` có min-content, còn `minmax(0, 1fr)` cho phép co về 0).
- **`grid-template-areas`** vẽ sơ đồ bằng chữ: hàng 1 banner trải 3 cột; hàng 2 `menu main qc`; hàng 3 footer trải 3 cột. Mỗi khối con chỉ cần khai báo `grid-area: banner` / `menu` / `main` / `qc` / `footer` là tự vào đúng chỗ — không phải đếm cột dòng như `grid-column: 1 / 2`.
- `overflow: hidden` cắt mọi thứ theo khung.

Banner:

```css
.banner {
  grid-area: banner;
  background-color: var(--banner-red);
  background-image: linear-gradient(90deg, rgba(198,40,40,.88), rgba(142,0,0,.88)), url('../images/Nen_banner.jpg');
  background-size: cover;
  background-position: center;
  color: var(--text-light);
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 0 22px;
}
```

`background-image` xếp **2 lớp chồng nhau**: lớp trên là gradient đỏ trong suốt ~88%, lớp dưới là ảnh nền `Nen_banner.jpg` phủ đầy (`cover`) — kết quả là banner đỏ có họa tiết chìm thay vì đỏ trơn. Flexbox xếp logo + tiêu đề, `gap: 18px`.

Menu, nội dung, quảng cáo, footer lần lượt:

- `.menu`: nền `linear-gradient(180deg, #C62828, #8E0000)`, `overflow-y: auto`; `a { display: block; padding: 13px 16px; border-bottom: 1px solid rgba(255,255,255,.16); transition: ... }`; `a:hover, a.active { background: rgba(0,0,0,.22); color: #FFF176; font-weight: 700; }`.
- `.main-content`: `padding: 22px 28px; overflow-y: auto;` — nội dung dài cuộn **bên trong ô main** chứ không làm phình khung.
- `.sub-links-box`: hộp màu vàng đúng đặc tả `background-color: var(--submenu-bg)` (`#FFE082`), `padding: 12px 16px; border-radius: 6px; margin-bottom: 18px;` bao quanh menu con. Bên trong là `.sub-links ul { display: flex; flex-wrap: wrap; gap: 8px 16px; }` cho menu con nằm ngang, `li::before { content: "\2022"; color: var(--link-orange); }` (ký tự Unicode dấu chấm tròn) chèn bullet màu cam.
- `.qc`: `border-left: 1px solid; padding: 14px 12px; display: flex; flex-direction: column; justify-content: space-between; gap: 14px;` — 2 ô quảng cáo `.ad-item { flex: 1 }` (nút) chia đều chiều cao, ảnh `aspect-ratio: 4/3; object-fit: cover`. Vì là `<button>`, có thêm `font-family: inherit; cursor: pointer;`.
- `.site-footer`: Flexbox `align-items: center; justify-content: center; font-size: 13px;`.
- `.content-section[hidden] { display: none; }` bảo đảm section bị ẩn không chiếm chỗ.

Responsive đổi cả sơ đồ areas:

```css
@media (max-width: 768px) {
  .portal-container {
    min-height: 0;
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

Đây là cái lợi của `grid-template-areas`: trên mobile chỉ cần **vẽ lại sơ đồ thành 1 cột dọc** banner → menu → main → qc → footer, bỏ chiều cao tối thiểu (`min-height: 0`), menu chuyển thành lưới 2 cột ngang (`li { flex: 1 1 50% }`), cột quảng cáo nằm ngang (`flex-direction: row`).

Thông báo toast:

```css
.toast {
  position: fixed;
  left: 50%;
  bottom: 24px;
  transform: translateX(-50%);
  padding: 10px 18px;
  border-radius: 8px;
  background-color: #222222;
  color: #FFFFFF;
}
.toast[hidden] { display: none; }
```

Toast cố định giữa cạnh dưới màn hình, nổi lên trên mọi vùng (z-index 10) để báo khi bấm liên kết con hoặc quảng cáo.

## JavaScript (tóm gọn)

Nội dung 4 trang **không còn nằm dạng chuỗi HTML trong JS** — cả 4 `<section>` đã có sẵn trong `index.html`, JS chỉ ẩn/hiện:

```js
const menuLinks = document.querySelectorAll('.menu li a');
const sections = document.querySelectorAll('.content-section');

menuLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();                          // chặn href="#"
    menuLinks.forEach((item) => item.classList.remove('active'));
    link.classList.add('active');                    // chỉ 1 mục sáng
    const page = link.dataset.page;
    sections.forEach((section) => {
      section.hidden = section.dataset.page !== page; // ẩn hết, chỉ hiện đúng trang
    });
  });
});
```

Bấm menu: chặn nhảy trang, chuyển class `active` sang mục vừa bấm, đọc `data-page` rồi duyệt 4 section — section nào khác `page` thì bật `hidden`, section khớp thì hiện. Cách này không dùng `innerHTML` nên không có nguy cơ XSS và HTML chỉ nằm một chỗ trong `index.html`.

Phần thông báo cho liên kết con và quảng cáo:

```js
function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2500);
}

document.querySelectorAll('.sub-links a').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    showToast(`Đang mở bài tập con: ${link.textContent}`);
  });
});

document.querySelectorAll('.ad-item').forEach((button) => {
  button.addEventListener('click', () => {
    showToast(`Bạn đã chọn ${button.dataset.ad}`);
  });
});
```

Mọi nút bấm đều có phản hồi: liên kết con báo "Đang mở bài tập con: ...", quảng cáo báo "Bạn đã chọn Quảng cáo 1/2"; toast tự ẩn sau 2,5 giây nhờ `setTimeout`, và `clearTimeout` tránh việc bấm liên tiếp làm mất thông báo mới.

## Chốt

Bài 21 trọng tâm là **Grid areas + biến kích thước**, `background-image` nhiều lớp, ẩn/hiện section bằng thuộc tính `hidden` theo `dataset.page` (không dùng `innerHTML`), hộp vàng `#FFE082` cho menu con và toast thông báo đầy đủ. Cảm ơn mọi người.
