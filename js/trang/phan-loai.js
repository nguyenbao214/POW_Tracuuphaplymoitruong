import { ganKhungChung } from '../chung.js';

ganKhungChung('phan-loai.html');

const TONG_BUOC = 6;
let buocHienTai = 1;

const stepLabel = document.getElementById('step-label');
const stepFill = document.getElementById('step-progress-fill');
const stepPanels = document.querySelectorAll('[data-step]');
const btnBack = document.getElementById('btn-back');
const btnNext = document.getElementById('btn-next');
const btnReset = document.getElementById('btn-reset');
const resultBox = document.getElementById('phan-loai-ket-qua');
const formCard = document.getElementById('phan-loai-form-card');

function capNhatBuoc() {
  if (stepLabel) {
    stepLabel.textContent = `Bước ${buocHienTai}/${TONG_BUOC}`;
  }
  if (stepFill) {
    stepFill.style.width = `${Math.round((buocHienTai / TONG_BUOC) * 100)}%`;
  }
  stepPanels.forEach((panel) => {
    const soBuoc = Number(panel.getAttribute('data-step'));
    panel.hidden = soBuoc !== buocHienTai;
  });
  if (btnBack) {
    btnBack.disabled = buocHienTai <= 1;
  }
  if (btnNext) {
    btnNext.textContent = buocHienTai === TONG_BUOC ? 'Xem kết quả' : 'Tiếp tục';
  }
}

if (btnBack) {
  btnBack.addEventListener('click', () => {
    if (buocHienTai > 1) {
      buocHienTai -= 1;
      if (resultBox) resultBox.hidden = true;
      capNhatBuoc();
    }
  });
}

if (btnNext) {
  btnNext.addEventListener('click', () => {
    if (buocHienTai < TONG_BUOC) {
      buocHienTai += 1;
      capNhatBuoc();
    } else if (resultBox) {
      resultBox.hidden = false;
      resultBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}

if (btnReset) {
  btnReset.addEventListener('click', () => {
    if (formCard) {
      const form = formCard.querySelector('form');
      if (form) form.reset();
    }
    buocHienTai = 1;
    if (resultBox) resultBox.hidden = true;
    capNhatBuoc();
  });
}

capNhatBuoc();
