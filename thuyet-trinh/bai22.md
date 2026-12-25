# Bài 22 — Chế độ Tối / Sáng (Dark / Light Mode)

## Mở đầu

Bài 22 là trang chuyển đổi giao diện Sáng – Tối. Ý tưởng chính: mọi màu khai báo trong biến CSS ở `:root` (sáng); khi `<body>` có class `.toi` thì bộ biến **bị ghi đè** sang màu tối. Nút gạt bên phải chỉ cần bật/tắt class đó, mọi thứ tự đổi màu kèm transition mượt.

## HTML

- `<body class="toi">` — mặc định mở ở chế độ TỐI. Class `toi` chính là công tắc.
- `<div class="khung">`:
  - `<header class="thanh-dau">`: `<h1>Chế độ Tối / Sáng</h1>` và nút:
    ```html
    <button type="button" class="cong-gat" id="cong-gat" aria-label="Chuyển đổi chế độ Sáng Tối" aria-pressed="true">
      <span class="nut-tron"></span>
    </button>
    ```
    Nút có `aria-label` mô tả chức năng và `aria-pressed="true"` (đang bật – đang tối); bên trong là `<span class="nut-tron">` sẽ trượt qua lại.
  - `<main class="danh-sach">`: 3 `<section class="the">`, mỗi thẻ có `<h2>` và `<p>` có thẻ `<code>` nhắc tới `:root`, `.toi`, `transition`.
  - `<p class="trang-thai" id="trang-thai">Đây là giao diện ở chế độ TỐI (đang bật).</p>`

## CSS (giải thích kỹ)

Hai bộ biến — mấu chốt toàn bài:

```css
:root {
  --nen: #ffffff;
  --chu: #0f172a;
  --the: #f1f5f9;
  --vien: #e2e8f0;
  --nhan: #2563eb;
}
body.toi {
  --nen: #0f172a;
  --chu: #e2e8f0;
  --the: #1e293b;
  --vien: #334155;
  --nhan: #60a5fa;
}
```

- `:root` là chế độ sáng: nền trắng, chữ xanh đen, thẻ xám nhạt, viền xám, màu nhấn xanh dương.
- `body.toi` có **độ ưu tiên cao hơn** `:root`, nên khi body mang class `toi`, 5 biến được định nghĩa lại trong phạm vi body và các con: nền xanh đen `#0f172a`, chữ sáng, thẻ `#1e293b`, viền `#334155`, nhấn xanh sáng `#60a5fa`.
- Nhờ CSS Variables **kế thừa**, mọi thành phần dùng `var(--nen)`... tự nhận giá trị mới mà không cần viết lại selector nào cho chế độ tối.

Body và hiệu ứng chuyển:

```css
body {
  font-family: Arial, Helvetica, sans-serif;
  background-color: var(--nen);
  color: var(--chu);
  min-height: 100vh;
  transition: background-color 0.3s ease, color 0.3s ease;
}
.khung { max-width: 760px; margin: 0 auto; padding: 36px 20px; }
```

**`transition: background-color 0.3s, color 0.3s`** là thứ làm màu chuyển dần trong 0.3 giây thay vì đổi cái bụp khi bấm nút.

Thanh đầu:

```css
.thanh-dau {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 18px;
  margin-bottom: 24px;
  border-bottom: 1px solid var(--vien);
  transition: border-color 0.3s ease;
}
.thanh-dau h1 { font-size: 24px; font-weight: 700; }
```

Flexbox đẩy tiêu đề sang trái, nút gạt sang phải (`space-between`), căn giữa dọc; đường kẻ dưới dùng biến màu viền và cũng có transition `border-color` để đổi màu mượt.

Nút gạt (toggle switch) thuần CSS:

```css
.cong-gat {
  width: 64px;
  height: 32px;
  border-radius: 999px;
  border: none;
  background-color: var(--vien);
  padding: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  transition: background-color 0.3s ease;
}
body.toi .cong-gat { background-color: var(--nhan); }

.nut-tron {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: #ffffff;
  transition: transform 0.3s ease;
}
body.toi .nut-tron { transform: translateX(32px); }
```

- `.cong-gat` là "rãnh": rộng 64px, cao 32px, **`border-radius: 999px`** bo tròn thành viên thuốc, đệm 4px, nền xám `--vien` ở chế độ sáng.
- `.nut-tron` là "nút tròn" trắng 24px (`border-radius: 50%`) nằm trong rãnh, căn trái nhờ Flexbox `align-items: center`.
- Khi body có `.toi`: rãnh đổi sang xanh nhấn `--nhan`; nút tròn **`translateX(32px)`** dịch sang phải đúng bằng khoảng trống còn lại (64 − 4×2 đệm − 24 = 32) nên nằm sát mép phải.
- Cả hai đều có transition 0.3s → nút trượt êm, rãnh đổi màu dần.

Danh sách thẻ:

```css
.danh-sach { display: flex; flex-direction: column; gap: 16px; }
.the {
  background-color: var(--the);
  border: 1px solid var(--vien);
  border-radius: 10px;
  padding: 18px 20px;
  transition: background-color 0.3s ease, border-color 0.3s ease;
}
.the h2 {
  color: var(--nhan);
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 6px;
  transition: color 0.3s ease;
}
.trang-thai { margin-top: 20px; font-size: 13px; opacity: 0.85; }
```

Các thẻ xếp dọc `gap: 16px`, nền/viền/tiêu đề đều lấy từ biến và đều có transition riêng (`background-color`, `border-color`, `color`) để cùng chuyển mượt khi đổi chế độ.

## JavaScript (rất gọn)

```js
const congGat = document.getElementById('cong-gat');
const trangThai = document.getElementById('trang-thai');

function capNhatTrangThai() {
  const dangToi = document.body.classList.contains('toi');
  congGat.setAttribute('aria-pressed', String(dangToi));
  trangThai.textContent = dangToi
    ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
    : 'Đây là giao diện ở chế độ SÁNG (đang bật).';
}

congGat.addEventListener('click', () => {
  document.body.classList.toggle('toi');
  capNhatTrangThai();
});
capNhatTrangThai();
```

- `capNhatTrangThai()`: `classList.contains('toi')` cho biết đang tối hay sáng; cập nhật `aria-pressed` (`"true"`/`"false"`) và dòng chữ trạng thái bằng toán tử ba ngôi.
- Khi bấm nút: **`document.body.classList.toggle('toi')`** — có thì bỏ, chưa có thì thêm (chỉ một dòng đổi cả giao diện) — rồi gọi `capNhatTrangThai()`.
- Cuối file gọi hàm một lần để đồng bộ trạng thái ban đầu (body đang có `toi`).

## Chốt

Bài 22 gọn mà hay: biến CSS ghi đè qua `body.toi`, `transition` cho màu, toggle switch bằng `border-radius` + `translateX`, và JS chỉ dùng `classList.toggle` + `contains` cập nhật `aria-pressed`. Cảm ơn mọi người.
