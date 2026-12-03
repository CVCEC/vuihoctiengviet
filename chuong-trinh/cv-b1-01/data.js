/* Chương trình CVCEC · Bậc 1 cho người lớn · Bài 1 (cv-b1-01) – BÀI MẪU, chờ CVCEC duyệt (Đợt D, 03-12-2026).
   Tuyến "Bậc 0–1 cho người lớn" (CHUONG-TRINH-CVCEC.md): tình huống đời sống, công việc; lựa chọn khác cho Quyển 1–2.
   Chủ điểm: mua-ban (mua đồ ở chợ, siêu thị). Ngữ pháp vui Bậc 1 (xếp lại 03-12-2026):
     muốn / thích / cần + động từ (np-b1-muon-thich-can) · loại từ cơ bản: số + cái / con / quả / quyển / chiếc + danh từ
     (np-b1-loai-tu) · "nhé" – đề nghị, rủ (np-b1-nhe-di-dung, làm quen).
   Song ngữ đầy đủ: mỗi lượt có nghĩa tiếng Anh (en), đoạn nghe có dich, câu hỏi có chonEn; nutEn = true.
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách). Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'cv-b1-01', bac: 1, so: 1, chuDiem: 'mua-ban', tuyen: 'nguoi-lon', mau_cho_duyet: true, nutEn: true,
  nhan: { vi: 'Bậc 1 cho người lớn · Bài 1 (bài mẫu)', en: 'Level 1 for adults · Lesson 1 (sample)' },
  ten: 'Tôi muốn mua…', tenEn: 'I’d like to buy…',
  // 1. Nghe câu mục tiêu (đối chiếu B1 · Nghe 2, B1 · Nói 2, B1 · Viết 1)
  mucTieu: { chu: 'Tôi nói được tôi muốn mua gì, mua mấy cái, và nhờ người khác mua giúp.', en: 'I can say what I want to buy and how many, and ask someone to buy things for me.' },
  kyNang: ['nghe', 'doc', 'viet'],
  mau: {
    hinhDong: ['Tôi', 'muốn', 'mua', 'hai', 'quả', 'cam.'],
    congThuc: [
      { chu: { vi: 'người', en: 'person' } },
      { chu: 'muốn · thích · cần', nhan: true },
      { chu: { vi: 'động từ', en: 'verb' } },
      { chu: { vi: 'số + loại từ + đồ vật', en: 'number + classifier + thing' } }
    ],
    cau: [
      { chu: 'Tôi muốn mua hai quả cam.', en: 'I want to buy two oranges.' },
      { chu: 'Chị ấy cần mua một cái ô.', en: 'She needs to buy an umbrella.' },
      { chu: 'Cho tôi một chai nước nhé.', en: 'A bottle of water, please. (“nhé” makes it soft and friendly)' }
    ],
    tuMoi: [
      { chu: 'cái', nhan: { vi: 'đồ vật: cái ô, cái cốc', en: 'things: cái ô, cái cốc' } },
      { chu: 'con', nhan: { vi: 'con vật: con mèo, con cá', en: 'animals: con mèo, con cá' } },
      { chu: 'quả', nhan: { vi: 'hoa quả, trứng: quả cam (miền Nam: trái)', en: 'fruit, eggs: quả cam (South: trái)' } },
      { chu: 'quyển', nhan: { vi: 'sách, vở', en: 'books, notebooks' } },
      { chu: 'chiếc', nhan: { vi: 'xe, áo, giày: chiếc xe', en: 'vehicles, clothes: chiếc xe' } }
    ]
  },
  troChoi: [
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn tranh đúng.', en: 'Listen, pick the picture.' },
      luot: [
        { chu: 'Tôi muốn mua hai quả cam.', tu: 'hai quả cam', dung: 0, en: 'I want to buy two oranges.', tranh: [
          { bieu: '🍊🍊', ten: 'hai quả cam' },
          { bieu: '🍊🍊🍊', ten: 'ba quả cam', loi: 'so', goiY: { vi: 'Nghe lại số: “hai”.', en: 'Listen again for the number: “hai” (2).' } },
          { bieu: '🍎🍎', ten: 'hai quả táo', loi: 'nghia', goiY: { vi: 'Nghe lại: quả gì?', en: 'Listen again: which fruit?' } }
        ] },
        { chu: 'Chị ấy cần một quyển vở.', tu: 'một quyển vở', dung: 1, en: 'She needs a notebook.', tranh: [
          { bieu: '📚', ten: 'ba quyển sách', loi: 'so', goiY: { vi: 'Nghe lại: “một” quyển.', en: 'Listen again: “một” (one).' } },
          { bieu: '📓', ten: 'một quyển vở' },
          { bieu: '✏️', ten: 'một cái bút', loi: 'loai-tu', goiY: { vi: 'Nghe lại loại từ: “quyển” đi với sách, vở.', en: 'Listen again for the classifier: “quyển” goes with books.' } }
        ] },
        { chu: 'Anh ấy thích con mèo này.', tu: 'con mèo', dung: 0, en: 'He likes this cat.', tranh: [
          { bieu: '🐈', ten: 'con mèo' },
          { bieu: '🐕', ten: 'con chó', loi: 'nghia', goiY: { vi: 'Nghe lại: con gì?', en: 'Listen again: which animal?' } },
          { bieu: '🐟', ten: 'con cá', loi: 'nghia', goiY: { vi: 'Nghe lại: con gì?', en: 'Listen again: which animal?' } }
        ] },
        { chu: 'Tôi muốn mua một chiếc áo mưa.', tu: 'chiếc áo mưa', dung: 1, en: 'I want to buy a raincoat.', tranh: [
          { bieu: '☂️', ten: 'một cái ô', loi: 'nghia', goiY: { vi: 'Nghe lại: “áo mưa”, không phải “ô”.', en: 'Listen again: “áo mưa” (raincoat), not “ô” (umbrella).' } },
          { bieu: '🧥', ten: 'một chiếc áo mưa' },
          { bieu: '🚲', ten: 'một chiếc xe đạp', loi: 'nghia', goiY: { vi: 'Nghe lại: chiếc gì?', en: 'Listen again: chiếc what?' } }
        ] },
        { chu: 'Cho tôi năm quả trứng nhé.', tu: 'năm quả trứng', dung: 2, en: 'Five eggs, please.', tranh: [
          { bieu: '🥚🥚🥚🥚', ten: 'bốn quả trứng', loi: 'so', goiY: { vi: 'Nghe lại số: “năm”.', en: 'Listen again for the number: “năm” (5).' } },
          { bieu: '🍌🍌🍌🍌🍌', ten: 'năm quả chuối', loi: 'nghia', goiY: { vi: 'Nghe lại: quả gì?', en: 'Listen again: what kind?' } },
          { bieu: '🥚🥚🥚🥚🥚', ten: 'năm quả trứng' }
        ] },
        { chu: 'Tôi cần ba cái cốc.', tu: 'ba cái cốc', dung: 0, en: 'I need three cups.', tranh: [
          { bieu: '🥛🥛🥛', ten: 'ba cái cốc' },
          { bieu: '🥛🥛', ten: 'hai cái cốc', loi: 'so', goiY: { vi: 'Nghe lại số: “ba”.', en: 'Listen again for the number: “ba” (3).' } },
          { bieu: '🍽️🍽️🍽️', ten: 'ba cái đĩa', loi: 'nghia', goiY: { vi: 'Nghe lại: cái gì?', en: 'Listen again: cái what?' } }
        ] },
        { chu: 'Mẹ tôi muốn mua một con gà.', tu: 'một con gà', dung: 2, en: 'My mother wants to buy a chicken.', tranh: [
          { bieu: '🐟', ten: 'một con cá', loi: 'nghia', goiY: { vi: 'Nghe lại: con gì?', en: 'Listen again: which animal?' } },
          { bieu: '🦆', ten: 'một con vịt', loi: 'nghia', goiY: { vi: 'Nghe lại: con gì?', en: 'Listen again: which animal?' } },
          { bieu: '🐔', ten: 'một con gà' }
        ] }
      ] },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Tôi muốn mua hai', sau: 'cam.', chon: ['quả', 'con', 'quyển'], dung: 0, en: 'I want to buy two oranges.',
          goiY: [ null,
            { vi: '“con” dùng cho con vật.', en: '“con” is for animals.' },
            { vi: '“quyển” dùng cho sách, vở.', en: '“quyển” is for books.' }
          ] },
        { truoc: 'Chị ấy có một', sau: 'mèo rất đẹp.', chon: ['cái', 'con', 'quả'], dung: 1, en: 'She has a very pretty cat.',
          goiY: [
            { vi: 'Mèo là con vật: dùng “con”.', en: 'A cat is an animal: use “con”.' }, null,
            { vi: '“quả” dùng cho hoa quả, trứng.', en: '“quả” is for fruit and eggs.' }
          ] },
        { truoc: 'Anh cần mua mấy', sau: 'sách?', chon: ['chiếc', 'con', 'quyển'], dung: 2, en: 'How many books do you need to buy?',
          goiY: [
            { vi: '“chiếc” dùng cho xe, áo, giày.', en: '“chiếc” is for vehicles and clothes.' },
            { vi: '“con” dùng cho con vật.', en: '“con” is for animals.' }, null
          ] },
        { truoc: 'Trời mưa to quá, tôi', sau: 'mua một cái ô.', chon: ['thích', 'cần', 'nhé'], dung: 1, en: 'It’s raining hard, I need to buy an umbrella.',
          goiY: [
            { vi: 'Trời mưa: đây là việc phải làm, dùng “cần”.', en: 'It’s raining: it’s something you must do – use “cần”.' }, null,
            { vi: '“nhé” đứng cuối câu.', en: '“nhé” goes at the end of a sentence.' }
          ] },
        { truoc: 'Tôi rất', sau: 'ăn xoài. Ngày nào tôi cũng ăn.', chon: ['cần', 'thích', 'cái'], dung: 1, en: 'I really like mangoes. I eat them every day.',
          goiY: [
            { vi: '“Ngày nào cũng ăn”: đó là sở thích, dùng “thích”.', en: '“Every day”: it’s something you enjoy – use “thích”.' }, null,
            { vi: '“cái” là loại từ, đứng trước đồ vật.', en: '“cái” is a classifier; it goes before a thing.' }
          ] },
        { bieu: '🧑‍🤝‍🧑', boiCanh: { vi: 'Bạn rủ một người bạn.', en: 'You invite a friend.' },
          truoc: 'Chiều nay chúng mình đi chợ', sau: '! – Ừ, đi thôi.', chon: ['à', 'nhé', 'ạ'], dung: 1, en: 'Let’s go to the market this afternoon! – OK, let’s go.',
          goiY: [
            { vi: '“à” dùng để hỏi lại. Lời rủ: “nhé”.', en: '“à” checks a fact. To invite: “nhé”.' }, null,
            { vi: '“ạ” dùng với người lớn tuổi hơn. Rủ bạn: “nhé”.', en: '“ạ” is for older people. Inviting a friend: “nhé”.' }
          ] },
        { truoc: 'Chị ơi, tôi muốn mua một', sau: 'áo dài màu đỏ.', chon: ['chiếc', 'con', 'quả'], dung: 0, en: 'Excuse me, I’d like to buy a red áo dài.',
          goiY: [ null,
            { vi: '“con” dùng cho con vật.', en: '“con” is for animals.' },
            { vi: '“quả” dùng cho hoa quả.', en: '“quả” is for fruit.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (người), tt (muốn/thích/cần), dt (động từ), so (số), lt (loại từ), dv (đồ vật), nay (này), nhe (nhé), phu (có … không), hoi (bao nhiêu tiền)
      luot: [
        { manh: [['Tôi', 'chu'], ['muốn mua', 'tt'], ['ba', 'so'], ['quả', 'lt'], ['xoài.', 'dv']], tron: [3, 1, 4, 0, 2], en: 'I want to buy three mangoes.' },
        { manh: [['Chị ấy', 'chu'], ['cần', 'tt'], ['hai', 'so'], ['quyển', 'lt'], ['vở.', 'dv']], tron: [2, 4, 0, 3, 1], en: 'She needs two notebooks.' },
        { manh: [['Cho tôi', 'chu'], ['một', 'so'], ['chai', 'lt'], ['nước', 'dv'], ['nhé.', 'nhe']], tron: [4, 2, 0, 3, 1], en: 'A bottle of water, please.' },
        { manh: [['Anh', 'chu'], ['có', 'phu'], ['muốn', 'tt'], ['mua', 'dt'], ['cái này', 'dv'], ['không?', 'phu']], tron: [3, 5, 0, 4, 1, 2], en: 'Do you want to buy this one?' },
        { manh: [['Tôi', 'chu'], ['thích', 'tt'], ['con mèo', 'dv'], ['này.', 'nay']], tron: [3, 2, 0, 1], en: 'I like this cat.' },
        { manh: [['Mình', 'chu'], ['đi', 'dt'], ['siêu thị', 'dv'], ['nhé!', 'nhe']], tron: [3, 0, 2, 1], en: 'Let’s go to the supermarket!' },
        { manh: [['Cái áo', 'dv'], ['này', 'nay'], ['bao nhiêu', 'hoi'], ['tiền?', 'hoi2']], tron: [2, 3, 1, 0], en: 'How much is this shirt?' }
      ],
      goiY: {
        'so>lt': { vi: 'Số đứng trước loại từ: ba quả.', en: 'The number comes before the classifier: ba quả.' },
        'so>dv': { vi: 'Số + loại từ + đồ vật: ba quả xoài.', en: 'Number + classifier + thing: ba quả xoài.' },
        'lt>dv': { vi: 'Loại từ đứng trước đồ vật: quả xoài.', en: 'The classifier comes before the thing: quả xoài.' },
        'tt>so': { vi: '“muốn, cần” đứng trước số lượng.', en: '“muốn, cần” come before the amount.' },
        'tt>dt': { vi: '“muốn, thích, cần” đứng trước động từ.', en: '“muốn, thích, cần” come before the verb.' },
        'dv>nay': { vi: '“này” đứng sau đồ vật: cái áo này.', en: '“này” comes after the thing: cái áo này.' },
        '>nhe': { vi: '“nhé” đứng cuối câu.', en: '“nhé” goes at the end.' },
        '>nay': { vi: '“này” đứng sau đồ vật.', en: '“này” comes after the thing.' },
        'phu': { vi: 'Câu hỏi: có … không?', en: 'Question pattern: có … không?' },
        'chu': { vi: 'Câu bắt đầu bằng người.', en: 'Start with the person.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  // Đoạn nghe: tin nhắn thoại nhờ đi siêu thị. Khoảng 105 tiếng, 60–90 giây.
  doanNghe: {
    bieu: '📱', kieu: { vi: 'Tin nhắn thoại', en: 'Voice message' },
    tinhHuong: { vi: 'Chị Hoa nhờ bạn mua đồ ở siêu thị.', en: 'Hoa asks you to buy a few things at the supermarket.' },
    cau: [
      'A lô, chị Hoa đây.',
      'Em đang ở siêu thị à?',
      'Chị nhờ em mua mấy thứ nhé.',
      'Chị cần sáu quả trứng và một chai sữa.',
      'Chị muốn mua hai quả xoài, em chọn xoài chín nhé.',
      'Bé Na thích ăn chuối, em mua cho bé năm quả chuối nhé.',
      'Anh Nam cần một cái bàn chải đánh răng mới.',
      'Chị không cần mua gạo, nhà mình còn nhiều.',
      'À, chị cũng muốn mua một quyển sổ nhỏ.',
      'Tất cả khoảng hai trăm nghìn đồng.',
      'Siêu thị ở gần nhà mình, bên cạnh ngân hàng.',
      'Em mua xong thì gọi chị nhé.',
      'Cảm ơn em nhiều!'
    ],
    dich: [
      'Hello, it’s Hoa.',
      'You’re at the supermarket, right?',
      'Could you buy a few things for me?',
      'I need six eggs and a bottle of milk.',
      'I’d like two mangoes – please pick ripe ones.',
      'Little Na likes bananas, so please get her five bananas.',
      'Nam needs a new toothbrush.',
      'I don’t need rice; we still have plenty at home.',
      'Oh, I’d also like a small notebook.',
      'Altogether it’s about two hundred thousand đồng.',
      'The supermarket is near our home, next to the bank.',
      'Call me when you’ve finished shopping.',
      'Thanks a lot!'
    ],
    hoi: [
      { hoi: 'Chị Hoa cần mấy quả trứng?', en: 'How many eggs does Hoa need?', chon: ['Hai quả', 'Sáu quả', 'Năm quả'], chonEn: ['Two', 'Six', 'Five'], dung: 1 },
      { hoi: 'Bé Na thích ăn gì?', en: 'What does little Na like to eat?', chon: ['Xoài', 'Trứng', 'Chuối'], chonEn: ['Mangoes', 'Eggs', 'Bananas'], dung: 2 },
      { hoi: 'Chị Hoa không cần mua gì?', en: 'What does Hoa NOT need to buy?', chon: ['Gạo', 'Sữa', 'Sổ'], chonEn: ['Rice', 'Milk', 'A notebook'], dung: 0 },
      { hoi: 'Anh Nam cần gì?', en: 'What does Nam need?', chon: ['Một quyển sổ', 'Một cái bàn chải đánh răng', 'Một chai sữa'], chonEn: ['A notebook', 'A toothbrush', 'A bottle of milk'], dung: 1 }
    ]
  },
  // Nhiệm vụ viết: tin nhắn nhờ bạn mua đồ (máy chấm hình thức trên máy; bài viết không lưu, không gửi)
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [3, 5],
    tinhHuong: { vi: 'Bạn bận. Hãy nhắn tin nhờ một người bạn mua giúp vài thứ ở chợ.', en: 'You are busy. Text a friend and ask them to buy a few things at the market for you.' },
    y: [
      { vi: 'Nói bạn cần / muốn mua gì.', en: 'Say what you need / want to buy.' },
      { vi: 'Ghi số và loại từ: hai quả, một con…', en: 'Give numbers with classifiers: hai quả, một con…' },
      { vi: 'Kết thúc bằng lời nhờ có “nhé”.', en: 'End your request with “nhé”.' }
    ],
    canDung: [
      { ten: { vi: 'muốn / cần', en: 'muốn / cần (want / need)' }, tu: ['muốn', 'cần'] },
      { ten: { vi: 'một loại từ: cái, con, quả, quyển, chiếc', en: 'a classifier: cái, con, quả, quyển, chiếc' }, tu: ['cái', 'con', 'quả', 'trái', 'quyển', 'chiếc'] },
      { ten: { vi: 'nhé', en: 'nhé' }, tu: ['nhé'] }
    ],
    goiYO: 'Lan ơi, mình cần…',
    mau: 'Lan ơi, mình cần mua mấy thứ ở chợ.\nBạn mua giúp mình hai quả xoài và một con cá nhé.\nMình cũng muốn mua một quyển sổ.\nCảm ơn bạn nhiều!'
  },
  qua: {
    bieu: '🛒', ten: 'Đi chợ ở Việt Nam',
    dong: [
      { chu: 'Ở chợ, người ta mua hoa quả theo cân hoặc theo quả.', en: 'At the market, fruit is sold by the kilo or by the piece.' },
      { chu: 'Miền Bắc nói “quả cam”, miền Nam nói “trái cam”.', en: 'The North says “quả cam”, the South says “trái cam”.' },
      { chu: 'Cho tôi hai quả cam nhé.', en: 'Two oranges, please.', noi: true }
    ]
  },
  tiep: { href: '../../#cvcec', nhan: { vi: 'Về danh sách bài', en: 'Back to the lesson list' } }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
