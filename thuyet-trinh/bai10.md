# Bài 10 — Biểu mẫu liên hệ khách hàng

## Mở đầu

Bài 10 là trang form liên hệ: thẻ trắng bo góc nằm giữa màn hình, đầu thẻ màu xanh teal, bên dưới là các trường họ tên, email, chủ đề, nội dung, checkbox đồng ý và nút gửi. Điểm nhấn là **accessibility**: nhãn, mô tả trợ giúp, `aria-*`, `:focus-visible`. Không có JS.

## HTML (lướt các điểm chính)

```html
<form class="contact-form" action="/api/contact" method="post" novalidate>
```

- `action` + `method="post"`: nơi gửi dữ liệu khi submit.
- `novalidate`: tắt thông báo kiểm tra mặc định của trình duyệt (để tự kiểm soát giao diện lỗi).

Mỗi trường nằm trong `.form-row` gồm:
- `<label for="...">` gắn với `<input id="...">` (bấm vào chữ nhãn là focus vào ô).
- Ô nhập có `required`, `aria-required="true"`, `aria-describedby="...-help"` trỏ tới `<p class="field-help" id="...-help">` chứa gợi ý.
- Chủ đề là `<select>` với option đầu `value="" selected disabled`.
- Nội dung là `<textarea rows="4">`.
- Hàng checkbox `.checkbox-row` có `<input type="checkbox" id="agree">` + `<label for="agree">`.
- Nút `<button type="submit" class="btn-submit">Gửi liên hệ</button>`.
- `<p class="form-status" id="form-status" role="status" aria-live="polite"></p>` — vùng thông báo trạng thái, sẽ được trình đọc màn hình đọc tự động khi nội dung thay đổi.

## CSS (giải thích kỹ)

Thẻ form:

```css
body {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 24px 16px;
  background-color: var(--bg-page);
}
.contact-card {
  width: 100%;
  max-width: 560px;
  background-color: var(--bg-card);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: var(--shadow-card);
}
```

Body Flexbox căn giữa thẻ; thẻ rộng tối đa 560px, `overflow: hidden` để phần đầu màu xanh bị cắt theo góc bo 12px.

Đầu thẻ:

```css
.card-header {
  background: var(--brand);
  color: #ffffff;
  padding: 20px 24px;
}
.card-header h1 { margin: 0 0 6px; font-size: 22px; }
.card-header p  { margin: 0; font-size: 14px; opacity: 0.92; }
```

Nền teal `#0f766e`, chữ trắng; dòng mô tả hơi mờ (`opacity: 0.92`) để phân cấp tiêu đề và phụ đề.

Form dùng Grid dọc:

```css
.contact-form {
  padding: 24px;
  display: grid;
  gap: 16px;
}
.form-row {
  display: grid;
  gap: 6px;
}
```

Form là Grid một cột với `gap: 16px` — thay vì đặt `margin-bottom` thủ công cho từng dòng, chỉ cần `gap` là các khối tự cách nhau đều 16px. Mỗi `.form-row` cũng là Grid 1 cột `gap: 6px` để nhãn – ô nhập – dòng gợi ý cách nhau 6px.

Ô nhập:

```css
.form-row input,
.form-row select,
.form-row textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--border-input);
  border-radius: 8px;
  background-color: var(--bg-card);
  color: var(--text-main);
  font-size: 14px;
  font-family: inherit;
}
```

- `width: 100%` cho ô nhập rộng hết hàng; đệm 10px 12px; viền xám nhạt, bo góc 8px.
- **`font-family: inherit`** rất đáng nhớ: `<input>`, `<select>`, `<textarea>` mặc định dùng font hệ thống riêng, không thừa hưởng font của body; `inherit` buộc chúng dùng chung font Arial cho đồng bộ.

Viền focus:

```css
.form-row input:focus-visible,
.form-row select:focus-visible,
.form-row textarea:focus-visible {
  outline: 3px solid var(--focus-ring);
  border-color: var(--brand);
}
```

`:focus-visible` chỉ hiện viền khi người dùng dùng **bàn phím** (Tab) để tới, chứ không hiện khi bấm chuột — vừa thân thiện vừa giữ accessibility. Em dùng `outline: 3px solid rgba(15,118,110,0.35)` thay vì bật/tắt `outline: none`, vì tắt focus là thói quen xấu làm người dùng bàn phím mất dấu. `border-color` đổi xanh teal để ô nổi bật.

Gợi ý và checkbox:

```css
.field-help { margin: 0; font-size: 12.5px; color: var(--text-muted); }

.checkbox-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 14px;
  line-height: 1.45;
}
.checkbox-row input[type="checkbox"] {
  width: 18px;
  height: 18px;
  margin: 2px 0 0;
  flex-shrink: 0;
  accent-color: var(--brand);
  cursor: pointer;
}
```

- `.field-help` chữ nhỏ 12.5px màu xám.
- `.checkbox-row` dùng Flexbox, `align-items: flex-start` để checkbox nằm ngang dòng đầu khi text xuống 2 dòng; `flex-shrink: 0` giữ checkbox đúng 18px không bị co; `margin: 2px 0 0` chỉnh nhẹ cho thẳng dòng chữ.
- **`accent-color: var(--brand)`** đổi màu dấu tick của checkbox sang teal — một thuộc tính nhỏ nhưng làm form đồng bộ màu.

Nút gửi và trạng thái:

```css
.btn-submit {
  width: 100%;
  padding: 12px 16px;
  border: 0;
  border-radius: 8px;
  background-color: var(--brand);
  color: #ffffff;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.2s ease, opacity 0.2s ease;
}
.btn-submit:hover { background-color: var(--brand-hover); opacity: 0.96; }
.btn-submit:focus-visible { outline: 3px solid var(--focus-ring); outline-offset: 2px; }
.form-status { margin: 0; min-height: 20px; font-size: 14px; color: var(--brand); }
```

- Nút rộng 100%, `border: 0`, bo góc 8px, chữ trắng đậm; hover nền teal đậm hơn; `outline-offset: 2px` đẩy viền focus ra ngoài cho các góc bo không bị che.
- `.form-status` có `min-height: 20px` để khi chưa có thông báo vẫn giữ chỗ, tránh layout nhảy.

Cuối file:

```css
@media (prefers-color-scheme: dark) {
  :root { --bg-page: #0b1117; --bg-card: #15202b; --text-main: #e2e8f0; --text-muted: #94a3b8; --border-input: #334155; ... }
}
@media (max-width: 600px) {
  .card-header, .contact-form { padding: 18px; }
}
```

Dark mode đổi nền và viền ô nhập sang tông tối; màn hình nhỏ giảm đệm còn 18px.

## Chốt

Trọng tâm bài 10: form chuẩn accessibility (`label`, `aria-describedby`, `role=status`), `font-family: inherit` cho ô nhập, `:focus-visible`, `accent-color`, và Grid + `gap` để xếp các dòng. Cảm ơn mọi người.
