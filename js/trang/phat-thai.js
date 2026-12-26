import {
  dinhDangPhatThai,
  dinhDangSo,
  ganKhungChung,
  taoThongBaoLoi,
  taoTrangThaiDangTai
} from '../chung.js';
import { NGUON_CHUA_TINH, tinhPhatThai } from '../logic-phat-thai.js';
import { supabase } from '../supabase.js';

ganKhungChung('phat-thai.html');

const KHOA_NHAP = 'pow_nhap_phat_thai';

const statusSection = document.getElementById('he-so-trang-thai');
const form = document.getElementById('form-phat-thai');
const formErrorEl = document.getElementById('loi-bieu-mau');
const btnCalc = document.getElementById('btn-tinh');
const btnSave = document.getElementById('btn-luu');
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

function capNhatGhiChuNam() {
  if (!yearHintEl || !inputs.nam) return;
  const nam = Number(inputs.nam.value);
  yearHintEl.hidden = !(nam === 2025 || nam === 2026);
}

function xoaTatCaLoi() {
  if (formErrorEl) {
    formErrorEl.hidden = true;
    formErrorEl.textContent = '';
  }
  for (const [key, errEl] of Object.entries(errorEls)) {
    if (errEl) {
      errEl.hidden = true;
      errEl.textContent = '';
    }
    const input = inputs[key];
    if (input) {
      input.classList.remove('is-invalid');
      input.removeAttribute('aria-invalid');
    }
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
  if (resultSection) resultSection.hidden = true;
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

function luuNhapTam() {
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

function hienKetQua(ketQua, dauVao) {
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

  if (resultSection) {
    resultSection.hidden = false;
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function xuLyTinh() {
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

  hienKetQua(ketQua, dauVao);
}

async function taiHeSo() {
  heSoDaTai = false;
  if (btnCalc) btnCalc.disabled = true;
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
  } catch {
    if (statusSection) {
      statusSection.hidden = false;
      statusSection.replaceChildren(taoThongBaoLoi(taiHeSo));
    }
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
    if (key !== 'ten_co_so') {
      anKetQua();
      xoaTatCaLoi();
    }
  });
}

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    xuLyTinh();
  });
}

if (btnReset) {
  btnReset.addEventListener('click', () => {
    if (form) form.reset();
    if (inputs.nam) inputs.nam.value = '2024';
    if (inputs.khoi_luong_rieng_do) inputs.khoi_luong_rieng_do.value = '0.84';
    if (inputs.khoi_luong_rieng_xang) inputs.khoi_luong_rieng_xang.value = '0.74';
    xoaNhapTam();
    xoaTatCaLoi();
    anKetQua();
    capNhatGhiChuNam();
    if (btnSave) btnSave.disabled = true;
  });
}

napNhapTam();
capNhatGhiChuNam();
taiHeSo();
