# Bài 09 — Trang CV cá nhân "Nguyễn Văn An"

## Mở đầu

Bài 9 là trang CV trực tuyến: thẻ CV 2 cột, cột trái nền xanh gradient có avatar tròn và thông tin liên hệ, cột phải là giới thiệu, kỹ năng dạng chip và học vấn. Có chú ý nhiều đến accessibility và dark mode. Thuần HTML + CSS.

## HTML (điểm đáng nói)

- Trong `<head>` có `<link rel="icon" href="data:image/svg+xml,...">` — favicon là một **SVG viết thẳng dạng data URI**: hình vuông bo tròn màu xanh, chữ "NA" trắng. Không cần file ảnh riêng.
- `<header class="sr-only"><h1>Hồ sơ cá nhân trực tuyến — Nguyễn Văn An</h1></header>` — tiêu đề dành cho trình đọc màn hình, ẩn khỏi giao diện.
- `<article class="the-cv">` gồm:
  - `<aside class="cot-trai">`: `<div class="avatar" aria-hidden="true">NA</div>`, `<h2>Nguyễn Văn An</h2>`, `<p class="chuc-danh">`, `<address class="lien-he">` với 4 dòng liên hệ có link `mailto:`, `tel:`, `https://github.com/annv` (`target="_blank" rel="noopener noreferrer"`).
  - `<main class="cot-phai">`: 3 `<section>` (Giới thiệu, Kỹ năng với `<ul class="ky-nang">` gồm 5 chip, Học vấn) và `<footer class="cv-footer">` chứa 3 link mạng xã hội.

Các section có `aria-labelledby` trỏ tới id của `<h3>` bên trong, giúp trình đọc màn hình đọc đúng tên mục.

## CSS (giải thích kỹ)

Bí quyết ẩn phần tử mà vẫn cho trình đọc màn hình thấy — `.sr-only`:

```css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

Không thể dùng `display: none` vì sẽ giấu luôn với trình đọc màn hình. Thay vào đó, kỹ thuật kinh điển này: `position: absolute`, kích thước 1×1px, `overflow: hidden`, **`clip: rect(0,0,0,0)`** cắt vùng hiển thị còn rỗng, `margin: -1px`, `white-space: nowrap` — phần tử gần như tàng hình nhưng vẫn tồn tại trong cây accessibility.

Thẻ CV:

```css
.the-cv {
  display: grid;
  grid-template-columns: 280px 1fr;
  width: 100%;
  max-width: 860px;
  margin: 0 auto;
  background: var(--surface);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 6px 20px var(--shadow-card);
}
```

Grid 2 cột: cột trái 280px, cột phải chiếm phần còn lại. **`overflow: hidden`** nhằm cắt phần nền gradient của cột trái theo bo góc 12px của thẻ — nếu thiếu, góc cột trái sẽ vuông chằn chặn đè lên góc bo.

Cột trái:

```css
.cot-trai {
  background: linear-gradient(180deg, var(--brand-primary), var(--brand-dark));
  color: #FFFFFF;
  text-align: center;
  padding: 40px 24px;
}
.avatar {
  width: 110px;
  height: 110px;
  margin: 0 auto 16px;
  background: #FFFFFF;
  color: var(--brand-primary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36px;
  font-weight: bold;
}
```

- Nền gradient xanh 180deg từ `#1565C0` sang `#0d3f7a` (trên sáng, dưới tối).
- `.avatar` là hình tròn: chiều rộng = chiều cao 110px + **`border-radius: 50%`**; chữ "NA" căn giữa cả hai chiều bằng Flexbox; `margin: 0 auto 16px` căn giữa ngang và cách dưới 16px.

Địa chỉ liên hệ:

```css
.lien-he { font-style: normal; }
.cot-trai ul {
  list-style: none;
  margin: 0;
  padding: 0;
  text-align: left;
  font-size: 14px;
  line-height: 2;
}
.cot-trai a { color: #FFFFFF; text-decoration: none; }
```

Thẻ `<address>` mặc định bị in nghiêng, nên em đặt `font-style: normal` để chữ đứng. Danh sách bỏ bullet, căn trái lại (tránh ảnh hưởng `text-align: center` của cột), `line-height: 2` giãn dòng.

Cột phải:

```css
.cot-phai {
  padding: 32px;
  font-size: 14px;
  line-height: 1.7;
}
.cot-phai h3 {
  margin: 0 0 12px;
  padding-bottom: 6px;
  color: var(--brand-primary);
  border-bottom: 2px solid var(--border-soft);
}
```

Tiêu đề mục màu xanh thương hiệu, có đường kẻ dưới 2px màu xanh nhạt để tách mục.

Chip kỹ năng:

```css
.ky-nang {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  list-style: none;
  padding: 0;
  margin: 0 0 22px;
}
.ky-nang li {
  padding: 5px 16px;
  background: var(--chip-bg);
  color: var(--brand-primary);
  border-radius: 999px;
}
```

- `display: flex; flex-wrap: wrap; gap: 10px` xếp các kỹ năng thành hàng, tự xuống dòng khi hết chỗ.
- **`border-radius: 999px`** là thủ thuật biến hộp chữ nhật thành viên thuốc bo tròn hai đầu hoàn toàn (giá trị lớn hơn nửa chiều cao thì trình duyệt tự kẹp về mức tối đa).
- Nền xanh nhạt `#E8F0FB`, chữ xanh.

Dark mode và responsive:

```css
@media (prefers-color-scheme: dark) {
  :root {
    --bg-page: #121212; --surface: #1e1e1e;
    --text-main: #eeeeee; --border-soft: #2e3d52;
    --chip-bg: #24344d; --shadow-card: rgba(0, 0, 0, 0.45);
  }
}
@media (max-width: 720px) {
  body { padding: 20px 12px; }
  .the-cv { grid-template-columns: 1fr; }
  .cot-trai { padding: 28px 20px; }
  .cot-phai { padding: 24px 20px; }
}
```

Dưới 720px: CV gộp 1 cột — cột xanh nằm trên, nội dung nằm dưới.

## Chốt

Điểm chính: `.sr-only` cho accessibility, `overflow: hidden` cắt gradient theo bo góc, avatar tròn, chip `border-radius: 999px`, và dark mode ghi đè biến. Cảm ơn mọi người.
