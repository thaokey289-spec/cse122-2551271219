# Bài 20 — Phòng thí nghiệm hiệu ứng ảnh CSS3 & SVG Filter

## Mở đầu

Bài 20 là trang trưng bày ảnh hoa hồng với **13 hiệu ứng** bấm nút để đổi: Gray, Xray, Invert, lật ngang/dọc, các loại bóng đổ, Blur, Wave, Mask, Alpha. Nền tối, dòng chữ trang trí vàng gradient. Đây là bài CSS "nặng" nhất về `filter` và có một chút JS chỉ để đổi class.

## HTML

- Đầu `<body>` có một khối SVG **vô hình** định nghĩa bộ lọc sóng:

```html
<svg class="bo-loc-svg" aria-hidden="true">
  <defs>
    <filter id="song">
      <feTurbulence type="turbulence" baseFrequency="0.02 0.06" numOctaves="2" seed="3" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="14" xChannelSelector="R" yChannelSelector="G" />
    </filter>
  </defs>
</svg>
```

`feTurbulence` tạo nhiễu loạn (như mây khói), `feDisplacementMap` dùng nhiễu đó để **dịch chuyển điểm ảnh** làm hình bị uốn cong theo sóng. Bộ lọc có `id="song"` để CSS gọi bằng `url(#song)`.

- `<main class="container">`: `h1.sr-only`, `<section class="khung-anh">` chứa `<img id="anh-hieu-ung" class="fx-gray">` và `<p class="chu-nghe-thuat">Special For You</p>`.
- `<nav class="thanh-nut">` có 13 nút:

```html
<button type="button" class="btn active" data-fx="fx-gray" aria-pressed="true">Gray</button>
<button type="button" class="btn" data-fx="fx-xray" aria-pressed="false">Xray</button>
...
```

Nút mang `data-fx` là tên class hiệu ứng; nút đầu đang `active` + `aria-pressed="true"`.

## CSS (giải thích kỹ)

Ẩn SVG nhưng vẫn dùng được:

```css
.bo-loc-svg {
  position: absolute;
  width: 0;
  height: 0;
}
```

Không dùng `display: none` vì bộ lọc trong đó sẽ không hoạt động; thay vào đó ép kích thước 0 và absolute để nó biến mất khỏi bố cục mà vẫn được trình duyệt nạp.

Khung ảnh:

```css
.khung-anh {
  width: 480px;
  max-width: 100%;
  min-height: 110px;
  background-color: var(--card-bg);
  border-radius: 12px;
  padding: 18px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
}
.khung-anh img {
  width: 100%;
  max-width: 240px;
  height: auto;
  display: block;
  transition: filter 0.35s ease, transform 0.35s ease;
}
```

Khung là Flexbox cột căn giữa; ảnh tối đa 240px; **`transition: filter 0.35s, transform 0.35s`** khiến mọi hiệu ứng lọc/lật đổi từ từ trong 0.35 giây thay vì nhảy đột ngột.

Chữ trang trí vàng gradient:

```css
.chu-nghe-thuat {
  font-family: Georgia, serif;
  font-size: 26px;
  font-style: italic;
  font-weight: bold;
  background: linear-gradient(90deg, var(--gold-1), var(--gold-2), var(--gold-3), var(--gold-4));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
}
```

Đây là kỹ thuật **chữ gradient**: đặt nền gradient lên cả hộp chữ, rồi dùng **`background-clip: text`** (kèm tiền tố `-webkit-` cho Safari) cắt nền chỉ còn hiển thị bên trong nét chữ. Sau đó đặt `color: transparent` (và `-webkit-text-fill-color: transparent`) để màu chữ gốc biến mất, chỉ còn gradient lộ ra — chữ vàng óng ảo diệu.

Các nút:

```css
.btn {
  background-color: var(--btn-bg);
  color: var(--btn-text);
  border: 1px solid var(--btn-border);
  border-radius: 8px;
  padding: 10px 22px;
  font-size: 14px;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}
.btn:hover { background-color: var(--btn-hover); }
.btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.btn.active { background-color: var(--accent); border-color: var(--accent); color: #ffffff; }
```

Nút tối màu, hover sáng nhẹ; `:focus-visible` viền xanh cho bàn phím; **`.active`** nền xanh dương chữ trắng đánh dấu hiệu ứng đang chọn.

Các class hiệu ứng (gắn lên ảnh):

```css
.fx-gray { filter: grayscale(1) invert(0) blur(0px) opacity(1) drop-shadow(0 0 0 rgba(0,0,0,0)); }
.fx-xray { filter: grayscale(1) invert(1) ...; }
.fx-invert { filter: grayscale(0) invert(1) ...; }
.fx-fliph { transform: scaleX(-1); }
.fx-flipv { transform: scaleY(-1); }
.fx-glow { filter: ... drop-shadow(0 0 12px rgba(255, 215, 0, 0.9)); }
.fx-shadow { filter: ... drop-shadow(4px 4px 6px rgba(0, 0, 0, 0.75)); }
.fx-bold-shadow { filter: ... drop-shadow(8px 8px 4px rgba(0, 0, 0, 0.95)); }
.fx-dropshadow { filter: ... drop-shadow(6px 6px 10px rgba(13, 110, 253, 0.75)); }
.fx-blur { filter: ... blur(3px) ...; }
.fx-wave { filter: url(#song); }
.fx-mask {
  -webkit-mask-image: radial-gradient(circle, #000000 52%, transparent 78%);
  mask-image: radial-gradient(circle, #000000 52%, transparent 78%);
}
.fx-alpha { filter: ... opacity(0.4) ...; }
```

Nói kỹ vài cái:
- **`filter`** nhận nhiều hàm cách nhau dấu cách, xử lý nối tiếp: `grayscale(1)` đen trắng; `invert(1)` đảo màu; **`grayscale(1) invert(1)`** cho ra hiệu ứng X-ray âm bản; `blur(3px)` làm mờ; `opacity(0.4)` mờ trong; `drop-shadow(x y blur màu)` tạo bóng **bám theo hình dạng ảnh** (khác `box-shadow` bóng hộp chữ nhật).
- `fx-fliph` / `fx-flipv` dùng `transform: scaleX(-1)` / `scaleY(-1)` — hệ số âm để lật ảnh theo trục ngang/dọc.
- `fx-wave` gọi bộ lọc SVG bên trên bằng **`filter: url(#song)`**.
- `fx-mask` dùng **`mask-image`** với `radial-gradient`: tâm đen đặc tới 52% (hiện ảnh), chuyển dần sang trong suốt ở 78% → ảnh hiện trong vòng tròn, mờ viền.
- Em lặp lại các hàm "trung tính" trong từng class để khi đổi class ảnh luôn nhận bộ lọc đầy đủ, không sót hiệu ứng cũ.

Cuối file:

```css
@media (prefers-reduced-motion: reduce) {
  .khung-anh img { transition: none; }
}
@media (max-width: 600px) {
  .chu-nghe-thuat { font-size: 22px; }
  .btn { padding: 8px 14px; font-size: 13px; }
}
```

## JavaScript (rất gọn)

```js
const buttons = document.querySelectorAll(".thanh-nut .btn");
const targetImg = document.getElementById("anh-hieu-ung");
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-pressed", "false");
      targetImg.classList.remove(b.dataset.fx);
    });
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");
    targetImg.classList.add(btn.dataset.fx);
  });
});
```

Khi bấm một nút: vòng lặp đầu **quét tất cả nút** để xoá `active`, hạ `aria-pressed`, và gỡ hết class hiệu ứng (đọc `b.dataset.fx`) khỏi ảnh; sau đó nút vừa bấm được gắn `active`, `aria-pressed="true"`, và ảnh được thêm đúng `dataset.fx`. Luôn chỉ có một hiệu ứng tồn tại tại một thời điểm.

## Chốt

Bài 20 cho thấy sức mạnh của `filter` (grayscale, invert, blur, opacity, drop-shadow), `transform: scale` âm để lật, `mask-image`, SVG filter `url(#song)`, chữ gradient `background-clip: text`, và JS chỉ cần quản lý việc thêm/xoá class. Cảm ơn mọi người.
