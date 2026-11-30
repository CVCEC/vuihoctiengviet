/* Chương trình CVCEC · Bậc 2 · Bài 1 (cv-b2-01) – BÀI MẪU, chờ CVCEC duyệt (30-11-2026).
   Chủ điểm: mon-an (Món ăn, đi chợ, gọi món). Ngữ pháp vui: muốn / thích / cần + động từ.
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách). Thứ tự kiến thức tham chiếu:
   Binh Ngo, Vietnamese: An Essential Grammar (Routledge, 2020); Tri C. Tran, Essential Vietnamese Grammar (Tuttle).
   Vòng học 5 bước (chuong-trinh/cv.js): Nghe câu mục tiêu → Xem mẫu → Chơi (3 trò × 3 lượt) → Sao và bưu thiếp → Bài tiếp / Ôn lại.
   Chữ { vi, en }: lời hướng dẫn và giải thích (đổi theo VI/EN). Chữ thường (chu, manh…): câu chữ bài học, luôn tiếng Việt.
   Âm thanh: TTV.phat({ tep, chu }); tệp giọng AI của trường lấy từ am-ai.js (tools/thieu_tieng.js --gan), chưa có thì giọng máy. */
const BAI_HOC = {
  ma: 'cv-b2-01', bac: 2, so: 1, chuDiem: 'mon-an',
  nhan: { vi: 'Chương trình CVCEC · Bậc 2 · Bài 1', en: 'CVCEC Programme · Level 2 · Lesson 1' },
  ten: 'Tôi muốn gọi món', tenEn: 'I’d like to order',
  // 1. Nghe câu mục tiêu
  mucTieu: { chu: 'Mình gọi được món và nói được điều mình muốn, thích, cần.', en: 'I can order food and say what I want, like and need.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  // 2. Xem mẫu: hình động 2 giây ghép câu, rồi công thức và 3 câu mẫu
  mau: {
    hinhDong: ['Tôi', 'muốn', 'ăn', 'phở.'],
    congThuc: [
      { chu: { vi: 'người', en: 'person' } },
      { chu: 'muốn · thích · cần', nhan: true },
      { chu: { vi: 'động từ', en: 'verb' } },
      { chu: { vi: 'món, việc', en: 'thing' } }
    ],
    cau: [
      { chu: 'Tôi muốn ăn phở.', en: 'I want to eat phở.' },
      { chu: 'Anh ấy thích uống cà phê sữa đá.', en: 'He likes drinking iced milk coffee.' },
      { chu: 'Mẹ cần mua rau.', en: 'Mum needs to buy vegetables.' }
    ]
  },
  // 3. Chơi: mỗi trò 3 lượt; điểm = số lượt đúng ngay lần đầu
  troChoi: [
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn tranh đúng.', en: 'Listen, pick the picture.' },
      luot: [
        { chu: 'Tôi muốn ăn phở.', tu: 'phở', dung: 0, tranh: [
          { bieu: '🍜', ten: 'phở' },
          { bieu: '🥖', ten: 'bánh mì', loi: 'nghia', goiY: { vi: 'Nghe lại món sau “ăn”.', en: 'Listen again for the dish after “ăn”.' } },
          { bieu: '🍚', ten: 'cơm', loi: 'nghia', goiY: { vi: 'Nghe lại món sau “ăn”.', en: 'Listen again for the dish after “ăn”.' } }
        ] },
        { chu: 'Anh ấy thích uống cà phê.', tu: 'cà phê', dung: 2, tranh: [
          { bieu: '🍜', ten: 'phở', loi: 'ngu-phap', goiY: { vi: '“Uống” đi với đồ uống.', en: '“Uống” (drink) goes with drinks.' } },
          { bieu: '🍊', ten: 'nước cam', loi: 'nghia', goiY: { vi: 'Nghe lại đồ uống sau “uống”.', en: 'Listen again for the drink after “uống”.' } },
          { bieu: '☕', ten: 'cà phê' }
        ] },
        { chu: 'Mẹ cần mua cá.', tu: 'cá', dung: 1, tranh: [
          { bieu: '🥚', ten: 'trứng', loi: 'nghia', goiY: { vi: 'Nghe lại thứ sau “mua”.', en: 'Listen again for the thing after “mua”.' } },
          { bieu: '🐟', ten: 'cá' },
          { bieu: '🥬', ten: 'rau', loi: 'nghia', goiY: { vi: 'Nghe lại thứ sau “mua”.', en: 'Listen again for the thing after “mua”.' } }
        ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (người), tt (muốn/thích/cần), dt (động từ), bo (món, việc), phu (có … không)
      luot: [
        { manh: [['Tôi', 'chu'], ['muốn', 'tt'], ['gọi', 'dt'], ['một bát phở bò.', 'bo']], tron: [3, 1, 0, 2] },
        { manh: [['Chúng tôi', 'chu'], ['cần', 'tt'], ['mua', 'dt'], ['hai cân xoài.', 'bo']], tron: [2, 3, 1, 0] },
        { manh: [['Chị', 'chu'], ['có', 'phu'], ['thích', 'tt'], ['ăn', 'dt'], ['bún chả', 'bo'], ['không?', 'phu']], tron: [4, 2, 5, 0, 3, 1] }
      ],
      goiY: {
        'tt>dt': { vi: '“muốn, thích, cần” đứng trước động từ.', en: '“muốn, thích, cần” come before the verb.' },
        'dt>bo': { vi: 'Động từ đứng trước món.', en: 'The verb comes before the thing.' },
        'tt>bo': { vi: '“muốn, thích, cần” đứng trước động từ.', en: '“muốn, thích, cần” come before the verb.' },
        'chu': { vi: 'Câu bắt đầu bằng người.', en: 'Start with the person.' },
        'phu': { vi: 'Câu hỏi: có … không?', en: 'Question pattern: có … không?' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Em rất', sau: 'ăn xoài. Ngày nào em cũng ăn.', chon: ['muốn', 'thích', 'cần'], dung: 1,
          goiY: [
            { vi: '“Ngày nào cũng ăn”: đó là sở thích.', en: '“Every day”: it is something you enjoy.' }, null,
            { vi: '“Cần” là phải làm. Đây là sở thích.', en: '“Cần” means need to. This is a liking.' }
          ] },
        { truoc: 'Bác sĩ nói: ông', sau: 'uống nhiều nước.', chon: ['thích', 'muốn', 'cần'], dung: 2,
          goiY: [
            { vi: 'Bác sĩ dặn việc phải làm.', en: 'The doctor says what he must do.' },
            { vi: 'Bác sĩ dặn việc phải làm.', en: 'The doctor says what he must do.' }, null
          ] },
        { truoc: '– Anh', sau: 'uống gì ạ? – Cho tôi một ly trà đá.', chon: ['muốn', 'cần', 'thích'], dung: 0,
          goiY: [ null,
            { vi: 'Ở quán, hỏi gọi gì: dùng “muốn”.', en: 'To ask for an order, use “muốn”.' },
            { vi: '“Thích” hỏi sở thích, không phải gọi món.', en: '“Thích” asks about likes, not an order.' }
          ] }
      ] }
  ],
  // 4. Quà văn hoá: bưu thiếp
  qua: {
    bieu: '🍜', ten: 'Phở',
    dong: [
      { chu: 'Phở là món ăn sáng quen thuộc của người Hà Nội.', en: 'Phở is a breakfast favourite in Hà Nội.' },
      { chu: 'Miền Bắc nói “bát phở”, miền Nam nói “tô phở”.', en: 'In the North people say “bát phở” (bowl); in the South, “tô phở”.' },
      { chu: 'Cho tôi một bát phở bò tái.', en: 'A bowl of rare-beef phở, please.', noi: true }
    ]
  },
  // 5. Bài tiếp (bài 2 đang soạn: về danh sách Chương trình CVCEC)
  tiep: { href: '../../#cvcec' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
