# Bài 24 — Bảng giá khoá học (Pricing Table)

## Mở đầu

Bài 24 là trang bảng giá 3 gói khoá học: Starter, Pro, Team. 3 thẻ nằm trên lưới 3 cột, cao bằng nhau; gói Pro được gắn class `hot` nên nổi bật hơn: viền xanh tím, nhấc cao hơn và bóng màu. Tất cả thẻ nhấc lên khi rê chuột. Thuần HTML + CSS, không có JS.

## HTML

- `<section class="pricing-section">`:
  - `<header class="pricing-header">`: `<h1>Bảng giá khoá học</h1>` + `<p>Chọn gói phù hợp — hiệu ứng chuyển động và làm nổi bật gói phổ biến.</p>`.
  - `<div class="pricing-grid">` gồm 3 `<div class="plan">` (gói giữa là `<div class="plan hot">`), mỗi thẻ 5 phần tử theo thứ tự:
    1. `<span class="plan-badge">` — nhãn nhỏ đầu thẻ: "CƠ BẢN" / "PHỔ BIẾN NHẤT" / "NÂNG CAO".
    2. `<h2 class="plan-name">` — Starter / Pro / Team.
    3. `<div class="plan-price">0 <span>đ</span></div>` — số giá lớn, đơn vị trong `<span>` nhỏ hơn: `0 đ`, `499 k/tháng`, `1.2 tr/tháng`.
    4. `<ul class="plan-features">` — danh sách quyền lợi (3–4 `<li>`).
    5. `<a href="#" class="plan-btn">` — nút: "Bắt đầu" / "Đăng ký ngay" / "Liên hệ".

## CSS (giải thích kỹ)

Biến màu — chú ý bộ màu indigo:

```css
:root {
  --bg-page: #f4f6fb; --bg-card: #ffffff;
  --bg-btn: #f1f5f9; --bg-btn-hover: #e2e8f0;
  --primary: #4f46e5; --primary-hover: #4338ca;
  --primary-shadow: rgba(79, 70, 229, 0.22);
  --text-main: #0f172a; --text-muted: #64748b; --text-feature: #334155; --text-light: #ffffff;
  --border-card: #e5e7eb;
  --card-radius: 14px; --btn-radius: 8px; --grid-gap: 20px; --container-width: 920px;
}
```

- `--primary` (#4f46e5) là xanh tím indigo cho gói hot (viền, nút, nhãn); `--primary-shadow` là bóng cùng tông. `--bg-btn` / `--bg-btn-hover` là nền nút xám nhạt của gói thường.

Body và khung:

```css
body {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 48px 24px;
  background-color: var(--bg-page);
  font-family: Arial, Helvetica, sans-serif;
}
.pricing-section { width: 100%; max-width: var(--container-width); }
```

Body nền xanh xám rất nhạt, Flexbox căn giữa khối bảng giá cả hai chiều; đệm 48px 24px cho thoáng.

Tiêu đề trang:

```css
.pricing-header { text-align: center; margin-bottom: 36px; }
.pricing-header h1 { font-size: 28px; font-weight: 700; color: var(--text-main); margin-bottom: 8px; letter-spacing: -0.2px; }
.pricing-header p { font-size: 14px; color: var(--text-muted); }
```

Tiêu đề 28px đậm hơi siết ký tự (`letter-spacing: -0.2px`), phụ đề xám, cách lưới gói 36px.

Lưới 3 gói:

```css
.pricing-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--grid-gap);
  align-items: stretch;
}
```

- 3 cột bằng nhau, cách 20px.
- **`align-items: stretch`** (giá trị mặc định nhưng ghi rõ cho chắc): 3 thẻ luôn **cao bằng nhau** dù gói Pro có 4 quyền lợi còn Starter/Team chỉ 3.

Thẻ gói và hover:

```css
.plan {
  background-color: var(--bg-card);
  border: 1px solid var(--border-card);
  border-radius: var(--card-radius);
  padding: 28px 22px 24px;
  display: flex;
  flex-direction: column;
  text-align: center;
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.plan:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 20px rgba(15, 23, 42, 0.08);
}
```

- Thẻ trắng, viền xám nhạt, bo góc 14px, đệm 28px 22px 24px, nội dung căn giữa.
- **`display: flex; flex-direction: column`** xếp 5 thành phần dọc — kết hợp với `flex: 1` của danh sách ở dưới sẽ cho nút luôn thẳng hàng đáy.
- Hover: `translateY(-4px)` nhấc thẻ lên 4px + bóng đậm hơn, transition 0.25s cho cả `transform` lẫn `box-shadow`.

Gói nổi bật `.plan.hot`:

```css
.plan.hot {
  border: 2px solid var(--primary);
  transform: translateY(-10px);
  box-shadow: 0 14px 28px var(--primary-shadow);
}
.plan.hot:hover { transform: translateY(-14px); }
```

Selector **`.plan.hot`** (phần tử có cả hai class) chỉ nhắm gói Pro:
- Viền 2px màu indigo `#4f46e5` (dày và có màu khác viền 1px xám của gói thường).
- **`transform: translateY(-10px)`**: gói này **nhấc cao hơn 10px** ngay cả khi không hover → nổi bật là gói phổ biến nhất, đồng thời vì lưới `align-items: stretch`, các thẻ vẫn đồng cao nên chỉ nhìn thấy phần nhô lên.
- Bóng lớn cùng tông xanh tím.
- Khi hover thì nhấc lên `-14px` (thay vì -4px như gói thường).

Nội dung thẻ:

```css
.plan-badge {
  font-size: 11px; font-weight: 700; letter-spacing: 0.6px;
  color: var(--text-muted); text-transform: uppercase; margin-bottom: 10px;
}
.plan.hot .plan-badge { color: var(--primary); }
.plan-name { font-size: 18px; font-weight: 700; color: var(--text-main); margin-bottom: 8px; }
.plan-price { font-size: 36px; font-weight: 800; color: var(--text-main); margin-bottom: 20px; line-height: 1.15; }
.plan-price span { font-size: 13px; font-weight: 500; color: var(--text-muted); }
```

- `.plan-badge`: chữ 11px in đậm, giãn ký tự, **`text-transform: uppercase`** tự viết hoa; riêng gói hot nhãn đổi màu indigo.
- `.plan-price`: số giá **36px** rất đậm (800) là điểm nhìn đầu tiên; đơn vị trong `<span>` chỉ 13px, nhẹ hơn, màu xám → cùng dòng chữ mà phân cấp rõ.

Quyền lợi và nút:

```css
.plan-features {
  list-style: none;
  flex: 1;
  margin-bottom: 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 13px;
  color: var(--text-feature);
}
.plan-btn {
  display: block;
  width: 100%;
  padding: 11px 16px;
  border-radius: var(--btn-radius);
  background-color: var(--bg-btn);
  color: var(--text-main);
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  transition: background-color 0.2s ease, color 0.2s ease;
}
.plan-btn:hover { background-color: var(--bg-btn-hover); }
.plan.hot .plan-btn { background-color: var(--primary); color: var(--text-light); }
.plan.hot .plan-btn:hover { background-color: var(--primary-hover); }
```

- `.plan-features` bỏ bullet (`list-style: none`), các mục xếp dọc `gap: 10px`.
- **`flex: 1`** là chi tiết ăn tiền: danh sách quyền lợi giãn chiếm hết khoảng trống còn lại trong thẻ, **đẩy nút xuống sát đáy**. Nhờ vậy nút 3 gói (kể cả gói ít quyền lợi hơn) luôn thẳng hàng ngang ở đáy thẻ.
- `.plan-btn` là thẻ `<a>` nhưng trình bày như nút: `display: block; width: 100%`, bỏ gạch chân, chữ căn giữa kế thừa từ `.plan`, bo góc 8px.
- Gói thường: nền xám, chữ đen; gói hot: nền indigo, chữ trắng, hover indigo đậm.

Responsive:

```css
@media (max-width: 768px) {
  body { padding: 32px 16px; }
  .pricing-grid { grid-template-columns: 1fr; }
  .plan.hot, .plan.hot:hover { transform: none; }
}
```

Dưới 768px: lưới còn 1 cột; và **tắt nhấc thẻ của gói hot** (`transform: none` cho cả trạng thái thường lẫn hover) — vì khi 3 thẻ xếp dọc, nhấc cao sẽ tạo khoảng hở kỳ quặc giữa các thẻ, nên để cả 3 thẳng hàng đều nhau.

## JavaScript

Không có — toàn bộ hiệu ứng bằng CSS.

## Chốt

Bài 24 gói gọn: Grid `repeat(3, 1fr)` + `align-items: stretch`, Flexbox cột + `flex: 1` cho danh sách quyền lợi để nút thẳng hàng, class `.hot` làm nổi bật gói giữa bằng viền màu và `translateY`, transition hover, và media query tắt hiệu ứng nhấc trên mobile. Cảm ơn mọi người.
