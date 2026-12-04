/* Tuyến "Đọc – viết cho người đã nói được" · Bài 8 (dv-08) – Đợt E, theo khuôn bài mẫu dv-01 (CVCEC duyệt 03-12-2026).
   Trọng tâm: đọc hiểu một đoạn 80–120 tiếng – truyện ngắn "Bánh chuối của bà" (CVCEC tự soạn, khoảng 110 tiếng).
   Cách đọc: đọc lướt (truyện nói về ai?) → đọc kỹ (việc gì trước, việc gì sau?) → đọc lại câu có câu trả lời.
   Đoạn nghe là chính truyện: người học bấm "Xem lời" để đọc, hoặc nghe từng câu, rồi trả lời 4 câu hỏi.
   Trò 1: nghe một từ trong truyện, chọn tranh và chữ đúng (mọi lựa chọn là từ thật). Trò 2: điền từ theo truyện.
   Trò 3: xếp lại câu trong truyện. Tên nhân vật là tên giả. Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'dv-08', bac: 'dv', so: 8, chuDiem: 'truyen-ke', tuyen: 'doc-viet', nutEn: true,
  nhan: { vi: 'Đọc – viết cho người đã nói được · Bài 8', en: 'Reading & writing for speakers · Lesson 8' },
  ten: 'Đọc truyện ngắn', tenEn: 'Reading a short story',
  mucTieu: { chu: 'Hôm nay tôi học: đọc hiểu một truyện ngắn khoảng một trăm tiếng.', en: 'Today’s lesson: reading a short story of about a hundred words.' },
  kyNang: ['nghe', 'doc', 'viet'],
  mau: {
    hinhDong: ['Ai?', 'Làm gì?', 'Thế nào?'],
    noi: '→',
    congThuc: [
      { chu: { vi: 'Đọc lướt: truyện nói về ai?', en: 'Skim: who is the story about?' } },
      { chu: { vi: 'Đọc kỹ: việc gì trước, việc gì sau?', en: 'Read closely: what happens first, and next?' }, nhan: true },
      { chu: { vi: 'Đọc lại câu có câu trả lời', en: 'Reread the sentence with the answer' } }
    ],
    cau: [
      { chu: 'Mai xin bà dạy cách làm bánh.', en: 'Mai asks her grandma to teach her how to make the cake.' },
      { chu: 'Bà kể chuyện ngày xưa ở quê.', en: 'Grandma tells stories about the old days in the countryside.' },
      { chu: 'Cả nhà thơm mùi bánh.', en: 'The whole house smells of cake.' }
    ],
    tuMoi: [
      { chu: 'nải chuối', nhan: { vi: 'một chùm chuối', en: 'a hand (bunch) of bananas' } },
      { chu: 'nước cốt dừa', nhan: { vi: 'nước béo vắt từ cơm dừa', en: 'coconut milk' } },
      { chu: 'lò nướng', nhan: { vi: 'đồ dùng để nướng bánh', en: 'oven' } }
    ]
  },
  troChoi: [
    // Trò 1: nghe một từ trong truyện, chọn tranh và chữ đúng
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'tu-vung',
      lenh: { vi: 'Nghe, chọn từ đúng.', en: 'Listen, pick the right word.' },
      luot: [
        { chu: 'nải chuối', tu: 'nải chuối', dung: 0, en: 'nải chuối = a hand of bananas', tranh: [
          { bieu: '🍌', ten: 'nải chuối' },
          { bieu: '🥥', ten: 'quả dừa', loi: 'nghia', goiY: { vi: 'Nghe lại: “nải chuối”.', en: 'Listen again: “nải chuối” (a hand of bananas).' } },
          { bieu: '🍞', ten: 'bánh mì', loi: 'nghia', goiY: { vi: 'Nghe lại: từ có “chuối”.', en: 'Listen again: the word has “chuối” (banana).' } }
        ] },
        { chu: 'nước cốt dừa', tu: 'nước cốt dừa', dung: 1, en: 'nước cốt dừa = coconut milk', tranh: [
          { bieu: '🥛', ten: 'sữa tươi', loi: 'nghia', goiY: { vi: 'Nghe lại: từ có “dừa”.', en: 'Listen again: the word has “dừa” (coconut).' } },
          { bieu: '🥥', ten: 'nước cốt dừa' },
          { bieu: '💧', ten: 'nước lọc', loi: 'nghia', goiY: { vi: 'Nghe lại: “nước cốt dừa”.', en: 'Listen again: “nước cốt dừa” (coconut milk).' } }
        ] },
        { chu: 'cắt lát mỏng', tu: 'cắt lát mỏng', dung: 2, en: 'cắt lát mỏng = to cut into thin slices', tranh: [
          { bieu: '🥣', ten: 'trộn bột', loi: 'nghia', goiY: { vi: 'Nghe lại: việc làm với con dao.', en: 'Listen again: something you do with a knife.' } },
          { bieu: '🔥', ten: 'nướng bánh', loi: 'nghia', goiY: { vi: 'Nghe lại: “cắt”.', en: 'Listen again: “cắt” (to cut).' } },
          { bieu: '🔪', ten: 'cắt lát mỏng' }
        ] },
        { chu: 'bếp than', tu: 'bếp than', dung: 0, en: 'bếp than = charcoal stove', tranh: [
          { bieu: '🔥', ten: 'bếp than' },
          { bieu: '❄️', ten: 'tủ lạnh', loi: 'nghia', goiY: { vi: 'Nghe lại: chỗ để nấu, nướng.', en: 'Listen again: a place for cooking.' } },
          { bieu: '🚿', ten: 'vòi nước', loi: 'nghia', goiY: { vi: 'Nghe lại: “bếp”.', en: 'Listen again: “bếp” (stove).' } }
        ] },
        { chu: 'trộn bột', tu: 'trộn bột', dung: 1, en: 'trộn bột = to mix the batter', tranh: [
          { bieu: '🔪', ten: 'cắt chuối', loi: 'nghia', goiY: { vi: 'Nghe lại: “trộn”.', en: 'Listen again: “trộn” (to mix).' } },
          { bieu: '🥣', ten: 'trộn bột' },
          { bieu: '🧽', ten: 'rửa bát', loi: 'nghia', goiY: { vi: 'Nghe lại: từ có “bột”.', en: 'Listen again: the word has “bột” (flour, batter).' } }
        ] },
        { chu: 'một tiếng sau', tu: 'một tiếng sau', dung: 2, en: 'một tiếng sau = an hour later', tranh: [
          { bieu: '⏱️', ten: 'một phút sau', loi: 'nghia', goiY: { vi: 'Nghe lại: “tiếng” (giờ), không phải “phút”.', en: 'Listen again: “tiếng” (hour), not “phút” (minute).' } },
          { bieu: '📅', ten: 'một tuần sau', loi: 'nghia', goiY: { vi: 'Nghe lại: “tiếng”, không phải “tuần”.', en: 'Listen again: “tiếng” (hour), not “tuần” (week).' } },
          { bieu: '⏰', ten: 'một tiếng sau' }
        ] },
        { chu: 'miếng đầu tiên', tu: 'miếng đầu tiên', dung: 0, en: 'miếng đầu tiên = the first piece', tranh: [
          { bieu: '🍰', ten: 'miếng đầu tiên' },
          { bieu: '🍽️', ten: 'miếng cuối cùng', loi: 'nghia', goiY: { vi: 'Nghe lại: “đầu tiên”, không phải “cuối cùng”.', en: 'Listen again: “đầu tiên” (first), not “cuối cùng” (last).' } },
          { bieu: '🎂', ten: 'cả cái bánh', loi: 'nghia', goiY: { vi: 'Nghe lại: “miếng”.', en: 'Listen again: “miếng” (a piece).' } }
        ] }
      ] },
    // Trò 2: đọc câu trong truyện, chọn từ đúng theo truyện
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'doc-hieu',
      lenh: { vi: 'Đọc, chọn từ đúng theo truyện.', en: 'Read, choose the word from the story.' },
      luot: [
        { truoc: 'Mỗi lần về nhà bà, Mai đều được ăn bánh chuối', sau: '.', chon: ['nướng', 'luộc', 'hấp'], dung: 0, en: 'Every time Mai visits her grandma, she gets to eat baked banana cake.',
          goiY: [ null,
            { vi: 'Đọc lại truyện: bánh cho vào lò.', en: 'Reread the story: the cake goes in the oven.' },
            { vi: 'Đọc lại truyện: bánh nướng trong lò.', en: 'Reread the story: the cake is baked in the oven.' }
          ] },
        { truoc: 'Bà bảo bóc vỏ rồi cắt lát', sau: '.', chon: ['dày', 'mỏng', 'to'], dung: 1, en: 'Grandma says to peel them, then cut them into thin slices.',
          goiY: [
            { vi: 'Đọc lại câu thứ ba: “cắt lát mỏng”.', en: 'Reread the third sentence: “cắt lát mỏng”.' }, null,
            { vi: 'Đọc lại câu thứ ba: lát chuối thế nào?', en: 'Reread the third sentence: what are the slices like?' }
          ] },
        { truoc: 'Mai trộn chuối với bột, đường và nước cốt', sau: '.', chon: ['chanh', 'cam', 'dừa'], dung: 2, en: 'Mai mixes the bananas with flour, sugar and coconut milk.',
          goiY: [
            { vi: 'Đọc lại: nước cốt gì?', en: 'Reread: what kind of milk?' },
            { vi: 'Đọc lại: “nước cốt dừa”.', en: 'Reread: “nước cốt dừa” (coconut milk).' }, null
          ] },
        { truoc: 'Bà dặn: “Đừng cho nhiều đường quá, chuối đã', sau: 'rồi.”', chon: ['ngọt', 'chua', 'đắng'], dung: 0, en: 'Grandma says: “Don’t put in too much sugar – the bananas are already sweet.”',
          goiY: [ null,
            { vi: 'Vì sao không cần nhiều đường? Chuối chín thì thế nào?', en: 'Why isn’t much sugar needed? What are ripe bananas like?' },
            { vi: 'Chuối chín không đắng. Đọc lại lời bà dặn.', en: 'Ripe bananas aren’t bitter. Reread what Grandma says.' }
          ] },
        { truoc: 'Ngày xưa ở quê, bà nướng bánh trên bếp', sau: '.', chon: ['điện', 'than', 'ga'], dung: 1, en: 'In the old days in the countryside, Grandma baked cakes on a charcoal stove.',
          goiY: [
            { vi: 'Đọc lại: ngày xưa ở quê không có lò. Bếp gì?', en: 'Reread: there was no oven back then. What kind of stove?' }, null,
            { vi: 'Đọc lại: “bếp than”.', en: 'Reread: “bếp than” (charcoal stove).' }
          ] },
        { truoc: 'Một tiếng sau, cả nhà thơm mùi', sau: '.', chon: ['hoa', 'cà phê', 'bánh'], dung: 2, en: 'An hour later, the whole house smells of cake.',
          goiY: [
            { vi: 'Đọc lại: mùi gì bay ra từ lò?', en: 'Reread: what smell comes from the oven?' },
            { vi: 'Truyện không có cà phê. Mùi gì?', en: 'There’s no coffee in the story. What smell?' }, null
          ] },
        { truoc: 'Bà cười: “Cháu làm ngon', sau: 'bà rồi đấy!”', chon: ['hơn', 'nhất', 'bằng'], dung: 0, en: 'Grandma laughs: “You make it better than I do now!”',
          goiY: [ null,
            { vi: '“nhất” dùng khi so với nhiều người. Ở đây so với bà: “hơn”.', en: '“nhất” compares with many people. Here it’s just with Grandma: “hơn”.' },
            { vi: 'Bà khen cháu giỏi hơn mình: “ngon hơn bà”.', en: 'Grandma says you’re better than her: “ngon hơn bà”.' }
          ] }
      ] },
    // Trò 3: xếp lại câu trong truyện
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'doc-viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: tg (thời gian), chu (người làm), dt (việc làm), bo (đồ vật), bo2 (phần thêm)
      luot: [
        { manh: [['Mai', 'chu'], ['xin bà', 'dt'], ['dạy', 'dt2'], ['cách làm.', 'bo']], tron: [2, 0, 3, 1], en: 'Mai asks Grandma to teach her how to make it.' },
        { manh: [['Bà', 'chu'], ['đưa cho Mai', 'dt'], ['một nải', 'bo'], ['chuối.', 'bo2']], tron: [3, 1, 0, 2], en: 'Grandma gives Mai a hand of bananas.' },
        { manh: [['Mai', 'chu'], ['trộn', 'dt'], ['chuối', 'bo'], ['với bột.', 'bo2']], tron: [2, 3, 1, 0], en: 'Mai mixes the bananas with flour.' },
        { manh: [['Hai bà cháu', 'chu'], ['đổ', 'dt'], ['bột', 'bo'], ['vào khuôn.', 'bo2']], tron: [1, 3, 0, 2], en: 'Grandma and Mai pour the batter into the tin.' },
        { manh: [['Trong lúc chờ,', 'tg'], ['bà', 'chu'], ['kể', 'dt'], ['chuyện ngày xưa.', 'bo']], tron: [3, 1, 2, 0], en: 'While they wait, Grandma tells stories about the old days.' },
        { manh: [['Cả nhà', 'chu'], ['thơm', 'dt'], ['mùi', 'bo'], ['bánh.', 'bo2']], tron: [3, 2, 0, 1], en: 'The whole house smells of cake.' },
        { manh: [['Mai', 'chu'], ['mời bà', 'dt'], ['miếng bánh', 'bo'], ['đầu tiên.', 'bo2']], tron: [2, 3, 0, 1], en: 'Mai offers Grandma the first piece of cake.' }
      ],
      goiY: {
        'chu': { vi: 'Câu bắt đầu bằng người làm: Mai, bà…', en: 'Start with the person doing it: Mai, Grandma…' },
        'dt>bo': { vi: 'Việc làm đứng trước đồ vật: trộn chuối, đổ bột.', en: 'The action comes before the thing: trộn chuối, đổ bột.' },
        'bo>bo2': { vi: 'Đồ vật trước, phần thêm sau: trộn chuối với bột.', en: 'The thing first, then the extra: trộn chuối với bột.' },
        'tg>chu': { vi: 'Thời gian có thể đứng đầu câu: Trong lúc chờ, …', en: 'Time can go first: Trong lúc chờ, … (while waiting…)' },
        'khac': { vi: 'Đọc lại câu trong truyện, rồi xếp.', en: 'Reread the sentence in the story, then put it in order.' }
      } }
  ],
  // Đoạn nghe / đọc: truyện "Bánh chuối của bà". Khoảng 110 tiếng.
  doanNghe: {
    bieu: '📖', kieu: { vi: 'Truyện ngắn: Bánh chuối của bà', en: 'Short story: Grandma’s banana cake' },
    tinhHuong: { vi: 'Bấm “Xem lời” để đọc truyện, hoặc nghe từng câu, rồi trả lời.', en: 'Tap “Show text” to read the story, or listen sentence by sentence, then answer.' },
    cau: [
      'Mỗi lần về nhà bà, Mai đều được ăn bánh chuối nướng.',
      'Năm nay, Mai xin bà dạy cách làm.',
      'Bà đưa cho Mai một nải chuối chín, bảo bóc vỏ rồi cắt lát mỏng.',
      'Mai trộn chuối với bột, đường và nước cốt dừa.',
      'Bà dặn: “Đừng cho nhiều đường quá, chuối đã ngọt rồi.”',
      'Hai bà cháu đổ bột vào khuôn, cho vào lò nướng.',
      'Trong lúc chờ, bà kể ngày xưa ở quê không có lò, bà nướng bánh trên bếp than.',
      'Một tiếng sau, cả nhà thơm mùi bánh.',
      'Mai cắt bánh mời bà miếng đầu tiên.',
      'Bà cười: “Cháu làm ngon hơn bà rồi đấy!”'
    ],
    dich: [
      'Every time Mai visits her grandma, she gets to eat baked banana cake.',
      'This year, Mai asks Grandma to teach her how to make it.',
      'Grandma gives Mai a hand of ripe bananas and tells her to peel them and cut them into thin slices.',
      'Mai mixes the bananas with flour, sugar and coconut milk.',
      'Grandma says: “Don’t put in too much sugar – the bananas are already sweet.”',
      'The two of them pour the batter into a tin and put it in the oven.',
      'While they wait, Grandma tells her that in the old days in the countryside there was no oven, so she baked cakes on a charcoal stove.',
      'An hour later, the whole house smells of cake.',
      'Mai cuts the cake and offers Grandma the first piece.',
      'Grandma laughs: “You make it better than I do now!”'
    ],
    hoi: [
      { hoi: 'Mai xin bà dạy làm gì?', en: 'What does Mai ask Grandma to teach her?', chon: ['Bánh chưng', 'Bánh chuối nướng', 'Chè chuối'], chonEn: ['Bánh chưng', 'Baked banana cake', 'Banana sweet soup'], dung: 1 },
      { hoi: 'Vì sao bà dặn đừng cho nhiều đường?', en: 'Why does Grandma say not to add much sugar?', chon: ['Vì chuối đã ngọt', 'Vì hết đường', 'Vì Mai không thích ngọt'], chonEn: ['Because the bananas are already sweet', 'Because they’ve run out of sugar', 'Because Mai doesn’t like sweet things'], dung: 0 },
      { hoi: 'Ngày xưa ở quê, bà nướng bánh ở đâu?', en: 'In the old days, where did Grandma bake cakes?', chon: ['Trong lò nướng', 'Trên bếp than', 'Ở nhà hàng xóm'], chonEn: ['In an oven', 'On a charcoal stove', 'At the neighbours’'], dung: 1 },
      { hoi: 'Ai được ăn miếng bánh đầu tiên?', en: 'Who gets the first piece of cake?', chon: ['Mai', 'Mẹ', 'Bà'], chonEn: ['Mai', 'Mum', 'Grandma'], dung: 2 }
    ]
  },
  // Nhiệm vụ viết: kể lại truyện (máy chấm hình thức trên máy; bài viết không lưu, không gửi)
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [3, 5],
    tinhHuong: { vi: 'Viết 3–5 câu kể lại truyện “Bánh chuối của bà” bằng lời của bạn.', en: 'Write 3–5 sentences retelling “Grandma’s banana cake” in your own words.' },
    y: [
      { vi: 'Viết truyện nói về ai.', en: 'Say who the story is about.' },
      { vi: 'Kể hai việc chính theo thứ tự (đầu tiên, sau đó…).', en: 'Tell two main events in order (đầu tiên = first, sau đó = then…).' },
      { vi: 'Viết câu cuối: bà nói gì, hoặc bạn thích chi tiết nào.', en: 'End with what Grandma says, or which detail you liked.' }
    ],
    canDung: [
      { ten: { vi: 'bánh chuối', en: 'bánh chuối (banana cake)' }, tu: ['bánh chuối'] },
      { ten: { vi: 'từ nối: đầu tiên, rồi, sau đó, cuối cùng', en: 'a linking word: đầu tiên, rồi, sau đó, cuối cùng' }, tu: ['đầu tiên', 'trước tiên', 'rồi', 'sau đó', 'cuối cùng'] },
      { ten: { vi: 'bà', en: 'bà (grandma)' }, tu: ['bà'] }
    ],
    goiYO: 'Mai xin bà dạy làm bánh chuối nướng.',
    mau: 'Mai xin bà dạy làm bánh chuối nướng.\nĐầu tiên, Mai cắt chuối rồi trộn với bột.\nSau đó, hai bà cháu nướng bánh trong lò.\nCuối cùng, bà khen Mai làm bánh ngon.'
  },
  qua: {
    bieu: '🍌', ten: 'Bánh chuối nướng',
    dong: [
      { chu: 'Bánh chuối nướng là món quà quê quen thuộc, nhất là ở miền Nam.', en: 'Baked banana cake is a familiar country treat, especially in the South.' },
      { chu: 'Nhiều món ăn gia đình được truyền từ bà, mẹ sang con cháu qua những lần nấu cùng nhau.', en: 'Many family recipes are passed down from grandmothers and mothers to children by cooking together.' },
      { chu: 'Bà dạy cháu làm bánh nhé.', en: 'Grandma, teach me to make the cake, please.', noi: true }
    ]
  },
  tiep: { href: '../dv-09/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
