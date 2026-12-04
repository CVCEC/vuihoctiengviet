/* Chương trình CVCEC · Bậc 3 · Bài 2 (cv-b3-02) – Đợt G (CVCEC giao 03-12-2026), theo khuôn Bậc 2 (cv-b2-01 … cv-b2-10).
   Chủ điểm: le-tet (Trung thu và Rằm tháng Giêng). Ngữ pháp vui: mệnh đề với "mà" (chiếc đèn mà bà làm…), kèm ôn loại từ
   (chiếc, cái, con, quả – điểm ôn của tuyến loại từ, xếp lại 03-12-2026). Nhiệm vụ: Nói (kể về một đồ vật gắn với ngày lễ).
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách). Song ngữ (nutEn): Bậc 3 vẫn có nghĩa tiếng Anh, ở tiếng Việt ẩn sau nút EN.
   Bộ máy: chuong-trinh/cv.js. Chữ { vi, en }: lời hướng dẫn, giải thích. Chữ thường: câu chữ bài học, luôn tiếng Việt. */
const BAI_HOC = {
  ma: 'cv-b3-02', bac: 3, so: 2, chuDiem: 'le-tet', nutEn: true,
  nhan: { vi: 'Chương trình CVCEC · Bậc 3 · Bài 2', en: 'CVCEC Programme · Level 3 · Lesson 2' },
  ten: 'Trung thu và Rằm tháng Giêng', tenEn: 'Mid-Autumn and the first full moon',
  mucTieu: { chu: 'Hôm nay tôi học: so sánh hai ngày lễ và kể về một đồ vật mình nhớ.', en: 'Today’s lesson: comparing two festivals and talking about an object you remember.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Chiếc đèn', 'mà', 'bà làm', 'rất đẹp.'],
    congThuc: [
      { chu: { vi: 'loại từ + danh từ', en: 'classifier + noun' } },
      { chu: 'mà', nhan: true },
      { chu: { vi: 'ai + làm gì', en: 'who + does what' } },
      { chu: { vi: 'nói thêm', en: 'comment' } }
    ],
    cau: [
      { chu: 'Chiếc đèn mà bà làm cho tôi rất đẹp.', en: 'The lantern (that) my grandmother made for me is very beautiful.' },
      { chu: 'Trung thu là ngày lễ mà trẻ em mong nhất.', en: 'Mid-Autumn is the festival (that) children look forward to most.' },
      { chu: 'Cái bánh mà tôi thích là bánh dẻo.', en: 'The cake (that) I like is the soft sticky-rice mooncake.' }
    ],
    tuMoi: [
      { chu: 'rằm', nhan: { vi: 'ngày 15 âm lịch, trăng tròn', en: 'the 15th of the lunar month, full moon' } },
      { chu: 'âm lịch', nhan: { vi: 'lịch tính theo mặt trăng', en: 'lunar calendar' } },
      { chu: 'rước đèn', nhan: { vi: 'cầm đèn đi thành đoàn', en: 'lantern procession' } },
      { chu: 'mâm cỗ', nhan: { vi: 'mâm nhiều món ngày lễ', en: 'festive tray of food' } },
      { chu: 'tự hào', nhan: { vi: 'vui vì điều mình làm được', en: 'proud' } }
    ]
  },
  troChoi: [
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn tranh đúng.', en: 'Listen, pick the picture.' },
      luot: [
        { chu: 'Đây là chiếc đèn ông sao mà bà làm cho tôi.', tu: 'đèn ông sao', dung: 0, en: 'This is the star lantern (that) my grandmother made for me.', tranh: [
          { bieu: '⭐', ten: 'đèn ông sao' },
          { bieu: '🏮', ten: 'đèn lồng', loi: 'nghia', goiY: { vi: 'Nghe lại: đèn hình ngôi sao.', en: 'Listen again: a star-shaped lantern.' } },
          { bieu: '🐟', ten: 'đèn cá chép', loi: 'nghia', goiY: { vi: 'Nghe lại: “đèn ông sao”.', en: 'Listen again: “đèn ông sao” (star lantern).' } }
        ] },
        { chu: 'Con vật mà con gái tôi muốn làm đèn năm nay là con thỏ.', tu: 'con thỏ', dung: 2, en: 'The animal (that) my daughter wants to make a lantern of this year is a rabbit.', tranh: [
          { bieu: '🐟', ten: 'con cá chép', loi: 'nghia', goiY: { vi: 'Nghe lại phần cuối câu: “là con…”.', en: 'Listen to the end: “là con…” (is a…).' } },
          { bieu: '🦋', ten: 'con bướm', loi: 'nghia', goiY: { vi: 'Nghe lại: “con thỏ”.', en: 'Listen again: “con thỏ” (rabbit).' } },
          { bieu: '🐇', ten: 'con thỏ' }
        ] },
        { chu: 'Thứ mà cả nhà ngồi ngắm sau bữa cỗ là trăng rằm.', tu: 'trăng rằm', dung: 1, en: 'What the whole family sits and watches after the feast is the full moon.', tranh: [
          { bieu: '☀️', ten: 'mặt trời', loi: 'nghia', goiY: { vi: 'Ngắm vào buổi tối, ngày rằm.', en: 'Watched in the evening, on the full-moon day.' } },
          { bieu: '🌕', ten: 'trăng rằm' },
          { bieu: '✨', ten: 'ngôi sao', loi: 'nghia', goiY: { vi: 'Nghe lại: “trăng rằm”.', en: 'Listen again: “trăng rằm” (full moon).' } }
        ] },
        { chu: 'Cái trống mà các bạn nhỏ đánh nghe rất vui tai.', tu: 'cái trống', dung: 0, en: 'The drum (that) the children are beating sounds very cheerful.', tranh: [
          { bieu: '🥁', ten: 'cái trống' },
          { bieu: '🎺', ten: 'cái kèn', loi: 'nghia', goiY: { vi: 'Nghe lại: “đánh” trống.', en: 'Listen again: you “đánh” (beat) a drum.' } },
          { bieu: '🎸', ten: 'cây đàn', loi: 'nghia', goiY: { vi: 'Nghe lại: “cái trống”.', en: 'Listen again: “cái trống” (drum).' } }
        ] },
        { chu: 'Món mà nhà tôi nấu ngày Rằm tháng Giêng là xôi.', tu: 'xôi', dung: 2, en: 'The dish (that) my family cooks on the first full moon of the year is sticky rice.', tranh: [
          { bieu: '🥮', ten: 'bánh nướng', loi: 'nghia', goiY: { vi: 'Bánh nướng là của Trung thu. Nghe lại: Rằm tháng Giêng.', en: 'Baked mooncakes are for Mid-Autumn. Listen again: the first full moon.' } },
          { bieu: '🍜', ten: 'phở', loi: 'nghia', goiY: { vi: 'Nghe lại: “là xôi”.', en: 'Listen again: “là xôi” (sticky rice).' } },
          { bieu: '🍚', ten: 'xôi' }
        ] },
        { chu: 'Cây mà chú Cuội ngồi dưới gốc là cây đa.', tu: 'cây đa', dung: 1, en: 'The tree (that) Cuội sits under is a banyan tree.', tranh: [
          { bieu: '🌴', ten: 'cây dừa', loi: 'nghia', goiY: { vi: 'Nghe lại: “cây đa”.', en: 'Listen again: “cây đa” (banyan).' } },
          { bieu: '🌳', ten: 'cây đa' },
          { bieu: '🌵', ten: 'cây xương rồng', loi: 'nghia', goiY: { vi: 'Nghe lại: “cây đa”.', en: 'Listen again: “cây đa” (banyan).' } }
        ] },
        { chu: 'Đồ uống mà bà mời khách khi ngắm trăng là trà nóng.', tu: 'trà', dung: 0, en: 'The drink (that) Grandma offers guests while moon-watching is hot tea.', tranh: [
          { bieu: '🍵', ten: 'trà' },
          { bieu: '🥛', ten: 'sữa', loi: 'nghia', goiY: { vi: 'Nghe lại: “trà nóng”.', en: 'Listen again: “trà nóng” (hot tea).' } },
          { bieu: '🧃', ten: 'nước cam', loi: 'nghia', goiY: { vi: 'Nghe lại: “trà nóng”.', en: 'Listen again: “trà nóng” (hot tea).' } }
        ] }
      ] },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Đây là chiếc đèn', sau: 'bà làm cho tôi.', chon: ['mà', 'thì', 'vì'], dung: 0, en: 'This is the lantern (that) my grandmother made for me.',
          goiY: [ null,
            { vi: '“mà” nối đồ vật với phần nói rõ đồ vật đó.', en: '“mà” links the thing to the words that describe it.' },
            { vi: '“vì” nêu lý do. Ở đây cần nói rõ chiếc đèn nào.', en: '“vì” gives a reason. Here we need to say which lantern.' }
          ] },
        { truoc: 'Mẹ mua hai', sau: 'bánh nướng ở tiệm quen.', chon: ['cái', 'con', 'tờ'], dung: 0, en: 'Mum buys two baked mooncakes at her usual shop.',
          goiY: [ null,
            { vi: '“con” dùng cho con vật.', en: '“con” is for animals.' },
            { vi: '“tờ” dùng cho giấy.', en: '“tờ” is for sheets of paper.' }
          ] },
        { truoc: 'Món quà', sau: 'tôi nhớ nhất là một hộp bánh dẻo.', chon: ['mà', 'nên', 'nhưng'], dung: 0, en: 'The present (that) I remember most is a box of soft mooncakes.',
          goiY: [ null,
            { vi: '“nên” nói kết quả. Ở đây cần nói rõ món quà nào.', en: '“nên” gives a result. Here we need to say which present.' },
            { vi: '“nhưng” nói ý trái lại. Ở đây cần “mà”.', en: '“nhưng” shows contrast. Here we need “mà”.' }
          ] },
        { truoc: 'Con gái tôi làm một', sau: 'đèn hình con thỏ.', chon: ['chiếc', 'quả', 'bức'], dung: 0, en: 'My daughter makes a rabbit-shaped lantern.',
          goiY: [ null,
            { vi: '“quả” dùng cho hoa quả, vật tròn.', en: '“quả” is for fruit and round things.' },
            { vi: '“bức” dùng cho tranh, thư.', en: '“bức” is for pictures and letters.' }
          ] },
        { truoc: 'Người', sau: 'kể chuyện chú Cuội cho tôi nghe là bà nội.', chon: ['mà', 'thì', 'cũng'], dung: 0, en: 'The person who told me the story of Cuội is my grandmother.',
          goiY: [ null,
            { vi: 'Cần nói rõ người nào: “Người mà…”.', en: 'We need to say which person: “Người mà…”.' },
            { vi: 'Cần nói rõ người nào: “Người mà…”.', en: 'We need to say which person: “Người mà…”.' }
          ] },
        { truoc: 'Trên mâm cỗ có một', sau: 'bưởi to và mấy quả hồng.', chon: ['quả', 'con', 'trái', 'tờ'], dung: 0, cungDung: [2], en: 'On the festive tray there is a big pomelo and a few persimmons.',
          ghiChu: { vi: 'Miền Bắc nói “quả bưởi”, miền Nam nói “trái bưởi”. Cả hai đều đúng.', en: 'The North says “quả bưởi”, the South “trái bưởi”. Both are correct.' },
          goiY: [ null,
            { vi: '“con” dùng cho con vật.', en: '“con” is for animals.' },
            null,
            { vi: '“tờ” dùng cho giấy.', en: '“tờ” is for sheets of paper.' }
          ] },
        { truoc: 'Rằm tháng Giêng là ngày rằm', sau: 'người Việt gọi là Tết Nguyên tiêu.', chon: ['mà', 'nên', 'vì'], dung: 0, en: 'The first full moon of the year is the full-moon day that Vietnamese people call Tết Nguyên tiêu.',
          goiY: [ null,
            { vi: '“nên” nói kết quả. Cần nói rõ ngày rằm nào.', en: '“nên” gives a result. We need to say which full-moon day.' },
            { vi: '“vì” nêu lý do. Cần nói rõ ngày rằm nào.', en: '“vì” gives a reason. We need to say which full-moon day.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: tg (thời gian), dt (loại từ + danh từ), ma (mà), md (ai làm gì), vn (nói thêm)
      luot: [
        { manh: [['Chiếc đèn', 'dt'], ['mà', 'ma'], ['bà làm', 'md'], ['rất đẹp.', 'vn']], tron: [2, 0, 3, 1], en: 'The lantern my grandmother made is very beautiful.' },
        { manh: [['Cái bánh', 'dt'], ['mà', 'ma'], ['tôi thích nhất', 'md'], ['là bánh dẻo.', 'vn']], tron: [3, 1, 0, 2], en: 'The cake I like best is the soft mooncake.' },
        { manh: [['Con thỏ', 'dt'], ['mà', 'ma'], ['con tôi làm', 'md'], ['hơi méo.', 'vn']], tron: [1, 3, 2, 0], en: 'The rabbit my child made is a little lopsided.' },
        { manh: [['Ngày lễ', 'dt'], ['mà', 'ma'], ['tôi mong nhất', 'md'], ['là Trung thu.', 'vn']], tron: [2, 3, 0, 1], en: 'The festival I look forward to most is Mid-Autumn.' },
        { manh: [['Người', 'dt'], ['mà', 'ma'], ['tôi nhớ nhất', 'md'], ['là bà nội.', 'vn']], tron: [3, 0, 1, 2], en: 'The person I miss most is my grandmother.' },
        { manh: [['Quả bưởi', 'dt'], ['mà', 'ma'], ['mẹ mua', 'md'], ['rất ngọt.', 'vn']], tron: [1, 2, 3, 0], en: 'The pomelo Mum bought is very sweet.' },
        { manh: [['Tối nay,', 'tg'], ['chiếc đèn', 'dt'], ['mà', 'ma'], ['chúng tôi làm', 'md'], ['sẽ sáng nhất.', 'vn']], tron: [3, 1, 4, 0, 2], en: 'Tonight, the lantern we made will shine the brightest.' }
      ],
      goiY: {
        'tg>dt': { vi: 'Câu bắt đầu bằng thời gian “Tối nay,”.', en: 'The sentence starts with the time “Tối nay,” (tonight).' },
        'tg>ma': { vi: 'Câu bắt đầu bằng thời gian “Tối nay,”.', en: 'The sentence starts with the time “Tối nay,” (tonight).' },
        'tg>md': { vi: 'Câu bắt đầu bằng thời gian “Tối nay,”.', en: 'The sentence starts with the time “Tối nay,” (tonight).' },
        'tg>vn': { vi: 'Câu bắt đầu bằng thời gian “Tối nay,”.', en: 'The sentence starts with the time “Tối nay,” (tonight).' },
        'dt>ma': { vi: '“mà” đứng sau đồ vật hoặc người được nói tới.', en: '“mà” comes after the thing or person it describes.' },
        'dt>md': { vi: 'Nói đồ vật hoặc người trước: “Chiếc đèn…”, “Người…”.', en: 'Say the thing or person first: “Chiếc đèn…”, “Người…”.' },
        'dt>vn': { vi: 'Nói đồ vật hoặc người trước: “Chiếc đèn…”, “Người…”.', en: 'Say the thing or person first: “Chiếc đèn…”, “Người…”.' },
        'ma>md': { vi: 'Sau danh từ là “mà”, rồi mới đến ai làm gì.', en: 'After the noun comes “mà”, then who did what.' },
        'ma>vn': { vi: 'Sau danh từ là “mà”, rồi mới đến ai làm gì.', en: 'After the noun comes “mà”, then who did what.' },
        'md>vn': { vi: 'Nói ai làm gì trước, lời nhận xét để cuối câu.', en: 'Say who did what first; the comment goes at the end.' },
        'khac': { vi: 'Xem lại thứ tự: danh từ + mà + ai làm gì + nói thêm.', en: 'Check the order: noun + mà + who does what + comment.' }
      } }
  ],
  doanNghe: {
    bieu: '🏮', kieu: { vi: 'Lời kể', en: 'Short talk' },
    tinhHuong: { vi: 'Chị Mai kể về Trung thu hồi nhỏ và Rằm tháng Giêng ở nhà chị.', en: 'Mai talks about Mid-Autumn when she was little and the first full moon at her home.' },
    cau: [
      'Hồi nhỏ, Trung thu là ngày lễ mà tôi mong nhất trong năm.',
      'Trung thu là ngày rằm tháng Tám âm lịch, khi trăng tròn và sáng nhất.',
      'Trước Trung thu một tuần, bà tôi làm cho tôi một chiếc đèn ông sao bằng tre và giấy bóng kính đỏ.',
      'Đó là chiếc đèn mà tôi thích nhất, vì bà làm rất cẩn thận.',
      'Mẹ thì mua bánh nướng, bánh dẻo và bày mâm cỗ có bưởi, hồng, cốm.',
      'Tối rằm, trẻ con trong xóm rước đèn quanh làng, vừa đi vừa hát.',
      'Sau đó, cả nhà ngồi ngoài sân ăn bánh, uống trà và ngắm trăng.',
      'Bà kể chuyện chú Cuội ngồi dưới gốc cây đa trên cung trăng.',
      'Bây giờ tôi sống ở Canada, nhưng năm nào tôi cũng làm đèn với con gái.',
      'Chiếc đèn mà con tôi làm năm nay hơi méo, nhưng con rất tự hào.',
      'Còn Rằm tháng Giêng thì khác: đó là ngày rằm đầu tiên của năm mới.',
      'Ngày đó, nhà tôi nấu xôi, nấu chè và đi thăm họ hàng.',
      'Ở Việt Nam, Rằm tháng Giêng cũng là Ngày thơ Việt Nam.'
    ],
    dich: [
      'When I was little, Mid-Autumn was the festival I looked forward to most all year.',
      'Mid-Autumn is the 15th day of the eighth lunar month, when the moon is fullest and brightest.',
      'A week before Mid-Autumn, my grandmother made me a star lantern out of bamboo and red cellophane.',
      'It was the lantern I liked best, because she made it so carefully.',
      'Mum bought baked and soft mooncakes and set out a festive tray with pomelo, persimmons and green rice flakes.',
      'On the full-moon evening, the children of the neighbourhood paraded their lanterns around the village, singing as they went.',
      'After that, the whole family sat in the yard eating cakes, drinking tea and watching the moon.',
      'Grandma told the story of Cuội sitting under the banyan tree on the moon.',
      'Now I live in Canada, but every year I make lanterns with my daughter.',
      'The lantern my daughter made this year is a little lopsided, but she is very proud of it.',
      'The first full moon of the year is different: it is the first full-moon day of the new year.',
      'On that day my family cooks sticky rice and sweet soup and visits relatives.',
      'In Vietnam, the first full moon of the year is also Vietnamese Poetry Day.'
    ],
    hoi: [
      { hoi: 'Ai làm chiếc đèn ông sao cho chị Mai?', en: 'Who made the star lantern for Mai?', chon: ['Mẹ chị', 'Bà chị', 'Bố chị'], chonEn: ['Her mother', 'Her grandmother', 'Her father'], dung: 1 },
      { hoi: 'Vì sao đó là chiếc đèn mà chị Mai thích nhất?', en: 'Why was it the lantern Mai liked best?', chon: ['Vì đèn rất to', 'Vì bà làm rất cẩn thận', 'Vì đèn mua ở chợ'], chonEn: ['Because it was very big', 'Because her grandmother made it carefully', 'Because it was bought at the market'], dung: 1 },
      { hoi: 'Tối rằm tháng Tám, trẻ con trong xóm làm gì?', en: 'On the evening of the Mid-Autumn full moon, what do the children do?', chon: ['Rước đèn quanh làng', 'Đi thăm họ hàng', 'Nấu xôi, nấu chè'], chonEn: ['Parade lanterns around the village', 'Visit relatives', 'Cook sticky rice and sweet soup'], dung: 0 },
      { hoi: 'Rằm tháng Giêng, nhà chị Mai làm gì?', en: 'On the first full moon of the year, what does Mai’s family do?', chon: ['Làm đèn ông sao', 'Nấu xôi, nấu chè và đi thăm họ hàng', 'Ăn bánh nướng và ngắm trăng'], chonEn: ['Make star lanterns', 'Cook sticky rice and sweet soup, and visit relatives', 'Eat mooncakes and watch the moon'], dung: 1 }
    ]
  },
  // Nhiệm vụ nói: ghi âm trên máy, tự đánh giá; không nhận dạng giọng nói, không gửi đi
  nhiemVu: {
    loai: 'noi',
    tinhHuong: { vi: 'Một đồng nghiệp hỏi về ngày lễ bạn thích nhất. Hãy kể về một đồ vật gắn với ngày lễ đó.', en: 'A colleague asks about your favourite festival. Talk about an object connected with it.' },
    y: [
      { vi: 'Ngày lễ gì, bạn đón ở đâu, với ai.', en: 'Which festival, where and with whom you celebrate it.' },
      { vi: 'Một đồ vật bạn nhớ: “chiếc / cái / con … mà …”.', en: 'An object you remember: “chiếc / cái / con … mà …”.' },
      { vi: 'So sánh ngắn với một ngày lễ khác: giống và khác.', en: 'A short comparison with another festival: alike and different.' }
    ],
    cauTruc: { vi: 'chiếc / cái / con + danh từ + mà + ai làm gì · … giống … ở chỗ … · còn … thì khác', en: 'chiếc / cái / con + noun + mà + who does what · … giống … ở chỗ … (… is like … in that …) · còn … thì khác (… is different)' },
    mau: [
      'Ngày lễ mà tôi thích nhất là Trung thu.',
      'Hồi nhỏ, tôi đón Trung thu ở nhà ông bà.',
      'Tôi nhớ nhất chiếc đèn ông sao mà ông làm cho tôi.',
      'Trung thu giống Rằm tháng Giêng ở chỗ cả hai đều là ngày rằm.',
      'Còn Rằm tháng Giêng thì khác: nhà tôi không rước đèn, mà đi thăm họ hàng.'
    ],
    mauEn: [
      'The festival I like most is Mid-Autumn.',
      'When I was little, I celebrated Mid-Autumn at my grandparents’ house.',
      'I remember most the star lantern my grandfather made for me.',
      'Mid-Autumn is like the first full moon of the year in that both are full-moon days.',
      'The first full moon is different: my family doesn’t parade lanterns, we visit relatives instead.'
    ]
  },
  qua: {
    bieu: '⭐', ten: 'Đèn ông sao',
    dong: [
      { chu: 'Đèn ông sao có năm cánh, làm bằng nan tre và giấy bóng kính.', en: 'The star lantern has five points and is made of bamboo strips and cellophane.' },
      { chu: 'Đêm rằm tháng Tám, trẻ em cầm đèn ông sao rước quanh xóm.', en: 'On the night of the eighth-month full moon, children parade their star lanterns around the neighbourhood.' },
      { chu: 'Chiếc đèn mà bà làm cho tôi là chiếc đèn đẹp nhất!', en: 'The lantern my grandmother made for me is the most beautiful one!', noi: true }
    ]
  },
  tiep: { href: '../cv-b3-03/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
