# Bài 01 — Trang thơ "Bốn mùa"

## Mở đầu (nói nhanh)

Bài đầu tiên của em là trang **Bốn mùa** — một bài thơ đặt trong tấm thẻ màu vàng kem, căn giữa màn hình. Bài này chỉ có HTML và CSS, không có JavaScript. Cấu trúc gồm một file `index.html` và một file `css/style.css`.

## HTML (lướt nhanh)

Trong `body` chỉ có duy nhất một thẻ:

- `<article class="poem-card">` — tấm thẻ bao trọn bài thơ.
- Bên trong là `<h1>BỐN MÙA</h1>`.
- 3 đoạn `<p>`: đoạn 1 class `verse-blue`, đoạn 2 class `verse-red`, đoạn 3 `verse-blue`.
- Xuống dòng trong mỗi đoạn dùng thẻ `<br>`, còn giữa các đoạn có 2 thẻ `<hr>` để kẻ đường ngang.

Không dùng thẻ `<br>` để ngắt đoạn mà vẫn tách 3 đoạn thật, việc này giúp CSS căn giữa và tô màu từng đoạn dễ hơn.

## CSS (phần chính — giải thích kỹ)

Mở file CSS, đầu tiên là khối biến màu:

```css
:root {
  --bg-page: #ffffff;
  --bg-article: #FFFDE7;
  --border-article: #9E9E9E;
  --red: #D40000;
  --bg-heading: #FFD9E6;
  --blue: #0033CC;
  --text-dark: #1f2937;
}
```

Em khai báo hết màu vào `:root` để sau này muốn đổi màu chỉ sửa một chỗ. Ví dụ nền thẻ là vàng kem `#FFFDE7`, chữ tiêu đề đỏ `#D40000` trên nền hồng nhạt `#FFD9E6`, thơ màu xanh `#0033CC` hoặc đỏ.

Tiếp theo:

```css
*, *::before, *::after {
  box-sizing: border-box;
}
```

Dòng này áp dụng `box-sizing: border-box` cho mọi thẻ, để khi mình viết `width` thì kích thước đó đã tính luôn padding và border, không bị phình ra ngoài.

```css
body {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0;
  padding: 16px;
  ...
}
```

Đây là cách **căn giữa tấm thẻ theo cả chiều ngang lẫn chiều dọc**: body dùng Flexbox, `justify-content: center` căn ngang, `align-items: center` căn dọc, `min-height: 100vh` cho body cao bằng cả màn hình. Em thêm `padding: 16px` để trên màn hình nhỏ thẻ không dính sát mép. `margin: 0` bỏ khoảng trắng mặc định của body.

Tấm thẻ:

```css
.poem-card {
  width: 640px;
  max-width: 100%;
  padding: 24px;
  background: var(--bg-article);
  border: 1px solid var(--border-article);
  border-radius: 6px;
}
```

- `width: 640px` cố định trên máy tính, nhưng `max-width: 100%` giữ cho thẻ không bao giờ rộng hơn màn hình.
- `padding: 24px` tạo khoảng thở đều bốn bên.
- Nền lấy biến `--bg-article`, viền xám 1px, bo góc 6px.

Tiêu đề:

```css
.poem-card h1 {
  margin: 0 0 16px;
  color: var(--red);
  background: var(--bg-heading);
  text-align: center;
  font-size: 26px;
  padding: 8px 12px;
  border-radius: 4px;
}
```

`margin: 0 0 16px` là bỏ lề trên, lề dưới 16px để cách đoạn thơ đầu. Chữ đỏ trên nền hồng, căn giữa, cỡ 26px, có đệm 8px 12px và bo góc nhẹ — nhìn như một cái nhãn nổi bật.

Đoạn thơ:

```css
.poem-card p {
  margin: 0;
  text-align: center;
  font-style: italic;
  line-height: 1.7;
}
.verse-blue { color: var(--blue); }
.verse-red  { color: var(--red); }
```

Tất cả đoạn thơ đều căn giữa, in nghiêng, `line-height: 1.7` cho các dòng thơ thoáng và dễ đọc. Hai class `verse-blue`, `verse-red` chỉ đơn giản gán màu xanh hoặc đỏ.

Đường kẻ `<hr>`:

```css
.poem-card hr {
  width: 55%;
  margin: 14px auto;
  border: 0;
  border-top: 1px solid var(--blue);
}
```

`<hr>` mặc định của trình duyệt có viền 3D xấu, nên em `border: 0` để xóa hết rồi tự vẽ lại bằng `border-top: 1px solid` màu xanh. `width: 55%` cho đường kẻ ngắn hơn thẻ, `margin: 14px auto` căn giữa nó theo chiều ngang và cách trên dưới 14px.

Cuối cùng là responsive:

```css
@media (max-width: 700px) {
  .poem-card { width: 100%; padding: 16px; }
  .poem-card h1 { font-size: 22px; }
}
```

Dưới 700px thì thẻ chiếm hết chiều ngang, giảm đệm còn 16px và tiêu đề nhỏ lại còn 22px cho vừa điện thoại.

## Chốt

Tóm lại bài này luyện: biến màu CSS, Flexbox căn giữa toàn màn hình, `max-width: 100%` cho co giãn an toàn, reset `<hr>` và media query đơn giản. Cảm ơn mọi người đã nghe.
