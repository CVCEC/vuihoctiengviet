/* =====================================================================
   SONG NGỮ VI / EN cho góc Vui học tiếng Việt (29-11-2026)
   - Một nguồn sự thật: ngôn ngữ của bộ mẫu chung (TTV.ngonNgu(), sự kiện "ttv-ngon-ngu").
     Bộ mẫu nạp kiểu defer nên có thể chạy sau trang: lúc đầu đọc khoá "ttv-ngon-ngu" của bộ mẫu
     (chỉ đọc, không ghi, không thêm khoá mới), rồi theo TTV khi TTV sẵn sàng và khi người học đổi.
   - Cách dịch: bảng chuỗi (VHNN.them) + mẫu câu (VHNN.mau). Ở chế độ EN, mọi chữ giao diện trên trang
     (chữ, aria-label, title, placeholder, alt) có trong bảng được thay bằng tiếng Anh, kể cả chữ do
     bộ máy bài học vẽ sau (MutationObserver). Đổi lại VI thì trả về đúng chữ gốc.
   - Câu chữ bài học (từ, câu, bài đọc cần học) KHÔNG có trong bảng nên giữ nguyên tiếng Việt và được
     gắn lang="vi". Chữ tiếng Việt trong ngoặc “…” giữa câu tiếng Anh cũng được bọc lang="vi".
   - Khối tĩnh dài viết sẵn hai bản: phần tử data-nn="vi" / data-nn="en" (CSS ẩn bản không dùng).
   ===================================================================== */
(function () {
  'use strict';
  if (window.VHNN) return;

  const DICH = new Map();   // chữ gốc (đã chuẩn hoá) → tiếng Anh
  const MAU = [];           // [RegExp, chuỗi thay | hàm]
  const CHUA = new Set();   // chữ có chữ cái mà chưa dịch (để kiểm tra: phải đều là câu chữ bài học)
  const GOC = new WeakMap();   // nút chữ → { vi, en }
  const THUOC = new WeakMap(); // phần tử → { tên thuộc tính: { vi, en } }
  const THUOC_DICH = ['aria-label', 'title', 'placeholder', 'alt'];
  const ve = [];            // hàm vẽ lại khi đổi ngôn ngữ

  const chuan = s => String(s).normalize('NFC').replace(/\s+/g, ' ').trim();
  const coChu = s => /\p{L}/u.test(s);
  // Chữ tiếng Việt trong câu tiếng Anh: ⟪…⟫ (mẫu câu) hoặc “…” có dấu tiếng Việt
  const VI_DAU = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;

  function docNN() {
    try { if (window.TTV && TTV.ngonNgu) return TTV.ngonNgu() === 'en' ? 'en' : 'vi'; } catch (e) { /* bỏ qua */ }
    try { return localStorage.getItem('ttv-ngon-ngu') === 'en' ? 'en' : 'vi'; } catch (e) { return 'vi'; }
  }
  let nn = docNN();

  /* ---------- tra bảng ---------- */
  function tra(s, laThuoc) {
    const k = chuan(s);
    if (!k) return null;
    if (DICH.has(k)) return DICH.get(k);
    for (const [re, thay, chiThuoc] of MAU) {
      if (chiThuoc && !laThuoc) continue;
      const m = k.match(re);
      if (!m) continue;
      const kq = typeof thay === 'function' ? thay(m, dich) : k.replace(re, thay);
      if (kq != null) return kq;
    }
    // lời nhắc ghép từ nhiều câu: dịch được từng câu thì ghép lại
    const cau = k.split(/(?<=[.!?…])\s+(?=\S)/);
    if (cau.length > 1) {
      const en = cau.map(c => (DICH.has(c) ? DICH.get(c) : null));
      if (en.every(x => x != null)) return en.join(' ');
    }
    return null;
  }
  // dịch một chuỗi (giữ khoảng trắng hai đầu); không có trong bảng thì trả về null
  function dichHoacNull(s, laThuoc) {
    const en = tra(s, laThuoc);
    if (en == null) return null;
    const dau = /^\s*/.exec(s)[0], cuoi = /\s*$/.exec(s)[0];
    return dau + en + cuoi;
  }
  // dùng trong mẫu câu: dịch được thì dịch, không thì giữ tiếng Việt (đánh dấu ⟪…⟫)
  function dich(s) { const en = tra(s); return en != null ? en : '⟪' + s + '⟫'; }
  const boDau = s => String(s).replace(/[⟪⟫]/g, '');

  /* ---------- API cho trang ---------- */
  const VHNN = {
    nn: () => nn,
    T: (vi, en) => (nn === 'en' ? en : vi),
    // VHNN.them({ 'chữ gốc': 'English' })
    them(o) { for (const k in o) if (o[k] != null && o[k] !== '') DICH.set(chuan(k), o[k]); },
    mau(re, thay) { MAU.push([re, thay, false]); },
    // mẫu chỉ dùng cho thuộc tính (aria-label, title…), không đụng tới chữ hiện trên trang
    mauThuoc(re, thay) { MAU.push([re, thay, true]); },
    tx(s) { if (nn !== 'en' || s == null) return s; const en = dichHoacNull(String(s)); return en == null ? s : boDau(en); },
    khiDoi(fn) { ve.push(fn); },
    chuaDich: () => [...CHUA],
    coTrongBang: s => DICH.has(chuan(s)),
    apDung: () => apDung()
  };
  window.VHNN = VHNN;

  /* ---------- bỏ qua ---------- */
  function boQua(el) {
    if (!el || el.nodeType !== 1) return true;
    // khối viết sẵn hai bản, chữ do bộ mẫu tự dịch, phần trang đã tự gắn lang (lang="vi": câu chữ bài học; lang="en": lời giải thích có sẵn)
    return !!el.closest('script,style,noscript,textarea,svg,[contenteditable],[data-nn],[data-vh-tach],[data-vh-boc],[data-ttv-chan],.ttv-thanh,.ttv-man-khoa,.ttv-giong-hop,[lang]:not([data-vh-lang]):not(html)');
  }
  function langGan(el) { const x = el.closest('[lang]'); return x ? x.getAttribute('lang') : 'vi'; }
  function danhDauLang(el, lang) {
    if (el === document.documentElement || el.closest('head')) return;
    if (el.hasAttribute('lang') && !el.hasAttribute('data-vh-lang')) return;
    el.setAttribute('lang', lang); el.setAttribute('data-vh-lang', '');
  }

  /* ---------- dịch một nút chữ ---------- */
  function xuLyChu(t) {
    const p = t.parentNode;
    if (!p || p.nodeType !== 1) return;
    // chữ trong hình SVG (vòng quay, quả bóng…) là câu chữ bài học: gắn lang="vi" cho cả hình
    const svg = p.closest('svg');
    if (svg) { if (coChu(t.nodeValue) && svg.parentElement && !boQua(svg.parentElement)) danhDauLang(svg, 'vi'); return; }
    if (boQua(p)) return;
    const raw = t.nodeValue, rec = GOC.get(t);
    if (rec && raw === rec.en) return;
    if (!coChu(raw)) return;
    const en = dichHoacNull(raw);
    if (en != null) {
      GOC.set(t, { vi: raw, en: boDau(en) });
      if (p.closest('head')) { t.nodeValue = boDau(en); return; }
      if (/[⟪⟫]/.test(en) || /“[^”]*”/.test(en) && VI_DAU.test(en.match(/“[^”]*”/g).join(''))) tach(t, raw, en);
      else t.nodeValue = en;
      if (langGan(p) !== 'en') danhDauLang(p, 'en');
      return;
    }
    if (p.closest('head')) return;
    CHUA.add(chuan(raw));
    if (langGan(p) === 'vi') return;
    // nút cha có cả chữ đã dịch: bọc riêng phần tiếng Việt
    const coDich = [...p.childNodes].some(n => n !== t && n.nodeType === 3 && GOC.has(n));
    if (coDich || p === document.body) {
      const s = document.createElement('span'); s.setAttribute('lang', 'vi'); s.setAttribute('data-vh-boc', '');
      p.replaceChild(s, t); s.append(t);
    } else danhDauLang(p, 'vi');
  }
  // tách câu tiếng Anh có chữ tiếng Việt thành các mảnh, mảnh tiếng Việt mang lang="vi"
  function tach(t, raw, en) {
    const s = document.createElement('span'); s.setAttribute('data-vh-tach', ''); s._vhGoc = raw;
    const re = /⟪([^⟫]*)⟫|“([^”]*)”/g; let i = 0, m;
    while ((m = re.exec(en))) {
      if (m.index > i) s.append(en.slice(i, m.index));
      const vi = m[1] != null ? m[1] : m[2];
      if (m[1] == null && !VI_DAU.test(vi)) { s.append(m[0]); i = re.lastIndex; continue; }
      const v = document.createElement('span'); v.setAttribute('lang', 'vi');
      v.textContent = m[1] != null ? vi : '“' + vi + '”';
      s.append(v); i = re.lastIndex;
    }
    if (i < en.length) s.append(en.slice(i));
    s._vhEn = s.textContent;
    t.parentNode.replaceChild(s, t);
  }
  function xuLyThuoc(el, ten) {
    if (!el.hasAttribute(ten) || el.closest('[data-nn],[data-ttv-chan],.ttv-thanh,.ttv-man-khoa')) return;
    const v = el.getAttribute(ten); let r = THUOC.get(el); if (!r) { r = {}; THUOC.set(el, r); }
    if (r[ten] && r[ten].en === v) return;
    const en = coChu(v) ? dichHoacNull(v, true) : null;
    if (en == null) { delete r[ten]; return; }
    r[ten] = { vi: v, en: boDau(en) }; el.setAttribute(ten, boDau(en));
  }
  function xuLyCay(goc) {
    if (goc.nodeType === 3) { xuLyChu(goc); return; }
    if (goc.nodeType !== 1) return;
    if (goc.hasAttribute && goc.hasAttribute('data-vh-tach')) return;
    THUOC_DICH.forEach(a => xuLyThuoc(goc, a));
    if (goc.querySelectorAll) goc.querySelectorAll('[aria-label],[title],[placeholder],[alt]').forEach(el => THUOC_DICH.forEach(a => xuLyThuoc(el, a)));
    const w = document.createTreeWalker(goc, NodeFilter.SHOW_TEXT);
    const ds = []; let n; while ((n = w.nextNode())) ds.push(n);
    ds.forEach(xuLyChu);
  }

  /* ---------- trả về tiếng Việt ---------- */
  function traVe() {
    const goc = document.documentElement;
    goc.querySelectorAll('[data-vh-tach]').forEach(s => {
      // mảnh đã bị trang sửa chữ thì giữ chữ mới
      const t = document.createTextNode(s.textContent === s._vhEn ? s._vhGoc : s.textContent);
      s.parentNode.replaceChild(t, s);
    });
    goc.querySelectorAll('[data-vh-boc]').forEach(s => { const f = document.createDocumentFragment(); while (s.firstChild) f.append(s.firstChild); s.parentNode.replaceChild(f, s); });
    const w = document.createTreeWalker(goc, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { const r = GOC.get(n); if (r) { if (n.nodeValue === r.en) n.nodeValue = r.vi; GOC.delete(n); } }
    goc.querySelectorAll('[aria-label],[title],[placeholder],[alt]').forEach(el => {
      const r = THUOC.get(el); if (!r) return;
      for (const a in r) if (el.getAttribute(a) === r[a].en) el.setAttribute(a, r[a].vi);
      THUOC.delete(el);
    });
    goc.querySelectorAll('[data-vh-lang]').forEach(el => { el.removeAttribute('lang'); el.removeAttribute('data-vh-lang'); });
  }

  function ganGoc() {
    const h = document.documentElement;
    h.lang = nn; h.setAttribute('data-vh-nn', nn);
  }
  function apDung() {
    ganGoc();
    if (nn === 'en') xuLyCay(document.documentElement); else traVe();
    if (tb) tb.takeRecords();
  }

  /* ---------- theo dõi chữ vẽ thêm ---------- */
  let tb = null;
  function theoDoi() {
    if (!window.MutationObserver) return;
    tb = new MutationObserver(ds => {
      if (nn !== 'en') return;
      for (const r of ds) {
        if (r.type === 'childList') r.addedNodes.forEach(n => { if (n.isConnected) xuLyCay(n); });
        else if (r.type === 'characterData') { if (r.target.isConnected) xuLyChu(r.target); }
        else if (r.type === 'attributes' && r.target.isConnected) xuLyThuoc(r.target, r.attributeName);
      }
      tb.takeRecords();
    });
    tb.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: THUOC_DICH });
  }

  function datNN(m) {
    m = m === 'en' ? 'en' : 'vi';
    if (m === nn) return;
    nn = m;
    apDung();
    ve.forEach(fn => { try { fn(nn); } catch (e) { /* bỏ qua */ } });
  }

  ganGoc();
  theoDoi();
  document.addEventListener('ttv-ngon-ngu', e => datNN(e.detail && e.detail.ngonNgu));
  // bộ mẫu (defer) chạy xong trước DOMContentLoaded: theo ngôn ngữ của TTV một lần
  const theoTTV = () => { if (window.TTV && TTV.ngonNgu) datNN(TTV.ngonNgu()); if (nn === 'en') apDung(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', theoTTV); else setTimeout(theoTTV, 0);
  window.addEventListener('load', theoTTV);
})();
