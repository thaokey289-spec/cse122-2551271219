# Bài 16 — Danh sách việc cần làm (Todo List)

## Mở đầu

Bài 16 là ứng dụng Todo: nhập việc mới, bấm vào một dòng để đánh dấu hoàn thành (gạch ngang, kèm dấu ✓), bấm "Xoá" để xoá, dưới cùng có bộ đếm việc chưa xong. Toàn bộ dữ liệu, giao diện danh sách do JavaScript xử lý.

## HTML

```html
<article class="ung-dung">
  <header>
    <h1>Danh sách việc cần làm</h1>
    <p>Thêm việc mới, đánh dấu hoàn thành hoặc xoá — tất cả bằng JavaScript.</p>
  </header>
  <form class="thanh-nhap" id="form-nhap">
    <input type="text" id="o-nhap" placeholder="Hoàn thành bài tập Lập trình Web" autocomplete="off">
    <button type="submit" class="nut-them">Thêm</button>
  </form>
  <ul class="danh-sach" id="danh-sach"></ul>
  <div class="chan-trang" id="chan-trang">Còn 0 việc chưa hoàn thành</div>
</article>
```

- Dùng `<form>` để bấm "Thêm" hay nhấn **Enter** trong ô nhập đều kích hoạt sự kiện `submit`.
- `<ul id="danh-sach">` rỗng — JS sẽ render các `<li>` vào đây.

## CSS (giải thích kỹ)

Khung ứng dụng:

```css
body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 40px 20px;
  background-color: var(--bg-page); /* #f5f3ff */
}
.ung-dung {
  width: 100%;
  max-width: 600px;
  background-color: var(--bg-card);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 14px 34px var(--shadow-color);
}
```

Body Flexbox căn giữa ngang, `align-items: flex-start` để ứng dụng nằm gần đầu trang (vì danh sách dài sẽ mọc xuống); khung trắng rộng tối đa 600px, bo góc 12px, `overflow: hidden` cho thanh tím phía trên cắt theo góc bo.

Header tím:

```css
.ung-dung header {
  background-color: var(--primary-purple); /* #6d28d9 */
  color: var(--text-white);
  padding: 18px 24px;
}
.ung-dung header h1 { margin: 0 0 4px; font-size: 22px; }
.ung-dung header p  { margin: 0; font-size: 13px; opacity: 0.9; }
```

Thanh nhập:

```css
.thanh-nhap {
  display: flex;
  gap: 10px;
  padding: 16px 24px;
  border-bottom: 1px solid var(--border-dashed);
}
.thanh-nhap input {
  flex: 1;
  min-width: 0;
  padding: 10px 12px;
  border: 1px solid var(--border-input);
  border-radius: 6px;
  font-size: 14px;
}
.thanh-nhap input:focus {
  outline: none;
  border-color: var(--primary-purple);
}
.nut-them {
  padding: 10px 18px;
  background-color: var(--primary-purple);
  color: var(--text-white);
  border: none;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
  white-space: nowrap;
}
```

- Input `flex: 1` chiếm hết chỗ thừa, `min-width: 0` quan trọng để input co được trong flex mà không tràn.
- Khi focus, em bỏ `outline` mặc định và thay bằng `border-color` tím cho đồng bộ.
- `.nut-them` có **`white-space: nowrap`** để chữ "Thêm" không bị gãy dòng khi ô nhập ép hẹp.

Danh sách việc:

```css
.danh-sach { list-style: none; margin: 0; padding: 0 24px; }
.danh-sach li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 0;
  border-bottom: 1px dashed var(--border-dashed);
  cursor: pointer;
}
.muc-trai { display: flex; align-items: center; gap: 12px; flex: 1; min-width: 0; }
.o-kiem {
  width: 18px;
  height: 18px;
  border: 2px solid var(--primary-purple);
  border-radius: 4px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: var(--text-white);
  background-color: var(--bg-card);
}
.ten-viec { font-size: 14px; word-break: break-word; }
```

- Mỗi `li` là Flexbox 1 hàng: bên trái là ô kiểm + tên việc (`.muc-trai`), bên phải là nút Xoá; `space-between` đẩy nút xoá ra mép phải; `cursor: pointer` gợi ý cả dòng bấm được.
- `.o-kiem` là **ô vuông 18×18 tự vẽ** thay vì checkbox thật: viền tím 2px, bo góc 4px, Flexbox căn giữa dấu ✓; `flex-shrink: 0` giữ ô không co.
- `.ten-viec` có `word-break: break-word` để tên việc dài xuống dòng thay vì tràn.

Trạng thái hoàn thành:

```css
.danh-sach li.done .o-kiem {
  background-color: var(--primary-purple);
  border-color: var(--primary-purple);
}
.danh-sach li.done .ten-viec {
  text-decoration: line-through;
  color: var(--text-muted);
}
```

Khi `li` có class `done` (do JS thêm): ô kiểm đổi nền tím (dấu ✓ trắng hiện rõ), tên việc bị **`line-through`** gạch ngang và chuyển xám — dấu hiệu đã xong.

Nút xoá và chân trang:

```css
.nut-xoa {
  background-color: var(--delete-bg);
  color: var(--delete-text);
  border: none;
  border-radius: 6px;
  padding: 5px 12px;
  font-size: 13px;
  font-weight: bold;
  cursor: pointer;
  flex-shrink: 0;
}
.chan-trang {
  padding: 12px 24px;
  font-size: 13px;
  color: var(--text-muted);
  background-color: #faf5ff;
}
```

Nút xoá nền hồng nhạt, chữ đỏ đậm, nhỏ gọn và không co (`flex-shrink: 0`). Chân trang nền tím rất nhạt chứa bộ đếm.

Responsive:

```css
@media (max-width: 768px) {
  .thanh-nhap { flex-direction: column; }
  .nut-them { width: 100%; }
  ... /* giảm padding ngang còn 16px */
}
```

Dưới 768px, thanh nhập xếp dọc: ô nhập trên, nút "Thêm" dưới rộng 100%.

## JavaScript (tóm gọn)

- `danhSachViec` — mảng 3 object mẫu `{ id, ten, done }`.
- **`capNhatBoDem()`**: `danhSachViec.filter((viec) => !viec.done).length` đếm số việc chưa xong, gán vào `#chan-trang` bằng template string.
- **`renderDanhSach()`**:
  - `ulDanhSach.innerHTML = ""` xoá sạch danh sách cũ rồi vẽ lại từ mảng (cách đơn giản, luôn khớp dữ liệu).
  - Với mỗi việc, dùng `document.createElement` tạo `li` (thêm class `done` nếu `viec.done`), `div.muc-trai`, `span.o-kiem` (chữ "✓" hoặc rỗng), `span.ten-viec`, `button.nut-xoa`, rồi `appendChild` nối lại.
  - Gắn sự kiện cho **`li`**: click thì `viec.done = !viec.done` rồi `renderDanhSach()`.
  - Gắn sự kiện cho **`nutXoa`**: `e.stopPropagation()` để click nút xoá **không nổi bọt** lên `li` (nếu không sẽ vừa xoá vừa đảo trạng thái done), rồi lọc bỏ việc có `id` tương ứng bằng `.filter` và render lại.
  - Cuối hàm gọi `capNhatBoDem()`.
- **Sự kiện submit** của form: `e.preventDefault()`, lấy `oNhap.value.trim()`, rỗng thì bỏ qua; `push` việc mới `{ id: Date.now(), ten: tenMoi, done: false }`; xoá ô nhập, `oNhap.focus()` để nhập tiếp, gọi `renderDanhSach()`.
- Cuối file gọi `renderDanhSach()` lần đầu để hiện 3 việc mẫu.

## Chốt

Bài 16 tổng hợp nhiều kỹ năng: render danh sách bằng DOM API, `classList`, `filter`/`push`, **`stopPropagation`** xử lý sự kiện lồng nhau, `Date.now()` làm id, và CSS Flexbox cho từng dòng + trạng thái `li.done`. Cảm ơn mọi người.
