# LOGIC_PHAP_LY.md: Logic phân loại thủ tục của Pow

Trạng thái: bản 4 (chốt các điểm Antigravity nêu ngày 22/12/2026), đã đối chiếu với PDF văn bản gốc; mục 7 ghi điểm đã sửa và điểm còn phải hiểu. Ngày soạn: 22/12/2026.
File này là nguồn duy nhất cho logic pháp lý. Code phải làm theo file này, không tự thêm ngưỡng.

## 1. Phạm vi

- Chỉ áp dụng cho hồ sơ lập từ **18/5/2026 đến hết 28/2/2027**, theo Nghị quyết 66.19/2026/NQ-CP (viết tắt: NQ 66.19), Phụ lục IX, phần A, Mục VI và VII.
- Ngày lập hồ sơ nằm ngoài khoảng này: dừng và báo "Ngoài phạm vi công cụ, cần tra văn bản áp dụng tại thời điểm đó". Từ ngày 1/3/2027 thêm câu: "Luật số 46/2026/QH16 sửa đổi Luật Bảo vệ môi trường có hiệu lực từ 1/3/2027, đối tượng và ngưỡng có thể khác."
- NQ 66.19 được áp dụng khi khác với văn bản khác (Điều 6 khoản 4), nhưng phần tương ứng hết hiệu lực sớm nếu có văn bản mới quy định cùng thủ tục có hiệu lực trước 28/2/2027 (Điều 6 khoản 3).
- **Không dùng** ngưỡng GPMT tại Điều 26 Nghị định 131/2025 (50 m³ nước thải sinh hoạt, 10 m³ nước thải công nghiệp, 2.000 m³ khí thải/giờ). Mục 8 Chương III nghị định đó đã bị bãi bỏ từ 29/1/2026 (Điều 39 khoản 2 Nghị định 48/2026).
- Chỉ dùng cho **dự án đầu tư mới**. Không xử lý: cơ sở đang hoạt động; thay đổi, mở rộng dự án đã được duyệt; hồ sơ chuyển tiếp; dự án thuộc bí mật quốc phòng, an ninh.

- Đối tượng và ngưỡng (phần A) áp dụng từ 18/5/2026, nhưng phần B về thẩm quyền ĐTM, GPMT chỉ có hiệu lực từ **1/7/2026**. Ngày lập hồ sơ từ 18/5 đến 30/6/2026: vẫn phân loại bình thường, kèm ghi chú "Thẩm quyền ĐTM, GPMT ở trang chi tiết áp dụng từ 1/7/2026. Trước ngày đó xem Điều 35 và Điều 41 Luật BVMT, sửa bởi Luật 146/2025/QH15."

## 2. Nguyên tắc

1. ĐTM và GPMT là **hai câu hỏi độc lập**. Không suy từ "phải ĐTM" ra "phải GPMT", hoặc ngược lại.
2. Không dùng "Nhóm I/II" để kết luận phải ĐTM.
3. Tính GPMT trước, vì điểm g của cổng ĐTM phụ thuộc kết quả GPMT.
4. Lưu lượng tính cho **dự án tổng thể**, không theo từng phân kỳ.
5. Ngưỡng ghi "từ ... trở lên" dùng `>=`. Ngưỡng ghi "dưới" dùng `<`.
6. Mỗi kết quả phải hiện: thủ tục, lý do, căn cứ (điểm, khoản, mục), ngày lập hồ sơ.

7. Nơi nộp ĐTM, GPMT: công cụ **không hỏi thêm và không tự kết luận**. Trang kết quả hiện bảng `tham_quyen` của thủ tục đó, lấy từ bảng `procedures`, và liên kết sang `thu-tuc.html`. Chỉ ĐKMT mới kết luận nơi nộp cụ thể.

## 2a. Đầu vào và đầu ra của hàm `phanLoai(dauVao, duLieuNganh)`

Hàm nhận object, thiếu trường nào thì dùng mặc định. Tên trường dùng đúng như bảng. Danh sách loại hình và đơn vị công suất lấy từ `du-lieu-nganh.json`.

| Trường | Kiểu, mặc định | Ý nghĩa |
|---|---|---|
| `ngay` | chuỗi YYYY-MM-DD, ngày 22/12/2026 trong test; hôm nay trên web | Ngày lập hồ sơ |
| `loai_hinh` | `id`, `"khac"` | Loại hình chính, chọn một |
| `cong_suat` | `{gia_tri, don_vi}`, null | `don_vi` là một trong các đơn vị của loại hình |
| `xu_ly_ctnh`, `nhap_phe_lieu` | false | Tái chế, xử lý chất thải nguy hại; nhập khẩu phế liệu |
| `dau_tu_cong_khan_cap` | false | Miễn ĐTM và GPMT |
| `mien_dtm`, `mien_gpmt`, `mien_dkmt` | false | Được miễn riêng thủ tục đó theo luật, nghị quyết của Quốc hội |
| `trong_khu_da_duyet` | false | Nằm trong khu, cụm mà hạ tầng đã duyệt ĐTM hoặc có GPMT |
| `co_xay_dung`, `chuyen_muc_dich` | false | Có cấu phần xây dựng; có chuyển mục đích sử dụng đất, mặt nước |
| `ha_dat`, `ha_bien` | 0 | Diện tích đất, mặt nước; khu vực biển (ha) |
| `khu_nhay_cam` | {} | Số ha theo khóa: `rung_dac_dung`, `bao_ve_nguon_loi_thuy_san`, `bao_ton_thien_nhien`, `loi_du_tru_sinh_quyen`, `loi_di_san_the_gioi`, `dat_ngap_nuoc`, `rung_tu_nhien_phong_ho` |
| `ngoai_le_diem_b` | false | Bảo trì, duy tu giao thông, hoặc chỉ để bảo vệ rừng, bảo tồn, phòng cháy rừng, lâm sinh |
| `phat_trien_rung` | false | Dự án phát triển rừng, lâm sinh (loại trừ ở điểm d) |
| `nuoi_trong` | null | `tham_canh`, `ban_tham_canh` hoặc `khac` |
| `hat_nhan`, `lan_bien`, `khai_thac_khoang_san`, `chung_xu_ly_nuoc` | false | Điểm a, c, đ, e |
| `nuoc_cn`, `nuoc_sh` | 0 | Nước thải công nghiệp, sinh hoạt phải xử lý (m³/ngày) |
| `khi_thai` | 0 | Bụi, khí thải phải xử lý (m³/giờ) |
| `ctnh`, `ctr_cn` | `{gia_tri, don_vi}`, null | `don_vi` là `kg/thang` hoặc `kg/nam` |
| `rac_sinh_hoat` | 0 | kg/ngày |
| `quan_ly_dung` | false | Chất thải được xử lý tại chỗ hoặc quản lý theo quy định của địa phương |
| `thuoc_phu_luc_xvi` | false | Thuộc một trong 11 nhóm |

Đầu ra: `{trong_pham_vi, gpmt, dtm, dkmt, noi_nop, thoi_diem, ly_do, ghi_chu}`.
- `gpmt`: true/false. `dtm`: mảng **mọi** điểm thỏa, theo thứ tự a, b, c, d, đ, e, g; mảng rỗng là không phải ĐTM.
- `dkmt`: true, false, hoặc null khi đã phải GPMT. `noi_nop`: `tinh`, `xa` hoặc null. `thoi_diem`: `truoc_thi_cong`, `truoc_van_hanh` hoặc null.
- `ly_do`, `ghi_chu`: mảng chuỗi. Test không so hai trường này.
- Số âm, không phải số, hoặc loại hình có ngưỡng mà thiếu công suất: giao diện báo lỗi, không gọi hàm.

## 2b. Biểu mẫu `phan-loai.html`

Mỗi bước là một nhóm câu hỏi liên quan; ô phụ chỉ hiện khi cần.
1. Ngày lập hồ sơ; đầu tư công khẩn cấp; được miễn theo luật, nghị quyết của Quốc hội (chọn thủ tục nào).
2. Loại hình (kèm `ghi_chu` của loại hình ngay dưới ô chọn), công suất, đơn vị; hai ô chất thải nguy hại và nhập khẩu phế liệu. Dự án có nhiều loại hình: nhắc chạy riêng từng loại.
3. Vị trí: trong khu, cụm đã duyệt; diện tích; có xây dựng; chuyển mục đích; khu vực nhạy cảm (tick khu vực nào mới hiện ô nhập ha); nuôi trồng thủy sản, phát triển rừng.
4. Đặc thù: hạt nhân, lấn biển, khai thác khoáng sản; ô dùng chung xử lý nước thải chỉ hiện với hạ tầng khu, cụm.
5. Nước thải công nghiệp, sinh hoạt, khí thải.
6. Chất thải rắn, chất thải nguy hại (một ô số, một ô chọn tháng hoặc năm), cách quản lý, Phụ lục XVI (danh sách chọn, mặc định "Không thuộc nhóm nào"). Bỏ qua bước này nếu đã phải GPMT.

## 3. Bước A: có phải GPMT không? (Mục VII khoản 1, 2)

Không phải GPMT nếu là dự án đầu tư công khẩn cấp, hoặc được miễn theo luật, nghị quyết của Quốc hội.

Phải GPMT nếu đạt **một** trong các điều kiện:

| Điểm | Đối tượng | Nước thải công nghiệp phải xử lý | Khí thải phải xử lý |
|---|---|---|---|
| a | Loại hình trong danh sách dưới | >= 100 m³/ngày | >= 100.000 m³/giờ |
| b | Tái chế, xử lý chất thải nguy hại; nhập khẩu phế liệu làm nguyên liệu | Không xét ngưỡng | Không xét ngưỡng |
| c | Loại hình khác | >= 150 m³/ngày | >= 100.000 m³/giờ |

**Nước thải sinh hoạt không được cộng vào bước này.**
Điểm c không tính nước mưa chảy tràn ở khu khai thác khoáng sản nhóm II, III, IV.

Danh sách loại hình của điểm a:
1. Làm giàu, chế biến khoáng sản độc hại, khoáng sản kim loại; chế biến khoáng sản có sử dụng hóa chất độc
2. Sản xuất kim loại từ quặng
3. Sản xuất giấy, bột giấy có công đoạn sản xuất bột giấy
4. Hóa chất vô cơ cơ bản (trừ khí công nghiệp), phân bón hóa học (trừ phối trộn, sang chiết, đóng gói), hóa chất bảo vệ thực vật (trừ phối trộn, sang chiết)
5. Nhiệt điện than
6. Xi măng có công đoạn sản xuất clinker
7. Sản xuất vải, sợi, dệt may có công đoạn nhuộm
8. Sản xuất da có công đoạn thuộc da
9. Chế biến mủ cao su
10. Tinh bột sắn
11. Bột ngọt
12. Chế biến thủy sản
13. Đường từ mía
14. Hạ tầng khu sản xuất, kinh doanh, dịch vụ tập trung, cụm công nghiệp
15. Dịch vụ xử lý chất thải rắn sinh hoạt, chất thải rắn công nghiệp thông thường

## 4. Bước B: có phải ĐTM không? (Mục VI khoản 1)

Loại trừ trước: dự án được miễn theo luật, nghị quyết của Quốc hội; đầu tư công khẩn cấp; dự án nằm trong khu sản xuất, kinh doanh, dịch vụ tập trung hoặc cụm công nghiệp mà **dự án hạ tầng của khu, cụm đó** đã được phê duyệt kết quả thẩm định ĐTM hoặc đã được cấp GPMT; khai thác dầu thô, khí đốt.

Phải ĐTM nếu thuộc **một** trong các điểm:

| Điểm | Điều kiện | Ngoại lệ |
|---|---|---|
| a | Nhà máy điện hạt nhân, lò phản ứng nghiên cứu | |
| b | (Có xây dựng và dùng đất, mặt nước) **hoặc** (chuyển mục đích sử dụng đất, mặt nước) tại khu vực nhạy cảm (bảng dưới) | Bảo trì, duy tu bảo đảm an toàn giao thông; dự án chỉ để quản lý, bảo vệ rừng, bảo tồn, phòng cháy, lâm sinh |
| c | Lấn biển | |
| d | Có xây dựng và dùng >= 50 ha đất, mặt nước, hoặc >= 10 ha khu vực biển | Hạ tầng khu, cụm công nghiệp; phát triển rừng, lâm sinh; nuôi trồng thủy sản **không** theo phương pháp thâm canh, bán thâm canh (nuôi thâm canh hoặc bán thâm canh thì vẫn phải ĐTM) |
| đ | Khai thác khoáng sản | |
| e | Hạ tầng khu, cụm công nghiệp dùng chung hệ thống xử lý nước thải tập trung với khu khác | |
| g | Loại hình có nguy cơ gây ô nhiễm, **công suất lớn**, và Bước A cho kết quả **không phải GPMT** | |

Ngưỡng diện tích của điểm b:

| Khu vực | Ngưỡng |
|---|---|
| Rừng đặc dụng; khu bảo vệ nguồn lợi thủy sản | Mọi diện tích |
| Khu bảo tồn thiên nhiên; vùng lõi khu dự trữ sinh quyển, di sản thiên nhiên thế giới | >= 0,5 ha |
| Đất ngập nước quan trọng; rừng tự nhiên; rừng phòng hộ | >= 0,2 ha |

Không dùng ô "yếu tố nhạy cảm" chung. Đô thị và nguồn nước cấp sinh hoạt không có trong danh sách của điểm b.

**Cách hiểu "công suất lớn" ở điểm g:** điểm g không định nghĩa và không dẫn chiếu bảng nào. Pow hiểu theo Cột 3, Phụ lục II (bản thay thế bởi Nghị định 48/2026) vì hai lý do: tiêu đề Mục VI dẫn chiếu Phụ lục II; và số thứ tự 3 Phụ lục III Nghị định 48 dùng nguyên cụm từ này rồi dẫn thẳng tới bảng: "loại hình sản xuất, kinh doanh, dịch vụ có nguy cơ gây ô nhiễm môi trường với công suất lớn quy định tại Cột 3 Phụ lục II". Cơ sở của cách hiểu này mạnh, nhưng điểm g không ghi trực tiếp, nên kết quả theo điểm g vẫn hiện ghi chú.

Ngưỡng "lớn" (Cột 3), đã đọc từng dòng trên ảnh trang gốc, trang 35–39 của file PDF. Đạt một trong các đơn vị là đủ:

| Loại hình (rút gọn) | Ngưỡng lớn (từ) |
|---|---|
| Làm giàu, chế biến khoáng sản độc hại, kim loại hoặc dùng hóa chất độc | 200.000 tấn quặng/năm |
| Thủy tinh (trừ loại chỉ dùng điện, khí, DO và không tinh chế silic) | 200.000 tấn/năm |
| Kim loại (trừ loại chỉ cán, kéo, đúc từ phôi) | 300.000 tấn/năm |
| Giấy (có sản xuất bột giấy hoặc dùng nguyên liệu tái chế) | 50.000 tấn/năm |
| Hóa chất vô cơ cơ bản (trừ khí công nghiệp); phân bón hóa học (trừ chỉ nghiền, phối trộn, ép viên, làm bóng, sấy, làm nguội, sang chiết, đóng gói); hóa chất bảo vệ thực vật (trừ chỉ phối trộn, sang chiết, đóng gói) | 5.000 tấn/năm |
| Vải, sợi, dệt may (có nhuộm, giặt mài, nấu sợi) | 50.000.000 m²/năm, hoặc 10.000 tấn sợi/năm |
| Da có công đoạn thuộc da; thuộc da | 10.000 tấn/năm |
| Lọc, hóa dầu | 1.000.000 tấn/năm |
| Nhiệt điện than | 600 MW |
| Than cốc | 100.000 tấn/năm |
| Khí đốt từ than đá | 50.000 m³ khí/giờ |
| Tái chế, xử lý chất thải rắn sinh hoạt, công nghiệp thông thường | 500 tấn/ngày |
| Có công đoạn **mạ** kim loại, kể cả mạ kèm làm sạch bề mặt bằng hóa chất (trừ điện tử, thiết bị điện ở hai dòng cuối). Chỉ làm sạch bề mặt mà không mạ thì không thuộc dòng này | 10.000 tấn/năm |
| Pin, ắc quy (có điện cực, chất điện phân, phần tử pin) | 600 tấn/năm, hoặc 200.000 kWh/năm |
| Xi măng có clinker | 1.200.000 tấn/năm |
| Chế biến mủ cao su | 15.000 tấn/năm |
| Tinh bột sắn, bột ngọt | 10.000 tấn/năm |
| Bia, nước giải khát có gas, rượu (trừ pha chế từ cồn) | 30.000.000 lít/năm |
| Cồn công nghiệp | 2.000.000 lít/năm |
| Đường từ mía | 100.000 tấn/năm |
| Chế biến thủy sản (trừ chỉ bảo quản) | 20.000 tấn/năm |
| Giết mổ | 1.000 gia súc/ngày, hoặc 10.000 gia cầm/ngày |
| Chăn nuôi gia súc | 3.000 đơn vị vật nuôi (tính theo thời điểm nuôi nhiều nhất) |
| Điện tử, máy tính, quang học (có mạ, phủ màu, làm sạch bằng hóa chất độc, hoặc gia công, sửa chữa hàng công nghệ thông tin đã qua sử dụng cho thương nhân nước ngoài) | 50.000.000 sản phẩm/năm |
| Thiết bị điện (có mạ, phủ màu, làm sạch bằng hóa chất độc) | 50.000 tấn/năm |

Xử lý chất thải nguy hại, phá dỡ tàu biển và nhập khẩu phế liệu: mọi công suất đều là "lớn". Hai loại xử lý chất thải nguy hại và nhập khẩu phế liệu đã thuộc GPMT ở Bước A nên không vào điểm g.

Bảng này để người đọc tra. Code dùng `du-lieu-nganh.json`: file đó tách một số dòng thành nhiều lựa chọn vì danh sách điểm a của Bước A hẹp hơn Phụ lục II (ví dụ giấy có bột giấy thuộc điểm a, giấy tái chế thì không).

## 5. Bước C: không phải ĐTM và không phải GPMT

### C1. Có thuộc trường hợp không phải ĐKMT không?
Căn cứ: khoản 2 Điều 49 Luật BVMT 2020 (sửa bởi khoản 14 Điều 1 Luật 146/2025); khoản 2 Điều 32 Nghị định 08/2022 (sửa bởi khoản 14 Điều 1 Nghị định 05/2025; Nghị định 48/2026 sửa tên điều, khoản 1 và khoản 3).

Phụ lục XVI (bản sửa bởi Nghị định 05/2025, trang 152 của file PDF) gồm 11 nhóm: đào tạo, tư vấn; truyền hình, phim, ghi âm; buôn bán lưu động; cửa hàng dưới 200 m²; quán ăn dưới 200 m²; sửa chữa đồ gia dụng quy mô hộ; photocopy, internet, trò chơi điện tử; canh tác, nuôi trồng, chăn nuôi quy mô hộ; trồng khảo nghiệm dưới 1 ha; nhà ở cá nhân, hộ gia đình; nuôi trồng thủy sản trên biển, sông, suối, hồ chứa.

Không phải ĐKMT nếu thuộc Phụ lục XVI, hoặc không phát sinh chất thải, hoặc đạt **đồng thời** các tiêu chí:

| Tiêu chí | Ngưỡng |
|---|---|
| Chất thải nguy hại phát sinh thường xuyên | < 20 kg/tháng hoặc < 240 kg/năm |
| Chất thải rắn công nghiệp thông thường phải xử lý, phát sinh thường xuyên | < 100 kg/tháng hoặc < 1.200 kg/năm |
| Chất thải rắn sinh hoạt | < 300 kg/ngày |
| Nước thải | < 5 m³/ngày |
| Khí thải | < 50 m³/giờ |
| Cách quản lý | Xử lý tại chỗ hoặc được quản lý theo quy định của địa phương |

Vượt một tiêu chí là phải ĐKMT.

- **Tháng hoặc năm:** văn bản ghi "hoặc", nên đạt một trong hai là đủ. Web chỉ cho nhập một số kèm một đơn vị, rồi so với ngưỡng của đơn vị đó.
- **Cách quản lý:** điểm b khoản 2 Điều 49 Luật đặt điều kiện này cho mọi chất thải khối lượng nhỏ. Có phát sinh chất thải mà không đáp ứng thì phải ĐKMT, dù mọi số đều dưới ngưỡng. Không phát sinh chất thải thì không cần xét.
- **Đầu tư công khẩn cấp, hoặc được miễn ĐTM, GPMT:** vẫn xét Bước C. Khoản 2 Điều 49 không liệt kê đầu tư công khẩn cấp; chỉ dự án được luật, nghị quyết của Quốc hội miễn **chính ĐKMT** (`mien_dkmt`) mới dừng. Hiện ghi chú "nên xác nhận với cơ quan tiếp nhận".

### C2. Nộp ĐKMT ở đâu? (Mục VII khoản 3)
- Nước thải xả ra môi trường **phải được xử lý** >= 50 m³/ngày **hoặc** bụi, khí thải phải được xử lý >= 20.000 m³/giờ: UBND cấp tỉnh.
- Còn lại: UBND cấp xã. Dự án nằm trên từ hai xã được chọn một xã (khoản 3 Điều 49 Luật BVMT).
- Bước này cộng nước thải sinh hoạt và công nghiệp: khoản 3 ghi "nước thải xả ra môi trường phải được xử lý", không giới hạn loại, trong khi khoản 1 ghi rõ "nước thải công nghiệp" (cách đọc câu chữ, chưa thấy hướng dẫn chính thức).

Thời điểm: trước khi triển khai thi công xây dựng (Mục VI khoản 2). Mốc "trước khi cấp giấy phép xây dựng" ở điểm b khoản 6 Điều 49 Luật BVMT khác với nghị quyết, nên trong thời gian này dùng mốc của nghị quyết.

## 6. Trường hợp phải ĐTM nhưng không phải GPMT

Vẫn xét ĐKMT theo Bước C1 và C2, nhưng **thời điểm khác**: đăng ký trước khi **vận hành chính thức**.

- Điểm a khoản 1 Điều 49 Luật BVMT: dự án có phát sinh chất thải mà không thuộc diện GPMT thì phải ĐKMT, không loại trừ dự án đã ĐTM.
- Điểm a khoản 6 Điều 49: dự án này thuộc diện ĐTM thì đăng ký trước khi vận hành chính thức. Luật 146/2025 chỉ sửa khoản 2 và khoản 8, giữ nguyên quy định này.
- Mẫu số 47 (Thông tư 07/2025/TT-BTNMT) có sẵn dòng ghi quyết định phê duyệt ĐTM và yêu cầu gửi kèm quyết định đó.
- NQ 66.19 (Mục VI khoản 2) chỉ quy định thời điểm cho dự án không phải ĐTM, không nói khác về nhóm này.

Hiển thị: "Phải ĐTM. Phải ĐKMT tại [cấp tỉnh/cấp xã] trước khi vận hành chính thức." Kèm ghi chú: "Suy ra từ Điều 49 Luật BVMT vì NQ 66.19 không nhắc riêng nhóm này; nên xác nhận với cơ quan tiếp nhận."

Nếu Bước C1 cho kết quả không phải ĐKMT, hiển thị: "Phải ĐTM. Không phải ĐKMT vì [lý do ở Bước C1]." Khoản 2 Điều 49 áp dụng cho mọi đối tượng ở khoản 1, kể cả dự án đã ĐTM.

## 7. Đã sửa và còn lại

Đã sửa so với bản 2, sau khi đọc văn bản gốc:
- [x] Điểm d: bản 2 ghi nuôi **bán thâm canh** được loại trừ. Bản gốc chỉ loại trừ dự án **không** thâm canh, bán thâm canh.
- [x] Mục 6: bản 2 ghi "không tự kết luận". Luật và Mẫu số 47 đủ căn cứ để trả lời.
- [x] Dòng "mạ": bản 2 gộp cả cơ sở chỉ làm sạch bề mặt kim loại. Bản gốc chỉ tính khi có mạ.
- [x] Phạm vi loại trừ của phân bón, hóa chất bảo vệ thực vật: ghi lại đúng từng loại.
- [x] Thêm lý do không dùng ngưỡng GPMT của Nghị định 131/2025.

Đã kiểm tra và giữ nguyên: ngưỡng GPMT, ngưỡng nơi nộp ĐKMT, diện tích điểm b, loại trừ dự án trong khu công nghiệp, ngưỡng "lớn". Phụ lục II gốc có 27 dòng: 25 dòng trong bảng mục 4, 1 dòng gộp ba loại "mọi công suất" ghi dưới bảng, và 1 dòng khai thác dầu thô, khí đốt không đưa vào vì Mục VI đã loại trừ khỏi ĐTM.

Còn phải hiểu, chưa có quy định trực tiếp:
- [ ] "Công suất lớn" ở điểm g (mục 4).
- [ ] Cộng nước thải sinh hoạt khi xác định nơi nộp ĐKMT (mục C2).
- [ ] Kiểm tra văn bản sửa hoặc thay NQ 66.19 trước ngày nộp bài. Đã tìm trên web ngày 22/12/2026, chưa thấy văn bản nào có hiệu lực trước 1/3/2027.

## 8. Ca kiểm thử

Bản cho máy đọc: `ca-kiem-thu.json`, mục `phan_loai`. Test phải đọc file này, không chép lại đáp án vào code. SH: nước thải sinh hoạt, CN: nước thải công nghiệp (m³/ngày). Tất cả là ca giả định, đáp án đặt theo cách đọc luật trong file này.

| # | Dữ liệu vào | Kết quả phải ra |
|---|---|---|
| 1 | Thủy sản 5.000 tấn/năm, CN 80, SH 10 | ĐKMT cấp tỉnh trước khi thi công |
| 2 | Thủy sản 20.000 tấn/năm, CN 300 | GPMT |
| 3 | Khu dân cư 15 ha, SH 500, rác 3.000 kg/ngày | ĐKMT cấp tỉnh trước khi thi công |
| 4 | Như ca 3, nằm trong đô thị (không có ô nhập đô thị, kết quả không đổi) | ĐKMT cấp tỉnh trước khi thi công |
| 5 | Văn phòng SH 2, rác 20 kg/ngày, quản lý đúng quy định | không phải ĐKMT |
| 6 | SH 30, CN 40, khí 8.000 m³/giờ | ĐKMT cấp tỉnh trước khi thi công |
| 7 | Khu nghỉ dưỡng 60 ha, SH 200 | ĐTM (điểm d); ĐKMT cấp tỉnh trước khi vận hành chính thức |
| 8 | Khu công nghiệp 200 ha, xử lý nước thải riêng, CN 2.000 | GPMT |
| 9 | Thủy tinh 200.000 tấn/năm, CN 20 | ĐTM (điểm g); ĐKMT cấp xã trước khi vận hành chính thức |
| 10 | Nhuộm, CN 100 | GPMT |
| 11 | Nhuộm, CN 99 | ĐKMT cấp tỉnh trước khi thi công |
| 12 | Loại khác, CN 149 | ĐKMT cấp tỉnh trước khi thi công |
| 13 | Loại khác, CN 150 | GPMT |
| 14 | Có xây dựng, 0,2 ha rừng tự nhiên, SH 3, rác 20 kg/ngày, quản lý đúng quy định | ĐTM (điểm b); không phải ĐKMT |
| 15 | SH 10 | ĐKMT cấp xã trước khi thi công |
| 16 | Hồ sơ ngày 1/3/2027 | Ngoài phạm vi |
| 17 | Như ca 9, trong khu công nghiệp có hạ tầng đã duyệt ĐTM | ĐKMT cấp xã trước khi thi công |
| 18 | Nuôi tôm bán thâm canh trên đất liền, có xây dựng, 60 ha, CN 10 | ĐTM (điểm d); ĐKMT cấp xã trước khi vận hành chính thức |
| 19 | Như ca 18, nuôi quảng canh | ĐKMT cấp xã trước khi thi công |
| 20 | Phá dỡ tàu biển, CN 20 | ĐTM (điểm g); ĐKMT cấp xã trước khi vận hành chính thức |
| 21 | Hồ sơ ngày 17/5/2026 | Ngoài phạm vi |
| 22 | Xử lý chất thải nguy hại, không có nước thải | GPMT |
| 23 | Nhập khẩu phế liệu làm nguyên liệu, SH 5 | GPMT |
| 24 | Khí thải 100.000 m³/giờ | GPMT |
| 25 | Khí thải 99.999 m³/giờ | ĐKMT cấp tỉnh trước khi thi công |
| 26 | Khí thải 20.000 m³/giờ, SH 6 | ĐKMT cấp tỉnh trước khi thi công |
| 27 | Khí thải 19.999 m³/giờ, SH 6 | ĐKMT cấp xã trước khi thi công |
| 28 | Lò phản ứng hạt nhân nghiên cứu, SH 10 | ĐTM (điểm a); ĐKMT cấp xã trước khi vận hành chính thức |
| 29 | Lấn biển, SH 10 | ĐTM (điểm c); ĐKMT cấp xã trước khi vận hành chính thức |
| 30 | Khai thác khoáng sản, CN 150 | ĐTM (điểm đ); GPMT |
| 31 | Hạ tầng cụm công nghiệp dùng chung xử lý nước thải với khu khác, SH 10 | ĐTM (điểm e); ĐKMT cấp xã trước khi vận hành chính thức |
| 32 | Có xây dựng, 1 ha rừng phòng hộ, dự án chỉ để bảo vệ rừng, SH 6 | ĐKMT cấp xã trước khi thi công |
| 33 | Quán ăn dưới 200 m² (Phụ lục XVI), SH 8 | không phải ĐKMT |
| 34 | Chất thải nguy hại 20 kg/tháng, quản lý đúng quy định | ĐKMT cấp xã trước khi thi công |
| 35 | Chất thải nguy hại 239 kg/năm, quản lý đúng quy định | không phải ĐKMT |
| 36 | SH 2, rác 20 kg/ngày, không quản lý đúng quy định | ĐKMT cấp xã trước khi thi công |
| 37 | Đầu tư công khẩn cấp, 60 ha, CN 200 | ĐKMT cấp tỉnh trước khi thi công |
| 38 | Không phát sinh chất thải | không phải ĐKMT |
| 39 | Khu bảo tồn thiên nhiên 0,49 ha, có xây dựng, SH 6 | ĐKMT cấp xã trước khi thi công |
| 40 | Rừng đặc dụng 0,01 ha, chỉ chuyển mục đích sử dụng đất, SH 6 | ĐTM (điểm b); ĐKMT cấp xã trước khi vận hành chính thức |
| 41 | Lấn biển và dùng 12 ha khu vực biển, có xây dựng, SH 60 | ĐTM (điểm c, d); ĐKMT cấp tỉnh trước khi vận hành chính thức |
| 42 | Sản xuất sợi có nhuộm 10.000 tấn/năm, CN 50 | ĐTM (điểm g); ĐKMT cấp tỉnh trước khi vận hành chính thức |

Ca 16 phải nhắc thêm Luật 46/2026/QH16.

## 9. Nguồn

Số trang là số trang của file PDF, không phải số in trên trang.

| Nội dung | Văn bản gốc | Trang PDF |
|---|---|---|
| Hiệu lực, quan hệ với văn bản khác | NQ 66.19/2026/NQ-CP, Điều 6 | 4–5 |
| Đối tượng ĐTM (Bước B), thời điểm ĐKMT | NQ 66.19, Phụ lục IX, phần A, Mục VI | 64–65 |
| Đối tượng GPMT (Bước A), nơi nộp ĐKMT | NQ 66.19, Phụ lục IX, phần A, Mục VII | 65–66 |
| Thẩm quyền, thời hạn ĐTM; thẩm quyền GPMT | NQ 66.19, Phụ lục IX, phần B (hiệu lực từ 1/7/2026) | 68–70 |
| Loại hình và công suất lớn | Nghị định 48/2026, Phụ lục II | 35–39 |
| Cụm từ "công suất lớn quy định tại Cột 3 Phụ lục II" | Nghị định 48/2026, Phụ lục III, số thứ tự 3 | 40 |
| Bãi bỏ Mục 8 Chương III Nghị định 131/2025 | Nghị định 48/2026, Điều 39 khoản 2 | 33 |
| Ngưỡng không phải ĐKMT; Phụ lục XVI | Nghị định 05/2025, Điều 1 khoản 14 và phần phụ lục | 37 và 152 |
| Trường hợp không phải ĐKMT | Luật 146/2025/QH15, Điều 1 khoản 14 | 6 |
| Đối tượng, nơi nộp, thời điểm ĐKMT | Luật BVMT 2020, Điều 49 khoản 1, 3, 6 | 37–39 |

Luật 46/2026/QH16: chỉ đọc bài tóm tắt trên luatvietnam.vn và xaydungchinhsach.chinhphu.vn, chưa đọc toàn văn.
