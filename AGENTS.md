# AGENTS.md: Quy tắc cho AI trong dự án Pow

Đọc trước khi làm: `PRD.md` (làm gì), `DESIGN.md` (trông ra sao, dữ liệu thế nào), `LOGIC_PHAP_LY.md` (luật), `HE_SO_PHAT_THAI.md` (hệ số), `du-lieu-thu-tuc.json` (nội dung trang chi tiết thủ tục), `du-lieu-nganh.json` (loại hình và ngưỡng), `ca-kiem-thu.json` (đáp án test), `NOI_DUNG_VE_CHUNG_TOI.md`.

## Quy tắc
1. Mỗi lần chỉ làm đúng phần được yêu cầu trong prompt. Không thêm trang, thư viện, tính năng ngoài `PRD.md`.
2. Việc lớn: đưa kế hoạch ngắn và danh sách file sẽ sửa, chờ duyệt rồi mới code.
3. **Không tự thêm, sửa, suy đoán ngưỡng luật hoặc hệ số phát thải.** Nếu file .md thiếu hoặc mâu thuẫn, dừng lại và hỏi.
4. Dữ liệu người dùng nhập và dữ liệu từ database hiển thị bằng `textContent`, không nối chuỗi vào `innerHTML`.
5. Chỉ dùng khóa publishable/anon của Supabase. Không bao giờ đưa `service_role`, mật khẩu, file `.env` vào code hoặc GitHub.
6. Dùng đường dẫn tương đối. Chữ trên web là tiếng Việt có dấu.
7. Không bịa số người dùng, đánh giá, đối tác, chứng nhận.
8. Sửa logic xong phải chạy `node --test` và báo số ca đạt. Test đọc `ca-kiem-thu.json`; không sửa file này để cho qua.
9. Sau mỗi prompt, thêm một mục vào `PROMPTS.md`: số thứ tự, nguyên văn prompt, kết quả, file đã đổi. Ghi cả lần bị lỗi.
10. Kết thúc bằng: đã làm gì, cách kiểm tra, việc còn lại.

## Ghi chú dự án
- **Cấu trúc thư mục:** mục 4 của `DESIGN.md`.
- **Đặt tên:** file và thư mục chữ thường, không dấu, nối bằng gạch ngang; biến và hàm JavaScript dạng `camelCase` không dấu; cột database và khóa JSON dạng `snake_case` không dấu, đúng như trong các file .md.
- **Lệnh:** xem thử bằng Live Server (chuột phải vào `index.html`, chọn Open with Live Server); kiểm thử bằng `node --test`; lưu bằng `git add .`, `git commit -m "mô tả"`, `git push`.
- **Phân quyền:** người dùng chỉ sửa bản ước tính của mình; thủ tục và hệ số chỉ sửa trong Supabase.
- **Sửa lỗi:** mỗi lần một lỗi, một module. Phân tích nguyên nhân trước, rồi mới sửa, không đụng phần đang chạy tốt.
