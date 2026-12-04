/* Tuyến "Đọc – viết cho người đã nói được" · Bài 7 (dv-07) – Đợt E, theo khuôn bài mẫu dv-01 (CVCEC duyệt 03-12-2026).
   Trọng tâm: d / gi / r (tuỳ giọng miền). Ở giọng miền Bắc, d, gi và r thường đọc giống nhau; ở nhiều giọng miền Nam,
   d và gi đọc giống nhau còn r khác. Giọng nào cũng đúng: bài không chê giọng nào, chỉ dạy nhớ chính tả theo nghĩa
   và từ quen (dậy, dọn, dạo, dưa – giặt, giờ, gia đình, gió – rửa, rau, rạp). Trò 1 có tranh để chọn theo nghĩa.
   Chủ điểm: kể chuyện cuối tuần. Tranh có doc: false là chữ viết sai cố ý: không đọc thành tiếng.
   Mọi câu do CVCEC tự soạn. Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'dv-07', bac: 'dv', so: 7, chuDiem: 'sinh-hoat', tuyen: 'doc-viet', nutEn: true,
  nhan: { vi: 'Đọc – viết cho người đã nói được · Bài 7', en: 'Reading & writing for speakers · Lesson 7' },
  ten: 'Kể chuyện cuối tuần', tenEn: 'Telling about the weekend',
  mucTieu: { chu: 'Hôm nay tôi học: viết vài câu kể chuyện cuối tuần, đúng d, gi, r.', en: 'Today’s lesson: writing a few sentences about your weekend, spelling d, gi and r correctly.' },
  kyNang: ['nghe', 'doc', 'viet'],
  mau: {
    hinhDong: ['dọn', 'giặt', 'rửa'],
    noi: '·',
    congThuc: [
      { chu: { vi: 'd · gi · r', en: 'd · gi · r' } },
      { chu: { vi: 'Giọng nào cũng đúng', en: 'Every accent is right' }, nhan: true },
      { chu: { vi: 'Nhớ theo nghĩa, theo từ quen', en: 'Remember by meaning and familiar words' } }
    ],
    cau: [
      { chu: 'Chủ nhật, cả nhà dọn dẹp nhà cửa.', en: 'On Sunday the whole family tidies the house.' },
      { chu: 'Bố đi rửa xe, mẹ giặt đồ.', en: 'Dad washes the car, Mum does the laundry.' },
      { chu: 'Buổi chiều, tôi đi dạo với em.', en: 'In the afternoon I go for a walk with my younger sibling.' }
    ],
    tuMoi: [
      { chu: 'd', nhan: { vi: 'dậy, dọn, dạo, dưa', en: 'dậy (get up), dọn (tidy), dạo (stroll), dưa (melon)' } },
      { chu: 'gi', nhan: { vi: 'giặt, giờ, gia đình, gió', en: 'giặt (wash clothes), giờ (hour), gia đình (family), gió (wind)' } },
      { chu: 'r', nhan: { vi: 'rửa, rau, rạp, rồi', en: 'rửa (wash), rau (vegetables), rạp (cinema), rồi (already)' } }
    ]
  },
  troChoi: [
    // Trò 1: nghe, nhìn tranh, chọn cách viết đúng d / gi / r (nhớ theo nghĩa)
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'chinh-ta',
      lenh: { vi: 'Nghe, nhìn tranh, chọn chữ đúng.', en: 'Listen, look, pick the spelling.' },
      luot: [
        { chu: 'dậy sớm', tu: 'dậy sớm', dung: 0, en: 'dậy sớm = to get up early', tranh: [
          { bieu: '⏰', ten: 'dậy sớm' },
          { bieu: '⏰', ten: 'giậy sớm', doc: false, loi: 'd-gi-r', goiY: { vi: '“dậy” (thức dậy) viết “d”.', en: '“dậy” (to get up) is spelled with “d”.' } },
          { bieu: '⏰', ten: 'rậy sớm', doc: false, loi: 'd-gi-r', goiY: { vi: '“dậy” viết “d”. Nhớ: thức dậy, dậy sớm.', en: '“dậy” is spelled with “d”. Remember: thức dậy, dậy sớm.' } }
        ] },
        { chu: 'giặt đồ', tu: 'giặt đồ', dung: 1, en: 'giặt đồ = to do the laundry', tranh: [
          { bieu: '👕', ten: 'dặt đồ', doc: false, loi: 'd-gi-r', goiY: { vi: '“giặt” (giặt quần áo) viết “gi”.', en: '“giặt” (to wash clothes) is spelled with “gi”.' } },
          { bieu: '👕', ten: 'giặt đồ' },
          { bieu: '👕', ten: 'rặt đồ', doc: false, loi: 'd-gi-r', goiY: { vi: '“giặt” viết “gi”. Nhớ: máy giặt.', en: '“giặt” is spelled with “gi”. Remember: máy giặt (washing machine).' } }
        ] },
        { chu: 'rửa xe', tu: 'rửa xe', dung: 2, en: 'rửa xe = to wash the car', tranh: [
          { bieu: '🚗', ten: 'dửa xe', doc: false, loi: 'd-gi-r', goiY: { vi: '“rửa” (rửa tay, rửa xe) viết “r”.', en: '“rửa” (to wash: hands, car) is spelled with “r”.' } },
          { bieu: '🚗', ten: 'giửa xe', doc: false, loi: 'd-gi-r', goiY: { vi: '“rửa” viết “r”. Nhớ: rửa tay, rửa bát.', en: '“rửa” is spelled with “r”. Remember: rửa tay, rửa bát.' } },
          { bieu: '🚗', ten: 'rửa xe' }
        ] },
        { chu: 'đi dạo', tu: 'đi dạo', dung: 1, en: 'đi dạo = to go for a stroll', tranh: [
          { bieu: '🚶', ten: 'đi giạo', doc: false, loi: 'd-gi-r', goiY: { vi: '“dạo” (đi dạo) viết “d”.', en: '“dạo” (to stroll) is spelled with “d”.' } },
          { bieu: '🚶', ten: 'đi dạo' },
          { bieu: '🚶', ten: 'đi rạo', doc: false, loi: 'd-gi-r', goiY: { vi: '“dạo” viết “d”. Nhớ: đi dạo, dạo này.', en: '“dạo” is spelled with “d”. Remember: đi dạo, dạo này.' } }
        ] },
        { chu: 'rạp chiếu phim', tu: 'rạp chiếu phim', dung: 0, en: 'rạp chiếu phim = cinema', tranh: [
          { bieu: '🎬', ten: 'rạp chiếu phim' },
          { bieu: '🎬', ten: 'dạp chiếu phim', doc: false, loi: 'd-gi-r', goiY: { vi: '“rạp” (rạp phim) viết “r”.', en: '“rạp” (cinema) is spelled with “r”.' } },
          { bieu: '🎬', ten: 'giạp chiếu phim', doc: false, loi: 'd-gi-r', goiY: { vi: '“rạp” viết “r”. Nhớ: rạp phim, rạp xiếc.', en: '“rạp” is spelled with “r”. Remember: rạp phim, rạp xiếc.' } }
        ] },
        { chu: 'gia đình', tu: 'gia đình', dung: 2, en: 'gia đình = family', tranh: [
          { bieu: '👪', ten: 'da đình', doc: false, loi: 'd-gi-r', goiY: { vi: '“gia đình” viết “gi”.', en: '“gia đình” is spelled with “gi”.' } },
          { bieu: '👪', ten: 'ra đình', doc: false, loi: 'd-gi-r', goiY: { vi: '“ra” là đi ra. Gia đình viết “gi”.', en: '“ra” means to go out. Family is “gia đình”.' } },
          { bieu: '👪', ten: 'gia đình' }
        ] },
        { chu: 'dưa hấu', tu: 'dưa hấu', dung: 0, en: 'dưa hấu = watermelon', tranh: [
          { bieu: '🍉', ten: 'dưa hấu' },
          { bieu: '🍉', ten: 'giưa hấu', doc: false, loi: 'd-gi-r', goiY: { vi: '“dưa” (dưa hấu, dưa leo) viết “d”.', en: '“dưa” (melon, cucumber) is spelled with “d”.' } },
          { bieu: '🍉', ten: 'rưa hấu', doc: false, loi: 'd-gi-r', goiY: { vi: '“dưa” viết “d”. Nhớ: dưa hấu, dưa chuột.', en: '“dưa” is spelled with “d”. Remember: dưa hấu, dưa chuột.' } }
        ] }
      ] },
    // Trò 2: điền từ đúng d / gi / r trong câu kể cuối tuần
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'chinh-ta',
      lenh: { vi: 'Chọn từ viết đúng.', en: 'Choose the correct spelling.' },
      luot: [
        { truoc: 'Thứ bảy, tôi', sau: 'lúc tám giờ.', chon: ['dậy', 'giậy', 'rậy'], dung: 0, en: 'On Saturday I get up at eight.',
          goiY: [ null,
            { vi: '“dậy” (thức dậy) viết “d”.', en: '“dậy” (to get up) is spelled with “d”.' },
            { vi: '“dậy” viết “d”.', en: '“dậy” is spelled with “d”.' }
          ] },
        { truoc: 'Mẹ', sau: 'quần áo bằng máy.', chon: ['dặt', 'giặt', 'rặt'], dung: 1, en: 'Mum washes the clothes in the machine.',
          goiY: [
            { vi: '“giặt” viết “gi”. Nhớ: máy giặt.', en: '“giặt” is spelled with “gi”. Remember: máy giặt.' }, null,
            { vi: '“giặt” viết “gi”.', en: '“giặt” is spelled with “gi”.' }
          ] },
        { truoc: 'Bố và tôi', sau: 'xe ngoài sân.', chon: ['dửa', 'giửa', 'rửa'], dung: 2, en: 'Dad and I wash the car in the yard.',
          goiY: [
            { vi: '“rửa” viết “r”. Nhớ: rửa tay.', en: '“rửa” is spelled with “r”. Remember: rửa tay.' },
            { vi: '“rửa” viết “r”.', en: '“rửa” is spelled with “r”.' }, null
          ] },
        { truoc: 'Mấy', sau: 'rồi? Mình đi ngủ thôi.', chon: ['dờ', 'giờ', 'rờ'], dung: 1, en: 'What time is it? Let’s go to bed.',
          goiY: [
            { vi: '“giờ” (mấy giờ) viết “gi”.', en: '“giờ” (what time) is spelled with “gi”.' }, null,
            { vi: '“rờ” là sờ. Hỏi thời gian: “giờ”.', en: '“rờ” means to touch. Asking the time: “giờ”.' }
          ] },
        { truoc: 'Tối thứ bảy, chúng tôi đi xem phim ở', sau: '.', chon: ['rạp', 'dạp', 'giạp'], dung: 0, en: 'On Saturday evening we go to the cinema.',
          goiY: [ null,
            { vi: '“rạp” (rạp phim) viết “r”.', en: '“rạp” (cinema) is spelled with “r”.' },
            { vi: '“rạp” viết “r”.', en: '“rạp” is spelled with “r”.' }
          ] },
        { truoc: 'Buổi chiều, cả nhà đi', sau: 'ở công viên.', chon: ['giạo', 'rạo', 'dạo'], dung: 2, en: 'In the afternoon the whole family goes for a walk in the park.',
          goiY: [
            { vi: '“dạo” (đi dạo) viết “d”.', en: '“dạo” (to stroll) is spelled with “d”.' },
            { vi: '“dạo” viết “d”.', en: '“dạo” is spelled with “d”.' }, null
          ] },
        { truoc: 'Chủ nhật là ngày của', sau: 'đình.', chon: ['gia', 'da', 'ra'], dung: 0, en: 'Sunday is family day.',
          goiY: [ null,
            { vi: '“da” là da tay. Gia đình viết “gi”.', en: '“da” means skin. Family is “gia đình”.' },
            { vi: '“ra” là đi ra. Ở đây là “gia đình”.', en: '“ra” means to go out. Here it’s “gia đình”.' }
          ] }
      ] },
    // Trò 3: xếp lại câu kể cuối tuần
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'doc-viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: tg (thời gian), chu (người làm), phu (rất), dt (việc làm), bo (đồ vật, nơi), bo2 (nơi chốn, phần thêm)
      luot: [
        { manh: [['Thứ bảy,', 'tg'], ['tôi', 'chu'], ['dậy', 'dt'], ['muộn.', 'bo']], tron: [3, 1, 0, 2], en: 'On Saturday I got up late.' },
        { manh: [['Mẹ', 'chu'], ['giặt', 'dt'], ['quần áo', 'bo'], ['bằng máy.', 'bo2']], tron: [2, 0, 3, 1], en: 'Mum washes the clothes in the machine.' },
        { manh: [['Bố và tôi', 'chu'], ['rửa', 'dt'], ['xe', 'bo'], ['ngoài sân.', 'bo2']], tron: [3, 1, 0, 2], en: 'Dad and I wash the car in the yard.' },
        { manh: [['Buổi chiều,', 'tg'], ['cả nhà', 'chu'], ['đi dạo', 'dt'], ['ở công viên.', 'bo']], tron: [2, 0, 3, 1], en: 'In the afternoon the whole family goes for a walk in the park.' },
        { manh: [['Tối,', 'tg'], ['chúng tôi', 'chu'], ['đi xem phim', 'dt'], ['ở rạp.', 'bo']], tron: [3, 2, 1, 0], en: 'In the evening we go to see a film at the cinema.' },
        { manh: [['Cả nhà', 'chu'], ['ăn', 'dt'], ['dưa hấu', 'bo'], ['sau bữa tối.', 'tg2']], tron: [1, 3, 0, 2], en: 'The whole family eats watermelon after dinner.' },
        { manh: [['Cuối tuần', 'chu'], ['của tôi', 'bo'], ['rất', 'phu'], ['vui.', 'dt']], tron: [2, 0, 3, 1], en: 'My weekend was great fun.' }
      ],
      goiY: {
        'tg>chu': { vi: 'Thời gian có thể đứng đầu câu: Thứ bảy, …', en: 'Time can go first: Thứ bảy, … (on Saturday…)' },
        'dt>bo': { vi: 'Việc làm đứng trước đồ vật: giặt quần áo, rửa xe.', en: 'The action comes before the thing: giặt quần áo, rửa xe.' },
        'bo>bo2': { vi: 'Đồ vật trước, nơi chốn sau: rửa xe ngoài sân.', en: 'The thing first, then the place: rửa xe ngoài sân.' },
        'phu': { vi: '“rất” đứng trước từ chỉ tính chất: rất vui.', en: '“rất” goes before the describing word: rất vui.' },
        'chu': { vi: 'Câu bắt đầu bằng người làm hoặc điều được kể.', en: 'Start with the person, or the thing you are telling about.' },
        'khac': { vi: 'Nói câu này thành tiếng, rồi xếp theo lời nói.', en: 'Say the sentence aloud, then follow what you say.' }
      } }
  ],
  // Đoạn nghe: bạn Duy kể về cuối tuần. Khoảng 108 tiếng.
  doanNghe: {
    bieu: '🎙️', kieu: { vi: 'Lời kể', en: 'A short talk' },
    tinhHuong: { vi: 'Bạn Duy kể về cuối tuần ở lớp tiếng Việt.', en: 'Duy talks about his weekend in Vietnamese class.' },
    cau: [
      'Chào các bạn, mình là Duy.',
      'Cuối tuần vừa rồi của mình khá bận nhưng vui.',
      'Sáng thứ bảy, mình dậy lúc bảy giờ để đi bơi với bố.',
      'Về nhà, mình giúp mẹ giặt đồ và dọn phòng.',
      'Buổi chiều trời có gió mát, cả nhà đi dạo ở bờ sông.',
      'Em gái mình mang theo bánh mì cho vịt ăn.',
      'Tối thứ bảy, cả nhà đi xem phim hoạt hình ở rạp gần nhà.',
      'Sáng chủ nhật, mình với bố rửa xe, rồi ra vườn hái rau.',
      'Trưa, bà nấu canh rau dền với cá rô, ngon lắm.',
      'Còn cuối tuần của các bạn thế nào?'
    ],
    dich: [
      'Hi everyone, I’m Duy.',
      'My last weekend was pretty busy, but fun.',
      'On Saturday morning I got up at seven to go swimming with my dad.',
      'Back home, I helped Mum with the laundry and tidied my room.',
      'In the afternoon there was a cool breeze, so the whole family went for a walk by the river.',
      'My younger sister brought some bread to feed the ducks.',
      'On Saturday evening we all went to see a cartoon at the cinema near our house.',
      'On Sunday morning Dad and I washed the car, then went into the garden to pick vegetables.',
      'At lunch Grandma made amaranth soup with climbing perch – it was delicious.',
      'And how was your weekend?'
    ],
    hoi: [
      { hoi: 'Sáng thứ bảy, Duy dậy lúc mấy giờ?', en: 'What time did Duy get up on Saturday morning?', chon: ['Sáu giờ', 'Bảy giờ', 'Tám giờ'], chonEn: ['Six', 'Seven', 'Eight'], dung: 1 },
      { hoi: 'Chiều thứ bảy, cả nhà đi đâu?', en: 'Where did the family go on Saturday afternoon?', chon: ['Đi dạo ở bờ sông', 'Đi bơi', 'Đi chợ'], chonEn: ['For a walk by the river', 'Swimming', 'To the market'], dung: 0 },
      { hoi: 'Tối thứ bảy, cả nhà làm gì?', en: 'What did the family do on Saturday evening?', chon: ['Rửa xe', 'Xem phim ở rạp', 'Nấu canh'], chonEn: ['Washed the car', 'Saw a film at the cinema', 'Made soup'], dung: 1 },
      { hoi: 'Sáng chủ nhật, Duy làm gì với bố?', en: 'What did Duy do with his dad on Sunday morning?', chon: ['Đi bơi', 'Giặt đồ', 'Rửa xe và hái rau'], chonEn: ['Went swimming', 'Did the laundry', 'Washed the car and picked vegetables'], dung: 2 }
    ]
  },
  // Nhiệm vụ viết: kể cuối tuần (máy chấm hình thức trên máy; bài viết không lưu, không gửi)
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [4, 6],
    tinhHuong: { vi: 'Viết 4–6 câu kể cuối tuần vừa rồi của bạn (hoặc một cuối tuần bạn nhớ).', en: 'Write 4–6 sentences about your last weekend (or a weekend you remember).' },
    y: [
      { vi: 'Kể theo thời gian: sáng, chiều, tối.', en: 'Tell it in time order: morning, afternoon, evening.' },
      { vi: 'Viết bạn làm gì, với ai.', en: 'Say what you did and who with.' },
      { vi: 'Dùng ít nhất một từ có d, gi hoặc r.', en: 'Use at least one word with d, gi or r.' }
    ],
    canDung: [
      { ten: { vi: 'từ chỉ thời gian (sáng, chiều, tối…)', en: 'a time word (sáng, chiều, tối…)' }, tu: ['sáng', 'chiều', 'tối', 'trưa', 'thứ bảy', 'chủ nhật'] },
      { ten: { vi: 'một từ có d / gi / r (dậy, giặt, rửa…)', en: 'a word with d / gi / r (dậy, giặt, rửa…)' }, tu: ['dậy', 'dọn', 'dạo', 'dưa', 'dẹp', 'giặt', 'giờ', 'gia đình', 'gió', 'giúp', 'rửa', 'rau', 'rạp', 'rồi', 'ra'] },
      { ten: { vi: 'với', en: 'với (with)' }, tu: ['với'] }
    ],
    goiYO: 'Sáng thứ bảy, tôi dậy lúc tám giờ.',
    mau: 'Sáng thứ bảy, tôi dậy lúc tám giờ.\nTôi giúp bố rửa xe.\nBuổi chiều, tôi đi dạo với bạn ở công viên.\nTối, cả nhà xem phim.\nCuối tuần của tôi rất vui.'
  },
  qua: {
    bieu: '🌳', ten: 'Cuối tuần bên nhau',
    dong: [
      { chu: 'Ở giọng miền Bắc, d, gi, r thường đọc giống nhau; ở nhiều giọng miền Nam, d và gi giống nhau còn r khác.', en: 'In Northern accents d, gi and r usually sound the same; in many Southern accents d and gi sound alike but r is different.' },
      { chu: 'Giọng nào cũng đúng. Viết đúng là nhờ nhớ từ: rửa tay, giặt đồ, đi dạo.', en: 'Every accent is right. Correct spelling comes from remembering words: rửa tay, giặt đồ, đi dạo.' },
      { chu: 'Cuối tuần của bạn thế nào?', en: 'How was your weekend?', noi: true }
    ]
  },
  tiep: { href: '../dv-08/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
