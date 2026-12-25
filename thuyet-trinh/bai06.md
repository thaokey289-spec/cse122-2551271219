# Bài 06 — Trang "Các món ngon Hà Nội"

## Mở đầu

Bài 6 là trang liệt kê 8 món ngon Hà Nội: bên trái là ảnh minh họa, bên phải là **bảng** danh sách món ăn có hàng kẻ sọc (zebra). Thuần HTML + CSS.

## HTML

- `<header><h1>Các món ngon Hà Nội</h1></header>`
- `<main><section class="bo-cuc">` gồm:
  - `<img src="images/Bat.gif" width="220" height="220">`
  - `<table>`:
    - `<thead>` với 1 hàng gồm `<th>STT</th><th>Tên món ăn</th>`.
    - `<tbody>` gồm 8 hàng `<tr>`, mỗi hàng 2 `<td>`: số thứ tự và tên món.

Dùng `<thead>`/`<tbody>` để tách phần đầu bảng và phần thân, tiện cho CSS tô kiểu khác nhau.

## CSS (giải thích kỹ)

Biến màu:

```css
:root {
  --primary: #E65100;
  --bg: #FAF3E0;
  --surface: #FFFFFF;
  --row-even: #FDF8EF;
  --border: #E0D6C2;
}
```

Tone cam `#E65100` cho tiêu đề và hàng đầu bảng, nền kem nhạt, hàng chẵn `--row-even` gần trắng ngà.

Body và tiêu đề:

```css
body {
  background: var(--bg);
  max-width: 900px;
  margin: 20px auto;
  padding: 0 16px;
  font-family: "Times New Roman", serif;
}
h1 {
  color: var(--primary);
  font-size: 26px;
  text-align: center;
  margin: 0 0 20px;
}
```

Bố cục ảnh + bảng:

```css
.bo-cuc {
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 24px;
  align-items: start;
}
.bo-cuc img { display: block; width: 100%; height: auto; }
```

Lặp lại công thức của bài 5: Grid 2 cột `220px 1fr`, cột ảnh cố định bằng chiều rộng ảnh, cột bảng chiếm phần còn lại; `gap: 24px` tách hai cột; `align-items: start` giữ ảnh ở mép trên. Ảnh `width: 100%` lấp đúng ô 220px.

Bảng — phần chính:

```css
table {
  width: 100%;
  background: var(--surface);
  border-collapse: collapse;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
}
```

- `width: 100%` cho bảng chiếm hết cột phải.
- **`border-collapse: collapse`** gộp viền các ô dính liền thành một đường mảnh thay vì mỗi ô một viền kép — bắt buộc phải có khi kẻ bảng.
- `box-shadow` tạo bóng mềm cho cả bảng.

Hàng tiêu đề:

```css
thead th {
  background: var(--primary);
  color: var(--surface);
  font-weight: bold;
  text-align: left;
  padding: 9px 12px;
}
th:first-child,
td:first-child {
  width: 60px;
  text-align: center;
}
```

- Hàng đầu nền cam, chữ trắng, in đậm, căn trái, đệm 9px 12px.
- Selector `th:first-child, td:first-child` áp dụng cho **cột đầu tiên** (cả tiêu đề và dữ liệu): rộng đúng 60px cho vừa số "1..8" và căn giữa. Các cột còn lại để tự nhiên.

Các ô dữ liệu và kẻ sọc:

```css
td {
  padding: 9px 12px;
  border-bottom: 1px solid var(--border);
}
tbody tr:nth-child(odd)  { background: var(--surface); }
tbody tr:nth-child(even) { background: var(--row-even); }
```

- Mỗi ô có đệm 9px 12px và đường kẻ dưới màu be.
- **`tbody tr:nth-child(even)`** chọn các hàng **chẵn** trong phần thân (hàng 2, 4, 6, 8) tô nền kem; hàng lẻ `odd` nền trắng. Kết quả là bảng kẻ sọc ngựa vằn giúp mắt dò đúng hàng. Em giới hạn trong `tbody` để không ảnh hưởng hàng tiêu đề ở `thead`.

Responsive:

```css
@media (max-width: 640px) {
  .bo-cuc { grid-template-columns: 1fr; gap: 16px; }
  .bo-cuc img { max-width: 220px; margin: 0 auto; }
}
```

Dưới 640px, Grid gộp một cột: ảnh lên trên (giới hạn 220px, căn giữa), bảng xuống dưới chiếm hết chiều ngang.

## Chốt

Ý chính bài 6: Grid 2 cột như bài 5, và phần bảng gồm `border-collapse: collapse`, `nth-child(odd/even)` cho zebra, `:first-child` chỉnh riêng cột STT. Cảm ơn mọi người.
