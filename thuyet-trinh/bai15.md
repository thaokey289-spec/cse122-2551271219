# Bài 15 — Máy tính bỏ túi đơn giản

## Mở đầu

Bài 15 là máy tính bỏ túi: màn hình xanh đen hiển thị biểu thức và kết quả, bàn phím 20 nút dạng lưới 4 cột (có thêm nút `%`). JS bắt sự kiện chuột và bàn phím vật lý, ghép biểu thức rồi tính bằng bộ phân tích biểu thức tự viết (không dùng `new Function` hay `eval`), kèm thông báo lỗi cụ thể và giao diện responsive cho màn hình 320px.

## HTML

```html
<main class="may-tinh">
  <section class="man-hinh" aria-live="polite" aria-label="Màn hình máy tính">
    <div class="phep-tinh" id="phep-tinh"></div>
    <div class="ket-qua" id="ket-qua">0</div>
  </section>
  <div class="ban-phim" role="group" aria-label="Bàn phím máy tính">
    <button type="button" class="nut nut-xoa" data-action="clear" aria-label="Xoá">C</button>
    <button type="button" class="nut nut-phep" data-value="(" aria-label="Mở ngoặc">(</button>
    ...
    <button type="button" class="nut nut-phep" data-value="%" aria-label="Phần trăm">%</button>
    <button type="button" class="nut nut-so" data-value="0">0</button>
    <button type="button" class="nut nut-so" data-value="." aria-label="Dấu chấm">.</button>
    <button type="button" class="nut nut-bang" data-action="equals" aria-label="Bằng">=</button>
  </div>
</main>
```

Điểm đáng chú ý:
- Dùng thẻ semantic `<main>`, `<section>`; màn hình có `aria-live="polite"` để trình đọc màn hình thông báo khi kết quả thay đổi; các nút phép tính có `aria-label` tiếng Việt.
- Mỗi nút mang **`data-*`** để JS biết nút đó làm gì: `data-value="7"`, `data-value="%"`, `data-value="*"`... hoặc `data-action="clear"` / `data-action="equals"`.
- Nhãn hiển thị có thể khác giá trị: nút `×` có `data-value="*"`, nút `÷` có `data-value="/"`.
- Trạng thái ban đầu là biểu thức rỗng và kết quả `0`, khớp với biến `bieuThuc = ""` trong JS.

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

Màn hình:

```css
.man-hinh {
  background-color: var(--bg-screen);
  color: var(--text-screen);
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
.ket-qua.loi { color: var(--text-error); font-size: 18px; line-height: 1.4; }
```

- **`display: flex; flex-direction: column; justify-content: space-between`** đẩy dòng biểu thức (nhỏ) lên trên và dòng kết quả (lớn) xuống đáy màn hình.
- **`word-break: break-all`** cho phép biểu thức dài xuống dòng thay vì tràn màn hình.
- `.ket-qua.loi` giúp thông báo lỗi dài (vd. "Không thể chia cho 0") hiển thị gọn với màu đỏ nhạt.

Bàn phím — lưới 4 cột, 5 hàng:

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
.nut:focus-visible { outline: 2px solid var(--text-white); outline-offset: 2px; }
```

- 20 nút xếp gọn thành 4 cột × 5 hàng, thêm nút `%` ở hàng cuối; không còn class `.nut-0` trải 2 cột.
- Màu theo loại: `.nut-so` xám đậm, `.nut-phep` xanh dương, `.nut-xoa` đỏ, `.nut-bang` xanh lá.
- **`:active`** `scale(0.96)` tạo phản hồi khi bấm; **`:focus-visible`** hiện viền rõ khi dùng bàn phím.

Responsive cho màn hình nhỏ:

```css
@media (max-width: 360px) {
  body { padding: 12px; }
  .may-tinh { padding: 12px; border-radius: 12px; }
  .man-hinh { padding: 10px 12px; min-height: 76px; margin-bottom: 12px; }
  .phep-tinh { font-size: 13px; }
  .ket-qua { font-size: 28px; }
  .ban-phim { gap: 8px; }
  .nut { padding: 12px 0; font-size: 16px; }
}
```

Ở màn hình 320px, khung máy tính rộng 296px sau padding, `scrollWidth` bằng đúng 320px — không tràn ngang.

## JavaScript (tóm gọn)

Biến `bieuThuc = ""` lưu biểu thức dạng thô (dùng `*` và `/`); `vuaTinhXong` đánh dấu vừa bấm `=` để quyết định nhập số mới hay tính tiếp.

- **`hienThiBieuThuc(str)`**: `replaceAll` thay `*` → `×`, `/` → `÷`, `-` → `−` cho đẹp khi hiển thị.
- **`tinhAnToan(expr)`** — bộ phân tích đệ quy an toàn, không dùng `new Function`/`eval`:
  1. Kiểm tra whitelist bằng regex `/^[0-9+\-*/().%]+$/` (có `%`); biểu thức rỗng hoặc kết thúc bằng toán tử/`(` → báo lỗi cụ thể.
  2. Các hàm `docBieuThuc` (`+ -`), `docSoHang` (`* /`), `docThuaSo` (dấu âm/dương, hậu tố `%` chia 100), `docNguyenTo` (số, ngoặc) tính theo đúng thứ tự ưu tiên.
  3. Chia cho 0 → `"Không thể chia cho 0"`; thiếu `)` → `"Thiếu dấu đóng ngoặc"`; biểu thức dở dang → `"Biểu thức chưa hoàn chỉnh"`.
  4. Kết quả số nguyên giữ nguyên, số lẻ làm tròn tối đa 6 chữ số thập phân.
- **Xử lý nhập (`xuLyNhap`)**:
  - Chặn nhập liên tiếp toán tử, chặn `)` khi chưa có `(`, chặn toán tử khi biểu thức rỗng (trừ dấu âm đầu).
  - Sau khi bấm `=`, dòng biểu thức hiển thị `biểu thức =`; nhập số mới thì xoá biểu thức cũ, nhập toán tử thì tính tiếp từ kết quả.
- **`xuLyBang`**, **`xuLyXoa`**: tính kết quả (bắt lỗi bằng `try/catch`, hiện thông báo thân thiện) và xoá về trạng thái ban đầu.
- **Bàn phím vật lý**: `document.addEventListener("keydown", ...)` ánh xạ số, `+ - * / % ( ) .`, `Enter`/`=` (tính), `Escape`/`C` (xoá).

## Chốt

Bài 15 gồm: HTML semantic + ARIA, Grid 4 cột 20 nút có `%`, media query cho màn hình 320px, và JS xử lý chuột + bàn phím với bộ phân tích biểu thức an toàn, thông báo lỗi rõ ràng. Cảm ơn mọi người.
