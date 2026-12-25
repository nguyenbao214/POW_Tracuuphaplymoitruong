# KICH_BAN_PROMPT.md: Prompt để dán vào Antigravity

Dán lần lượt. Kiểm tra xong mới sang prompt sau, mỗi prompt chạy tốt thì commit một lần.

**1. Kế hoạch (chưa code)**
> Đọc AGENTS.md, PRD.md, DESIGN.md, LOGIC_PHAP_LY.md, HE_SO_PHAT_THAI.md. Chưa viết code. Hãy tóm tắt lại dự án trong 10 dòng, liệt kê cấu trúc thư mục dự kiến, và chỉ ra mọi chỗ trong các file .md còn thiếu hoặc mâu thuẫn.

**1b. Kiểm tra lại sau khi chốt (chưa code)**
> Tôi đã cập nhật bộ file lên bản 4 để trả lời RA_SOAT_TAI_LIEU.md. Đọc lại toàn bộ file .md và 3 file .json ở thư mục gốc. Chưa viết code. Với từng mục 3.1–3.7 và 4.1–4.3 trong RA_SOAT_TAI_LIEU.md, ghi một dòng: đã rõ (nêu file, mục) hoặc còn chặn việc code. Thiếu logo và mã bản đồ không tính là chặn. Chỉ liệt kê điểm mới nếu nó làm code ra sai kết quả. Cuối cùng ghi vào PROMPTS.md theo mẫu.

**2. Logo**
> Tạo 3 phương án logo cho Pow theo mục 1 của DESIGN.md: logo chỉ là chữ "Pow", không kèm biểu tượng, ba phương án khác nhau về kiểu chữ và màu. Tôi sẽ chọn một, sau đó lưu thành assets/logo.png và tạo favicon từ đúng file đó.

**3. Khung trang**
> Tạo khung 6 trang theo PRD.md với menu và chân trang chung, dùng assets/logo.png, màu và chữ theo DESIGN.md. Nội dung để tạm. Mọi liên kết phải chạy được bằng đường dẫn tương đối, kể cả ở màn hình 390px.

**3b. Đưa lên GitHub**

*Tự tạo trước một repo mới, rỗng, chế độ Public trên GitHub, không chọn "Add README".*

> Khởi tạo Git tại thư mục dự án này nếu chưa có. Trước khi commit, kiểm tra không có mật khẩu, khóa service_role hoặc file .env. Thêm toàn bộ file, commit với message "Khung 6 trang Pow", đặt nhánh chính là main, kết nối với repo [dán link repo] và push. Nếu có lỗi, giải thích lỗi rồi mới sửa.

*Vào Settings, Pages, chọn nhánh main, bấm Save. Đợi 1–2 phút rồi mở link bằng điện thoại.*

**4. Database**
> Viết supabase/schema.sql và supabase/seed.sql theo mục 5 của DESIGN.md, bật RLS đúng như mô tả. Dữ liệu hệ số lấy từ HE_SO_PHAT_THAI.md, dữ liệu thủ tục lấy từ file du-lieu-thu-tuc.json, giữ nguyên câu chữ. Có đủ ràng buộc, trigger updated_at và lệnh grant như mô tả. Chưa kết nối web. Giải thích từng chính sách RLS bằng một câu.

*Dùng `du-lieu-thu-tuc.json` trong bộ file này. **Không** bấm Xuất JSON từ Pow cũ: phần đó còn thời hạn ĐTM 45/30 ngày và nhiều điều luật đã được thay. Tự chạy hai file SQL trong Supabase và bật Anonymous sign-ins.*

**5. Trang chủ và Chi tiết**
> Tạo js/supabase.js với URL và khóa publishable tôi đưa. Trang chủ lấy ba thẻ thủ tục từ bảng procedures. Trang thu-tuc.html đọc id trên URL và hiện đầy đủ nội dung, có trạng thái đang tải, lỗi mạng, id không tồn tại.

**6. Tính phát thải**
> Viết js/logic-phat-thai.js là hàm thuần theo HE_SO_PHAT_THAI.md, kèm test đọc mục phat_thai của ca-kiem-thu.json (đủ 17 ca). Chạy test, báo kết quả, rồi mới làm giao diện phat-thai.html.

**7. Lưu, sửa, xóa**
> Thêm đăng nhập ẩn danh, nút Lưu ở phat-thai.html và trang ban-uoc-tinh.html có xem, sửa, xóa trên bảng estimates. Sửa phải tính lại kết quả. Xóa phải hỏi lại. Sau mỗi thao tác báo thành công hoặc lỗi rõ ràng.

*Kiểm tra: mở thêm một cửa sổ ẩn danh, không được thấy bản của cửa sổ đầu.*

**8. Phân loại thủ tục**
> Viết js/logic-phan-loai.js là hàm thuần theo LOGIC_PHAP_LY.md, loại hình lấy từ du-lieu-nganh.json, kèm test đọc mục phan_loai của ca-kiem-thu.json (đủ 42 ca). Chạy test, báo kết quả, rồi mới làm biểu mẫu 6 bước ở phan-loai.html theo mục 2b. Kết quả phải có lý do, căn cứ và liên kết sang thu-tuc.html.

**9. Về chúng tôi**
> Hoàn thiện ve-chung-toi.html đúng theo NOI_DUNG_VE_CHUNG_TOI.md, có phần nhúng bằng mã iframe trong file đó. Không thêm thông tin tôi chưa cung cấp.

**10. Rà soát**
> Kiểm tra toàn bộ web theo bảng nghiệm thu ở PRD.md mục 6 và quy tắc trong AGENTS.md. Chỉ liệt kê lỗi theo mức độ nghiêm trọng, chưa sửa.

**11. Báo cáo**
> Viết README.md làm báo cáo đồ án, gồm: link website và link GitHub; mô tả dự án, thương hiệu, logo; các trang; các chức năng; danh sách file .md và tác dụng từng file, nói rõ PRD.md và DESIGN.md dùng để làm gì; thứ tự các prompt và kết quả lấy từ PROMPTS.md. Chỉ ghi những gì có thật trong repo.

## Khi gặp lỗi

*Mở F12, tab Console, chép nguyên văn dòng đỏ nếu có. Mỗi tin nhắn chỉ một lỗi.*

> Tôi gặp lỗi ở trang [tên trang].
> - Điều xảy ra: [...]
> - Điều đáng lẽ đúng: [...]
> - Các bước tái hiện: [...]
> - Console: [dán dòng đỏ, hoặc ghi "không có"]
>
> Phân tích nguyên nhân trước, giải thích ngắn gọn, rồi mới đề xuất cách sửa. Chỉ sửa lỗi này, chưa đụng phần khác.
