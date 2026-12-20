# Bài tập 13 (ex13) - Đồng hồ số điện tử thời gian thực

Bài tập thực hành thuộc học phần **Lập trình Web cơ bản (CSE122)**, xây dựng giao diện đồng hồ số điện tử hiển thị giờ, phút, giây bằng ảnh GIF kết hợp khung lời chào động theo thời điểm trong ngày.

## Thông tin sinh viên

- **Họ và tên:** Hoàng Thị Phương Thảo
- **Mã sinh viên:** `2551271219`
- **Repository:** [`cse122-2551271219`](https://github.com/thaokey289-spec/cse122-2551271219)
- **Kênh / Video quay OBS:** `cse122_2551271219_HoangThiPhuongThao`
Mô tả chi tiết bài tập
Cấu trúc HTML (index.html):

Khối .wrapper bao bọc toàn bộ giao diện, gồm .dong-ho và .khung-chao.

Cụm chữ số giờ, phút, giây tách riêng từng hàng chục và hàng đơn vị qua các thẻ <img>: #gio-chuc, #gio-dv, #phut-chuc, #phut-dv, #giay-chuc, #giay-dv (mặc định trỏ tới images/00.gif), xen kẽ dấu phân tách .dau-hai-cham (images/haicham.gif).

Khối lời chào #loi-chao bên trong .khung-chao (giá trị ban đầu Chào buổi sáng), sẵn sàng cập nhật theo khung giờ thực tế.

Giao diện (css/style.css): Liên kết qua <link rel="stylesheet" href="css/style.css"> để căn chỉnh đồng hồ, kích thước ảnh số và khung lời chào.

Xử lý tương tác (js/script.js): Nạp ở cuối <body> để cập nhật chữ số thời gian và nội dung lời chào theo thời gian thực.

Công nghệ sử dụng
HTML5

CSS3
JavaScript

Git & GitHub

OBS Studio
Hướng dẫn chạy bài tập
Clone repository cse122-2551271219 về máy.

Mở thư mục ex13 (lưu ý giữ nguyên thư mục images/ chứa bộ ảnh số và haicham.gif để tránh lỗi ảnh vỡ).

Chạy index.html bằng trình duyệt hoặc Live Server trong VS Code
## Cấu trúc thư mục dự kiến

```text
ex13/
├── css/
│   └── style.css        # Định dạng bố cục (.wrapper, .dong-ho, .khung-chao, .dau-hai-cham)
├── images/
│   ├── 00.gif           # Ảnh chữ số mặc định ban đầu (0-9 tương ứng khi JS cập nhật)
│   └── haicham.gif      # Ảnh dấu hai chấm phân tách giờ : phút : giây
├── js/
│   └── script.js        # Lấy thời gian thực, cập nhật src các thẻ <img> và #loi-chao
├── index.html           # Khung giao diện đồng hồ và lời chào
├── README.md            # Tài liệu mô tả bài tập
└── .gitignore           # Danh sách tệp/thư mục loại trừ khi đẩy lên Git
