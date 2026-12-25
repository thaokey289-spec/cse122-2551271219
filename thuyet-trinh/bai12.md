# Bài 12 — Ứng dụng In lịch (Ngày – Tháng – Năm)

## Mở đầu

Bài 12 là ứng dụng nhập ngày/tháng/năm rồi in ra tờ lịch gồm năm, tháng, ngày và thứ trong tuần, kèm lời chào theo giờ. Có HTML, CSS và **JavaScript xử lý `Date` + `Intl.DateTimeFormat`**.

## HTML

- `.khung-bai` gồm:
  - `<div class="to-lich" id="ket-qua">` chứa 4 dòng: `.nam#hien-nam`, `.thang#hien-thang`, `.ngay#hien-ngay`, `.thu#hien-thu`.
  - `<p class="chao" id="loi-chao"></p>` — lời chào, để rỗng cho JS điền.
  - `<form id="form-lich">` có 3 `.nhom-input`: mỗi nhóm `<label>` + `<input type="number">` (ngày `min=1 max=31`, tháng `min=1 max=12`, năm `min=1`, đều `required`, có sẵn `value`), cuối cùng là `<button type="submit" class="btn-in-lich">In<br>lịch</button>`.

## CSS (giải thích kỹ)

Body và khung:

```css
body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  font-family: Arial, sans-serif;
  background-image: url("../images/Nen.gif");
  background-repeat: repeat;
}
.khung-bai {
  width: 100%;
  max-width: 440px;
  background-color: var(--bg-card); /* rgba(255,255,255,0.94) */
  border-radius: 10px;
  padding: 22px;
  box-shadow: 0 10px 26px var(--shadow-color);
  text-align: center;
}
```

- `background-image: url("../images/Nen.gif")` + `background-repeat: repeat` lặp nền họa tiết phủ toàn trang. *Ghi chú: trong repo không có file `Nen.gif` nên nền sẽ trắng trơn — lỗi thiếu dữ liệu ảnh, CSS vẫn đúng.*
- Khung giấy trắng hơi trong `rgba(255,255,255,0.94)` rộng tối đa 440px, bo góc, `text-align: center` để mọi thứ bên trong căn giữa.

Tờ lịch:

```css
.to-lich {
  border: 1px solid var(--border-gray);
  background-color: var(--white);
  padding: 20px 16px;
}
.nam  { color: var(--red-color);  font-size: 14px; margin-bottom: 4px; }
.thang{ color: var(--blue-color); font-size: 18px; font-weight: bold; margin-bottom: 6px; }
.ngay { color: var(--red-color);  font-size: 52px; font-weight: bold; line-height: 1.1; margin-bottom: 6px; }
.thu  { color: var(--blue-color); font-size: 18px; font-weight: bold; }
```

- Tờ lịch có viền xám mảnh, nền trắng, đệm trong 20px 16px.
- Thứ tự cỡ chữ tạo điểm nhấn: năm nhỏ 14px đỏ, tháng 18px xanh, **ngày số to 52px** đỏ đậm là nhân vật chính, thứ 18px xanh. Xen kẽ đỏ – xanh cho dễ nhìn. `.ngay` có `line-height: 1.1` để số lớn không kéo quá cao.

Lời chào:

```css
.chao {
  color: var(--red-color);
  font-size: 17px;
  font-style: italic;
  margin: 16px 0;
}
```

Chữ đỏ in nghiêng 17px, cách trên dưới 16px.

Form nhập:

```css
#form-lich {
  border: 2px solid var(--blue-color);
  border-radius: 6px;
  padding: 12px 14px;
  display: flex;
  gap: 12px;
  align-items: flex-end;
  justify-content: center;
  background-color: var(--white);
}
.nhom-input {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  flex: 1;
}
```

- Form là khung viền xanh 2px bo góc, xếp các nhóm **ngang hàng** bằng Flexbox; `align-items: flex-end` canh đáy các nhóm và nút bằng nhau; `gap: 12px`.
- `.nhom-input` xếp nhãn trên – ô nhập dưới (`flex-direction: column`, `gap: 4px`), `flex: 1` để 3 nhóm chia đều chiều ngang.

Ô nhập và nút:

```css
.nhom-input input {
  width: 100%;
  padding: 5px 6px;
  border: 1px solid var(--border-gray);
  border-radius: 3px;
  font-size: 13px;
  text-align: center;
}
.btn-in-lich {
  padding: 8px 14px;
  min-width: 52px;
  background-color: var(--blue-color);
  color: var(--white);
  border: none;
  border-radius: 5px;
  font-weight: bold;
  line-height: 1.25;
  cursor: pointer;
  flex-shrink: 0;
}
.btn-in-lich:hover { opacity: 0.92; }
```

- Ô số nhỏ gọn, viền xám, số căn giữa.
- Nút nền xanh, chữ trắng, `flex-shrink: 0` để nút không bị ép co khi form chật; `min-width: 52px` đủ chỗ cho chữ "In lịch" xuống 2 dòng (nhờ `<br>`). Hover giảm opacity nhẹ.

Responsive:

```css
@media (max-width: 768px) {
  #form-lich { flex-wrap: wrap; }
  .nhom-input { flex: 1 1 70px; }
  .btn-in-lich { width: 100%; }
}
```

Dưới 768px cho form `flex-wrap: wrap` để nút rớt xuống dòng riêng và `width: 100%`; các nhóm `flex: 1 1 70px` — được phép co tới 70px, nếu không đủ chỗ thì xuống dòng.

## JavaScript (tóm gọn)

1. **`capNhatLoiChao()`**: lấy `new Date().getHours()`; trước 12 → "Chào buổi sáng!", trước 18 → "Chào buổi chiều!", còn lại → "Chào buổi tối!", gán vào `#loi-chao`.
2. **`inLich(ngay, thang, nam)`**:
   - Tạo `new Date(nam, thang - 1, ngay)` — nhớ JS đánh số tháng từ 0 nên phải trừ 1.
   - **Kiểm tra ngày hợp lệ** bằng cách so ngược lại: nếu `getFullYear/getMonth/getDate` khác giá trị nhập (ví dụ 31/02 sẽ tự nhảy sang 3/03) thì `alert("Ngày tháng năm không hợp lệ!")` và dừng.
   - `new Intl.DateTimeFormat("vi-VN", { weekday: "long" }).format(date)` trả về "Thứ hai", "Thứ ba"... theo tiếng Việt.
   - Ghi năm, "Tháng " + tháng, ngày, thứ vào 4 phần tử.
3. Bắt sự kiện `submit` của `#form-lich`: `event.preventDefault()` chặn tải lại trang, đọc 3 input bằng `parseInt(..., 10)`, gọi `inLich`.
4. Cuối file gọi `capNhatLoiChao()` và `inLich(24, 12, 2026)` để hiển thị sẵn ngày mặc định khi mở trang.

## Chốt

Bài 12 kết hợp: Flexbox cho khung và form, CSS riêng cho tờ lịch, và JS dùng `Date` + `Intl` để kiểm tra ngày hợp lệ và lấy thứ tiếng Việt. Cảm ơn mọi người.
