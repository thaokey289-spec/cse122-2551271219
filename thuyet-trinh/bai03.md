# Bài 03 — Bài viết "Vịnh Hạ Long"

## Mở đầu

Bài 3 là trang bài viết về Vịnh Hạ Long. Điểm nhấn là **chữ cái đầu lớn** (drop cap), ảnh nổi bên phải có chú thích, nền trang gradient xanh biển và có hỗ trợ dark mode. Thuần HTML + CSS.

## HTML

Trong `<article class="bai-viet">`:

- `<h1>Vịnh Hạ Long – Kỳ quan thiên nhiên thế giới</h1>`
- `<p class="sapo">...` — đoạn mở đầu (sapo) ngắn, sẽ được tô nền xanh đậm.
- `<figure class="anh-noi">` gồm `<img>` ảnh Vịnh Hạ Long và `<figcaption>` chú thích "Vịnh Hạ Long nhìn từ đảo Titop".
- Hai đoạn `<p class="than-bai">` — thân bài, sẽ có chữ cái đầu to.

Dùng `<figure>` + `<figcaption>` là cách chuẩn để ảnh đi kèm lời chú thích.

## CSS (giải thích kỹ)

Body:

```css
body {
  margin: 0;
  min-height: 100vh;
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(180deg, var(--sky-light), var(--ocean-deep));
  font-family: Georgia, "Times New Roman", serif;
  color: var(--text-dark);
}
```

- `background: linear-gradient(180deg, #7ec8e3, #0a5c8a)` chuyển từ xanh trời nhạt trên xuống xanh biển đậm dưới, tạo cảm giác mặt biển. Góc 180deg là chảy từ trên xuống.
- Flexbox căn giữa bài viết cả hai chiều, `min-height: 100vh` để nền phủ kín màn hình.
- Font Georgia có chân cho cảm giác văn xuôi.

Thẻ bài viết:

```css
.bai-viet {
  width: 820px;
  max-width: 100%;
  padding: 28px;
  background: var(--card-bg); /* rgba(255,255,255,0.95) */
  border-radius: 10px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
}
```

Nền trắng hơi trong suốt `rgba(255,255,255,0.95)` cho phép phảng phất nền xanh phía sau. Bóng đổ lớn `0 10px 30px` tạo chiều sâu, bo góc 10px.

Sapo:

```css
.sapo {
  margin: 0 0 20px 0;
  background: var(--navy-dark);
  color: var(--text-light);
  font-style: italic;
  padding: 14px 18px;
  border-radius: 6px;
}
```

Đoạn sapo được đóng khung như một hộp: nền xanh navy `#0b3d5c`, chữ trắng in nghiêng, đệm trong 14px 18px, bo góc 6px.

Drop cap — kỹ thuật đáng chú ý nhất:

```css
.than-bai::first-letter {
  float: left;
  font-size: 3rem;
  font-weight: bold;
  color: var(--navy-dark);
  line-height: 0.85;
  padding: 0.1rem 0.4rem 0 0;
}
```

Pseudo-element `::first-letter` chọn đúng chữ cái đầu tiên của mỗi đoạn `.than-bai`:
- `font-size: 3rem` phóng to gấp mấy lần chữ thường.
- **`float: left`** là mấu chốt: chữ cái nổi sang trái, các dòng chữ phía sau tự chảy vòng bên phải nó → thành chữ cái đầu kiểu báo giấy.
- `font-weight: bold`, màu xanh navy đồng bộ với sapo.
- `line-height: 0.85` hạ thấp chiều cao dòng của riêng chữ cái đó xuống cho khít, tránh đẩy các dòng xung quanh quá xa.
- `padding: 0.1rem 0.4rem 0 0` đẩy chữ sang phải 0.4rem để không dính vào cạnh chữ bên cạnh.

Ảnh nổi:

```css
.anh-noi {
  float: right;
  width: 300px;
  max-width: 100%;
  margin: 0 0 12px 20px;
}
.anh-noi img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 6px;
}
.anh-noi figcaption {
  margin-top: 6px;
  font-size: 0.875rem;
  font-style: italic;
  text-align: center;
  opacity: 0.85;
}
```

- `.anh-noi` dùng `float: right` để cả cụm ảnh + chú thích nổi bên phải thân bài.
- Ảnh `width: 100%; height: auto` => lấp đầy 300px của figure, `display: block` để bỏ khoảng trống mặc định dưới ảnh, bo góc 6px.
- `figcaption` chữ nhỏ 0.875rem, nghiêng, căn giữa, `opacity: 0.85` cho hơi mờ.

Hai media query ở cuối:

```css
@media (prefers-color-scheme: dark) {
  .bai-viet { background: #10202b; color: #e6eef3; }
  h1, .than-bai::first-letter { color: var(--sky-light); }
}
@media (max-width: 640px) {
  body { padding: 12px; }
  .bai-viet { padding: 18px; }
  .anh-noi { float: none; width: 100%; margin: 0 0 16px 0; }
}
```

- `prefers-color-scheme: dark` áp dụng khi máy người dùng đang ở chế độ tối: thẻ đổi nền xanh đen `#10202b`, chữ sáng `#e6eef3`, tiêu đề và chữ cái đầu đổi sang xanh trời nhạt cho đủ tương phản.
- Dưới 640px: ảnh nổi tắt float, chiếm 100% ngang, nằm riêng trên đầu thân bài; đệm thẻ giảm còn 18px.

## Chốt

Bài này gom lại: `::first-letter` + `float: left` để làm drop cap, `figure`/`figcaption` cho ảnh có chú thích, body Flexbox trên nền gradient, và hai câu lệnh media query cho dark mode và mobile. Cảm ơn mọi người.
