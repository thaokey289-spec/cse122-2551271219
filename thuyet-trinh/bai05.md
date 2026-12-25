# Bài 05 — Trang "Công ty Hoa tươi Nhân Ái"

## Mở đầu

Bài 5 là trang giới thiệu công ty hoa tươi, bố cục **2 cột bằng CSS Grid**: cột trái là ảnh hoa hồng, cột phải là nội dung gồm giới thiệu, liên hệ và dòng bản quyền. Có dark mode. Thuần HTML + CSS.

## HTML

- `.khung-trang` bọc toàn bộ; bên trong có `<header><h1>Công ty Hoa tươi Nhân Ái</h1></header>`.
- `<main class="bo-cuc-2-cot">` gồm:
  - `<figure class="cot-anh"><img src="images/Rose.gif" width="220" height="220"></figure>`
  - `<div class="cot-noi-dung">` chứa 2 `<section>` (mỗi section có `<h2 class="nhan-muc">`, id để liên kết), một `<ul class="ds-vuong">` (danh sách vuông) và một `<ul class="ds-tron">` (danh sách tròn), cuối cùng là `<footer><p class="ban-quyen">...</p></footer>`.

## CSS (giải thích kỹ)

Biến màu — chú ý cặp màu hồng:

```css
:root {
  --primary-pink: #C2185B;
  --badge-pink: #FFC0CB;
  --badge-text: #000000;
  --copyright-blue: #0000EE;
  --border-color: #e5e7eb;
}
```

`--primary-pink` là hồng đậm cho chữ tiêu đề, còn `--badge-pink` hồng nhạt làm nền nhãn mục, chữ đen.

Khung và tiêu đề:

```css
body {
  font-family: "Times New Roman", serif;
  margin: 20px auto;
  padding: 0 16px;
}
.khung-trang {
  max-width: 800px;
  margin: 0 auto;
}
header h1 {
  color: var(--primary-pink);
  font-size: 2.6rem;
  text-align: center;
  margin: 0 0 22px;
}
```

`header h1` dùng đơn vị `rem` (2.6 lần cỡ chữ gốc) cho tiêu đề lớn, màu hồng đậm, căn giữa.

Bố cục 2 cột — trái tim bài này:

```css
.bo-cuc-2-cot {
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 24px;
  align-items: start;
}
```

- `display: grid` bật Grid.
- `grid-template-columns: 220px 1fr` khai báo 2 cột: cột ảnh cố định đúng **220px** (bằng width ảnh), cột nội dung **`1fr`** chiếm hết phần còn lại.
- `gap: 24px` là khoảng cách giữa hai cột — đây là ưu điểm của Grid so với float, không cần margin lắt nhắt.
- `align-items: start` căn các cột về mép trên, để cột chữ dài không kéo giãn cột ảnh.

Ảnh:

```css
.cot-anh { margin: 0; }
.cot-anh img { display: block; width: 100%; height: auto; }
```

`<figure>` mặc định có margin, nên em đặt `margin: 0` để nó khít cột. Ảnh `width: 100%` lấp đầy cột 220px; `height: auto` giữ tỉ lệ vuông; `display: block` bỏ khoảng hở inline.

Nhãn mục (badge):

```css
.nhan-muc {
  display: inline-block;
  background: var(--badge-pink);
  color: var(--badge-text);
  font-size: 1rem;
  font-weight: bold;
  padding: 4px 10px;
  margin: 0;
}
```

- `display: inline-block` cực kỳ quan trọng: `<h2>` vốn là khối nên nền hồng sẽ kéo dài hết dòng; đổi sang inline-block thì hộp hồng co lại **vừa đúng độ dài chữ** "1. Giới thiệu", trông như một nhãn dán. Nhờ vậy chiều rộng nền tự theo chữ, không cần đo.
- Đệm 4px 10px cho chữ có khoảng thở, `margin: 0` bỏ lề trên dưới.

Danh sách:

```css
.ds-vuong,
.ds-tron {
  line-height: 1.9;
  margin: 8px 0 18px;
  padding-left: 22px;
}
.ds-vuong { list-style-type: square; }
.ds-tron  { list-style-type: circle; }
```

Hai danh sách khác nhau ở kiểu dấu đầu dòng: **danh sách vuông** (`square`) cho phần giới thiệu, **danh sách tròn rỗng** (`circle`) cho phần liên hệ. `padding-left: 22px` tạo chỗ cho dấu đầu dòng không bị cắt, `line-height: 1.9` giãn các dòng.

Bản quyền:

```css
.ban-quyen {
  color: var(--copyright-blue);
  text-decoration: underline;
  text-align: center;
  margin: 16px 0 0;
}
```

Màu xanh link `#0000EE`, gạch chân, căn giữa — nhìn giống một dòng bản quyền có thể bấm.

Dark mode và responsive:

```css
@media (prefers-color-scheme: dark) {
  :root {
    --bg-page: #111827; --bg-card: #1f2937;
    --text-main: #f3f4f6; --badge-text: #111827;
    --copyright-blue: #93c5fd;
  }
  .khung-trang { padding: 20px; border: 1px solid var(--border-color); border-radius: 8px; }
}
@media (max-width: 640px) {
  .bo-cuc-2-cot { grid-template-columns: 1fr; gap: 16px; }
  .cot-anh img { max-width: 220px; margin: 0 auto; }
  header h1 { font-size: 2rem; }
}
```

- Ở dark mode, em ghi đè lại biến trong `:root` (nền tối, chữ sáng, màu xanh link sáng hơn `#93c5fd`), kèm viền bo góc cho khung.
- Dưới 640px: 2 cột gộp thành 1 cột (`grid-template-columns: 1fr`), ảnh giữ tối đa 220px và căn giữa.

## Chốt

Bài này chủ yếu luyện **CSS Grid 2 cột**, `inline-block` cho nhãn tiêu đề, `list-style-type` cho dấu đầu dòng, cùng dark mode bằng cách ghi đè biến. Cảm ơn mọi người.
