# Bài 02 — Banner "Hành trình Trung Hoa"

## Mở đầu

Bài 2 là trang giới thiệu tour Trung Hoa: một khung banner nền vàng gradient, tiêu đề chữ trắng có bóng, ảnh Vạn Lý Trường Thành **nổi bên phải** để chữ chảy vòng quanh ảnh. Không có JS, chỉ HTML và CSS.

## HTML

Trong `<main>` có một `<article class="banner">` gồm:

- `<header><h1>“Bất đáo Trường Thành phi hảo hán”...</h1></header>`
- Ảnh `<img class="anh-noi" src="images/greatwall.jpg" width="260" height="173">` — đặt ngay sau tiêu đề.
- Ba đoạn `<p>` giới thiệu hành trình.

Điểm cần chú ý là ảnh có class `anh-noi` (nghĩa là "ảnh nổi") và nằm giữa nội dung, nhưng nhờ CSS nó sẽ được đẩy sang phải và chữ tự bao quanh.

## CSS (giải thích kỹ)

Biến màu và nền trang:

```css
:root {
  --banner-start: #C9A227;
  --banner-end: #A8861B;
  --text-light: #FFFFFF;
  --shadow-banner: 0 4px 12px rgba(0, 0, 0, 0.2);
  --shadow-title: 1px 1px 3px rgba(0, 0, 0, 0.5);
}
body {
  font-family: "Times New Roman", serif;
  margin: 0;
  padding: 30px;
  background: var(--page-bg);
}
```

Hai biến đầu là hai sắc vàng nâu để làm gradient; hai biến sau là bóng khung và bóng chữ. Body dùng font chữ có chân cho ra chất bài báo, đệm 30px bốn phía.

Khung banner:

```css
.banner {
  max-width: 820px;
  margin: auto;
  padding: 28px 36px;
  background: linear-gradient(160deg, var(--banner-start), var(--banner-end));
  color: var(--text-light);
  box-shadow: var(--shadow-banner);
  overflow: auto;
}
```

- `max-width: 820px` + `margin: auto` căn giữa khung.
- `background: linear-gradient(160deg, ...)` là **nền chuyển sắc** từ vàng sáng sang vàng đậm, góc 160 độ tức gần như chéo từ góc trên trái xuống dưới phải.
- `overflow: auto` cực kỳ quan trọng ở đây — em sẽ nói ở phần ảnh nổi.

Tiêu đề và đoạn văn:

```css
h1 {
  margin-top: 0;
  font-size: 26px;
  text-align: center;
  text-shadow: var(--shadow-title);
}
.banner p {
  text-align: justify;
  line-height: 1.7;
  font-size: 18px;
}
```

- `text-shadow: 1px 1px 3px rgba(0,0,0,0.5)` tạo bóng đen đổ lệch nhẹ giúp chữ trắng nổi trên nền vàng.
- `text-align: justify` căn đều hai bên cho đoạn văn nhìn gọn như tạp chí. `line-height: 1.7` giãn dòng.

Ảnh nổi — phần hay nhất bài:

```css
.anh-noi {
  width: 260px;
  height: auto;
  float: right;
  margin: 0 0 14px 18px;
  border: 3px solid var(--border-light);
  border-radius: 4px;
}
```

- **`float: right`** đẩy ảnh sang phải, các đoạn `<p>` phía sau sẽ tự động chảy vòng qua bên trái ảnh.
- `margin: 0 0 14px 18px` là lề trên 0, phải 0, **dưới 14px, trái 18px** — 18px bên trái để chữ không dính vào ảnh, 14px phía dưới để đoạn chữ ngay dưới không sát.
- `height: auto` giữ đúng tỉ lệ ảnh khi đặt `width`.
- Viền trắng mờ 3px và bo góc 4px tạo khung ảnh nổi bật trên nền vàng.

Và vì ảnh là `float`, nó có thể tràn ra khỏi khung `.banner` nếu khung không "ôm" nổi. `overflow: auto` ở `.banner` giải quyết đúng chuyện đó: nó tạo một **BFC (block formatting context)**, khung sẽ tự tính cả phần ảnh nổi bên trong, trông như clearfix tự động.

Responsive:

```css
@media (max-width: 600px) {
  body { padding: 10px; }
  .banner { padding: 20px; }
  .anh-noi {
    float: none;
    display: block;
    max-width: 100%;
    height: auto;
    margin: 0 auto 16px;
  }
  h1 { font-size: 22px; }
}
```

Trên điện thoại, chữ vòng quanh ảnh sẽ rất hẹp và rối, nên em tắt `float: none`, cho ảnh `display: block` rồi `margin: 0 auto 16px` để ảnh đứng riêng một hàng, căn giữa, phía dưới cách chữ 16px.

## Chốt

Bài này có 3 ý chính: **float + margin** cho ảnh nổi, **overflow: auto** để khung bao được ảnh nổi, và **text-shadow + justify** cho chữ trên nền màu. Cảm ơn mọi người.
