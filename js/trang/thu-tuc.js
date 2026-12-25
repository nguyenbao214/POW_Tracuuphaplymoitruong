import { ganKhungChung } from '../chung.js';

ganKhungChung('');

const THU_TUC_MAU = {
  dtm: {
    ten: 'Đánh giá tác động môi trường (ĐTM)',
    tomTat: 'Nội dung mẫu cho khung trang ĐTM. Dữ liệu thật sẽ được nạp từ Supabase ở bước kết nối database.',
    capNhat: '23/12/2026'
  },
  gpmt: {
    ten: 'Giấy phép môi trường (GPMT)',
    tomTat: 'Nội dung mẫu cho khung trang GPMT. Dữ liệu thật sẽ được nạp từ Supabase ở bước kết nối database.',
    capNhat: '23/12/2026'
  },
  dkmt: {
    ten: 'Đăng ký môi trường (ĐKMT)',
    tomTat: 'Nội dung mẫu cho khung trang ĐKMT. Dữ liệu thật sẽ được nạp từ Supabase ở bước kết nối database.',
    capNhat: '23/12/2026'
  }
};

const params = new URLSearchParams(window.location.search);
const id = params.get('id');

const selectorSection = document.getElementById('thu-tuc-chon');
const selectorTitle = document.getElementById('thu-tuc-chon-tieu-de');
const detailSection = document.getElementById('thu-tuc-chi-tiet');
const detailTitle = document.getElementById('thu-tuc-ten');
const detailSummary = document.getElementById('thu-tuc-tom-tat');
const detailUpdated = document.getElementById('thu-tuc-cap-nhat');

if (!id) {
  if (selectorTitle) selectorTitle.textContent = 'Chọn thủ tục';
  if (selectorSection) selectorSection.hidden = false;
  if (detailSection) detailSection.hidden = true;
} else if (!Object.prototype.hasOwnProperty.call(THU_TUC_MAU, id)) {
  if (selectorTitle) selectorTitle.textContent = 'Không tìm thấy thủ tục này';
  if (selectorSection) selectorSection.hidden = false;
  if (detailSection) detailSection.hidden = true;
} else {
  const item = THU_TUC_MAU[id];
  if (detailTitle) detailTitle.textContent = item.ten;
  if (detailSummary) detailSummary.textContent = item.tomTat;
  if (detailUpdated) detailUpdated.textContent = `Cập nhật lần cuối: ${item.capNhat}`;
  if (selectorSection) selectorSection.hidden = true;
  if (detailSection) detailSection.hidden = false;
}
