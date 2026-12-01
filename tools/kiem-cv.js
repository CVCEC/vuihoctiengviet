#!/usr/bin/env node
/* Kiểm tra dữ liệu bài Chương trình CVCEC (chuong-trinh/cv-bX-NN/data.js) – Đợt C (bình duyệt N5, 01-12-2026).
   node tools/kiem-cv.js            → kiểm mọi bài cv-b2-…
   Mỗi bài: mỗi trò 6–8 lượt; đáp án nằm trong lựa chọn; xếp câu có thứ tự trộn hợp lệ; một đoạn nghe 120–200 tiếng
   với 3–4 câu hỏi; đúng một nhiệm vụ Nói hoặc Viết (bài mẫu viết đạt chấm hình thức, bài trống không đạt);
   câu mục tiêu xưng "Tôi"; chữ chuẩn NFC; chữ hướng dẫn { vi, en } đủ hai thứ tiếng. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const CV = require(path.join(ROOT, 'chuong-trinh/cv.js'));
const dir = path.join(ROOT, 'chuong-trinh');
let tongLoi = 0; const dem = { noi: 0, viet: 0 };
const song = (o, P, L) => { if (!o || typeof o !== 'object' || !String(o.vi || '').trim() || !String(o.en || '').trim()) L(P + ': thiếu chữ vi/en'); };
for (const b of fs.readdirSync(dir).sort()) {
  if (!/^cv-b2-\d\d$/.test(b)) continue;
  const f = path.join(dir, b, 'data.js'), src = fs.readFileSync(f, 'utf8');
  const loi = [], L = m => loi.push(m);
  if (src !== src.normalize('NFC')) L('tệp chưa chuẩn NFC');
  delete require.cache[require.resolve(f)];
  const D = require(f);
  if (!/^Tôi /.test(D.mucTieu.chu)) L('câu mục tiêu chưa xưng "Tôi": ' + D.mucTieu.chu);
  if (!/^I can /.test(D.mucTieu.en)) L('câu mục tiêu EN chưa bắt đầu "I can"');
  D.troChoi.forEach(tc => {
    const P = tc.ma + ': ', n = tc.luot.length;
    if (n < 6 || n > 8) L(P + 'cần 6–8 lượt (đang ' + n + ')');
    song(tc.lenh, P + 'lenh', L);
    tc.luot.forEach((l, i) => {
      const Q = P + 'lượt ' + (i + 1) + ': ';
      if (tc.loai === 'chon-tranh') {
        if (!(l.dung >= 0 && l.dung < l.tranh.length)) L(Q + 'đáp án ngoài lựa chọn');
        if (l.tranh.length !== 3) L(Q + 'cần 3 tranh');
        if (!l.chu || !l.tu) L(Q + 'thiếu chu/tu');
        l.tranh.forEach((t, k) => { if (k !== l.dung && t.goiY) song(t.goiY, Q + 'goiY', L); if (!t.bieu || !t.ten) L(Q + 'tranh thiếu bieu/ten'); });
        if (new Set(l.tranh.map(t => t.ten)).size !== l.tranh.length) L(Q + 'tên tranh trùng');
      } else if (tc.loai === 'dien-tu') {
        if (!(l.dung >= 0 && l.dung < l.chon.length)) L(Q + 'đáp án ngoài lựa chọn');
        if (new Set(l.chon).size !== l.chon.length) L(Q + 'lựa chọn trùng');
        if (!String(l.truoc).trim() || !String(l.sau).trim()) L(Q + 'thiếu truoc/sau');
        if (l.goiY) { if (l.goiY.length !== l.chon.length) L(Q + 'goiY khác số lựa chọn'); if (l.goiY[l.dung]) L(Q + 'goiY ở đáp án đúng phải là null'); l.goiY.forEach(g => g && song(g, Q + 'goiY', L)); }
      } else if (tc.loai === 'xep-cau') {
        const m = l.manh.length, t = l.tron || [];
        if (m < 3) L(Q + 'cần ít nhất 3 mảnh');
        if (t.length !== m || [...t].sort((a, b) => a - b).some((x, k) => x !== k)) L(Q + 'tron không phải hoán vị 0..' + (m - 1));
        if (t.every((x, k) => x === k)) L(Q + 'tron chưa trộn');
        if (new Set(l.manh.map(x => x[0])).size !== m) L(Q + 'mảnh trùng chữ');
        l.manh.forEach(x => { if (!x[0] || !x[1]) L(Q + 'mảnh thiếu chữ/vai'); });
      } else L(Q + 'loại trò lạ: ' + tc.loai);
    });
    if (tc.loai === 'xep-cau') { if (!tc.goiY || !tc.goiY.khac) L(P + 'thiếu goiY.khac'); Object.values(tc.goiY || {}).forEach(g => song(g, P + 'goiY', L)); }
  });
  // Đoạn nghe
  const dn = D.doanNghe;
  if (!dn) L('thiếu doanNghe');
  else {
    const tieng = dn.cau.reduce((a, c) => a + CV.demTieng(c), 0);
    if (tieng < 120 || tieng > 200) L('đoạn nghe cần 120–200 tiếng (đang ' + tieng + ')');
    if (dn.hoi.length < 3 || dn.hoi.length > 4) L('đoạn nghe cần 3–4 câu hỏi');
    song(dn.kieu, 'doanNghe.kieu', L); song(dn.tinhHuong, 'doanNghe.tinhHuong', L); if (dn.mien) song(dn.mien, 'doanNghe.mien', L);
    dn.hoi.forEach((h, i) => {
      if (!(h.dung >= 0 && h.dung < h.chon.length)) L('câu hỏi nghe ' + (i + 1) + ': đáp án ngoài lựa chọn');
      if (new Set(h.chon).size !== h.chon.length) L('câu hỏi nghe ' + (i + 1) + ': lựa chọn trùng');
      if (!h.hoi || !h.en) L('câu hỏi nghe ' + (i + 1) + ': thiếu hoi/en');
    });
    D._tieng = tieng;
  }
  // Nhiệm vụ
  const nv = D.nhiemVu;
  if (!nv || Array.isArray(nv)) L('cần đúng một nhiemVu');
  else {
    if (!['noi', 'viet'].includes(nv.loai)) L('nhiemVu.loai phải là noi/viet');
    else dem[nv.loai]++;
    song(nv.tinhHuong, 'nhiemVu.tinhHuong', L);
    if (!nv.y || nv.y.length < 2 || nv.y.length > 3) L('nhiemVu.y cần 2–3 ý'); else nv.y.forEach(y => song(y, 'nhiemVu.y', L));
    if (nv.loai === 'noi') {
      if (!Array.isArray(nv.mau) || nv.mau.length < 2) L('nhiệm vụ nói cần câu mẫu');
      song(nv.cauTruc, 'nhiemVu.cauTruc', L);
    } else if (nv.loai === 'viet') {
      if (!Array.isArray(nv.soCau) || nv.soCau[0] > nv.soCau[1]) L('nhiệm vụ viết cần soCau [ít, nhiều]');
      (nv.canDung || []).forEach(c => song(c.ten, 'canDung.ten', L));
      if (!nv.canDung || !nv.canDung.length) L('nhiệm vụ viết cần canDung');
      const kq = CV.chamViet(nv, nv.mau);
      if (!kq.dat) L('bài mẫu chưa đạt chấm hình thức: ' + JSON.stringify(kq.tieuChi.filter(x => !x.dat).map(x => x.ten.vi)));
      if (CV.chamViet(nv, '').dat || CV.chamViet(nv, 'Xin chào.').dat) L('bài trống/quá ngắn lại đạt');
    }
  }
  const tong = D.troChoi.reduce((a, t) => a + t.luot.length, 0) + (dn ? dn.hoi.length : 0);
  console.log((loi.length ? '❌ ' : '✅ ') + D.ma, '| lượt:', D.troChoi.map(t => t.ma + ' ' + t.luot.length).join(', '), '| nghe:', (D._tieng || '?') + ' tiếng,', dn ? dn.hoi.length : 0, 'câu hỏi | nhiệm vụ:', nv && nv.loai, '| tổng đo 80%:', tong);
  loi.forEach(m => console.log('   –', m));
  tongLoi += loi.length;
}
if (dem.noi + dem.viet && (Math.abs(dem.noi - dem.viet) > 2)) { console.log('⚠ số bài Nói/Viết lệch:', JSON.stringify(dem)); tongLoi++; }
console.log('Nói:', dem.noi, '· Viết:', dem.viet, '·', tongLoi ? tongLoi + ' lỗi' : 'không có lỗi');
process.exit(tongLoi ? 1 : 0);
