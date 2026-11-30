/* Chương trình CVCEC · Bậc 2 · Bài 3 (cv-b2-03) – theo khung CVCEC duyệt 30-11-2026.
   Chủ điểm: sinh-hoat (một ngày của tôi). Ngữ pháp vui: trước khi / sau khi.
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách). Bộ máy: chuong-trinh/cv.js (khuôn bài mẫu cv-b2-01).
   Chữ { vi, en }: lời hướng dẫn, giải thích (đổi theo VI/EN). Chữ thường: câu chữ bài học, luôn tiếng Việt. */
const BAI_HOC = {
  ma: 'cv-b2-03', bac: 2, so: 3, chuDiem: 'sinh-hoat',
  nhan: { vi: 'Chương trình CVCEC · Bậc 2 · Bài 3', en: 'CVCEC Programme · Level 2 · Lesson 3' },
  ten: 'Một ngày của tôi', tenEn: 'My day',
  mucTieu: { chu: 'Mình kể được một ngày của mình theo thứ tự.', en: 'I can describe my day in order.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Tôi uống cà phê', 'trước khi', 'đi làm.'],
    congThuc: [
      { chu: { vi: 'việc 1', en: 'action 1' } },
      { chu: 'trước khi · sau khi', nhan: true },
      { chu: { vi: 'việc 2', en: 'action 2' } }
    ],
    cau: [
      { chu: 'Tôi uống cà phê trước khi đi làm.', en: 'I have coffee before going to work.' },
      { chu: 'Sau khi ăn tối, tôi đọc sách.', en: 'After dinner, I read.' },
      { chu: 'Tôi thường tắm trước khi đi ngủ.', en: 'I usually shower before going to bed.' }
    ]
  },
  troChoi: [
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (người), dt (việc chính), lk (trước khi/sau khi), bo (việc kia);
      //      câu mở đầu bằng "Sau khi": lk0 (Sau khi), dt0 (việc), chu2 (người)
      luot: [
        { manh: [['Tôi', 'chu'], ['đánh răng', 'dt'], ['trước khi', 'lk'], ['ăn sáng.', 'bo']], tron: [2, 3, 0, 1] },
        { manh: [['Sau khi', 'lk0'], ['tan làm,', 'dt0'], ['chị ấy', 'chu2'], ['đi chợ.', 'bo']], tron: [2, 3, 1, 0] },
        { manh: [['Anh ấy', 'chu'], ['tập thể dục', 'dt'], ['sau khi', 'lk'], ['thức dậy.', 'bo']], tron: [3, 2, 0, 1] }
      ],
      goiY: {
        'dt>lk': { vi: 'Nói việc chính trước, rồi “trước khi / sau khi”.', en: 'Say the main action first, then “trước khi / sau khi”.' },
        'dt>bo': { vi: 'Nói việc chính trước, rồi “trước khi / sau khi”.', en: 'Say the main action first, then “trước khi / sau khi”.' },
        'lk>bo': { vi: '“trước khi, sau khi” đứng ngay trước việc kia.', en: '“trước khi, sau khi” come right before the other action.' },
        'lk0>dt0': { vi: 'Câu này mở đầu bằng “Sau khi”.', en: 'This sentence starts with “Sau khi”.' },
        'lk0>chu2': { vi: 'Câu này mở đầu bằng “Sau khi”.', en: 'This sentence starts with “Sau khi”.' },
        'lk0>bo': { vi: 'Câu này mở đầu bằng “Sau khi”.', en: 'This sentence starts with “Sau khi”.' },
        'dt0>chu2': { vi: 'Sau “Sau khi” là việc làm trước.', en: 'After “Sau khi” comes the first action.' },
        'dt0>bo': { vi: 'Sau “Sau khi” là việc làm trước.', en: 'After “Sau khi” comes the first action.' },
        'chu2>bo': { vi: 'Sau dấu phẩy là người làm việc.', en: 'After the comma comes the person.' },
        'chu': { vi: 'Câu bắt đầu bằng người.', en: 'Start with the person.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } },
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn việc làm trước.', en: 'Listen, pick what comes first.' },
      luot: [
        { chu: 'Tôi uống cà phê trước khi đi làm.', tu: 'uống cà phê', dung: 0, tranh: [
          { bieu: '☕', ten: 'uống cà phê' },
          { bieu: '💼', ten: 'đi làm', loi: 'ngu-phap', goiY: { vi: '“trước khi đi làm”: đi làm là việc sau.', en: '“before going to work”: work comes second.' } },
          { bieu: '🛏️', ten: 'đi ngủ', loi: 'nghia', goiY: { vi: 'Nghe lại hai việc trong câu.', en: 'Listen again for the two actions.' } }
        ] },
        { chu: 'Sau khi ăn tối, chị ấy rửa bát.', tu: 'ăn tối', dung: 1, tranh: [
          { bieu: '🧽', ten: 'rửa bát', loi: 'ngu-phap', goiY: { vi: '“Sau khi ăn tối”: ăn tối là việc trước.', en: '“After dinner”: dinner comes first.' } },
          { bieu: '🍲', ten: 'ăn tối' },
          { bieu: '📺', ten: 'xem ti vi', loi: 'nghia', goiY: { vi: 'Nghe lại hai việc trong câu.', en: 'Listen again for the two actions.' } }
        ] },
        { chu: 'Anh ấy tập thể dục sau khi thức dậy.', tu: 'thức dậy', dung: 2, tranh: [
          { bieu: '🏃', ten: 'tập thể dục', loi: 'ngu-phap', goiY: { vi: '“sau khi thức dậy”: thức dậy là việc trước.', en: '“after waking up”: waking up comes first.' } },
          { bieu: '🚿', ten: 'tắm', loi: 'nghia', goiY: { vi: 'Nghe lại hai việc trong câu.', en: 'Listen again for the two actions.' } },
          { bieu: '⏰', ten: 'thức dậy' }
        ] }
      ] },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Tôi luôn rửa tay', sau: 'ăn cơm.', chon: ['trước khi', 'sau khi', 'trước'], dung: 0,
          goiY: [ null,
            { vi: 'Rửa tay rồi mới ăn: dùng “trước khi”.', en: 'Wash first, then eat: use “trước khi”.' },
            { vi: 'Trước động từ, dùng “trước khi”.', en: 'Before a verb, use “trước khi”.' }
          ] },
        { truoc: 'Chị Lan về nhà lúc sáu giờ.', sau: 'về nhà, chị nấu cơm.', chon: ['Trước khi', 'Sau khi', 'Sau'], dung: 1,
          goiY: [
            { vi: 'Về nhà rồi mới nấu cơm.', en: 'She gets home first, then cooks.' }, null,
            { vi: 'Trước động từ, dùng “sau khi”.', en: 'Before a verb, use “sau khi”.' }
          ] },
        { truoc: 'Mười một giờ tôi đi ngủ. Tôi đọc sách nửa tiếng', sau: 'đi ngủ.', chon: ['sau khi', 'trước', 'trước khi'], dung: 2,
          goiY: [
            { vi: 'Đọc sách rồi mới ngủ.', en: 'Reading comes first, then sleep.' },
            { vi: 'Trước động từ, dùng “trước khi”.', en: 'Before a verb, use “trước khi”.' }, null
          ] }
      ] }
  ],
  qua: {
    bieu: '☕', ten: 'Cà phê sáng vỉa hè',
    dong: [
      { chu: 'Nhiều người Việt uống cà phê trước khi đi làm.', en: 'Many Vietnamese people have coffee before work.' },
      { chu: 'Họ ngồi ghế nhựa thấp bên vỉa hè, trò chuyện với bạn bè.', en: 'They sit on low plastic stools on the pavement, chatting with friends.' },
      { chu: 'Cho tôi một ly cà phê sữa đá.', en: 'An iced milk coffee, please.', noi: true }
    ]
  },
  tiep: { href: '../cv-b2-04/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
