import { ganKhungChung } from '../chung.js';

ganKhungChung('phat-thai.html');

const params = new URLSearchParams(window.location.search);
const suaId = params.get('sua');

const pageTitle = document.getElementById('phat-thai-tieu-de');
const btnCalc = document.getElementById('btn-tinh');
const btnSave = document.getElementById('btn-luu');
const btnCancelEdit = document.getElementById('btn-huy-sua');
const btnReset = document.getElementById('btn-reset-phat-thai');
const resultBox = document.getElementById('phat-thai-ket-qua');
const form = document.getElementById('form-phat-thai');
const saveStatus = document.getElementById('save-status');

if (suaId) {
  if (pageTitle) pageTitle.textContent = 'Sửa bản ước tính phát thải (khung tạm)';
  if (btnSave) btnSave.textContent = 'Cập nhật';
  if (btnCancelEdit) btnCancelEdit.hidden = false;
}

if (btnCalc) {
  btnCalc.addEventListener('click', () => {
    if (resultBox) {
      resultBox.hidden = false;
      resultBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (btnSave) {
      btnSave.disabled = false;
    }
  });
}

if (btnSave) {
  btnSave.addEventListener('click', () => {
    if (saveStatus) {
      saveStatus.hidden = false;
      saveStatus.textContent = 'Đây là khung giao diện tạm; chức năng lưu vào Supabase sẽ được nối ở bước sau.';
    }
  });
}

if (btnReset) {
  btnReset.addEventListener('click', () => {
    if (form) form.reset();
    if (resultBox) resultBox.hidden = true;
    if (btnSave) btnSave.disabled = true;
    if (saveStatus) saveStatus.hidden = true;
  });
}
