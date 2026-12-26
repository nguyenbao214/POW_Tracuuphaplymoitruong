import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { phanLoai } from '../js/logic-phan-loai.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, '..');

const duLieuNganh = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'du-lieu-nganh.json'), 'utf8')
);
const duLieuKiemThu = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'ca-kiem-thu.json'), 'utf8')
);

for (const ca of duLieuKiemThu.phan_loai) {
  test(`Ca ${ca.so}: ${ca.mo_ta}`, () => {
    const kq = phanLoai(ca.dau_vao, duLieuNganh);
    assert.equal(kq.trong_pham_vi, ca.ket_qua.trong_pham_vi);
    assert.ok(Array.isArray(kq.ly_do));
    assert.ok(Array.isArray(kq.ghi_chu));

    if (!ca.ket_qua.trong_pham_vi) {
      if (ca.so === 16) {
        const coNhacLuat46 = [...kq.ly_do, ...kq.ghi_chu].some((s) => s.includes('46/2026/QH16'));
        assert.equal(coNhacLuat46, true, 'Ca 16 phải nhắc thêm Luật 46/2026/QH16');
      }
      return;
    }

    assert.equal(kq.gpmt, ca.ket_qua.gpmt);
    assert.deepEqual(kq.dtm, ca.ket_qua.dtm);
    assert.equal(kq.dkmt, ca.ket_qua.dkmt);
    assert.equal(kq.noi_nop, ca.ket_qua.noi_nop);
    assert.equal(kq.thoi_diem, ca.ket_qua.thoi_diem);
  });
}
