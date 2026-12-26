# PROMPTS.md: Nhật ký prompt

Phần có trước đồ án: logic và nội dung pháp lý của Pow bản cũ (Bảo xây dựng cùng Claude trong kỳ thực tập). Bộ file .md ban đầu soạn cùng Claude ngày 22/12/2026. Từ mục 1 trở đi là prompt trong Antigravity.

Mẫu ghi:

## Prompt N (ngày, giờ)
**Prompt:** nguyên văn
**Kết quả:** ...
**File thay đổi:** ...

## Prompt 1 (23/12/2026, 15:21)
**Prompt:** Tôi vừa cập nhật PRD.md, AGENTS.md, KICH_BAN_PROMPT.md và NOI_DUNG_VE_CHUNG_TOI.md. Đọc lại các file này. Thêm nguyên văn nội dung MAN_HINH.md vào cuối DESIGN.md, giữ nguyên toàn bộ phần đã có, rồi xóa MAN_HINH.md. Sau đó so sánh PRD.md với DESIGN.md và liệt kê màn hình hoặc chức năng nào còn thiếu mô tả. Chưa viết code. Ghi vào PROMPTS.md theo mẫu.
**Kết quả:** Bị chặn (chưa thực hiện được phần gộp/xóa/so sánh) vì workspace lúc đó chỉ có `Pow_cap_nhat_v4.1/`, chưa có `DESIGN.md` và `PROMPTS.md`. Đã đọc 5 file trong `Pow_cap_nhat_v4.1/` và giữ nguyên `MAN_HINH.md`, báo người dùng bổ sung bộ file đầy đủ.
**File thay đổi:** Không có.

## Prompt 2 (23/12/2026, 15:30)
**Prompt:** tui cập nhật lại rùi
**Kết quả:** Đã đọc lại `PRD.md`, `AGENTS.md`, `KICH_BAN_PROMPT.md`, `NOI_DUNG_VE_CHUNG_TOI.md`, `DESIGN.md`, `LOGIC_PHAP_LY.md`, `HE_SO_PHAT_THAI.md` và `PROMPTS.md` trong `Pow_bo_file_v4/`. Xác nhận nội dung `MAN_HINH.md` đã có sẵn ở cuối `DESIGN.md` (mục 7) và `MAN_HINH.md` đã được bỏ khỏi bộ file. Đã đối chiếu `PRD.md` với `DESIGN.md` và liệt kê các màn hình/chức năng còn thiếu mô tả (menu & chân trang, nút "Nhập lại từ đầu" & `sessionStorage`, bỏ qua bước 6 và bảng `tham_quyen` ở `phan-loai.html`, điều hướng/tính lại và nạp `ten_co_so` khi sửa ở `phat-thai.html`, chi tiết "Xem" và hộp thoại "Xóa" ở `ban-uoc-tinh.html`, đích nút CTA & chi tiết trạng thái tải/lỗi/định dạng số). Chưa viết code.
**File thay đổi:** `Pow_bo_file_v4/PROMPTS.md`.

## Prompt 3 (23/12/2026, 15:34)
**Prompt:** rồi, đóng gói câu trả lời của bạn này lại thành một file .MD nhé
**Kết quả:** Đã đóng gói toàn bộ nội dung đối chiếu `PRD.md` và `DESIGN.md` thành file `SO_SANH_PRD_DESIGN.md` trong `Pow_bo_file_v4/`. Chưa viết code.
**File thay đổi:** `Pow_bo_file_v4/SO_SANH_PRD_DESIGN.md`, `Pow_bo_file_v4/PROMPTS.md`.

## Prompt 4 (25/12/2026, 21:47)
**Prompt:** Thêm nguyên văn phần giữa hai dòng ===== vào cuối file DESIGN.md nằm cùng thư mục với AGENTS.md. Giữ nguyên các phần đã có. Phần này trả lời các điểm trong SO_SANH_PRD_DESIGN.md. Chưa viết code, không tạo thêm file rà soát. Xong thì ghi vào PROMPTS.md theo mẫu và báo tôi.

=====
## 8. Chi tiết đã chốt

**Chung**
- Menu theo thứ tự: Trang chủ, Phân loại thủ tục, Ước tính phát thải, Bản ước tính của tôi, Về chúng tôi. Trang chi tiết thủ tục không nằm trong menu, mở từ ba thẻ ở trang chủ hoặc từ kết quả phân loại. Ở 390px, menu thu vào nút "Menu".
- Chân trang: logo, các liên kết như menu, câu "Đồ án cuối khóa vibe coding. Công cụ tham khảo, không thay thế cơ quan nhà nước."
- Số hiển thị kiểu Việt Nam: 1.234,56. Phát thải làm tròn 2 chữ số khi hiển thị. Ngày hiển thị kiểu 23/12/2026.
- Không tải được dữ liệu: khối đó hiện "Không tải được dữ liệu" và nút "Thử lại", các phần khác vẫn dùng được. Đang tải thì hiện chữ "Đang tải". Không có dữ liệu thì nói rõ là chưa có.

**Trang chủ**
- Mỗi thẻ thủ tục hiện tên và tóm tắt, bấm vào mở trang chi tiết theo id. Nút "Ước tính phát thải" là nút phụ, chỉ có viền.

**Hai biểu mẫu**
- Tự lưu nháp bằng sessionStorage, mỗi biểu mẫu một khóa riêng. Nút "Nhập lại từ đầu" ở cuối biểu mẫu xóa nháp và đưa về trạng thái ban đầu. Chế độ sửa không đọc và không ghi nháp.

**Phân loại thủ tục**
- Nếu đã phải GPMT thì sau bước 5 hiện kết quả ngay, thanh bước ghi "Bước 5/5", nút là "Xem kết quả".
- Bảng thẩm quyền của ĐTM, GPMT đặt ngay sau mục thời điểm và nơi nộp. Không tải được bảng này thì vẫn hiện kết quả phân loại, kèm nút "Thử lại".
- Phải làm nhiều thủ tục thì mỗi thủ tục một khối, có liên kết riêng. Không phải làm thủ tục nào hoặc ngoài phạm vi thì hiện lý do, không có liên kết chi tiết.
- Không tải được du-lieu-nganh.json thì không cho bắt đầu biểu mẫu, hiện lỗi và nút "Thử lại".

**Chi tiết thủ tục**
- Ngày cập nhật hiện bằng chữ nhỏ ở cuối trang. Nút "Phân loại dự án của bạn" mở phan-loai.html.

**Ước tính phát thải**
- Sửa bất kỳ số nào sau khi đã tính thì ẩn kết quả cũ và khóa nút Lưu hoặc Cập nhật cho đến khi bấm Tính lại. Chỉ đổi tên cơ sở thì không cần tính lại.
- Không tải được hệ số thì khóa nút Tính, hiện lỗi và nút "Thử lại".
- Mở bản cần sửa: nạp cả tên cơ sở, tự tính và hiện kết quả ngay, có nút phụ "Hủy sửa" quay về danh sách.
- Lưu hoặc Cập nhật thành công: chuyển sang ban-uoc-tinh.html và hiện thông báo ở đầu trang. Lưu thành công thì xóa nháp. Thất bại, kể cả lỗi đăng nhập ẩn danh: ở lại trang, giữ nguyên số liệu, báo lỗi.
- Câu cảnh báo mất dữ liệu khi xóa dữ liệu trình duyệt hoặc đổi máy đặt ngay dưới nút Lưu.

**Bản ước tính của tôi**
- Nút Xem mở rộng ngay trong thẻ: số liệu đã nhập, Scope 1, Scope 2, tổng, ngày tạo, ngày sửa, câu nhắc kiểm kê nếu đạt ngưỡng.
- Hộp thoại xóa: "Xóa bản ước tính của [tên cơ sở]? Không thể khôi phục." Hai nút "Hủy" và "Xóa". Đang xóa thì khóa cả hai nút. Xong thì bỏ thẻ khỏi danh sách và báo "Đã xóa". Lỗi thì giữ thẻ và báo lỗi.

**Về chúng tôi**
- Nút "Dùng thử Pow" mở phan-loai.html. Dưới bản đồ có chú thích và liên kết "Mở trong Google Maps" để dùng khi khung bản đồ không hiện.
=====
**Kết quả:** Đã thêm nguyên văn mục `## 8. Chi tiết đã chốt` vào cuối `Pow_bo_file_v4/DESIGN.md`, giữ nguyên toàn bộ các phần đã có. Chưa viết code và không tạo thêm file rà soát.
**File thay đổi:** `Pow_bo_file_v4/DESIGN.md`, `Pow_bo_file_v4/PROMPTS.md`.

## Prompt 5 (25/12/2026, 21:49)
**Prompt:** Thư mục gốc của dự án là thư mục chứa AGENTS.md. Từ giờ mọi file mới và Git repo đều tạo trong thư mục đó, không tạo ở ngoài.

Logo của Pow chính là chữ "Pow", không kèm biểu tượng, theo mục 1 của DESIGN.md. Tạo 3 phương án khác nhau về kiểu chữ và cách phối màu, dùng bảng màu trong DESIGN.md. Cho tôi xem cả 3 rồi dừng lại chờ tôi chọn. Chưa viết code trang web. Ghi vào PROMPTS.md theo mẫu.
**Kết quả:** Đã tạo 3 phương án wordmark logo chỉ gồm chữ "Pow" (nền trong suốt, dùng bảng màu trong `DESIGN.md`) trong `Pow_bo_file_v4/assets/` (`logo-phuong-an-1.png`, `logo-phuong-an-2.png`, `logo-phuong-an-3.png`). Chưa viết code trang web và đang dừng lại chờ người dùng chọn phương án.
**File thay đổi:** `Pow_bo_file_v4/assets/logo-phuong-an-1.png`, `Pow_bo_file_v4/assets/logo-phuong-an-2.png`, `Pow_bo_file_v4/assets/logo-phuong-an-3.png`, `Pow_bo_file_v4/PROMPTS.md`.

## Prompt 6 (25/12/2026, 21:54)
**Prompt:** Tôi chọn phương án 3. Lưu thành assets/logo.png và tạo favicon từ đúng file đó. Báo tôi đường dẫn đầy đủ của hai file. Ghi vào PROMPTS.md theo mẫu.
**Kết quả:** Đã lưu phương án 3 thành `Pow_bo_file_v4/assets/logo.png` (`296×128` px), tạo `Pow_bo_file_v4/assets/favicon.png` (`64×64` px) từ đúng `logo.png`, xóa 3 file phương án tạm và báo đường dẫn đầy đủ của hai file.
**File thay đổi:** `Pow_bo_file_v4/assets/logo.png`, `Pow_bo_file_v4/assets/favicon.png`, `Pow_bo_file_v4/PROMPTS.md` (xóa `logo-phuong-an-1.png`, `logo-phuong-an-2.png`, `logo-phuong-an-3.png`).

## Prompt 7 (25/12/2026, 21:57)
**Prompt:** Tạo khung 6 trang theo mục 2 của PRD.md, trong thư mục Pow_bo_file_v4 (thư mục chứa AGENTS.md), cấu trúc file theo mục 4 của DESIGN.md. Menu và chân trang dùng chung, theo mục 8 của DESIGN.md. Dùng assets/logo.png và assets/favicon.png, màu và chữ theo DESIGN.md.

Nội dung để tạm, chưa kết nối Supabase, chưa làm logic tính toán hay phân loại. Mọi liên kết dùng đường dẫn tương đối và phải chạy được ở cả màn hình máy tính lẫn 390px. Ba thẻ thủ tục ở trang chủ dẫn tới thu-tuc.html?id=dtm, gpmt, dkmt.

Đưa kế hoạch ngắn và danh sách file trước, chờ tôi duyệt rồi mới code. Xong thì chạy thử, hướng dẫn tôi cách mở web và ghi vào PROMPTS.md theo mẫu.
**Kết quả:** Đã đưa kế hoạch ngắn và danh sách 17 file dự kiến tạo/cập nhật trong `Pow_bo_file_v4/`, dừng chờ người dùng duyệt trước khi viết code.
**File thay đổi:** Không có.

## Prompt 8 (25/12/2026, 21:58)
**Prompt:** duyệt làm đi nè
**Kết quả:** Đã tạo khung 6 trang HTML (`index.html`, `phan-loai.html`, `thu-tuc.html`, `phat-thai.html`, `ban-uoc-tinh.html`, `ve-chung-toi.html`), `css/style.css`, `js/chung.js`, 6 module `js/trang/*.js`, `package.json` và `.nojekyll` trong `Pow_bo_file_v4/`. Đã kiểm tra cú pháp JS (`node --check`), hàm định dạng trong `js/chung.js` và chạy thử HTTP server cục bộ (16/16 tài nguyên trả mã 200).
**File thay đổi:** `Pow_bo_file_v4/package.json`, `Pow_bo_file_v4/.nojekyll`, `Pow_bo_file_v4/css/style.css`, `Pow_bo_file_v4/js/chung.js`, `Pow_bo_file_v4/js/trang/index.js`, `Pow_bo_file_v4/js/trang/phan-loai.js`, `Pow_bo_file_v4/js/trang/thu-tuc.js`, `Pow_bo_file_v4/js/trang/phat-thai.js`, `Pow_bo_file_v4/js/trang/ban-uoc-tinh.js`, `Pow_bo_file_v4/js/trang/ve-chung-toi.js`, `Pow_bo_file_v4/index.html`, `Pow_bo_file_v4/phan-loai.html`, `Pow_bo_file_v4/thu-tuc.html`, `Pow_bo_file_v4/phat-thai.html`, `Pow_bo_file_v4/ban-uoc-tinh.html`, `Pow_bo_file_v4/ve-chung-toi.html`, `Pow_bo_file_v4/PROMPTS.md`.

## Prompt 9 (25/12/2026, 22:01)
**Prompt:** cách 2 là làm trong code visual studio đúng hong
**Kết quả:** Đã giải thích cách chạy lệnh `python -m http.server 8000` trong Terminal của Visual Studio Code (hoặc PowerShell / Terminal của IDE) tại thư mục `Pow_bo_file_v4`.
**File thay đổi:** `Pow_bo_file_v4/PROMPTS.md`.

## Prompt 10 (25/12/2026, 22:11)
**Prompt:** Xóa hoàn toàn chân trang ở cả 6 trang: HTML, CSS và phần tạo chân trang trong js/chung.js. Giữ nguyên menu đầu trang. Chừa khoảng trống khoảng 48px ở cuối mỗi trang để nội dung không dính sát đáy.

Giữ câu giới hạn sử dụng ở trang chủ và câu lưu ý bắt buộc ở khối kết quả của hai công cụ, theo mục 3 và mục 7 của DESIGN.md.

Sửa PRD.md và DESIGN.md cho khớp: bỏ mọi chỗ nhắc tới chân trang. Không sửa phần khác. Mở lại cả 6 trang để kiểm tra không có lỗi trong Console, rồi ghi vào PROMPTS.md theo mẫu.
**Kết quả:** Đã xóa thẻ `<footer id="site-footer">` ở cả 6 file HTML, xóa CSS chân trang trong `css/style.css` (chỉnh `main` có `padding-bottom: 48px`), xóa phần tạo chân trang trong `js/chung.js`, giữ nguyên menu đầu trang và các câu giới hạn/lưu ý bắt buộc. Đã cập nhật `PRD.md` và `DESIGN.md` bỏ mọi chỗ nhắc tới chân trang. Đã mở lại cả 6 trang qua server cục bộ bằng Chrome headless ở độ rộng `390px`: `footers: 0`, `menuLinks: 5`, `padBottom: 48px`, không tràn ngang (`scrollW: 390`), không có lỗi JavaScript hay tài nguyên nội bộ (chỉ có 1 lỗi mạng `ERR_NAME_NOT_RESOLVED` tải Google Fonts ngoài sandbox do môi trường chạy thử không có mạng).
**File thay đổi:** `Pow_bo_file_v4/index.html`, `Pow_bo_file_v4/phan-loai.html`, `Pow_bo_file_v4/thu-tuc.html`, `Pow_bo_file_v4/phat-thai.html`, `Pow_bo_file_v4/ban-uoc-tinh.html`, `Pow_bo_file_v4/ve-chung-toi.html`, `Pow_bo_file_v4/css/style.css`, `Pow_bo_file_v4/js/chung.js`, `Pow_bo_file_v4/PRD.md`, `Pow_bo_file_v4/DESIGN.md`, `Pow_bo_file_v4/PROMPTS.md`.

## Prompt 11 (25/12/2026, 22:29)
**Prompt:** Đưa dự án lên GitHub. Git repo phải nằm tại thư mục Pow_bo_file_v4 (thư mục chứa AGENTS.md và index.html), không khởi tạo ở DO_AN. Nếu DO_AN hoặc thư mục cha đã là Git repo thì dừng lại và báo tôi.

1. Kiểm tra không có mật khẩu, khóa service_role hoặc file .env. Có file .nojekyll ở thư mục gốc, chưa có thì tạo.
2. Ghi mục này vào PROMPTS.md theo mẫu.
3. Kiểm tra git config user.name và user.email. Nếu chưa có thì hỏi tôi, không tự điền.
4. Thêm toàn bộ file, commit với message "Khung 6 trang Pow", đặt nhánh chính là main.
5. Kết nối với https://github.com/nguyenbao214/POW_Tracuuphaplymoitruong.git và push.

Không dùng force push. Nếu có lỗi, giải thích lỗi trước rồi mới sửa. Xong thì báo tôi kết quả git status và git remote -v.
**Kết quả:** Đã kiểm tra không có `.env`, mật khẩu hay `service_role`, xác nhận `.nojekyll` đã có, `DO_AN` và các thư mục cha chưa là Git repo, `user.name` (`nguyenbao214`) và `user.email` (`user.email` là `[email]`) đã cấu hình. Đã khởi tạo Git tại `Pow_bo_file_v4`, commit `"Khung 6 trang Pow"` trên nhánh `main`, kết nối remote `origin` tới `https://github.com/nguyenbao214/POW_Tracuuphaplymoitruong.git` và thực hiện push.
**File thay đổi:** `Pow_bo_file_v4/PROMPTS.md` (cùng toàn bộ file trong repo mới khởi tạo tại `Pow_bo_file_v4`).

## Prompt 12 (25/12/2026, 22:39)
**Prompt:** Lỗi: các phần tử có thuộc tính hidden vẫn hiện ra. Ở phan-loai.html cả 6 bước hiện cùng lúc, ở phat-thai.html nút "Hủy sửa" hiện khi không ở chế độ sửa. Nguyên nhân có thể là các class như .form-group và .btn đặt display, ghi đè hidden.

Thêm quy tắc [hidden] { display: none !important; } vào phần đầu css/style.css. Kiểm tra lại: phan-loai.html chỉ hiện đúng một bước, Tiếp tục và Quay lại chạy đủ 6 bước; phat-thai.html chỉ hiện "Hủy sửa" khi có ?sua= trên URL; hộp thoại xóa ở ban-uoc-tinh.html vẫn mở và đóng được. Chỉ sửa lỗi này.

Ghi vào PROMPTS.md theo mẫu, commit "Sửa lỗi phần tử ẩn vẫn hiện" và push.
**Kết quả:** Đã thêm `[hidden] { display: none !important; }` vào phần đầu `css/style.css`. Kiểm tra qua Chrome headless: `phan-loai.html` chỉ hiện đúng 1 bước mỗi lần và chuyển đủ 6 bước khi bấm Tiếp tục/Quay lại; `phat-thai.html` ẩn nút "Hủy sửa" khi không có `?sua=` (`display: none`) và hiện khi có `?sua=mau-1` (`display: flex`); hộp thoại xóa ở `ban-uoc-tinh.html` mở (`flex`) và đóng (`none`) bình thường. Đã commit `"Sửa lỗi phần tử ẩn vẫn hiện"` và push lên `origin/main`.
**File thay đổi:** `Pow_bo_file_v4/css/style.css`, `Pow_bo_file_v4/PROMPTS.md`.

## Prompt 13 (26/12/2026, 09:00)
**Prompt:** Viết supabase/schema.sql và supabase/seed.sql theo mục 5 của DESIGN.md, bật RLS đúng như mô tả. Hệ số lấy từ HE_SO_PHAT_THAI.md, thủ tục lấy từ du-lieu-thu-tuc.json, giữ nguyên câu chữ và con số, không tự thêm hay làm tròn. Có đủ ràng buộc, trigger updated_at và lệnh grant như mô tả.

seed.sql phải chạy lại nhiều lần được mà không lỗi và không tạo dòng trùng. Sau khi viết, tự đối chiếu: procedures có 3 dòng, emission_factors có 7 dòng (5 nhiên liệu, 2 lưới điện), từng hệ số khớp HE_SO_PHAT_THAI.md.

Chưa kết nối web, không tự chạy SQL trên Supabase. Giải thích từng chính sách RLS bằng một câu. Ghi vào PROMPTS.md theo mẫu, commit "Thêm schema và seed Supabase" và push.
**Kết quả:** Đã tạo `Pow_bo_file_v4/supabase/schema.sql` (đủ 3 bảng `procedures`, `emission_factors`, `estimates`, các ràng buộc `check`/`not null`/`references`, trigger `trg_estimates_updated_at`, bật RLS cho cả 3 bảng, 6 chính sách RLS và các lệnh `revoke`/`grant` đúng quyền) và `Pow_bo_file_v4/supabase/seed.sql` (dùng `on conflict (id) do update` để chạy lại nhiều lần không lỗi và không trùng). Đã đối chiếu bằng script Node: `procedures` có 3 dòng khớp nguyên văn `du-lieu-thu-tuc.json`, `emission_factors` có 7 dòng (5 `nhien_lieu`, 2 `luoi_dien`) khớp đúng từng hệ số trong `HE_SO_PHAT_THAI.md`. Chưa kết nối web và không chạy SQL lên Supabase. Đã giải thích từng chính sách RLS, commit `"Thêm schema và seed Supabase"` và push lên `origin/main`.
**File thay đổi:** `Pow_bo_file_v4/supabase/schema.sql`, `Pow_bo_file_v4/supabase/seed.sql`, `Pow_bo_file_v4/PROMPTS.md`.

## Prompt 14 (26/12/2026, 10:58)
**Prompt:** Tạo js/supabase.js với:
- URL: https://ehakojtrxmhmbozcusup.supabase.co
- Khóa publishable: sb_publishable_0QdldWzaeeCOYMaYovVy7g_L_SQ_g-K

Trang chủ lấy ba thẻ thủ tục từ bảng procedures. Trang thu-tuc.html đọc id trên URL và hiện đầy đủ nội dung, có trạng thái đang tải, lỗi mạng, id không tồn tại. Xóa nội dung tạm ở hai trang này. Chưa thêm đăng nhập ẩn danh, chưa làm trang khác.

Chạy thử với cả ba id dtm, gpmt, dkmt và một id sai, kiểm tra Console không có lỗi. Ghi vào PROMPTS.md theo mẫu, commit "Kết nối Supabase cho trang chủ và chi tiết" và push.
**Kết quả:** Đã tạo `js/supabase.js` dùng `@supabase/supabase-js@2.49.8` từ CDN với URL và khóa publishable được cung cấp (chưa thêm đăng nhập ẩn danh). Đã bổ sung các hàm dùng chung trong `js/chung.js` và cập nhật `index.html`, `js/trang/index.js`, `thu-tuc.html`, `js/trang/thu-tuc.js` để đọc dữ liệu thật từ bảng `procedures`, xóa toàn bộ nội dung tạm, hiển thị dữ liệu bằng `textContent`, và xử lý đủ trạng thái đang tải, trống, lỗi mạng kèm nút "Thử lại", cũng như trường hợp không có `id` hoặc `id` không tồn tại. Kiểm tra bằng Chrome headless qua HTTP server cục bộ trên `index.html`, `thu-tuc.html`, `thu-tuc.html?id=dtm`, `gpmt`, `dkmt`, `khong-ton-tai` và mô phỏng chặn mạng: tất cả tải đúng dữ liệu/trạng thái mong muốn và Console/Network không có lỗi. Đã commit `"Kết nối Supabase cho trang chủ và chi tiết"` và push lên `origin/main`.
**File thay đổi:** `Pow_bo_file_v4/js/supabase.js`, `Pow_bo_file_v4/js/chung.js`, `Pow_bo_file_v4/index.html`, `Pow_bo_file_v4/js/trang/index.js`, `Pow_bo_file_v4/thu-tuc.html`, `Pow_bo_file_v4/js/trang/thu-tuc.js`, `Pow_bo_file_v4/PROMPTS.md`.

## Prompt 15 (26/12/2026, 11:33)
**Prompt:** Bước 1. Viết js/logic-phat-thai.js là hàm thuần, export tinhPhatThai(dauVao, heSo), theo HE_SO_PHAT_THAI.md. Viết test đọc mục phat_thai của ca-kiem-thu.json, đủ 17 ca. Chạy test và báo kết quả từng ca. Nếu có ca sai thì sửa code, không sửa đáp án trong ca-kiem-thu.json.

Bước 2. Chỉ khi đạt đủ 17/17 ca mới làm giao diện phat-thai.html:
- Lấy hệ số từ bảng emission_factors, có trạng thái đang tải, lỗi mạng và nút Thử lại.
- Đủ ô nhập theo mục 7 của HE_SO_PHAT_THAI.md: diesel lò hơi/máy phát, diesel xe, xăng và loại xăng, LPG công nghiệp, LPG thương mại, điện, hai ô khối lượng riêng điền sẵn kèm dòng ghi là giả định.
- Năm mặc định là 2024. Năm 2025, 2026 hiện ghi chú chưa tìm thấy hệ số chính thức.
- Kết quả gồm Scope 1 (tCO2e), Scope 2 (tCO2), tổng, hệ số đã dùng kèm nguồn, danh sách nguồn chưa tính, nhắc kiểm kê đúng câu ở mục 6, và ghi chú Scope 2 chưa gồm CH4, N2O.
- Nhập sai thì báo lỗi ngay dưới ô, không hiện kết quả cũ. Sửa số liệu sau khi tính thì phải bấm Tính lại.
- Xóa hết chữ "mẫu", "khung tạm" ở trang này.

Nút Lưu để mờ, kèm chữ cho biết chức năng lưu sẽ có ở bước sau. Chưa làm đăng nhập ẩn danh. Kiểm tra ở màn hình máy tính và 390px, Console không có lỗi. Ghi vào PROMPTS.md theo mẫu, commit "Thêm công cụ ước tính phát thải" và push.
**Kết quả:** Đã viết hàm thuần `tinhPhatThai(dauVao, heSo)` trong `js/logic-phat-thai.js` và bộ test 17 ca `tests/phat-thai.test.js` đọc `ca-kiem-thu.json`; chạy `node --test` đạt 17/17 ca (`E1`–`E17`). Sau khi đạt 17/17 ca, đã hoàn thiện `phat-thai.html` và `js/trang/phat-thai.js`: tải hệ số từ bảng `emission_factors` (có trạng thái đang tải, lỗi mạng và nút "Thử lại"), đủ ô nhập theo mục 7 `HE_SO_PHAT_THAI.md`, năm mặc định `2024`, ghi chú cho năm `2025`/`2026`, hiển thị đủ Scope 1 (`tCO2e`), Scope 2 (`tCO2`), tổng, hệ số đã dùng kèm nguồn, nguồn chưa tính, nhắc kiểm kê đúng câu mục 6, ghi chú Scope 2 chưa gồm CH4/N2O, báo lỗi ngay dưới ô và ẩn kết quả cũ khi sửa số liệu, xóa hết chữ "mẫu"/"khung tạm", để mờ nút Lưu kèm chú thích (chưa làm đăng nhập ẩn danh). Kiểm tra bằng Chrome headless ở 1280px và 390px đều không tràn ngang và Console/Network không có lỗi. Đã commit `"Thêm công cụ ước tính phát thải"` và push lên `origin/main`.
**File thay đổi:** `Pow_bo_file_v4/js/logic-phat-thai.js`, `Pow_bo_file_v4/tests/phat-thai.test.js`, `Pow_bo_file_v4/phat-thai.html`, `Pow_bo_file_v4/js/trang/phat-thai.js`, `Pow_bo_file_v4/PROMPTS.md`.

## Prompt 16 (26/12/2026, 11:49)
**Prompt:** Bước 1. Ở đầu phat-thai.html, trước biểu mẫu, thêm ghi chú: "Phù hợp nhất với cơ sở phát thải chủ yếu từ xăng, dầu diesel, LPG và điện lưới, như văn phòng, cửa hàng, xưởng nhỏ. Nếu cơ sở dùng than, khí tự nhiên, hơi mua ngoài, có kho lạnh, xử lý nước thải, chăn nuôi hoặc phát thải từ quá trình sản xuất như xi măng, thép, hóa chất, kết quả sẽ thấp hơn thực tế." Cập nhật PRD.md cho khớp. Không sửa công thức.

Bước 2. Làm lưu, sửa, xóa theo mục 5 và mục 6 của DESIGN.md:
- Đăng nhập ẩn danh chỉ khi bấm Lưu lần đầu. Mở ban-uoc-tinh.html mà chưa có phiên thì hiện trạng thái trống, không tạo người dùng.
- phat-thai.html: Lưu vào bảng estimates, tên cơ sở bắt buộc, lưu scope1, scope2 chưa làm tròn.
- ban-uoc-tinh.html: xem, sửa, xóa. Sửa mở phat-thai.html?sua=<id>, nạp lại dữ liệu và phải tính lại trước khi cập nhật. Xóa phải hỏi lại.
- Khóa nút khi đang xử lý, báo thành công hoặc lỗi rõ ràng sau mỗi thao tác. Hiển thị tên cơ sở bằng textContent.
- Xóa hết nội dung tạm ở hai trang này.

Chạy lại 17 ca test, thử đủ lưu, xem, sửa, xóa, rồi xóa các bản ghi thử. Ghi vào PROMPTS.md theo mẫu, commit "Thêm lưu, sửa, xóa bản ước tính" và push.
**Kết quả:** Đã thêm ghi chú phạm vi phù hợp ở đầu `phat-thai.html` trước biểu mẫu và cập nhật `PRD.md` (không sửa công thức trong `js/logic-phat-thai.js`). Đã bổ sung `layPhienHienTai()` và `baoDamPhienDangNhap()` trong `js/supabase.js` (chỉ đăng nhập ẩn danh khi bấm Lưu lần đầu; mở `ban-uoc-tinh.html` khi chưa có phiên chỉ hiện trạng thái trống). Đã hoàn thiện lưu/cập nhật trong `phat-thai.html` và `js/trang/phat-thai.js` (bắt buộc tên cơ sở 1–100 ký tự, lưu `scope1`/`scope2` chưa làm tròn, khóa nút kèm biểu tượng xoay khi đang xử lý, nạp bản cần sửa tại `?sua=<id>` và yêu cầu bấm Tính lại nếu sửa số liệu trước khi cập nhật), và danh sách/xem/sửa/xóa trong `ban-uoc-tinh.html` và `js/trang/ban-uoc-tinh.js` (xóa nội dung tạm, hiển thị tên cơ sở bằng `textContent`, hộp thoại xác nhận xóa, báo thành công/lỗi rõ ràng). Đã chạy `node --test` đạt 17/17 ca, chạy thử toàn bộ luồng mở không phiên, lưu, xem, sửa, cập nhật, id sửa không tồn tại và xóa sạch bản ghi thử trên Chrome headless kết nối Supabase thật (0 lỗi Console/Network, không tràn ngang ở 390px). Đã commit `"Thêm lưu, sửa, xóa bản ước tính"` và push lên `origin/main`.
**File thay đổi:** `Pow_bo_file_v4/PRD.md`, `Pow_bo_file_v4/js/supabase.js`, `Pow_bo_file_v4/phat-thai.html`, `Pow_bo_file_v4/js/trang/phat-thai.js`, `Pow_bo_file_v4/ban-uoc-tinh.html`, `Pow_bo_file_v4/js/trang/ban-uoc-tinh.js`, `Pow_bo_file_v4/PROMPTS.md`.

## Prompt 17 (26/12/2026, 21:15)
**Prompt:** Bước 1. Viết js/logic-phan-loai.js là hàm thuần, export phanLoai(dauVao, duLieuNganh), theo LOGIC_PHAP_LY.md. Loại hình và ngưỡng lấy từ du-lieu-nganh.json. Không tự thêm ngưỡng hay điều luật. Viết tests/phan-loai.test.js đọc mục phan_loai của ca-kiem-thu.json, đủ 42 ca. Chạy test và báo số ca đạt, nêu rõ ca nào sai. Nếu có ca sai thì sửa code, không sửa đáp án trong ca-kiem-thu.json.

Bước 2. Chỉ khi đạt đủ 42/42 ca mới thay khung tạm ở phan-loai.html bằng biểu mẫu thật:
- 6 bước theo mục 2b của LOGIC_PHAP_LY.md, ô phụ chỉ hiện khi cần. Ngày lập hồ sơ mặc định là hôm nay.
- Đã phải GPMT thì hiện kết quả ngay sau bước 5, theo mục 8 của DESIGN.md.
- Số âm, không phải số, hoặc loại hình có ngưỡng mà thiếu công suất: báo lỗi dưới ô, không cho sang bước tiếp.
- Quay lại không mất dữ liệu. Có lưu nháp bằng sessionStorage và nút "Nhập lại từ đầu". Sửa câu trả lời thì ẩn kết quả cũ.
- Kết quả theo đúng thứ tự ở mục 3 của DESIGN.md, có lý do, căn cứ và liên kết sang thu-tuc.html. Bảng thẩm quyền của ĐTM, GPMT lấy từ bảng procedures.
- Xóa hết chữ "mẫu" và "tạm" trên trang này.

Chạy lại toàn bộ test, phải đạt cả 17 ca phát thải và 42 ca phân loại. Thử trên trình duyệt ở máy tính và 390px, Console không có lỗi. Ghi vào PROMPTS.md theo mẫu, commit "Thêm phân loại thủ tục" và push.
**Kết quả:** Đã viết hàm thuần `phanLoai(dauVao, duLieuNganh)` trong `js/logic-phan-loai.js` theo đúng `LOGIC_PHAP_LY.md` và `tests/phan-loai.test.js` đọc 42 ca từ `ca-kiem-thu.json`; chạy `node --test` đạt 42/42 ca phân loại ngay lần đầu. Sau khi đạt 42/42 ca, đã hoàn thiện biểu mẫu 6 bước và kết quả tại `phan-loai.html` và `js/trang/phan-loai.js` (tải `du-lieu-nganh.json`, lấy bảng thẩm quyền ĐTM/GPMT từ bảng `procedures`, hiện ô phụ theo điều kiện, ngày mặc định hôm nay, bỏ qua bước 6 và hiện `"Bước 5/5"` / `"Xem kết quả"` khi đã phải GPMT, báo lỗi dưới ô nếu nhập âm/không hợp lệ/thiếu công suất, lưu nháp `sessionStorage`, giữ dữ liệu khi Quay lại, ẩn kết quả cũ khi sửa, nút `"Nhập lại từ đầu"`, xóa hết chữ `"mẫu"`/`"tạm"`). Chạy lại `node --test` đạt toàn bộ 59/59 ca (42 phân loại + 17 phát thải) và kiểm tra Chrome headless ở 1280px và 390px đều không tràn ngang, Console/Network không có lỗi. Đã commit `"Thêm phân loại thủ tục"` và push lên `origin/main`.
**File thay đổi:** `Pow_bo_file_v4/js/logic-phan-loai.js`, `Pow_bo_file_v4/tests/phan-loai.test.js`, `Pow_bo_file_v4/phan-loai.html`, `Pow_bo_file_v4/js/trang/phan-loai.js`, `Pow_bo_file_v4/PROMPTS.md`.

## Prompt 18 (26/12/2026, 21:39)
**Prompt:** Bước 1. Đọc lại NOI_DUNG_VE_CHUNG_TOI.md từ ổ đĩa, trong thư mục Pow_bo_file_v4. Chạy git diff cho file này và tóm tắt tôi đã sửa gì. Nếu file không khác bản đã commit thì dừng lại và báo tôi, chưa làm bước 2.

Bước 2. Hoàn thiện ve-chung-toi.html đúng theo file đó:
- Giữ nguyên câu chữ của tôi, không thêm thông tin tôi chưa cung cấp. Thấy lỗi chính tả hoặc chỗ mâu thuẫn với LOGIC_PHAP_LY.md, HE_SO_PHAT_THAI.md thì báo tôi, không tự sửa.
- Thay khung tạm bằng mã iframe Google Maps trong file, rộng 100%. Dưới bản đồ có chú thích và liên kết "Mở trong Google Maps" dẫn đúng địa điểm đó, không dẫn về trang chủ Google Maps.
- Giữ nút "Dùng thử Pow" mở phan-loai.html.
- Xóa hết chữ "tạm" và tên file .md trên trang này. Không đưa dòng "Trạng thái" và phần hướng dẫn thay mã bản đồ lên trang.
- Đổi dòng "Trạng thái" trong NOI_DUNG_VE_CHUNG_TOI.md thành "Bảo đã duyệt ngày 26/12/2026".

Kiểm tra ở máy tính và 390px: bản đồ hiện, không tràn ngang, Console không có lỗi do code của trang. Chạy lại test, phải đạt 59/59. Ghi vào PROMPTS.md theo mẫu, commit "Hoàn thiện trang Về chúng tôi" và push cả NOI_DUNG_VE_CHUNG_TOI.md.
**Kết quả:** Đã kiểm tra `git diff NOI_DUNG_VE_CHUNG_TOI.md` xác nhận có thay đổi từ Bảo (thêm ngành/trường, bỏ câu dựng lại cho đồ án vibe coding, tách danh sách nguồn bằng dấu chấm `•`). Đã hoàn thiện `ve-chung-toi.html` giữ nguyên câu chữ, gắn đúng mã `<iframe>` Google Maps rộng 100%, chú thích và liên kết `"Mở trong Google Maps"` trỏ đúng `227 Nguyen Van Cu, Ho Chi Minh`, giữ nút `"Dùng thử Pow"` (`phan-loai.html`), xóa hết chữ `"tạm"`, tên file `.md`, dòng `"Trạng thái"` và hướng dẫn thay mã bản đồ; đồng thời cập nhật dòng `Trạng thái` trong `NOI_DUNG_VE_CHUNG_TOI.md` thành `Bảo đã duyệt ngày 26/12/2026` (và báo lại các điểm chính tả/cách viết hoa, phần liệt kê thiếu hai nguồn ngoài phạm vi so với `HE_SO_PHAT_THAI.md` mà không tự sửa). Chạy `node --test` đạt 59/59 ca và kiểm tra trên Chrome headless ở 1280px và 390px: bản đồ hiển thị đúng, không tràn ngang, Console không có lỗi. Đã commit `"Hoàn thiện trang Về chúng tôi"` và push lên `origin/main`.
**File thay đổi:** `Pow_bo_file_v4/ve-chung-toi.html`, `Pow_bo_file_v4/NOI_DUNG_VE_CHUNG_TOI.md`, `Pow_bo_file_v4/PROMPTS.md`.

## Prompt 19 (26/12/2026, 21:51)
**Prompt:** Chỉ sửa câu chữ, không đổi giao diện hay logic:
1. index.html: đổi "mà cơ sở cần thực hiện" thành "mà dự án đầu tư mới cần thực hiện".
2. ve-chung-toi.html và NOI_DUNG_VE_CHUNG_TOI.md:
- "chưa gồm môi chất lạnh, than, khí tự nhiên, nước thải, Scope 3" thành "chưa gồm môi chất lạnh, than, khí tự nhiên, nước thải, quá trình công nghiệp, hơi mua ngoài, Scope 3".
- "chuyên ngành Quản Lý Môi Trường – Trường đại học Khoa Học Tự Nhiên" thành "chuyên ngành Quản lý Môi trường – Trường Đại học Khoa học Tự nhiên".
- "công văn công bố" thành "Công văn công bố".
Ghi vào PROMPTS.md theo mẫu, commit "Sửa câu chữ trang chủ và Về chúng tôi" và push.
**Kết quả:** Đã cập nhật đúng câu chữ yêu cầu ở `index.html`, `ve-chung-toi.html` và `NOI_DUNG_VE_CHUNG_TOI.md` mà không thay đổi giao diện hay logic. Đã kiểm tra `git diff`, ghi vào `PROMPTS.md`, commit `"Sửa câu chữ trang chủ và Về chúng tôi"` và push lên `origin/main`.
**File thay đổi:** `Pow_bo_file_v4/index.html`, `Pow_bo_file_v4/ve-chung-toi.html`, `Pow_bo_file_v4/NOI_DUNG_VE_CHUNG_TOI.md`, `Pow_bo_file_v4/PROMPTS.md`.

## Prompt 20 (26/12/2026, 21:59)
**Prompt:** Kiểm tra toàn bộ web theo bảng nghiệm thu ở mục 6 của PRD.md và quy tắc trong AGENTS.md. Chỉ kiểm tra và báo cáo, CHƯA sửa code.

- Mở cả 6 trang trên link GitHub Pages thật, ở máy tính và 390px. Bấm hết menu, thẻ, nút, liên kết.
- Thử id sai ở thu-tuc.html và ở phat-thai.html?sua=. Thử lưu, sửa, xóa một bản ước tính, rồi xóa bản thử.
- Tìm chữ "tạm", "mẫu" còn sót từ khung cũ, khóa bí mật, lỗi Console, file không còn dùng.
- Chạy node --test.

Xếp lỗi thành 3 nhóm: phải sửa trước khi nộp, nên sửa, có thể bỏ qua. Mỗi lỗi ghi trang, cách tái hiện, cách sửa đề xuất. Không có lỗi thì nói rõ, không cố tìm cho đủ. Ghi vào PROMPTS.md theo mẫu, commit "Rà soát trước khi nộp" và push.
**Kết quả:** Đã kiểm tra toàn bộ repo và mở trực tiếp cả 6 trang trên `https://nguyenbao214.github.io/POW_Tracuuphaplymoitruong/` ở `1280×800` và `390×844` (kèm thử `thu-tuc.html?id=khong-ton-tai`, `phat-thai.html?sua=khong-ton-tai`, luồng phân loại, luồng lưu/xem/sửa/xóa trên `estimates` và xóa sạch bản ghi thử). Kết quả `node --test` đạt 59/59 ca; không còn chữ `"tạm"`/`"mẫu"` từ khung cũ, không có khóa bí mật, không có `innerHTML`, không có file thừa. Chưa sửa code; đã báo cáo 0 lỗi nhóm phải sửa trước khi nộp, 1 lỗi nhóm nên sửa (HTTP 400 trong Console khi `?sua=` là chuỗi không phải UUID và trình duyệt đã có phiên ẩn danh), và 1 điểm nhỏ có thể bỏ qua (2 thẻ `<h1>` trong DOM ở `thu-tuc.html`). Đã commit `"Rà soát trước khi nộp"` và push lên `origin/main`.
**File thay đổi:** `Pow_bo_file_v4/PROMPTS.md`.

## Prompt 21 (26/12/2026, 22:11)
**Prompt:** Viết README.md ở thư mục gốc làm báo cáo đồ án, tiếng Việt có dấu, câu ngắn, dễ đọc. Chỉ ghi những gì có thật trong repo và PROMPTS.md, không bịa số liệu, không quảng cáo.

Đầu trang: tên đồ án, sinh viên Nguyễn Hoàng Bảo, link website https://nguyenbao214.github.io/POW_Tracuuphaplymoitruong/ và link GitHub https://github.com/nguyenbao214/POW_Tracuuphaplymoitruong

Các mục:
1. Mô tả dự án: lĩnh vực, vấn đề cần giải quyết, thương hiệu Pow do tôi tự xây dựng, logo (chèn assets/logo.png, nêu rõ logo được tạo trước khi làm giao diện). Ghi rõ phần có trước đồ án theo đoạn đầu PROMPTS.md.
2. Các trang: bảng 6 trang, mỗi trang một link và chức năng. Nêu trang nào là Trang chủ, Về chúng tôi, Chi tiết. Nói các trang liên kết với nhau thế nào.
3. Chức năng và database: vì sao dùng Supabase; ba bảng và vai trò; insert, update, delete nằm ở trang nào, thử ra sao; đăng nhập ẩn danh và RLS giải thích dễ hiểu; phân loại thủ tục; tính phát thải; Google Map; kiểm thử 59 ca.
4. Các file .md: bảng tên file, tác dụng. Giải thích kỹ PRD.md và DESIGN.md dùng để làm gì, khác nhau thế nào.
5. Các prompt: bảng theo đúng thứ tự trong PROMPTS.md, gồm số, thời gian, tóm tắt prompt, kết quả. Không bỏ prompt nào, ghi cả lần bị chặn hoặc lỗi. Dẫn link sang PROMPTS.md để xem nguyên văn.
6. Đối chiếu yêu cầu đề bài: bảng 7 tiêu chí và bằng chứng. Không tự chấm điểm.
7. Giới hạn và cách chạy trên máy.

Chụp 4 ảnh từ web thật: trang chủ, kết quả phân loại, kết quả phát thải, danh sách bản ước tính. Lưu vào assets/bao-cao/ và chèn vào mục phù hợp. Dùng tên cơ sở giả, chụp xong thì xóa bản thử.

Trong PROMPTS.md, thay địa chỉ email của tôi bằng [email]. Không sửa phần khác của nhật ký, không sửa lịch sử Git.

Kiểm tra mọi link và ảnh trong README.md. Ghi prompt này vào PROMPTS.md, cập nhật bảng ở mục 5 cho khớp, commit "Thêm báo cáo đồ án" và push.
**Kết quả:** Đã chụp 4 ảnh minh họa từ trang web thật trên GitHub Pages vào `assets/bao-cao/` (`trang-chu.png`, `ket-qua-phan-loai.png`, `ket-qua-phat-thai.png`, `ban-uoc-tinh.png`) với tên cơ sở giả (`Xưởng minh họa A`) và xóa sạch bản ghi thử khỏi `estimates`. Đã thay địa chỉ email trong Prompt 11 của `PROMPTS.md` bằng `[email]` (không sửa phần nhật ký khác hay lịch sử Git). Đã viết `README.md` đủ 7 mục theo đúng dữ liệu thật trong repo và `PROMPTS.md`, cập nhật bảng mục 5 đủ Prompt 1–21, kiểm tra mọi liên kết nội bộ và đường dẫn ảnh đều tồn tại hợp lệ. Đã commit `"Thêm báo cáo đồ án"` và push lên `origin/main`.
**File thay đổi:** `Pow_bo_file_v4/README.md`, `Pow_bo_file_v4/PROMPTS.md`, `Pow_bo_file_v4/assets/bao-cao/trang-chu.png`, `Pow_bo_file_v4/assets/bao-cao/ket-qua-phan-loai.png`, `Pow_bo_file_v4/assets/bao-cao/ket-qua-phat-thai.png`, `Pow_bo_file_v4/assets/bao-cao/ban-uoc-tinh.png`.

## Prompt 22 (26/12/2026, 22:26)
**Prompt:** Trong README.md, chỉ sửa bảng "Các trang" ở mục 2: đổi link ở cột "File & liên kết" thành địa chỉ web thật, dạng https://nguyenbao214.github.io/POW_Tracuuphaplymoitruong/<tên file>. Riêng thu-tuc.html dẫn tới thu-tuc.html?id=dtm. Giữ nguyên chữ hiển thị và các phần khác.
Kiểm tra 6 link đều mở được. Ghi vào PROMPTS.md, thêm dòng tương ứng vào bảng mục 5, commit "Sửa link trang trong báo cáo" và push.
**Kết quả:** Đã đổi đúng 6 liên kết ở cột "File & liên kết" trong bảng mục 2 của `README.md` sang URL GitHub Pages thật (trong đó `thu-tuc.html` trỏ tới `https://nguyenbao214.github.io/POW_Tracuuphaplymoitruong/thu-tuc.html?id=dtm`), giữ nguyên chữ hiển thị và các phần khác, đồng thời bổ sung dòng 22 vào bảng mục 5. Đã kiểm tra HTTP cả 6 liên kết đều trả mã 200 và mở được. Đã commit `"Sửa link trang trong báo cáo"` và push lên `origin/main`.
**File thay đổi:** `Pow_bo_file_v4/README.md`, `Pow_bo_file_v4/PROMPTS.md`.

## Prompt 23 (26/12/2026, 22:53)
**Prompt:** File Bao_cao_do_an_Pow.pdf đã nằm sẵn trong thư mục Pow_bo_file_v4. Không sửa nội dung file này.
1. Thêm link tới file ở đầu README.md, dưới link GitHub: "Báo cáo PDF: Bao_cao_do_an_Pow.pdf", dùng đường dẫn tương đối.
2. Ghi vào PROMPTS.md theo mẫu, thêm dòng tương ứng vào bảng mục 5 của README.md.
3. Commit "Thêm báo cáo PDF" và push. Kiểm tra file PDF đã có trong commit, báo tôi kết quả git status.
**Kết quả:** Đã thêm liên kết tương đối `Bao_cao_do_an_Pow.pdf` ở đầu `README.md` ngay dưới link GitHub (không sửa nội dung file PDF), cập nhật `PROMPTS.md` và thêm dòng 23 vào bảng mục 5 của `README.md`. Đã commit `"Thêm báo cáo PDF"` gồm cả `Bao_cao_do_an_Pow.pdf`, kiểm tra `git show --stat HEAD` xác nhận file PDF có trong commit, kiểm tra `git status` sạch và push lên `origin/main`.
**File thay đổi:** `Pow_bo_file_v4/README.md`, `Pow_bo_file_v4/PROMPTS.md`, `Pow_bo_file_v4/Bao_cao_do_an_Pow.pdf`.
