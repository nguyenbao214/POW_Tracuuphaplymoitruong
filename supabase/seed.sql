-- Dữ liệu khởi tạo cho bảng procedures và emission_factors
-- Có thể chạy lại nhiều lần không lỗi và không tạo dòng trùng (ON CONFLICT DO UPDATE).
-- Thủ tục lấy nguyên văn từ du-lieu-thu-tuc.json; hệ số lấy nguyên văn từ HE_SO_PHAT_THAI.md.

insert into public.procedures (
  id,
  ten,
  tom_tat,
  can_cu,
  tham_quyen,
  ho_so,
  quy_trinh,
  thoi_han,
  mau_van_ban,
  cap_nhat
)
values
(
  'dtm',
  'Đánh giá tác động môi trường (ĐTM)',
  'Dự báo tác động và biện pháp bảo vệ môi trường của dự án, được cơ quan nhà nước thẩm định trước khi phê duyệt dự án.',
  'Đối tượng: Nghị quyết 66.19/2026/NQ-CP, Phụ lục IX, phần A, Mục VI. Thẩm quyền và thời hạn: phần B, Mục I của phụ lục đó (hiệu lực từ 1/7/2026). Trình tự: Điều 13a, 13b, 13c, 13d Thông tư 02/2022/TT-BTNMT, bổ sung bởi Thông tư 09/2026/TT-BNNMT.',
  '[
    {
      "co_quan": "Bộ Nông nghiệp và Môi trường",
      "truong_hop": "Nhà máy điện hạt nhân; dự án có xây dựng do Quốc hội, Thủ tướng quyết định hoặc chấp thuận chủ trương đầu tư và dùng đất, mặt nước hoặc chuyển mục đích sử dụng tại rừng đặc dụng, rừng tự nhiên, rừng phòng hộ, khu bảo tồn thiên nhiên, khu bảo vệ nguồn lợi thủy sản, đất ngập nước quan trọng, vùng lõi khu dự trữ sinh quyển hoặc di sản thiên nhiên thế giới; dự án có xây dựng dùng từ 300 ha đất, mặt nước hoặc từ 60 ha khu vực biển (trừ dự án đầu tư công, thủy điện không do Quốc hội, Thủ tướng quyết định hoặc chấp thuận chủ trương); khai thác khoáng sản nhóm I do Bộ cấp phép"
    },
    {
      "co_quan": "Bộ Quốc phòng, Bộ Công an",
      "truong_hop": "Dự án thuộc bí mật nhà nước về quốc phòng, an ninh"
    },
    {
      "co_quan": "Chủ tịch UBND cấp tỉnh",
      "truong_hop": "Các dự án còn lại trên địa bàn"
    }
  ]'::jsonb,
  '[
    "Văn bản đề nghị thẩm định báo cáo ĐTM (Mẫu số 02)",
    "Báo cáo ĐTM của dự án (Mẫu số 04)"
  ]'::jsonb,
  '[
    "Chủ dự án tham vấn các đối tượng theo Điều 33 Luật Bảo vệ môi trường và hoàn thiện báo cáo ĐTM",
    "Nộp hồ sơ trực tiếp, qua bưu chính công ích hoặc dịch vụ công trực tuyến",
    "Cơ quan thẩm định lập hội đồng; dự án đầu tư công đặc biệt thì lấy ý kiến chuyên gia",
    "Khảo sát thực tế khu vực dự án, trừ trường hợp không phải khảo sát",
    "Họp hội đồng và thông báo kết quả thẩm định bằng văn bản",
    "Chủ dự án chỉnh sửa, bổ sung nếu được yêu cầu, trong vòng 12 tháng",
    "Cơ quan thẩm định ra quyết định phê duyệt, hoặc trả lời bằng văn bản và nêu lý do nếu không phê duyệt"
  ]'::jsonb,
  'Thẩm định: không quá 30 ngày nếu thuộc thẩm quyền cấp Bộ, 20 ngày nếu thuộc Chủ tịch UBND cấp tỉnh, 10 ngày với dự án đầu tư công đặc biệt. Phê duyệt: trong 15 ngày từ khi nhận báo cáo đã chỉnh sửa, hoặc 7 ngày từ phiên họp hội đồng (hoặc khi kết thúc lấy ý kiến chuyên gia) nếu không phải chỉnh sửa.',
  'Mẫu số 02, Phụ lục II Thông tư 02/2022/TT-BTNMT (bản thay thế tại Thông tư 09/2026/TT-BNNMT). Mẫu số 04, bản thay thế tại Phụ lục V Thông tư 22/2026/TT-BNNMT.',
  '2026-12-22'
),
(
  'gpmt',
  'Giấy phép môi trường (GPMT)',
  'Giấy phép cho dự án, cơ sở xả nước thải, khí thải vượt ngưỡng, xử lý chất thải nguy hại hoặc nhập khẩu phế liệu làm nguyên liệu.',
  'Đối tượng: Nghị quyết 66.19/2026/NQ-CP, Phụ lục IX, phần A, Mục VII khoản 1 và 2. Thẩm quyền: phần B, Mục II của phụ lục đó (hiệu lực từ 1/7/2026). Hồ sơ, trình tự: Điều 18a, 18b, 18c Thông tư 02/2022/TT-BTNMT, bổ sung bởi Thông tư 09/2026/TT-BNNMT.',
  '[
    {
      "co_quan": "Bộ Nông nghiệp và Môi trường",
      "truong_hop": "Dịch vụ tái chế, xử lý chất thải nguy hại hoạt động trên từ 2 tỉnh; cơ sở nhập khẩu phế liệu làm nguyên liệu sản xuất"
    },
    {
      "co_quan": "Bộ Quốc phòng, Bộ Công an",
      "truong_hop": "Dự án, cơ sở thuộc bí mật nhà nước về quốc phòng, an ninh"
    },
    {
      "co_quan": "Chủ tịch UBND cấp tỉnh",
      "truong_hop": "Các đối tượng còn lại"
    }
  ]'::jsonb,
  '[
    "Văn bản đề nghị cấp giấy phép môi trường (Mẫu số 22a)",
    "Báo cáo đề xuất cấp giấy phép môi trường (Mẫu số 22b, 22c hoặc 22d tùy trường hợp)",
    "Bản sao báo cáo nghiên cứu khả thi hoặc tài liệu tương đương; không cần nếu đã có quyết định phê duyệt kết quả thẩm định ĐTM"
  ]'::jsonb,
  '[
    "Dự án phải ĐTM: nộp sau khi hoàn thành công trình có phát sinh chất thải và công trình bảo vệ môi trường kèm theo. Dự án không phải ĐTM: chủ dự án tự chọn thời điểm khi đủ hồ sơ; nếu đang xây dựng và đã có thủ tục môi trường thì nộp trước khi vận hành",
    "Nộp hồ sơ trực tiếp, qua bưu chính công ích hoặc dịch vụ công trực tuyến và nộp phí thẩm định",
    "Cơ quan cấp phép công khai báo cáo đề xuất và lấy ý kiến các bên khi thuộc trường hợp phải lấy",
    "Thẩm định qua hội đồng thẩm định, hoặc đoàn kiểm tra với cơ sở đang hoạt động",
    "Chủ dự án chỉnh sửa, bổ sung nếu được yêu cầu, tối đa 12 tháng",
    "Cơ quan có thẩm quyền cấp giấy phép, hoặc trả hồ sơ và nêu lý do"
  ]'::jsonb,
  'Không quá 32 ngày nếu thuộc Bộ Nông nghiệp và Môi trường, 30 ngày nếu thuộc Chủ tịch UBND cấp tỉnh, tính từ khi nhận đủ hồ sơ hợp lệ. 15 ngày với dự án không phải vận hành thử nghiệm công trình xử lý chất thải, làm trực tuyến theo yêu cầu của chủ dự án. Điều chỉnh giấy phép: 15 ngày.',
  'Phụ lục II Thông tư 02/2022/TT-BTNMT, bổ sung bởi Thông tư 09/2026/TT-BNNMT: Mẫu số 22a (văn bản đề nghị), 22b (dự án đã có quyết định phê duyệt ĐTM), 22c (dự án không phải ĐTM), 22d (cơ sở đang hoạt động), 22đ (điều chỉnh giấy phép).',
  '2026-12-22'
),
(
  'dkmt',
  'Đăng ký môi trường (ĐKMT)',
  'Chủ dự án, cơ sở tự khai chất thải phát sinh, phương án quản lý và cam kết bảo vệ môi trường khi không thuộc diện phải có giấy phép môi trường.',
  'Điều 49 Luật Bảo vệ môi trường 2020 (khoản 2 và khoản 8 sửa bởi Luật 146/2025/QH15); Điều 32 và Phụ lục XVI Nghị định 08/2022/NĐ-CP (sửa bởi Nghị định 05/2025 và 48/2026); Nghị quyết 66.19/2026/NQ-CP, Phụ lục IX, phần A, Mục VI khoản 2 và Mục VII khoản 3.',
  '[
    {
      "co_quan": "UBND cấp tỉnh",
      "truong_hop": "Nước thải phải xử lý từ 50 m³/ngày hoặc bụi, khí thải phải xử lý từ 20.000 m³/giờ"
    },
    {
      "co_quan": "UBND cấp xã",
      "truong_hop": "Các trường hợp còn lại; dự án trên từ 2 xã được chọn một xã"
    }
  ]'::jsonb,
  '[
    "Văn bản đăng ký môi trường (Mẫu số 47)",
    "Bản sao quyết định phê duyệt kết quả thẩm định ĐTM, nếu có"
  ]'::jsonb,
  '[
    "Kiểm tra có thuộc trường hợp không phải đăng ký môi trường không",
    "Xác định nơi nộp theo lưu lượng nước thải, khí thải",
    "Điền Mẫu số 47 và nộp trực tiếp, qua bưu điện hoặc dịch vụ công trực tuyến",
    "Cơ quan tiếp nhận và cập nhật vào cơ sở dữ liệu môi trường",
    "Đăng ký lại trước khi thay đổi nội dung đã đăng ký"
  ]'::jsonb,
  'Dự án không phải ĐTM: đăng ký trước khi triển khai thi công xây dựng. Dự án phải ĐTM nhưng không phải có giấy phép môi trường: trước khi vận hành chính thức. Điều 49 Luật Bảo vệ môi trường không nêu số ngày giải quyết.',
  'Mẫu số 47, Phụ lục II Thông tư 02/2022/TT-BTNMT, sửa bởi Thông tư 07/2025/TT-BTNMT. Mẫu ghi nơi nhận là UBND cấp xã; nếu thuộc diện nộp cấp tỉnh thì sửa phần Kính gửi.',
  '2026-12-22'
)
on conflict (id) do update set
  ten = excluded.ten,
  tom_tat = excluded.tom_tat,
  can_cu = excluded.can_cu,
  tham_quyen = excluded.tham_quyen,
  ho_so = excluded.ho_so,
  quy_trinh = excluded.quy_trinh,
  thoi_han = excluded.thoi_han,
  mau_van_ban = excluded.mau_van_ban,
  cap_nhat = excluded.cap_nhat;

insert into public.emission_factors (
  id,
  loai,
  ten,
  don_vi_nhap,
  nguon,
  ef_co2,
  ef_ch4,
  ef_n2o,
  ncv,
  khoi_luong_rieng,
  he_so_dien,
  nam,
  ghi_chu
)
values
(
  'do_co_dinh',
  'nhien_lieu',
  'Diesel, lò hơi, máy phát',
  'lít',
  'Quyết định 2626/QĐ-BTNMT, Phụ lục I (các dòng 1.28–1.30, 1.34–1.36, 1.46–1.51, 1.73–1.75); NCV: giá trị mặc định IPCC 2006, tập 2',
  74100,
  3,
  0.6,
  43.0,
  0.84,
  null,
  null,
  'Đơn vị EF: kg/TJ. Khối lượng riêng (kg/lít): Giả định, chưa có nguồn.'
),
(
  'do_xe',
  'nhien_lieu',
  'Diesel, xe đường bộ',
  'lít',
  'Quyết định 2626/QĐ-BTNMT, Phụ lục I (các dòng 1.28–1.30, 1.34–1.36, 1.46–1.51, 1.73–1.75); NCV: giá trị mặc định IPCC 2006, tập 2',
  74100,
  3.9,
  3.9,
  43.0,
  0.84,
  null,
  null,
  'Đơn vị EF: kg/TJ. Khối lượng riêng (kg/lít): Giả định, chưa có nguồn.'
),
(
  'xang_xe',
  'nhien_lieu',
  'Xăng, xe đường bộ',
  'lít',
  'Quyết định 2626/QĐ-BTNMT, Phụ lục I (các dòng 1.28–1.30, 1.34–1.36, 1.46–1.51, 1.73–1.75); NCV: giá trị mặc định IPCC 2006, tập 2',
  69300,
  33,
  3.2,
  44.3,
  0.74,
  null,
  null,
  'Đơn vị EF: kg/TJ. Khối lượng riêng (kg/lít): Giả định, chưa có nguồn.'
),
(
  'lpg_cn',
  'nhien_lieu',
  'LPG, công nghiệp',
  'kg',
  'Quyết định 2626/QĐ-BTNMT, Phụ lục I (các dòng 1.28–1.30, 1.34–1.36, 1.46–1.51, 1.73–1.75); NCV: giá trị mặc định IPCC 2006, tập 2',
  63100,
  1,
  0.1,
  47.3,
  null,
  null,
  null,
  'Đơn vị EF: kg/TJ.'
),
(
  'lpg_tm',
  'nhien_lieu',
  'LPG, thương mại, dịch vụ',
  'kg',
  'Quyết định 2626/QĐ-BTNMT, Phụ lục I (các dòng 1.28–1.30, 1.34–1.36, 1.46–1.51, 1.73–1.75); NCV: giá trị mặc định IPCC 2006, tập 2',
  63100,
  5,
  0.1,
  47.3,
  null,
  null,
  null,
  'Đơn vị EF: kg/TJ.'
),
(
  'dien_2023',
  'luoi_dien',
  'Điện lưới quốc gia năm 2023',
  'kWh',
  'Công văn 1726/BĐKH-PTCBT',
  null,
  null,
  null,
  null,
  null,
  0.6592,
  2023,
  'Đơn vị công bố là tCO2, chưa gồm CH4, N2O.'
),
(
  'dien_2024',
  'luoi_dien',
  'Điện lưới quốc gia năm 2024',
  'kWh',
  'Công văn 11232/BNNMT-BĐKH, 30/9/2026',
  null,
  null,
  null,
  null,
  null,
  0.6187,
  2024,
  'Đơn vị công bố là tCO2, chưa gồm CH4, N2O.'
)
on conflict (id) do update set
  loai = excluded.loai,
  ten = excluded.ten,
  don_vi_nhap = excluded.don_vi_nhap,
  nguon = excluded.nguon,
  ef_co2 = excluded.ef_co2,
  ef_ch4 = excluded.ef_ch4,
  ef_n2o = excluded.ef_n2o,
  ncv = excluded.ncv,
  khoi_luong_rieng = excluded.khoi_luong_rieng,
  he_so_dien = excluded.he_so_dien,
  nam = excluded.nam,
  ghi_chu = excluded.ghi_chu;
