/* Chương trình CVCEC · Bậc 2 · Bài 2 (cv-b2-02) – theo khung CVCEC duyệt 30-11-2026.
   Chủ điểm: mon-an (đi chợ, hỏi giá). Ngữ pháp vui: so sánh hơn / nhất / bằng.
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách). Bộ máy: chuong-trinh/cv.js (khuôn bài mẫu cv-b2-01).
   Chữ { vi, en }: lời hướng dẫn, giải thích (đổi theo VI/EN). Chữ thường: câu chữ bài học, luôn tiếng Việt. */
const BAI_HOC = {
  ma: 'cv-b2-02', bac: 2, so: 2, chuDiem: 'mon-an',
  nhan: { vi: 'Chương trình CVCEC · Bậc 2 · Bài 2', en: 'CVCEC Programme · Level 2 · Lesson 2' },
  ten: 'Đi chợ, hỏi giá', tenEn: 'At the market: asking prices',
  mucTieu: { chu: 'Mình hỏi giá, so sánh và mua được đồ ở chợ.', en: 'I can ask prices, compare and buy things at the market.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Xoài', 'rẻ hơn', 'nho.'],
    congThuc: [
      { chu: { vi: 'cái này', en: 'thing A' } },
      { chu: { vi: 'tính từ', en: 'adjective' } },
      { chu: 'hơn · bằng · nhất', nhan: true },
      { chu: { vi: 'cái kia', en: 'thing B' } }
    ],
    cau: [
      { chu: 'Xoài rẻ hơn nho.', en: 'Mangoes are cheaper than grapes.' },
      { chu: 'Sầu riêng đắt nhất chợ.', en: 'Durian is the most expensive fruit in the market.' },
      { chu: 'Cam đắt bằng quýt.', en: 'Oranges cost the same as mandarins.' }
    ],
    // Từ mới của bài: hai miền gọi khác nhau, giữ cả hai (bình duyệt 01-12-2026)
    tuMoi: [
      { chu: 'cân', nhan: { vi: 'miền Bắc', en: 'North' }, en: '1 kilo' },
      { chu: 'ký', nhan: { vi: 'miền Nam', en: 'South' }, en: '1 kilo' }
    ]
  },
  troChoi: [
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Nho bảy mươi nghìn một cân, xoài ba mươi nghìn. Xoài rẻ', sau: 'nho.', chon: ['hơn', 'nhất', 'bằng'], dung: 0,
          goiY: [ null,
            { vi: 'So hai thứ: dùng “hơn”.', en: 'Comparing two things: use “hơn”.' },
            { vi: 'Hai giá khác nhau, không “bằng”.', en: 'The prices differ, so not “bằng”.' }
          ] },
        { truoc: 'Sầu riêng đắt', sau: 'trong các loại quả ở sạp này.', chon: ['bằng', 'nhất', 'hơn'], dung: 1,
          goiY: [
            { vi: 'So với tất cả: dùng “nhất”.', en: 'Compared with all of them: use “nhất”.' }, null,
            { vi: '“Hơn” so hai thứ. Đây là tất cả.', en: '“Hơn” compares two. Here it is all of them.' }
          ] },
        { truoc: 'Cam bốn mươi nghìn, quýt cũng bốn mươi nghìn. Cam đắt', sau: 'quýt.', chon: ['hơn', 'bằng', 'nhất'], dung: 1,
          goiY: [
            { vi: 'Hai giá như nhau: dùng “bằng”.', en: 'Same price: use “bằng”.' }, null,
            { vi: 'Hai giá như nhau: dùng “bằng”.', en: 'Same price: use “bằng”.' }
          ] }
      ] },
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn tranh đúng.', en: 'Listen, pick the picture.' },
      luot: [
        { chu: 'Cam bốn mươi nghìn một cân.', tu: 'bốn mươi nghìn', dung: 1, tranh: [
          { bieu: '💵', ten: '14.000 đồng', loi: 'nghia', goiY: { vi: 'Nghe lại: “bốn mươi”, không phải “mười bốn”.', en: 'Listen again: “bốn mươi” (40), not “mười bốn” (14).' } },
          { bieu: '💵', ten: '40.000 đồng' },
          { bieu: '💵', ten: '400.000 đồng', loi: 'nghia', goiY: { vi: 'Nghe lại: “nghìn”, không phải “trăm nghìn”.', en: 'Listen again: “nghìn” (thousand), not “trăm nghìn”.' } }
        ] },
        { chu: 'Ở sạp này, xoài rẻ nhất.', tu: 'xoài', dung: 0, tranh: [
          { bieu: '🥭', ten: 'xoài' },
          { bieu: '🍇', ten: 'nho', loi: 'nghia', goiY: { vi: 'Nghe lại quả đứng trước “rẻ nhất”.', en: 'Listen again for the fruit before “rẻ nhất”.' } },
          { bieu: '🍍', ten: 'dứa', loi: 'nghia', goiY: { vi: 'Nghe lại quả đứng trước “rẻ nhất”.', en: 'Listen again for the fruit before “rẻ nhất”.' } }
        ] },
        { chu: 'Chị ơi, cho em hai cân cam.', tu: 'hai cân cam', dung: 2, tranh: [
          { bieu: '🍊', ten: 'hai quả cam', loi: 'nghia', goiY: { vi: 'Nghe lại: “cân”, không phải “quả”.', en: 'Listen again: “cân” (kilo), not “quả” (piece).' } },
          { bieu: '🍎', ten: 'hai cân táo', loi: 'nghia', goiY: { vi: 'Nghe lại tên quả.', en: 'Listen again for the fruit.' } },
          { bieu: '⚖️', ten: 'hai cân cam' }
        ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (cái được so), tt (tính từ), ss (hơn/bằng/nhất), bo (cái kia, nơi), phu (có … không)
      luot: [
        { manh: [['Táo', 'chu'], ['đắt', 'tt'], ['hơn', 'ss'], ['chuối.', 'bo']], tron: [2, 0, 3, 1] },
        { manh: [['Hàng này', 'chu'], ['rẻ', 'tt'], ['nhất', 'ss'], ['chợ.', 'bo']], tron: [3, 2, 0, 1] },
        { manh: [['Cam', 'chu'], ['có', 'phu'], ['ngọt', 'tt'], ['bằng', 'ss'], ['quýt', 'bo'], ['không?', 'phu']], tron: [3, 5, 0, 4, 1, 2] }
      ],
      goiY: {
        'tt>ss': { vi: 'Tính từ đứng trước “hơn, bằng, nhất”.', en: 'The adjective comes before “hơn, bằng, nhất”.' },
        'tt>bo': { vi: 'Tính từ đứng ngay sau cái được so.', en: 'The adjective comes right after the first thing.' },
        'ss>bo': { vi: '“hơn, bằng, nhất” đứng ngay sau tính từ.', en: '“hơn, bằng, nhất” come right after the adjective.' },
        'chu': { vi: 'Câu bắt đầu bằng cái được so.', en: 'Start with the thing being compared.' },
        'phu': { vi: 'Câu hỏi: có … không?', en: 'Question pattern: có … không?' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  qua: {
    bieu: '🛶', ten: 'Chợ nổi Cái Răng',
    dong: [
      { chu: 'Chợ nổi Cái Răng ở Cần Thơ họp trên sông từ sáng sớm.', en: 'Cái Răng floating market in Cần Thơ opens on the river at dawn.' },
      { chu: 'Mỗi ghe treo hàng lên “cây bẹo” để khách nhìn từ xa.', en: 'Each boat hangs its goods on a tall pole, the “cây bẹo”, so buyers can see from afar.' },
      { chu: 'Chị ơi, xoài bao nhiêu tiền một ký?', en: 'Excuse me, how much is a kilo of mangoes? (“ký” in the South = “cân” in the North.)', noi: true }
    ]
  },
  tiep: { href: '../cv-b2-03/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
