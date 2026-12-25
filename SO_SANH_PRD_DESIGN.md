# SO_SANH_PRD_DESIGN.md: Đối chiếu `PRD.md` và `DESIGN.md`

Ngày rà soát: 23/12/2026 (dựa trên bộ file trong `Pow_bo_file_v4/`).

## 1. Tình trạng gộp `MAN_HINH.md` vào `DESIGN.md`
- Trong bộ `Pow_bo_file_v4/`, nội dung mục `## 7. Từng màn hình` đã có sẵn ở cuối `DESIGN.md` (từ dòng 94 đến dòng 112).
- File `MAN_HINH.md` không còn trong thư mục `Pow_bo_file_v4/` và cũng không có trong `Pow_bo_file_v4.zip`.

---

## 2. Các màn hình còn thiếu mô tả khi so `PRD.md` với `DESIGN.md`

### 2.1. Menu và chân trang chung (mọi trang)
Tham chiếu: `PRD.md` mục 2, mục 6 vs `DESIGN.md` mục 1, mục 4, mục 7.
- Chưa liệt kê danh sách cụ thể các mục trên menu (gồm đủ 6 trang hay bớt trang nào, thứ tự và nhãn tiếng Việt hiển thị) và cách hiển thị menu ở màn hình `390px` (xếp dọc, cuộn ngang hay nút mở menu).
- Chưa mô tả nội dung và liên kết cụ thể của chân trang ngoài `assets/logo.png`.

### 2.2. Trang chủ (`index.html`)
Tham chiếu: `PRD.md` mục 2, mục 8 vs `DESIGN.md` mục 3, mục 7.
- Chưa nêu rõ trên 3 thẻ thủ tục lấy từ bảng `procedures` sẽ hiển thị những cột nào (`ten`, `tom_tat`, `cap_nhat`?) và hành vi bấm vào thẻ để mở `thu-tuc.html?id=<id>` (được nêu ở `PRD.md` mục 2 và mục 8 nhưng chưa ghi ở `DESIGN.md` mục 6–7).
- Chưa nêu nội dung/kiểu nút phụ cho thẻ "Ước tính phát thải" để bảo đảm quy tắc "Mỗi màn hình chỉ có một nút chính".
- Chưa mô tả riêng trạng thái khi khối 3 thẻ thủ tục đang tải, rỗng hoặc lỗi kết nối Supabase (hai thẻ công cụ phía trên vẫn sử dụng bình thường hay không).

### 2.3. Phân loại thủ tục (`phan-loai.html`)
Tham chiếu: `PRD.md` mục 2, mục 3 (`F2`), mục 8 vs `DESIGN.md` mục 3, mục 7; `LOGIC_PHAP_LY.md` mục 2, mục 2b.
- **Thiếu mô tả lưu tạm bằng `sessionStorage` và nút "Nhập lại từ đầu"** (`PRD.md` mục 8 yêu cầu giữ dữ liệu đang nhập dở khi chuyển trang rồi quay lại trong cùng một thẻ trình duyệt và có nút "Nhập lại từ đầu", nhưng `DESIGN.md` chưa nêu vị trí nút và hành vi xóa `sessionStorage` để quay về bước 1).
- Chưa mô tả cách hiển thị thanh `"Bước x/6"` và nút bước 5 khi bỏ qua bước 6 (trường hợp đã phải GPMT theo `LOGIC_PHAP_LY.md` mục 2b).
- Chưa rõ vị trí bảng `tham_quyen` lấy từ `procedures` trong thứ tự 8 thành phần khối kết quả ở `DESIGN.md` mục 3 (trong khi `LOGIC_PHAP_LY.md` mục 2 yêu cầu trang kết quả hiện bảng `tham_quyen` cho ĐTM, GPMT).
- Chưa mô tả cách hiển thị liên kết sang `thu-tuc.html` khi kết quả **ngoài phạm vi**, **không phải thủ tục nào**, hoặc **phải nhiều thủ tục** (ví dụ ĐTM + ĐKMT), cũng như trạng thái lỗi khi không tải được `du-lieu-nganh.json` hoặc `procedures`.

### 2.4. Chi tiết thủ tục (`thu-tuc.html`)
Tham chiếu: `PRD.md` mục 2, mục 3 (`F1`) vs `DESIGN.md` mục 6, mục 7.
- Chưa nêu cột `cap_nhat` (ngày cập nhật trong `procedures`) có hiển thị trên trang chi tiết không và đặt ở vị trí nào.
- Chưa ghi rõ đích đến của nút chính `"Phân loại dự án của bạn"` (`phan-loai.html`).
- Chưa mô tả bố cục cụ thể của trạng thái đang tải và lỗi mạng cho trang này ngoài nguyên tắc chung ở mục 3.

### 2.5. Ước tính phát thải (`phat-thai.html` và `phat-thai.html?sua=<id>`)
Tham chiếu: `PRD.md` mục 2, mục 3 (`F3`, `F4`, `F5`, `F7`), mục 8 vs `DESIGN.md` mục 3, mục 5, mục 6, mục 7.
- **Thiếu mô tả lưu tạm bằng `sessionStorage` và nút "Nhập lại từ đầu"** (`PRD.md` mục 8), cũng như quy tắc tránh xung đột/ghi đè bản nháp khi đang mở chế độ sửa `phat-thai.html?sua=<id>`.
- Chưa nêu khi mở `phat-thai.html?sua=<id>`: có nạp sẵn cột `ten_co_so` (cột này nằm ngoài `dau_vao`), có tự tính và hiện sẵn khối kết quả ngay khi mở trang không, và có nút quay lại danh sách / hủy sửa không.
- Chưa rõ nếu người dùng sửa số liệu **sau khi đã bấm "Tính"** thì nút `"Lưu"` / `"Cập nhật"` có bị khóa lại bắt bấm `"Tính"` trước khi lưu hay tự tính lại.
- Chưa rõ sau khi bấm `"Lưu"` hoặc `"Cập nhật"` thành công thì ở lại trang kèm thông báo và liên kết sang `ban-uoc-tinh.html`, hay tự chuyển trang về `ban-uoc-tinh.html` (`PRD.md` mục 8 ghi `"Cập nhật, quay lại danh sách"`).
- Chưa chỉ rõ vị trí đặt câu cảnh báo mất dữ liệu ẩn danh (`"xóa dữ liệu trình duyệt hoặc đổi máy sẽ không mở lại được bản đã lưu"`) và cách hiển thị lỗi khi không tải được `emission_factors` hoặc khi lưu/cập nhật thất bại.

### 2.6. Bản ước tính của tôi (`ban-uoc-tinh.html`)
Tham chiếu: `PRD.md` mục 2, mục 3 (`F5`, `F6`, `F7`), mục 8 vs `DESIGN.md` mục 5, mục 6, mục 7.
- Chưa mô tả **hình thức và nội dung phần "Xem mở chi tiết ngay trong trang"** khi bấm nút `Xem` (hiện hộp thoại/modal hay mở rộng ngay trong thẻ; hiển thị những trường nào từ `dau_vao`, `created_at`, `updated_at`, nhắc kiểm kê…).
- Chưa mô tả chi tiết **hộp thoại xác nhận Xóa** trong trang (nội dung câu hỏi có kèm `ten_co_so` không, nhãn các nút xác nhận/hủy, trạng thái đang xóa và thông báo khi xóa xong hoặc lỗi).

### 2.7. Về chúng tôi (`ve-chung-toi.html`)
Tham chiếu: `PRD.md` mục 2, mục 6 vs `DESIGN.md` mục 7; `NOI_DUNG_VE_CHUNG_TOI.md`.
- Chưa ghi rõ đích đến của nút chính `"Dùng thử Pow"` (dẫn về `phan-loai.html`, `phat-thai.html` hay `index.html`).
- Chưa nhắc phần chú thích dưới bản đồ (`NOI_DUNG_VE_CHUNG_TOI.md`) và xử lý dự phòng nếu khung nhúng Google Map không tải được khi mất mạng.

---

## 3. Các chức năng (`F1`–`F7` và yêu cầu chung) còn thiếu mô tả

- **F1 (Đọc Supabase):** Thiếu mô tả hiển thị lỗi cụ thể trên từng trang (`index.html`, `thu-tuc.html`, `phat-thai.html`) khi truy vấn bảng `procedures` hoặc `emission_factors` thất bại.
- **F2 (Phân loại 42 ca):** Thiếu mô tả hành vi UI cho việc bỏ qua bước 6, vị trí bảng `tham_quyen` ở trang kết quả, xử lý nhiều thủ tục / ngoài phạm vi, và lưu tạm `sessionStorage`.
- **F3 (Tính phát thải 17 ca):** `js/chung.js` có nhiệm vụ `"định dạng số"`, nhưng `DESIGN.md` chưa quy định chuẩn dấu phân cách hàng nghìn/thập phân khi hiển thị (kiểu Việt `1.234,56` hay kiểu Anh `1,234.56`) và chưa ghi quy tắc làm tròn 2 chữ số thập phân (hiện chỉ ghi trong `HE_SO_PHAT_THAI.md` mục 2).
- **F4 & F5 (Lưu & Sửa trên `estimates`):** Thiếu mô tả luồng điều hướng sau khi Lưu/Cập nhật thành công, trạng thái khi sửa số liệu sau lúc đã bấm Tính, và việc nạp `ten_co_so` khi mở `?sua=<id>`.
- **F6 (Xóa có hỏi lại):** Thiếu mô tả cấu trúc hộp thoại xác nhận xóa, nút bấm bên trong và trạng thái đang xóa/lỗi.
- **F7 (Đăng nhập ẩn danh Supabase):** Thiếu mô tả vị trí đặt câu cảnh báo mất phiên ẩn danh trên `phat-thai.html` và cách báo lỗi nếu `signInAnonymously()` thất bại.
- **Lưu tạm biểu mẫu (`PRD.md` mục 8):** Yêu cầu dùng `sessionStorage` và nút `"Nhập lại từ đầu"` cho cả hai biểu mẫu chưa được đưa vào `DESIGN.md`.
