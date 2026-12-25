# Bài 17 — Form Đăng ký tài khoản (kiểm tra bằng JavaScript)

## Mở đầu

Bài 17 là form đăng ký 4 trường: họ tên, email, mật khẩu, xác nhận mật khẩu. Khi người dùng gõ, JS kiểm tra từng trường và tô viền **đỏ/xanh** kèm thông báo ngay bên dưới; khi bấm Đăng ký, tất cả được kiểm tra lại và có một dòng thông báo chung.

## HTML

```html
<form class="the-dk" id="form-dang-ky" novalidate>
  <h1>Đăng ký tài khoản</h1>
  <p class="mo-ta">Dữ liệu được kiểm tra bằng JavaScript trước khi gửi.</p>
  <div class="nhom-truong">
    <label for="fullname">Họ và tên</label>
    <input type="text" id="fullname" name="fullname" placeholder="Nhập họ và tên">
    <div class="tb" id="tb-fullname"></div>
  </div>
  ... <!-- 3 nhóm còn lại: email, password, confirm-password -->
  <button type="submit" class="btn-submit">Đăng ký</button>
  <p class="thong-bao-chung" id="thong-bao-chung"></p>
</form>
```

- `novalidate` tắt kiểm tra mặc định của trình duyệt để JS tự quản lý.
- Mỗi trường nằm trong `.nhom-truong`, dưới input có `<div class="tb" id="tb-...">` — ô trống chờ JS điền thông báo lỗi/hợp lệ.

## CSS (giải thích kỹ)

Thẻ form:

```css
body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 24px;
  background-color: var(--bg-page); /* #fff7ed */
  font-family: Arial, sans-serif;
}
.the-dk {
  width: 100%;
  max-width: 560px;
  background-color: var(--bg-form);
  border: 1px solid var(--border-form);
  border-radius: 12px;
  padding: 24px 28px;
  box-shadow: 0 10px 26px var(--shadow-color);
}
```

Body Flexbox căn giữa form; thẻ trắng rộng 560px, viền cam nhạt `#fed7aa`, bo góc 12px, đệm 24px 28px.

Các trường:

```css
.nhom-truong { margin-bottom: 16px; }
.nhom-truong label {
  display: block;
  margin-bottom: 6px;
  font-size: 14px;
  font-weight: bold;
}
.nhom-truong input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--border-input);
  border-radius: 6px;
  font-size: 14px;
  color: var(--text-dark);
  transition: border-color 0.15s ease, background-color 0.15s ease;
}
.nhom-truong input:focus { outline: none; }
```

- `label { display: block }` đưa nhãn xuống dòng riêng, `margin-bottom: 6px` cách ô nhập.
- Input rộng 100%, đệm 10px 12px, viền xám, bo góc 6px, có `transition` cho viền và nền để lúc đổi trạng thái lỗi/đúng màu chuyển mượt.

Hai trạng thái lỗi / hợp lệ — phần quan trọng:

```css
.nhom-truong input.loi {
  border: 2px solid var(--err-border); /* #dc2626 */
  background-color: var(--err-bg);     /* #fef2f2 */
}
.nhom-truong input.ok {
  border: 2px solid var(--ok-border);  /* #16a34a */
  background-color: var(--ok-bg);
}
```

JS sẽ gắn class `loi` hoặc `ok` lên input:
- `.loi`: viền đỏ dày 2px, nền hồng rất nhạt — nhìn là biết sai.
- `.ok`: viền xanh lá dày 2px, nền trắng — báo đã nhập đúng.

Dòng thông báo dưới mỗi trường:

```css
.tb {
  margin-top: 5px;
  font-size: 13px;
  min-height: 18px;
}
.tb.loi, .tb-loi { color: var(--err-border); font-weight: 500; }
.tb.ok,  .tb-ok  { color: var(--ok-border);  font-weight: 500; }
```

- `.tb` có **`min-height: 18px`** giữ sẵn chỗ cho một dòng chữ: khi chưa có thông báo hay khi thông báo xuất hiện, các trường phía dưới không bị giật lên xuống.
- Chữ lỗi đỏ, chữ hợp lệ xanh. CSS hỗ trợ cả 2 cách đặt class (trên `.tb` lẫn class riêng `tb-loi`/`tb-ok`) cho khớp với cái nào JS dùng.

Nút và thông báo chung:

```css
.btn-submit {
  width: 100%;
  padding: 12px 16px;
  margin-top: 6px;
  border: none;
  border-radius: 8px;
  background-color: var(--btn-bg); /* #c2410c */
  color: var(--text-white);
  font-size: 15px;
  font-weight: bold;
  cursor: pointer;
}
.btn-submit:hover { background-color: var(--btn-hover); }
.thong-bao-chung { margin: 14px 0 0; text-align: center; font-size: 14px; font-weight: bold; min-height: 20px; }
.thong-bao-chung.loi { color: var(--err-border); }
.thong-bao-chung.ok  { color: var(--ok-border); }
```

Nút cam đậm chữ trắng rộng hết form; dòng thông báo chung căn giữa, cũng có `min-height` giữ chỗ, và đổi màu đỏ/xanh theo class.

## JavaScript (tóm gọn)

- **`datTrangThai(input, tbEl, hopLe, thongDiep)`** — hàm dùng chung:
  - Xoá sạch trạng thái cũ: `input.classList.remove("loi", "ok")` và `tbEl.classList.remove("tb-loi", "tb-ok")`.
  - Nếu `hopLe`: thêm `ok`, `tb-ok`, text `"✓ " + thongDiep`.
  - Nếu không: thêm `loi`, `tb-loi`, text `"✗ " + thongDiep`.
- 4 hàm kiểm tra, mỗi hàm trả về `true/false`:
  - `kiemTraHoTen`: `trim()` rồi độ dài ≥ 2.
  - `kiemTraEmail`: rỗng thì lỗi; không khớp regex `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` thì lỗi (có @, có chấm, tên miền ≥ 2 ký tự).
  - `kiemTraMatKhau`: độ dài ≥ 6.
  - `kiemTraXacNhanMatKhau`: rỗng → lỗi; khác `passwordInput.value` → "không khớp".
- Gắn `input` listener cho từng ô:
  - Gõ ở họ tên → kiểm tra họ tên; email → email; xác nhận → so khớp.
  - Ô mật khẩu có listener riêng: kiểm tra mật khẩu, **và nếu ô xác nhận đã có chữ thì kiểm tra lại xác nhận luôn** — vì đổi mật khẩu có thể làm ô xác nhận đang đúng thành sai.
- **Sự kiện submit**: `preventDefault()`, gọi cả 4 hàm, lưu kết quả; xoá class cũ của `#thong-bao-chung`; nếu cả 4 đều `true` → class `ok` + "✓ Đăng ký hợp lệ! Dữ liệu sẵn sàng gửi."; ngược lại → class `loi` + "✗ Vui lòng kiểm tra lại các trường báo lỗi."

## Chốt

Bài 17 đáng nhớ ở cách tổ chức JS: một hàm `datTrangThai` dùng chung cho cả 4 trường, mỗi trường một hàm kiểm tra trả về boolean, vừa kiểm tra khi gõ vừa kiểm tra tổng khi submit; CSS dùng class `.loi`/`.ok` để đổi viền và màu thông báo. Cảm ơn mọi người.
