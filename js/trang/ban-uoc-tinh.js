import {
  dinhDangNgay,
  dinhDangPhatThai,
  dinhDangSo,
  ganKhungChung,
  taoThongBaoLoi,
  taoTrangThaiDangTai
} from '../chung.js';
import { NGUONG_NHAC_KIEM_KE } from '../logic-phat-thai.js';
import { layPhienHienTai, supabase } from '../supabase.js';

ganKhungChung('ban-uoc-tinh.html');

const KHOA_THONG_BAO = 'pow_thong_bao_ban_uoc_tinh';
const CAU_NHAC_KIEM_KE = 'Nên kiểm tra nghĩa vụ kiểm kê khí nhà kính và danh mục tại Quyết định 42/2026/QĐ-TTg.';

const statusBanner = document.getElementById('list-status-banner');
const errorBanner = document.getElementById('list-error-banner');
const stateSection = document.getElementById('estimate-state');
const listSection = document.getElementById('estimate-list');

const deleteDialog = document.getElementById('delete-dialog');
const deleteDialogText = document.getElementById('delete-dialog-text');
const deleteDialogError = document.getElementById('delete-dialog-error');
const btnCancelDelete = document.getElementById('btn-cancel-delete');
const btnConfirmDelete = document.getElementById('btn-confirm-delete');

let banGhiChoXoa = null;
let dangXoa = false;

function hienThongBaoThanhCong(noiDung) {
  if (!statusBanner) return;
  statusBanner.textContent = noiDung;
  statusBanner.hidden = false;
}

function anCacThongBaoDauTrang() {
  if (statusBanner) {
    statusBanner.hidden = true;
    statusBanner.textContent = '';
  }
  if (errorBanner) {
    errorBanner.hidden = true;
    errorBanner.textContent = '';
  }
}

function taoMucChiTiet(nhan, noiDung) {
  const p = document.createElement('p');
  const strong = document.createElement('strong');
  strong.textContent = `${nhan}: `;
  p.append(strong, document.createTextNode(noiDung));
  return p;
}

function moTaDauVao(dauVao = {}) {
  const muc = [];
  const tenXang = dauVao.loai_xang === 'e5' ? 'E5' : dauVao.loai_xang === 'e10' ? 'E10' : 'khoáng';
  if (Number(dauVao.do_co_dinh_lit) > 0) {
    muc.push(`Diesel lò hơi/máy phát: ${dinhDangSo(dauVao.do_co_dinh_lit)} lít`);
  }
  if (Number(dauVao.do_xe_lit) > 0) {
    muc.push(`Diesel xe: ${dinhDangSo(dauVao.do_xe_lit)} lít`);
  }
  if (Number(dauVao.xang_lit) > 0) {
    muc.push(`Xăng (${tenXang}): ${dinhDangSo(dauVao.xang_lit)} lít`);
  }
  if (Number(dauVao.lpg_cn_kg) > 0) {
    muc.push(`LPG công nghiệp: ${dinhDangSo(dauVao.lpg_cn_kg)} kg`);
  }
  if (Number(dauVao.lpg_tm_kg) > 0) {
    muc.push(`LPG thương mại: ${dinhDangSo(dauVao.lpg_tm_kg)} kg`);
  }
  if (Number(dauVao.dien_kwh) > 0) {
    muc.push(`Điện lưới: ${dinhDangSo(dauVao.dien_kwh)} kWh`);
  }
  if (Number(dauVao.khoi_luong_rieng_do) > 0) {
    muc.push(`KLR diesel: ${dinhDangSo(dauVao.khoi_luong_rieng_do, 4)} kg/lít`);
  }
  if (Number(dauVao.khoi_luong_rieng_xang) > 0) {
    muc.push(`KLR xăng: ${dinhDangSo(dauVao.khoi_luong_rieng_xang, 4)} kg/lít`);
  }
  return muc.length > 0 ? muc.join('; ') : 'Không có số liệu tiêu thụ.';
}

function hienTrangThaiTrong(noiDung = 'Bạn chưa có bản ước tính nào được lưu.') {
  if (listSection) {
    listSection.replaceChildren();
    listSection.hidden = true;
  }
  if (stateSection) {
    stateSection.hidden = false;
    stateSection.replaceChildren(taoTrangThaiDangTai(noiDung));
  }
}

function taoTheBanUocTinh(banGhi) {
  const scope1 = Number(banGhi.scope1) || 0;
  const scope2 = Number(banGhi.scope2) || 0;
  const tong = scope1 + scope2;

  const card = document.createElement('article');
  card.className = 'card estimate-card';
  card.dataset.estimateId = banGhi.id;

  const header = document.createElement('div');
  header.className = 'estimate-header';

  const info = document.createElement('div');
  const title = document.createElement('h3');
  title.textContent = banGhi.ten_co_so || '';

  const yearP = document.createElement('p');
  yearP.className = 'muted';
  yearP.style.marginBottom = '0.4rem';
  yearP.textContent = `Năm ${banGhi.nam}`;

  const metricsP = document.createElement('p');
  metricsP.style.marginBottom = '0';
  const sTong = document.createElement('strong');
  sTong.textContent = 'Tổng: ';
  const s1 = document.createElement('strong');
  s1.textContent = 'Scope 1: ';
  const s2 = document.createElement('strong');
  s2.textContent = 'Scope 2: ';
  metricsP.append(
    sTong,
    document.createTextNode(`${dinhDangPhatThai(tong)} tCO₂e · `),
    s1,
    document.createTextNode(`${dinhDangPhatThai(scope1)} tCO₂e · `),
    s2,
    document.createTextNode(`${dinhDangPhatThai(scope2)} tCO₂`)
  );

  info.append(title, yearP, metricsP);

  const actions = document.createElement('div');
  actions.className = 'btn-row';

  const detailEl = document.createElement('div');
  detailEl.className = 'estimate-details';
  detailEl.hidden = true;

  const btnView = document.createElement('button');
  btnView.className = 'btn btn-ghost';
  btnView.type = 'button';
  btnView.textContent = 'Xem';
  btnView.addEventListener('click', () => {
    const dangAn = detailEl.hidden;
    detailEl.hidden = !dangAn;
    btnView.textContent = dangAn ? 'Thu gọn' : 'Xem';
  });

  const btnEdit = document.createElement('a');
  btnEdit.className = 'btn btn-secondary';
  btnEdit.href = `phat-thai.html?sua=${encodeURIComponent(banGhi.id)}`;
  btnEdit.textContent = 'Sửa';

  const btnDelete = document.createElement('button');
  btnDelete.className = 'btn btn-ghost';
  btnDelete.type = 'button';
  btnDelete.textContent = 'Xóa';
  btnDelete.addEventListener('click', () => {
    moHopThoaiXoa(banGhi, card);
  });

  actions.append(btnView, btnEdit, btnDelete);
  header.append(info, actions);

  detailEl.append(
    taoMucChiTiet('Số liệu đã nhập', moTaDauVao(banGhi.dau_vao)),
    taoMucChiTiet(
      'Kết quả',
      `Scope 1: ${dinhDangPhatThai(scope1)} tCO₂e · Scope 2: ${dinhDangPhatThai(scope2)} tCO₂ · Tổng: ${dinhDangPhatThai(tong)} tCO₂e`
    ),
    taoMucChiTiet(
      'Thời gian',
      `Ngày tạo: ${dinhDangNgay(banGhi.created_at)} · Ngày sửa: ${dinhDangNgay(banGhi.updated_at)}`
    )
  );

  if (tong >= NGUONG_NHAC_KIEM_KE) {
    const nhac = document.createElement('div');
    nhac.className = 'notice-warning';
    nhac.style.marginTop = '0.75rem';
    nhac.textContent = CAU_NHAC_KIEM_KE;
    detailEl.append(nhac);
  }

  card.append(header, detailEl);
  return card;
}

function moHopThoaiXoa(banGhi, card) {
  banGhiChoXoa = { banGhi, card };
  if (deleteDialogText) {
    deleteDialogText.textContent = `Xóa bản ước tính của ${banGhi.ten_co_so}? Không thể khôi phục.`;
  }
  if (deleteDialogError) {
    deleteDialogError.hidden = true;
    deleteDialogError.textContent = '';
  }
  if (deleteDialog) {
    deleteDialog.hidden = false;
  }
}

function dongHopThoaiXoa() {
  if (dangXoa) return;
  banGhiChoXoa = null;
  if (deleteDialog) deleteDialog.hidden = true;
  if (deleteDialogError) {
    deleteDialogError.hidden = true;
    deleteDialogError.textContent = '';
  }
}

async function xacNhanXoa() {
  if (!banGhiChoXoa || dangXoa) return;

  dangXoa = true;
  if (btnCancelDelete) btnCancelDelete.disabled = true;
  if (btnConfirmDelete) {
    btnConfirmDelete.disabled = true;
    btnConfirmDelete.classList.add('is-loading');
  }
  if (deleteDialogError) {
    deleteDialogError.hidden = true;
    deleteDialogError.textContent = '';
  }

  const { banGhi, card } = banGhiChoXoa;

  try {
    const { error } = await supabase
      .from('estimates')
      .delete()
      .eq('id', banGhi.id);

    if (error) {
      throw error;
    }

    card.remove();
    banGhiChoXoa = null;
    if (deleteDialog) deleteDialog.hidden = true;
    anCacThongBaoDauTrang();
    hienThongBaoThanhCong('Đã xóa');

    if (listSection && listSection.children.length === 0) {
      hienTrangThaiTrong('Bạn chưa có bản ước tính nào được lưu.');
    }
  } catch (err) {
    const chiTiet = err?.message ? ` (${err.message})` : '';
    if (deleteDialogError) {
      deleteDialogError.textContent = `Không xóa được bản ước tính. Vui lòng thử lại.${chiTiet}`;
      deleteDialogError.hidden = false;
    }
  } finally {
    dangXoa = false;
    if (btnCancelDelete) btnCancelDelete.disabled = false;
    if (btnConfirmDelete) {
      btnConfirmDelete.disabled = false;
      btnConfirmDelete.classList.remove('is-loading');
    }
  }
}

async function taiDanhSachBanUocTinh() {
  if (listSection) listSection.hidden = true;
  if (stateSection) {
    stateSection.hidden = false;
    stateSection.replaceChildren(taoTrangThaiDangTai('Đang tải...'));
  }

  try {
    const session = await layPhienHienTai();
    if (!session) {
      hienTrangThaiTrong('Bạn chưa có bản ước tính nào được lưu trên trình duyệt này.');
      return;
    }

    const { data, error } = await supabase
      .from('estimates')
      .select('id, ten_co_so, nam, dau_vao, scope1, scope2, created_at, updated_at')
      .order('updated_at', { ascending: false });

    if (error) {
      throw error;
    }

    if (!data || data.length === 0) {
      hienTrangThaiTrong('Bạn chưa có bản ước tính nào được lưu.');
      return;
    }

    const frag = document.createDocumentFragment();
    for (const row of data) {
      frag.append(taoTheBanUocTinh(row));
    }

    if (listSection) {
      listSection.replaceChildren(frag);
      listSection.hidden = false;
    }
    if (stateSection) {
      stateSection.replaceChildren();
      stateSection.hidden = true;
    }
  } catch {
    if (stateSection) {
      stateSection.hidden = false;
      stateSection.replaceChildren(taoThongBaoLoi(taiDanhSachBanUocTinh));
    }
  }
}

try {
  const thongBao = sessionStorage.getItem(KHOA_THONG_BAO);
  if (thongBao) {
    sessionStorage.removeItem(KHOA_THONG_BAO);
    hienThongBaoThanhCong(thongBao);
  }
} catch {
  // Bỏ qua nếu sessionStorage bị chặn
}

if (btnCancelDelete) {
  btnCancelDelete.addEventListener('click', dongHopThoaiXoa);
}

if (btnConfirmDelete) {
  btnConfirmDelete.addEventListener('click', xacNhanXoa);
}

taiDanhSachBanUocTinh();
