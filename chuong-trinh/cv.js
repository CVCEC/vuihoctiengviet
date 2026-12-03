/* Bộ máy bài "Chương trình CVCEC" (Bậc 2–5) – Lộ trình 15+ của Vui học tiếng Việt (CVCEC duyệt 30-11-2026).
   Mỗi trang bài nạp data.js (const BAI_HOC = {…}) rồi gọi CV.chay(BAI_HOC). Khuôn trang và nút lấy từ ../trung-cap/tc.css.
   Vòng học 5 bước (gamification ít chữ, CVCEC duyệt 29-11-2026):
     1. Nghe câu mục tiêu "Mình làm được…" (nút loa)
     2. Xem mẫu (hình động 2 giây ghép câu, công thức, câu mẫu có loa)
     3. Chơi: các trò trong BAI_HOC.troChoi, mỗi trò 3–5 lượt; "Đúng rồi!" / "Thử lại nhé" + gợi ý theo loại lỗi
        loai: chon-tranh { luot: [{ chu, tu, dung, tranh: [{ bieu, ten, loi?, goiY? }] }] }
              xep-cau    { luot: [{ manh: [[chữ, vai]], tron: [thứ tự hiện] }], goiY: { 'vaiĐúng>vaiChạm' | chu | phu | khac: {vi,en} } }
              dien-tu    { luot: [{ truoc, sau, chon: [..], dung, goiY: [{vi,en}|null] }] }
     4. Sao 1–3 và quà văn hoá (bưu thiếp) – 0 sao thì Trâu Con động viên, không khen
     5. "Bài tiếp" (đạt từ 80%, tới BAI_HOC.tiep.href) hoặc "Ôn lại" (dưới 80%, kèm "Về danh sách bài": BAI_HOC.danhSach hoặc ../../#cvcec)
   Song ngữ: theo ngôn ngữ của bộ mẫu (VHNN.nn(), sự kiện "ttv-ngon-ngu" qua assets/js/song-ngu.js). Chữ hướng dẫn { vi, en }
   được vẽ với lang tương ứng; câu chữ bài học luôn tiếng Việt (lang="vi"). Đổi ngôn ngữ thì vẽ lại màn đang mở, giữ tiến độ.
   Âm thanh (quy tắc 7): TTV.phat({ tep, chu }); tep lấy từ window.AM_AI ('Kore|câu' → '../../am-ai/<mã>.mp3', do
   tools/thieu_tieng.js --gan tạo); câu chưa có tệp thì bộ mẫu tạm đọc bằng giọng máy. Danh sách câu cần đọc: CV.cauCanDoc(BAI_HOC).
   Kết quả: xong mỗi trò gọi TTV.ghiKetQua({ bai, hoatDong: mã trò, soTroChoi, diem, diemToiDa, sao, thoiGianGiay, xong, cau }).
   KHÔNG tạo khoá localStorage nào (tiến độ của bài chỉ nằm trong trang; cổng ghi kết quả vào tài khoản).
   Bàn phím (bình duyệt 01-12-2026, WCAG 2.1.1): mọi nút là <button> và nghe "click", nên Enter/Space đều dùng được;
   sau khi vẽ lại, tiêu điểm chuyển tới nút hợp lý (nút Tiếp, lựa chọn đầu tiên, hoặc tiêu đề bước). Không có kéo thả.
   Kỹ năng ở bước 5: chỉ báo kỹ năng có trò đo thật (chọn tranh, đoạn nghe = Nghe; điền từ, xếp câu = Đọc; nhiệm vụ
   nói = Nói; nhiệm vụ viết = Viết). Nghe loa không phải Nói, xếp câu không phải Viết. hoatDong gửi cổng giữ mã trò.
   Đợt C (bình duyệt N5, CVCEC duyệt 01-12-2026): mỗi trò 6–8 lượt; sau các trò là
     – Đoạn nghe (BAI_HOC.doanNghe { kieu, bieu, tinhHuong, mien?, cau: [câu], hoi: [{ hoi, en, chon, dung, goiY? }] }):
       nghe cả bài hoặc từng câu (TTV.phat), 3–4 câu hỏi chọn đáp án; lời chỉ hiện khi trả lời xong hoặc bấm "Xem lời".
       hoatDong "nghe", tính vào Nghe.
     – Một nhiệm vụ thật (BAI_HOC.nhiemVu):
       loai "noi": đóng vai { tinhHuong, y: [{vi,en}], mau: [câu], cauTruc: {vi,en} }. Ghi âm CHỈ trên máy (MediaRecorder):
         bản ghi nằm trong bộ nhớ trang, không gửi, không lưu, không nhận dạng giọng nói; đóng trang là mất. Không có micro
         thì nói thành tiếng rồi bấm "Tôi đã nói". Người học tự đánh dấu 3 tiêu chí. hoatDong "noi".
       loai "viet": { tinhHuong, y, kieu: 'cau' | 'danh-sach', soCau: [ít nhất, nhiều nhất], canDung: [{ ten:{vi,en}, tu:[…] }], mau }.
         Máy chấm hình thức trên máy (số câu/dòng, từ cần dùng, so chữ đã chuẩn hoá NFC); bài viết không lưu, không gửi.
         hoatDong "viet".
     Ngưỡng 80% tính trên các lượt trò chơi và câu hỏi đoạn nghe (đo khách quan); nhiệm vụ nói/viết hiện riêng ở bước 5.
   Đợt D (CVCEC duyệt theo bình duyệt chuyên môn, 03-12-2026) – thêm trường TUỲ CHỌN, bài Bậc 2 cũ không phải sửa:
     – dien-tu: cungDung: [chỉ số] = các lựa chọn cũng đúng (ví dụ có hay không có "đã" khi câu đã có từ chỉ thời gian);
       lựa chọn '∅' = "không cần từ" (hiện chữ UI.khongTu, câu đọc không có từ); ghiChu {vi,en} hiện sau khi đúng;
       bieu + boiCanh {vi,en}: tranh và lời tả tình huống (ai nói với ai) đặt trước câu, không đọc thành tiếng.
     – en trên mỗi lượt (chon-tranh, dien-tu, xep-cau): nghĩa tiếng Anh của câu, hiện sau khi làm xong lượt;
       doanNghe.dich [câu tiếng Anh] song song với cau; câu hỏi nghe có chonEn; nhiệm vụ nói có mauEn.
     – BAI_HOC.nutEn = true (bài Bậc 0–1 cho người lớn, tuyến Đọc – viết): ở tiếng Việt có nút "EN" bật/tắt nghĩa tiếng Anh
       (ở English luôn hiện). Trạng thái nút chỉ nằm trong bộ nhớ trang (không localStorage).
     – chon-tranh: tranh có doc: false (chữ viết sai cố ý, ví dụ "ká") thì không đưa vào danh sách câu cần đọc.
     – xep-cau: gợi ý tra theo 'vaiĐúng>vaiChạm', rồi '>vaiChạm' (ví dụ '>nhe': "nhé" đứng cuối câu).
     – mau.noi: dấu nối giữa các ô công thức (mặc định "+"); tiep.nhan {vi,en}: chữ trên nút "Bài tiếp".
   Đánh vần tên nước ngoài (CVCEC 03-12-2026: theo IPA chuẩn quốc tế) – trường TUỲ CHỌN, bài cũ không phải sửa:
     – Trong câu đọc to, chuỗi chữ cái hoa cách nhau bằng dấu phẩy (ví dụ "T, O, M") là tên chữ cái quốc tế: phat() tách
       câu, đọc chuỗi đó bằng giọng máy tiếng Anh (TTV.giong.doc(chu, { ngonNgu: 'en' })), phần tiếng Việt vẫn qua
       TTV.phat({ tep, chu }). Tên Việt vẫn đánh vần theo âm, chữ thường (lờ, a, nờ) nên không bị tách.
       cauCanDoc liệt kê từng phần tiếng Việt của câu đó (không liệt kê chuỗi chữ cái tiếng Anh).
     – ghiChu {vi,en} cũng dùng được ở lượt chon-tranh và câu hỏi đoạn nghe (hiện sau khi đúng), như dien-tu;
       mau.ghiNho {vi,en}: một dòng "Ghi nhớ" dưới Từ mới (ví dụ phiên âm IPA của tên chữ cái quốc tế). */
(function (root) {
  'use strict';
  const GIONG = 'Kore';
  const sach = t => String(t).normalize('NFC').replace(/^\s*[–—-]\s*/, '').replace(/\s+/g, ' ').trim();
  const KHONG_TU = '∅';
  // Các lựa chọn được tính là đúng ở một lượt điền từ (dung + cungDung)
  const dungDs = l => [l.dung].concat(l.cungDung || []);
  // Chuỗi tên chữ cái quốc tế trong câu tiếng Việt (đánh vần tên nước ngoài): chữ hoa đứng riêng, cách nhau bằng ", "
  const RE_EN = /(?<![\p{L}])[A-Z](?:, [A-Z])+(?![\p{L}])/gu;
  // Tách câu thành các phần [{ chu, en }]: en = true là chuỗi chữ cái đọc bằng giọng tiếng Anh
  function tachEn(t) {
    t = sach(t); const ds = []; let i = 0, m;
    RE_EN.lastIndex = 0;
    while ((m = RE_EN.exec(t))) { if (m.index > i) ds.push({ chu: t.slice(i, m.index), en: false }); ds.push({ chu: m[0], en: true }); i = m.index + m[0].length; }
    if (!ds.length) return [{ chu: t, en: false }]; // câu không có chuỗi chữ cái quốc tế: giữ nguyên
    if (i < t.length) ds.push({ chu: t.slice(i), en: false });
    return ds.map(p => ({ chu: p.en ? p.chu : sach(p.chu.replace(/^[\s,;:]+/, '').replace(/[\s,;:]+$/, '')), en: p.en })).filter(p => p.en || /[\p{L}\d]/u.test(p.chu));
  }
  // Câu đầy đủ khi điền lựa chọn k ('∅' = bỏ trống); không để khoảng trắng trước dấu câu
  const dienCau = (l, k) => sach([l.truoc, l.chon[k] === KHONG_TU ? '' : l.chon[k], l.sau].join(' ')).replace(/\s+([.,!?…;:])/g, '$1');

  // Mọi câu tiếng Việt trang có thể đọc thành tiếng (dùng cho tools/thieu_tieng.js – danh sách giọng AI của kho)
  function cauCanDoc(D) {
    const ds = [];
    const them1 = c => { if (c && /[\p{L}\d]/u.test(c) && !ds.includes(sach(c))) ds.push(sach(c)); };
    const them = c => { if (c) tachEn(c).forEach(p => { if (!p.en) them1(p.chu); }); };
    them(D.mucTieu.chu);
    D.mau.cau.forEach(c => them(c.chu));
    D.troChoi.forEach(tc => tc.luot.forEach(l => {
      if (tc.loai === 'chon-tranh') { them(l.chu); l.tranh.forEach(t => { if (t.doc !== false) them(t.ten); }); }
      else if (tc.loai === 'xep-cau') them(l.manh.map(m => m[0]).join(' '));
      else if (tc.loai === 'dien-tu') dungDs(l).forEach(k => them(dienCau(l, k)));
    }));
    if (D.doanNghe) D.doanNghe.cau.forEach(them);
    if (D.nhiemVu && D.nhiemVu.loai === 'noi') D.nhiemVu.mau.forEach(them);
    D.qua.dong.forEach(d => them(d.chu));
    return ds;
  }
  // Đếm tiếng (âm tiết) trong một đoạn chữ tiếng Việt
  const demTieng = t => sach(t).split(' ').filter(w => /[0-9A-Za-zÀ-ỹđĐ]/.test(w)).length;
  // Chuẩn hoá để so: NFC, chữ thường, bỏ dấu câu, một khoảng trắng; bọc khoảng trắng hai đầu để so cả từ
  const chuanSo = t => ' ' + String(t == null ? '' : t).normalize('NFC').toLowerCase()
    .replace(/[.,!?;:"'“”‘’()…–—\-•*/]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  const coTu = (chuan, tu) => chuan.indexOf(chuanSo(tu)) >= 0;
  // Chấm HÌNH THỨC bài viết trên máy (không chấm ý, không chấm chính tả; không lưu, không gửi bài viết).
  //   nv: { kieu: 'cau' | 'danh-sach', soCau: [min, max], canDung: [{ ten, tu: [...] }], moiDong?: { ten, tu: [...], so: true } }
  //   → { tieuChi: [{ ma, ten, dat }], so, diem, toi, dat }
  function chamViet(nv, banViet) {
    const t = String(banViet == null ? '' : banViet).normalize('NFC');
    const dong = nv.kieu === 'danh-sach'
      ? t.split(/\n+/).map(x => x.replace(/^\s*([-•*–]|\d+[.)])\s*/, '')).filter(x => demTieng(x) >= 1)
      : t.split(/[.!?…]+|\n+/).filter(x => demTieng(x) >= 2);
    const so = dong.length, [it, nhieu] = nv.soCau;
    const tieuChi = [{ ma: 'do-dai', dat: so >= it && so <= nhieu,
      ten: nv.kieu === 'danh-sach'
        ? { vi: 'Danh sách ' + it + '–' + nhieu + ' dòng (bạn viết ' + so + ')', en: 'A list of ' + it + '–' + nhieu + ' lines (you wrote ' + so + ')' }
        : { vi: 'Viết ' + it + '–' + nhieu + ' câu (bạn viết ' + so + ')', en: 'Write ' + it + '–' + nhieu + ' sentences (you wrote ' + so + ')' } }];
    if (nv.moiDong) {
      const ok = so > 0 && dong.every(d => { const c = chuanSo(d); return (nv.moiDong.so && /\d/.test(d)) || nv.moiDong.tu.some(x => coTu(c, x)); });
      tieuChi.push({ ma: 'moi-dong', dat: ok, ten: nv.moiDong.ten });
    }
    const c = chuanSo(t);
    (nv.canDung || []).forEach((x, i) => tieuChi.push({ ma: 'can-' + (i + 1), dat: x.tu.some(w => coTu(c, w)), ten: x.ten }));
    const diem = tieuChi.filter(x => x.dat).length;
    return { tieuChi, so, diem, toi: tieuChi.length, dat: diem === tieuChi.length };
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { cauCanDoc, GIONG, sach, chamViet, demTieng, dungDs, dienCau, KHONG_TU, tachEn }; return; }

  const doc = root.document;
  const nfc = s => String(s == null ? '' : s).normalize('NFC');
  const nn = () => { try { if (root.VHNN) return VHNN.nn(); if (root.TTV && TTV.ngonNgu) return TTV.ngonNgu() === 'en' ? 'en' : 'vi'; } catch (e) {} return 'vi'; };
  const tx = o => (o && typeof o === 'object') ? (nn() === 'en' ? o.en : o.vi) : o;
  // Nghĩa tiếng Anh của câu bài học: luôn hiện ở English; ở tiếng Việt chỉ hiện khi bài có nút EN và người học bật
  let moEn = false;
  const enHien = () => nn() === 'en' || moEn;
  // phần tử chữ hướng dẫn: { vi, en } → chữ theo ngôn ngữ, gắn lang để bộ song ngữ không dịch lại
  function $(tag, cls, chu) {
    const e = doc.createElement(tag); if (cls) e.className = cls;
    if (chu != null) { e.textContent = tx(chu); e.lang = (chu && typeof chu === 'object') ? nn() : 'vi'; }
    return e;
  }
  const VI = (tag, cls, chu) => { const e = $(tag, cls); e.textContent = nfc(chu); e.lang = 'vi'; return e; };
  const CONG = 'https://vietclass.cvcec.org';
  let daTuongTac = false, giuK = null; // giuK: nút vừa bấm có data-k – giữ tiêu điểm ở đó sau khi vẽ lại (bật/tắt, kiểm tra) // người học đã bấm trong bài: từ đó mới chuyển tiêu điểm sau khi vẽ lại
  const UI = {
    loa: { vi: 'Nghe', en: 'Listen' }, loaViet: { vi: 'Nghe', en: 'Listen to the Vietnamese sentence' }, tiep: { vi: 'Tiếp →', en: 'Next →' }, batDau: { vi: 'Bắt đầu →', en: 'Start →' },
    dung: { vi: 'Đúng rồi!', en: 'Correct!' }, sai: { vi: 'Thử lại nhé', en: 'Try again' },
    b1: { vi: 'Nghe câu mục tiêu.', en: 'Listen to the goal.' },
    b2: { vi: 'Xem mẫu, nghe và nói theo.', en: 'Watch, listen, say it.' },
    b4: { vi: 'Sao và quà của bạn', en: 'Your stars and gift' },
    b5: { vi: 'Học tiếp hay ôn lại?', en: 'Next lesson or review?' },
    xemLai: { vi: '▶ Xem lại', en: '▶ Replay' }, choi: { vi: 'Chơi →', en: 'Play →' },
    huongDan: { vi: 'Hướng dẫn trò chơi', en: 'How to play' },
    buoc: { vi: 'Bước', en: 'Step' }, tro: { vi: 'Phần', en: 'Part' }, luot: { vi: 'Lượt', en: 'Turn' },
    baiTiep: { vi: 'Bài tiếp →', en: 'Next lesson →' }, onLai: { vi: '↻ Ôn lại', en: '↻ Review' },
    veDs: { vi: 'Về danh sách bài', en: 'Back to the lesson list' },
    buuThiep: { vi: 'Bưu thiếp', en: 'Postcard' }, mucTieu: { vi: 'Tôi làm được…', en: 'I can…' },
    ngheLaiGoiY: { vi: 'Nghe lại câu có ý này.', en: 'Listen again for this part.' },
    khen3: { vi: 'Rất tốt!', en: 'Excellent!' }, khen2: { vi: 'Tốt lắm!', en: 'Well done!' }, khen1: { vi: 'Cố lên, bạn đã bắt đầu!', en: 'Keep going – you have made a start!' },
    dongVien: { vi: 'Không sao. Mình cùng ôn lại nhé!', en: 'That’s OK. Let’s review together!' },
    datNguong: { vi: 'Bạn đã đạt ngưỡng 80%.', en: 'You reached the 80% mark.' },
    chuaNguong: { vi: 'Chưa tới 80%: ôn lại một lần nhé.', en: 'Below 80%: review once more.' },
    tuMoi: { vi: 'Từ mới', en: 'New words' },
    ghiNho: { vi: 'Ghi nhớ', en: 'Remember' },
    // Đợt C: đoạn nghe
    ngheLenh: { vi: 'Nghe rồi trả lời.', en: 'Listen, then answer.' },
    cau: { vi: 'Câu', en: 'Question' },
    ngheCa: { vi: '▶ Nghe cả bài', en: '▶ Play all' }, dungPhat: { vi: '■ Dừng', en: '■ Stop' },
    ngheCau: { vi: 'Nghe câu', en: 'Play sentence' }, tungCau: { vi: 'Từng câu:', en: 'One by one:' },
    xemLoi: { vi: 'Xem lời', en: 'Show text' }, anLoi: { vi: 'Ẩn lời', en: 'Hide text' }, loi: { vi: 'Lời đoạn nghe', en: 'Transcript' },
    // Đợt C: nhiệm vụ nói
    noiLenh: { vi: 'Đóng vai và nói.', en: 'Role-play and speak.' },
    tinhHuong: { vi: 'Tình huống', en: 'Situation' }, yCanNoi: { vi: 'Cần nói', en: 'Say' }, yCanViet: { vi: 'Cần viết', en: 'Write' },
    cauMau: { vi: 'Câu mẫu', en: 'Model' }, ngheMau: { vi: '▶ Nghe mẫu', en: '▶ Play model' },
    ghiAm: { vi: '● Ghi âm', en: '● Record' }, dungGhi: { vi: '■ Dừng ghi', en: '■ Stop' }, ghiLai: { vi: '● Ghi lại', en: '● Record again' },
    ngheToi: { vi: '▶ Nghe bản của tôi', en: '▶ Play mine' },
    dangGhi: { vi: 'Đang ghi âm…', en: 'Recording…' },
    riengTu: { vi: 'Bản ghi chỉ nằm trên máy này: không gửi đi, không lưu, không chuyển thành chữ. Đóng trang là mất.',
      en: 'The recording stays on this device only: not sent, not saved, not turned into text. Closing the page deletes it.' },
    khongMic: { vi: 'Không dùng được micro. Bạn nói thành tiếng nhé.', en: 'The microphone is not available. Just speak aloud.' },
    daNoi: { vi: '✓ Tôi đã nói (không ghi âm)', en: '✓ I said it (no recording)' },
    tuDanhGia: { vi: 'Tự đánh dấu', en: 'Check yourself' },
    tcNoi: [
      { vi: 'Tôi nói đủ các ý', en: 'I said every point' },
      { vi: 'Tôi dùng được mẫu câu của bài', en: 'I used the lesson pattern' },
      { vi: 'Tôi nói rõ, gần giống bản mẫu', en: 'I spoke clearly, close to the model' }
    ],
    xong: { vi: 'Xong ✓', en: 'Done ✓' },
    // Đợt C: nhiệm vụ viết
    vietLenh: { vi: 'Viết theo tình huống.', en: 'Write for the situation.' },
    oViet: { vi: 'Bài viết của bạn', en: 'Your writing' },
    canDung: { vi: 'Cần dùng', en: 'Use' },
    kiemTra: { vi: 'Kiểm tra', en: 'Check' }, xemMau: { vi: 'Xem bài mẫu', en: 'Show model' }, anMau: { vi: 'Ẩn bài mẫu', en: 'Hide model' },
    baiMau: { vi: 'Bài mẫu', en: 'Model' },
    hinhThuc: { vi: 'Máy chỉ chấm hình thức (độ dài, từ cần dùng), chưa chấm ý và chính tả. Bài viết không được lưu hay gửi đi.',
      en: 'The computer checks form only (length, required words), not meaning or spelling. Your writing is not saved or sent.' },
    datHT: { vi: 'Đạt hình thức. So với bài mẫu nhé!', en: 'Form OK. Compare with the model!' },
    chuaHT: { vi: 'Chưa đạt: sửa dòng có ✗ rồi kiểm tra lại.', en: 'Not yet: fix the ✗ lines and check again.' },
    vietTiep: { vi: 'Tiếp →', en: 'Next →' },
    tuDG: { vi: 'tự đánh giá', en: 'self-check' }, ht: { vi: 'hình thức', en: 'form' },
    // Đợt D
    khongTu: { vi: '(không cần từ)', en: '(no word needed)' },
    nutEn: { vi: 'EN', en: 'EN' }, nutEnNhan: { vi: 'Hiện nghĩa tiếng Anh', en: 'Show English meaning' }
  };
  const KY_NANG = { nghe: { vi: 'Nghe', en: 'Listening', bieu: '🎧' }, noi: { vi: 'Nói', en: 'Speaking', bieu: '🗣️' }, doc: { vi: 'Đọc', en: 'Reading', bieu: '📖' }, viet: { vi: 'Viết', en: 'Writing', bieu: '✍️' } };
  // trò nào đo kỹ năng nào (để vẽ tiến độ kỹ năng ở bước 5). Xếp câu từ mảnh có sẵn là đọc hiểu trật tự câu, không phải viết.
  const KY_NANG_TRO = { 'chon-tranh': 'nghe', 'xep-cau': 'doc', 'dien-tu': 'doc', 'doan-nghe': 'nghe', 'nv-noi': 'noi', 'nv-viet': 'viet' };
  const laNV = tc => /^nv-/.test(tc.loai);

  let B = null, app = null, S = null, HD = [];
  // Hoạt động ở bước 3: các trò, rồi đoạn nghe, rồi nhiệm vụ nói/viết (Đợt C)
  function taoHD(D) {
    const ds = D.troChoi.slice();
    if (D.doanNghe) ds.push({ ma: 'nghe', loai: 'doan-nghe', soTay: 'do-vui', mang: 'nghe-hieu', lenh: UI.ngheLenh, luot: D.doanNghe.hoi, doan: D.doanNghe });
    if (D.nhiemVu) ds.push({ ma: D.nhiemVu.loai, loai: 'nv-' + D.nhiemVu.loai, soTay: D.nhiemVu.loai === 'noi' ? 'luyen-noi' : 'viet', mang: D.nhiemVu.loai,
      lenh: D.nhiemVu.loai === 'noi' ? UI.noiLenh : UI.vietLenh, luot: [{}], nv: D.nhiemVu });
    return ds;
  }
  // Kỹ năng bài thật sự đo (theo thứ tự Nghe, Nói, Đọc, Viết)
  const kyNangCua = t => KY_NANG_TRO[t.loai] || KY_NANG_TRO[t.ma];
  const kyNangDo = () => Object.keys(KY_NANG).filter(k => HD.some(t => kyNangCua(t) === k));

  function moi() {
    return { buoc: 1, tro: 0, luot: 0, dongLuot: null, diem: [], cau: [], batDauTro: Date.now(), daGui: {}, xemLoi: false, nv: moiNV() };
  }
  // Trạng thái nhiệm vụ nói/viết – chỉ trong bộ nhớ trang (không localStorage, không gửi bản ghi hay bài viết)
  function moiNV() { return { mic: 'cho', url: null, daNoi: false, tc: [false, false, false], banViet: '', kq: null, xemMau: false, xong: false }; }
  function trangThaiLuot() {
    if (!S.dongLuot) S.dongLuot = { sai: [], xong: false, da: [], ph: null, lanDau: true };
    return S.dongLuot;
  }

  /* ---------- âm thanh ---------- */
  function tepCua(chu) { const m = root.AM_AI; return m ? m[GIONG + '|' + sach(chu)] || null : null; }
  function phat1(chu) {
    try { if (root.TTV && TTV.phat) return TTV.phat({ tep: tepCua(chu), chu: sach(chu) }); if (root.TTV && TTV.giong) return TTV.giong.doc(sach(chu)); } catch (e) {}
  }
  function phatEn(chu) {
    try { if (root.TTV && TTV.giong && TTV.giong.doc) return TTV.giong.doc(chu, { ngonNgu: 'en' }); } catch (e) {}
  }
  let luotPhat = 0;
  function phat(chu, nut) {
    if (nut) { nut.classList.add('dang'); setTimeout(() => nut.classList.remove('dang'), 1200); }
    const id = ++luotPhat;
    const phan = tachEn(chu);
    if (!phan.some(p => p.en)) return phat1(chu);
    // Câu có đánh vần tên nước ngoài: đọc lần lượt từng phần; lượt phát mới (hoặc bấm dừng) thì thôi
    return (async () => {
      for (const p of phan) {
        if (id !== luotPhat) return;
        try { await (p.en ? phatEn(p.chu) : phat1(p.chu)); } catch (e) {}
      }
    })();
  }
  function nutLoa(chu, lon) {
    const b = $('button', 'tc-loa cv-loa' + (lon ? ' lon' : ''));
    b.type = 'button'; b.textContent = lon ? '🔊' : '🔊'; b.setAttribute('aria-label', nn() === 'en' ? tx(UI.loaViet) : tx(UI.loa) + ': ' + sach(chu)); b.lang = nn(); // EN: nhãn tiếng Anh, không chèn câu Việt
    b.addEventListener('click', () => phat(chu, b));
    return b;
  }

  /* ---------- khung chung ---------- */
  function khung(tieuDe) {
    app.textContent = '';
    const dau = $('header', 'cv-dau');
    const nhan = $('p', 'tc-bac', B.nhan); dau.append(nhan);
    const h = VI('h1', 'cv-ten', B.ten); dau.append(h);
    if (enHien()) dau.append($('p', 'cv-ten-en', { vi: B.tenEn, en: B.tenEn }));
    if (B.nutEn && nn() !== 'en') {
      const en = $('button', 'tc-en cv-nut-en', UI.nutEn); en.type = 'button'; en.dataset.k = 'nut-en';
      en.setAttribute('aria-pressed', String(moEn)); en.setAttribute('aria-label', tx(UI.nutEnNhan)); en.lang = 'en';
      en.addEventListener('click', () => { moEn = !moEn; ve(); });
      dau.append(en);
    }
    const ds = $('ol', 'cv-buoc'); ds.setAttribute('aria-label', tx(UI.buoc) + ' ' + S.buoc + '/5'); ds.lang = nn();
    for (let i = 1; i <= 5; i++) { const li = $('li', i < S.buoc ? 'xong' : i === S.buoc ? 'dang' : ''); li.textContent = i; if (i === S.buoc) li.setAttribute('aria-current', 'step'); ds.append(li); }
    dau.append(ds);
    app.append(dau);
    const the = $('section', 'tc-the-phan cv-man');
    const tt = $('div', 'cv-tieu-de');
    const h2 = $('h2', 'cv-lenh', tieuDe); h2.tabIndex = -1; tt.append(h2);
    the.append(tt);
    app.append(the);
    return { the, tt };
  }
  // Dòng nghĩa tiếng Anh của câu bài học (lang="en")
  function dichEn(en, cls) { const p = $('p', 'cv-dich' + (cls ? ' ' + cls : ''), { vi: en, en }); p.lang = 'en'; return p; }
  function dichSauLuot(the, l, st) { if (st.xong && l.en && enHien()) the.append(dichEn(l.en, 'cv-dich-luot')); }
  function nutChinh(chu, fn, cls) {
    const b = $('button', 'tc-nut chinh ' + (cls || ''), chu); b.type = 'button';
    b.addEventListener('click', fn); return b;
  }
  // Sau khi vẽ lại: đưa tiêu điểm tới chỗ người học cần bấm tiếp (bàn phím, trình đọc màn hình).
  //   moi = true (sang bước mới / trò mới): tiêu đề bước; còn lại: nút Tiếp, rồi lựa chọn đầu tiên còn bấm được.
  //   moi = 'giu' (đổi ngôn ngữ từ thanh của bộ mẫu): không chuyển tiêu điểm.
  function datTieuDiem(moi) {
    if (!daTuongTac || !app || moi === 'giu') return;
    const giu = !moi && giuK ? app.querySelector('[data-k="' + giuK + '"]') : null;
    const el = giu || (!moi && (app.querySelector('.cv-tiep') ||
      app.querySelector('.cv-tranh button:not(:disabled), .cv-nguon button:not(:disabled), .cv-chon button:not(:disabled), .cv-da-noi'))) ||
      app.querySelector('.cv-lenh');
    if (el) { try { el.focus({ preventScroll: !!moi }); } catch (e) { el.focus(); } }
  }
  function ve(moi) {
    if (!B) return;
    ({ 1: veB1, 2: veB2, 3: veB3, 4: veB4, 5: veB5 })[S.buoc]();
    datTieuDiem(moi);
  }
  function sang(buoc) { dungNghe(); S.buoc = buoc; S.dongLuot = null; ve(true); try { root.scrollTo({ top: 0 }); } catch (e) {} }
  // Nút "?" mở thẻ hướng dẫn của trò trong Guide book của cổng (không mở lồng cả cổng trong khung).
  //   Có bộ mẫu mới: TTV.moHuongDan(the). Bộ mẫu cũ, trong khung: tự gửi {loai:"cvcec-mo-so-tay", the} cho cổng.
  //   Ngoài khung: chuyển tới Guide book cùng tab. href giữ làm đường dự phòng khi không chạy JS.
  function moHuongDan(the) {
    the = /^[a-z0-9-]{1,40}$/.test(String(the || '')) ? String(the) : '';
    try { if (root.TTV && typeof TTV.moHuongDan === 'function') { TTV.moHuongDan(the); return; } } catch (e) {}
    let trongKhung = true;
    try { trongKhung = root.self !== root.top; } catch (e) {}
    if (trongKhung) { try { root.parent.postMessage({ loai: 'cvcec-mo-so-tay', the }, CONG); } catch (e) {} return; }
    root.location.href = CONG + '/guide-book/' + (the ? '#' + the : '');
  }

  /* ---------- 1. Nghe câu mục tiêu ---------- */
  function veB1() {
    const { the } = khung(UI.b1);
    const o = $('div', 'cv-muc-tieu');
    o.append(nutLoa(B.mucTieu.chu, true));
    const c = $('div', 'cv-muc-tieu-chu');
    c.append($('p', 'cv-nho', UI.mucTieu), VI('p', 'cv-cau-lon', B.mucTieu.chu));
    if (enHien()) c.append(dichEn(B.mucTieu.en));
    o.append(c); the.append(o);
    const kn = $('ul', 'cv-ky-nang');
    kyNangDo().forEach(k => { const li = $('li', '', { vi: KY_NANG[k].bieu + ' ' + KY_NANG[k].vi, en: KY_NANG[k].bieu + ' ' + KY_NANG[k].en }); kn.append(li); });
    the.append(kn);
    the.append(nutChinh(UI.batDau, () => sang(2)));
  }

  /* ---------- 2. Xem mẫu ---------- */
  function veB2() {
    const { the } = khung(UI.b2);
    const hd = $('div', 'cv-hinh-dong'); hd.setAttribute('aria-hidden', 'true');
    const n = B.mau.hinhDong.length;
    B.mau.hinhDong.forEach((m, i) => { const s = VI('span', 'cv-manh' + (i === 1 ? ' nhan' : ''), m); s.style.animationDelay = (i * 2 / n).toFixed(2) + 's'; hd.append(s); });
    the.append(hd);
    const lai = $('button', 'tc-nut cv-nut-phu', UI.xemLai); lai.type = 'button';
    lai.addEventListener('click', () => { hd.classList.remove('chay'); void hd.offsetWidth; hd.classList.add('chay'); });
    hd.classList.add('chay');
    const ct = $('div', 'cv-cong-thuc');
    B.mau.congThuc.forEach((p, i) => {
      if (i) ct.append($('span', 'cv-cong', { vi: B.mau.noi || '+', en: B.mau.noi || '+' }));
      ct.append(typeof p.chu === 'string' ? VI('span', 'cv-o' + (p.nhan ? ' nhan' : ''), p.chu) : $('span', 'cv-o', p.chu));
    });
    the.append(ct, lai);
    const ul = $('ul', 'cv-mau');
    B.mau.cau.forEach(c => {
      const li = $('li'); li.append(nutLoa(c.chu));
      const d = $('div'); d.append(VI('p', 'cv-cau', c.chu));
      if (enHien()) d.append(dichEn(c.en));
      li.append(d); ul.append(li);
    });
    the.append(ul);
    if (B.mau.tuMoi && B.mau.tuMoi.length) {
      const tm = $('p', 'cv-tu-moi');
      tm.append($('span', 'cv-nho', UI.tuMoi), doc.createTextNode(' '));
      B.mau.tuMoi.forEach((t, i) => {
        if (i) tm.append(doc.createTextNode(' / '));
        tm.append(VI('b', '', t.chu), doc.createTextNode(' ('), $('span', '', t.nhan), doc.createTextNode(')'));
      });
      const en = B.mau.tuMoi.map(t => t.en).filter(Boolean)[0];
      if (enHien() && en) tm.append(doc.createTextNode(' = '), $('span', '', { vi: en, en }));
      the.append(tm);
    }
    if (B.mau.ghiNho) { const gn = $('p', 'cv-tu-moi cv-ghi-nho'); gn.append($('span', 'cv-nho', UI.ghiNho), doc.createTextNode(' '), $('span', '', B.mau.ghiNho)); the.append(gn); }
    the.append(nutChinh(UI.choi, () => { S.tro = 0; S.luot = 0; S.batDauTro = Date.now(); sang(3); }));
  }

  /* ---------- 3. Chơi ---------- */
  function veB3() {
    const tc = HD[S.tro], l = tc.luot[S.luot], st = trangThaiLuot();
    const { the, tt } = khung(tc.lenh);
    const hoi = $('a', 'tc-nut cv-hoi', { vi: '?', en: '?' });
    hoi.href = CONG + '/guide-book/#' + tc.soTay; hoi.setAttribute('aria-label', tx(UI.huongDan)); hoi.lang = nn();
    hoi.setAttribute('role', 'button');
    hoi.addEventListener('click', e => { e.preventDefault(); moHuongDan(tc.soTay); });
    hoi.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); moHuongDan(tc.soTay); } });
    tt.append(hoi);
    const tien = $('p', 'cv-tien-do');
    tien.textContent = tx(UI.tro) + ' ' + (S.tro + 1) + '/' + HD.length + (laNV(tc) ? '' : ' · ' + tx(tc.loai === 'doan-nghe' ? UI.cau : UI.luot) + ' ' + (S.luot + 1) + '/' + tc.luot.length); tien.lang = nn();
    the.append(tien);
    if (laNV(tc)) { (tc.loai === 'nv-noi' ? veNoi : veViet)(tc, tc.nv, the); return; }
    const ph = $('p', 'tc-ph cv-ph'); ph.setAttribute('role', 'status');
    ({ 'chon-tranh': veChonTranh, 'xep-cau': veXepCau, 'dien-tu': veDienTu, 'doan-nghe': veDoanNghe })[tc.loai](tc, l, st, the, ph);
    the.append(ph);
    if (st.ph) hienPh(ph, st.ph);
    if (st.xong) the.append(nutChinh(UI.tiep, luotTiep, 'cv-tiep'));
  }
  function hienPh(ph, p) {
    ph.textContent = ''; ph.className = 'tc-ph cv-ph ' + (p.dung ? 'dung' : 'sai');
    ph.append($('b', '', p.dung ? UI.dung : UI.sai));
    if (p.goiY) { ph.append(' '); ph.append($('span', 'cv-goi-y', p.goiY)); }
  }
  function ghiLuot(tc, l, dung, loi) {
    const st = trangThaiLuot();
    if (st.lanDau) {
      st.lanDau = false;
      S.cau.push({ tro: tc.ma, ma: tc.ma + '-' + (S.luot + 1), tu: l.tu || (l.chon ? l.chon[l.dung] : l.manh.map(m => m[0]).join(' ')), dung, mang: tc.mang, loi: dung ? undefined : loi });
      if (S.cau.length > 120) S.cau.shift();
      if (dung) S.diem[S.tro] = (S.diem[S.tro] || 0) + 1;
    }
  }
  function xongLuot(ph, goiY) {
    const st = trangThaiLuot(); st.xong = true; st.ph = { dung: true, goiY: goiY || null }; ve();
  }
  function saiLuot(goiY) { const st = trangThaiLuot(); st.ph = { dung: false, goiY }; ve(); }

  function veChonTranh(tc, l, st, the) {
    const nghe = nutLoa(l.chu, true); nghe.classList.add('cv-nghe-to');
    const hang = $('div', 'cv-nghe-hang'); hang.append(nghe);
    if (st.xong) hang.append(VI('p', 'cv-cau-lon', l.chu));
    the.append(hang);
    dichSauLuot(the, l, st);
    const g = $('div', 'cv-tranh');
    l.tranh.forEach((t, k) => {
      const b = $('button', 'cv-o-tranh'); b.type = 'button';
      const bieu = $('span', 'cv-bieu'); bieu.textContent = t.bieu; bieu.setAttribute('aria-hidden', 'true');
      b.append(bieu, VI('span', 'cv-ten-tranh', t.ten));
      if (st.sai.includes(k)) { b.classList.add('sai'); b.disabled = true; }
      if (st.xong) { b.disabled = true; if (k === l.dung) b.classList.add('dung'); }
      b.addEventListener('click', () => {
        if (b.disabled) return;
        if (k === l.dung) { ghiLuot(tc, l, true); phat(l.chu); xongLuot(null, l.ghiChu || null); }
        else { ghiLuot(tc, l, false, t.loi || 'nghia'); st.sai.push(k); saiLuot(t.goiY); }
      });
      g.append(b);
    });
    the.append(g);
  }

  function veXepCau(tc, l, st, the) {
    const dich = $('div', 'cv-dich-cau'); dich.lang = 'vi';
    st.da.forEach(k => dich.append(VI('span', 'cv-manh dat', l.manh[k][0])));
    if (!st.da.length) dich.classList.add('trong');
    the.append(dich);
    if (st.xong) { const h = $('div', 'cv-nghe-hang'); h.append(nutLoa(l.manh.map(m => m[0]).join(' '))); the.append(h); }
    dichSauLuot(the, l, st);
    const nguon = $('div', 'cv-nguon');
    (l.tron || l.manh.map((m, k) => k)).forEach(k => {
      if (st.da.includes(k)) return;
      const b = VI('button', 'cv-manh chon', l.manh[k][0]); b.type = 'button';
      b.addEventListener('click', () => {
        const can = st.da.length;
        if (k === can) {
          st.da.push(k);
          if (st.da.length === l.manh.length) { if (st.lanDau) ghiLuot(tc, l, true); phat(l.manh.map(m => m[0]).join(' ')); xongLuot(); }
          else { st.ph = null; ve(); }
        } else {
          const e = l.manh[can][1], t = l.manh[k][1];
          const khoa = tc.goiY[e + '>' + t] ? e + '>' + t : tc.goiY['>' + t] ? '>' + t : e === 'chu' ? 'chu' : (e === 'phu' || t === 'phu') ? 'phu' : 'khac';
          ghiLuot(tc, l, false, 'trat-tu');
          saiLuot(tc.goiY[khoa]);
        }
      });
      nguon.append(b);
    });
    the.append(nguon);
  }

  function veDienTu(tc, l, st, the) {
    const dsDung = dungDs(l);
    if (l.bieu || l.boiCanh) {
      const bc = $('p', 'cv-boi-canh');
      if (l.bieu) { const b = $('span', 'cv-boi-bieu'); b.textContent = l.bieu; b.setAttribute('aria-hidden', 'true'); bc.append(b); }
      if (l.boiCanh) bc.append($('span', '', l.boiCanh));
      the.append(bc);
    }
    const k0 = st.xong ? (st.chonK != null ? st.chonK : l.dung) : null;
    const p = $('p', 'cv-cau-dien'); p.lang = 'vi';
    const sau = nfc(l.sau), dinh = /^[.,!?…;:]/.test(sau) ? '' : ' ';
    const chiDau = l.chon.every(c => /^[.,!?…;:]$/.test(c)); // lượt chọn dấu câu: không cách trước dấu
    p.append(doc.createTextNode(nfc(l.truoc) + (chiDau ? '' : ' ')));
    const o = $('span', 'cv-cho-trong' + (st.xong ? ' dien' : ''));
    if (st.xong && l.chon[k0] === KHONG_TU) { o.textContent = '—'; o.classList.add('bo-trong'); o.setAttribute('aria-label', tx(UI.khongTu)); }
    else o.textContent = st.xong ? l.chon[k0] : '……';
    p.append(o);
    p.append(doc.createTextNode(dinh + sau));
    the.append(p);
    if (st.xong) { const h = $('div', 'cv-nghe-hang'); h.append(nutLoa(dienCau(l, k0))); the.append(h); }
    dichSauLuot(the, l, st);
    const g = $('div', 'cv-chon' + (l.chon.length === 4 ? ' bon' : ''));
    l.chon.forEach((c, k) => {
      const b = c === KHONG_TU ? $('button', 'tc-nut cv-o-chu cv-khong-tu', UI.khongTu) : VI('button', 'tc-nut cv-o-chu', c); b.type = 'button';
      if (st.sai.includes(k)) { b.classList.add('sai'); b.disabled = true; }
      if (st.xong) { b.disabled = true; if (k === k0) b.classList.add('dung'); }
      b.addEventListener('click', () => {
        if (b.disabled) return;
        if (dsDung.includes(k)) { ghiLuot(tc, l, true); st.chonK = k; phat(dienCau(l, k)); xongLuot(null, l.ghiChu || null); }
        else { ghiLuot(tc, l, false, 'nghia'); st.sai.push(k); saiLuot((l.goiY || [])[k] || null); }
      });
      g.append(b);
    });
    the.append(g);
  }


  /* ---------- Đoạn nghe (Đợt C) ---------- */
  let phienNghe = 0, dangNghe = false;
  function dungNghe() {
    if (!dangNghe) return;
    phienNghe++; luotPhat++; dangNghe = false;
    try { if (root.TTV && TTV.giong && TTV.giong.dung) TTV.giong.dung(); } catch (e) {}
  }
  async function ngheCaBai(cau, nut, nhan) {
    nhan = nhan || UI.ngheCa;
    if (dangNghe) { dungNghe(); nut.textContent = tx(nhan); return; }
    const id = ++phienNghe; dangNghe = true; nut.textContent = tx(UI.dungPhat);
    for (const c of cau) {
      if (id !== phienNghe) return;
      try { await phat(c); } catch (e) {}
      await new Promise(r => setTimeout(r, 250));
    }
    if (id === phienNghe) { dangNghe = false; if (nut.isConnected) nut.textContent = tx(nhan); }
  }
  function veDoanNghe(tc, l, st, the) {
    const dn = tc.doan, cuoi = S.luot === tc.luot.length - 1 && st.xong;
    const hop = $('div', 'cv-doan-nghe');
    const dau = $('p', 'cv-kieu');
    const bieu = $('span', 'cv-kieu-bieu'); bieu.textContent = dn.bieu || '🎧'; bieu.setAttribute('aria-hidden', 'true');
    dau.append(bieu, $('b', '', dn.kieu));
    hop.append(dau, $('p', 'cv-tinh-huong', dn.tinhHuong));
    if (dn.mien) hop.append($('p', 'cv-mien', dn.mien));
    const ca = $('button', 'tc-nut chinh cv-nghe-ca', dangNghe ? UI.dungPhat : UI.ngheCa); ca.type = 'button';
    ca.addEventListener('click', () => ngheCaBai(dn.cau, ca));
    hop.append(ca);
    const tung = $('div', 'cv-tung-cau'); tung.append($('span', 'cv-nho', UI.tungCau));
    dn.cau.forEach((c, i) => {
      const b = $('button', 'tc-loa cv-so-cau'); b.type = 'button'; b.textContent = String(i + 1);
      b.setAttribute('aria-label', tx(UI.ngheCau) + ' ' + (i + 1)); b.lang = nn();
      b.addEventListener('click', () => { dungNghe(); ca.textContent = tx(UI.ngheCa); phat(c, b); });
      tung.append(b);
    });
    hop.append(tung);
    const hien = S.xemLoi || cuoi;
    if (!cuoi) {
      const xl = $('button', 'tc-nut cv-nut-phu cv-xem-loi', S.xemLoi ? UI.anLoi : UI.xemLoi); xl.type = 'button';
      xl.setAttribute('aria-expanded', String(!!S.xemLoi)); xl.dataset.k = 'xem-loi';
      xl.addEventListener('click', () => { S.xemLoi = !S.xemLoi; ve(); });
      hop.append(xl);
    }
    if (hien) {
      const loi = $('div', 'cv-loi-nghe'); loi.append($('p', 'cv-nho', UI.loi));
      const ol = $('ol'); ol.lang = 'vi';
      dn.cau.forEach((c, i) => { const li = VI('li', '', c); if (dn.dich && dn.dich[i] && enHien()) li.append(dichEn(dn.dich[i])); ol.append(li); });
      loi.append(ol); hop.append(loi);
    }
    the.append(hop);
    // câu hỏi hiện tại
    const hoi = $('div', 'cv-hoi-nghe');
    hoi.append(VI('p', 'cv-cau-hoi', l.hoi));
    if (enHien() && l.en) hoi.append(dichEn(l.en));
    the.append(hoi);
    const g = $('div', 'cv-chon cv-chon-nghe');
    l.chon.forEach((c, k) => {
      const b = VI('button', 'tc-nut cv-o-chu', c); b.type = 'button';
      if (l.chonEn && l.chonEn[k] && enHien()) { const d = $('span', 'cv-dich cv-dich-nho', { vi: l.chonEn[k], en: l.chonEn[k] }); d.lang = 'en'; b.append(d); }
      if (st.sai.includes(k)) { b.classList.add('sai'); b.disabled = true; }
      if (st.xong) { b.disabled = true; if (k === l.dung) b.classList.add('dung'); }
      b.addEventListener('click', () => {
        if (b.disabled) return;
        if (k === l.dung) { ghiLuot(tc, l, true); xongLuot(null, l.ghiChu || null); }
        else { ghiLuot(tc, l, false, 'nghia'); st.sai.push(k); saiLuot((l.goiY || [])[k] || UI.ngheLaiGoiY); }
      });
      g.append(b);
    });
    the.append(g);
  }

  /* ---------- Nhiệm vụ nói (Đợt C): ghi âm chỉ trên máy, tự đánh giá ---------- */
  let ghi = null; // { mr, stream, khuc }
  function boBanGhi() { try { if (S && S.nv.url) URL.revokeObjectURL(S.nv.url); } catch (e) {} if (S) S.nv.url = null; }
  function dungGhi(huy) {
    if (!ghi) return;
    const g = ghi; ghi = null;
    if (huy) g.huy = true;
    try { if (g.mr.state !== 'inactive') g.mr.stop(); } catch (e) {}
    try { g.stream.getTracks().forEach(t => t.stop()); } catch (e) {}
  }
  const coMic = () => !!(root.navigator && navigator.mediaDevices && navigator.mediaDevices.getUserMedia && root.MediaRecorder);
  async function batDauGhi() {
    const nv = S.nv;
    if (!coMic()) { nv.mic = 'khong'; ve(); return; }
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
    catch (e) { nv.mic = 'khong'; ve(); return; }
    let mr;
    try { mr = new MediaRecorder(stream); } catch (e) { try { stream.getTracks().forEach(t => t.stop()); } catch (x) {} nv.mic = 'khong'; ve(); return; }
    const g = { mr, stream, khuc: [] }; ghi = g;
    mr.ondataavailable = e => { if (e.data && e.data.size) g.khuc.push(e.data); };
    mr.onstop = () => {
      try { stream.getTracks().forEach(t => t.stop()); } catch (e) {}
      if (g.huy) return;
      boBanGhi();
      // chỉ trong bộ nhớ trang: Blob + URL tạm; không tải lên, không lưu vào máy
      try { const blob = new Blob(g.khuc, { type: (g.khuc[0] && g.khuc[0].type) || mr.mimeType || 'audio/webm' }); S.nv.url = URL.createObjectURL(blob); } catch (e) {}
      S.nv.mic = 'xong'; ve();
    };
    nv.mic = 'dang'; mr.start(); ve();
  }
  let amToi = null;
  function ngheBanToi() {
    if (!S.nv.url) return;
    try { if (root.TTV && TTV.giong && TTV.giong.dung) TTV.giong.dung(); } catch (e) {}
    try { if (amToi) amToi.pause(); amToi = new Audio(S.nv.url); const p = amToi.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
  }
  function khoiTinhHuong(nv, the, yNhan) {
    const th = $('div', 'cv-tinh');
    th.append($('p', 'cv-nho', UI.tinhHuong), $('p', 'cv-tinh-huong', nv.tinhHuong));
    const ul = $('ul', 'cv-y'); ul.setAttribute('aria-label', tx(yNhan));
    nv.y.forEach(y => ul.append($('li', '', y)));
    th.append($('p', 'cv-nho', yNhan), ul);
    if (nv.cauTruc) th.append($('p', 'cv-cau-truc', nv.cauTruc));
    the.append(th);
  }
  function veNoi(tc, nv, the) {
    const st = S.nv;
    khoiTinhHuong(nv, the, UI.yCanNoi);
    // câu mẫu (nghe được) – đặt trong <details> để người học thử nói trước rồi mới nghe mẫu
    const mau = $('div', 'cv-mau-noi');
    const hang = $('div', 'cv-hang-nut');
    hang.append($('span', 'cv-nho', UI.cauMau));
    const nm = $('button', 'tc-nut cv-nut-phu cv-nghe-mau', dangNghe ? UI.dungPhat : UI.ngheMau); nm.type = 'button';
    nm.addEventListener('click', () => { if (ghi) return; ngheCaBai(nv.mau, nm, UI.ngheMau); });
    hang.append(nm); mau.append(hang);
    const ul = $('ul', 'cv-mau');
    nv.mau.forEach((c, i) => {
      const li = $('li'); li.append(nutLoa(c));
      const d = $('div'); d.append(VI('p', 'cv-cau', c)); if (nv.mauEn && nv.mauEn[i] && enHien()) d.append(dichEn(nv.mauEn[i]));
      li.append(d); ul.append(li);
    });
    mau.append(ul); the.append(mau);
    // ghi âm
    const ga = $('div', 'cv-ghi-am');
    const hn = $('div', 'cv-hang-nut');
    if (st.mic === 'khong') {
      ga.append($('p', 'cv-mien', UI.khongMic));
    } else if (st.mic === 'dang') {
      const d = $('button', 'tc-nut chinh cv-dung-ghi', UI.dungGhi); d.type = 'button'; d.dataset.k = 'ghi'; d.addEventListener('click', () => dungGhi(false));
      hn.append(d, $('span', 'cv-dang-ghi', UI.dangGhi));
    } else {
      const g = $('button', 'tc-nut chinh cv-ghi', st.mic === 'xong' ? UI.ghiLai : UI.ghiAm); g.type = 'button'; g.dataset.k = 'ghi';
      g.addEventListener('click', () => { dungNghe(); batDauGhi(); });
      hn.append(g);
      if (st.mic === 'xong' && st.url) {
        const n = $('button', 'tc-nut cv-nut-phu cv-nghe-toi', UI.ngheToi); n.type = 'button'; n.addEventListener('click', ngheBanToi);
        hn.append(n);
      }
    }
    if (st.mic !== 'dang') {
      const dn = $('button', 'tc-nut cv-nut-phu cv-da-noi', UI.daNoi); dn.type = 'button';
      dn.setAttribute('aria-pressed', String(!!st.daNoi)); dn.dataset.k = 'da-noi';
      dn.addEventListener('click', () => { st.daNoi = !st.daNoi; ve(); });
      hn.append(dn);
    }
    ga.append(hn, $('p', 'cv-rieng-tu', UI.riengTu));
    the.append(ga);
    // tự đánh giá: hiện khi đã ghi âm hoặc đã xác nhận nói
    if (st.mic === 'xong' || st.daNoi) {
      const dg = $('fieldset', 'cv-tu-dg');
      dg.append($('legend', 'cv-nho', UI.tuDanhGia));
      UI.tcNoi.forEach((t, i) => {
        const b = $('button', 'cv-tieu-chi' + (st.tc[i] ? ' co' : ''), t); b.type = 'button';
        b.setAttribute('aria-pressed', String(!!st.tc[i])); b.dataset.k = 'tc-' + i;
        b.prepend((st.tc[i] ? '☑ ' : '☐ '));
        b.addEventListener('click', () => { st.tc[i] = !st.tc[i]; ve(); });
        dg.append(b);
      });
      the.append(dg);
      the.append(nutChinh(UI.xong, () => {
        dungGhi(true); dungNghe();
        st.toi = 3; S.diem[S.tro] = st.tc.filter(Boolean).length; st.xong = true;
        guiKetQua(S.tro); sang(4);
      }, 'cv-tiep cv-xong-nv'));
    }
  }

  /* ---------- Nhiệm vụ viết (Đợt C): máy chấm hình thức, không lưu, không gửi ---------- */
  function veViet(tc, nv, the) {
    const st = S.nv;
    khoiTinhHuong(nv, the, UI.yCanViet);
    const cd = $('p', 'cv-can-dung'); cd.append($('span', 'cv-nho', UI.canDung), doc.createTextNode(' '));
    nv.canDung.forEach((x, i) => { if (i) cd.append(doc.createTextNode(' · ')); cd.append($('b', '', x.ten)); });
    if (nv.moiDong) { cd.append(doc.createTextNode(' · ')); cd.append($('b', '', nv.moiDong.ten)); }
    the.append(cd);
    const id = 'cv-o-viet-' + B.ma;
    const nh = $('label', 'cv-nho cv-nhan-viet', UI.oViet); nh.htmlFor = id;
    const ta = doc.createElement('textarea');
    ta.id = id; ta.className = 'cv-o-viet'; ta.lang = 'vi'; ta.rows = nv.kieu === 'danh-sach' ? 6 : 5;
    ta.setAttribute('autocomplete', 'off'); ta.spellcheck = false;
    if (nv.goiYO) ta.placeholder = nfc(nv.goiYO);
    ta.value = st.banViet;
    ta.addEventListener('input', () => { st.banViet = ta.value; });   // chỉ trong bộ nhớ trang
    the.append(nh, ta, $('p', 'cv-rieng-tu', UI.hinhThuc));
    const hang = $('div', 'cv-hang-nut');
    const kt = $('button', 'tc-nut chinh cv-kiem-tra', UI.kiemTra); kt.type = 'button'; kt.dataset.k = 'kiem-tra';
    kt.addEventListener('click', () => { st.banViet = ta.value; st.kq = chamViet(nv, ta.value); ve(); });
    const xm = $('button', 'tc-nut cv-nut-phu cv-xem-mau', st.xemMau ? UI.anMau : UI.xemMau); xm.type = 'button';
    xm.setAttribute('aria-expanded', String(!!st.xemMau)); xm.dataset.k = 'xem-mau';
    xm.addEventListener('click', () => { st.banViet = ta.value; st.xemMau = !st.xemMau; ve(); });
    hang.append(kt, xm); the.append(hang);
    if (st.kq) {
      const kq = $('div', 'cv-kq-viet ' + (st.kq.dat ? 'dat' : 'chua')); kq.setAttribute('role', 'status');
      const ul = $('ul');
      st.kq.tieuChi.forEach(x => { const li = $('li', x.dat ? 'dat' : 'chua', x.ten); li.prepend(x.dat ? '✓ ' : '✗ '); ul.append(li); });
      kq.append(ul, $('p', 'cv-kq-ket', st.kq.dat ? UI.datHT : UI.chuaHT));
      the.append(kq);
    }
    if (st.xemMau) {
      const m = $('div', 'cv-loi-nghe cv-bai-mau'); m.append($('p', 'cv-nho', UI.baiMau));
      nfc(nv.mau).split('\n').forEach(d => m.append(VI('p', 'cv-cau', d)));
      the.append(m);
    }
    if (st.kq) the.append(nutChinh(UI.vietTiep, () => {
      st.toi = st.kq.toi; S.diem[S.tro] = st.kq.diem; st.xong = true;
      guiKetQua(S.tro); sang(4);
    }, 'cv-tiep cv-xong-nv'));
  }

  const saoTheo = (d, toi) => !toi || d <= 0 ? 0 : d >= toi * 0.9 ? 3 : d >= toi * 0.6 ? 2 : 1;
  const toiCua = (tc, i) => laNV(tc) ? (S.nv.toi || (tc.loai === 'nv-noi' ? 3 : 1)) : tc.luot.length;
  function guiKetQua(tro) {
    const tc = HD[tro]; if (S.daGui[tc.ma]) return; S.daGui[tc.ma] = true;
    const diem = S.diem[tro] || 0, toi = toiCua(tc, tro);
    const cau = S.cau.filter(c => c.tro === tc.ma).map(c => { const x = { ma: c.ma, tu: c.tu, dung: c.dung, mang: c.mang }; if (!c.dung && c.loi) x.loi = c.loi; return x; });
    try {
      const kq = { bai: B.ma, hoatDong: tc.ma, soTroChoi: HD.length, diem, diemToiDa: toi, sao: saoTheo(diem, toi),
        thoiGianGiay: Math.round((Date.now() - S.batDauTro) / 1000), xong: tro === HD.length - 1 };
      if (cau.length) kq.cau = cau.slice(0, 40);   // nhiệm vụ nói/viết: không gửi chữ hay âm thanh của người học
      if (root.TTV && TTV.ghiKetQua) TTV.ghiKetQua(kq);
    } catch (e) {}
  }
  function luotTiep() {
    const tc = HD[S.tro];
    S.dongLuot = null;
    if (S.luot < tc.luot.length - 1) { S.luot++; ve(); return; }
    guiKetQua(S.tro);
    if (S.tro < HD.length - 1) { dungNghe(); S.tro++; S.luot = 0; S.batDauTro = Date.now(); ve(true); try { root.scrollTo({ top: 0 }); } catch (e) {} return; }
    sang(4);
  }

  /* ---------- 4. Sao và bưu thiếp ---------- */
  // Tổng cho sao và ngưỡng 80%: lượt trò chơi + câu hỏi đoạn nghe (nhiệm vụ nói/viết hiện riêng ở bước 5)
  function tong() {
    let toi = 0, d = 0;
    HD.forEach((t, i) => { if (laNV(t)) return; toi += t.luot.length; d += S.diem[i] || 0; });
    return { d, toi, tl: toi ? d / toi : 0 };
  }
  function veB4() {
    const { the } = khung(UI.b4);
    const { d, toi } = tong(), sao = saoTheo(d, toi);
    const o = $('div', 'cv-sao');
    const hang = $('p', 'cv-sao-hang'); hang.setAttribute('aria-label', sao + '/3'); hang.lang = nn();
    for (let i = 0; i < 3; i++) { const s = $('span', i < sao ? 'co' : 'khong'); s.textContent = '★'; s.style.animationDelay = (i * 0.25) + 's'; s.setAttribute('aria-hidden', 'true'); hang.append(s); }
    o.append(hang, $('p', 'cv-diem', { vi: d + '/' + toi + ' lượt đúng ngay lần đầu', en: d + '/' + toi + ' turns right first time' }));
    if (sao === 0) {
      const tr = $('div', 'cv-trau'); const img = $('img'); img.src = 'https://mau.cvcec.org/assets/trau-wave.png'; img.alt = ''; img.width = 72; img.height = 72;
      tr.append(img, $('p', 'cv-bong', UI.dongVien)); o.append(tr);
    } else o.append($('p', 'cv-khen', sao === 3 ? UI.khen3 : sao === 2 ? UI.khen2 : UI.khen1));
    the.append(o);
    const q = B.qua, bt = $('figure', 'cv-buu-thiep');
    const tem = $('span', 'cv-tem'); tem.textContent = q.bieu; tem.setAttribute('aria-hidden', 'true');
    const nd = $('figcaption');
    nd.append($('p', 'cv-nho', UI.buuThiep), VI('p', 'cv-buu-ten', q.ten));
    q.dong.forEach(x => {
      const p = $('p', 'cv-buu-dong' + (x.noi ? ' noi' : ''));
      if (x.noi) p.append(nutLoa(x.chu));
      p.append(VI('span', '', x.noi ? '“' + x.chu + '”' : x.chu));
      if (enHien()) { const d = $('span', 'cv-dich', { vi: x.en, en: x.en }); d.lang = 'en'; p.append(d); }
      nd.append(p);
    });
    bt.append(tem, nd); the.append(bt);
    the.append(nutChinh(UI.tiep, () => sang(5)));
  }

  /* ---------- 5. Bài tiếp / Ôn lại ---------- */
  function veB5() {
    const { the } = khung(UI.b5);
    const { tl } = tong(), dat = tl >= 0.8;
    const mt = $('div', 'cv-muc-tieu nho');
    mt.append(nutLoa(B.mucTieu.chu));
    const c = $('div'); c.append($('p', 'cv-nho', UI.mucTieu), VI('p', 'cv-cau', B.mucTieu.chu));
    if (enHien()) c.append(dichEn(B.mucTieu.en));
    mt.append(c); the.append(mt);
    const kn = $('ul', 'cv-tien-ky-nang');
    // Chỉ kỹ năng có trò đo thật; cộng mọi trò của cùng kỹ năng (Nghe = chọn tranh + đoạn nghe; Đọc = điền từ + xếp câu;
    // Nói = nhiệm vụ nói, người học tự đánh giá; Viết = nhiệm vụ viết, máy chấm hình thức)
    Object.keys(KY_NANG).forEach(k => {
      let d = 0, toi = 0, nv = null;
      HD.forEach((t, i) => { if (kyNangCua(t) === k) { toi += toiCua(t, i); d += S.diem[i] || 0; if (laNV(t)) nv = t.loai; } });
      if (!toi) return;
      const li = $('li');
      const ten = $('span', 'cv-kn-ten', { vi: KY_NANG[k].bieu + ' ' + KY_NANG[k].vi, en: KY_NANG[k].bieu + ' ' + KY_NANG[k].en });
      if (nv) ten.append(doc.createElement('br'), $('small', 'cv-kn-chu', nv === 'nv-noi' ? UI.tuDG : UI.ht));
      li.append(ten);
      const thanh = $('span', 'cv-thanh'); const dau = $('span'); thanh.append(dau);
      dau.style.width = Math.round(d / toi * 100) + '%';
      li.append(thanh, $('span', 'cv-kn-so', { vi: d + '/' + toi, en: d + '/' + toi })); kn.append(li);
    });
    the.append(kn);
    the.append($('p', 'cv-nguong ' + (dat ? 'dat' : 'chua'), dat ? UI.datNguong : UI.chuaNguong));
    const hang = $('div', 'cv-hang-nut');
    const onLai = () => { dungGhi(true); boBanGhi(); S = moi(); sang(2); };
    if (dat) {
      const a = $('a', 'tc-nut chinh cv-a', B.tiep.nhan || UI.baiTiep); a.href = B.tiep.href; hang.append(a);
      const b = $('button', 'tc-nut cv-nut-phu', UI.onLai); b.type = 'button'; b.addEventListener('click', onLai); hang.append(b);
    } else {
      hang.append(nutChinh(UI.onLai, onLai));
      const a = $('a', 'tc-nut cv-nut-phu cv-a', UI.veDs); a.href = B.danhSach || '../../#cvcec'; hang.append(a);
    }
    the.append(hang);
  }

  function chay(D) {
    B = D; HD = taoHD(D); S = moi(); app = doc.getElementById('app');
    root.addEventListener('pagehide', () => { dungGhi(true); boBanGhi(); });
    app.addEventListener('click', e => { daTuongTac = true; const k = e.target.closest && e.target.closest('[data-k]'); giuK = k ? k.dataset.k : null; }, true);
    ve();
    if (root.VHNN) VHNN.khiDoi(() => ve('giu'));
    else doc.addEventListener('ttv-ngon-ngu', () => ve('giu'));
  }
  root.CV = { chay, cauCanDoc, _trangThai: () => S };
})(typeof window !== 'undefined' ? window : globalThis);
