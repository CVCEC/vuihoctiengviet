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
   Kỹ năng ở bước 5: chỉ báo kỹ năng có trò đo thật (chọn tranh = Nghe; điền từ, xếp câu = Đọc). Nghe loa không phải Nói,
   xếp câu không phải Viết; bài chưa có nhiệm vụ nói/viết thì không báo Nói/Viết. hoatDong gửi cổng giữ mã trò. */
(function (root) {
  'use strict';
  const GIONG = 'Kore';
  const sach = t => String(t).normalize('NFC').replace(/^\s*[–—-]\s*/, '').replace(/\s+/g, ' ').trim();

  // Mọi câu tiếng Việt trang có thể đọc thành tiếng (dùng cho tools/thieu_tieng.js – danh sách giọng AI của kho)
  function cauCanDoc(D) {
    const ds = [];
    const them = c => { if (c && !ds.includes(sach(c))) ds.push(sach(c)); };
    them(D.mucTieu.chu);
    D.mau.cau.forEach(c => them(c.chu));
    D.troChoi.forEach(tc => tc.luot.forEach(l => {
      if (tc.loai === 'chon-tranh') { them(l.chu); l.tranh.forEach(t => them(t.ten)); }
      else if (tc.loai === 'xep-cau') them(l.manh.map(m => m[0]).join(' '));
      else if (tc.loai === 'dien-tu') them(l.truoc + ' ' + l.chon[l.dung] + ' ' + l.sau);
    }));
    D.qua.dong.forEach(d => them(d.chu));
    return ds;
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { cauCanDoc, GIONG, sach }; return; }

  const doc = root.document;
  const nfc = s => String(s == null ? '' : s).normalize('NFC');
  const nn = () => { try { if (root.VHNN) return VHNN.nn(); if (root.TTV && TTV.ngonNgu) return TTV.ngonNgu() === 'en' ? 'en' : 'vi'; } catch (e) {} return 'vi'; };
  const tx = o => (o && typeof o === 'object') ? (nn() === 'en' ? o.en : o.vi) : o;
  // phần tử chữ hướng dẫn: { vi, en } → chữ theo ngôn ngữ, gắn lang để bộ song ngữ không dịch lại
  function $(tag, cls, chu) {
    const e = doc.createElement(tag); if (cls) e.className = cls;
    if (chu != null) { e.textContent = tx(chu); e.lang = (chu && typeof chu === 'object') ? nn() : 'vi'; }
    return e;
  }
  const VI = (tag, cls, chu) => { const e = $(tag, cls); e.textContent = nfc(chu); e.lang = 'vi'; return e; };
  const CONG = 'https://vietclass.cvcec.org';
  let daTuongTac = false; // người học đã bấm trong bài: từ đó mới chuyển tiêu điểm sau khi vẽ lại
  const UI = {
    loa: { vi: 'Nghe', en: 'Listen' }, tiep: { vi: 'Tiếp →', en: 'Next →' }, batDau: { vi: 'Bắt đầu →', en: 'Start →' },
    dung: { vi: 'Đúng rồi!', en: 'Correct!' }, sai: { vi: 'Thử lại nhé', en: 'Try again' },
    b1: { vi: 'Nghe câu mục tiêu.', en: 'Listen to the goal.' },
    b2: { vi: 'Xem mẫu, nghe và nói theo.', en: 'Watch, listen, say it.' },
    b4: { vi: 'Sao và quà của bạn', en: 'Your stars and gift' },
    b5: { vi: 'Học tiếp hay ôn lại?', en: 'Next lesson or review?' },
    xemLai: { vi: '▶ Xem lại', en: '▶ Replay' }, choi: { vi: 'Chơi →', en: 'Play →' },
    huongDan: { vi: 'Hướng dẫn trò chơi', en: 'How to play' },
    buoc: { vi: 'Bước', en: 'Step' }, tro: { vi: 'Trò', en: 'Game' }, luot: { vi: 'Lượt', en: 'Turn' },
    baiTiep: { vi: 'Bài tiếp →', en: 'Next lesson →' }, onLai: { vi: '↻ Ôn lại', en: '↻ Review' },
    veDs: { vi: 'Về danh sách bài', en: 'Back to the lesson list' },
    buuThiep: { vi: 'Bưu thiếp', en: 'Postcard' }, mucTieu: { vi: 'Mình làm được…', en: 'I can…' },
    khen3: { vi: 'Rất tốt!', en: 'Excellent!' }, khen2: { vi: 'Tốt lắm!', en: 'Well done!' }, khen1: { vi: 'Cố lên, bạn đã bắt đầu!', en: 'Keep going – you have made a start!' },
    dongVien: { vi: 'Không sao. Mình cùng ôn lại nhé!', en: 'That’s OK. Let’s review together!' },
    datNguong: { vi: 'Bạn đã đạt ngưỡng 80%.', en: 'You reached the 80% mark.' },
    chuaNguong: { vi: 'Chưa tới 80%: ôn lại một lần nhé.', en: 'Below 80%: review once more.' },
    tuMoi: { vi: 'Từ mới', en: 'New words' }
  };
  const KY_NANG = { nghe: { vi: 'Nghe', en: 'Listening', bieu: '🎧' }, noi: { vi: 'Nói', en: 'Speaking', bieu: '🗣️' }, doc: { vi: 'Đọc', en: 'Reading', bieu: '📖' }, viet: { vi: 'Viết', en: 'Writing', bieu: '✍️' } };
  // trò nào đo kỹ năng nào (để vẽ tiến độ kỹ năng ở bước 5). Xếp câu từ mảnh có sẵn là đọc hiểu trật tự câu, không phải viết.
  const KY_NANG_TRO = { 'chon-tranh': 'nghe', 'xep-cau': 'doc', 'dien-tu': 'doc' };

  let B = null, app = null, S = null;
  // Kỹ năng bài thật sự đo bằng trò (theo thứ tự Nghe, Nói, Đọc, Viết). B.kyNang là mục tiêu của chủ điểm, chưa có trò nói/viết.
  const kyNangDo = () => Object.keys(KY_NANG).filter(k => B.troChoi.some(t => (KY_NANG_TRO[t.loai] || KY_NANG_TRO[t.ma]) === k));

  function moi() {
    return { buoc: 1, tro: 0, luot: 0, dongLuot: null, diem: [], cau: [], batDauTro: Date.now(), daGui: {} };
  }
  function trangThaiLuot() {
    if (!S.dongLuot) S.dongLuot = { sai: [], xong: false, da: [], ph: null, lanDau: true };
    return S.dongLuot;
  }

  /* ---------- âm thanh ---------- */
  function tepCua(chu) { const m = root.AM_AI; return m ? m[GIONG + '|' + sach(chu)] || null : null; }
  function phat(chu, nut) {
    if (nut) { nut.classList.add('dang'); setTimeout(() => nut.classList.remove('dang'), 1200); }
    try { if (root.TTV && TTV.phat) return TTV.phat({ tep: tepCua(chu), chu: sach(chu) }); if (root.TTV && TTV.giong) return TTV.giong.doc(sach(chu)); } catch (e) {}
  }
  function nutLoa(chu, lon) {
    const b = $('button', 'tc-loa cv-loa' + (lon ? ' lon' : ''));
    b.type = 'button'; b.textContent = lon ? '🔊' : '🔊'; b.setAttribute('aria-label', tx(UI.loa) + ': ' + sach(chu)); b.lang = nn();
    b.addEventListener('click', () => phat(chu, b));
    return b;
  }

  /* ---------- khung chung ---------- */
  function khung(tieuDe) {
    app.textContent = '';
    const dau = $('header', 'cv-dau');
    const nhan = $('p', 'tc-bac', B.nhan); dau.append(nhan);
    const h = VI('h1', 'cv-ten', B.ten); dau.append(h);
    if (nn() === 'en') dau.append($('p', 'cv-ten-en', { vi: B.tenEn, en: B.tenEn }));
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
  function nutChinh(chu, fn, cls) {
    const b = $('button', 'tc-nut chinh ' + (cls || ''), chu); b.type = 'button';
    b.addEventListener('click', fn); return b;
  }
  // Sau khi vẽ lại: đưa tiêu điểm tới chỗ người học cần bấm tiếp (bàn phím, trình đọc màn hình).
  //   moi = true (sang bước mới / trò mới): tiêu đề bước; còn lại: nút Tiếp, rồi lựa chọn đầu tiên còn bấm được.
  //   moi = 'giu' (đổi ngôn ngữ từ thanh của bộ mẫu): không chuyển tiêu điểm.
  function datTieuDiem(moi) {
    if (!daTuongTac || !app || moi === 'giu') return;
    const el = (!moi && (app.querySelector('.cv-tiep') ||
      app.querySelector('.cv-tranh button:not(:disabled), .cv-nguon button:not(:disabled), .cv-chon button:not(:disabled)'))) ||
      app.querySelector('.cv-lenh');
    if (el) { try { el.focus({ preventScroll: !!moi }); } catch (e) { el.focus(); } }
  }
  function ve(moi) {
    if (!B) return;
    ({ 1: veB1, 2: veB2, 3: veB3, 4: veB4, 5: veB5 })[S.buoc]();
    datTieuDiem(moi);
  }
  function sang(buoc) { S.buoc = buoc; S.dongLuot = null; ve(true); try { root.scrollTo({ top: 0 }); } catch (e) {} }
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
    if (nn() === 'en') c.append($('p', 'cv-dich', { vi: B.mucTieu.en, en: B.mucTieu.en }));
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
      if (i) ct.append($('span', 'cv-cong', { vi: '+', en: '+' }));
      ct.append(typeof p.chu === 'string' ? VI('span', 'cv-o' + (p.nhan ? ' nhan' : ''), p.chu) : $('span', 'cv-o', p.chu));
    });
    the.append(ct, lai);
    const ul = $('ul', 'cv-mau');
    B.mau.cau.forEach(c => {
      const li = $('li'); li.append(nutLoa(c.chu));
      const d = $('div'); d.append(VI('p', 'cv-cau', c.chu));
      if (nn() === 'en') d.append($('p', 'cv-dich', { vi: c.en, en: c.en }));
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
      if (nn() === 'en' && en) tm.append(doc.createTextNode(' = '), $('span', '', { vi: en, en }));
      the.append(tm);
    }
    the.append(nutChinh(UI.choi, () => { S.tro = 0; S.luot = 0; S.batDauTro = Date.now(); sang(3); }));
  }

  /* ---------- 3. Chơi ---------- */
  function veB3() {
    const tc = B.troChoi[S.tro], l = tc.luot[S.luot], st = trangThaiLuot();
    const { the, tt } = khung(tc.lenh);
    const hoi = $('a', 'tc-nut cv-hoi', { vi: '?', en: '?' });
    hoi.href = CONG + '/guide-book/#' + tc.soTay; hoi.setAttribute('aria-label', tx(UI.huongDan)); hoi.lang = nn();
    hoi.setAttribute('role', 'button');
    hoi.addEventListener('click', e => { e.preventDefault(); moHuongDan(tc.soTay); });
    hoi.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); moHuongDan(tc.soTay); } });
    tt.append(hoi);
    const tien = $('p', 'cv-tien-do');
    tien.textContent = tx(UI.tro) + ' ' + (S.tro + 1) + '/' + B.troChoi.length + ' · ' + tx(UI.luot) + ' ' + (S.luot + 1) + '/' + tc.luot.length; tien.lang = nn();
    the.append(tien);
    const ph = $('p', 'tc-ph cv-ph'); ph.setAttribute('role', 'status');
    ({ 'chon-tranh': veChonTranh, 'xep-cau': veXepCau, 'dien-tu': veDienTu })[tc.loai](tc, l, st, the, ph);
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
    const g = $('div', 'cv-tranh');
    l.tranh.forEach((t, k) => {
      const b = $('button', 'cv-o-tranh'); b.type = 'button';
      const bieu = $('span', 'cv-bieu'); bieu.textContent = t.bieu; bieu.setAttribute('aria-hidden', 'true');
      b.append(bieu, VI('span', 'cv-ten-tranh', t.ten));
      if (st.sai.includes(k)) { b.classList.add('sai'); b.disabled = true; }
      if (st.xong) { b.disabled = true; if (k === l.dung) b.classList.add('dung'); }
      b.addEventListener('click', () => {
        if (b.disabled) return;
        if (k === l.dung) { ghiLuot(tc, l, true); phat(l.chu); xongLuot(); }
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
          const khoa = tc.goiY[e + '>' + t] ? e + '>' + t : e === 'chu' ? 'chu' : (e === 'phu' || t === 'phu') ? 'phu' : 'khac';
          ghiLuot(tc, l, false, 'trat-tu');
          saiLuot(tc.goiY[khoa]);
        }
      });
      nguon.append(b);
    });
    the.append(nguon);
  }

  function veDienTu(tc, l, st, the) {
    const p = $('p', 'cv-cau-dien'); p.lang = 'vi';
    p.append(doc.createTextNode(nfc(l.truoc) + ' '));
    const o = $('span', 'cv-cho-trong' + (st.xong ? ' dien' : '')); o.textContent = st.xong ? l.chon[l.dung] : '……'; p.append(o);
    p.append(doc.createTextNode(' ' + nfc(l.sau)));
    the.append(p);
    if (st.xong) { const h = $('div', 'cv-nghe-hang'); h.append(nutLoa(l.truoc + ' ' + l.chon[l.dung] + ' ' + l.sau)); the.append(h); }
    const g = $('div', 'cv-chon');
    l.chon.forEach((c, k) => {
      const b = VI('button', 'tc-nut cv-o-chu', c); b.type = 'button';
      if (st.sai.includes(k)) { b.classList.add('sai'); b.disabled = true; }
      if (st.xong) { b.disabled = true; if (k === l.dung) b.classList.add('dung'); }
      b.addEventListener('click', () => {
        if (b.disabled) return;
        if (k === l.dung) { ghiLuot(tc, l, true); phat(l.truoc + ' ' + c + ' ' + l.sau); xongLuot(); }
        else { ghiLuot(tc, l, false, 'nghia'); st.sai.push(k); saiLuot((l.goiY || [])[k] || null); }
      });
      g.append(b);
    });
    the.append(g);
  }

  const saoTheo = (d, toi) => !toi || d <= 0 ? 0 : d >= toi * 0.9 ? 3 : d >= toi * 0.6 ? 2 : 1;
  function guiKetQua(tro) {
    const tc = B.troChoi[tro]; if (S.daGui[tc.ma]) return; S.daGui[tc.ma] = true;
    const diem = S.diem[tro] || 0, toi = tc.luot.length;
    const cau = S.cau.filter(c => c.tro === tc.ma).map(c => { const x = { ma: c.ma, tu: c.tu, dung: c.dung, mang: c.mang }; if (!c.dung && c.loi) x.loi = c.loi; return x; });
    try {
      if (root.TTV && TTV.ghiKetQua) TTV.ghiKetQua({ bai: B.ma, hoatDong: tc.ma, soTroChoi: B.troChoi.length, diem, diemToiDa: toi, sao: saoTheo(diem, toi),
        thoiGianGiay: Math.round((Date.now() - S.batDauTro) / 1000), xong: tro === B.troChoi.length - 1, cau });
    } catch (e) {}
  }
  function luotTiep() {
    const tc = B.troChoi[S.tro];
    S.dongLuot = null;
    if (S.luot < tc.luot.length - 1) { S.luot++; ve(); return; }
    guiKetQua(S.tro);
    if (S.tro < B.troChoi.length - 1) { S.tro++; S.luot = 0; S.batDauTro = Date.now(); ve(true); try { root.scrollTo({ top: 0 }); } catch (e) {} return; }
    sang(4);
  }

  /* ---------- 4. Sao và bưu thiếp ---------- */
  function tong() { const toi = B.troChoi.reduce((a, t) => a + t.luot.length, 0), d = S.diem.reduce((a, x) => a + (x || 0), 0); return { d, toi, tl: toi ? d / toi : 0 }; }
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
      if (nn() === 'en') p.append($('span', 'cv-dich', { vi: x.en, en: x.en }));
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
    if (nn() === 'en') c.append($('p', 'cv-dich', { vi: B.mucTieu.en, en: B.mucTieu.en }));
    mt.append(c); the.append(mt);
    const kn = $('ul', 'cv-tien-ky-nang');
    // Chỉ kỹ năng có trò đo thật; cộng mọi trò của cùng kỹ năng (Đọc = điền từ + xếp câu)
    Object.keys(KY_NANG).forEach(k => {
      let d = 0, toi = 0;
      B.troChoi.forEach((t, i) => { if ((KY_NANG_TRO[t.loai] || KY_NANG_TRO[t.ma]) === k) { toi += t.luot.length; d += S.diem[i] || 0; } });
      if (!toi) return;
      const li = $('li');
      li.append($('span', 'cv-kn-ten', { vi: KY_NANG[k].bieu + ' ' + KY_NANG[k].vi, en: KY_NANG[k].bieu + ' ' + KY_NANG[k].en }));
      const thanh = $('span', 'cv-thanh'); const dau = $('span'); thanh.append(dau);
      dau.style.width = Math.round(d / toi * 100) + '%';
      li.append(thanh, $('span', 'cv-kn-so', { vi: d + '/' + toi, en: d + '/' + toi })); kn.append(li);
    });
    the.append(kn);
    the.append($('p', 'cv-nguong ' + (dat ? 'dat' : 'chua'), dat ? UI.datNguong : UI.chuaNguong));
    const hang = $('div', 'cv-hang-nut');
    const onLai = () => { S = moi(); sang(2); };
    if (dat) {
      const a = $('a', 'tc-nut chinh cv-a', UI.baiTiep); a.href = B.tiep.href; hang.append(a);
      const b = $('button', 'tc-nut cv-nut-phu', UI.onLai); b.type = 'button'; b.addEventListener('click', onLai); hang.append(b);
    } else {
      hang.append(nutChinh(UI.onLai, onLai));
      const a = $('a', 'tc-nut cv-nut-phu cv-a', UI.veDs); a.href = B.danhSach || '../../#cvcec'; hang.append(a);
    }
    the.append(hang);
  }

  function chay(D) {
    B = D; S = moi(); app = doc.getElementById('app');
    app.addEventListener('click', () => { daTuongTac = true; }, true);
    ve();
    if (root.VHNN) VHNN.khiDoi(() => ve('giu'));
    else doc.addEventListener('ttv-ngon-ngu', () => ve('giu'));
  }
  root.CV = { chay, cauCanDoc, _trangThai: () => S };
})(typeof window !== 'undefined' ? window : globalThis);
