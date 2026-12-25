import { ganKhungChung } from '../chung.js';

ganKhungChung('ban-uoc-tinh.html');

const toggleButtons = document.querySelectorAll('[data-toggle-detail]');
toggleButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetId = btn.getAttribute('data-toggle-detail');
    const detailEl = targetId ? document.getElementById(targetId) : null;
    if (!detailEl) return;
    const isHidden = detailEl.hidden;
    detailEl.hidden = !isHidden;
    btn.textContent = isHidden ? 'Thu gọn' : 'Xem';
  });
});

const deleteDialog = document.getElementById('delete-dialog');
const deleteDialogText = document.getElementById('delete-dialog-text');
const btnCancelDelete = document.getElementById('btn-cancel-delete');
const btnConfirmDelete = document.getElementById('btn-confirm-delete');
const statusBanner = document.getElementById('list-status-banner');

let pendingCard = null;

document.querySelectorAll('[data-delete-name]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const name = btn.getAttribute('data-delete-name') || 'cơ sở này';
    pendingCard = btn.closest('.estimate-card');
    if (deleteDialogText) {
      deleteDialogText.textContent = `Xóa bản ước tính của ${name}? Không thể khôi phục.`;
    }
    if (deleteDialog) {
      deleteDialog.hidden = false;
    }
  });
});

if (btnCancelDelete) {
  btnCancelDelete.addEventListener('click', () => {
    pendingCard = null;
    if (deleteDialog) deleteDialog.hidden = true;
  });
}

if (btnConfirmDelete) {
  btnConfirmDelete.addEventListener('click', () => {
    if (pendingCard) {
      pendingCard.remove();
      pendingCard = null;
    }
    if (deleteDialog) deleteDialog.hidden = true;
    if (statusBanner) {
      statusBanner.textContent = 'Đã xóa (mô phỏng khung tạm).';
      statusBanner.hidden = false;
    }
  });
}
