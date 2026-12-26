import {
  dinhDangNgay,
  ganKhungChung,
  taoLuoiTheThuTuc,
  taoThongBaoLoi,
  taoTrangThaiDangTai
} from '../chung.js';
import { supabase } from '../supabase.js';

ganKhungChung('');

const params = new URLSearchParams(window.location.search);
const rawId = params.get('id');
const id = rawId ? rawId.trim() : '';

const statusSection = document.getElementById('thu-tuc-trang-thai');
const selectorSection = document.getElementById('thu-tuc-chon');
const selectorTitle = document.getElementById('thu-tuc-chon-tieu-de');
const selectorList = document.getElementById('thu-tuc-chon-danh-sach');

const detailSection = document.getElementById('thu-tuc-chi-tiet');
const detailTitle = document.getElementById('thu-tuc-ten');
const detailSummary = document.getElementById('thu-tuc-tom-tat');
const authorityBody = document.getElementById('thu-tuc-tham-quyen-body');
const dossierList = document.getElementById('thu-tuc-ho-so');
const processList = document.getElementById('thu-tuc-quy-trinh');
const deadlineEl = document.getElementById('thu-tuc-thoi-han');
const formTemplateEl = document.getElementById('thu-tuc-mau-van-ban');
const legalBasisEl = document.getElementById('thu-tuc-can-cu');
const updatedEl = document.getElementById('thu-tuc-cap-nhat');

function hienKhoi(khoi) {
  if (statusSection) statusSection.hidden = khoi !== 'status';
  if (selectorSection) selectorSection.hidden = khoi !== 'selector';
  if (detailSection) detailSection.hidden = khoi !== 'detail';
}

function dienDanhSachChuoi(listEl, items) {
  if (!listEl) return;
  const fragment = document.createDocumentFragment();
  for (const text of Array.isArray(items) ? items : []) {
    const li = document.createElement('li');
    li.textContent = text;
    fragment.append(li);
  }
  listEl.replaceChildren(fragment);
}

function dienBangThamQuyen(tbody, items) {
  if (!tbody) return;
  const fragment = document.createDocumentFragment();
  for (const row of Array.isArray(items) ? items : []) {
    const tr = document.createElement('tr');

    const tdAgency = document.createElement('td');
    tdAgency.setAttribute('data-label', 'Cơ quan');
    tdAgency.textContent = row.co_quan || '';

    const tdCase = document.createElement('td');
    tdCase.setAttribute('data-label', 'Trường hợp');
    tdCase.textContent = row.truong_hop || '';

    tr.append(tdAgency, tdCase);
    fragment.append(tr);
  }
  tbody.replaceChildren(fragment);
}

function hienChiTietThuTuc(item) {
  document.title = `${item.ten} – Pow`;
  if (detailTitle) detailTitle.textContent = item.ten || '';
  if (detailSummary) detailSummary.textContent = item.tom_tat || '';

  dienBangThamQuyen(authorityBody, item.tham_quyen);
  dienDanhSachChuoi(dossierList, item.ho_so);
  dienDanhSachChuoi(processList, item.quy_trinh);

  if (deadlineEl) deadlineEl.textContent = item.thoi_han || '';
  if (formTemplateEl) formTemplateEl.textContent = item.mau_van_ban || '';
  if (legalBasisEl) legalBasisEl.textContent = item.can_cu || '';

  if (updatedEl) {
    const ngayHienThi = dinhDangNgay(item.cap_nhat);
    updatedEl.textContent = ngayHienThi ? `Cập nhật lần cuối: ${ngayHienThi}` : '';
  }

  hienKhoi('detail');
}

async function taiManChonThuTuc(tieuDe) {
  document.title = `${tieuDe} – Pow`;
  if (selectorTitle) selectorTitle.textContent = tieuDe;
  hienKhoi('selector');

  if (!selectorList) return;
  selectorList.replaceChildren(taoTrangThaiDangTai('Đang tải...'));

  try {
    const { data, error } = await supabase
      .from('procedures')
      .select('id, ten, tom_tat');

    if (error) {
      throw error;
    }

    if (!data || data.length === 0) {
      selectorList.replaceChildren(taoTrangThaiDangTai('Chưa có dữ liệu thủ tục.'));
      return;
    }

    selectorList.replaceChildren(taoLuoiTheThuTuc(data, 'Mở chi tiết →'));
  } catch {
    selectorList.replaceChildren(taoThongBaoLoi(() => taiManChonThuTuc(tieuDe)));
  }
}

async function taiChiTietThuTuc() {
  if (!id) {
    await taiManChonThuTuc('Chọn thủ tục');
    return;
  }

  if (statusSection) {
    statusSection.replaceChildren(taoTrangThaiDangTai('Đang tải...'));
  }
  hienKhoi('status');

  try {
    const { data, error } = await supabase
      .from('procedures')
      .select('id, ten, tom_tat, can_cu, tham_quyen, ho_so, quy_trinh, thoi_han, mau_van_ban, cap_nhat')
      .eq('id', id)
      .maybeSingle();

    if (error) {
      throw error;
    }

    if (!data) {
      await taiManChonThuTuc('Không tìm thấy thủ tục này');
      return;
    }

    hienChiTietThuTuc(data);
  } catch {
    if (statusSection) {
      statusSection.replaceChildren(taoThongBaoLoi(taiChiTietThuTuc));
    }
    hienKhoi('status');
  }
}

taiChiTietThuTuc();
