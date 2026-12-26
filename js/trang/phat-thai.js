import {
  dinhDangPhatThai,
  dinhDangSo,
  ganKhungChung,
  taoThongBaoLoi,
  taoTrangThaiDangTai
} from '../chung.js';
import { NGUON_CHUA_TINH, tinhPhatThai } from '../logic-phat-thai.js';
import { baoDamPhienDangNhap, layPhienHienTai, supabase } from '../supabase.js';

ganKhungChung('phat-thai.html');

const KHOA_NHAP = 'pow_nhap_phat_thai';
const KHOA_THONG_BAO = 'pow_thong_bao_ban_uoc_tinh';
const CANH_BAO_MAT_DU_LIEU = 'Xóa dữ liệu trình duyệt hoặc đổi máy sẽ không mở lại được bản đã lưu.';

const params = new URLSearchParams(window.location.search);
const rawSuaId = params.get('sua');
const suaId = rawSuaId ? rawSuaId.trim() : '';
const cheDoSua = suaId.length > 0;

const pageTitle = document.getElementById('phat-thai-tieu-de');
const statusSection = document.getElementById('he-so-trang-thai');
const editStatusSection = document.getElementById('sua-trang-thai');
const form = document.getElementById('form-phat-thai');
const formErrorEl = document.getElementById('loi-bieu-mau');
const saveStatusEl = document.getElementById('luu-trang-thai');
const saveHintEl = document.getElementById('save-hint');
const btnCalc = document.getElementById('btn-tinh');
const btnSave = document.getElementById('btn-luu');
const btnCancelEdit = document.getElementById('btn-huy-sua');
const btnReset = document.getElementById('btn-reset-phat-thai');
const yearHintEl = document.getElementById('ghi-chu-nam-nhap');

const resultSection = document.getElementById('phat-thai-ket-qua');
const totalEl = document.getElementById('ket-qua-tong');
const scope1El = document.getElementById('ket-qua-scope1');
const scope2El = document.getElementById('ket-qua-scope2');
const resultYearNoteEl = document.getElementById('ket-qua-ghi-chu-nam');
const factorsListEl = document.getElementById('ket-qua-he-so');
const excludedListEl = document.getElementById('ket-qua-chua-tinh');
const inventoryNoticeEl = document.getElementById('ket-qua-nhac-kiem-ke');

const inputs = {
  nam: document.getElementById('nam-uoc-tinh'),
  ten_co_so: document.getElementById('ten-co-so'),
  do_co_dinh_lit: document.getElementById('do-co-dinh-lit'),
  do_xe_lit: document.getElementById('do-xe-lit'),
  xang_lit: document.getElementById('xang-lit'),
  loai_xang: document.getElementById('loai-xang'),
  lpg_cn_kg: document.getElementById('lpg-cn-kg'),
  lpg_tm_kg: document.getElementById('lpg-tm-kg'),
  khoi_luong_rieng_do: document.getElementById('khoi-luong-rieng-do'),
  khoi_luong_rieng_xang: document.getElementById('khoi-luong-rieng-xang'),
  dien_kwh: document.getElementById('dien-kwh')
};

const errorEls = {
  nam: document.getElementById('loi-nam'),
  ten_co_so: document.getElementById('loi-ten-co-so'),
  do_co_dinh_lit: document.getElementById('loi-do-co-dinh-lit'),
  do_xe_lit: document.getElementById('loi-do-xe-lit'),
  xang_lit: document.getElementById('loi-xang-lit'),
  loai_xang: document.getElementById('loi-loai-xang'),
  lpg_cn_kg: document.getElementById('loi-lpg-cn-kg'),
  lpg_tm_kg: document.getElementById('loi-lpg-tm-kg'),
  khoi_luong_rieng_do: document.getElementById('loi-khoi-luong-rieng-do'),
  khoi_luong_rieng_xang: document.getElementById('loi-khoi-luong-rieng-xang'),
  dien_kwh: document.getElementById('loi-dien-kwh')
};

let bangHeSo = [];
let heSoDaTai = false;
let dangXuLyLuu = false;
let ketQuaHienTai = null;
let dauVaoDaTinh = null;
let canTinhLaiSauSua = false;

if (cheDoSua) {
  document.title = 'Sửa bản ước tính – Pow';
  if (pageTitle) pageTitle.textContent = 'Sửa bản ước tính phát thải';
  if (btnSave) btnSave.textContent = 'Cập nhật';
  if (btnCancelEdit) btnCancelEdit.hidden = false;
}

function capNhatGhiChuNam() {
  if (!yearHintEl || !inputs.nam) return;
  const nam = Number(inputs.nam.value);
  yearHintEl.hidden = !(nam === 2025 || nam === 2026);
}

function capNhatTrangThaiNutLuu() {
  if (!btnSave) return;
  const sanSang = Boolean(heSoDaTai && ketQuaHienTai && dauVaoDaTinh && !dangXuLyLuu);
  btnSave.disabled = !sanSang;
  if (sanSang) {
    btnSave.removeAttribute('aria-disabled');
  } else {
    btnSave.setAttribute('aria-disabled', 'true');
  }

  if (saveHintEl) {
    if (sanSang) {
      saveHintEl.textContent = CANH_BAO_MAT_DU_LIEU;
    } else if (!heSoDaTai) {
      saveHintEl.textContent = `Cần tải xong hệ số phát thải trước khi tính và lưu. ${CANH_BAO_MAT_DU_LIEU}`;
    } else if (canTinhLaiSauSua) {
      saveHintEl.textContent = `Bạn vừa sửa số liệu, hãy bấm Tính lại trước khi ${cheDoSua ? 'cập nhật' : 'lưu'}. ${CANH_BAO_MAT_DU_LIEU}`;
    } else {
      saveHintEl.textContent = `Bấm Tính để xem kết quả trước khi ${cheDoSua ? 'cập nhật' : 'lưu'}. ${CANH_BAO_MAT_DU_LIEU}`;
    }
  }
}

function xoaLoiTruong(key) {
  const errEl = errorEls[key];
  const input = inputs[key];
  if (errEl) {
    errEl.hidden = true;
    errEl.textContent = '';
  }
  if (input) {
    input.classList.remove('is-invalid');
    input.removeAttribute('aria-invalid');
  }
}

function xoaTatCaLoi() {
  if (formErrorEl) {
    formErrorEl.hidden = true;
    formErrorEl.textContent = '';
  }
  if (saveStatusEl) {
    saveStatusEl.hidden = true;
    saveStatusEl.textContent = '';
  }
  for (const key of Object.keys(errorEls)) {
    xoaLoiTruong(key);
  }
}

function hienLoiTruong(key, message) {
  const errEl = errorEls[key];
  const input = inputs[key];
  if (errEl) {
    errEl.textContent = message;
    errEl.hidden = false;
  }
  if (input) {
    input.classList.add('is-invalid');
    input.setAttribute('aria-invalid', 'true');
  }
}

function anKetQua() {
  ketQuaHienTai = null;
  dauVaoDaTinh = null;
  if (resultSection) resultSection.hidden = true;
  capNhatTrangThaiNutLuu();
}

function docSoTuInput(inputEl) {
  if (!inputEl) return '';
  if (inputEl.validity?.badInput) {
    return 'INVALID_NUMBER';
  }
  return inputEl.value.trim();
}

function docDauVaoTuForm() {
  return {
    nam: Number(inputs.nam?.value),
    do_co_dinh_lit: docSoTuInput(inputs.do_co_dinh_lit),
    do_xe_lit: docSoTuInput(inputs.do_xe_lit),
    xang_lit: docSoTuInput(inputs.xang_lit),
    loai_xang: inputs.loai_xang?.value || 'khoang',
    lpg_cn_kg: docSoTuInput(inputs.lpg_cn_kg),
    lpg_tm_kg: docSoTuInput(inputs.lpg_tm_kg),
    dien_kwh: docSoTuInput(inputs.dien_kwh),
    khoi_luong_rieng_do: docSoTuInput(inputs.khoi_luong_rieng_do),
    khoi_luong_rieng_xang: docSoTuInput(inputs.khoi_luong_rieng_xang)
  };
}

function chuanHoaDauVaoDeLuu(dauVao) {
  const soHoacKhong = (val) => (val === '' || val === null || val === undefined ? 0 : Number(val));
  return {
    nam: Number(dauVao.nam),
    do_co_dinh_lit: soHoacKhong(dauVao.do_co_dinh_lit),
    do_xe_lit: soHoacKhong(dauVao.do_xe_lit),
    xang_lit: soHoacKhong(dauVao.xang_lit),
    loai_xang: dauVao.loai_xang || 'khoang',
    lpg_cn_kg: soHoacKhong(dauVao.lpg_cn_kg),
    lpg_tm_kg: soHoacKhong(dauVao.lpg_tm_kg),
    dien_kwh: soHoacKhong(dauVao.dien_kwh),
    khoi_luong_rieng_do: Number(dauVao.khoi_luong_rieng_do),
    khoi_luong_rieng_xang: Number(dauVao.khoi_luong_rieng_xang)
  };
}

function luuNhapTam() {
  if (cheDoSua) return;
  try {
    const duLieu = {
      nam: inputs.nam?.value || '2024',
      ten_co_so: inputs.ten_co_so?.value || '',
      do_co_dinh_lit: inputs.do_co_dinh_lit?.value || '',
      do_xe_lit: inputs.do_xe_lit?.value || '',
      xang_lit: inputs.xang_lit?.value || '',
      loai_xang: inputs.loai_xang?.value || 'khoang',
      lpg_cn_kg: inputs.lpg_cn_kg?.value || '',
      lpg_tm_kg: inputs.lpg_tm_kg?.value || '',
      khoi_luong_rieng_do: inputs.khoi_luong_rieng_do?.value ?? '0.84',
      khoi_luong_rieng_xang: inputs.khoi_luong_rieng_xang?.value ?? '0.74',
      dien_kwh: inputs.dien_kwh?.value || ''
    };
    sessionStorage.setItem(KHOA_NHAP, JSON.stringify(duLieu));
  } catch {
    // Bỏ qua nếu trình duyệt chặn sessionStorage
  }
}

function napNhapTam() {
  if (cheDoSua) return;
  try {
    const raw = sessionStorage.getItem(KHOA_NHAP);
    if (!raw) return;
    const duLieu = JSON.parse(raw);
    if (!duLieu || typeof duLieu !== 'object') return;
    for (const [key, input] of Object.entries(inputs)) {
      if (input && typeof duLieu[key] === 'string') {
        input.value = duLieu[key];
      }
    }
  } catch {
    // Bỏ qua dữ liệu nháp hỏng
  }
}

function xoaNhapTam() {
  try {
    sessionStorage.removeItem(KHOA_NHAP);
  } catch {
    // Bỏ qua
  }
}

function taoDongHeSoDaDung(dauVao) {
  const dong = [];
  const tim = (id) => bangHeSo.find((item) => item.id === id);

  const themNhienLieu = (soLuong, id, klrDung, laXang = false) => {
    const val = soLuong === '' ? 0 : Number(soLuong);
    if (!(val > 0)) return;
    const hs = tim(id);
    if (!hs) return;
    let chiTiet = `${hs.ten}: EF_CO₂ = ${dinhDangSo(hs.ef_co2)} kg/TJ, EF_CH₄ = ${dinhDangSo(hs.ef_ch4)} kg/TJ, EF_N₂O = ${dinhDangSo(hs.ef_n2o)} kg/TJ, NCV = ${dinhDangSo(hs.ncv)} TJ/nghìn tấn`;
    if (klrDung !== null) {
      chiTiet += `, khối lượng riêng = ${dinhDangSo(klrDung, 4)} kg/lít (${Number(klrDung) === Number(hs.khoi_luong_rieng) ? 'giả định' : 'tự nhập'})`;
    }
    if (laXang) {
      const nhanLoai = dauVao.loai_xang === 'e5' ? 'E5 (tỉ lệ khoáng 0,95)' : dauVao.loai_xang === 'e10' ? 'E10 (tỉ lệ khoáng 0,90)' : 'Khoáng (tỉ lệ 1)';
      chiTiet += `, loại xăng: ${nhanLoai}`;
    }
    chiTiet += `. Nguồn: ${hs.nguon}.`;
    dong.push(chiTiet);
  };

  themNhienLieu(dauVao.do_co_dinh_lit, 'do_co_dinh', dauVao.khoi_luong_rieng_do);
  themNhienLieu(dauVao.do_xe_lit, 'do_xe', dauVao.khoi_luong_rieng_do);
  themNhienLieu(dauVao.xang_lit, 'xang_xe', dauVao.khoi_luong_rieng_xang, true);
  themNhienLieu(dauVao.lpg_cn_kg, 'lpg_cn', null);
  themNhienLieu(dauVao.lpg_tm_kg, 'lpg_tm', null);

  const dien = dauVao.dien_kwh === '' ? 0 : Number(dauVao.dien_kwh);
  if (dien > 0) {
    const hsDien =
      bangHeSo.find((item) => item.loai === 'luoi_dien' && Number(item.nam) === dauVao.nam) ||
      tim('dien_2024');
    if (hsDien) {
      const ghiChuNam = (dauVao.nam === 2025 || dauVao.nam === 2026)
        ? ` (dùng tạm cho năm ${dauVao.nam} do chưa có hệ số chính thức)`
        : '';
      dong.push(
        `${hsDien.ten}: ${dinhDangSo(hsDien.he_so_dien, 4)} tCO₂/MWh, năm dữ liệu ${hsDien.nam}${ghiChuNam}. Nguồn: ${hsDien.nguon}.`
      );
    }
  }

  return dong;
}

function hienKetQua(ketQua, dauVao, cuonXuong = true) {
  if (totalEl) totalEl.textContent = `${dinhDangPhatThai(ketQua.tong)} tCO₂e`;
  if (scope1El) scope1El.textContent = `${dinhDangPhatThai(ketQua.scope1)} tCO₂e`;
  if (scope2El) scope2El.textContent = `${dinhDangPhatThai(ketQua.scope2)} tCO₂`;

  if (resultYearNoteEl) {
    resultYearNoteEl.hidden = !ketQua.ghi_chu_nam;
  }

  if (factorsListEl) {
    const frag = document.createDocumentFragment();
    for (const dong of taoDongHeSoDaDung(dauVao)) {
      const li = document.createElement('li');
      li.textContent = dong;
      frag.append(li);
    }
    factorsListEl.replaceChildren(frag);
  }

  if (excludedListEl) {
    const frag = document.createDocumentFragment();
    for (const nguon of NGUON_CHUA_TINH) {
      const li = document.createElement('li');
      li.textContent = nguon;
      frag.append(li);
    }
    excludedListEl.replaceChildren(frag);
  }

  if (inventoryNoticeEl) {
    inventoryNoticeEl.hidden = !ketQua.nhac_kiem_ke;
  }

  ketQuaHienTai = ketQua;
  dauVaoDaTinh = chuanHoaDauVaoDeLuu(dauVao);
  canTinhLaiSauSua = false;

  if (resultSection) {
    resultSection.hidden = false;
    if (cuonXuong) {
      resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  capNhatTrangThaiNutLuu();
}

function xuLyTinh(cuonXuong = true) {
  if (!heSoDaTai) return;
  xoaTatCaLoi();

  const dauVao = docDauVaoTuForm();
  const ketQua = tinhPhatThai(dauVao, bangHeSo);

  if (ketQua.loi) {
    anKetQua();
    const truongLoi = ketQua.truong_loi || {};
    const danhSachTruong = Object.entries(truongLoi);
    if (danhSachTruong.length > 0) {
      for (const [key, msg] of danhSachTruong) {
        hienLoiTruong(key, msg);
      }
    } else if (formErrorEl) {
      formErrorEl.textContent = ketQua.thong_bao;
      formErrorEl.hidden = false;
    }
    return;
  }

  hienKetQua(ketQua, dauVao, cuonXuong);
}

function hienLoiKhongTimThayBanSua(thongBao) {
  if (form) form.hidden = true;
  if (resultSection) resultSection.hidden = true;
  if (!editStatusSection) return;

  const box = document.createElement('div');
  box.className = 'notice-error';

  const p = document.createElement('p');
  p.textContent = thongBao;

  const link = document.createElement('a');
  link.className = 'btn btn-secondary';
  link.href = 'ban-uoc-tinh.html';
  link.textContent = 'Quay lại danh sách';

  box.append(p, link);
  editStatusSection.replaceChildren(box);
  editStatusSection.hidden = false;
}

function dienDuLieuBanSua(banGhi) {
  const dv = banGhi.dau_vao && typeof banGhi.dau_vao === 'object' ? banGhi.dau_vao : {};
  const datSo = (input, giaTri) => {
    if (!input) return;
    if (giaTri === 0 || giaTri === '0' || giaTri === null || giaTri === undefined) {
      input.value = '';
    } else {
      input.value = String(giaTri);
    }
  };

  if (inputs.nam) inputs.nam.value = String(dv.nam ?? banGhi.nam ?? 2024);
  if (inputs.ten_co_so) inputs.ten_co_so.value = banGhi.ten_co_so || '';
  datSo(inputs.do_co_dinh_lit, dv.do_co_dinh_lit);
  datSo(inputs.do_xe_lit, dv.do_xe_lit);
  datSo(inputs.xang_lit, dv.xang_lit);
  if (inputs.loai_xang) inputs.loai_xang.value = dv.loai_xang || 'khoang';
  datSo(inputs.lpg_cn_kg, dv.lpg_cn_kg);
  datSo(inputs.lpg_tm_kg, dv.lpg_tm_kg);
  datSo(inputs.dien_kwh, dv.dien_kwh);
  if (inputs.khoi_luong_rieng_do) inputs.khoi_luong_rieng_do.value = String(dv.khoi_luong_rieng_do ?? '0.84');
  if (inputs.khoi_luong_rieng_xang) inputs.khoi_luong_rieng_xang.value = String(dv.khoi_luong_rieng_xang ?? '0.74');

  capNhatGhiChuNam();
  xuLyTinh(false);
}

async function napBanSua() {
  if (!cheDoSua) return true;
  if (editStatusSection) {
    editStatusSection.hidden = false;
    editStatusSection.replaceChildren(taoTrangThaiDangTai('Đang tải bản ước tính cần sửa...'));
  }
  if (form) form.hidden = true;

  try {
    const session = await layPhienHienTai();
    if (!session) {
      hienLoiKhongTimThayBanSua('Không tìm thấy bản ước tính này vì trình duyệt chưa có phiên lưu trữ.');
      return false;
    }

    const { data, error } = await supabase
      .from('estimates')
      .select('id, ten_co_so, nam, dau_vao')
      .eq('id', suaId)
      .maybeSingle();

    if (error || !data) {
      hienLoiKhongTimThayBanSua('Không tìm thấy bản ước tính cần sửa hoặc bạn không có quyền truy cập.');
      return false;
    }

    if (editStatusSection) {
      editStatusSection.replaceChildren();
      editStatusSection.hidden = true;
    }
    if (form) form.hidden = false;
    dienDuLieuBanSua(data);
    return true;
  } catch {
    hienLoiKhongTimThayBanSua('Không tải được bản ước tính cần sửa.');
    return false;
  }
}

async function xuLyLuu() {
  if (dangXuLyLuu || !heSoDaTai || !ketQuaHienTai || !dauVaoDaTinh) return;

  xoaLoiTruong('ten_co_so');
  if (saveStatusEl) {
    saveStatusEl.hidden = true;
    saveStatusEl.textContent = '';
  }

  const tenCoSo = inputs.ten_co_so ? inputs.ten_co_so.value.trim() : '';
  if (tenCoSo.length < 1 || tenCoSo.length > 100) {
    hienLoiTruong('ten_co_so', 'Tên cơ sở bắt buộc, dài từ 1 đến 100 ký tự.');
    inputs.ten_co_so?.focus();
    return;
  }

  dangXuLyLuu = true;
  if (btnSave) btnSave.classList.add('is-loading');
  if (btnCalc) btnCalc.disabled = true;
  if (btnReset) btnReset.disabled = true;
  capNhatTrangThaiNutLuu();

  try {
    if (cheDoSua) {
      const session = await layPhienHienTai();
      if (!session) {
        throw new Error('Không tìm thấy phiên người dùng để cập nhật.');
      }

      const { data, error } = await supabase
        .from('estimates')
        .update({
          ten_co_so: tenCoSo,
          nam: dauVaoDaTinh.nam,
          dau_vao: dauVaoDaTinh,
          scope1: ketQuaHienTai.scope1,
          scope2: ketQuaHienTai.scope2
        })
        .eq('id', suaId)
        .select('id')
        .maybeSingle();

      if (error || !data) {
        throw error || new Error('Không tìm thấy bản ước tính để cập nhật.');
      }

      try {
        sessionStorage.setItem(KHOA_THONG_BAO, 'Đã cập nhật bản ước tính.');
      } catch {
        // Bỏ qua nếu sessionStorage bị chặn
      }
      window.location.href = 'ban-uoc-tinh.html';
      return;
    }

    const session = await baoDamPhienDangNhap();
    const { error } = await supabase
      .from('estimates')
      .insert({
        user_id: session.user.id,
        ten_co_so: tenCoSo,
        nam: dauVaoDaTinh.nam,
        dau_vao: dauVaoDaTinh,
        scope1: ketQuaHienTai.scope1,
        scope2: ketQuaHienTai.scope2
      });

    if (error) {
      throw error;
    }

    xoaNhapTam();
    try {
      sessionStorage.setItem(KHOA_THONG_BAO, 'Đã lưu bản ước tính.');
    } catch {
      // Bỏ qua nếu sessionStorage bị chặn
    }
    window.location.href = 'ban-uoc-tinh.html';
  } catch (err) {
    if (saveStatusEl) {
      const chiTiet = err?.message ? ` (${err.message})` : '';
      saveStatusEl.textContent = `${cheDoSua ? 'Không cập nhật được bản ước tính' : 'Không lưu được bản ước tính'}. Vui lòng thử lại.${chiTiet}`;
      saveStatusEl.hidden = false;
    }
  } finally {
    dangXuLyLuu = false;
    if (btnSave) btnSave.classList.remove('is-loading');
    if (btnCalc) btnCalc.disabled = !heSoDaTai;
    if (btnReset) btnReset.disabled = false;
    capNhatTrangThaiNutLuu();
  }
}

async function taiHeSo() {
  heSoDaTai = false;
  if (btnCalc) btnCalc.disabled = true;
  capNhatTrangThaiNutLuu();

  if (statusSection) {
    statusSection.hidden = false;
    statusSection.replaceChildren(taoTrangThaiDangTai('Đang tải...'));
  }

  try {
    const { data, error } = await supabase
      .from('emission_factors')
      .select('id, loai, ten, don_vi_nhap, nguon, ef_co2, ef_ch4, ef_n2o, ncv, khoi_luong_rieng, he_so_dien, nam, ghi_chu');

    if (error) {
      throw error;
    }

    if (!data || data.length === 0) {
      if (statusSection) {
        statusSection.replaceChildren(taoTrangThaiDangTai('Chưa có dữ liệu hệ số phát thải.'));
      }
      return;
    }

    bangHeSo = data;
    heSoDaTai = true;
    if (btnCalc) btnCalc.disabled = false;
    if (statusSection) {
      statusSection.replaceChildren();
      statusSection.hidden = true;
    }

    if (cheDoSua) {
      await napBanSua();
    } else {
      capNhatTrangThaiNutLuu();
    }
  } catch {
    if (statusSection) {
      statusSection.hidden = false;
      statusSection.replaceChildren(taoThongBaoLoi(taiHeSo));
    }
    capNhatTrangThaiNutLuu();
  }
}

for (const [key, input] of Object.entries(inputs)) {
  if (!input) continue;
  const eventName = input.tagName === 'SELECT' ? 'change' : 'input';
  input.addEventListener(eventName, () => {
    luuNhapTam();
    if (key === 'nam') {
      capNhatGhiChuNam();
    }
    if (key === 'ten_co_so') {
      xoaLoiTruong('ten_co_so');
      if (saveStatusEl) {
        saveStatusEl.hidden = true;
        saveStatusEl.textContent = '';
      }
      return;
    }
    if (ketQuaHienTai !== null) {
      canTinhLaiSauSua = true;
    }
    anKetQua();
    xoaTatCaLoi();
  });
}

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    xuLyTinh(true);
  });
}

if (btnSave) {
  btnSave.addEventListener('click', xuLyLuu);
}

if (btnReset) {
  btnReset.addEventListener('click', () => {
    if (form) form.reset();
    if (inputs.nam) inputs.nam.value = '2024';
    if (inputs.khoi_luong_rieng_do) inputs.khoi_luong_rieng_do.value = '0.84';
    if (inputs.khoi_luong_rieng_xang) inputs.khoi_luong_rieng_xang.value = '0.74';
    if (!cheDoSua) {
      xoaNhapTam();
    }
    canTinhLaiSauSua = false;
    xoaTatCaLoi();
    anKetQua();
    capNhatGhiChuNam();
  });
}

napNhapTam();
capNhatGhiChuNam();
capNhatTrangThaiNutLuu();
taiHeSo();
