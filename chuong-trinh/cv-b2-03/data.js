/* Chương trình CVCEC · Bậc 2 · Bài 3 (cv-b2-03) – theo khung CVCEC duyệt 30-11-2026.
   Chủ điểm: sinh-hoat (một ngày của tôi). Ngữ pháp vui: trước khi / sau khi.
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách). Bộ máy: chuong-trinh/cv.js (khuôn bài mẫu cv-b2-01).
   Chữ { vi, en }: lời hướng dẫn, giải thích (đổi theo VI/EN). Chữ thường: câu chữ bài học, luôn tiếng Việt. */
const BAI_HOC = {
  ma: 'cv-b2-03', bac: 2, so: 3, chuDiem: 'sinh-hoat',
  nhan: { vi: 'Chương trình CVCEC · Bậc 2 · Bài 3', en: 'CVCEC Programme · Level 2 · Lesson 3' },
  ten: 'Một ngày của tôi', tenEn: 'My day',
  mucTieu: { chu: 'Hôm nay tôi học: kể một ngày của mình theo thứ tự.', en: 'Today’s lesson: describing your day in order.' },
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
        { manh: [['Anh ấy', 'chu'], ['tập thể dục', 'dt'], ['sau khi', 'lk'], ['thức dậy.', 'bo']], tron: [3, 2, 0, 1] },
        { manh: [['Chị ấy', 'chu'], ['trang điểm', 'dt'], ['trước khi', 'lk'], ['ra khỏi nhà.', 'bo']], tron: [3, 0, 2, 1] },
        { manh: [['Sau khi', 'lk0'], ['ăn trưa,', 'dt0'], ['chúng tôi', 'chu2'], ['nghỉ một lát.', 'bo']], tron: [3, 1, 2, 0] },
        { manh: [['Tôi', 'chu'], ['đọc báo', 'dt'], ['sau khi', 'lk'], ['ăn sáng.', 'bo']], tron: [2, 1, 3, 0] },
        { manh: [['Trước khi', 'tk0'], ['đi ngủ,', 'dt1'], ['anh ấy', 'chu2'], ['đặt báo thức.', 'bo']], tron: [1, 3, 0, 2] }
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
        'tk0>dt1': { vi: 'Câu này mở đầu bằng “Trước khi”.', en: 'This sentence starts with “Trước khi”.' },
        'tk0>chu2': { vi: 'Câu này mở đầu bằng “Trước khi”.', en: 'This sentence starts with “Trước khi”.' },
        'tk0>bo': { vi: 'Câu này mở đầu bằng “Trước khi”.', en: 'This sentence starts with “Trước khi”.' },
        'dt1>chu2': { vi: 'Sau “Trước khi” là việc làm sau.', en: 'After “Trước khi” comes the later action.' },
        'dt1>bo': { vi: 'Sau “Trước khi” là việc làm sau.', en: 'After “Trước khi” comes the later action.' },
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
        ] },
        { chu: 'Trước khi ăn sáng, tôi chạy bộ.', tu: 'chạy bộ', dung: 2, tranh: [
          { bieu: '🍳', ten: 'ăn sáng', loi: 'ngu-phap', goiY: { vi: '“Trước khi ăn sáng”: ăn sáng là việc sau.', en: '“Before breakfast”: breakfast comes second.' } },
          { bieu: '🚿', ten: 'tắm', loi: 'nghia', goiY: { vi: 'Nghe lại hai việc trong câu.', en: 'Listen again for the two actions.' } },
          { bieu: '🏃', ten: 'chạy bộ' }
        ] },
        { chu: 'Chị ấy nấu cơm sau khi đi chợ về.', tu: 'đi chợ', dung: 0, tranh: [
          { bieu: '🛒', ten: 'đi chợ' },
          { bieu: '🍚', ten: 'nấu cơm', loi: 'ngu-phap', goiY: { vi: '“sau khi đi chợ về”: đi chợ là việc trước.', en: '“after coming back from the market”: shopping comes first.' } },
          { bieu: '🧺', ten: 'giặt đồ', loi: 'nghia', goiY: { vi: 'Nghe lại hai việc trong câu.', en: 'Listen again for the two actions.' } }
        ] },
        { chu: 'Anh ấy đọc truyện cho con trước khi con ngủ.', tu: 'đọc truyện', dung: 1, tranh: [
          { bieu: '🛏️', ten: 'ngủ', loi: 'ngu-phap', goiY: { vi: '“trước khi con ngủ”: ngủ là việc sau.', en: '“before the child sleeps”: sleep comes second.' } },
          { bieu: '📖', ten: 'đọc truyện' },
          { bieu: '🎶', ten: 'hát', loi: 'nghia', goiY: { vi: 'Nghe lại hai việc trong câu.', en: 'Listen again for the two actions.' } }
        ] },
        { chu: 'Sau khi tan học, em đi học bơi.', tu: 'tan học', dung: 1, tranh: [
          { bieu: '🏊', ten: 'học bơi', loi: 'ngu-phap', goiY: { vi: '“Sau khi tan học”: tan học là việc trước.', en: '“After school”: school ends first.' } },
          { bieu: '🏫', ten: 'tan học' },
          { bieu: '🍲', ten: 'ăn tối', loi: 'nghia', goiY: { vi: 'Nghe lại hai việc trong câu.', en: 'Listen again for the two actions.' } }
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
          ] },
        { truoc: 'Tôi thường uống một cốc nước', sau: 'thức dậy.', chon: ['sau khi', 'trước khi', 'sau'], dung: 0,
          goiY: [ null,
            { vi: 'Đang ngủ thì không uống nước được!', en: 'You can’t drink water while asleep!' },
            { vi: 'Trước động từ, dùng “sau khi”.', en: 'Before a verb, use “sau khi”.' }
          ] },
        { truoc: 'Anh Nam tắt đèn', sau: 'ra khỏi phòng.', chon: ['sau khi', 'trước khi', 'trước'], dung: 1,
          goiY: [
            { vi: 'Ra khỏi phòng rồi thì không tắt đèn được.', en: 'Once he’s left the room, he can’t switch the light off.' }, null,
            { vi: 'Trước động từ, dùng “trước khi”.', en: 'Before a verb, use “trước khi”.' }
          ] },
        { truoc: 'Chín giờ tôi đến công ty.', sau: 'đến công ty, tôi đọc email.', chon: ['Sau khi', 'Trước khi', 'Sau'], dung: 0,
          goiY: [ null,
            { vi: 'Đến công ty rồi mới đọc email.', en: 'Arrive first, then read emails.' },
            { vi: 'Trước động từ, dùng “Sau khi”.', en: 'Before a verb, use “Sau khi”.' }
          ] },
        { truoc: 'Chị Mai luôn xem dự báo thời tiết', sau: 'đi làm để biết có cần mang ô không.', chon: ['sau khi', 'trước khi', 'trước'], dung: 1,
          goiY: [
            { vi: 'Xem thời tiết để chuẩn bị, rồi mới đi.', en: 'Check the weather to get ready, then go.' }, null,
            { vi: 'Trước động từ, dùng “trước khi”.', en: 'Before a verb, use “trước khi”.' }
          ] }
      ] }
  ],
  // Đợt C: đoạn nghe (tính vào Nghe) và nhiệm vụ nói (kể một ngày, ghi âm chỉ trên máy)
  doanNghe: {
    bieu: '🗣️', kieu: { vi: 'Lời kể', en: 'A short talk' },
    tinhHuong: { vi: 'Anh Tuấn kể về một ngày làm việc của mình.', en: 'Tuấn talks about his working day.' },
    cau: [
      'Chào các bạn, tôi là Tuấn, tôi làm kỹ sư ở Đà Nẵng.',
      'Ngày nào tôi cũng thức dậy lúc sáu giờ sáng.',
      'Trước khi ăn sáng, tôi chạy bộ ba mươi phút ở bãi biển.',
      'Sau khi tắm, tôi ăn sáng với vợ và con gái.',
      'Bảy giờ rưỡi, tôi đưa con đến trường rồi đi làm.',
      'Buổi trưa tôi ăn cơm ở gần công ty, sau đó nghỉ khoảng hai mươi phút.',
      'Tôi tan làm lúc năm giờ chiều.',
      'Trước khi về nhà, tôi thường ghé chợ mua rau và hoa quả.',
      'Sau khi ăn tối, cả nhà cùng xem ti vi hoặc đi dạo.',
      'Trước khi đi ngủ, tôi đọc sách khoảng nửa tiếng.',
      'Tôi đi ngủ lúc mười một giờ.',
      'Thứ bảy và chủ nhật tôi không đi làm, cả nhà thường về quê thăm ông bà.'
    ],
    hoi: [
      { hoi: 'Anh Tuấn làm gì trước khi ăn sáng?', en: 'What does Tuấn do before breakfast?', chon: ['Chạy bộ', 'Đi chợ', 'Đọc sách'], dung: 0 },
      { hoi: 'Mấy giờ anh Tuấn tan làm?', en: 'What time does Tuấn finish work?', chon: ['Bốn giờ chiều', 'Năm giờ chiều', 'Bảy giờ rưỡi'], dung: 1 },
      { hoi: 'Trước khi về nhà, anh Tuấn thường làm gì?', en: 'What does Tuấn usually do before going home?', chon: ['Đi dạo', 'Ghé chợ mua rau và hoa quả', 'Đưa con đến trường'], dung: 1 },
      { hoi: 'Anh Tuấn đọc sách lúc nào?', en: 'When does Tuấn read?', chon: ['Sau khi ăn sáng', 'Trước khi đi ngủ', 'Buổi trưa'], dung: 1 }
    ]
  },
  nhiemVu: {
    loai: 'noi',
    tinhHuong: { vi: 'Một người bạn mới hỏi: “Một ngày của bạn thế nào?” Bạn kể cho bạn ấy nghe.', en: 'A new friend asks: “What’s your day like?” Tell them.' },
    y: [
      { vi: 'Kể 4–5 việc trong ngày, có giờ.', en: 'Say 4–5 things you do, with times.' },
      { vi: 'Dùng “trước khi” và “sau khi”.', en: 'Use “trước khi” and “sau khi”.' },
      { vi: 'Nói lúc bạn thích nhất trong ngày.', en: 'Say your favourite time of day.' }
    ],
    cauTruc: { vi: 'việc 1 + trước khi / sau khi + việc 2', en: 'action 1 + trước khi / sau khi + action 2' },
    mau: [
      'Tôi thường thức dậy lúc sáu giờ rưỡi.',
      'Trước khi đi làm, tôi uống cà phê và đọc tin tức.',
      'Tôi làm việc từ tám giờ sáng đến năm giờ chiều.',
      'Sau khi ăn tối, tôi đi dạo với con chó của tôi.',
      'Tôi thích nhất là buổi tối, vì được nghỉ ngơi.'
    ]
  },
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
