import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { tinhPhatThai } from '../js/logic-phat-thai.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const duLieuKiemThu = JSON.parse(
  fs.readFileSync(path.join(__dirname, '..', 'ca-kiem-thu.json'), 'utf8')
);

const HE_SO_MAU = [
  {
    id: 'do_co_dinh',
    loai: 'nhien_lieu',
    ten: 'Diesel, lò hơi, máy phát',
    don_vi_nhap: 'lít',
    nguon: 'Quyết định 2626/QĐ-BTNMT, Phụ lục I; NCV: IPCC 2006, tập 2',
    ef_co2: 74100,
    ef_ch4: 3,
    ef_n2o: 0.6,
    ncv: 43.0,
    khoi_luong_rieng: 0.84,
    he_so_dien: null,
    nam: null,
    ghi_chu: 'Giả định, chưa có nguồn'
  },
  {
    id: 'do_xe',
    loai: 'nhien_lieu',
    ten: 'Diesel, xe đường bộ',
    don_vi_nhap: 'lít',
    nguon: 'Quyết định 2626/QĐ-BTNMT, Phụ lục I; NCV: IPCC 2006, tập 2',
    ef_co2: 74100,
    ef_ch4: 3.9,
    ef_n2o: 3.9,
    ncv: 43.0,
    khoi_luong_rieng: 0.84,
    he_so_dien: null,
    nam: null,
    ghi_chu: 'Giả định, chưa có nguồn'
  },
  {
    id: 'xang_xe',
    loai: 'nhien_lieu',
    ten: 'Xăng, xe đường bộ',
    don_vi_nhap: 'lít',
    nguon: 'Quyết định 2626/QĐ-BTNMT, Phụ lục I; NCV: IPCC 2006, tập 2',
    ef_co2: 69300,
    ef_ch4: 33,
    ef_n2o: 3.2,
    ncv: 44.3,
    khoi_luong_rieng: 0.74,
    he_so_dien: null,
    nam: null,
    ghi_chu: 'Giả định, chưa có nguồn'
  },
  {
    id: 'lpg_cn',
    loai: 'nhien_lieu',
    ten: 'LPG, công nghiệp',
    don_vi_nhap: 'kg',
    nguon: 'Quyết định 2626/QĐ-BTNMT, Phụ lục I; NCV: IPCC 2006, tập 2',
    ef_co2: 63100,
    ef_ch4: 1,
    ef_n2o: 0.1,
    ncv: 47.3,
    khoi_luong_rieng: null,
    he_so_dien: null,
    nam: null,
    ghi_chu: null
  },
  {
    id: 'lpg_tm',
    loai: 'nhien_lieu',
    ten: 'LPG, thương mại, dịch vụ',
    don_vi_nhap: 'kg',
    nguon: 'Quyết định 2626/QĐ-BTNMT, Phụ lục I; NCV: IPCC 2006, tập 2',
    ef_co2: 63100,
    ef_ch4: 5,
    ef_n2o: 0.1,
    ncv: 47.3,
    khoi_luong_rieng: null,
    he_so_dien: null,
    nam: null,
    ghi_chu: null
  },
  {
    id: 'dien_2023',
    loai: 'luoi_dien',
    ten: 'Điện lưới quốc gia năm 2023',
    don_vi_nhap: 'kWh',
    nguon: 'Công văn 1726/BĐKH-PTCBT',
    ef_co2: null,
    ef_ch4: null,
    ef_n2o: null,
    ncv: null,
    khoi_luong_rieng: null,
    he_so_dien: 0.6592,
    nam: 2023,
    ghi_chu: null
  },
  {
    id: 'dien_2024',
    loai: 'luoi_dien',
    ten: 'Điện lưới quốc gia năm 2024',
    don_vi_nhap: 'kWh',
    nguon: 'Công văn 11232/BNNMT-BĐKH, 30/9/2026',
    ef_co2: null,
    ef_ch4: null,
    ef_n2o: null,
    ncv: null,
    khoi_luong_rieng: null,
    he_so_dien: 0.6187,
    nam: 2024,
    ghi_chu: null
  }
];

const SAI_SO = 0.01;

for (const ca of duLieuKiemThu.phat_thai) {
  test(`${ca.ma}: ${ca.mo_ta}`, () => {
    const kq = tinhPhatThai(ca.dau_vao, HE_SO_MAU);
    if (ca.ket_qua.loi) {
      assert.equal(kq.loi, true);
      assert.equal(typeof kq.thong_bao, 'string');
      assert.ok(kq.thong_bao.length > 0);
      return;
    }

    assert.notEqual(kq.loi, true, kq.thong_bao);
    assert.ok(
      Math.abs(kq.scope1 - ca.ket_qua.scope1) <= SAI_SO,
      `scope1: nhận ${kq.scope1}, kỳ vọng ${ca.ket_qua.scope1}`
    );
    assert.ok(
      Math.abs(kq.scope2 - ca.ket_qua.scope2) <= SAI_SO,
      `scope2: nhận ${kq.scope2}, kỳ vọng ${ca.ket_qua.scope2}`
    );
    assert.ok(
      Math.abs(kq.tong - ca.ket_qua.tong) <= SAI_SO,
      `tong: nhận ${kq.tong}, kỳ vọng ${ca.ket_qua.tong}`
    );
    assert.equal(kq.nhac_kiem_ke, ca.ket_qua.nhac_kiem_ke);
    assert.equal(kq.ghi_chu_nam, ca.ket_qua.ghi_chu_nam);
  });
}
