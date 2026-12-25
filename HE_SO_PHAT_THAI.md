# HE_SO_PHAT_THAI.md: Công thức và hệ số Scope 1, 2

Code phải lấy hệ số từ bảng `emission_factors`, nạp đúng theo file này. Không tự thêm hoặc làm tròn hệ số.

## 1. Phạm vi

- Scope 1: dầu diesel cho lò hơi, máy phát; dầu diesel cho xe; xăng cho xe; LPG công nghiệp; LPG thương mại, dịch vụ.
- Scope 2: điện mua từ lưới quốc gia, theo vị trí (location-based).
- **Chưa tính:** môi chất lạnh, than, khí tự nhiên, nước thải, quá trình công nghiệp, hơi mua ngoài, Scope 3. Trang kết quả phải hiện danh sách này.
- Kết quả là ước tính học tập, không thay báo cáo kiểm kê khí nhà kính.

## 2. Công thức

```
khoi_luong_kg = so_lit × ti_le_khoang × khoi_luong_rieng      (nhiên liệu lỏng)
khoi_luong_kg = so_kg                                       (LPG)
TJ            = khoi_luong_kg / 1.000.000 × NCV
tCO2e         = TJ × (EF_CO2 + EF_CH4 × 28 + EF_N2O × 265) / 1.000
Scope 2 (tCO2) = kWh / 1.000 × he_so_dien
```

- Chỉ làm tròn khi hiển thị (2 chữ số thập phân), không làm tròn giữa chừng.
- Ô để trống tính là 0. Báo lỗi và không cho lưu khi: có số âm hoặc không phải số; mọi ô đều trống hoặc bằng 0; khối lượng riêng <= 0; năm ngoài 2023–2026.
- Lưu `scope1`, `scope2` là số chưa làm tròn. So ngưỡng 3.000 tấn cũng trên số chưa làm tròn.
- `ti_le_khoang`: xăng khoáng 1; E5 là 0,95; E10 là 0,90; diesel là 1. Phần etanol có CO2 nguồn gốc sinh học nên không cộng vào Scope 1; bản này bỏ qua CH4, N2O của phần etanol (đơn giản hóa).

## 3. Hệ số nhiên liệu

| Mã | Nguồn phát thải | EF_CO2 | EF_CH4 | EF_N2O | NCV (TJ/nghìn tấn) | Khối lượng riêng (kg/lít) |
|---|---|---|---|---|---|---|
| do_co_dinh | Diesel, lò hơi, máy phát | 74.100 | 3 | 0,6 | 43,0 | 0,84 (*) |
| do_xe | Diesel, xe đường bộ | 74.100 | 3,9 | 3,9 | 43,0 | 0,84 (*) |
| xang_xe | Xăng, xe đường bộ | 69.300 | 33 | 3,2 | 44,3 | 0,74 (*) |
| lpg_cn | LPG, công nghiệp | 63.100 | 1 | 0,1 | 47,3 | nhập theo kg |
| lpg_tm | LPG, thương mại, dịch vụ | 63.100 | 5 | 0,1 | 47,3 | nhập theo kg |

Đơn vị EF: kg/TJ. LPG: `khoi_luong_rieng` là NULL, `don_vi_nhap` là `kg`; các nhiên liệu lỏng có `don_vi_nhap` là `lít`.
(*) **Giả định, chưa có nguồn.** Cho người dùng sửa theo phiếu chất lượng nhiên liệu và ghi rõ là giả định trên web.

## 4. Hệ số lưới điện

| Mã (`id`) | Năm dữ liệu | `he_so_dien` (tCO2/MWh) | Nguồn |
|---|---|---|---|
| dien_2023 | 2023 | 0,6592 | Công văn 1726/BĐKH-PTCBT |
| dien_2024 | 2024 | 0,6187 | Công văn 11232/BNNMT-BĐKH, 30/9/2026 |

- Ô năm chỉ có 2023, 2024, 2025, 2026; mặc định 2024. Năm 2023 dùng `dien_2023`. Năm 2025, 2026: dùng tạm `dien_2024` và hiện ghi chú "chưa tìm thấy hệ số chính thức cho năm này".
- Không dùng 0,681 (kết quả nghiên cứu, không phải số công bố trong công văn).
- Đơn vị công bố là tCO2, chưa gồm CH4, N2O. Khi cộng với Scope 1, ghi rõ điều này.

## 5. Nguồn và lựa chọn

- EF nhiên liệu: Quyết định 2626/QĐ-BTNMT, Phụ lục I (các dòng 1.28–1.30, 1.34–1.36, 1.46–1.51, 1.73–1.75).
- NCV: giá trị mặc định IPCC 2006, tập 2.
- GWP 100 năm: AR5, CH4 = 28, N2O = 265. Đây là lựa chọn của Pow, hiển thị trên trang.

## 6. Nghĩa vụ kiểm kê (chỉ nhắc, không kết luận)

Nghị định 06/2022 (sửa bởi Nghị định 119/2025), Điều 6 khoản 1 có các tiêu chí: từ 3.000 tấn CO2 tương đương/năm, hoặc từ 1.000 TOE/năm với một số loại cơ sở, hoặc xử lý chất thải rắn từ 65.000 tấn/năm.
Khi tổng >= 3.000 tấn, hiện: "Nên kiểm tra nghĩa vụ kiểm kê khí nhà kính và danh mục tại Quyết định 42/2026/QĐ-TTg." Khi thấp hơn, **không** được viết "không phải kiểm kê".

## 7. Cấu trúc `estimates.dau_vao`

Dùng chung cho hàm tính, lưu (F4) và nạp lại biểu mẫu để sửa (F5). Đủ mọi khóa, ô trống lưu là 0:

```json
{
  "nam": 2024,
  "do_co_dinh_lit": 10000,
  "do_xe_lit": 0,
  "xang_lit": 0,
  "loai_xang": "khoang",
  "lpg_cn_kg": 0,
  "lpg_tm_kg": 0,
  "dien_kwh": 100000,
  "khoi_luong_rieng_do": 0.84,
  "khoi_luong_rieng_xang": 0.74
}
```

- `loai_xang`: `khoang`, `e5` hoặc `e10`.
- Hai ô khối lượng riêng điền sẵn giá trị giả định, người dùng sửa được, có dòng "giả định, sửa theo phiếu chất lượng nhiên liệu".
- Hệ số tương ứng: `do_co_dinh_lit` dùng `do_co_dinh`; `do_xe_lit` dùng `do_xe`; `xang_lit` dùng `xang_xe`; `lpg_cn_kg` dùng `lpg_cn`; `lpg_tm_kg` dùng `lpg_tm`.
- `tinhPhatThai(dauVao, heSo)` trả về `{scope1, scope2, tong, nhac_kiem_ke, ghi_chu_nam}`; dữ liệu sai thì trả về `{loi: true, thong_bao}`. `heSo` là mảng dòng của bảng `emission_factors`. Test tạo mảng này theo mục 3 và 4.
- Cột `estimates.nam` luôn bằng `dau_vao.nam`. Khi sửa, tính lại bằng hệ số đang có trong `emission_factors`.

## 8. Ca kiểm thử (sai số cho phép 0,01 tấn)

Bản cho máy đọc: `ca-kiem-thu.json`, mục `phat_thai`. Đơn vị: Scope 1 là tCO2e, Scope 2 là tCO2.

| # | Đầu vào | Kết quả |
|---|---|---|
| E1 | Diesel lò hơi 10.000 lít | Scope 1: 26,85; Scope 2: 0,00 |
| E2 | Diesel xe 10.000 lít | Scope 1: 27,18; Scope 2: 0,00 |
| E3 | LPG công nghiệp 1.000 kg | Scope 1: 2,99; Scope 2: 0,00 |
| E4 | Xăng khoáng 1.000 lít | Scope 1: 2,33; Scope 2: 0,00 |
| E5 | Xăng E10 1.000 lít | Scope 1: 2,10; Scope 2: 0,00 |
| E6 | Điện 100.000 kWh, hệ số 2024 | Scope 1: 0,00; Scope 2: 61,87 |
| E7 | E1 + E6 | Scope 1: 26,85; Scope 2: 61,87 |
| E8 | Nhập -5 lít | Báo lỗi, không lưu |
| E9 | Mọi ô trống hoặc bằng 0 | Báo lỗi, không lưu |
| E10 | Điện 100.000 kWh, năm 2023 | Scope 1: 0,00; Scope 2: 65,92 |
| E11 | Điện 100.000 kWh, năm 2026: dùng hệ số 2024 kèm ghi chú | Scope 1: 0,00; Scope 2: 61,87 |
| E12 | Năm 2022 | Báo lỗi, không lưu |
| E13 | Diesel lò hơi 10.000 lít, khối lượng riêng tự nhập 0,85 | Scope 1: 27,17; Scope 2: 0,00 |
| E14 | Tổng ngay dưới 3.000 tấn: hiện 3.000,00 nhưng không nhắc | Scope 1: 0,00; Scope 2: 3.000,00 |
| E15 | Tổng ngay trên 3.000 tấn: có nhắc | Scope 1: 0,00; Scope 2: 3.000,01 |
| E16 | LPG thương mại 1.000 kg | Scope 1: 2,99; Scope 2: 0,00 |
| E17 | Khối lượng riêng bằng 0 | Báo lỗi, không lưu |
