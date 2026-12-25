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
  const d = giaTri instanceof Date ? giaTri : new Date(giaTri);
  if (Number.isNaN(d.getTime())) return '';
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}
