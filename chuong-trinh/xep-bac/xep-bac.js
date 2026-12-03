/* Bài xếp bậc – gợi ý bậc bắt đầu cho người học từ 15 tuổi (Đợt D, 03-12-2026).
   Dữ liệu: data.js (XEP_BAC). Chấm: XB.cham(XEP_BAC, traLoi) – hàm thuần, chạy được trong node (tools/kiem-cv.js).
   Cách chấm:
     – Mỗi câu 1 điểm; "Tôi chưa biết" = 0 điểm. Không báo đúng/sai từng câu (đây là bài gợi ý, không phải bài thi).
     – Bậc gợi ý = số bậc liên tiếp từ Bậc 0 đạt ngưỡng XEP_BAC.nguong (B0 ≥ 4/5, B1 ≥ 4/5, B2 ≥ 3/4, B3 ≥ 3/4):
       chưa qua B0 → bắt đầu Bậc 0; qua B0 → Bậc 1; qua B0–B1 → Bậc 2; qua B0–B2 → Bậc 3 trở lên.
     – Nhánh "nghe tốt, đọc yếu": tỉ lệ đúng câu Nghe ≥ 70%, câu Đọc ≤ 50% và Nghe hơn Đọc ít nhất 30 điểm phần trăm
       → gợi ý tuyến "Đọc – viết cho người đã nói được" (dv-01), kèm bậc theo kết quả chung.
   Riêng tư: câu trả lời chỉ nằm trong bộ nhớ trang, không lưu, không gửi. Chỉ lưu MỘT khoá trên máy:
     vuihoc:xep-bac = 'b0' | 'b1' | 'b2' | 'b3' | 'dv' (bậc gợi ý gần nhất), để trang nhắc lại lần sau. Không gọi TTV.ghiKetQua.
   Âm thanh (quy tắc 7): TTV.phat({ tep, chu }); tep từ window.AM_AI ('Kore|câu'), câu chưa có tệp thì bộ mẫu tạm đọc bằng giọng máy.
   Bàn phím: mọi lựa chọn là <button>; sau mỗi câu, tiêu điểm chuyển về tiêu đề câu mới. */
(function (root) {
  'use strict';
  const KHOA = 'vuihoc:xep-bac';
  const GIONG = 'Kore';
  const sach = t => String(t).normalize('NFC').replace(/\s+/g, ' ').trim();

  /* ---------- chấm (thuần) ---------- */
  function cham(D, traLoi) {
    const theoBac = {}, kn = { nghe: { dung: 0, tong: 0 }, doc: { dung: 0, tong: 0 } };
    D.cau.forEach((c, i) => {
      const b = theoBac[c.bac] || (theoBac[c.bac] = { dung: 0, tong: 0 });
      const ok = traLoi[i] === c.dung;
      b.tong++; kn[c.kn].tong++;
      if (ok) { b.dung++; kn[c.kn].dung++; }
    });
    let bac = 0;
    for (const k of Object.keys(theoBac).map(Number).sort((a, b) => a - b)) {
      if (theoBac[k].dung >= D.nguong[k]) bac++; else break;
    }
    bac = Math.min(bac, 3);
    const tiLe = x => x.tong ? x.dung / x.tong : 0;
    const nghe = tiLe(kn.nghe), doc = tiLe(kn.doc);
    const dv = nghe >= D.dv.ngheToiThieu && doc <= D.dv.docToiDa && (nghe - doc) >= D.dv.chenhToiThieu;
    return { bac, dv, goiY: dv ? 'dv' : 'b' + bac, theoBac, nghe: kn.nghe, doc: kn.doc,
      tong: D.cau.reduce((a, c, i) => a + (traLoi[i] === c.dung ? 1 : 0), 0) };
  }
  // Mọi câu trang có thể đọc thành tiếng (tools/thieu_tieng.js)
  const cauCanDoc = D => D.cau.filter(c => c.loai === 'nghe-tranh').map(c => sach(c.chu));

  const XB = { cham, cauCanDoc, KHOA };
  if (typeof module !== 'undefined' && module.exports) { module.exports = XB; return; }
  root.XB = XB;

  /* ---------- giao diện ---------- */
  const doc = root.document;
  const nn = () => { try { if (root.VHNN) return VHNN.nn(); if (root.TTV && TTV.ngonNgu) return TTV.ngonNgu() === 'en' ? 'en' : 'vi'; } catch (e) {} return 'vi'; };
  const tx = o => (o && typeof o === 'object') ? (nn() === 'en' ? o.en : o.vi) : o;
  function $(tag, cls, chu) {
    const e = doc.createElement(tag); if (cls) e.className = cls;
    if (chu != null) { e.textContent = tx(chu); e.lang = (chu && typeof chu === 'object') ? nn() : 'vi'; }
    return e;
  }
  const VI = (tag, cls, chu) => { const e = $(tag, cls); e.textContent = sach(chu); e.lang = 'vi'; return e; };

  const UI = {
    nhan: { vi: 'Lộ trình 15+ · Gợi ý bậc', en: '15+ Pathway · Level suggestion' },
    ten: { vi: 'Bài xếp bậc', en: 'Placement check' },
    gt: { vi: '18 câu ngắn, khoảng 5–8 phút: nghe và chọn tranh, đọc và chọn nghĩa, điền từ. Câu dễ trước, khó dần. Không biết thì bấm “Tôi chưa biết”.',
      en: '18 short questions, about 5–8 minutes: listen and pick a picture, read and pick the meaning, fill in a word. Easy questions first, then harder. If you don’t know, tap “I don’t know yet”.' },
    riengTu: { vi: 'Câu trả lời không được lưu hay gửi đi. Trang chỉ nhớ bậc gợi ý trên máy này.',
      en: 'Your answers are not saved or sent. The page only remembers the suggested level on this device.' },
    lanTruoc: { vi: 'Lần trước, gợi ý của bạn là:', en: 'Last time, your suggestion was:' },
    batDau: { vi: 'Bắt đầu →', en: 'Start →' },
    cau: { vi: 'Câu', en: 'Question' },
    ngheChon: { vi: 'Nghe, chọn tranh đúng.', en: 'Listen, pick the picture.' },
    docChon: { vi: 'Đọc, chọn nghĩa đúng.', en: 'Read, pick the meaning.' },
    dien: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
    loa: { vi: 'Nghe lại', en: 'Listen again' },
    chuaBiet: { vi: 'Tôi chưa biết', en: 'I don’t know yet' },
    ketQua: { vi: 'Gợi ý cho bạn', en: 'Our suggestion' },
    chiGoiY: { vi: 'Đây chỉ là gợi ý, các bạn có thể chọn bậc khác.', en: 'This is only a suggestion – you can choose a different level.' },
    nghe: { vi: 'Nghe', en: 'Listening' }, doc: { vi: 'Đọc', en: 'Reading' },
    dung: { vi: 'câu đúng', en: 'correct' },
    lamLai: { vi: '↻ Làm lại', en: '↻ Try again' },
    veDs: { vi: 'Xem mọi bài', en: 'See all lessons' },
    hoacLa: { vi: 'Hoặc:', en: 'Or:' }
  };
  // Gợi ý → tên, lời giải thích, đường dẫn (đường dẫn tương đối từ chuong-trinh/xep-bac/)
  const GOI_Y = {
    b0: { ten: { vi: 'Bắt đầu từ Bậc 0 · Làm quen', en: 'Start at Level 0 · Getting started' },
      ly: { vi: 'Bạn mới bắt đầu: làm quen chữ, thanh điệu, lời chào.', en: 'You are just starting: letters, tones and greetings.' },
      lk: [{ href: '../cv-b0-01/', chu: { vi: 'Bậc 0 cho người lớn · Bài 1 (bài mẫu)', en: 'Level 0 for adults · Lesson 1 (sample)' } },
        { href: '../../#quyen-1', chu: { vi: 'Quyển 1 · Bậc 0', en: 'Book 1 · Level 0' } }] },
    b1: { ten: { vi: 'Bắt đầu từ Bậc 1', en: 'Start at Level 1' },
      ly: { vi: 'Bạn đã biết chào hỏi, số đếm và câu rất ngắn.', en: 'You already know greetings, numbers and very short sentences.' },
      lk: [{ href: '../cv-b1-01/', chu: { vi: 'Bậc 1 cho người lớn · Bài 1 (bài mẫu)', en: 'Level 1 for adults · Lesson 1 (sample)' } },
        { href: '../../#quyen-2', chu: { vi: 'Quyển 2 · Bậc 1', en: 'Book 2 · Level 1' } }] },
    b2: { ten: { vi: 'Bắt đầu từ Bậc 2', en: 'Start at Level 2' },
      ly: { vi: 'Bạn hiểu câu đơn giản về mua bán, giờ giấc, sở thích.', en: 'You understand simple sentences about shopping, time and likes.' },
      lk: [{ href: '../cv-b2-01/', chu: { vi: 'Chương trình CVCEC · Bậc 2 · Bài 1', en: 'CVCEC Programme · Level 2 · Lesson 1' } }] },
    b3: { ten: { vi: 'Bắt đầu từ Bậc 3', en: 'Start at Level 3' },
      ly: { vi: 'Bạn hiểu được câu có “vì… nên”, “nếu… thì”, “tuy… nhưng”.', en: 'You understand sentences with “vì… nên”, “nếu… thì”, “tuy… nhưng”.' },
      lk: [{ href: '../../trung-cap/bai-01/', chu: { vi: 'Bậc 3 · Bài 1: Tết ở nhà em', en: 'Level 3 · Lesson 1: Tết at home' } },
        { href: '../cv-b2-01/', chu: { vi: 'Ôn nhanh Bậc 2', en: 'Quick review of Level 2' } }] },
    dv: { ten: { vi: 'Tuyến Đọc – viết cho người đã nói được', en: 'Reading & writing for speakers' },
      ly: { vi: 'Bạn nghe hiểu khá tốt nhưng đọc còn khó. Tuyến này giúp bạn viết ra những câu bạn đã biết nói.',
        en: 'Your listening is quite good, but reading is harder. This track helps you write down what you can already say.' },
      lk: [{ href: '../dv-01/', chu: { vi: 'Đọc – viết · Bài 1: Từ tiếng nói đến chữ viết (bài mẫu)', en: 'Reading & writing · Lesson 1: From speaking to writing (sample)' } }] }
  };

  let D = null, app = null, S = null, daTuongTac = false, tuPhat = false;
  const moi = () => ({ buoc: 'gt', i: 0, traLoi: [] });

  function tepCua(chu) { const m = root.AM_AI; return m ? m[GIONG + '|' + sach(chu)] || null : null; }
  function phat(chu, nut) {
    if (nut) { nut.classList.add('dang'); setTimeout(() => nut.classList.remove('dang'), 1200); }
    try { if (root.TTV && TTV.phat) return TTV.phat({ tep: tepCua(chu), chu: sach(chu) }); if (root.TTV && TTV.giong) return TTV.giong.doc(sach(chu)); } catch (e) {}
  }
  function nut(chu, fn, cls) { const b = $('button', 'tc-nut ' + (cls || ''), chu); b.type = 'button'; b.addEventListener('click', () => { daTuongTac = true; fn(); }); return b; }
  function docKhoa() { try { return localStorage.getItem(KHOA); } catch (e) { return null; } }
  function ghiKhoa(v) { try { localStorage.setItem(KHOA, v); } catch (e) {} }
  function tieuDiem() { if (!daTuongTac) return; const h = app.querySelector('.xb-tieu-de'); if (h) { try { h.focus({ preventScroll: false }); } catch (e) { h.focus(); } } }

  function dau() {
    const d = $('header', 'cv-dau');
    d.append($('p', 'tc-bac', UI.nhan), $('h1', 'cv-ten', UI.ten));
    app.append(d);
  }

  function veGioiThieu() {
    const the = $('section', 'tc-the-phan cv-man');
    const h = $('h2', 'cv-lenh xb-tieu-de', UI.ten); h.tabIndex = -1; the.append(h);
    the.append($('p', 'xb-gt', UI.gt), $('p', 'tc-ghi-chu', UI.riengTu));
    const cu = docKhoa();
    if (cu && GOI_Y[cu]) { const p = $('p', 'xb-lan-truoc', UI.lanTruoc); p.append(' '); const b = $('b', '', GOI_Y[cu].ten); p.append(b); the.append(p); }
    the.append(nut(UI.batDau, () => { S.buoc = 'hoi'; S.i = 0; S.traLoi = []; ve(true); }, 'chinh xb-bat-dau'));
    app.append(the);
  }

  function veCau() {
    const c = D.cau[S.i];
    const the = $('section', 'tc-the-phan cv-man');
    const tien = $('div', 'xb-tien'); tien.setAttribute('aria-hidden', 'true');
    const thanh = $('span', 'xb-tien-thanh'); thanh.style.width = Math.round(S.i / D.cau.length * 100) + '%'; tien.append(thanh);
    the.append(tien);
    const so = $('p', 'xb-so', { vi: UI.cau.vi + ' ' + (S.i + 1) + '/' + D.cau.length, en: UI.cau.en + ' ' + (S.i + 1) + '/' + D.cau.length });
    the.append(so);
    const lenh = c.loai === 'nghe-tranh' ? UI.ngheChon : c.loai === 'doc-nghia' ? UI.docChon : UI.dien;
    const h = $('h2', 'cv-lenh xb-tieu-de', lenh); h.tabIndex = -1; the.append(h);
    const chon = k => { S.traLoi[S.i] = k; S.i++; if (S.i >= D.cau.length) { S.buoc = 'kq'; } ve(true); };
    if (c.loai === 'nghe-tranh') {
      const loa = $('button', 'tc-loa cv-loa lon xb-loa'); loa.type = 'button'; loa.textContent = '🔊';
      loa.setAttribute('aria-label', tx(UI.loa)); loa.lang = nn(); loa.dataset.k = 'loa';
      loa.addEventListener('click', () => { daTuongTac = true; phat(c.chu, loa); });
      const hang = $('div', 'cv-nghe-hang'); hang.append(loa); the.append(hang);
      if (daTuongTac && tuPhat) setTimeout(() => phat(c.chu, loa), 250); // tự phát khi sang câu mới (sau một lần chạm)
    } else if (c.loai === 'doc-nghia') {
      the.append(VI('p', 'cv-cau-lon xb-cau', c.chu));
    } else {
      const p = $('p', 'cv-cau-lon xb-cau'); p.lang = 'vi';
      p.append(doc.createTextNode(sach(c.truoc) + ' '), Object.assign($('span', 'cv-cho-trong'), { textContent: '____' }), doc.createTextNode(' ' + sach(c.sau)));
      the.append(p);
    }
    const g = $('div', c.loai === 'dien-tu' ? 'cv-chon xb-chon' : 'cv-tranh xb-chon');
    c.chon.forEach((o, k) => {
      let b;
      if (c.loai === 'dien-tu') { b = VI('button', 'tc-nut cv-o-chu', o); }
      else {
        b = $('button', 'cv-o-tranh');
        const bi = $('span', 'cv-bieu'); bi.textContent = o.bieu; bi.setAttribute('aria-hidden', 'true'); b.append(bi);
        // Câu nghe: nhãn tiếng Anh chỉ cho trình đọc màn hình (không hiện chữ tiếng Việt để khỏi thành câu đọc);
        // câu đọc: ở English hiện chữ tiếng Anh dưới tranh.
        if (c.loai === 'doc-nghia' && nn() === 'en') { const t = $('span', 'cv-ten-tranh', { vi: o.en, en: o.en }); t.lang = 'en'; b.append(t); }
        b.setAttribute('aria-label', o.en); b.lang = 'en';
      }
      b.type = 'button';
      b.addEventListener('click', () => { daTuongTac = true; chon(k); });
      g.append(b);
    });
    the.append(g);
    the.append(nut(UI.chuaBiet, () => chon(-1), 'xb-chua-biet'));
    app.append(the);
  }

  function veKetQua() {
    const kq = cham(D, S.traLoi);
    ghiKhoa(kq.goiY);
    const the = $('section', 'tc-the-phan cv-man xb-kq');
    const h = $('h2', 'cv-lenh xb-tieu-de', UI.ketQua); h.tabIndex = -1; the.append(h);
    const g = GOI_Y[kq.goiY];
    the.append($('p', 'xb-goi-y', g.ten), $('p', '', g.ly));
    const ds = $('div', 'xb-lien-ket');
    g.lk.forEach((l, i) => { const a = $('a', 'tc-nut ' + (i === 0 ? 'chinh' : '') + ' xb-a', l.chu); a.href = l.href; ds.append(a); });
    if (kq.dv) { // tuyến Đọc – viết kèm bậc theo kết quả chung
      const gb = GOI_Y['b' + kq.bac];
      const p = $('p', 'xb-hoac', UI.hoacLa); ds.append(p);
      gb.lk.forEach(l => { const a = $('a', 'tc-nut xb-a', l.chu); a.href = l.href; ds.append(a); });
    }
    the.append(ds);
    the.append($('p', 'xb-chi-goi-y', UI.chiGoiY));
    const kn = $('ul', 'xb-kn');
    [['nghe', kq.nghe], ['doc', kq.doc]].forEach(([k, v]) => {
      const li = $('li', '', { vi: UI[k].vi + ': ' + v.dung + '/' + v.tong + ' ' + UI.dung.vi, en: UI[k].en + ': ' + v.dung + '/' + v.tong + ' ' + UI.dung.en });
      kn.append(li);
    });
    the.append(kn);
    const hang = $('div', 'xb-hang');
    hang.append(nut(UI.lamLai, () => { S = moi(); S.buoc = 'hoi'; ve(true); }, 'cv-nut-phu'));
    const a = $('a', 'tc-nut cv-nut-phu xb-a', UI.veDs); a.href = '../../#cvcec'; hang.append(a);
    the.append(hang);
    app.append(the);
  }

  function ve(moiMan) {
    tuPhat = !!moiMan;
    app.textContent = '';
    dau();
    if (S.buoc === 'gt') veGioiThieu(); else if (S.buoc === 'hoi') veCau(); else veKetQua();
    if (moiMan) tieuDiem();
  }

  XB.chay = function (data) {
    D = data; app = doc.getElementById('app'); S = moi();
    ve();
    if (root.VHNN) VHNN.khiDoi(() => ve());
    doc.addEventListener('ttv-ngon-ngu', () => { if (!root.VHNN) ve(); });
  };
})(typeof window !== 'undefined' ? window : globalThis);
