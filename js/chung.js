export const MUC_MENU = [
  { href: 'index.html', nhan: 'Trang chủ' },
  { href: 'phan-loai.html', nhan: 'Phân loại thủ tục' },
  { href: 'phat-thai.html', nhan: 'Ước tính phát thải' },
  { href: 'ban-uoc-tinh.html', nhan: 'Bản ước tính của tôi' },
  { href: 've-chung-toi.html', nhan: 'Về chúng tôi' }
];

function taoEl(tag, className, textContent) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (textContent !== undefined) el.textContent = textContent;
  return el;
}

export function ganKhungChung(trangHienTai = '') {
  const headerHost = document.getElementById('site-header');
  if (headerHost) {
    headerHost.className = 'site-header';
    headerHost.replaceChildren();

    const container = taoEl('div', 'container header-inner');

    const brandLink = taoEl('a', 'brand-link');
    brandLink.href = 'index.html';
    const logoImg = taoEl('img', 'brand-logo');
    logoImg.src = 'assets/logo.png';
    logoImg.alt = 'Pow';
    const tagline = taoEl('span', 'brand-tagline', 'Trợ lý tuân thủ môi trường');
    brandLink.append(logoImg, tagline);

    const menuBtn = taoEl('button', 'menu-toggle', 'Menu');
    menuBtn.type = 'button';
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-controls', 'main-nav');

    const nav = taoEl('nav', 'site-nav');
    nav.id = 'main-nav';
    nav.setAttribute('aria-label', 'Điều hướng chính');

    const ul = taoEl('ul', 'nav-list');
    for (const item of MUC_MENU) {
      const li = taoEl('li');
      const a = taoEl('a', 'nav-link', item.nhan);
      a.href = item.href;
      if (trangHienTai === item.href) {
        a.classList.add('is-active');
        a.setAttribute('aria-current', 'page');
      }
      li.append(a);
      ul.append(li);
    }
    nav.append(ul);

    menuBtn.addEventListener('click', () => {
      const opened = nav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', opened ? 'true' : 'false');
    });

    container.append(brandLink, menuBtn, nav);
    headerHost.append(container);
  }
}

export function dinhDangSo(giaTri, soLe = 2) {
  const num = Number(giaTri);
  if (!Number.isFinite(num)) return '0';
  return new Intl.NumberFormat('vi-VN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: soLe
  }).format(num);
}

export function dinhDangPhatThai(giaTri) {
  const num = Number(giaTri);
  if (!Number.isFinite(num)) return '0,00';
  return new Intl.NumberFormat('vi-VN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(num);
}

export function dinhDangNgay(giaTri) {
  if (typeof giaTri === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(giaTri.trim())) {
    const [yyyy, mm, dd] = giaTri.trim().split('-');
    return `${dd}/${mm}/${yyyy}`;
  }
  const d = giaTri instanceof Date ? giaTri : new Date(giaTri);
  if (Number.isNaN(d.getTime())) return '';
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

export const THU_TU_THU_TUC = ['dtm', 'gpmt', 'dkmt'];

export function sapXepThuTuc(danhSach = []) {
  return [...danhSach].sort((a, b) => {
    const viTriA = THU_TU_THU_TUC.indexOf(a.id);
    const viTriB = THU_TU_THU_TUC.indexOf(b.id);
    const thuTuA = viTriA === -1 ? Number.MAX_SAFE_INTEGER : viTriA;
    const thuTuB = viTriB === -1 ? Number.MAX_SAFE_INTEGER : viTriB;
    return thuTuA - thuTuB;
  });
}

export function taoTrangThaiDangTai(noiDung = 'Đang tải...') {
  const box = taoEl('div', 'state-box', noiDung);
  return box;
}

export function taoThongBaoLoi(onThuLai, noiDung = 'Không tải được dữ liệu') {
  const box = taoEl('div', 'notice-error');
  const p = taoEl('p', '', noiDung);
  const btn = taoEl('button', 'btn btn-secondary', 'Thử lại');
  btn.type = 'button';
  btn.addEventListener('click', onThuLai);
  box.append(p, btn);
  return box;
}

export function taoLuoiTheThuTuc(danhSach, nhanHanhDong = 'Xem chi tiết →') {
  const grid = taoEl('div', 'grid-3');
  for (const item of sapXepThuTuc(danhSach)) {
    const link = taoEl('a', 'card procedure-card-link');
    link.href = `thu-tuc.html?id=${encodeURIComponent(item.id)}`;

    const body = taoEl('div');
    const title = taoEl('h3', '', item.ten || '');
    const summary = taoEl('p', 'muted', item.tom_tat || '');
    body.append(title, summary);

    const action = taoEl('span', 'card-action', nhanHanhDong);
    link.append(body, action);
    grid.append(link);
  }
  return grid;
}
