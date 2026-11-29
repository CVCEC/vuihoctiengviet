#!/usr/bin/env node
/* Tạo bảng chuỗi tiếng Anh cho từng bài: quyen-N/bai-NN/en.js (VHNN.them({...})).
   Nguồn: tools/song-ngu/dich-bai.tsv (chữ gốc <TAB> tiếng Anh) – lời hướng dẫn của data.js, mo-rong.js
   (lenh, goiY, khen, xong, moTa, tuKiemTra, ghiChu, cột "Điểm ngữ pháp"…), và các cặp tiếng Anh có sẵn
   trong mo-rong.js (hoi → en, muc → mucEn, huong → en, giải thích ngữ pháp).
   Chữ trùng với câu chữ bài học (c, cau, tu, dung, sai…) KHÔNG đưa vào, để câu học luôn giữ tiếng Việt.
   Chạy:  node tools/tao_song_ngu.js          (ghi en.js)
          node tools/tao_song_ngu.js --thieu  (liệt kê chữ hướng dẫn chưa có bản tiếng Anh) */
'use strict';
const fs = require('fs'), vm = require('vm'), path = require('path');
const R = path.resolve(__dirname, '..');
const TSV = path.join(__dirname, 'song-ngu', 'dich-bai.tsv');
const nfc = s => String(s).normalize('NFC').replace(/\s+/g, ' ').trim();

// trường là lời hướng dẫn / giao diện
const HD = new Set('lenh goiY goiYChoi tenChoi khen xong ghiAm nut troChoi tenLuyen moTa chuDe cot tenA tenB noiDung luat ket loi ghiChu tuKiemTra trich'.split(' '));
// trường là câu chữ bài học
const ND = new Set('c cau tu dung sai nghe chu goi doc dap tieng biet kho co khong chon viDu mauCau mauSai mauToi khung a b hang phan dich van to them ai nhan'.split(' '));

const dich = new Map();
if (fs.existsSync(TSV)) for (const dong of fs.readFileSync(TSV, 'utf8').split('\n')) {
  if (!dong.trim() || dong[0] === '#') continue;
  const [vi, en] = dong.split('\t');
  if (vi && en) dich.set(nfc(vi), en.trim());
}

function docBai(d) {
  let src = '';
  for (const f of ['data.js', 'mo-rong.js']) if (fs.existsSync(path.join(d, f))) src += fs.readFileSync(path.join(d, f), 'utf8') + '\n';
  src += '\n;this.__B=[typeof BAI_HOC!=="undefined"?BAI_HOC:null,typeof MO_RONG!=="undefined"?MO_RONG:null];';
  const ctx = { window: {}, document: {} }; vm.runInNewContext(src, ctx);
  return ctx.__B;
}

// chữ đã có trong bảng chung (assets/js/song-ngu-chung.js) hoặc khớp một mẫu câu ở đó
const CHUNG = new Map(), MAU = [];
vm.runInNewContext(fs.readFileSync(path.join(R, 'assets/js/song-ngu-chung.js'), 'utf8'),
  { window: { VHNN: { them: o => { for (const k in o) CHUNG.set(nfc(k), o[k]); }, mau: re => MAU.push(re), mauThuoc: () => {} } } });
const coChung = s => CHUNG.has(s) || MAU.some(re => re.test(s));

const thieu = new Map();
let soBai = 0;
for (const q of ['quyen-1', 'quyen-2']) for (const b of fs.readdirSync(path.join(R, q)).sort()) {
  const d = path.join(R, q, b);
  if (!fs.existsSync(path.join(d, 'data.js'))) continue;
  const [B, M] = docBai(d);
  const can = new Set(), noiDung = new Set(), cap = new Map();
  (function walk(o, k, cha) {
    if (typeof o === 'string') {
      if (ND.has(k)) noiDung.add(nfc(o));
      if (HD.has(k)) can.add(nfc(o));
      if (k === 'ten' && /^(Hội thoại [AB] – |Đoạn mẫu)/.test(o)) can.add(nfc(o));
      return;
    }
    if (Array.isArray(o)) o.forEach(x => walk(x, k, cha));
    else if (o && typeof o === 'object') for (const kk in o) walk(o[kk], kk, o);
  })([B, M], '', null);
  if (M) for (const bt of M.bt) {
    if (bt.muc && bt.mucEn) cap.set(nfc(bt.muc), bt.mucEn.replace(/^Goal:\s*/, ''));
    else if (bt.muc) can.add(nfc(bt.muc));
    if (bt.bang) bt.bang.dong.forEach(r => { can.add(nfc(r[0])); if (Array.isArray(r[2])) cap.set(nfc(r[2][0]), r[2][1]); });
    if (bt.muc_) for (const k in bt.muc_) { const m = bt.muc_[k]; if (m.en) cap.set(nfc(m.huong), m.en); else can.add(nfc(m.huong)); }
    (bt.cauHoi || []).forEach(x => { if (x.en) cap.set(nfc(x.hoi), x.en); else can.add(nfc(x.hoi)); });
  }
  const bang = {};
  for (const [vi, en] of cap) if (!noiDung.has(vi)) bang[vi] = en;
  for (const vi of can) {
    if (noiDung.has(vi) || bang[vi]) continue;
    if (dich.has(vi)) { if (dich.get(vi) !== '=') bang[vi] = dich.get(vi); }
    else if (!coChung(vi)) (thieu.get(vi) || thieu.set(vi, []).get(vi)).push(q + '/' + b);
  }
  const ra = '/* Tự tạo bằng tools/tao_song_ngu.js – KHÔNG sửa tay. Bản tiếng Anh của lời hướng dẫn trong bài này. */\n' +
    'window.VHNN && VHNN.them(' + JSON.stringify(bang, null, 0).replace(/","/g, '",\n"') + ');\n';
  fs.writeFileSync(path.join(d, 'en.js'), ra);
  soBai++;
}
if (process.argv.includes('--thieu')) for (const [vi, ds] of thieu) console.log(vi + '\t' + ds[0]);
console.error('Đã ghi en.js cho ' + soBai + ' bài; còn ' + thieu.size + ' chữ hướng dẫn chưa có bản tiếng Anh.');
