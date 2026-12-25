# Bài 15 — Máy tính bỏ túi đơn giản

## Mở đầu

Bài 15 là máy tính bỏ túi: màn hình xanh đen hiển thị biểu thức và kết quả, bàn phím 19 nút dạng lưới 4 cột. JS bắt sự kiện các nút, ghép biểu thức và tính **an toàn** bằng bộ lọc ký tự trước khi dùng `new Function`.

## HTML

```html
<div class="may-tinh">
  <div class="man-hinh">
    <div class="phep-tinh" id="phep-tinh">12 + 8 × 3</div>
    <div class="ket-qua" id="ket-qua">36</div>
  </div>
  <div class="ban-phim">
    <button type="button" class="nut nut-xoa" data-action="clear">C</button>
    <button type="button" class="nut nut-phep" data-value="(">(</button>
    ...
    <button type="button" class="nut nut-so" data-value="7">7</button>
    ...
    <button type="button" class="nut nut-so nut-0" data-value="0">0</button>
    <button type="button" class="nut nut-so" data-value=".">.</button>
    <button type="button" class="nut nut-bang" data-action="equals">=</button>
  </div>
</div>
```

Điểm đáng chú ý: mỗi nút mang **`data-*`** để JS biết nút đó làm gì:
- Nút số/toán tử có `data-value="7"`, `data-value="*"`... (giá trị thật đưa vào biểu thức).
- Nút C có `data-action="clear"`, nút = có `data-action="equals"`.
- Nhãn hiển thị có thể khác giá trị: nút `×` có `data-value="*"`, nút `÷` có `data-value="/"` để biểu thức dùng phép toán JS hợp lệ.
- Nút 0 có thêm class `nut-0`.

## CSS (giải thích kỹ)

Khung máy tính:

```css
body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background-color: var(--bg-page); /* #0f172a */
}
.may-tinh {
  width: 320px;
  max-width: 100%;
  background-color: var(--bg-calc);
  border-radius: 16px;
  padding: 18px;
  box-shadow: 0 20px 50px var(--shadow-calc);
}
```

Nền trang xanh đen, máy tính rộng 320px bo góc 16px, viền đệm 18px, bóng đổ lớn cho cảm giác nổi.

Màn hình:

```css
.man-hinh {
  background-color: var(--bg-screen); /* #022c22 */
  color: var(--text-screen); /* #4ade80 */
  font-family: monospace;
  text-align: right;
  padding: 14px 16px;
  border-radius: 10px;
  margin-bottom: 16px;
  min-height: 88px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  word-break: break-all;
}
.phep-tinh { font-size: 15px; opacity: 0.85; min-height: 20px; }
.ket-qua   { font-size: 34px; font-weight: bold; line-height: 1.2; }
```

- Màn hình nền xanh rất đậm `#022c22`, chữ xanh lá sáng `#4ade80`, font `monospace` cho ra chất máy tính; nội dung căn phải.
- **`display: flex; flex-direction: column; justify-content: space-between`** đẩy dòng biểu thức (nhỏ) lên trên và dòng kết quả (lớn) xuống đáy màn hình; `min-height: 88px` giữ màn hình luôn đủ cao dù chưa có nội dung.
- **`word-break: break-all`**: nếu biểu thức dài quá, chữ được phép xuống dòng bất kỳ đâu để không tràn ra ngoài màn hình.

Bàn phím — lưới 4 cột:

```css
.ban-phim {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}
.nut {
  border: none;
  border-radius: 10px;
  padding: 16px 0;
  font-size: 18px;
  font-weight: bold;
  color: var(--text-white);
  cursor: pointer;
  transition: opacity 0.15s ease, transform 0.1s ease;
}
.nut:hover  { opacity: 0.9; }
.nut:active { transform: scale(0.96); }
```

- Các nút tự động xếp thành 4 cột nhờ `repeat(4, 1fr)`; `gap: 10px`.
- Màu theo loại: `.nut-so` xám đậm `#25313f`, `.nut-phep` xanh dương `#0d6efd`, `.nut-xoa` đỏ `#dc2626`, `.nut-bang` xanh lá `#16a34a`.
- `transition` chuẩn bị cho 2 trạng thái: hover giảm nhẹ opacity; **`:active`** (lúc đang bấm giữ) `scale(0.96)` thu nút nhỏ lại 4% tạo phản hồi như nút cơ thật. Thời gian transition rất ngắn (0.15s và 0.1s) để cảm giác bấm dứt khoát.

Nút 0 trải 2 cột:

```css
.nut-0 { grid-column: span 2; }
```

Nút `0` nằm đúng ô đầu hàng cuối; **`grid-column: span 2`** cho nó chiếm 2 cột liền nhau → hàng cuối vẫn đủ 4 cột (0 rộng đôi + dấu chấm + nút =). Nếu không có dòng này, hàng cuối chỉ có 3 ô và chừa một lỗ trống.

## JavaScript (tóm gọn)

Biến `bieuThuc = ""` lưu biểu thức dạng thô (dùng `*` và `/`).

- **`hienThiBieuThuc(str)`**: `replaceAll` thay `*` → `×`, `/` → `÷`, `-` → `−` cho đẹp khi hiển thị (kèm khoảng trắng), `.trim()`.
- **`tinhAnToan(expr)`** — tính an toàn:
  1. Kiểm tra **whitelist** bằng regex `/^[0-9+\-*/().\s]+$/`: biểu thức chỉ được chứa số, 4 phép toán, ngoặc, dấu chấm, khoảng trắng. Nếu lọt ký tự lạ → `throw`.
  2. `new Function("return (" + expr + ")")` biến chuỗi thành hàm và gọi để tính. Đây là chỗ nguy hiểm nếu nhận input tùy ý, nên bước 1 là bắt buộc để chặn chữ cái/bức tượng lạ.
  3. Kiểm tra kết quả `typeof kq === "number" && isFinite(kq)` — chặn `Infinity`, `NaN` (ví dụ chia 0).
  4. `Number.isInteger(kq) ? kq : parseFloat(kq.toFixed(6))` — số nguyên giữ nguyên, số lẻ làm tròn tối đa 6 chữ số thập phân để tránh `0.30000000000000004`.
- **Sự kiện click** gắn cho mọi `.nut`:
  - `clear`: xóa `bieuThuc`, biểu thức hiển thị về rỗng, kết quả về "0".
  - `equals`: nếu biểu thức rỗng thì bỏ qua; thử `tinhAnToan`, hiển thị kết quả và gán `bieuThuc = String(ketQua)` để tính tiếp được; `catch` thì hiện "Lỗi" và reset.
  - Còn lại (nút có `data-value`): nối `bieuThuc += value` rồi cập nhật dòng biểu thức bằng `hienThiBieuThuc`.

## Chốt

Bài 15 gồm: Grid 4 cột + `grid-column: span 2` cho nút 0, `:active` + `scale` cho phản hồi bấm, và JS dùng `data-*`, regex whitelist rồi mới `new Function`. Cảm ơn mọi người.
