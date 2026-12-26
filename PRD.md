# PRD.md: Pow – Trợ lý tuân thủ môi trường

## 1. Sản phẩm
Website tiếng Việt giúp sinh viên và người mới làm tư vấn môi trường trả lời nhanh hai câu hỏi:
1. Dự án này phải làm thủ tục gì (ĐTM, GPMT, ĐKMT)? Nếu là ĐKMT thì nộp ở đâu, với ĐTM và GPMT thì thẩm quyền chia thế nào?
2. Cơ sở này phát thải khoảng bao nhiêu ở Scope 1 và Scope 2?

Pow là thương hiệu do Bảo tự xây dựng. Đây là đồ án cuối khóa vibe coding, không phải đơn vị tư vấn.

## 2. Trang

| Trang | File | Nội dung chính |
|---|---|---|
| Trang chủ | `index.html` | Giới thiệu, hai nút vào hai công cụ, ba thẻ thủ tục lấy từ database |
| Phân loại thủ tục | `phan-loai.html` | Biểu mẫu từng bước theo `LOGIC_PHAP_LY.md`, kết quả kèm căn cứ, liên kết sang trang chi tiết |
| Chi tiết thủ tục | `thu-tuc.html?id=dtm` (hoặc `gpmt`, `dkmt`) | Thẩm quyền, hồ sơ, các bước, thời hạn, mẫu văn bản |
| Ước tính phát thải | `phat-thai.html` | Biểu mẫu và kết quả theo `HE_SO_PHAT_THAI.md`, nút Lưu |
| Bản ước tính của tôi | `ban-uoc-tinh.html` | Danh sách đã lưu, xem, sửa, xóa |
| Về chúng tôi | `ve-chung-toi.html` | Nội dung theo `NOI_DUNG_VE_CHUNG_TOI.md`, Google Map nhúng |

Mọi trang dùng chung menu, dẫn được tới nhau.

## 3. Chức năng
Must: phải có để đạt đề bài. Should: giá trị riêng của Pow, làm sau khi các mục Must đã chạy.

- F1 (Must). Đọc thủ tục và hệ số phát thải từ Supabase.
- F2 (Should). Phân loại thủ tục đúng 42 ca trong `ca-kiem-thu.json`.
- F3 (Must). Tính phát thải đúng 17 ca trong `ca-kiem-thu.json`.
- F4 (Must). Lưu bản ước tính (**insert**).
- F5 (Must). Sửa bản ước tính tại `phat-thai.html?sua=<id>`, tính lại kết quả (**update**).
- F6 (Must). Xóa bản ước tính, có hỏi lại (**delete**).
- F7 (Must). Mỗi người chỉ thấy và sửa bản của mình, không cần tạo tài khoản (đăng nhập ẩn danh Supabase).

## 4. Không làm trong bản này
Thanh toán, chat AI, trang quản trị, đăng ký tài khoản, xuất PDF, Scope 3, tiếng Anh, sửa dữ liệu luật trên web, giai đoạn pháp lý trước 18/5/2026 và từ 1/3/2027 (khi Luật 46/2026/QH16 có hiệu lực).

## 5. Ràng buộc nội dung
- Thành phần và câu bắt buộc của hai trang kết quả: theo mục 3 của `DESIGN.md`.
- Ở đầu trang `phat-thai.html`, trước biểu mẫu, có ghi chú phạm vi phù hợp: phù hợp nhất với cơ sở phát thải chủ yếu từ xăng, dầu diesel, LPG và điện lưới (văn phòng, cửa hàng, xưởng nhỏ); nếu dùng than, khí tự nhiên, hơi mua ngoài, có kho lạnh, xử lý nước thải, chăn nuôi hoặc phát thải từ quá trình sản xuất (xi măng, thép, hóa chất), kết quả sẽ thấp hơn thực tế.
- Không đưa tên hoặc số liệu dự án, khách hàng thật.
- Không ghi số người dùng, đánh giá, đối tác hoặc chứng nhận không có thật.

## 6. Nghiệm thu theo đề bài

| Tiêu chí | Điểm | Bằng chứng |
|---|---|---|
| Trang chủ, Về chúng tôi, Chi tiết | 3 | Ba trang mở được, liên kết với nhau |
| Có database | 3 | Sửa một dòng trong Supabase, web đổi theo |
| Ít nhất 2 thao tác sửa database | 2 | F4, F5, F6 thấy được trong bảng `estimates` |
| Nhúng | 0,5 | Google Map ở trang Về chúng tôi |
| File .md | 0,5 | Các file .md trong repo |
| GitHub công khai | 0,5 | Mở được ở cửa sổ ẩn danh |
| Deploy | 0,5 | Link GitHub Pages mở được trên điện thoại |

Nếu hết ngày 24/12 mà F4–F6 chưa chạy: đưa trang Phân loại thủ tục ra khỏi menu, ưu tiên xong F4–F6.

## 7. User stories
- Là sinh viên môi trường, tôi muốn nhập thông tin một dự án để biết phải làm thủ tục nào và căn cứ ở đâu.
- Là người mới làm tư vấn, tôi muốn xem thẩm quyền, hồ sơ, thời hạn của một thủ tục để chuẩn bị giấy tờ.
- Là người phụ trách môi trường của một cơ sở, tôi muốn nhập nhiên liệu và điện để ước tính phát thải Scope 1, 2.
- Là người đã tính, tôi muốn lưu, sửa, xóa bản ước tính để cập nhật khi có số liệu mới.

## 8. Luồng sử dụng
1. Trang chủ, bấm "Phân loại thủ tục", trả lời 6 bước, xem kết quả, mở trang chi tiết thủ tục.
2. Trang chủ, bấm "Ước tính phát thải", nhập số liệu, xem kết quả, đặt tên cơ sở và Lưu, mở "Bản ước tính của tôi".
3. "Bản ước tính của tôi", bấm Sửa, đổi số liệu, Cập nhật, quay lại danh sách. Hoặc bấm Xóa, xác nhận.
4. Trang chủ, bấm một thẻ thủ tục, xem chi tiết.

Đang nhập dở mà chuyển trang rồi quay lại trong cùng một thẻ trình duyệt thì dữ liệu hai biểu mẫu vẫn còn (lưu tạm bằng `sessionStorage`), có nút "Nhập lại từ đầu".

## 9. Vai trò
- **Người dùng:** đọc thủ tục, hệ số; thêm, sửa, xóa bản ước tính của chính mình.
- **Người quản lý (Bảo):** sửa thủ tục và hệ số trong trang quản trị Supabase. Bản này không làm trang admin riêng.

## 10. Câu hỏi còn mở
- Bảo duyệt nội dung `NOI_DUNG_VE_CHUNG_TOI.md`.
- Các điểm pháp lý còn phải hiểu: mục 7 của `LOGIC_PHAP_LY.md`.
