export const GWP_CH4 = 28;
export const GWP_N2O = 265;
export const NGUONG_NHAC_KIEM_KE = 3000;

export const TI_LE_KHOANG_XANG = {
  khoang: 1,
  e5: 0.95,
  e10: 0.9
};

export const NGUON_CHUA_TINH = [
  'Môi chất lạnh',
  'Than',
  'Khí tự nhiên',
  'Nước thải',
  'Quá trình công nghiệp',
  'Hơi mua ngoài',
  'Scope 3'
];

function docSoKhongAm(giaTri) {
  if (giaTri === undefined || giaTri === null || giaTri === '') {
    return { hopLe: true, so: 0 };
  }
  if (typeof giaTri === 'boolean') {
    return { hopLe: false, thongBao: 'Giá trị phải là số hợp lệ.' };
  }
  const so = typeof giaTri === 'number' ? giaTri : Number(String(giaTri).trim());
  if (!Number.isFinite(so)) {
    return { hopLe: false, thongBao: 'Giá trị phải là số hợp lệ.' };
  }
  if (so < 0) {
    return { hopLe: false, thongBao: 'Giá trị không được âm.' };
  }
  return { hopLe: true, so };
}

function docKhoiLuongRieng(giaTri, macDinh) {
  if (giaTri === undefined) {
    const soMacDinh = Number(macDinh);
    if (Number.isFinite(soMacDinh) && soMacDinh > 0) {
      return { hopLe: true, so: soMacDinh };
    }
    return { hopLe: false, thongBao: 'Khối lượng riêng phải lớn hơn 0.' };
  }
  if (giaTri === null || giaTri === '' || typeof giaTri === 'boolean') {
    return { hopLe: false, thongBao: 'Khối lượng riêng phải lớn hơn 0.' };
  }
  const so = typeof giaTri === 'number' ? giaTri : Number(String(giaTri).trim());
  if (!Number.isFinite(so) || so <= 0) {
    return { hopLe: false, thongBao: 'Khối lượng riêng phải lớn hơn 0.' };
  }
  return { hopLe: true, so };
}

function tinhPhatThaiNhienLieu(soLuong, tiLeKhoang, khoiLuongRieng, heSoDong) {
  if (soLuong === 0) return 0;
  const khoiLuongKg = heSoDong.don_vi_nhap === 'kg'
    ? soLuong
    : soLuong * tiLeKhoang * khoiLuongRieng;
  const tj = (khoiLuongKg / 1_000_000) * Number(heSoDong.ncv);
  const efTongHop =
    Number(heSoDong.ef_co2) +
    Number(heSoDong.ef_ch4) * GWP_CH4 +
    Number(heSoDong.ef_n2o) * GWP_N2O;
  return (tj * efTongHop) / 1000;
}

function timHeSoTheoId(bangHeSo, id) {
  return bangHeSo.find((dong) => dong && dong.id === id) || null;
}

function timHeSoDien(bangHeSo, nam) {
  const chinhThuc = bangHeSo.find(
    (dong) => dong && dong.loai === 'luoi_dien' && Number(dong.nam) === nam
  );
  if (chinhThuc) {
    return { dong: chinhThuc, ghiChuNam: false };
  }
  if (nam === 2025 || nam === 2026) {
    const tam2024 =
      timHeSoTheoId(bangHeSo, 'dien_2024') ||
      bangHeSo.find((dong) => dong && dong.loai === 'luoi_dien' && Number(dong.nam) === 2024);
    if (tam2024) {
      return { dong: tam2024, ghiChuNam: true };
    }
  }
  return null;
}

export function tinhPhatThai(dauVao, heSo) {
  if (!dauVao || typeof dauVao !== 'object') {
    return { loi: true, thong_bao: 'Thiếu dữ liệu đầu vào.', truong_loi: {} };
  }
  if (!Array.isArray(heSo) || heSo.length === 0) {
    return { loi: true, thong_bao: 'Thiếu bảng hệ số phát thải.', truong_loi: {} };
  }

  const truongLoi = {};

  const nam = typeof dauVao.nam === 'number' ? dauVao.nam : Number(String(dauVao.nam ?? '').trim());
  if (!Number.isInteger(nam) || nam < 2023 || nam > 2026) {
    truongLoi.nam = 'Năm ước tính chỉ nhận từ 2023 đến 2026.';
  }

  const loaiXang = dauVao.loai_xang ?? 'khoang';
  if (!Object.prototype.hasOwnProperty.call(TI_LE_KHOANG_XANG, loaiXang)) {
    truongLoi.loai_xang = 'Loại xăng không hợp lệ.';
  }

  const cacTruongTieuThu = [
    'do_co_dinh_lit',
    'do_xe_lit',
    'xang_lit',
    'lpg_cn_kg',
    'lpg_tm_kg',
    'dien_kwh'
  ];

  const giaTriTieuThu = {};
  for (const key of cacTruongTieuThu) {
    const kq = docSoKhongAm(dauVao[key]);
    if (!kq.hopLe) {
      truongLoi[key] = kq.thongBao;
    } else {
      giaTriTieuThu[key] = kq.so;
    }
  }

  const dongDoCoDinh = timHeSoTheoId(heSo, 'do_co_dinh');
  const dongDoXe = timHeSoTheoId(heSo, 'do_xe');
  const dongXangXe = timHeSoTheoId(heSo, 'xang_xe');
  const dongLpgCn = timHeSoTheoId(heSo, 'lpg_cn');
  const dongLpgTm = timHeSoTheoId(heSo, 'lpg_tm');

  if (!dongDoCoDinh || !dongDoXe || !dongXangXe || !dongLpgCn || !dongLpgTm) {
    return { loi: true, thong_bao: 'Bảng hệ số nhiên liệu không đầy đủ.', truong_loi: truongLoi };
  }

  const klrDo = docKhoiLuongRieng(dauVao.khoi_luong_rieng_do, dongDoCoDinh.khoi_luong_rieng);
  if (!klrDo.hopLe) {
    truongLoi.khoi_luong_rieng_do = klrDo.thongBao;
  }

  const klrXang = docKhoiLuongRieng(dauVao.khoi_luong_rieng_xang, dongXangXe.khoi_luong_rieng);
  if (!klrXang.hopLe) {
    truongLoi.khoi_luong_rieng_xang = klrXang.thongBao;
  }

  if (Object.keys(truongLoi).length > 0) {
    const thongBaoDauTien = Object.values(truongLoi)[0];
    return { loi: true, thong_bao: thongBaoDauTien, truong_loi: truongLoi };
  }

  const tongTieuThu = cacTruongTieuThu.reduce((tong, key) => tong + giaTriTieuThu[key], 0);
  if (tongTieuThu <= 0) {
    return {
      loi: true,
      thong_bao: 'Cần nhập ít nhất một nguồn phát thải lớn hơn 0.',
      truong_loi: {}
    };
  }

  const ketQuaDien = timHeSoDien(heSo, nam);
  if (!ketQuaDien) {
    return { loi: true, thong_bao: 'Không tìm thấy hệ số lưới điện phù hợp.', truong_loi: { nam: 'Không tìm thấy hệ số lưới điện.' } };
  }

  const scope1 =
    tinhPhatThaiNhienLieu(giaTriTieuThu.do_co_dinh_lit, 1, klrDo.so, dongDoCoDinh) +
    tinhPhatThaiNhienLieu(giaTriTieuThu.do_xe_lit, 1, klrDo.so, dongDoXe) +
    tinhPhatThaiNhienLieu(giaTriTieuThu.xang_lit, TI_LE_KHOANG_XANG[loaiXang], klrXang.so, dongXangXe) +
    tinhPhatThaiNhienLieu(giaTriTieuThu.lpg_cn_kg, 1, null, dongLpgCn) +
    tinhPhatThaiNhienLieu(giaTriTieuThu.lpg_tm_kg, 1, null, dongLpgTm);

  const scope2 = (giaTriTieuThu.dien_kwh / 1000) * Number(ketQuaDien.dong.he_so_dien);
  const tong = scope1 + scope2;

  return {
    scope1,
    scope2,
    tong,
    nhac_kiem_ke: tong >= NGUONG_NHAC_KIEM_KE,
    ghi_chu_nam: ketQuaDien.ghiChuNam
  };
}
