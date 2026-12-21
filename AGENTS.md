# AGENTS.md — Quy trình làm việc mặc định

Repository: `tieuvuongquoc` (cse122-2551271219)
Branch làm việc: `main`

Đây là quy trình mặc định áp dụng cho mọi bài tập được giao trong repository này.

## 1. Tiếp nhận bài tập

- Tự đọc yêu cầu bài tập (đề bài, file mô tả, ảnh chụp nếu có).
- Tự khảo sát cấu trúc dự án: đọc `README.md`, liệt kê thư mục, xem các bài tập cũ (`ex01`, `ex02`, …) để nắm quy ước đặt tên và cấu trúc.
- Xác định vị trí đặt bài tập mới theo đúng quy ước hiện có.

## 2. Thực hiện

- Tự tạo thư mục và file cần thiết.
- Viết code hoàn chỉnh, đúng yêu cầu đề bài.
- Không thêm tính năng, không refactor ngoài phạm vi bài tập.

## 3. Bảo toàn bài tập cũ

- Không tự ý xóa, sửa, đổi tên hay di chuyển các bài tập cũ không liên quan đến nhiệm vụ hiện tại.
- Chỉ đụng vào file thuộc phạm vi bài tập đang làm.

## 4. Chạy thử và sửa lỗi

- Tự chạy thử chương trình sau khi viết xong.
- Kiểm tra kết quả, đối chiếu với yêu cầu đề bài.
- Tự sửa lỗi phát hiện được, chạy lại cho đến khi chương trình hoạt động đúng.

## 5. Kiểm tra trước khi commit

- Chạy `git status` để xem toàn bộ file thay đổi.
- Chạy `git diff` để rà soát nội dung thay đổi.
- Xác nhận không có file lạ ngoài phạm vi bài tập.

## 6. Commit

- Chỉ `git add` những file do nhiệm vụ hiện tại tạo hoặc chỉnh sửa.
- Không dùng `git add -A` hay `git add .`.
- Commit message mô tả rõ ràng nội dung bài tập, ví dụ: `Add ex14 <tên bài tập>`.

## 7. Push

- Sau mỗi bài tập hoàn thành, thực hiện `git push origin main`.
- Kiểm tra kết quả push (exit code, output, trạng thái branch so với remote).
- Báo cáo lại cho người dùng: file đã tạo/sửa, commit hash, kết quả push.

## 8. Dừng lại và thông báo khi gặp

- Lỗi xác thực GitHub (authentication failed, permission denied, credential hết hạn).
- Xung đột (conflict) khi merge/rebase/push.
- Thay đổi không rõ nguồn gốc xuất hiện trong working tree hoặc staging area.
- Bài tập cũ bị thay đổi ngoài ý muốn.

Khi dừng: không tự ý giải quyết, không ghi đè, báo cáo nguyên nhân và chờ người dùng quyết định.

## 9. Cấm tuyệt đối

- Không dùng `git push --force`, `git push -f`, `git push --force-with-lease`.
- Không xóa lịch sử Git: `git reset --hard`, `git rebase` lên commit đã push, `git filter-branch`, xóa branch đã push, sửa commit đã publish.
- Không dùng `--no-verify` để bỏ qua hook.
- Không xóa file/branch khi chưa được người dùng cho phép.
