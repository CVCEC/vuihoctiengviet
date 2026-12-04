/* Chương trình CVCEC · Bậc 1 cho người lớn · Bài 8 (cv-b1-08) – Đợt E, theo khuôn bài mẫu cv-b1-01 (CVCEC duyệt 03-12-2026).
   Chủ điểm: nha-o (giới thiệu nhà, đồ vật trong nhà). Ngữ pháp vui Bậc 1: loại từ (căn, cái, chiếc, bức) + này / kia (np-b1-loai-tu, ôn np-b1-cua-nay-kia).
   Nhiệm vụ: Nói (gọi video giới thiệu nhà). Song ngữ đầy đủ (nutEn). Mọi câu do CVCEC tự soạn. Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'cv-b1-08', bac: 1, so: 8, chuDiem: 'nha-o', tuyen: 'nguoi-lon', nutEn: true,
  nhan: { vi: 'Bậc 1 cho người lớn · Bài 8', en: 'Level 1 for adults · Lesson 8' },
  ten: 'Nhà tôi', tenEn: 'My home',
  // 1. Câu mục tiêu (đối chiếu B1 · Nói 1, B1 · Đọc 1)
  mucTieu: { chu: 'Hôm nay tôi học: giới thiệu nhà mình và chỉ đồ vật: cái bàn này, bức tranh kia.', en: 'Today’s lesson: showing people around your home and pointing out things: this table, that picture.' },
  kyNang: ['nghe', 'noi', 'doc'],
  mau: {
    hinhDong: ['Căn phòng', 'này', 'có', 'hai', 'cái', 'cửa sổ.'],
    congThuc: [
      { chu: 'cái · chiếc · căn · bức', nhan: true },
      { chu: { vi: 'đồ vật', en: 'thing' } },
      { chu: 'này · kia', nhan: true }
    ],
    cau: [
      { chu: 'Căn hộ này có hai phòng ngủ.', en: 'This flat has two bedrooms.' },
      { chu: 'Cái bàn kia là của chồng tôi.', en: 'That table is my husband’s.' },
      { chu: 'Tôi rất thích bức tranh này.', en: 'I really like this picture.' }
    ],
    tuMoi: [
      { chu: 'căn', nhan: { vi: 'căn nhà, căn hộ, căn phòng', en: 'for houses, flats, rooms' } },
      { chu: 'cái', nhan: { vi: 'cái bàn, cái tủ, cái cửa sổ', en: 'for most things: table, wardrobe, window' } },
      { chu: 'chiếc', nhan: { vi: 'chiếc giường, chiếc ghế', en: 'for single items: bed, chair' } },
      { chu: 'bức', nhan: { vi: 'bức tranh, bức ảnh', en: 'for pictures, photos' } },
      { chu: 'phòng khách · phòng ngủ · bếp', nhan: { vi: 'các phòng trong nhà', en: 'living room · bedroom · kitchen' } }
    ]
  },
  troChoi: [
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn tranh đúng.', en: 'Listen, pick the picture.' },
      luot: [
        { chu: 'Đây là phòng khách.', tu: 'phòng khách', dung: 0, en: 'This is the living room.', tranh: [
          { bieu: '🛋️', ten: 'phòng khách' },
          { bieu: '🛏️', ten: 'phòng ngủ', loi: 'nghia', goiY: { vi: 'Nghe lại: phòng gì?', en: 'Listen again: which room?' } },
          { bieu: '🍳', ten: 'bếp', loi: 'nghia', goiY: { vi: 'Nghe lại: phòng gì?', en: 'Listen again: which room?' } }
        ] },
        { chu: 'Căn hộ này có hai phòng ngủ.', tu: 'hai phòng ngủ', dung: 1, en: 'This flat has two bedrooms.', tranh: [
          { bieu: '🛏️', ten: 'một phòng ngủ', loi: 'so', goiY: { vi: 'Nghe lại số: “hai”.', en: 'Listen again for the number: “hai” (2).' } },
          { bieu: '🛏️🛏️', ten: 'hai phòng ngủ' },
          { bieu: '🛏️🛏️🛏️', ten: 'ba phòng ngủ', loi: 'so', goiY: { vi: 'Nghe lại số: “hai”.', en: 'Listen again for the number: “hai” (2).' } }
        ] },
        { chu: 'Tôi thích bức tranh kia.', tu: 'bức tranh', dung: 2, en: 'I like that picture.', tranh: [
          { bieu: '🪟', ten: 'cái cửa sổ', loi: 'loai-tu', goiY: { vi: 'Nghe lại loại từ: “bức” đi với tranh, ảnh.', en: 'Listen for the classifier: “bức” goes with pictures.' } },
          { bieu: '🪞', ten: 'cái gương', loi: 'loai-tu', goiY: { vi: 'Nghe lại loại từ: “bức” đi với tranh, ảnh.', en: 'Listen for the classifier: “bức” goes with pictures.' } },
          { bieu: '🖼️', ten: 'bức tranh' }
        ] },
        { chu: 'Chiếc ghế này là của con tôi.', tu: 'chiếc ghế', dung: 0, en: 'This chair is my child’s.', tranh: [
          { bieu: '🪑', ten: 'chiếc ghế' },
          { bieu: '🛏️', ten: 'chiếc giường', loi: 'nghia', goiY: { vi: 'Nghe lại: chiếc gì?', en: 'Listen again: chiếc what?' } },
          { bieu: '🚪', ten: 'cái cửa', loi: 'nghia', goiY: { vi: 'Nghe lại: “chiếc ghế”.', en: 'Listen again: “chiếc ghế” (chair).' } }
        ] },
        { chu: 'Cái tủ lạnh ở trong bếp.', tu: 'cái tủ lạnh', dung: 1, en: 'The fridge is in the kitchen.', tranh: [
          { bieu: '📺', ten: 'cái ti vi', loi: 'nghia', goiY: { vi: 'Nghe lại: cái gì?', en: 'Listen again: what thing?' } },
          { bieu: '❄️🚪', ten: 'cái tủ lạnh' },
          { bieu: '🧺', ten: 'cái máy giặt', loi: 'nghia', goiY: { vi: 'Nghe lại: cái gì?', en: 'Listen again: what thing?' } }
        ] },
        { chu: 'Nhà tôi có một cái vườn nhỏ.', tu: 'cái vườn', dung: 2, en: 'My house has a small garden.', tranh: [
          { bieu: '🏊', ten: 'bể bơi', loi: 'nghia', goiY: { vi: 'Nghe lại: nhà có cái gì?', en: 'Listen again: what does the house have?' } },
          { bieu: '🚗🏠', ten: 'chỗ để ô tô', loi: 'nghia', goiY: { vi: 'Nghe lại: “vườn”.', en: 'Listen again: “vườn” (garden).' } },
          { bieu: '🌳🏡', ten: 'cái vườn' }
        ] },
        { chu: 'Căn nhà kia là nhà của bố mẹ tôi.', tu: 'căn nhà', dung: 0, en: 'That house is my parents’ house.', tranh: [
          { bieu: '🏠', ten: 'căn nhà' },
          { bieu: '🏢', ten: 'toà nhà văn phòng', loi: 'nghia', goiY: { vi: 'Nghe lại: “căn nhà”.', en: 'Listen again: “căn nhà” (house).' } },
          { bieu: '🏫', ten: 'trường học', loi: 'nghia', goiY: { vi: 'Nghe lại: “căn nhà”.', en: 'Listen again: “căn nhà” (house).' } }
        ] }
      ] },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Tôi rất thích', sau: 'tranh này.', chon: ['bức', 'con', 'quả'], dung: 0, en: 'I really like this picture.',
          goiY: [ null,
            { vi: '“con” dùng cho con vật.', en: '“con” is for animals.' },
            { vi: '“quả” dùng cho hoa quả, trứng.', en: '“quả” is for fruit and eggs.' }
          ] },
        { truoc: 'Căn phòng', sau: 'là phòng ngủ của tôi.', chon: ['này', 'mấy', 'bức'], dung: 0, en: 'This room is my bedroom.',
          goiY: [ null,
            { vi: '“mấy” dùng để hỏi số.', en: '“mấy” asks how many.' },
            { vi: '“bức” là loại từ, đứng trước tranh, ảnh.', en: '“bức” is a classifier for pictures.' }
          ] },
        { bieu: '👉🪑', boiCanh: { vi: 'Bạn chỉ chiếc ghế ở góc phòng, xa bạn.', en: 'You point at the chair in the far corner.' },
          truoc: 'Chiếc ghế', sau: 'rất cũ.', chon: ['kia', 'này', 'của'], dung: 0, en: 'That chair is very old.',
          goiY: [ null,
            { vi: 'Ghế ở xa: dùng “kia”.', en: 'The chair is far away: use “kia”.' },
            { vi: 'Sau “chiếc ghế” cần này / kia.', en: 'After “chiếc ghế”, use này / kia.' }
          ] },
        { truoc: 'Phòng ngủ có hai', sau: 'giường.', chon: ['chiếc', 'con', 'quyển'], dung: 0, en: 'The bedroom has two beds.',
          goiY: [ null,
            { vi: '“con” dùng cho con vật.', en: '“con” is for animals.' },
            { vi: '“quyển” dùng cho sách, vở.', en: '“quyển” is for books.' }
          ] },
        { truoc: 'Chúng tôi sống ở một', sau: 'hộ nhỏ ở tầng năm.', chon: ['căn', 'cái', 'con'], dung: 0, en: 'We live in a small flat on the fifth floor.',
          goiY: [ null,
            { vi: 'Nhà, phòng, căn hộ: dùng “căn”.', en: 'For houses, rooms and flats: use “căn”.' },
            { vi: '“con” dùng cho con vật.', en: '“con” is for animals.' }
          ] },
        { truoc: 'Cái máy giặt', sau: 'là của chị Lan.', chon: ['này', 'có', 'bức'], dung: 0, en: 'This washing machine is Lan’s.',
          goiY: [ null,
            { vi: 'Sau “cái máy giặt” cần này / kia.', en: 'After “cái máy giặt”, use này / kia.' },
            { vi: '“bức” dùng cho tranh, ảnh.', en: '“bức” is for pictures.' }
          ] },
        { truoc: 'Phòng khách có ba', sau: 'cửa sổ to.', chon: ['cái', 'con', 'căn'], dung: 0, en: 'The living room has three big windows.',
          goiY: [ null,
            { vi: '“con” dùng cho con vật.', en: '“con” is for animals.' },
            { vi: '“căn” dùng cho nhà, phòng. Cửa sổ: “cái”.', en: '“căn” is for houses and rooms. For windows: “cái”.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: lt (loại từ), dv / dv2 (đồ vật), chi (này/kia), co, so, la, cua, ai, chu, tt (thích), tt2 (tính từ), qua (quá), phu
      luot: [
        { manh: [['Căn hộ', 'dv'], ['này', 'chi'], ['có', 'co'], ['hai', 'so'], ['phòng ngủ.', 'dv2']], tron: [2, 4, 0, 3, 1], en: 'This flat has two bedrooms.' },
        { manh: [['Cái bàn', 'dv'], ['kia', 'chi'], ['là', 'la'], ['của', 'cua'], ['chồng tôi.', 'ai']], tron: [3, 0, 4, 2, 1], en: 'That table is my husband’s.' },
        { manh: [['Tôi', 'chu'], ['rất thích', 'tt'], ['bức', 'lt'], ['tranh', 'dv'], ['này.', 'chi']], tron: [2, 4, 0, 3, 1], en: 'I really like this picture.' },
        { manh: [['Nhà', 'dv'], ['tôi', 'ai'], ['có', 'co'], ['một', 'so'], ['cái', 'lt'], ['vườn nhỏ.', 'dv2']], tron: [4, 2, 5, 0, 3, 1], en: 'My house has a small garden.' },
        { manh: [['Chiếc', 'lt'], ['giường', 'dv'], ['này', 'chi'], ['to', 'tt2'], ['quá!', 'qua']], tron: [3, 1, 4, 2, 0], en: 'This bed is so big!' },
        { manh: [['Phòng khách', 'dv'], ['có', 'co'], ['ba', 'so'], ['cái', 'lt'], ['cửa sổ.', 'dv2']], tron: [3, 0, 4, 1, 2], en: 'The living room has three windows.' },
        { manh: [['Căn nhà', 'dv'], ['kia', 'chi'], ['có phải là', 'la'], ['nhà anh', 'ai'], ['không?', 'phu']], tron: [4, 2, 0, 3, 1], en: 'Is that house yours?' }
      ],
      goiY: {
        'lt>dv': { vi: 'Loại từ đứng trước đồ vật: bức tranh.', en: 'The classifier comes before the thing: bức tranh.' },
        'dv>chi': { vi: '“này, kia” đứng sau đồ vật: cái bàn kia.', en: '“này, kia” come after the thing: cái bàn kia.' },
        '>chi': { vi: '“này, kia” đứng sau đồ vật.', en: '“này, kia” come after the thing.' },
        'so>lt': { vi: 'Số đứng trước loại từ: ba cái.', en: 'The number comes before the classifier: ba cái.' },
        'so>dv2': { vi: 'Số đứng trước danh từ: hai phòng ngủ.', en: 'The number comes before the noun: hai phòng ngủ.' },
        'co>so': { vi: '“có” đứng trước số lượng.', en: '“có” comes before the amount.' },
        'la>cua': { vi: '“là” đứng trước “của”.', en: '“là” comes before “của”.' },
        'cua>ai': { vi: '“của” đứng trước người sở hữu.', en: '“của” comes before the owner.' },
        'tt>lt': { vi: '“thích” trước, rồi đến đồ vật: thích bức tranh này.', en: '“thích” first, then the thing: thích bức tranh này.' },
        '>qua': { vi: '“quá” đứng cuối câu: to quá!', en: '“quá” goes at the end: to quá! (so big!)' },
        'phu': { vi: 'Câu hỏi: có phải là … không?', en: 'Question pattern: có phải là … không?' },
        'chu': { vi: 'Câu bắt đầu bằng người.', en: 'Start with the person.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  // Đoạn nghe: chị Mai gọi video cho mẹ, giới thiệu căn hộ mới. Khoảng 110 tiếng.
  doanNghe: {
    bieu: '📹', kieu: { vi: 'Cuộc gọi video', en: 'Video call' },
    tinhHuong: { vi: 'Chị Mai gọi video cho mẹ, giới thiệu căn hộ mới.', en: 'Mai video-calls her mother to show her new flat.' },
    cau: [
      'Mẹ ơi, con chào mẹ. Đây là căn hộ mới của con.',
      'Căn hộ này ở tầng tám, có hai phòng ngủ.',
      'Đây là phòng khách. Phòng khách rộng và sáng lắm.',
      'Chiếc ghế dài màu xanh này con mới mua.',
      'Còn bức tranh kia là quà của chị Hương.',
      'Đây là phòng ngủ của con. Phòng có một chiếc giường và một cái tủ quần áo.',
      'Phòng ngủ kia nhỏ, con dùng làm phòng làm việc.',
      'Bếp nhỏ nhưng có đủ đồ: tủ lạnh, bếp ga và một cái bàn ăn.',
      'Từ cái cửa sổ này, con nhìn thấy cả sông Hàn.',
      'Tuần sau mẹ đến chơi nhé!'
    ],
    dich: [
      'Hi Mum. This is my new flat.',
      'It’s on the eighth floor and has two bedrooms.',
      'This is the living room. It’s very spacious and bright.',
      'I’ve just bought this blue sofa.',
      'And that picture is a gift from Hương.',
      'This is my bedroom. It has a bed and a wardrobe.',
      'The other bedroom is small; I use it as a study.',
      'The kitchen is small but has everything: a fridge, a gas stove and a dining table.',
      'From this window I can see the whole Hàn River.',
      'Come and visit next week!'
    ],
    hoi: [
      { hoi: 'Căn hộ ở tầng mấy?', en: 'Which floor is the flat on?', chon: ['Tầng năm', 'Tầng tám', 'Tầng mười'], chonEn: ['Fifth', 'Eighth', 'Tenth'], dung: 1 },
      { hoi: 'Bức tranh là quà của ai?', en: 'Who gave the picture?', chon: ['Của mẹ', 'Của chị Hương', 'Của đồng nghiệp'], chonEn: ['Her mother', 'Hương', 'A colleague'], dung: 1 },
      { hoi: 'Phòng ngủ của chị Mai có gì?', en: 'What is in Mai’s bedroom?', chon: ['Một chiếc giường và một cái tủ', 'Hai chiếc giường', 'Một cái bàn ăn'], chonEn: ['A bed and a wardrobe', 'Two beds', 'A dining table'], dung: 0 },
      { hoi: 'Chị Mai dùng phòng ngủ nhỏ làm gì?', en: 'What does Mai use the small bedroom for?', chon: ['Làm phòng khách', 'Làm phòng làm việc', 'Làm bếp'], chonEn: ['As a living room', 'As a study', 'As a kitchen'], dung: 1 }
    ]
  },
  // Nhiệm vụ nói: giới thiệu nhà (ghi âm chỉ trên máy, tự đánh giá; không gửi, không lưu)
  nhiemVu: {
    loai: 'noi',
    tinhHuong: { vi: 'Bạn gọi video cho một người bạn người Việt và giới thiệu nhà hoặc phòng của mình (có thể là nhà tưởng tượng).', en: 'You video-call a Vietnamese friend and show them your home or room (it can be an imaginary home).' },
    y: [
      { vi: 'Nói nhà bạn có mấy phòng.', en: 'Say how many rooms your home has.' },
      { vi: 'Chỉ 2 đồ vật: cái bàn này, bức tranh kia…', en: 'Point out 2 things: cái bàn này (this table), bức tranh kia (that picture)…' },
      { vi: 'Nói một đồ vật bạn thích.', en: 'Say one thing you like.' }
    ],
    cauTruc: { vi: 'Nhà tôi có… · cái / chiếc / bức + đồ vật + này / kia · Tôi thích…', en: 'Nhà tôi có… (my home has) · classifier + thing + này / kia · Tôi thích… (I like)' },
    mau: [
      'Đây là căn hộ của tôi.',
      'Căn hộ này có một phòng ngủ và một phòng khách.',
      'Cái bàn này là bàn làm việc của tôi.',
      'Tôi rất thích bức tranh kia.'
    ],
    mauEn: [
      'This is my flat.',
      'It has one bedroom and a living room.',
      'This table is my desk.',
      'I really like that picture.'
    ]
  },
  qua: {
    bieu: '🏡', ten: 'Nhà ở Việt Nam',
    dong: [
      { chu: 'Ở thành phố, nhiều nhà hẹp và cao, có bốn, năm tầng.', en: 'In cities, many houses are narrow and tall, with four or five floors.' },
      { chu: 'Người Việt thường bỏ giày dép ở cửa trước khi vào nhà.', en: 'Vietnamese people usually take their shoes off at the door before going in.' },
      { chu: 'Mời anh chị vào nhà ạ.', en: 'Please come in.', noi: true }
    ]
  },
  tiep: { href: '../cv-b1-09/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
