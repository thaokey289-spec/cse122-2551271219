# Bài 13 — Đồng hồ số điện tử thời gian thực

## Mở đầu

Bài 13 là đồng hồ số hiển thị giờ: phút : giây bằng các ảnh chữ số, dấu hai chấm nhấp nháy, phía dưới là lời chào theo giờ. Bài có đủ 4 phần: HTML (`index.html`), CSS (`css/style.css`), JavaScript (`js/script.js`) và bộ ảnh số trong `images/` (`00.gif`–`09.gif`, `haicham.gif`).

## HTML

- `<main class="wrapper">` chứa 2 khối `<section>`:
  - `<section class="dong-ho" id="dong-ho" aria-label="Đồng hồ số">` gồm **8 ảnh**, mỗi ảnh có `width="16" height="21"` đúng kích thước GIF và `alt` mô tả ngữ cảnh:
    - Giờ: `#gio-chuc` (alt "Chữ số hàng chục của giờ"), `#gio-dv` (alt "Chữ số hàng đơn vị của giờ")
    - Dấu hai chấm `<img class="dau-hai-cham" src="images/haicham.gif" alt="Dấu hai chấm phân tách giờ, phút và giây">`
    - Phút: `#phut-chuc`, `#phut-dv` (alt tương tự cho phút)
    - Dấu hai chấm thứ hai
    - Giây: `#giay-chuc`, `#giay-dv` (alt tương tự cho giây)
    - Các ảnh số ban đầu đều `src="images/00.gif"` — chờ JS thay ảnh.
  - `<section class="khung-chao" aria-live="polite"><p id="loi-chao">Chào buổi sáng!</p></section>`

Hai chấm giữa là ảnh tĩnh, không có id vì không cần JS đổi. `<script src="js/script.js" defer></script>` tải script bất đồng bộ và chạy sau khi HTML được phân tích.

## CSS (giải thích kỹ)

Body và wrapper:

```css
body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background-color: var(--bg-page);
  font-family: "Times New Roman", Times, serif;
}
.wrapper {
  width: 100%;
  max-width: 640px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
```

Body căn giữa khung bằng Flexbox; `.wrapper` xếp dọc 2 khối (đồng hồ + lời chào) cách nhau 24px.

Khối đồng hồ:

```css
.dong-ho {
  width: 100%;
  min-height: 180px;
  background-color: var(--bg-clock); /* #000000 */
  padding: 36px 28px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  box-shadow: 0 6px 18px var(--shadow-color);
}
.dong-ho img {
  height: 82px;
  width: auto;
  display: block;
}
```

- Nền đen, bo góc 10px, `min-height: 180px` giữ khối luôn đủ cao, bóng nhẹ.
- Flexbox căn giữa 8 ảnh **cả ngang lẫn dọc**: `justify-content: center` cho hàng ảnh nằm giữa, `align-items: center` cho các ảnh cao thấp khác nhau vẫn thẳng trục giữa.
- `gap: 10px` tách mỗi ảnh số 10px.
- Ảnh số có `height: 82px; width: auto` — cố định chiều cao, chiều rộng tự theo tỉ lệ ảnh để không méo.

Dấu hai chấm nhấp nháy — phần hay nhất bài:

```css
.dong-ho .dau-hai-cham {
  height: 62px;
  animation: nhap-nhay 1s steps(2, start) infinite;
}
@keyframes nhap-nhay {
  to { visibility: hidden; }
}
```

- Dấu `:` thấp hơn số (62px so với 82px) cho cân với thân số.
- `animation` gọi keyframe `nhap-nhay`, thời lượng **1s** (mỗi chu kỳ đúng 1 giây — khớp nhịp đồng hồ), lặp vô hạn (`infinite`).
- Keyframe chỉ có trạng thái `to { visibility: hidden; }`: từ đầu chu kỳ dấu hiện, cuối chu kỳ dấu ẩn.
- **`steps(2, start)`** là mấu chốt: thay vì mờ dần mượt, animation bị chia thành 2 bước rời rạc và lấy giá trị ngay đầu bước (`start`), nên dấu chỉ có 2 trạng thái hiện – ẩn, nhảy cái bụp đúng kiểu đồng hồ điện tử nháy mỗi giây, chứ không phải fade. Nếu để mặc định `ease` thì dấu sẽ mờ dần trông không giống đồng hồ.

Khối lời chào:

```css
.khung-chao {
  width: 100%;
  min-height: 120px;
  background-color: var(--bg-chao);
  border: 1px solid var(--border-chao);
  padding: 30px 24px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  box-shadow: 0 6px 18px var(--shadow-color);
}
#loi-chao {
  margin: 0;
  color: var(--text-red); /* #c62828 */
  font-size: 46px;
  font-weight: bold;
  letter-spacing: 0.5px;
}
```

Khối nền trắng `--bg-chao: #ffffff` viền mảnh, bo góc giống đồng hồ, Flexbox căn giữa dòng chữ; chữ đỏ `#c62828` 46px đậm, giãn ký tự nhẹ.

Responsive:

```css
@media (max-width: 768px) {
  .wrapper { gap: 16px; }
  .dong-ho { min-height: 120px; padding: 20px 12px; gap: 4px; }
  .dong-ho img { height: 46px; }
  .dong-ho .dau-hai-cham { height: 36px; }
  .khung-chao { min-height: 90px; padding: 20px 14px; }
  #loi-chao { font-size: 32px; }
}
```

Dưới 768px mọi kích thước thu nhỏ theo tỉ lệ: ảnh số còn 46px, hai chấm 36px, chữ chào 32px, gap hẹp còn 4px cho vừa màn hình điện thoại.

## JavaScript

Toàn bộ nằm trong `js/script.js`, nạp ở cuối `<body>`:

```js
const layTenAnhSo = (chuSo) => "images/0" + chuSo + ".gif";

const capNhat = () => {
  const bayGio = new Date();
  const gio = bayGio.getHours();
  const phut = bayGio.getMinutes();
  const giay = bayGio.getSeconds();

  document.getElementById("gio-chuc").src = layTenAnhSo(Math.floor(gio / 10));
  document.getElementById("gio-dv").src = layTenAnhSo(gio % 10);
  document.getElementById("phut-chuc").src = layTenAnhSo(Math.floor(phut / 10));
  document.getElementById("phut-dv").src = layTenAnhSo(phut % 10);
  document.getElementById("giay-chuc").src = layTenAnhSo(Math.floor(giay / 10));
  document.getElementById("giay-dv").src = layTenAnhSo(giay % 10);

  document
    .getElementById("dong-ho")
    .setAttribute("aria-label", "Đồng hồ số chỉ " + gio + " giờ " + phut + " phút " + giay + " giây");

  const elLoiChao = document.getElementById("loi-chao");
  if (gio < 12) {
    elLoiChao.textContent = "Chào buổi sáng!";
  } else if (gio < 18) {
    elLoiChao.textContent = "Chào buổi chiều!";
  } else {
    elLoiChao.textContent = "Chào buổi tối!";
  }
};

capNhat();
setInterval(capNhat, 1000);
```

- `layTenAnhSo` (arrow function) chỉ ghép chuỗi `"images/0" + chuSo + ".gif"` — vì chữ số chỉ từ 0 đến 9 nên luôn thành `00.gif` đến `09.gif`.
- `capNhat` (arrow function) lấy giờ, phút, giây từ `new Date()`. Mỗi giá trị tách thành 2 chữ số: `Math.floor(x / 10)` cho hàng chục, `x % 10` cho hàng đơn vị — ví dụ 09:05:42 thì giờ là `0` và `9`, phút là `0` và `5`, giây là `4` và `2`.
- Gán `src` cho 6 ảnh theo 6 id đã đặt trong HTML; trình duyệt tự tải ảnh mới đúng chữ số.
- Cập nhật `aria-label` của `#dong-ho` mô tả giờ hiện tại cho trình đọc màn hình.
- `#loi-chao` đổi theo khung giờ: trước 12h "Chào buổi sáng!", 12h–17h59 "Chào buổi chiều!", từ 18h "Chào buổi tối!".
- Gọi `capNhat()` một lần ngay khi tải trang để không bị chờ 1 giây đầu, sau đó `setInterval(capNhat, 1000)` cập nhật mỗi giây — khớp đúng nhịp `1s` của animation dấu hai chấm bên CSS.

## Chốt

Bài 13 hay ở chỗ: Flexbox căn giữa dãy ảnh đồng hồ, `@keyframes` + **`steps(2, start)`** để dấu hai chấm nháy giật theo nhịp 1 giây, và tư duy đổi `src` ảnh số bằng JS kết hợp HTML semantic, ARIA. Cảm ơn mọi người.
