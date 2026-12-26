import {
  dinhDangNgay,
  ganKhungChung,
  taoThongBaoLoi,
  taoTrangThaiDangTai
} from '../chung.js';
import { phanLoai } from '../logic-phan-loai.js';
import { supabase } from '../supabase.js';

ganKhungChung('phan-loai.html');

const KHOA_NHAP = 'pow_nhap_phan_loai';
const CAU_THAM_KHAO = 'Công cụ tham khảo, không thay thế người có chuyên môn hoặc cơ quan nhà nước.';

const statusSection = document.getElementById('phan-loai-trang-thai');
const formCard = document.getElementById('phan-loai-form-card');
const form = document.getElementById('form-phan-loai');
const stepLabel = document.getElementById('step-label');
const stepFill = document.getElementById('step-progress-fill');
const stepPanels = document.querySelectorAll('[data-step]');
const btnBack = document.getElementById('btn-back');
const btnNext = document.getElementById('btn-next');
const btnReset = document.getElementById('btn-reset');
const resultSection = document.getElementById('phan-loai-ket-qua');

const el = {
  ngay: document.getElementById('pl-ngay'),
  dauTuCongKhanCap: document.getElementById('pl-dau-tu-cong-khan-cap'),
  coMienQuocHoi: document.getElementById('pl-co-mien-quoc-hoi'),
  nhomMien: document.getElementById('pl-nhom-mien'),
  mienDtm: document.getElementById('pl-mien-dtm'),
  mienGpmt: document.getElementById('pl-mien-gpmt'),
  mienDkmt: document.getElementById('pl-mien-dkmt'),
  loaiHinh: document.getElementById('pl-loai-hinh'),
  loaiHinhGhiChu: document.getElementById('pl-loai-hinh-ghi-chu'),
  nhomCongSuat: document.getElementById('pl-nhom-cong-suat'),
  congSuatGiaTri: document.getElementById('pl-cong-suat-gia-tri'),
  congSuatDonVi: document.getElementById('pl-cong-suat-don-vi'),
  xuLyCtnh: document.getElementById('pl-xu-ly-ctnh'),
  nhapPheLieu: document.getElementById('pl-nhap-phe-lieu'),
  trongKhuDaDuyet: document.getElementById('pl-trong-khu-da-duyet'),
  coXayDung: document.getElementById('pl-co-xay-dung'),
  chuyenMucDich: document.getElementById('pl-chuyen-muc-dich'),
  haDat: document.getElementById('pl-ha-dat'),
  haBien: document.getElementById('pl-ha-bien'),
  nhomNgoaiLeB: document.getElementById('pl-nhom-ngoai-le-b'),
  ngoaiLeDiemB: document.getElementById('pl-ngoai-le-diem-b'),
  laNuoiTrong: document.getElementById('pl-la-nuoi-trong'),
  nhomNuoiTrong: document.getElementById('pl-nhom-nuoi-trong'),
  nuoiTrong: document.getElementById('pl-nuoi-trong'),
  phatTrienRung: document.getElementById('pl-phat-trien-rung'),
  hatNhan: document.getElementById('pl-hat-nhan'),
  lanBien: document.getElementById('pl-lan-bien'),
  khaiThacKhoangSan: document.getElementById('pl-khai-thac-khoang-san'),
  nhomChungXuLy: document.getElementById('pl-nhom-chung-xu-ly'),
  chungXuLyNuoc: document.getElementById('pl-chung-xu-ly-nuoc'),
  nuocCn: document.getElementById('pl-nuoc-cn'),
  nuocSh: document.getElementById('pl-nuoc-sh'),
  khiThai: document.getElementById('pl-khi-thai'),
  ctnhGiaTri: document.getElementById('pl-ctnh-gia-tri'),
  ctnhDonVi: document.getElementById('pl-ctnh-don-vi'),
  ctrCnGiaTri: document.getElementById('pl-ctr-cn-gia-tri'),
  ctrCnDonVi: document.getElementById('pl-ctr-cn-don-vi'),
  racSinhHoat: document.getElementById('pl-rac-sinh-hoat'),
  quanLyDung: document.getElementById('pl-quan-ly-dung'),
  phuLucXvi: document.getElementById('pl-phu-luc-xvi')
};

const kncToggles = [...document.querySelectorAll('[data-knc-toggle]')];
const kncWraps = [...document.querySelectorAll('[data-knc-wrap]')];
const kncInputs = [...document.querySelectorAll('[data-knc-input]')];

let duLieuNganh = null;
let thamQuyenBang = {};
let thamQuyenLoi = false;
let buocHienTai = 1;
let ketQuaGanNhat = null;

function ngayHomNayIso() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function timLoaiHinhHienTai() {
  if (!duLieuNganh || !el.loaiHinh) return null;
  return duLieuNganh.loai_hinh.find((item) => item.id === el.loaiHinh.value) || null;
}

function capNhatOThuocLoaiHinh() {
  const lh = timLoaiHinhHienTai();
  if (el.loaiHinhGhiChu) {
    if (lh && lh.ghi_chu) {
      el.loaiHinhGhiChu.textContent = lh.ghi_chu;
      el.loaiHinhGhiChu.hidden = false;
    } else {
      el.loaiHinhGhiChu.textContent = '';
      el.loaiHinhGhiChu.hidden = true;
    }
  }

  const coNguong = Boolean(lh && Array.isArray(lh.nguong_lon) && lh.nguong_lon.length > 0);
  if (el.nhomCongSuat) {
    el.nhomCongSuat.hidden = !coNguong;
  }

  if (coNguong && el.congSuatDonVi) {
    const giaTriCu = el.congSuatDonVi.value;
    const frag = document.createDocumentFragment();
    for (const n of lh.nguong_lon) {
      const opt = document.createElement('option');
      opt.value = n.don_vi;
      opt.textContent = n.don_vi;
      frag.append(opt);
    }
    el.congSuatDonVi.replaceChildren(frag);
    if (lh.nguong_lon.some((n) => n.don_vi === giaTriCu)) {
      el.congSuatDonVi.value = giaTriCu;
    }
  }

  if (el.nhomChungXuLy) {
    const laHaTang = lh?.id === 'ha_tang_khu_cum';
    el.nhomChungXuLy.hidden = !laHaTang;
    if (!laHaTang && el.chungXuLyNuoc) {
      el.chungXuLyNuoc.checked = false;
    }
  }
}

function capNhatOCoDieuKien() {
  if (el.nhomMien && el.coMienQuocHoi) {
    const hien = el.coMienQuocHoi.checked;
    el.nhomMien.hidden = !hien;
    if (!hien) {
      if (el.mienDtm) el.mienDtm.checked = false;
      if (el.mienGpmt) el.mienGpmt.checked = false;
      if (el.mienDkmt) el.mienDkmt.checked = false;
    }
  }

  let coTickKnc = false;
  for (const toggle of kncToggles) {
    const key = toggle.getAttribute('data-knc-toggle');
    const wrap = kncWraps.find((w) => w.getAttribute('data-knc-wrap') === key);
    const input = kncInputs.find((i) => i.getAttribute('data-knc-input') === key);
    if (wrap) {
      wrap.hidden = !toggle.checked;
    }
    if (!toggle.checked && input) {
      input.value = '';
    }
    if (toggle.checked) {
      coTickKnc = true;
    }
  }

  if (el.nhomNgoaiLeB) {
    const hienNgoaiLe = Boolean(coTickKnc && (el.coXayDung?.checked || el.chuyenMucDich?.checked));
    el.nhomNgoaiLeB.hidden = !hienNgoaiLe;
    if (!hienNgoaiLe && el.ngoaiLeDiemB) {
      el.ngoaiLeDiemB.checked = false;
    }
  }

  if (el.nhomNuoiTrong && el.laNuoiTrong) {
    el.nhomNuoiTrong.hidden = !el.laNuoiTrong.checked;
  }
}

function docSoHoacKhong(inputEl) {
  if (!inputEl) return 0;
  const raw = inputEl.value.trim();
  return raw === '' ? 0 : Number(raw);
}

function docDauVaoTuForm() {
  const lh = timLoaiHinhHienTai();
  const coNguong = Boolean(lh && Array.isArray(lh.nguong_lon) && lh.nguong_lon.length > 0);
  const knc = {};
  for (const toggle of kncToggles) {
    if (!toggle.checked) continue;
    const key = toggle.getAttribute('data-knc-toggle');
    const input = kncInputs.find((i) => i.getAttribute('data-knc-input') === key);
    knc[key] = docSoHoacKhong(input);
  }

  const ctnhVal = docSoHoacKhong(el.ctnhGiaTri);
  const ctrCnVal = docSoHoacKhong(el.ctrCnGiaTri);

  return {
    ngay: el.ngay?.value || ngayHomNayIso(),
    loai_hinh: el.loaiHinh?.value || 'khac',
    cong_suat: coNguong
      ? {
          gia_tri: docSoHoacKhong(el.congSuatGiaTri),
          don_vi: el.congSuatDonVi?.value || lh.nguong_lon[0].don_vi
        }
      : null,
    xu_ly_ctnh: Boolean(el.xuLyCtnh?.checked),
    nhap_phe_lieu: Boolean(el.nhapPheLieu?.checked),
    dau_tu_cong_khan_cap: Boolean(el.dauTuCongKhanCap?.checked),
    mien_dtm: Boolean(el.coMienQuocHoi?.checked && el.mienDtm?.checked),
    mien_gpmt: Boolean(el.coMienQuocHoi?.checked && el.mienGpmt?.checked),
    mien_dkmt: Boolean(el.coMienQuocHoi?.checked && el.mienDkmt?.checked),
    trong_khu_da_duyet: Boolean(el.trongKhuDaDuyet?.checked),
    co_xay_dung: Boolean(el.coXayDung?.checked),
    chuyen_muc_dich: Boolean(el.chuyenMucDich?.checked),
    ha_dat: docSoHoacKhong(el.haDat),
    ha_bien: docSoHoacKhong(el.haBien),
    khu_nhay_cam: knc,
    ngoai_le_diem_b: Boolean(el.ngoaiLeDiemB?.checked),
    phat_trien_rung: Boolean(el.phatTrienRung?.checked),
    nuoi_trong: el.laNuoiTrong?.checked ? (el.nuoiTrong?.value || 'tham_canh') : null,
    hat_nhan: Boolean(el.hatNhan?.checked),
    lan_bien: Boolean(el.lanBien?.checked),
    khai_thac_khoang_san: Boolean(el.khaiThacKhoangSan?.checked),
    chung_xu_ly_nuoc: Boolean(el.chungXuLyNuoc?.checked),
    nuoc_cn: docSoHoacKhong(el.nuocCn),
    nuoc_sh: docSoHoacKhong(el.nuocSh),
    khi_thai: docSoHoacKhong(el.khiThai),
    ctnh: ctnhVal > 0 ? { gia_tri: ctnhVal, don_vi: el.ctnhDonVi?.value || 'kg/thang' } : null,
    ctr_cn: ctrCnVal > 0 ? { gia_tri: ctrCnVal, don_vi: el.ctrCnDonVi?.value || 'kg/thang' } : null,
    rac_sinh_hoat: docSoHoacKhong(el.racSinhHoat),
    quan_ly_dung: Boolean(el.quanLyDung?.checked),
    thuoc_phu_luc_xvi: Boolean(el.phuLucXvi?.value)
  };
}

function kiemTraGpmtHienTai() {
  if (!duLieuNganh) return false;
  const kq = phanLoai(docDauVaoTuForm(), duLieuNganh);
  return Boolean(kq.trong_pham_vi && kq.gpmt);
}

function capNhatBuoc() {
  const boQuaBuoc6 = buocHienTai === 5 && kiemTraGpmtHienTai();
  const tongBuocHienThi = boQuaBuoc6 ? 5 : 6;

  if (stepLabel) {
    stepLabel.textContent = `Bước ${buocHienTai}/${tongBuocHienThi}`;
  }
  if (stepFill) {
    stepFill.style.width = `${Math.round((buocHienTai / tongBuocHienThi) * 100)}%`;
  }
  stepPanels.forEach((panel) => {
    const soBuoc = Number(panel.getAttribute('data-step'));
    panel.hidden = soBuoc !== buocHienTai;
  });
  if (btnBack) {
    btnBack.disabled = buocHienTai <= 1;
  }
  if (btnNext) {
    btnNext.textContent = buocHienTai === tongBuocHienThi ? 'Xem kết quả' : 'Tiếp tục';
  }
}

function xoaLoiBuoc(buoc) {
  const panel = document.querySelector(`[data-step="${buoc}"]`);
  if (!panel) return;
  panel.querySelectorAll('.field-error').forEach((err) => {
    err.hidden = true;
    err.textContent = '';
  });
  panel.querySelectorAll('.is-invalid').forEach((inp) => {
    inp.classList.remove('is-invalid');
    inp.removeAttribute('aria-invalid');
  });
}

function datLoi(inputEl, errEl, message) {
  if (errEl) {
    errEl.textContent = message;
    errEl.hidden = false;
  }
  if (inputEl) {
    inputEl.classList.add('is-invalid');
    inputEl.setAttribute('aria-invalid', 'true');
  }
}

function kiemTraSoKhongAm(inputEl, errEl, batBuoc = false) {
  if (!inputEl || inputEl.closest('[hidden]')) return true;
  if (inputEl.validity?.badInput) {
    datLoi(inputEl, errEl, 'Giá trị phải là số hợp lệ.');
    return false;
  }
  const raw = inputEl.value.trim();
  if (raw === '') {
    if (batBuoc) {
      datLoi(inputEl, errEl, 'Vui lòng nhập công suất cho loại hình này.');
      return false;
    }
    return true;
  }
  const val = Number(raw);
  if (!Number.isFinite(val)) {
    datLoi(inputEl, errEl, 'Giá trị phải là số hợp lệ.');
    return false;
  }
  if (val < 0) {
    datLoi(inputEl, errEl, 'Giá trị không được âm.');
    return false;
  }
  return true;
}

function kiemTraBuocHienTai() {
  xoaLoiBuoc(buocHienTai);
  let hopLe = true;

  if (buocHienTai === 1) {
    const errNgay = document.getElementById('loi-pl-ngay');
    const rawNgay = el.ngay?.value?.trim() || '';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(rawNgay)) {
      datLoi(el.ngay, errNgay, 'Vui lòng chọn ngày lập hồ sơ hợp lệ.');
      hopLe = false;
    }
  }

  if (buocHienTai === 2) {
    const lh = timLoaiHinhHienTai();
    const coNguong = Boolean(lh && Array.isArray(lh.nguong_lon) && lh.nguong_lon.length > 0);
    if (coNguong) {
      const errCs = document.getElementById('loi-pl-cong-suat');
      if (!kiemTraSoKhongAm(el.congSuatGiaTri, errCs, true)) {
        hopLe = false;
      }
    }
  }

  if (buocHienTai === 3) {
    if (!kiemTraSoKhongAm(el.haDat, document.getElementById('loi-pl-ha-dat'), false)) hopLe = false;
    if (!kiemTraSoKhongAm(el.haBien, document.getElementById('loi-pl-ha-bien'), false)) hopLe = false;
    for (const toggle of kncToggles) {
      if (!toggle.checked) continue;
      const key = toggle.getAttribute('data-knc-toggle');
      const input = kncInputs.find((i) => i.getAttribute('data-knc-input') === key);
      const err = document.getElementById(`loi-pl-knc-${key}`);
      if (!kiemTraSoKhongAm(input, err, false)) hopLe = false;
    }
  }

  if (buocHienTai === 5) {
    if (!kiemTraSoKhongAm(el.nuocCn, document.getElementById('loi-pl-nuoc-cn'), false)) hopLe = false;
    if (!kiemTraSoKhongAm(el.nuocSh, document.getElementById('loi-pl-nuoc-sh'), false)) hopLe = false;
    if (!kiemTraSoKhongAm(el.khiThai, document.getElementById('loi-pl-khi-thai'), false)) hopLe = false;
  }

  if (buocHienTai === 6) {
    if (!kiemTraSoKhongAm(el.ctnhGiaTri, document.getElementById('loi-pl-ctnh'), false)) hopLe = false;
    if (!kiemTraSoKhongAm(el.ctrCnGiaTri, document.getElementById('loi-pl-ctr-cn'), false)) hopLe = false;
    if (!kiemTraSoKhongAm(el.racSinhHoat, document.getElementById('loi-pl-rac-sinh-hoat'), false)) hopLe = false;
  }

  return hopLe;
}

function taoMucVanBan(nhan, noiDung) {
  const p = document.createElement('p');
  const strong = document.createElement('strong');
  strong.textContent = `${nhan}: `;
  p.append(strong, document.createTextNode(noiDung));
  return p;
}

function taoDanhSachMuc(nhan, items) {
  const wrap = document.createElement('div');
  wrap.style.marginBottom = '1rem';
  const p = document.createElement('p');
  p.style.marginBottom = '0.35rem';
  const strong = document.createElement('strong');
  strong.textContent = `${nhan}:`;
  p.append(strong);
  const ul = document.createElement('ul');
  ul.style.marginTop = '0';
  for (const text of items) {
    const li = document.createElement('li');
    li.textContent = text;
    ul.append(li);
  }
  wrap.append(p, ul);
  return wrap;
}

function taoKhoiBangThamQuyen(idThuTuc) {
  const wrap = document.createElement('div');
  wrap.className = 'section';
  wrap.style.marginBottom = '1rem';

  const heading = document.createElement('h3');
  heading.textContent = `Bảng thẩm quyền ${idThuTuc === 'dtm' ? 'ĐTM' : 'GPMT'}`;
  wrap.append(heading);

  const rows = thamQuyenBang[idThuTuc];
  if (Array.isArray(rows) && rows.length > 0) {
    const table = document.createElement('table');
    table.className = 'data-table';
    const thead = document.createElement('thead');
    const headTr = document.createElement('tr');
    const th1 = document.createElement('th');
    th1.textContent = 'Cơ quan';
    const th2 = document.createElement('th');
    th2.textContent = 'Trường hợp';
    headTr.append(th1, th2);
    thead.append(headTr);

    const tbody = document.createElement('tbody');
    for (const item of rows) {
      const tr = document.createElement('tr');
      const td1 = document.createElement('td');
      td1.setAttribute('data-label', 'Cơ quan');
      td1.textContent = item.co_quan || '';
      const td2 = document.createElement('td');
      td2.setAttribute('data-label', 'Trường hợp');
      td2.textContent = item.truong_hop || '';
      tr.append(td1, td2);
      tbody.append(tr);
    }

    table.append(thead, tbody);
    wrap.append(table);
    return wrap;
  }

  if (thamQuyenLoi) {
    wrap.append(taoThongBaoLoi(async () => {
      await taiBangThamQuyen();
      if (ketQuaGanNhat) hienKetQua(ketQuaGanNhat);
    }, 'Không tải được dữ liệu bảng thẩm quyền.'));
    return wrap;
  }

  wrap.append(taoTrangThaiDangTai('Đang tải bảng thẩm quyền...'));
  return wrap;
}

function taoKhoiThuTuc(cauHinh) {
  const card = document.createElement('article');
  card.className = 'card section result-block';

  const h2 = document.createElement('h2');
  h2.textContent = cauHinh.tenThuTuc;
  card.append(h2);

  card.append(taoMucVanBan('Thời điểm và nơi nộp', cauHinh.thoiDiemVaNoiNop));

  if (cauHinh.bangThamQuyenId) {
    card.append(taoKhoiBangThamQuyen(cauHinh.bangThamQuyenId));
  }

  card.append(taoDanhSachMuc('Lý do', cauHinh.lyDo));
  card.append(taoDanhSachMuc('Căn cứ', cauHinh.canCu));
  card.append(taoMucVanBan('Ngày lập hồ sơ', dinhDangNgay(cauHinh.ngay)));

  if (cauHinh.ghiChu.length > 0) {
    card.append(taoDanhSachMuc('Ghi chú', cauHinh.ghiChu));
  } else {
    card.append(taoMucVanBan('Ghi chú', 'Không có ghi chú bổ sung.'));
  }

  if (cauHinh.linkHref) {
    const pLink = document.createElement('p');
    pLink.style.marginBottom = '0';
    const a = document.createElement('a');
    a.className = 'btn btn-secondary';
    a.href = cauHinh.linkHref;
    a.textContent = cauHinh.linkText;
    pLink.append(a);
    card.append(pLink);
  }

  return card;
}

function hienKetQua(kq) {
  if (!resultSection) return;
  ketQuaGanNhat = kq;

  const frag = document.createDocumentFragment();
  const tieuDe = document.createElement('h2');
  tieuDe.textContent = 'Kết quả phân loại thủ tục';
  frag.append(tieuDe);

  if (!kq.trong_pham_vi) {
    frag.append(taoKhoiThuTuc({
      tenThuTuc: 'Ngoài phạm vi công cụ',
      thoiDiemVaNoiNop: 'Không xác định trong phạm vi thời gian 18/05/2026 – 28/02/2027.',
      bangThamQuyenId: null,
      lyDo: kq.ly_do,
      canCu: kq.can_cu,
      ngay: kq.ngay,
      ghiChu: kq.ghi_chu,
      linkHref: null,
      linkText: null
    }));
  } else {
    const cacKhoi = [];

    if (kq.dtm.length > 0) {
      cacKhoi.push({
        tenThuTuc: `Đánh giá tác động môi trường (ĐTM) – điểm ${kq.dtm.join(', ')}`,
        thoiDiemVaNoiNop: 'Thẩm định trước khi phê duyệt dự án. Cơ quan giải quyết tra theo bảng thẩm quyền dưới đây.',
        bangThamQuyenId: 'dtm',
        lyDo: kq.ly_do,
        canCu: kq.can_cu,
        ngay: kq.ngay,
        ghiChu: kq.ghi_chu,
        linkHref: 'thu-tuc.html?id=dtm',
        linkText: 'Xem chi tiết thủ tục ĐTM →'
      });
    }

    if (kq.gpmt) {
      cacKhoi.push({
        tenThuTuc: 'Giấy phép môi trường (GPMT)',
        thoiDiemVaNoiNop: kq.dtm.length > 0
          ? 'Sau khi hoàn thành công trình xử lý chất thải (trước khi vận hành chính thức). Cơ quan giải quyết tra theo bảng thẩm quyền dưới đây.'
          : 'Khi đủ hồ sơ theo quy định (trước khi vận hành nếu đang xây dựng). Cơ quan giải quyết tra theo bảng thẩm quyền dưới đây.',
        bangThamQuyenId: 'gpmt',
        lyDo: kq.ly_do,
        canCu: kq.can_cu,
        ngay: kq.ngay,
        ghiChu: kq.ghi_chu,
        linkHref: 'thu-tuc.html?id=gpmt',
        linkText: 'Xem chi tiết thủ tục GPMT →'
      });
    }

    if (kq.dkmt === true) {
      const noiNopText = kq.noi_nop === 'tinh' ? 'UBND cấp tỉnh' : 'UBND cấp xã';
      const thoiDiemText = kq.thoi_diem === 'truoc_van_hanh'
        ? 'Trước khi vận hành chính thức'
        : 'Trước khi triển khai thi công xây dựng';
      cacKhoi.push({
        tenThuTuc: 'Đăng ký môi trường (ĐKMT)',
        thoiDiemVaNoiNop: `${thoiDiemText}, nộp tại ${noiNopText}.`,
        bangThamQuyenId: null,
        lyDo: kq.ly_do,
        canCu: kq.can_cu,
        ngay: kq.ngay,
        ghiChu: kq.ghi_chu,
        linkHref: 'thu-tuc.html?id=dkmt',
        linkText: 'Xem chi tiết thủ tục ĐKMT →'
      });
    }

    if (cacKhoi.length === 0) {
      cacKhoi.push({
        tenThuTuc: 'Không phải làm ĐTM, GPMT hoặc ĐKMT',
        thoiDiemVaNoiNop: 'Không phát sinh nghĩa vụ nộp hồ sơ thủ tục môi trường.',
        bangThamQuyenId: null,
        lyDo: kq.ly_do,
        canCu: kq.can_cu,
        ngay: kq.ngay,
        ghiChu: kq.ghi_chu,
        linkHref: null,
        linkText: null
      });
    }

    for (const khoi of cacKhoi) {
      frag.append(taoKhoiThuTuc(khoi));
    }
  }

  const disclaimer = document.createElement('div');
  disclaimer.className = 'notice-warning';
  disclaimer.textContent = CAU_THAM_KHAO;
  frag.append(disclaimer);

  resultSection.replaceChildren(frag);
  resultSection.hidden = false;
  resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function anKetQuaCu() {
  ketQuaGanNhat = null;
  if (resultSection) {
    resultSection.hidden = true;
    resultSection.replaceChildren();
  }
}

function luuNhapTam() {
  if (!form) return;
  try {
    const kncMap = {};
    for (const toggle of kncToggles) {
      const key = toggle.getAttribute('data-knc-toggle');
      const input = kncInputs.find((i) => i.getAttribute('data-knc-input') === key);
      kncMap[key] = { checked: toggle.checked, value: input?.value || '' };
    }
    const nhap = {
      buocHienTai,
      ngay: el.ngay?.value || '',
      dauTuCongKhanCap: Boolean(el.dauTuCongKhanCap?.checked),
      coMienQuocHoi: Boolean(el.coMienQuocHoi?.checked),
      mienDtm: Boolean(el.mienDtm?.checked),
      mienGpmt: Boolean(el.mienGpmt?.checked),
      mienDkmt: Boolean(el.mienDkmt?.checked),
      loaiHinh: el.loaiHinh?.value || 'khac',
      congSuatGiaTri: el.congSuatGiaTri?.value || '',
      congSuatDonVi: el.congSuatDonVi?.value || '',
      xuLyCtnh: Boolean(el.xuLyCtnh?.checked),
      nhapPheLieu: Boolean(el.nhapPheLieu?.checked),
      trongKhuDaDuyet: Boolean(el.trongKhuDaDuyet?.checked),
      coXayDung: Boolean(el.coXayDung?.checked),
      chuyenMucDich: Boolean(el.chuyenMucDich?.checked),
      haDat: el.haDat?.value || '',
      haBien: el.haBien?.value || '',
      kncMap,
      ngoaiLeDiemB: Boolean(el.ngoaiLeDiemB?.checked),
      laNuoiTrong: Boolean(el.laNuoiTrong?.checked),
      nuoiTrong: el.nuoiTrong?.value || 'tham_canh',
      phatTrienRung: Boolean(el.phatTrienRung?.checked),
      hatNhan: Boolean(el.hatNhan?.checked),
      lanBien: Boolean(el.lanBien?.checked),
      khaiThacKhoangSan: Boolean(el.khaiThacKhoangSan?.checked),
      chungXuLyNuoc: Boolean(el.chungXuLyNuoc?.checked),
      nuocCn: el.nuocCn?.value || '',
      nuocSh: el.nuocSh?.value || '',
      khiThai: el.khiThai?.value || '',
      ctnhGiaTri: el.ctnhGiaTri?.value || '',
      ctnhDonVi: el.ctnhDonVi?.value || 'kg/thang',
      ctrCnGiaTri: el.ctrCnGiaTri?.value || '',
      ctrCnDonVi: el.ctrCnDonVi?.value || 'kg/thang',
      racSinhHoat: el.racSinhHoat?.value || '',
      quanLyDung: Boolean(el.quanLyDung?.checked),
      phuLucXvi: el.phuLucXvi?.value || ''
    };
    sessionStorage.setItem(KHOA_NHAP, JSON.stringify(nhap));
  } catch {
    // Bỏ qua nếu trình duyệt chặn sessionStorage
  }
}

function napNhapTam() {
  try {
    const raw = sessionStorage.getItem(KHOA_NHAP);
    if (!raw) return;
    const nhap = JSON.parse(raw);
    if (!nhap || typeof nhap !== 'object') return;

    if (el.ngay && typeof nhap.ngay === 'string' && nhap.ngay) el.ngay.value = nhap.ngay;
    if (el.dauTuCongKhanCap) el.dauTuCongKhanCap.checked = Boolean(nhap.dauTuCongKhanCap);
    if (el.coMienQuocHoi) el.coMienQuocHoi.checked = Boolean(nhap.coMienQuocHoi);
    if (el.mienDtm) el.mienDtm.checked = Boolean(nhap.mienDtm);
    if (el.mienGpmt) el.mienGpmt.checked = Boolean(nhap.mienGpmt);
    if (el.mienDkmt) el.mienDkmt.checked = Boolean(nhap.mienDkmt);
    if (el.loaiHinh && typeof nhap.loaiHinh === 'string') el.loaiHinh.value = nhap.loaiHinh;
    capNhatOThuocLoaiHinh();
    if (el.congSuatGiaTri && typeof nhap.congSuatGiaTri === 'string') el.congSuatGiaTri.value = nhap.congSuatGiaTri;
    if (el.congSuatDonVi && typeof nhap.congSuatDonVi === 'string' && nhap.congSuatDonVi) el.congSuatDonVi.value = nhap.congSuatDonVi;
    if (el.xuLyCtnh) el.xuLyCtnh.checked = Boolean(nhap.xuLyCtnh);
    if (el.nhapPheLieu) el.nhapPheLieu.checked = Boolean(nhap.nhapPheLieu);
    if (el.trongKhuDaDuyet) el.trongKhuDaDuyet.checked = Boolean(nhap.trongKhuDaDuyet);
    if (el.coXayDung) el.coXayDung.checked = Boolean(nhap.coXayDung);
    if (el.chuyenMucDich) el.chuyenMucDich.checked = Boolean(nhap.chuyenMucDich);
    if (el.haDat && typeof nhap.haDat === 'string') el.haDat.value = nhap.haDat;
    if (el.haBien && typeof nhap.haBien === 'string') el.haBien.value = nhap.haBien;
    if (nhap.kncMap && typeof nhap.kncMap === 'object') {
      for (const toggle of kncToggles) {
        const key = toggle.getAttribute('data-knc-toggle');
        const state = nhap.kncMap[key];
        const input = kncInputs.find((i) => i.getAttribute('data-knc-input') === key);
        if (state) {
          toggle.checked = Boolean(state.checked);
          if (input && typeof state.value === 'string') input.value = state.value;
        }
      }
    }
    if (el.ngoaiLeDiemB) el.ngoaiLeDiemB.checked = Boolean(nhap.ngoaiLeDiemB);
    if (el.laNuoiTrong) el.laNuoiTrong.checked = Boolean(nhap.laNuoiTrong);
    if (el.nuoiTrong && typeof nhap.nuoiTrong === 'string') el.nuoiTrong.value = nhap.nuoiTrong;
    if (el.phatTrienRung) el.phatTrienRung.checked = Boolean(nhap.phatTrienRung);
    if (el.hatNhan) el.hatNhan.checked = Boolean(nhap.hatNhan);
    if (el.lanBien) el.lanBien.checked = Boolean(nhap.lanBien);
    if (el.khaiThacKhoangSan) el.khaiThacKhoangSan.checked = Boolean(nhap.khaiThacKhoangSan);
    if (el.chungXuLyNuoc) el.chungXuLyNuoc.checked = Boolean(nhap.chungXuLyNuoc);
    if (el.nuocCn && typeof nhap.nuocCn === 'string') el.nuocCn.value = nhap.nuocCn;
    if (el.nuocSh && typeof nhap.nuocSh === 'string') el.nuocSh.value = nhap.nuocSh;
    if (el.khiThai && typeof nhap.khiThai === 'string') el.khiThai.value = nhap.khiThai;
    if (el.ctnhGiaTri && typeof nhap.ctnhGiaTri === 'string') el.ctnhGiaTri.value = nhap.ctnhGiaTri;
    if (el.ctnhDonVi && typeof nhap.ctnhDonVi === 'string') el.ctnhDonVi.value = nhap.ctnhDonVi;
    if (el.ctrCnGiaTri && typeof nhap.ctrCnGiaTri === 'string') el.ctrCnGiaTri.value = nhap.ctrCnGiaTri;
    if (el.ctrCnDonVi && typeof nhap.ctrCnDonVi === 'string') el.ctrCnDonVi.value = nhap.ctrCnDonVi;
    if (el.racSinhHoat && typeof nhap.racSinhHoat === 'string') el.racSinhHoat.value = nhap.racSinhHoat;
    if (el.quanLyDung) el.quanLyDung.checked = Boolean(nhap.quanLyDung);
    if (el.phuLucXvi && typeof nhap.phuLucXvi === 'string') el.phuLucXvi.value = nhap.phuLucXvi;

    if (Number.isInteger(nhap.buocHienTai) && nhap.buocHienTai >= 1 && nhap.buocHienTai <= 6) {
      buocHienTai = nhap.buocHienTai;
    }
  } catch {
    // Bỏ qua dữ liệu nháp hỏng
  }
}

function napDanhMucTuDuLieuNganh(data) {
  if (el.loaiHinh) {
    const frag = document.createDocumentFragment();
    for (const item of data.loai_hinh) {
      const opt = document.createElement('option');
      opt.value = item.id;
      opt.textContent = item.ten;
      frag.append(opt);
    }
    el.loaiHinh.replaceChildren(frag);
    el.loaiHinh.value = 'khac';
  }

  if (el.phuLucXvi) {
    const frag = document.createDocumentFragment();
    const defaultOpt = document.createElement('option');
    defaultOpt.value = '';
    defaultOpt.textContent = 'Không thuộc nhóm nào';
    frag.append(defaultOpt);

    for (const nhom of data.phu_luc_xvi || []) {
      const opt = document.createElement('option');
      opt.value = nhom;
      opt.textContent = nhom;
      frag.append(opt);
    }
    el.phuLucXvi.replaceChildren(frag);
  }
}

async function taiBangThamQuyen() {
  thamQuyenLoi = false;
  try {
    const { data, error } = await supabase
      .from('procedures')
      .select('id, tham_quyen')
      .in('id', ['dtm', 'gpmt']);

    if (error) throw error;

    const map = {};
    for (const row of data || []) {
      map[row.id] = row.tham_quyen;
    }
    thamQuyenBang = map;
  } catch {
    thamQuyenLoi = true;
  }
}

async function khoiTaoDuLieuNganh() {
  if (formCard) formCard.hidden = true;
  if (statusSection) {
    statusSection.hidden = false;
    statusSection.replaceChildren(taoTrangThaiDangTai('Đang tải...'));
  }

  try {
    const res = await fetch('du-lieu-nganh.json');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    if (!data || !Array.isArray(data.loai_hinh)) {
      throw new Error('Dữ liệu ngành không hợp lệ');
    }

    duLieuNganh = data;
    napDanhMucTuDuLieuNganh(data);
    if (el.ngay) el.ngay.value = ngayHomNayIso();

    napNhapTam();
    capNhatOThuocLoaiHinh();
    capNhatOCoDieuKien();
    capNhatBuoc();

    if (statusSection) {
      statusSection.replaceChildren();
      statusSection.hidden = true;
    }
    if (formCard) formCard.hidden = false;

    taiBangThamQuyen().then(() => {
      if (ketQuaGanNhat) hienKetQua(ketQuaGanNhat);
    });
  } catch {
    if (statusSection) {
      statusSection.hidden = false;
      statusSection.replaceChildren(taoThongBaoLoi(khoiTaoDuLieuNganh));
    }
  }
}

if (form) {
  form.addEventListener('input', (event) => {
    if (event.target === el.loaiHinh) {
      if (el.congSuatGiaTri) el.congSuatGiaTri.value = '';
      capNhatOThuocLoaiHinh();
    }
    capNhatOCoDieuKien();
    xoaLoiBuoc(buocHienTai);
    anKetQuaCu();
    capNhatBuoc();
    luuNhapTam();
  });

  form.addEventListener('change', (event) => {
    if (event.target === el.loaiHinh) {
      if (el.congSuatGiaTri) el.congSuatGiaTri.value = '';
      capNhatOThuocLoaiHinh();
    }
    capNhatOCoDieuKien();
    xoaLoiBuoc(buocHienTai);
    anKetQuaCu();
    capNhatBuoc();
    luuNhapTam();
  });
}

if (btnBack) {
  btnBack.addEventListener('click', () => {
    if (buocHienTai > 1) {
      buocHienTai -= 1;
      anKetQuaCu();
      capNhatBuoc();
      luuNhapTam();
    }
  });
}

if (btnNext) {
  btnNext.addEventListener('click', () => {
    if (!duLieuNganh) return;
    if (!kiemTraBuocHienTai()) return;

    const dauVao = docDauVaoTuForm();
    if (buocHienTai === 1) {
      const kqNgay = phanLoai(dauVao, duLieuNganh);
      if (!kqNgay.trong_pham_vi) {
        hienKetQua(kqNgay);
        return;
      }
    }

    const boQuaBuoc6 = buocHienTai === 5 && kiemTraGpmtHienTai();
    if (buocHienTai < 6 && !boQuaBuoc6) {
      buocHienTai += 1;
      capNhatBuoc();
      luuNhapTam();
      return;
    }

    const kq = phanLoai(dauVao, duLieuNganh);
    hienKetQua(kq);
  });
}

if (btnReset) {
  btnReset.addEventListener('click', () => {
    if (form) form.reset();
    if (el.ngay) el.ngay.value = ngayHomNayIso();
    if (el.loaiHinh) el.loaiHinh.value = 'khac';
    if (el.phuLucXvi) el.phuLucXvi.value = '';
    buocHienTai = 1;
    try {
      sessionStorage.removeItem(KHOA_NHAP);
    } catch {
      // Bỏ qua
    }
    for (let b = 1; b <= 6; b += 1) xoaLoiBuoc(b);
    capNhatOThuocLoaiHinh();
    capNhatOCoDieuKien();
    anKetQuaCu();
    capNhatBuoc();
  });
}

khoiTaoDuLieuNganh();
