/* Chương trình CVCEC · Bậc 2 · Bài 2 (cv-b2-02) – theo khung CVCEC duyệt 30-11-2026.
   Chủ điểm: mon-an (đi chợ, hỏi giá). Ngữ pháp vui: so sánh hơn / nhất / bằng.
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách). Bộ máy: chuong-trinh/cv.js (khuôn bài mẫu cv-b2-01).
   Chữ { vi, en }: lời hướng dẫn, giải thích (đổi theo VI/EN). Chữ thường: câu chữ bài học, luôn tiếng Việt. */
const BAI_HOC = {
  ma: 'cv-b2-02', bac: 2, so: 2, chuDiem: 'mon-an',
  nhan: { vi: 'Chương trình CVCEC · Bậc 2 · Bài 2', en: 'CVCEC Programme · Level 2 · Lesson 2' },
  ten: 'Đi chợ, hỏi giá', tenEn: 'At the market: asking prices',
  mucTieu: { chu: 'Hôm nay tôi học: hỏi giá, so sánh và mua đồ ở chợ.', en: 'Today’s lesson: asking prices, comparing and buying things at the market.' },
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
          ] },
        { truoc: 'Quả dưa hấu này to', sau: 'quả bí đỏ kia. Hai quả to như nhau.', chon: ['hơn', 'bằng', 'nhất'], dung: 1,
          goiY: [
            { vi: '“To như nhau”: dùng “bằng”.', en: '“The same size”: use “bằng”.' }, null,
            { vi: 'So hai quả, không dùng “nhất”.', en: 'Comparing two things: not “nhất”.' }
          ] },
        { truoc: 'Hôm nay rau muống mười nghìn một bó, rau cải mười lăm nghìn. Rau muống rẻ', sau: 'rau cải.', chon: ['bằng', 'hơn', 'nhất'], dung: 1,
          goiY: [
            { vi: 'Hai giá khác nhau, không “bằng”.', en: 'The prices differ, so not “bằng”.' }, null,
            { vi: 'So hai thứ: dùng “hơn”.', en: 'Comparing two things: use “hơn”.' }
          ] },
        { truoc: 'Bà bán ba loại gạo. Gạo tám là loại thơm', sau: 'trong ba loại.', chon: ['nhất', 'hơn', 'bằng'], dung: 0,
          goiY: [ null,
            { vi: '“Trong ba loại”: so với tất cả.', en: '“Of the three”: compared with all of them.' },
            { vi: '“Trong ba loại”: so với tất cả, dùng “nhất”.', en: '“Of the three”: compared with all, use “nhất”.' }
          ] },
        { truoc: '– Chị ơi, xoài này có ngọt', sau: 'xoài hôm qua không? – Ngọt hơn em ạ!', chon: ['nhất', 'bằng', 'rất'], dung: 1,
          goiY: [
            { vi: 'Hỏi so hai thứ: “có … bằng … không?”', en: 'To compare two things: “có … bằng … không?”' }, null,
            { vi: '“Rất” không đứng trước cái để so.', en: '“Rất” (very) can’t introduce the thing compared.' }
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
        ] },
        { chu: 'Một ký nho giá chín mươi nghìn.', tu: 'chín mươi nghìn', dung: 2, tranh: [
          { bieu: '💵', ten: '19.000 đồng', loi: 'nghia', goiY: { vi: 'Nghe lại: “chín mươi”, không phải “mười chín”.', en: 'Listen again: “chín mươi” (90), not “mười chín” (19).' } },
          { bieu: '💵', ten: '900.000 đồng', loi: 'nghia', goiY: { vi: 'Nghe lại: “nghìn”, không phải “trăm nghìn”.', en: 'Listen again: “nghìn” (thousand), not “trăm nghìn”.' } },
          { bieu: '💵', ten: '90.000 đồng' }
        ] },
        { chu: 'Quả dưa hấu to nhất sạp.', tu: 'dưa hấu', dung: 1, tranh: [
          { bieu: '🍋', ten: 'chanh', loi: 'nghia', goiY: { vi: 'Nghe lại quả đứng trước “to nhất”.', en: 'Listen again for the fruit before “to nhất”.' } },
          { bieu: '🍉', ten: 'dưa hấu' },
          { bieu: '🍐', ten: 'lê', loi: 'nghia', goiY: { vi: 'Nghe lại quả đứng trước “to nhất”.', en: 'Listen again for the fruit before “to nhất”.' } }
        ] },
        { chu: 'Cho em nửa cân thịt bò.', tu: 'nửa cân thịt bò', dung: 0, tranh: [
          { bieu: '🥩', ten: 'nửa cân thịt bò' },
          { bieu: '🥩', ten: 'năm cân thịt bò', loi: 'nghia', goiY: { vi: 'Nghe lại: “nửa”, không phải “năm”.', en: 'Listen again: “nửa” (half), not “năm” (five).' } },
          { bieu: '🍗', ten: 'nửa cân thịt gà', loi: 'nghia', goiY: { vi: 'Nghe lại: thịt gì?', en: 'Listen again: which meat?' } }
        ] },
        { chu: 'Chị ơi, hai bó rau muống bao nhiêu tiền?', tu: 'rau muống', dung: 0, tranh: [
          { bieu: '🥬', ten: 'rau muống' },
          { bieu: '🥕', ten: 'cà rốt', loi: 'nghia', goiY: { vi: 'Nghe lại thứ sau “hai bó”.', en: 'Listen again for the thing after “hai bó”.' } },
          { bieu: '🧅', ten: 'hành tây', loi: 'nghia', goiY: { vi: 'Nghe lại thứ sau “hai bó”.', en: 'Listen again for the thing after “hai bó”.' } }
        ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (cái được so), tt (tính từ), ss (hơn/bằng/nhất), bo (cái kia, nơi), phu (có … không)
      luot: [
        { manh: [['Táo', 'chu'], ['đắt', 'tt'], ['hơn', 'ss'], ['chuối.', 'bo']], tron: [2, 0, 3, 1] },
        { manh: [['Hàng này', 'chu'], ['rẻ', 'tt'], ['nhất', 'ss'], ['chợ.', 'bo']], tron: [3, 2, 0, 1] },
        { manh: [['Cam', 'chu'], ['có', 'phu'], ['ngọt', 'tt'], ['bằng', 'ss'], ['quýt', 'bo'], ['không?', 'phu']], tron: [3, 5, 0, 4, 1, 2] },
        { manh: [['Dưa hấu', 'chu'], ['nặng', 'tt'], ['hơn', 'ss'], ['bưởi.', 'bo']], tron: [3, 0, 2, 1] },
        { manh: [['Sạp này', 'chu'], ['đông', 'tt'], ['nhất', 'ss'], ['chợ.', 'bo']], tron: [1, 3, 0, 2] },
        { manh: [['Chuối', 'chu'], ['rẻ', 'tt'], ['bằng', 'ss'], ['ổi.', 'bo']], tron: [2, 3, 1, 0] },
        { manh: [['Hàng này', 'chu'], ['có', 'phu'], ['tươi', 'tt'], ['hơn', 'ss'], ['hàng kia', 'bo'], ['không?', 'phu']], tron: [4, 1, 5, 3, 0, 2] }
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
  // Đợt C: đoạn nghe (tính vào Nghe) và nhiệm vụ viết (danh sách đi chợ, máy chấm hình thức)
  doanNghe: {
    bieu: '🛒', kieu: { vi: 'Lời người bán hàng', en: 'A market seller' },
    tinhHuong: { vi: 'Chị bán hoa quả ở chợ nói giá với khách.', en: 'A fruit seller at the market tells a customer the prices.' },
    mien: { vi: 'Người bán nói giọng miền Nam: “ký” = “cân”, “trái cây” = “hoa quả”.', en: 'The seller uses Southern words: “ký” = “cân” (kilo), “trái cây” = “hoa quả” (fruit).' },
    cau: [
      'Em ơi, vào xem hàng đi em, trái cây mới về sáng nay nè!',
      'Xoài cát bốn mươi lăm nghìn một ký, ngọt lắm.',
      'Cam sành ba mươi nghìn một ký, rẻ hơn xoài mà nhiều nước.',
      'Nho thì đắt hơn, tám mươi nghìn một ký.',
      'Sầu riêng là đắt nhất, một trăm hai mươi nghìn một ký.',
      'Còn chuối thì rẻ nhất chợ, hai mươi nghìn một nải thôi.',
      'Ổi cũng hai mươi nghìn, giá bằng chuối.',
      'Dưa hấu bán theo trái, trái lớn năm mươi nghìn, trái nhỏ ba mươi nghìn.',
      'Bơ hôm nay hết rồi em, mai mới có.',
      'Em mua hai ký cam thì chị bớt cho năm nghìn.',
      'Hôm nay chợ đông, em mua sớm thì hàng còn tươi.',
      'Em lấy gì, chị lựa cho trái ngon nhất nha!'
    ],
    hoi: [
      { hoi: 'Một ký cam sành giá bao nhiêu?', en: 'How much is a kilo of cam sành oranges?', chon: ['13.000 đồng', '30.000 đồng', '45.000 đồng'], dung: 1 },
      { hoi: 'Loại quả nào đắt nhất?', en: 'Which fruit is the most expensive?', chon: ['Nho', 'Xoài cát', 'Sầu riêng'], dung: 2 },
      { hoi: 'Ổi giá bằng loại quả nào?', en: 'Guavas cost the same as which fruit?', chon: ['Chuối', 'Cam sành', 'Dưa hấu'], dung: 0 },
      { hoi: 'Mua hai ký cam thì người bán làm gì?', en: 'What does the seller do if you buy two kilos of oranges?', chon: ['Bớt năm nghìn', 'Tặng một nải chuối', 'Lựa trái nhỏ'], dung: 0 }
    ]
  },
  nhiemVu: {
    loai: 'viet', kieu: 'danh-sach', soCau: [5, 7],
    tinhHuong: { vi: 'Cuối tuần bạn mời bạn bè đến ăn cơm. Viết danh sách đi chợ.', en: 'You’ve invited friends for dinner this weekend. Write a shopping list.' },
    y: [
      { vi: '5–7 thứ cần mua, mỗi dòng một thứ.', en: '5–7 things to buy, one per line.' },
      { vi: 'Mỗi dòng có số lượng: 2 cân, 1 bó, 10 quả…', en: 'A quantity on every line: 2 cân, 1 bó, 10 quả…' },
      { vi: 'Một dòng có ghi chú so sánh, ví dụ: (rẻ hơn nho).', en: 'One line with a comparison note, e.g. (rẻ hơn nho).' }
    ],
    moiDong: { ten: { vi: 'mỗi dòng có số lượng', en: 'a quantity on every line' }, so: true,
      tu: ['một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười', 'nửa', 'mấy', 'vài'] },
    canDung: [
      { ten: { vi: 'đơn vị: cân / ký / quả / bó…', en: 'units: cân / ký / quả / bó…' }, tu: ['cân', 'ký', 'kí', 'kg', 'lạng', 'quả', 'trái', 'bó', 'hộp', 'chai', 'gói', 'con', 'nải', 'túi', 'lon'] },
      { ten: { vi: 'so sánh: hơn / nhất / bằng', en: 'a comparison: hơn / nhất / bằng' }, tu: ['hơn', 'nhất', 'bằng'] }
    ],
    goiYO: 'Ví dụ: 2 cân thịt gà',
    mau: '2 cân thịt gà\n1 con cá chép to\n3 bó rau muống\n1 cân xoài (rẻ hơn nho)\n10 quả trứng\n2 chai nước ngọt'
  },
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
