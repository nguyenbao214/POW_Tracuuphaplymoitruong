export const NGAY_BAT_DAU_PHAM_VI = '2026-05-18';
export const NGAY_KET_THUC_PHAM_VI = '2027-02-28';
export const NGAY_HIEU_LUC_THAM_QUYEN = '2026-07-01';
export const NGAY_MAC_DINH_TEST = '2026-12-22';

function laNgayHopLe(chuoiNgay) {
  if (typeof chuoiNgay !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(chuoiNgay.trim())) {
    return false;
  }
  const [yyyy, mm, dd] = chuoiNgay.trim().split('-').map(Number);
  const d = new Date(Date.UTC(yyyy, mm - 1, dd));
  return (
    d.getUTCFullYear() === yyyy &&
    d.getUTCMonth() === mm - 1 &&
    d.getUTCDate() === dd
  );
}

function chuanHoaDauVao(dauVao = {}) {
  const knc = dauVao.khu_nhay_cam && typeof dauVao.khu_nhay_cam === 'object'
    ? dauVao.khu_nhay_cam
    : {};

  return {
    ngay: dauVao.ngay || NGAY_MAC_DINH_TEST,
    loai_hinh: dauVao.loai_hinh || 'khac',
    cong_suat: dauVao.cong_suat || null,
    xu_ly_ctnh: Boolean(dauVao.xu_ly_ctnh),
    nhap_phe_lieu: Boolean(dauVao.nhap_phe_lieu),
    dau_tu_cong_khan_cap: Boolean(dauVao.dau_tu_cong_khan_cap),
    mien_dtm: Boolean(dauVao.mien_dtm),
    mien_gpmt: Boolean(dauVao.mien_gpmt),
    mien_dkmt: Boolean(dauVao.mien_dkmt),
    trong_khu_da_duyet: Boolean(dauVao.trong_khu_da_duyet),
    co_xay_dung: Boolean(dauVao.co_xay_dung),
    chuyen_muc_dich: Boolean(dauVao.chuyen_muc_dich),
    ha_dat: Number(dauVao.ha_dat) || 0,
    ha_bien: Number(dauVao.ha_bien) || 0,
    khu_nhay_cam: {
      rung_dac_dung: Number(knc.rung_dac_dung) || 0,
      bao_ve_nguon_loi_thuy_san: Number(knc.bao_ve_nguon_loi_thuy_san) || 0,
      bao_ton_thien_nhien: Number(knc.bao_ton_thien_nhien) || 0,
      loi_du_tru_sinh_quyen: Number(knc.loi_du_tru_sinh_quyen) || 0,
      loi_di_san_the_gioi: Number(knc.loi_di_san_the_gioi) || 0,
      dat_ngap_nuoc: Number(knc.dat_ngap_nuoc) || 0,
      rung_tu_nhien_phong_ho: Number(knc.rung_tu_nhien_phong_ho) || 0
    },
    ngoai_le_diem_b: Boolean(dauVao.ngoai_le_diem_b),
    phat_trien_rung: Boolean(dauVao.phat_trien_rung),
    nuoi_trong: dauVao.nuoi_trong ?? null,
    hat_nhan: Boolean(dauVao.hat_nhan),
    lan_bien: Boolean(dauVao.lan_bien),
    khai_thac_khoang_san: Boolean(dauVao.khai_thac_khoang_san),
    chung_xu_ly_nuoc: Boolean(dauVao.chung_xu_ly_nuoc),
    nuoc_cn: Number(dauVao.nuoc_cn) || 0,
    nuoc_sh: Number(dauVao.nuoc_sh) || 0,
    khi_thai: Number(dauVao.khi_thai) || 0,
    ctnh: dauVao.ctnh || null,
    ctr_cn: dauVao.ctr_cn || null,
    rac_sinh_hoat: Number(dauVao.rac_sinh_hoat) || 0,
    quan_ly_dung: Boolean(dauVao.quan_ly_dung),
    thuoc_phu_luc_xvi: Boolean(dauVao.thuoc_phu_luc_xvi)
  };
}

function timLoaiHinh(loaiHinhId, duLieuNganh) {
  const ds = Array.isArray(duLieuNganh?.loai_hinh) ? duLieuNganh.loai_hinh : [];
  return ds.find((item) => item.id === loaiHinhId) || ds.find((item) => item.id === 'khac') || null;
}

function datCongSuatLon(loaiHinhObj, congSuat) {
  if (!loaiHinhObj || !loaiHinhObj.nguong_lon) return false;
  if (loaiHinhObj.nguong_lon === 'tat_ca') return true;
  if (!Array.isArray(loaiHinhObj.nguong_lon)) return false;
  if (!congSuat || congSuat.gia_tri === null || congSuat.gia_tri === undefined) return false;
  const giaTri = Number(congSuat.gia_tri);
  if (!Number.isFinite(giaTri)) return false;
  const nguong = loaiHinhObj.nguong_lon.find((n) => n.don_vi === congSuat.don_vi);
  return Boolean(nguong && giaTri >= Number(nguong.tu));
}

function xetGpmt(input, loaiHinhObj) {
  if (input.dau_tu_cong_khan_cap) {
    return {
      phai: false,
      lyDo: ['Không phải GPMT vì là dự án đầu tư công khẩn cấp.'],
      canCu: ['Nghị quyết 66.19/2026/NQ-CP, Phụ lục IX, phần A, Mục VII khoản 1.']
    };
  }
  if (input.mien_gpmt) {
    return {
      phai: false,
      lyDo: ['Không phải GPMT vì được miễn theo luật, nghị quyết của Quốc hội.'],
      canCu: ['Nghị quyết 66.19/2026/NQ-CP, Phụ lục IX, phần A, Mục VII khoản 1.']
    };
  }

  const lyDo = [];
  const canCu = [];

  if (input.xu_ly_ctnh || input.nhap_phe_lieu) {
    if (input.xu_ly_ctnh) {
      lyDo.push('Phải GPMT vì có hoạt động tái chế, xử lý chất thải nguy hại (không xét ngưỡng lưu lượng).');
    }
    if (input.nhap_phe_lieu) {
      lyDo.push('Phải GPMT vì có nhập khẩu phế liệu làm nguyên liệu sản xuất (không xét ngưỡng lưu lượng).');
    }
    canCu.push('Nghị quyết 66.19/2026/NQ-CP, Phụ lục IX, phần A, Mục VII khoản 1 điểm b.');
    return { phai: true, lyDo, canCu };
  }

  const laDiemA = Boolean(loaiHinhObj?.diem_a);
  if (laDiemA) {
    if (input.nuoc_cn >= 100 || input.khi_thai >= 100000) {
      if (input.nuoc_cn >= 100) {
        lyDo.push(`Phải GPMT vì thuộc danh sách loại hình điểm a và nước thải công nghiệp phải xử lý từ 100 m³/ngày trở lên (${input.nuoc_cn} m³/ngày).`);
      }
      if (input.khi_thai >= 100000) {
        lyDo.push(`Phải GPMT vì thuộc danh sách loại hình điểm a và khí thải phải xử lý từ 100.000 m³/giờ trở lên (${input.khi_thai} m³/giờ).`);
      }
      canCu.push('Nghị quyết 66.19/2026/NQ-CP, Phụ lục IX, phần A, Mục VII khoản 1 điểm a.');
      return { phai: true, lyDo, canCu };
    }
    lyDo.push('Không phải GPMT: thuộc nhóm loại hình điểm a nhưng nước thải công nghiệp < 100 m³/ngày và khí thải < 100.000 m³/giờ (không cộng nước thải sinh hoạt).');
    canCu.push('Nghị quyết 66.19/2026/NQ-CP, Phụ lục IX, phần A, Mục VII khoản 1 điểm a.');
    return { phai: false, lyDo, canCu };
  }

  if (input.nuoc_cn >= 150 || input.khi_thai >= 100000) {
    if (input.nuoc_cn >= 150) {
      lyDo.push(`Phải GPMT vì nước thải công nghiệp phải xử lý từ 150 m³/ngày trở lên (${input.nuoc_cn} m³/ngày).`);
    }
    if (input.khi_thai >= 100000) {
      lyDo.push(`Phải GPMT vì khí thải phải xử lý từ 100.000 m³/giờ trở lên (${input.khi_thai} m³/giờ).`);
    }
    canCu.push('Nghị quyết 66.19/2026/NQ-CP, Phụ lục IX, phần A, Mục VII khoản 1 điểm c.');
    return { phai: true, lyDo, canCu };
  }

  lyDo.push('Không phải GPMT: nước thải công nghiệp < 150 m³/ngày và khí thải < 100.000 m³/giờ (không cộng nước thải sinh hoạt).');
  canCu.push('Nghị quyết 66.19/2026/NQ-CP, Phụ lục IX, phần A, Mục VII khoản 1 điểm c.');
  return { phai: false, lyDo, canCu };
}

function datKhuNhayCamDiemB(knc) {
  const chiTiet = [];
  if (knc.rung_dac_dung > 0) chiTiet.push(`rừng đặc dụng (${knc.rung_dac_dung} ha)`);
  if (knc.bao_ve_nguon_loi_thuy_san > 0) chiTiet.push(`khu bảo vệ nguồn lợi thủy sản (${knc.bao_ve_nguon_loi_thuy_san} ha)`);
  if (knc.bao_ton_thien_nhien >= 0.5) chiTiet.push(`khu bảo tồn thiên nhiên (${knc.bao_ton_thien_nhien} ha >= 0,5 ha)`);
  if (knc.loi_du_tru_sinh_quyen >= 0.5) chiTiet.push(`vùng lõi khu dự trữ sinh quyển (${knc.loi_du_tru_sinh_quyen} ha >= 0,5 ha)`);
  if (knc.loi_di_san_the_gioi >= 0.5) chiTiet.push(`vùng lõi di sản thiên nhiên thế giới (${knc.loi_di_san_the_gioi} ha >= 0,5 ha)`);
  if (knc.dat_ngap_nuoc >= 0.2) chiTiet.push(`đất ngập nước quan trọng (${knc.dat_ngap_nuoc} ha >= 0,2 ha)`);
  if (knc.rung_tu_nhien_phong_ho >= 0.2) chiTiet.push(`rừng tự nhiên/rừng phòng hộ (${knc.rung_tu_nhien_phong_ho} ha >= 0,2 ha)`);
  return chiTiet;
}

function xetDtm(input, loaiHinhObj, phaiGpmt) {
  if (input.dau_tu_cong_khan_cap) {
    return {
      cacDiem: [],
      lyDo: ['Không phải ĐTM vì là dự án đầu tư công khẩn cấp.'],
      canCu: ['Nghị quyết 66.19/2026/NQ-CP, Phụ lục IX, phần A, Mục VI khoản 1 (loại trừ).'],
      ghiChu: []
    };
  }
  if (input.mien_dtm) {
    return {
      cacDiem: [],
      lyDo: ['Không phải ĐTM vì được miễn theo luật, nghị quyết của Quốc hội.'],
      canCu: ['Nghị quyết 66.19/2026/NQ-CP, Phụ lục IX, phần A, Mục VI khoản 1 (loại trừ).'],
      ghiChu: []
    };
  }
  if (input.trong_khu_da_duyet) {
    return {
      cacDiem: [],
      lyDo: ['Không phải ĐTM vì dự án nằm trong khu, cụm mà hạ tầng đã được phê duyệt ĐTM hoặc cấp GPMT.'],
      canCu: ['Nghị quyết 66.19/2026/NQ-CP, Phụ lục IX, phần A, Mục VI khoản 1 (loại trừ).'],
      ghiChu: []
    };
  }
  if (input.loai_hinh === 'dau_khi') {
    return {
      cacDiem: [],
      lyDo: ['Không phải ĐTM vì thuộc trường hợp khai thác dầu thô, khí đốt tự nhiên được loại trừ.'],
      canCu: ['Nghị quyết 66.19/2026/NQ-CP, Phụ lục IX, phần A, Mục VI khoản 1 (loại trừ).'],
      ghiChu: []
    };
  }

  const cacDiem = [];
  const lyDo = [];
  const canCu = [];
  const ghiChu = [];

  if (input.hat_nhan) {
    cacDiem.push('a');
    lyDo.push('Phải ĐTM (điểm a): nhà máy điện hạt nhân hoặc lò phản ứng nghiên cứu.');
    canCu.push('Nghị quyết 66.19/2026/NQ-CP, Phụ lục IX, phần A, Mục VI khoản 1 điểm a.');
  }

  const chiTietNhayCam = datKhuNhayCamDiemB(input.khu_nhay_cam);
  if ((input.co_xay_dung || input.chuyen_muc_dich) && !input.ngoai_le_diem_b && chiTietNhayCam.length > 0) {
    cacDiem.push('b');
    lyDo.push(`Phải ĐTM (điểm b): có xây dựng hoặc chuyển mục đích sử dụng đất, mặt nước tại ${chiTietNhayCam.join(', ')}.`);
    canCu.push('Nghị quyết 66.19/2026/NQ-CP, Phụ lục IX, phần A, Mục VI khoản 1 điểm b.');
  }

  if (input.lan_bien) {
    cacDiem.push('c');
    lyDo.push('Phải ĐTM (điểm c): dự án có lấn biển.');
    canCu.push('Nghị quyết 66.19/2026/NQ-CP, Phụ lục IX, phần A, Mục VI khoản 1 điểm c.');
  }

  const loaiTruDiemD =
    input.loai_hinh === 'ha_tang_khu_cum' ||
    input.phat_trien_rung ||
    input.nuoi_trong === 'khac';

  if (input.co_xay_dung && !loaiTruDiemD && (input.ha_dat >= 50 || input.ha_bien >= 10)) {
    cacDiem.push('d');
    const chiTietDienTich = [];
    if (input.ha_dat >= 50) chiTietDienTich.push(`dùng ${input.ha_dat} ha đất, mặt nước (>= 50 ha)`);
    if (input.ha_bien >= 10) chiTietDienTich.push(`dùng ${input.ha_bien} ha khu vực biển (>= 10 ha)`);
    lyDo.push(`Phải ĐTM (điểm d): dự án có xây dựng và ${chiTietDienTich.join(', ')}.`);
    canCu.push('Nghị quyết 66.19/2026/NQ-CP, Phụ lục IX, phần A, Mục VI khoản 1 điểm d.');
  }

  if (input.khai_thac_khoang_san) {
    cacDiem.push('đ');
    lyDo.push('Phải ĐTM (điểm đ): dự án khai thác khoáng sản.');
    canCu.push('Nghị quyết 66.19/2026/NQ-CP, Phụ lục IX, phần A, Mục VI khoản 1 điểm đ.');
  }

  if (input.loai_hinh === 'ha_tang_khu_cum' && input.chung_xu_ly_nuoc) {
    cacDiem.push('e');
    lyDo.push('Phải ĐTM (điểm e): hạ tầng khu, cụm công nghiệp dùng chung hệ thống xử lý nước thải tập trung với khu khác.');
    canCu.push('Nghị quyết 66.19/2026/NQ-CP, Phụ lục IX, phần A, Mục VI khoản 1 điểm e.');
  }

  if (!phaiGpmt && datCongSuatLon(loaiHinhObj, input.cong_suat)) {
    cacDiem.push('g');
    lyDo.push(`Phải ĐTM (điểm g): thuộc loại hình có nguy cơ gây ô nhiễm với công suất lớn (${loaiHinhObj.ten}) và không thuộc đối tượng phải GPMT.`);
    canCu.push('Nghị quyết 66.19/2026/NQ-CP, Phụ lục IX, phần A, Mục VI khoản 1 điểm g; đối chiếu Cột 3 Phụ lục II Nghị định 48/2026/NĐ-CP.');
    ghiChu.push('Điểm g không dẫn chiếu trực tiếp bảng công suất lớn; Pow đối chiếu theo Cột 3 Phụ lục II Nghị định 48/2026/NĐ-CP.');
  }

  if (cacDiem.length === 0) {
    lyDo.push('Không phải ĐTM vì không thỏa các điểm a, b, c, d, đ, e, g.');
    canCu.push('Nghị quyết 66.19/2026/NQ-CP, Phụ lục IX, phần A, Mục VI khoản 1.');
  }

  return { cacDiem, lyDo, canCu, ghiChu };
}

function khongPhatSinhChatThai(input) {
  const ctnhGiaTri = input.ctnh ? Number(input.ctnh.gia_tri) || 0 : 0;
  const ctrCnGiaTri = input.ctr_cn ? Number(input.ctr_cn.gia_tri) || 0 : 0;
  return (
    input.nuoc_cn === 0 &&
    input.nuoc_sh === 0 &&
    input.khi_thai === 0 &&
    input.rac_sinh_hoat === 0 &&
    ctnhGiaTri === 0 &&
    ctrCnGiaTri === 0
  );
}

function datNguongMienNho(input) {
  if (!input.quan_ly_dung) return false;

  const ctnhVal = input.ctnh ? Number(input.ctnh.gia_tri) || 0 : 0;
  if (ctnhVal > 0) {
    if (input.ctnh.don_vi === 'kg/thang' && ctnhVal >= 20) return false;
    if (input.ctnh.don_vi === 'kg/nam' && ctnhVal >= 240) return false;
  }

  const ctrCnVal = input.ctr_cn ? Number(input.ctr_cn.gia_tri) || 0 : 0;
  if (ctrCnVal > 0) {
    if (input.ctr_cn.don_vi === 'kg/thang' && ctrCnVal >= 100) return false;
    if (input.ctr_cn.don_vi === 'kg/nam' && ctrCnVal >= 1200) return false;
  }

  if (input.rac_sinh_hoat >= 300) return false;
  if (input.nuoc_cn + input.nuoc_sh >= 5) return false;
  if (input.khi_thai >= 50) return false;

  return true;
}

function xetDkmt(input, phaiDtm) {
  if (input.mien_dkmt) {
    return {
      phai: false,
      noiNop: null,
      thoiDiem: null,
      lyDo: ['Không phải ĐKMT vì được miễn theo luật, nghị quyết của Quốc hội.'],
      canCu: ['Điều 49 khoản 2 Luật Bảo vệ môi trường 2020 (sửa bởi Luật 146/2025/QH15).'],
      ghiChu: ['Trường hợp miễn riêng ĐKMT nên xác nhận với cơ quan tiếp nhận.']
    };
  }

  if (input.thuoc_phu_luc_xvi) {
    return {
      phai: false,
      noiNop: null,
      thoiDiem: null,
      lyDo: ['Không phải ĐKMT vì thuộc danh mục Phụ lục XVI (nhóm dự án, cơ sở được miễn đăng ký môi trường).'],
      canCu: ['Điều 49 khoản 2 Luật Bảo vệ môi trường 2020 (sửa bởi Luật 146/2025/QH15); Điều 32 và Phụ lục XVI Nghị định 08/2022/NĐ-CP (sửa bởi Nghị định 05/2025/NĐ-CP).'],
      ghiChu: []
    };
  }

  if (khongPhatSinhChatThai(input)) {
    return {
      phai: false,
      noiNop: null,
      thoiDiem: null,
      lyDo: ['Không phải ĐKMT vì dự án không phát sinh chất thải.'],
      canCu: ['Điều 49 khoản 1 Luật Bảo vệ môi trường 2020.'],
      ghiChu: []
    };
  }

  if (datNguongMienNho(input)) {
    return {
      phai: false,
      noiNop: null,
      thoiDiem: null,
      lyDo: ['Không phải ĐKMT vì mọi loại chất thải đều dưới ngưỡng miễn đăng ký môi trường và được xử lý tại chỗ hoặc quản lý theo quy định địa phương.'],
      canCu: ['Điều 49 khoản 2 điểm b Luật Bảo vệ môi trường 2020 (sửa bởi Luật 146/2025/QH15); Điều 32 khoản 2 Nghị định 08/2022/NĐ-CP (sửa bởi Nghị định 05/2025/NĐ-CP).'],
      ghiChu: []
    };
  }

  const tongNuocThai = input.nuoc_cn + input.nuoc_sh;
  const noiNop = (tongNuocThai >= 50 || input.khi_thai >= 20000) ? 'tinh' : 'xa';
  const tenNoiNop = noiNop === 'tinh' ? 'UBND cấp tỉnh' : 'UBND cấp xã';
  const thoiDiem = phaiDtm ? 'truoc_van_hanh' : 'truoc_thi_cong';

  const lyDo = [];
  if (!input.quan_ly_dung && tongNuocThai < 5 && input.khi_thai < 50 && input.rac_sinh_hoat < 300) {
    lyDo.push(`Phải ĐKMT tại ${tenNoiNop} vì có phát sinh chất thải nhưng không thuộc diện xử lý tại chỗ hoặc quản lý theo quy định địa phương.`);
  } else {
    lyDo.push(`Phải ĐKMT tại ${tenNoiNop} vì phát sinh chất thải vượt ngưỡng miễn đăng ký môi trường.`);
  }

  if (noiNop === 'tinh') {
    lyDo.push(`Nộp tại UBND cấp tỉnh do tổng nước thải phải xử lý từ 50 m³/ngày trở lên (${tongNuocThai} m³/ngày) hoặc bụi, khí thải từ 20.000 m³/giờ trở lên (${input.khi_thai} m³/giờ).`);
  } else {
    lyDo.push(`Nộp tại UBND cấp xã do nước thải phải xử lý < 50 m³/ngày và khí thải < 20.000 m³/giờ.`);
  }

  const canCu = [
    'Điều 49 Luật Bảo vệ môi trường 2020 (khoản 2 và khoản 8 sửa bởi Luật 146/2025/QH15); Nghị quyết 66.19/2026/NQ-CP, Phụ lục IX, phần A, Mục VII khoản 3.'
  ];
  const ghiChu = [];

  if (phaiDtm) {
    canCu.push('Điều 49 khoản 6 điểm a Luật Bảo vệ môi trường 2020 (thời điểm đăng ký trước khi vận hành chính thức với dự án phải ĐTM).');
    ghiChu.push('Suy ra từ Điều 49 Luật BVMT vì NQ 66.19 không nhắc riêng nhóm phải ĐTM nhưng không phải GPMT; nên xác nhận với cơ quan tiếp nhận.');
  } else {
    canCu.push('Nghị quyết 66.19/2026/NQ-CP, Phụ lục IX, phần A, Mục VI khoản 2 (trước khi triển khai thi công xây dựng).');
  }

  if (input.dau_tu_cong_khan_cap || input.mien_dtm || input.mien_gpmt) {
    ghiChu.push('Dự án được miễn ĐTM/GPMT hoặc đầu tư công khẩn cấp vẫn xét ĐKMT theo Điều 49 Luật BVMT; nên xác nhận với cơ quan tiếp nhận.');
  }

  return { phai: true, noiNop, thoiDiem, lyDo, canCu, ghiChu };
}

export function phanLoai(dauVao = {}, duLieuNganh = { loai_hinh: [] }) {
  const input = chuanHoaDauVao(dauVao);
  const ngay = input.ngay.trim();

  if (!laNgayHopLe(ngay) || ngay < NGAY_BAT_DAU_PHAM_VI || ngay > NGAY_KET_THUC_PHAM_VI) {
    const lyDo = ['Ngoài phạm vi công cụ, cần tra văn bản áp dụng tại thời điểm đó.'];
    const ghiChu = [];
    if (laNgayHopLe(ngay) && ngay >= '2027-03-01') {
      ghiChu.push('Luật số 46/2026/QH16 sửa đổi Luật Bảo vệ môi trường có hiệu lực từ 1/3/2027, đối tượng và ngưỡng có thể khác.');
    }
    return {
      trong_pham_vi: false,
      gpmt: false,
      dtm: [],
      dkmt: null,
      noi_nop: null,
      thoi_diem: null,
      ngay,
      ly_do: lyDo,
      can_cu: ['Nghị quyết 66.19/2026/NQ-CP, Điều 6 và Phụ lục IX (áp dụng từ 18/5/2026 đến hết 28/2/2027).'],
      ghi_chu: ghiChu
    };
  }

  const loaiHinhObj = timLoaiHinh(input.loai_hinh, duLieuNganh);
  const ketQuaGpmt = xetGpmt(input, loaiHinhObj);
  const ketQuaDtm = xetDtm(input, loaiHinhObj, ketQuaGpmt.phai);

  const lyDo = [...ketQuaGpmt.lyDo, ...ketQuaDtm.lyDo];
  const canCu = [...ketQuaGpmt.canCu, ...ketQuaDtm.canCu];
  const ghiChu = [...ketQuaDtm.ghiChu];

  if (ngay < NGAY_HIEU_LUC_THAM_QUYEN) {
    ghiChu.push('Thẩm quyền ĐTM, GPMT ở trang chi tiết áp dụng từ 1/7/2026. Trước ngày đó xem Điều 35 và Điều 41 Luật BVMT, sửa bởi Luật 146/2025/QH15.');
  }

  let dkmt = null;
  let noi_nop = null;
  let thoi_diem = null;

  if (!ketQuaGpmt.phai) {
    const ketQuaDkmt = xetDkmt(input, ketQuaDtm.cacDiem.length > 0);
    dkmt = ketQuaDkmt.phai;
    noi_nop = ketQuaDkmt.noiNop;
    thoi_diem = ketQuaDkmt.thoiDiem;
    lyDo.push(...ketQuaDkmt.lyDo);
    canCu.push(...ketQuaDkmt.canCu);
    ghiChu.push(...ketQuaDkmt.ghiChu);
  }

  return {
    trong_pham_vi: true,
    gpmt: ketQuaGpmt.phai,
    dtm: ketQuaDtm.cacDiem,
    dkmt,
    noi_nop,
    thoi_diem,
    ngay,
    ly_do: lyDo,
    can_cu: [...new Set(canCu)],
    ghi_chu: [...new Set(ghiChu)]
  };
}
