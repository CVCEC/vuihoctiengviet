#!/usr/bin/env node
/* Kiểm tra dữ liệu bài Chương trình CVCEC (chuong-trinh/cv-bX-NN/data.js) – Đợt C (bình duyệt N5, 01-12-2026).
   node tools/kiem-cv.js            → kiểm mọi bài cv-b0-… đến cv-b5-…, tuyến Đọc – viết dv-…, và bài xếp bậc
   Đợt D (03-12-2026): độ dài đoạn nghe theo bậc (Bậc 0: 80–140 tiếng, Bậc 1: 100–180, dv: 100–200, Bậc 2: 120–200; Đợt G: Bậc 3: 180–260, Bậc 4: 220–320, Bậc 5: 260–380);
   điền từ có cungDung / '∅' / ghiChu hợp lệ; câu điền "đã"/"sẽ" có từ chỉ thời gian phải chấp nhận cả bỏ trống;
   bài nutEn (Bậc 0–1 người lớn, dv, Bậc 2; không áp cho Bậc 3–5) phải có nghĩa tiếng Anh ở mọi lượt, dich cho đoạn nghe, chonEn, mauEn;
   cách bỏ dấu kiểu mới (hoà, khoẻ, thuỷ) – dòng ghi chú cuối "// kiểu cũ" được phép nêu kiểu cũ (dv-03: kiểu cũ vẫn gặp, không sai);
   IPA (CVCEC 03-12-2026) chỉ cho tên chữ cái quốc tế khi đánh vần tên nước ngoài, chỉ ở phần giải thích, không trong câu đọc to;
   cân bằng Nói/Viết chỉ tính bài cv-b… (tuyến dv luôn là Viết); bài xếp bậc: dữ liệu hợp lệ và 4 hồ sơ trả lời ra đúng gợi ý.
   Mỗi bài: mỗi trò 6–8 lượt; đáp án nằm trong lựa chọn; xếp câu có thứ tự trộn hợp lệ; một đoạn nghe 120–200 tiếng
   với 3–4 câu hỏi; đúng một nhiệm vụ Nói hoặc Viết (bài mẫu viết đạt chấm hình thức, bài trống không đạt);
   câu mục tiêu xưng "Tôi"; chữ chuẩn NFC; chữ hướng dẫn { vi, en } đủ hai thứ tiếng. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const CV = require(path.join(ROOT, 'chuong-trinh/cv.js'));
const XB = require(path.join(ROOT, 'chuong-trinh/xep-bac/xep-bac.js'));
const dir = path.join(ROOT, 'chuong-trinh');
let tongLoi = 0; const dem = { noi: 0, viet: 0 };
// Cách bỏ dấu kiểu cũ (hòa, khỏe, thủy) – trừ "qu" (quý, quà); "ủy ban"… cũng đổi thành "uỷ"
const DAU_CU = /(^|[^qQ])([òóỏõọ][ae]|[ùúủũụ]y)(?![\p{L}])/u;
// Từ chỉ thời gian làm "đã" / "sẽ" có thể bỏ
const TU_TG = /(hôm qua|hôm kia|tuần trước|tháng trước|năm ngoái|năm trước|ngày mai|tuần sau|tháng sau|năm sau|sáng mai|tối mai|chiều mai|\brồi\b)/i;
const KHOANG_NGHE = bac => bac === 0 ? [80, 140] : bac === 1 ? [100, 180] : bac === 'dv' ? [100, 200] : bac === 2 ? [120, 200] : bac === 3 ? [180, 260] : bac === 4 ? [220, 320] : bac === 5 ? [260, 380] : [120, 200];
const song = (o, P, L) => { if (!o || typeof o !== 'object' || !String(o.vi || '').trim() || !String(o.en || '').trim()) L(P + ': thiếu chữ vi/en'); };
for (const b of fs.readdirSync(dir).sort()) {
  if (!/^(cv-b[0-5]-\d\d|dv-\d\d)$/.test(b)) continue;
  const f = path.join(dir, b, 'data.js'), src = fs.readFileSync(f, 'utf8');
  const loi = [], L = m => loi.push(m);
  if (src !== src.normalize('NFC')) L('tệp chưa chuẩn NFC');
  delete require.cache[require.resolve(f)];
  const D = require(f);
  const coEn = !!D.nutEn && !(D.bac >= 3); // Bậc 3–5: tiếng Anh giảm dần, nút EN chỉ dịch hướng dẫn, gợi ý, từ khó (Đợt G)
  src.split('\n').forEach((dong, i) => { const m = dong.match(DAU_CU); if (m && !/^\s*(\/\/|\/\*|\*)/.test(dong) && !/\btu: \[/.test(dong) && !/\/\/ kiểu cũ/.test(dong)) L('dòng ' + (i + 1) + ': bỏ dấu kiểu cũ "' + m[2] + '" (dùng kiểu mới: hoà, khoẻ, thuỷ)'); });
  if (D.ma !== b) L('ma "' + D.ma + '" khác tên thư mục');
  // Câu mục tiêu đầu bài (CVCEC 04-12-2026): "Hôm nay tôi học: …" / "Today’s lesson: …", không dùng "Tôi làm được…" / "I can…"
  if (!/^Hôm nay tôi học: \S/.test(D.mucTieu.chu)) L('câu mục tiêu chưa bắt đầu "Hôm nay tôi học: ": ' + D.mucTieu.chu);
  if (!/^Today[’']s lesson: \S/.test(D.mucTieu.en)) L('câu mục tiêu EN chưa bắt đầu "Today’s lesson: "');
  if (/làm được/.test(D.mucTieu.chu) || /\bI can\b/.test(D.mucTieu.en)) L('câu mục tiêu còn "làm được" / "I can"');
  D.troChoi.forEach(tc => {
    const P = tc.ma + ': ', n = tc.luot.length;
    if (n < 6 || n > 8) L(P + 'cần 6–8 lượt (đang ' + n + ')');
    song(tc.lenh, P + 'lenh', L);
    tc.luot.forEach((l, i) => {
      const Q = P + 'lượt ' + (i + 1) + ': ';
      if (coEn && !String(l.en || '').trim()) L(Q + 'bài nutEn: thiếu nghĩa tiếng Anh (en)');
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
        const ds = CV.dungDs(l);
        (l.cungDung || []).forEach(k => { if (!(k >= 0 && k < l.chon.length) || k === l.dung) L(Q + 'cungDung không hợp lệ: ' + k); });
        if (l.goiY) { if (l.goiY.length !== l.chon.length) L(Q + 'goiY khác số lựa chọn'); ds.forEach(k => { if (l.goiY[k]) L(Q + 'goiY ở đáp án được chấp nhận phải là null'); }); l.goiY.forEach(g => g && song(g, Q + 'goiY', L)); }
        if (l.ghiChu) song(l.ghiChu, Q + 'ghiChu', L);
        if (l.boiCanh) song(l.boiCanh, Q + 'boiCanh', L);
        if (l.chon[l.dung] === CV.KHONG_TU) L(Q + 'đáp án chính không được là "∅" (để ở cungDung)');
        if (['đã', 'sẽ'].includes(l.chon[l.dung]) && TU_TG.test(l.truoc + ' ' + l.sau)) {
          const kt = l.chon.indexOf(CV.KHONG_TU);
          if (kt < 0 || !ds.includes(kt)) L(Q + 'câu có từ chỉ thời gian: phải chấp nhận cả bỏ trống "' + l.chon[l.dung] + '" (∅ trong cungDung)');
          else if (!l.ghiChu) L(Q + 'câu chấp nhận bỏ trống cần ghiChu giải thích');
        }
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
    const [it, nh] = KHOANG_NGHE(D.bac);
    if (tieng < it || tieng > nh) L('đoạn nghe cần ' + it + '–' + nh + ' tiếng (đang ' + tieng + ')');
    if (coEn) {
      if (!Array.isArray(dn.dich) || dn.dich.length !== dn.cau.length || dn.dich.some(x => !String(x).trim())) L('bài nutEn: doanNghe.dich phải có đủ ' + dn.cau.length + ' câu');
      dn.hoi.forEach((h, i) => { if (!Array.isArray(h.chonEn) || h.chonEn.length !== h.chon.length) L('câu hỏi nghe ' + (i + 1) + ': bài nutEn cần chonEn'); });
    }
    if (dn.hoi.length < 3 || dn.hoi.length > 4) L('đoạn nghe cần 3–4 câu hỏi');
    song(dn.kieu, 'doanNghe.kieu', L); song(dn.tinhHuong, 'doanNghe.tinhHuong', L); if (dn.mien) song(dn.mien, 'doanNghe.mien', L);
    dn.hoi.forEach((h, i) => {
      if (!(h.dung >= 0 && h.dung < h.chon.length)) L('câu hỏi nghe ' + (i + 1) + ': đáp án ngoài lựa chọn');
      if (new Set(h.chon).size !== h.chon.length) L('câu hỏi nghe ' + (i + 1) + ': lựa chọn trùng');
      if (!h.hoi || (!h.en && !(D.bac >= 4))) L('câu hỏi nghe ' + (i + 1) + ': thiếu hoi/en'); // Bậc 4–5: câu hỏi nghe không bắt buộc tiếng Anh (Đợt G)
      if (h.goiY) { if (h.goiY.length !== h.chon.length) L('câu hỏi nghe ' + (i + 1) + ': goiY khác số lựa chọn'); h.goiY.forEach(g => g && song(g, 'câu hỏi nghe ' + (i + 1) + ' goiY', L)); }
      if (h.ghiChu) song(h.ghiChu, 'câu hỏi nghe ' + (i + 1) + ' ghiChu', L);
    });
    D._tieng = tieng;
  }
  // Nhiệm vụ
  const nv = D.nhiemVu;
  if (!nv || Array.isArray(nv)) L('cần đúng một nhiemVu');
  else {
    if (!['noi', 'viet'].includes(nv.loai)) L('nhiemVu.loai phải là noi/viet');
    else if (D.bac !== 'dv') dem[nv.loai]++;   // tuyến Đọc – viết: mọi bài đều là nhiệm vụ Viết, không tính vào cân bằng Nói/Viết
    song(nv.tinhHuong, 'nhiemVu.tinhHuong', L);
    if (!nv.y || nv.y.length < 2 || nv.y.length > 3) L('nhiemVu.y cần 2–3 ý'); else nv.y.forEach(y => song(y, 'nhiemVu.y', L));
    if (nv.loai === 'noi') {
      if (!Array.isArray(nv.mau) || nv.mau.length < 2) L('nhiệm vụ nói cần câu mẫu');
      if (coEn && (!Array.isArray(nv.mauEn) || nv.mauEn.length !== nv.mau.length)) L('bài nutEn: nhiệm vụ nói cần mauEn');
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
  // IPA (CVCEC 03-12-2026) chỉ dùng cho tên chữ cái quốc tế khi đánh vần tên nước ngoài, và chỉ ở phần giải thích
  // (en, ghiChu, goiY, mau.ghiNho, nghĩa tiếng Anh) – không bao giờ trong câu đọc to hay chữ đang học.
  CV.cauCanDoc(D).forEach(c => { if (/[ɛɑɒʊɪəʌʃʒðθŋːˈ]|\/[^\s/]{1,12}\//u.test(c)) L('IPA trong câu đọc to: ' + c); });
  if (D.mau.ghiNho) song(D.mau.ghiNho, 'mau.ghiNho', L);
  D.troChoi.forEach(tc => tc.luot.forEach((l, i) => { if (l.ghiChu && tc.loai === 'chon-tranh') song(l.ghiChu, tc.ma + ': lượt ' + (i + 1) + ': ghiChu', L); }));
  const tong = D.troChoi.reduce((a, t) => a + t.luot.length, 0) + (dn ? dn.hoi.length : 0);
  console.log((loi.length ? '❌ ' : '✅ ') + D.ma, '| lượt:', D.troChoi.map(t => t.ma + ' ' + t.luot.length).join(', '), '| nghe:', (D._tieng || '?') + ' tiếng,', dn ? dn.hoi.length : 0, 'câu hỏi | nhiệm vụ:', nv && nv.loai, '| tổng đo 80%:', tong);
  loi.forEach(m => console.log('   –', m));
  tongLoi += loi.length;
}
// Bài xếp bậc
{
  const f = path.join(dir, 'xep-bac', 'data.js');
  const loi = [], L = m => loi.push(m);
  if (!fs.existsSync(f)) L('thiếu chuong-trinh/xep-bac/data.js');
  else {
    const src = fs.readFileSync(f, 'utf8'); if (src !== src.normalize('NFC')) L('tệp chưa chuẩn NFC');
    const D = require(f), n = D.cau.length;
    if (n < 15 || n > 20) L('cần 15–20 câu (đang ' + n + ')');
    let truoc = -1;
    D.cau.forEach((c, i) => {
      const Q = 'câu ' + (i + 1) + ': ';
      if (c.bac < truoc) L(Q + 'bậc phải tăng dần'); truoc = c.bac;
      if (!['nghe', 'doc'].includes(c.kn)) L(Q + 'kn phải là nghe/doc');
      if (!['nghe-tranh', 'doc-nghia', 'dien-tu'].includes(c.loai)) L(Q + 'loại lạ');
      if ((c.loai === 'nghe-tranh') !== (c.kn === 'nghe')) L(Q + 'câu nghe phải là nghe-tranh');
      if (!(c.dung >= 0 && c.dung < c.chon.length)) L(Q + 'đáp án ngoài lựa chọn');
      if (c.chon.length !== 3) L(Q + 'cần 3 lựa chọn');
      if (c.loai !== 'dien-tu') c.chon.forEach(o => { if (!o.bieu || !o.en) L(Q + 'lựa chọn thiếu bieu/en'); });
      if (new Set(c.chon.map(o => o.bieu || o)).size !== c.chon.length) L(Q + 'lựa chọn trùng');
    });
    [0, 1, 2, 3].forEach(b => { const s = D.cau.filter(c => c.bac === b); if (!s.length || D.nguong[b] > s.length || !s.some(c => c.kn === 'nghe') || !s.some(c => c.kn === 'doc')) L('Bậc ' + b + ': cần câu nghe và câu đọc, ngưỡng không quá số câu'); });
    const ho = {
      'mới bắt đầu (chưa biết gì)': [D.cau.map(() => -1), 'b0'],
      'chỉ làm đúng Bậc 0': [D.cau.map(c => c.bac === 0 ? c.dung : -1), 'b1'],
      'nghe tốt, đọc yếu': [D.cau.map(c => c.kn === 'nghe' ? c.dung : -1), 'dv'],
      'khá (đúng Bậc 0–1, Bậc 2 đúng nửa)': [D.cau.map((c, i) => c.bac <= 1 || (c.bac === 2 && i % 2) ? c.dung : -1), 'b2'],
      'giỏi (sai 1 câu mỗi bậc)': [D.cau.map((c, i) => D.cau.findIndex(x => x.bac === c.bac) === i ? (c.dung + 1) % 3 : c.dung), 'b3']
    };
    Object.entries(ho).forEach(([ten, [tl, mong]]) => { const kq = XB.cham(D, tl); if (kq.goiY !== mong) L('hồ sơ "' + ten + '": gợi ý ' + kq.goiY + ', mong ' + mong); });
    console.log((loi.length ? '❌ ' : '✅ ') + 'xep-bac | câu:', n, '| nghe:', D.cau.filter(c => c.kn === 'nghe').length, '· đọc:', D.cau.filter(c => c.kn === 'doc').length, '| hồ sơ thử:', Object.keys(ho).length);
  }
  loi.forEach(m => console.log('   –', m));
  tongLoi += loi.length;
}
if (dem.noi + dem.viet && (Math.abs(dem.noi - dem.viet) > 2)) { console.log('⚠ số bài Nói/Viết lệch:', JSON.stringify(dem)); tongLoi++; }
console.log('Nói:', dem.noi, '· Viết:', dem.viet, '·', tongLoi ? tongLoi + ' lỗi' : 'không có lỗi');
process.exit(tongLoi ? 1 : 0);
