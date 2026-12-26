# Pow – Trợ lý tuân thủ môi trường

- **Sinh viên thực hiện:** Nguyễn Hoàng Bảo
- **Website:** https://nguyenbao214.github.io/POW_Tracuuphaplymoitruong/
- **Mã nguồn GitHub:** https://github.com/nguyenbao214/POW_Tracuuphaplymoitruong
- **Báo cáo PDF:** [Bao_cao_do_an_Pow.pdf](Bao_cao_do_an_Pow.pdf)

---

## 1. Mô tả dự án

Pow thuộc lĩnh vực tuân thủ pháp lý môi trường và ước tính phát thải khí nhà kính tại Việt Nam.

Người mới làm tư vấn môi trường và sinh viên thường gặp hai vướng mắc:
1. Để biết một dự án đầu tư mới phải làm thủ tục môi trường nào, cần đối chiếu nhiều văn bản sửa đổi, bổ sung chồng lên nhau.
2. Khi cần ước tính sơ bộ phát thải Scope 1 và Scope 2 cho cơ sở quy mô nhỏ, người làm phải tự tra hệ số nhiên liệu, hệ số lưới điện và tính thủ công.

Pow là thương hiệu do Bảo tự xây dựng cho đồ án cuối khóa vibe coding, không phải đơn vị tư vấn và không thay thế cơ quan nhà nước.

![Logo Pow](assets/logo.png)

Logo của Pow là chữ "Pow" (wordmark, không kèm biểu tượng), sử dụng bảng màu của dự án và được tạo thành [assets/logo.png](assets/logo.png) cùng [assets/favicon.png](assets/favicon.png) **trước** khi xây dựng giao diện (Prompt 5 và Prompt 6).

**Phần có trước đồ án (theo [PROMPTS.md](PROMPTS.md)):**
- Logic và nội dung pháp lý của Pow bản cũ do Bảo xây dựng cùng Claude trong kỳ thực tập.
- Bộ file `.md` ban đầu được soạn cùng Claude ngày 22/12/2026.
- Từ Prompt 1 ngày 23/12/2026 trở đi là quá trình thiết kế, lập trình, kiểm thử và triển khai trong Antigravity.

---

## 2. Các trang

Ứng dụng gồm 6 trang HTML thuần dùng ES modules (`<script type="module">`):

| Trang | File & liên kết | Vai trò | Chức năng chính |
|---|---|---|---|
| Trang chủ | [index.html](https://nguyenbao214.github.io/POW_Tracuuphaplymoitruong/index.html) | **Trang chủ** | Giới thiệu Pow, hai nút vào hai công cụ chính, hiển thị 3 thẻ thủ tục đọc từ Supabase, câu giới hạn sử dụng |
| Phân loại thủ tục | [phan-loai.html](https://nguyenbao214.github.io/POW_Tracuuphaplymoitruong/phan-loai.html) | Công cụ phân loại | Biểu mẫu tối đa 6 bước cho dự án đầu tư mới, hiện kết quả kèm lý do, căn cứ, bảng thẩm quyền từ Supabase và liên kết sang trang chi tiết |
| Chi tiết thủ tục | [thu-tuc.html](https://nguyenbao214.github.io/POW_Tracuuphaplymoitruong/thu-tuc.html?id=dtm) | **Chi tiết** | Nhận `?id=dtm`, `gpmt`, `dkmt` trên URL để hiển thị thẩm quyền, hồ sơ, quy trình, thời hạn, mẫu văn bản, căn cứ và ngày cập nhật; xử lý khi thiếu hoặc sai `id` |
| Ước tính phát thải | [phat-thai.html](https://nguyenbao214.github.io/POW_Tracuuphaplymoitruong/phat-thai.html) | Công cụ phát thải | Tính Scope 1 và Scope 2 theo hệ số từ Supabase, hỗ trợ lưu mới (`insert`) và sửa bản đã lưu tại `?sua=<id>` (`update`) |
| Bản ước tính của tôi | [ban-uoc-tinh.html](https://nguyenbao214.github.io/POW_Tracuuphaplymoitruong/ban-uoc-tinh.html) | Quản lý bản lưu | Danh sách các bản ước tính của người dùng hiện tại, hỗ trợ xem chi tiết, chuyển sang sửa và xóa (`delete`) có hộp thoại xác nhận |
| Về chúng tôi | [ve-chung-toi.html](https://nguyenbao214.github.io/POW_Tracuuphaplymoitruong/ve-chung-toi.html) | **Về chúng tôi** | Câu chuyện xây dựng Pow, nguồn dữ liệu, giới hạn công cụ, bản đồ Google Map nhúng và nút dẫn vào công cụ phân loại |

**Cách các trang liên kết với nhau:**
- Đầu mọi trang dùng chung thanh menu 5 mục do [js/chung.js](js/chung.js) tạo: `Trang chủ`, `Phân loại thủ tục`, `Ước tính phát thải`, `Bản ước tính của tôi`, `Về chúng tôi`. Ở màn hình `390px`, menu thu gọn vào nút `Menu`.
- Trang chi tiết [thu-tuc.html](thu-tuc.html) không nằm trong menu; người dùng mở trang này từ 3 thẻ thủ tục ở [index.html](index.html) hoặc từ nút xem chi tiết trong kết quả của [phan-loai.html](phan-loai.html).
- Từ [thu-tuc.html](thu-tuc.html) có nút `Phân loại dự án của bạn` và nút `Về trang chủ`; từ [ve-chung-toi.html](ve-chung-toi.html) có nút `Dùng thử Pow` dẫn tới [phan-loai.html](phan-loai.html).
- Sau khi bấm `Lưu` hoặc `Cập nhật` thành công ở [phat-thai.html](phat-thai.html), trang chuyển hướng sang [ban-uoc-tinh.html](ban-uoc-tinh.html); bấm `Sửa` ở [ban-uoc-tinh.html](ban-uoc-tinh.html) sẽ mở `phat-thai.html?sua=<id>`.

![Trang chủ Pow](assets/bao-cao/trang-chu.png)

---

## 3. Chức năng và database

### Vì sao dùng Supabase
Website chạy tĩnh bằng HTML, CSS, JavaScript thuần trên GitHub Pages, không có máy chủ backend riêng. Supabase cung cấp cơ sở dữ liệu PostgreSQL kèm REST API để trình duyệt đọc trực tiếp dữ liệu thủ tục, hệ số phát thải, đồng thời hỗ trợ xác thực ẩn danh và phân quyền Row Level Security (RLS) để mỗi người dùng lưu, sửa, xóa dữ liệu của riêng mình. Người quản lý có thể sửa nội dung thủ tục hoặc hệ số trong Supabase Dashboard mà không cần sửa code web.

### Ba bảng và vai trò ([supabase/schema.sql](supabase/schema.sql), [supabase/seed.sql](supabase/seed.sql))
1. `procedures` (chỉ đọc): lưu 3 thủ tục (`dtm`, `gpmt`, `dkmt`) nạp từ [du-lieu-thu-tuc.json](du-lieu-thu-tuc.json), gồm tên, tóm tắt, căn cứ, bảng thẩm quyền (`jsonb`), hồ sơ (`jsonb`), quy trình (`jsonb`), thời hạn, mẫu văn bản và ngày cập nhật.
2. `emission_factors` (chỉ đọc): lưu 7 dòng hệ số nạp theo [HE_SO_PHAT_THAI.md](HE_SO_PHAT_THAI.md), gồm 5 nhiên liệu (`do_co_dinh`, `do_xe`, `xang_xe`, `lpg_cn`, `lpg_tm`) và 2 hệ số lưới điện (`dien_2023`, `dien_2024`).
3. `estimates` (người dùng sửa được): lưu các bản ước tính do người dùng tạo, gồm `id`, `user_id` (liên kết `auth.users`), `ten_co_so` (1–100 ký tự), `nam` (2023–2026), `dau_vao` (`jsonb`), `scope1`, `scope2` (lưu số chưa làm tròn), `created_at` và `updated_at` (có trigger tự cập nhật khi sửa).

### Thao tác dữ liệu (`insert`, `update`, `delete`)
- **`insert`:** thực hiện tại [phat-thai.html](phat-thai.html) khi người dùng tính xong, nhập tên cơ sở và bấm `Lưu`.
- **`update`:** thực hiện tại `phat-thai.html?sua=<id>` (mở từ nút `Sửa` ở [ban-uoc-tinh.html](ban-uoc-tinh.html)); hệ thống nạp lại tên cơ sở và số liệu, tự tính lại theo hệ số hiện có, và khóa nút `Cập nhật` nếu sửa số cho tới khi bấm `Tính` lại.
- **`delete`:** thực hiện tại [ban-uoc-tinh.html](ban-uoc-tinh.html) khi bấm `Xóa` và xác nhận trong hộp thoại trong trang (`Xóa bản ước tính của [tên cơ sở]? Không thể khôi phục.`).
- **Cách đã thử:** đã chạy thử trên web thật với bản ghi tên giả (`Xưởng minh họa A` và `Bản rà soát tự động`), kiểm tra đủ các bước lưu mới, xem chi tiết, sửa số liệu, cập nhật và xóa sạch bản ghi thử sau khi kiểm tra.

### Đăng nhập ẩn danh và RLS ([js/supabase.js](js/supabase.js))
- Trang web chỉ gọi `signInAnonymously()` khi người dùng bấm `Lưu` lần đầu ở [phat-thai.html](phat-thai.html). Khi mở [ban-uoc-tinh.html](ban-uoc-tinh.html) mà trình duyệt chưa có phiên đăng nhập, trang chỉ hiện trạng thái trống và không tạo người dùng mới.
- Cả 3 bảng đều bật RLS và cấp quyền `grant` tối thiểu trong [supabase/schema.sql](supabase/schema.sql):
  - `procedures` và `emission_factors`: vai trò `anon` và `authenticated` chỉ được `select` (chỉ đọc).
  - `estimates`: chỉ vai trò `authenticated` (bao gồm phiên ẩn danh) mới được `select`, `insert`, `update`, `delete` các dòng thỏa `user_id = auth.uid()` (lệnh `update` có cả `using` và `with check`).
- Nhờ vậy, mỗi trình duyệt chỉ xem, sửa và xóa được bản ước tính do chính mình lưu. Nếu xóa dữ liệu trình duyệt hoặc đổi máy, người dùng sẽ không mở lại được các bản đã lưu trước đó.

### Phân loại thủ tục ([js/logic-phan-loai.js](js/logic-phan-loai.js))
- Tải danh mục loại hình, ngưỡng lớn và Phụ lục XVI từ [du-lieu-nganh.json](du-lieu-nganh.json).
- Kiểm tra phạm vi ngày lập hồ sơ (`18/05/2026` – `28/02/2027`), xét lần lượt GPMT (Bước A), ĐTM theo mọi điểm `a, b, c, d, đ, e, g` (Bước B) và ĐKMT/nơi nộp/thời điểm (Bước C và Mục 6).
- Biểu mẫu trên [phan-loai.html](phan-loai.html) lưu nháp bằng `sessionStorage`, hiện ô phụ theo điều kiện, tự chuyển sang `Bước 5/5` (`Xem kết quả`) khi đã phải GPMT, và lấy bảng thẩm quyền ĐTM/GPMT từ bảng `procedures`.

![Kết quả phân loại thủ tục](assets/bao-cao/ket-qua-phan-loai.png)

### Tính phát thải ([js/logic-phat-thai.js](js/logic-phat-thai.js))
- Tải hệ số từ bảng `emission_factors`, tính Scope 1 (diesel cố định, diesel xe, xăng khoáng/E5/E10, LPG công nghiệp, LPG thương mại) theo công thức IPCC 2006 / Quyết định 2626/QĐ-BTNMT với GWP AR5 (`CH4 = 28`, `N2O = 265`) và Scope 2 theo điện lưới (năm 2025, 2026 dùng tạm hệ số 2024 kèm ghi chú).
- Chỉ làm tròn 2 chữ số khi hiển thị; lưu và so ngưỡng nhắc kiểm kê `3.000` tấn trên số chưa làm tròn. Hiển thị tên cơ sở bằng `textContent`.

![Kết quả ước tính phát thải](assets/bao-cao/ket-qua-phat-thai.png)

![Danh sách bản ước tính đã lưu](assets/bao-cao/ban-uoc-tinh.png)

### Google Map
- Trang [ve-chung-toi.html](ve-chung-toi.html) nhúng khung `<iframe>` Google Maps rộng 100% cho địa điểm Trường Đại học Khoa học Tự nhiên, ĐHQG-HCM (227 Nguyễn Văn Cừ, TP. Hồ Chí Minh), kèm chú thích và liên kết `Mở trong Google Maps` dẫn đúng địa điểm đó.

### Kiểm thử 59 ca
- Bộ test chạy bằng `node --test` (dùng `node:test`), đọc trực tiếp dữ liệu từ [ca-kiem-thu.json](ca-kiem-thu.json):
  - [tests/phan-loai.test.js](tests/phan-loai.test.js): 42 ca phân loại thủ tục (đạt 42/42).
  - [tests/phat-thai.test.js](tests/phat-thai.test.js): 17 ca ước tính phát thải (đạt 17/17).
  - Tổng cộng: **59/59 ca đạt**.

---

## 4. Các file `.md`

| File | Tác dụng |
|---|---|
| [PRD.md](PRD.md) | Tài liệu yêu cầu sản phẩm: mục tiêu, 6 trang, 7 chức năng (`F1`–`F7`), phạm vi không làm, ràng buộc nội dung, luồng dùng và 7 tiêu chí nghiệm thu |
| [DESIGN.md](DESIGN.md) | Tài liệu thiết kế giao diện, kỹ thuật và dữ liệu: nhận diện/logo, bảng màu, chữ viết, bố cục, cấu trúc thư mục, schema/RLS Supabase và chi tiết hành vi từng trang |
| [LOGIC_PHAP_LY.md](LOGIC_PHAP_LY.md) | Nguồn quy tắc pháp lý duy nhất cho hàm phân loại ĐTM, GPMT, ĐKMT, đầu vào/đầu ra, cấu trúc biểu mẫu 6 bước và 42 ca kiểm thử |
| [HE_SO_PHAT_THAI.md](HE_SO_PHAT_THAI.md) | Công thức tính, 5 hệ số nhiên liệu, 2 hệ số lưới điện, nguồn trích dẫn, cấu trúc `estimates.dau_vao` và 17 ca kiểm thử |
| [AGENTS.md](AGENTS.md) | Bộ quy tắc làm việc cho AI trong dự án (không tự sửa ngưỡng luật/hệ số, dùng `textContent`, không lộ khóa bí mật, chạy `node --test`, ghi `PROMPTS.md`) |
| [PROMPTS.md](PROMPTS.md) | Nhật ký toàn bộ các prompt theo thứ tự thời gian kèm kết quả và danh sách file thay đổi |
| [NOI_DUNG_VE_CHUNG_TOI.md](NOI_DUNG_VE_CHUNG_TOI.md) | Nội dung đã duyệt cho trang `ve-chung-toi.html` gồm câu chuyện, nguồn dữ liệu, giới hạn và mã nhúng Google Maps |
| [KICH_BAN_PROMPT.md](KICH_BAN_PROMPT.md) | Kịch bản các bước prompt mẫu dùng để triển khai lần lượt từng phần của dự án |
| [SO_SANH_PRD_DESIGN.md](SO_SANH_PRD_DESIGN.md) | Bản đối chiếu các điểm thiếu mô tả giữa `PRD.md` và `DESIGN.md` trước khi chốt mục 8 của `DESIGN.md` |
| [README.md](README.md) | Báo cáo tổng kết đồ án (file hiện tại) |

**`PRD.md` và `DESIGN.md` dùng để làm gì, khác nhau thế nào:**
- [PRD.md](PRD.md) định nghĩa **sản phẩm làm cái gì và cần đạt gì**: xác định đối tượng sử dụng, câu hỏi sản phẩm giải quyết, danh sách trang, các chức năng bắt buộc/khuyến khích (`F1`–`F7`), phạm vi loại trừ và bảng tiêu chí nghiệm thu.
- [DESIGN.md](DESIGN.md) định nghĩa **làm như thế nào về mặt giao diện, kỹ thuật và dữ liệu**: quy định logo, mã màu, kiểu chữ, kích thước màn hình (`1080px` / `390px`), kiến trúc ES modules không bước build, cấu trúc từng bảng Supabase kèm RLS và `grant`, cũng như trạng thái nút/lỗi/hành vi chi tiết của từng màn hình.
- Nói ngắn gọn: `PRD.md` là bản mô tả **yêu cầu và phạm vi**, còn `DESIGN.md` là bản thiết kế **cách thể hiện và triển khai kỹ thuật** để đáp ứng các yêu cầu trong `PRD.md`.

---

## 5. Các prompt

Xem nguyên văn toàn bộ nhật ký prompt tại [PROMPTS.md](PROMPTS.md).

| STT | Thời gian | Tóm tắt prompt | Kết quả |
|---|---|---|---|
| 1 | 23/12/2026, 15:21 | Yêu cầu đọc các file mới cập nhật, gộp `MAN_HINH.md` vào `DESIGN.md`, xóa `MAN_HINH.md` và so sánh `PRD.md` với `DESIGN.md` | **Bị chặn** do workspace lúc đó chỉ có `Pow_cap_nhat_v4.1/`, chưa có `DESIGN.md` và `PROMPTS.md`; chưa sửa file |
| 2 | 23/12/2026, 15:30 | Báo đã cập nhật lại bộ file đầy đủ | Đọc lại toàn bộ tài liệu trong `Pow_bo_file_v4/`, xác nhận mục 7 đã có trong `DESIGN.md`, liệt kê các điểm thiếu mô tả giữa `PRD.md` và `DESIGN.md` |
| 3 | 23/12/2026, 15:34 | Đóng gói kết quả đối chiếu thành một file `.md` | Tạo [SO_SANH_PRD_DESIGN.md](SO_SANH_PRD_DESIGN.md); chưa viết code |
| 4 | 25/12/2026, 21:47 | Thêm nguyên văn mục `8. Chi tiết đã chốt` vào cuối `DESIGN.md` | Đã bổ sung nguyên văn mục 8 vào [DESIGN.md](DESIGN.md); chưa viết code |
| 5 | 25/12/2026, 21:49 | Ấn định thư mục gốc tại `Pow_bo_file_v4` và tạo 3 phương án wordmark logo "Pow" để chọn | Tạo 3 phương án ảnh logo trong `assets/`, dừng chờ chọn |
| 6 | 25/12/2026, 21:54 | Chọn phương án 3, lưu thành `assets/logo.png` và tạo `assets/favicon.png` | Lưu `assets/logo.png` (`296×128`), tạo `assets/favicon.png` (`64×64`), xóa 3 file phương án tạm |
| 7 | 25/12/2026, 21:57 | Đưa kế hoạch và danh sách file tạo khung 6 trang theo `PRD.md` và `DESIGN.md` | Đưa kế hoạch và danh sách 17 file, dừng chờ duyệt trước khi code |
| 8 | 25/12/2026, 21:58 | Duyệt thực hiện khung 6 trang | Tạo 6 trang HTML, `css/style.css`, `js/chung.js`, 6 module `js/trang/*.js`, `package.json`, `.nojekyll`; kiểm tra server cục bộ đạt 16/16 tài nguyên mã 200 |
| 9 | 25/12/2026, 22:01 | Hỏi cách chạy server tĩnh trong Visual Studio Code | Giải thích cách chạy `python -m http.server 8000` trong Terminal tại thư mục dự án |
| 10 | 25/12/2026, 22:11 | Xóa hoàn toàn chân trang ở cả 6 trang, giữ menu đầu trang, chừa khoảng trống 48px cuối trang, cập nhật `PRD.md` và `DESIGN.md` | Xóa footer khỏi HTML/CSS/`js/chung.js`, đặt `padding-bottom: 48px`, cập nhật `PRD.md` và `DESIGN.md`; kiểm tra 6 trang ở 390px không lỗi JS |
| 11 | 25/12/2026, 22:29 | Khởi tạo Git tại `Pow_bo_file_v4`, kiểm tra không lộ bí mật, commit `"Khung 6 trang Pow"` và push lên GitHub | Kiểm tra sạch bí mật, cấu hình `[email]`, khởi tạo repo nhánh `main`, commit và push lên `origin/main` |
| 12 | 25/12/2026, 22:39 | **Sửa lỗi:** phần tử có `[hidden]` vẫn hiển thị do class CSS ghi đè `display` | Thêm `[hidden] { display: none !important; }` vào đầu `css/style.css`; kiểm tra lại các bước ẩn/hiện ở `phan-loai.html`, `phat-thai.html`, `ban-uoc-tinh.html`, commit và push |
| 13 | 26/12/2026, 09:00 | Viết `supabase/schema.sql` và `supabase/seed.sql` đủ ràng buộc, trigger, RLS, `grant`, idempotent | Tạo `schema.sql` và `seed.sql` (3 thủ tục, 7 hệ số), đối chiếu khớp 100% nguồn dữ liệu, giải thích 6 chính sách RLS, commit và push |
| 14 | 26/12/2026, 10:58 | Tạo `js/supabase.js` và kết nối `index.html`, `thu-tuc.html` với bảng `procedures` | Tạo `js/supabase.js` (`@supabase/supabase-js@2.49.8`), nạp dữ liệu thật và đủ trạng thái tải/lỗi/sai `id` trên 2 trang, kiểm tra không lỗi Console, commit và push |
| 15 | 26/12/2026, 11:33 | Viết `js/logic-phat-thai.js` + 17 ca test, đạt 17/17 mới làm giao diện `phat-thai.html` (nút Lưu tạm để mờ) | Đạt 17/17 ca test; hoàn thiện giao diện tính phát thải đọc `emission_factors`, kiểm tra 1280px và 390px không lỗi, commit và push |
| 16 | 26/12/2026, 11:49 | Thêm ghi chú phạm vi ở đầu `phat-thai.html`, cập nhật `PRD.md`, làm đăng nhập ẩn danh và lưu/sửa/xóa trên `estimates` | Cập nhật `PRD.md`, hoàn thiện `layPhienHienTai`/`baoDamPhienDangNhap` và đầy đủ CRUD trên `phat-thai.html` + `ban-uoc-tinh.html`, đạt 17/17 test và thử CRUD thật, commit và push |
| 17 | 26/12/2026, 21:15 | Viết `js/logic-phan-loai.js` + 42 ca test, đạt 42/42 mới làm giao diện 6 bước `phan-loai.html` | Đạt 42/42 ca phân loại (59/59 toàn bộ); hoàn thiện biểu mẫu 6 bước/bỏ qua bước 6 khi GPMT, tải `du-lieu-nganh.json` và bảng thẩm quyền từ Supabase, kiểm tra 1280px và 390px, commit và push |
| 18 | 26/12/2026, 21:39 | Kiểm tra `git diff` của `NOI_DUNG_VE_CHUNG_TOI.md` rồi hoàn thiện `ve-chung-toi.html` và cập nhật dòng trạng thái đã duyệt | Tóm tắt thay đổi của Bảo, báo các điểm chính tả/thiếu mục mà không tự sửa, hoàn thiện `ve-chung-toi.html` kèm `<iframe>` Google Maps, đạt 59/59 test, commit và push |
| 19 | 26/12/2026, 21:51 | Chỉ sửa câu chữ ở `index.html`, `ve-chung-toi.html` và `NOI_DUNG_VE_CHUNG_TOI.md` | Cập nhật đúng 4 điểm câu chữ theo yêu cầu, không đổi giao diện/logic, commit và push |
| 20 | 26/12/2026, 21:59 | Rà soát toàn bộ web live trên GitHub Pages theo `PRD.md` mục 6 và `AGENTS.md`, chưa sửa code | Chạy `node --test` đạt 59/59, kiểm tra cả 6 trang ở 1280px và 390px trên GitHub Pages, báo cáo 0 lỗi phải sửa, 1 lỗi nên sửa (HTTP 400 khi `?sua=` không phải UUID), 1 điểm bỏ qua, commit và push |
| 21 | 26/12/2026, 22:11 | Viết `README.md` báo cáo đồ án, chụp 4 ảnh từ web thật, ẩn email trong `PROMPTS.md`, commit và push | Chụp 4 ảnh vào `assets/bao-cao/` (đã xóa bản ghi thử), thay email bằng `[email]` trong `PROMPTS.md`, viết `README.md`, kiểm tra mọi link và ảnh, commit và push |
| 22 | 26/12/2026, 22:26 | Đổi 6 link trong bảng "Các trang" mục 2 của `README.md` sang địa chỉ GitHub Pages thật (`thu-tuc.html` trỏ `?id=dtm`) | Đã cập nhật 6 link trong bảng mục 2 (giữ nguyên chữ hiển thị và phần khác), kiểm tra cả 6 link mở được mã 200, cập nhật `PROMPTS.md`, commit và push |
| 23 | 26/12/2026, 22:53 | Thêm link tương đối tới `Bao_cao_do_an_Pow.pdf` ở đầu `README.md`, cập nhật `PROMPTS.md`, commit `"Thêm báo cáo PDF"` và push | Đã thêm liên kết `Bao_cao_do_an_Pow.pdf` dưới link GitHub trong `README.md` (giữ nguyên file PDF), cập nhật bảng mục 5 và `PROMPTS.md`, commit file PDF cùng thay đổi và push lên `origin/main` |

---

## 6. Đối chiếu yêu cầu đề bài

Đối chiếu theo 7 tiêu chí trong mục 6 của [PRD.md](PRD.md):

| Tiêu chí | Bằng chứng trong dự án |
|---|---|
| Trang chủ, Về chúng tôi, Chi tiết | Cả 3 trang [index.html](index.html), [ve-chung-toi.html](ve-chung-toi.html) và [thu-tuc.html](thu-tuc.html) mở được và liên kết qua lại đầy đủ qua menu và thẻ thủ tục |
| Có database | Kết nối Supabase trong [js/supabase.js](js/supabase.js) với 3 bảng trong [supabase/schema.sql](supabase/schema.sql); trang chủ, chi tiết và phân loại đọc `procedures`, trang phát thải đọc `emission_factors` |
| Ít nhất 2 thao tác sửa database | Đủ cả 3 thao tác `insert` (Lưu ở `phat-thai.html`), `update` (Sửa/Cập nhật ở `phat-thai.html?sua=<id>`) và `delete` (Xóa có xác nhận ở `ban-uoc-tinh.html`) trên bảng `estimates` |
| Nhúng | Khung `<iframe>` Google Maps nhúng trực tiếp tại [ve-chung-toi.html](ve-chung-toi.html) |
| File `.md` | Đầy đủ bộ tài liệu `.md` trong repo (liệt kê ở mục 4) |
| GitHub công khai | Repo công khai tại https://github.com/nguyenbao214/POW_Tracuuphaplymoitruong, không chứa khóa bí mật hay `.env` |
| Deploy | Triển khai qua GitHub Pages tại https://nguyenbao214.github.io/POW_Tracuuphaplymoitruong/, có `.nojekyll` và đã kiểm tra ở máy tính lẫn `390px` |

---

## 7. Giới hạn và cách chạy trên máy

### Giới hạn của công cụ
- **Phân loại thủ tục:** chỉ áp dụng cho dự án đầu tư mới có ngày lập hồ sơ từ `18/05/2026` đến hết `28/02/2027` theo Nghị quyết 66.19/2026/NQ-CP; chưa xử lý cơ sở đang hoạt động, dự án mở rộng hoặc hồ sơ ngoài khoảng thời gian này.
- **Ước tính phát thải:** chỉ là ước tính phục vụ học tập cho xăng, dầu diesel, LPG và điện lưới; chưa tính môi chất lạnh, than, khí tự nhiên, nước thải, quá trình công nghiệp, hơi mua ngoài và Scope 3. Hệ số điện lưới năm 2025, 2026 dùng tạm hệ số năm 2024; khối lượng riêng xăng (`0,74 kg/lít`) và diesel (`0,84 kg/lít`) là giá trị giả định.
- **Lưu trữ dữ liệu người dùng:** sử dụng đăng nhập ẩn danh theo trình duyệt, nên xóa dữ liệu trình duyệt hoặc đổi thiết bị sẽ không mở lại được các bản ước tính đã lưu.
- **Điểm nhỏ ghi nhận khi rà soát (Prompt 20):** khi trình duyệt đã có phiên ẩn danh và người dùng mở `phat-thai.html?sua=<chuỗi không phải UUID>`, giao diện báo lỗi rõ ràng nhưng vẫn gửi truy vấn khiến Console ghi mã `400`.

### Cách chạy trên máy
Vì các trang dùng ES modules (`<script type="module">`), không mở trực tiếp bằng cách bấm đúp file `.html` mà cần chạy qua một HTTP server tĩnh tại thư mục gốc của repo:

1. Chạy server tĩnh (chọn một trong hai cách):
   - Bằng Python:
     ```bash
     python -m http.server 8000
     ```
     Sau đó mở trình duyệt tại `http://localhost:8000`.
   - Hoặc trong Visual Studio Code: cài extension **Live Server**, bấm chuột phải vào [index.html](index.html) và chọn **Open with Live Server**.
2. Chạy bộ kiểm thử 59 ca (yêu cầu đã cài Node.js):
   ```bash
   node --test
   ```
