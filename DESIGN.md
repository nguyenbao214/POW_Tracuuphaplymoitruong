# DESIGN.md: Thiết kế giao diện và dữ liệu

## 1. Nhận diện
- **Tên:** Pow. Dòng phụ: Trợ lý tuân thủ môi trường.
- **Logo:** `assets/logo.png`, phải có **trước** khi làm giao diện và dùng đúng một file này ở đầu trang và favicon. Logo chính là chữ "Pow" (wordmark), không kèm biểu tượng; phân biệt bằng kiểu chữ, màu và khoảng cách chữ. Đọc được ở cỡ favicon 32px. Không dùng logo hoặc ảnh của thương hiệu khác.
- **Giọng văn:** ngắn, rõ, xưng "Pow", gọi người đọc là "bạn".

## 2. Màu và chữ (kế thừa Pow cũ)

| Vai trò | Mã |
|---|---|
| Nền trang | `#eef2ee` |
| Nền thẻ | `#ffffff` |
| Chữ chính | `#182019` |
| Chữ phụ | `#5a6a60` |
| Màu chính | `#2f6f4f` |
| Màu phụ (phát thải) | `#1c5c78` |
| Cảnh báo | chữ `#8a4a12`, nền `#fbeedd` |
| Đường viền | `#d8ddd8` |

Tiêu đề: Source Serif 4. Nội dung: IBM Plex Sans. Cỡ chữ nội dung tối thiểu 16px.

## 3. Bố cục
- Chiều rộng nội dung tối đa 1080px. Dùng được ở 390px, không tràn ngang.
- Biểu mẫu phân loại chia 6 bước theo mục 2b của `LOGIC_PHAP_LY.md`, có nút Quay lại và giữ dữ liệu đã nhập.
- Kết quả phân loại, đúng thứ tự: tên thủ tục; thời điểm và nơi nộp; lý do; căn cứ; ngày lập hồ sơ; ghi chú; liên kết sang trang chi tiết; câu "Công cụ tham khảo, không thay thế người có chuyên môn hoặc cơ quan nhà nước."
- Kết quả phát thải, đúng thứ tự: tổng, Scope 1, Scope 2; hệ số đã dùng kèm năm và nguồn; các nguồn chưa tính; nhắc kiểm kê nếu đạt ngưỡng; câu "Kết quả là ước tính học tập, không thay báo cáo kiểm kê khí nhà kính."
- Mọi ô nhập có nhãn và đơn vị. Không chỉ dùng màu để báo lỗi.
- Luôn có trạng thái: đang tải, trống, lỗi mạng.

## 4. Kỹ thuật
- HTML, CSS, JavaScript thuần, nhiều trang, không cần bước build. Đường dẫn tương đối để chạy trên GitHub Pages.
- Supabase JS qua CDN, ghim phiên bản cụ thể.
- Dùng ES modules cho cả trình duyệt (`<script type="module">`) và test. `package.json` chỉ có `"private": true`, `"type": "module"` và script test, không cài thư viện nào.
- Trang dùng module không mở được bằng cách bấm đúp file; khi thử trên máy phải chạy qua một server tĩnh.

```text
index.html, phan-loai.html, thu-tuc.html, phat-thai.html, ban-uoc-tinh.html, ve-chung-toi.html
assets/logo.png, assets/favicon.png
css/style.css
js/logic-phan-loai.js     hàm thuần, export phanLoai(dauVao, duLieuNganh)
js/logic-phat-thai.js     hàm thuần, export tinhPhatThai(dauVao, heSo)
js/supabase.js            kết nối, đăng nhập ẩn danh
js/chung.js               menu, định dạng số
js/trang/<tên-trang>.js   phần gắn giao diện của từng trang
tests/*.test.js           đọc ca-kiem-thu.json
supabase/schema.sql, supabase/seed.sql
package.json, .nojekyll
du-lieu-nganh.json, du-lieu-thu-tuc.json, ca-kiem-thu.json và các file .md
```

`du-lieu-nganh.json` được web tải bằng `fetch` đường dẫn tương đối. `du-lieu-thu-tuc.json` chỉ dùng để viết `seed.sql`; web đọc thủ tục từ Supabase.

## 5. Database (Supabase)

**`procedures`** (chỉ đọc)

| Cột | Kiểu |
|---|---|
| `id` | text, khóa chính: `dtm`, `gpmt`, `dkmt` |
| `ten`, `tom_tat`, `can_cu`, `thoi_han`, `mau_van_ban` | text not null |
| `tham_quyen` | jsonb not null, mảng `{co_quan, truong_hop}` |
| `ho_so`, `quy_trinh` | jsonb not null, mảng chuỗi |
| `cap_nhat` | date not null |

**`emission_factors`** (chỉ đọc): `id` text khóa chính; `loai` text (`nhien_lieu` hoặc `luoi_dien`); `ten`, `don_vi_nhap`, `nguon` text not null; `ef_co2`, `ef_ch4`, `ef_n2o`, `ncv`, `khoi_luong_rieng`, `he_so_dien` numeric, để NULL khi không áp dụng; `nam` int; `ghi_chu` text.

**`estimates`** (người dùng sửa được)

| Cột | Kiểu và ràng buộc |
|---|---|
| `id` | uuid, khóa chính, mặc định `gen_random_uuid()` |
| `user_id` | uuid not null, mặc định `auth.uid()`, tham chiếu `auth.users(id)` on delete cascade |
| `ten_co_so` | text not null, sau khi bỏ khoảng trắng dài 1–100 ký tự |
| `nam` | int not null, từ 2023 đến 2026 |
| `dau_vao` | jsonb not null, theo mục 7 của `HE_SO_PHAT_THAI.md` |
| `scope1`, `scope2` | numeric not null, >= 0 |
| `created_at`, `updated_at` | timestamptz not null, mặc định `now()`; trigger tự cập nhật `updated_at` khi sửa |

**Quyền, bật RLS cho cả ba bảng:**
- `procedures`, `emission_factors`: `anon` và `authenticated` chỉ được đọc.
- `estimates`: chỉ `authenticated` (người đăng nhập ẩn danh thuộc vai trò này) được đọc, thêm, sửa, xóa khi `user_id = auth.uid()`. Lệnh sửa có cả `using` và `with check`.
- Viết rõ lệnh `grant` trong `schema.sql`, đúng các quyền trên và không hơn. Project Supabase mới không tự mở bảng cho web, nên thiếu `grant` thì web báo lỗi quyền dù RLS đúng.

**Đăng nhập ẩn danh:** chỉ gọi khi người dùng bấm Lưu lần đầu. Mở `ban-uoc-tinh.html` mà chưa có phiên thì hiện trạng thái trống, không tạo người dùng mới. Báo cho người dùng: xóa dữ liệu trình duyệt hoặc đổi máy sẽ không mở lại được bản đã lưu.

## 6. Hành vi trang

- **`thu-tuc.html`:** không có `id` thì hiện tiêu đề "Chọn thủ tục" và ba thẻ. `id` sai thì hiện "Không tìm thấy thủ tục này" và ba thẻ. Không tự chuyển trang.
- **`ban-uoc-tinh.html`:** mới sửa nằm trên. Mỗi bản có tên, năm, Scope 1, Scope 2, tổng, nút Xem, Sửa, Xóa. Xem mở chi tiết ngay trong trang. Xóa phải hỏi lại bằng hộp thoại trong trang.
- **Sửa:** mở `phat-thai.html?sua=<id>`, nạp `dau_vao` vào biểu mẫu, nút Lưu đổi thành "Cập nhật". Không tìm thấy bản đó thì báo rõ và cho quay lại danh sách.
- **Tên cơ sở** bắt buộc khi lưu, 1–100 ký tự.

## 7. Từng màn hình

Áp dụng 5 nguyên tắc: thứ bậc thị giác, khoảng trắng, tương phản, chữ viết, nút kêu gọi hành động. Mỗi màn hình chỉ có một nút chính.

| Màn hình | Bố cục và thành phần | Nút chính | Ở 390px |
|---|---|---|---|
| `index.html` | Tiêu đề và mô tả 2 dòng; hai thẻ công cụ; ba thẻ thủ tục từ database; câu giới hạn sử dụng | Phân loại thủ tục | Các thẻ xếp dọc |
| `phan-loai.html` | Thanh "Bước x/6"; một nhóm câu hỏi mỗi bước; Quay lại và Tiếp tục; khối kết quả | Tiếp tục, bước cuối là Xem kết quả | Một cột, nút rộng hết khung |
| `thu-tuc.html` | Tên và tóm tắt; bảng thẩm quyền; hồ sơ; các bước đánh số; thời hạn; mẫu văn bản; căn cứ | Phân loại dự án của bạn | Bảng thành thẻ xếp dọc |
| `phat-thai.html` | Năm và tên cơ sở; nhóm Scope 1; nhóm Scope 2; khối kết quả | Tính, sau khi có kết quả là Lưu | Kết quả nằm dưới biểu mẫu |
| `ban-uoc-tinh.html` | Danh sách thẻ: tên, năm, Scope 1, Scope 2, tổng, Xem, Sửa, Xóa | Tạo bản ước tính mới | Một thẻ mỗi hàng |
| `ve-chung-toi.html` | Câu chuyện; nguồn dữ liệu; giới hạn; phần nhúng | Dùng thử Pow | Khung nhúng rộng 100% |

**Trạng thái của nút và ô nhập**
- Rê chuột: đổi màu nhẹ. Dùng bàn phím: có viền nhìn thấy rõ.
- Đang xử lý: biểu tượng xoay, khóa nút để không gửi hai lần.
- Chưa đủ điều kiện: nút mờ, có chữ cho biết còn thiếu gì.
- Nhập sai: viền đỏ kèm thông báo ngay dưới ô.
- Menu: mục của trang đang mở được làm nổi bật.

## 8. Chi tiết đã chốt

**Chung**
- Menu theo thứ tự: Trang chủ, Phân loại thủ tục, Ước tính phát thải, Bản ước tính của tôi, Về chúng tôi. Trang chi tiết thủ tục không nằm trong menu, mở từ ba thẻ ở trang chủ hoặc từ kết quả phân loại. Ở 390px, menu thu vào nút "Menu".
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
