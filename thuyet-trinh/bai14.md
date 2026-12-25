# Bài 14 — Trang "6 kỳ quan thiên nhiên Việt Nam"

## Mở đầu

Bài 14 là lưới 6 thẻ kỳ quan Việt Nam (ảnh + tên + mô tả). Điều đặc biệt: trong HTML **không có sẵn 6 thẻ nào**, chỉ có một khung rỗng; toàn bộ 6 thẻ được **JavaScript tạo ra từ mảng dữ liệu** rồi đổ vào trang.

## HTML

```html
<div class="khung-trang">
  <header><h1>6 kỳ quan thiên nhiên Việt Nam</h1></header>
  <p class="dan-nhap">Việt Nam sở hữu nhiều kỳ quan...</p>
  <main>
    <div class="luoi-ky-quan" id="luoi-ky-quan"></div>
  </main>
</div>
<script src="js/script.js"></script>
```

Chỉ cần một `div` rỗng có `id="luoi-ky-quan"` là đủ chỗ cho JS render.

## CSS (giải thích kỹ)

Khung trang:

```css
body {
  margin: 0;
  padding: 24px;
  background-color: var(--bg-page);
  font-family: Arial, sans-serif;
  color: var(--text-color);
  line-height: 1.5;
}
.khung-trang {
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
  background-color: var(--bg-card);
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 8px 24px var(--shadow-color);
}
```

Khung trắng rộng tối đa 960px, bo góc 10px và **`overflow: hidden`** để thanh tiêu đề xanh lá phía trên bị cắt cong theo góc khung.

Tiêu đề và dẫn nhập:

```css
header {
  background-color: var(--primary-green);
  color: var(--accent-yellow);
  text-align: center;
  padding: 18px;
}
.dan-nhap {
  margin: 0;
  padding: 14px 24px;
  color: var(--dark-green);
  font-style: italic;
  text-align: center;
  border-bottom: 1px solid var(--border-intro);
  font-size: 15px;
}
```

Thanh đầu nền xanh lá `#2E7D32`, chữ vàng `#FFEB3B` tương phản mạnh; đoạn dẫn nhập in nghiêng, chữ xanh lá đậm, căn giữa, có đường kẻ dưới mảnh ngăn với lưới.

Lưới kỳ quan:

```css
.luoi-ky-quan {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  padding: 22px 24px 26px;
}
```

Grid 3 cột bằng nhau `repeat(3, 1fr)` → 6 thẻ xếp thành 2 hàng. `gap: 20px` tách thẻ; padding 22px trên, 24px hai bên, 26px dưới.

Thẻ kỳ quan:

```css
.the {
  background-color: var(--bg-card);
  border: 1px solid var(--border-card);
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.the img {
  width: 100%;
  height: 150px;
  object-fit: cover;
  display: block;
  border-bottom: 3px solid var(--primary-green);
}
.the-noi-dung {
  padding: 12px 14px 14px;
  flex: 1;
}
```

- `.the` là Flexbox cột, `overflow: hidden` để ảnh cắt theo góc bo 8px.
- `img` cao cố định 150px, `object-fit: cover` cho mọi ảnh đều khung dù tỉ lệ gốc khác nhau; viền dưới 3px xanh lá tạo đường phân cách màu với phần chữ.
- **`.the-noi-dung { flex: 1 }`**: vì `.the` là flex cột, cho phần nội dung `flex: 1` để nó chiếm hết chiều cao còn lại — nhờ vậy các thẻ trong cùng hàng cao bằng nhau và ảnh luôn bằng nhau.
- Chữ: `h2 { font-size: 16px; color: var(--primary-green); }`, `p { font-size: 13.5px; }`.

Responsive:

```css
@media (max-width: 768px) {
  body { padding: 12px; }
  header h1 { font-size: 21px; }
  .luoi-ky-quan { grid-template-columns: 1fr; padding: 16px; gap: 14px; }
}
```

Dưới 768px lưới gộp còn 1 cột: 6 thẻ xếp dọc, gap 14px.

## JavaScript (tóm gọn)

```js
const danhSachKyQuan = [
  { ten: "1. Vịnh Hạ Long", moTa: "...", anh: "images/1-vinh-ha-long.jpg" },
  ... // tổng cộng 6 object
];
const container = document.getElementById("luoi-ky-quan");
container.innerHTML = danhSachKyQuan
  .map((item) => `
    <article class="the">
      <img src="${item.anh}" alt="${item.ten}">
      <div class="the-noi-dung"><h2>${item.ten}</h2><p>${item.moTa}</p></div>
    </article>`)
  .join("");
```

- `danhSachKyQuan` là mảng 6 object, mỗi object có 3 thuộc tính `ten`, `moTa`, `anh`.
- **`.map()`** duyệt từng item và trả về một chuỗi HTML — dùng template string `` `...${item.ten}...` `` để chèn dữ liệu vào chỗ trống.
- `.map()` trả về **mảng 6 chuỗi**, còn `innerHTML` cần một chuỗi liền, nên `.join("")` nối chúng lại (với chuỗi rỗng làm dấu phân cách).
- Gán vào `container.innerHTML` → trình duyệt phân tích chuỗi và dựng 6 thẻ `<article class="the">`. CSS đã viết sẵn cho class `.the` nên giao diện hiện đúng như xếp tay.

## Chốt

Bài 14 minh họa tư duy **dữ liệu → template → render**: dữ liệu để trong mảng object, HTML sinh ra bằng `map` + `join`, và CSS lo phần trình bày (Grid 3 cột, `object-fit: cover`, `flex: 1`). Cảm ơn mọi người.
