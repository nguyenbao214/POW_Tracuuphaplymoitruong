import {
  ganKhungChung,
  taoLuoiTheThuTuc,
  taoThongBaoLoi,
  taoTrangThaiDangTai
} from '../chung.js';
import { supabase } from '../supabase.js';

ganKhungChung('index.html');

const danhSachEl = document.getElementById('thu-tuc-danh-sach');

async function taiDanhSachThuTuc() {
  if (!danhSachEl) return;

  danhSachEl.replaceChildren(taoTrangThaiDangTai('Đang tải...'));

  try {
    const { data, error } = await supabase
      .from('procedures')
      .select('id, ten, tom_tat');

    if (error) {
      throw error;
    }

    if (!data || data.length === 0) {
      danhSachEl.replaceChildren(taoTrangThaiDangTai('Chưa có dữ liệu thủ tục.'));
      return;
    }

    danhSachEl.replaceChildren(taoLuoiTheThuTuc(data, 'Xem chi tiết →'));
  } catch {
    danhSachEl.replaceChildren(taoThongBaoLoi(taiDanhSachThuTuc));
  }
}

taiDanhSachThuTuc();
