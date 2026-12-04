/* Tuyến "Đọc – viết cho người đã nói được" · Bài 4 (dv-04) – Đợt E, theo khuôn bài mẫu dv-01 (CVCEC duyệt 03-12-2026).
   Trọng tâm: ch / tr, s / x (tuỳ giọng miền). Ở nhiều giọng (nhất là miền Bắc) ch và tr, s và x đọc giống nhau;
   ở nhiều giọng miền Trung và miền Nam thì khác. Giọng nào cũng đúng: bài không chê giọng miền nào, chỉ dạy nhớ chính tả
   theo nghĩa và từ quen (trứng, trà, tráng miệng – chả, cháo, chè; sữa, sườn – xôi, xoài, xào).
   Vì giọng đọc có thể không phân biệt, trò 1 có tranh (biểu tượng) để chọn theo nghĩa. Từ hai miền: rán / chiên, quả / trái, ly / cốc.
   Chủ điểm: món ăn ở nhà. Tranh có doc: false là chữ viết sai cố ý: không đọc thành tiếng.
   Mọi câu do CVCEC tự soạn. Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'dv-04', bac: 'dv', so: 4, chuDiem: 'mon-an', tuyen: 'doc-viet', nutEn: true,
  nhan: { vi: 'Đọc – viết cho người đã nói được · Bài 4', en: 'Reading & writing for speakers · Lesson 4' },
  ten: 'Món ăn ở nhà', tenEn: 'Food at home',
  mucTieu: { chu: 'Hôm nay tôi học: viết tên món ăn ở nhà, đúng ch, tr, s, x.', en: 'Today’s lesson: writing the names of home dishes, spelling ch, tr, s and x correctly.' },
  kyNang: ['nghe', 'doc', 'viet'],
  mau: {
    hinhDong: ['trứng', 'chả', 'xôi'],
    noi: '·',
    congThuc: [
      { chu: { vi: 'ch: chả, cháo · tr: trứng, trà', en: 'ch: chả, cháo · tr: trứng, trà' } },
      { chu: { vi: 's: sữa, sườn · x: xôi, xoài', en: 's: sữa, sườn · x: xôi, xoài' }, nhan: true },
      { chu: { vi: 'Giọng nào cũng đúng – nhớ theo nghĩa', en: 'Every accent is right – remember by meaning' } }
    ],
    cau: [
      { chu: 'Sáng nay mẹ nấu xôi.', en: 'This morning Mum made sticky rice.' },
      { chu: 'Bà rán (chiên) trứng cho con.', en: 'Grandma fries eggs for me.' },
      { chu: 'Cả nhà uống trà sau bữa cơm.', en: 'The whole family drinks tea after the meal.' }
    ],
    tuMoi: [
      { chu: 'tr · ch', nhan: { vi: 'trứng, trà, tráng miệng · chả, cháo, chè, chuối', en: 'trứng (egg), trà (tea), tráng miệng (dessert) · chả, cháo (porridge), chè (sweet soup), chuối (banana)' } },
      { chu: 's · x', nhan: { vi: 'sữa, sườn · xôi, xoài, xào', en: 'sữa (milk), sườn (ribs) · xôi (sticky rice), xoài (mango), xào (stir-fry)' } },
      { chu: 'rán = chiên', nhan: { vi: 'miền Bắc nói “rán”, miền Nam nói “chiên”', en: 'North says “rán”, South says “chiên” (to fry)' } }
    ]
  },
  troChoi: [
    // Trò 1: nghe tên món, nhìn tranh, chọn cách viết đúng (nhớ theo nghĩa)
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'chinh-ta',
      lenh: { vi: 'Nghe, nhìn tranh, chọn chữ đúng.', en: 'Listen, look, pick the spelling.' },
      luot: [
        { chu: 'trứng', tu: 'trứng', dung: 1, en: 'trứng = egg', tranh: [
          { bieu: '🥚', ten: 'chứng', doc: false, loi: 'ch-tr', goiY: { vi: '“chứng” là chữ khác. Quả (trái) trứng viết “tr”.', en: '“chứng” is a different word. Egg is spelled with “tr”: trứng.' } },
          { bieu: '🥚', ten: 'trứng' },
          { bieu: '🥚', ten: 'trừng', doc: false, loi: 'thanh', goiY: { vi: 'Nghe lại thanh: giọng đi lên (dấu sắc).', en: 'Listen to the tone again: rising (acute accent).' } }
        ] },
        { chu: 'xôi', tu: 'xôi', dung: 0, en: 'xôi = sticky rice', tranh: [
          { bieu: '🍙', ten: 'xôi' },
          { bieu: '🍙', ten: 'sôi', doc: false, loi: 's-x', goiY: { vi: '“sôi” là nước sôi. Món nếp viết “x”: xôi.', en: '“sôi” means boiling. The sticky-rice dish is “xôi”.' } },
          { bieu: '🍙', ten: 'xồi', doc: false, loi: 'thanh', goiY: { vi: 'Nghe lại thanh: giọng đều, không dấu.', en: 'Listen to the tone again: level, no mark.' } }
        ] },
        { chu: 'chuối', tu: 'chuối', dung: 2, en: 'chuối = banana', tranh: [
          { bieu: '🍌', ten: 'truối', doc: false, loi: 'ch-tr', goiY: { vi: '“chuối” viết “ch”. Nhớ: chuối, cháo, chè.', en: '“chuối” is spelled with “ch”. Remember: chuối, cháo, chè.' } },
          { bieu: '🍌', ten: 'chuội', doc: false, loi: 'thanh', goiY: { vi: 'Nghe lại thanh: giọng đi lên (dấu sắc).', en: 'Listen to the tone again: rising (acute accent).' } },
          { bieu: '🍌', ten: 'chuối' }
        ] },
        { chu: 'sữa', tu: 'sữa', dung: 1, en: 'sữa = milk', tranh: [
          { bieu: '🥛', ten: 'xữa', doc: false, loi: 's-x', goiY: { vi: 'Đồ uống này viết “s”: sữa.', en: 'This drink is spelled with “s”: sữa.' } },
          { bieu: '🥛', ten: 'sữa' },
          { bieu: '🥛', ten: 'sửa', loi: 'thanh', goiY: { vi: '“sửa” là sửa chữa. Đồ uống viết dấu ngã: sữa.', en: '“sửa” means to fix. The drink has a tilde: sữa.' } }
        ] },
        { chu: 'trà', tu: 'trà', dung: 0, en: 'trà = tea', tranh: [
          { bieu: '🍵', ten: 'trà' },
          { bieu: '🍵', ten: 'chà', doc: false, loi: 'ch-tr', goiY: { vi: '“chà” là chà, cọ. Đồ uống viết “tr”: trà.', en: '“chà” means to scrub. The drink is spelled with “tr”: trà.' } },
          { bieu: '🍵', ten: 'trá', doc: false, loi: 'thanh', goiY: { vi: 'Nghe lại thanh: giọng đi xuống (dấu huyền).', en: 'Listen to the tone again: falling (grave accent).' } }
        ] },
        { chu: 'rau xào', tu: 'rau xào', dung: 2, en: 'rau xào = stir-fried vegetables', tranh: [
          { bieu: '🥬', ten: 'rau sào', doc: false, loi: 's-x', goiY: { vi: '“xào” (nấu nhanh trong chảo) viết “x”.', en: '“xào” (to stir-fry) is spelled with “x”.' } },
          { bieu: '🥬', ten: 'rau xáo', doc: false, loi: 'thanh', goiY: { vi: 'Nghe lại thanh: giọng đi xuống (dấu huyền).', en: 'Listen to the tone again: falling (grave accent).' } },
          { bieu: '🥬', ten: 'rau xào' }
        ] },
        { chu: 'sườn', tu: 'sườn', dung: 1, en: 'sườn = (pork) ribs', tranh: [
          { bieu: '🍖', ten: 'xườn', doc: false, loi: 's-x', goiY: { vi: 'Món này viết “s”: sườn.', en: 'This one is spelled with “s”: sườn.' } },
          { bieu: '🍖', ten: 'sườn' },
          { bieu: '🍖', ten: 'sương', doc: false, loi: 'van', goiY: { vi: '“sương” là sương mù. Món ăn là “sườn”.', en: '“sương” means mist. The food is “sườn”.' } }
        ] }
      ] },
    // Trò 2: điền tên món đúng ch / tr, s / x
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'chinh-ta',
      lenh: { vi: 'Chọn từ viết đúng.', en: 'Choose the correct spelling.' },
      luot: [
        { truoc: 'Sáng nay mẹ nấu', sau: 'gà cho cả nhà.', chon: ['cháo', 'tráo', 'sáo'], dung: 0, en: 'This morning Mum cooks chicken porridge for the family.',
          goiY: [ null,
            { vi: '“tráo” là tráo đổi. Món ăn viết “ch”: cháo.', en: '“tráo” means to swap. The dish is spelled with “ch”: cháo.' },
            { vi: '“sáo” là cái sáo (thổi). Món ăn là “cháo”.', en: '“sáo” is a flute. The dish is “cháo”.' }
          ] },
        { truoc: 'Bà rán (chiên)', sau: 'cho con ăn sáng.', chon: ['chứng', 'trứng', 'trừng'], dung: 1, en: 'Grandma fries eggs for my breakfast.',
          goiY: [
            { vi: '“chứng” là chữ khác. Quả (trái) trứng viết “tr”.', en: '“chứng” is a different word. Egg is spelled “trứng”.' }, null,
            { vi: 'Nghe lại thanh: dấu sắc.', en: 'Listen to the tone again: acute accent.' }
          ] },
        { truoc: 'Bố thích ăn', sau: 'nướng.', chon: ['xườn', 'sương', 'sườn'], dung: 2, en: 'Dad likes grilled ribs.',
          goiY: [
            { vi: 'Món này viết “s”: sườn.', en: 'This one is spelled with “s”: sườn.' },
            { vi: '“sương” là sương mù. Món ăn là “sườn”.', en: '“sương” means mist. The food is “sườn”.' }, null
          ] },
        { truoc: 'Ăn cơm xong, cả nhà ăn', sau: 'miệng.', chon: ['tráng', 'cháng', 'trán'], dung: 0, en: 'After the meal the family has dessert.',
          goiY: [ null,
            { vi: '“tráng miệng” viết “tr”.', en: '“tráng miệng” (dessert) is spelled with “tr”.' },
            { vi: '“trán” là cái trán. Viết “tráng”, có “ng” cuối.', en: '“trán” is the forehead. Write “tráng”, ending in “ng”.' }
          ] },
        { truoc: 'Mẹ', sau: 'rau muống với tỏi.', chon: ['sào', 'xào', 'xáo'], dung: 1, en: 'Mum stir-fries water spinach with garlic.',
          goiY: [
            { vi: '“xào” (nấu nhanh trong chảo) viết “x”.', en: '“xào” (to stir-fry) is spelled with “x”.' }, null,
            { vi: 'Nghe lại thanh: dấu huyền.', en: 'Listen to the tone again: grave accent.' }
          ] },
        { truoc: 'Em tôi thích ăn', sau: 'chín.', chon: ['soài', 'xoái', 'xoài'], dung: 2, en: 'My younger sibling likes ripe mango.',
          goiY: [
            { vi: 'Quả (trái) xoài viết “x”.', en: 'Mango is spelled with “x”: xoài.' },
            { vi: 'Nghe lại thanh: dấu huyền.', en: 'Listen to the tone again: grave accent.' }, null
          ] },
        { truoc: 'Ông pha một ấm', sau: 'nóng.', chon: ['trà', 'chà', 'tra'], dung: 0, en: 'Grandpa makes a pot of hot tea.',
          goiY: [ null,
            { vi: '“chà” là chà, cọ. Đồ uống viết “tr”: trà.', en: '“chà” means to scrub. The drink is spelled “trà”.' },
            { vi: 'Nghe lại thanh: dấu huyền.', en: 'Listen to the tone again: grave accent.' }
          ] }
      ] },
    // Trò 3: xếp lại câu nói về bữa ăn
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'doc-viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: tg (thời gian), chu (người làm), phu (cũng), dt (việc làm), bo (món chính), bo2 (phần thêm)
      luot: [
        { manh: [['Mẹ', 'chu'], ['nấu', 'dt'], ['cháo', 'bo'], ['gà.', 'bo2']], tron: [2, 0, 3, 1], en: 'Mum cooks chicken porridge.' },
        { manh: [['Tết nào', 'tg'], ['bà', 'chu'], ['cũng', 'phu'], ['gói', 'dt'], ['bánh chưng.', 'bo']], tron: [3, 4, 1, 0, 2], en: 'Every Tết, Grandma wraps bánh chưng.' },
        { manh: [['Bố', 'chu'], ['làm', 'dt'], ['trứng ốp la', 'bo'], ['cho con.', 'bo2']], tron: [2, 3, 0, 1], en: 'Dad makes me fried eggs.' },
        { manh: [['Sáng nay', 'tg'], ['cả nhà', 'chu'], ['ăn', 'dt'], ['xôi.', 'bo']], tron: [3, 1, 0, 2], en: 'This morning the whole family had sticky rice.' },
        { manh: [['Ông', 'chu'], ['thích', 'dt'], ['uống', 'dt2'], ['trà nóng.', 'bo']], tron: [2, 3, 0, 1], en: 'Grandpa likes drinking hot tea.' },
        { manh: [['Mẹ', 'chu'], ['xào', 'dt'], ['rau', 'bo'], ['với tỏi.', 'bo2']], tron: [3, 0, 2, 1], en: 'Mum stir-fries vegetables with garlic.' },
        { manh: [['Em', 'chu'], ['uống', 'dt'], ['sữa', 'bo'], ['trước khi ngủ.', 'tg2']], tron: [2, 3, 1, 0], en: 'My little sibling drinks milk before bed.' }
      ],
      goiY: {
        'bo>bo2': { vi: 'Món chính đứng trước, phần thêm đứng sau: cháo gà, rau với tỏi.', en: 'The main food comes first, the extra after: cháo gà, rau với tỏi.' },
        'dt>bo': { vi: 'Việc làm đứng trước món ăn: nấu cháo, uống trà.', en: 'The action comes before the food: nấu cháo, uống trà.' },
        'tg>chu': { vi: 'Thời gian có thể đứng đầu câu: Sáng nay…', en: 'Time can go first: Sáng nay… (this morning…)' },
        'phu': { vi: '“cũng” đứng trước việc làm: cũng gói.', en: '“cũng” goes before the action: cũng gói.' },
        'chu': { vi: 'Câu bắt đầu bằng người làm.', en: 'Start with the person doing it.' },
        'khac': { vi: 'Nói câu này thành tiếng, rồi xếp theo lời nói.', en: 'Say the sentence aloud, then follow what you say.' }
      } }
  ],
  // Đoạn nghe: tin nhắn thoại của mẹ về bữa tối. Khoảng 104 tiếng.
  doanNghe: {
    bieu: '📱', kieu: { vi: 'Tin nhắn thoại', en: 'Voice message' },
    tinhHuong: { vi: 'Mẹ nhắn tin thoại về bữa tối.', en: 'Mum sends a voice message about dinner.' },
    cau: [
      'Con ơi, mẹ đây.',
      'Chiều nay mẹ về muộn, khoảng bảy giờ.',
      'Trong tủ lạnh có trứng, sườn và rau muống.',
      'Con lấy sườn ra ngoài cho mềm nhé.',
      'Tối nay mẹ nấu canh chua và sườn xào chua ngọt, món bố thích.',
      'Con vo gạo, nấu cơm giúp mẹ.',
      'Nhớ đừng cho nhiều nước quá, lần trước cơm hơi nhão.',
      'Trên bàn có đĩa xoài bà gửi, con ăn trước cũng được.',
      'Còn chè đậu xanh thì để dành tráng miệng.',
      'Em đi học về thì cho em uống sữa.',
      'Nếu cần gì thì gọi cho mẹ nhé.',
      'Mẹ cảm ơn con nhiều!'
    ],
    dich: [
      'Hi love, it’s Mum.',
      'I’ll be home late this afternoon, around seven.',
      'There are eggs, ribs and water spinach in the fridge.',
      'Take the ribs out so they thaw.',
      'Tonight I’m making sour soup and sweet-and-sour ribs – Dad’s favourite.',
      'Please rinse the rice and cook it for me.',
      'Remember not to add too much water – last time the rice was a bit mushy.',
      'There’s a plate of mango from Grandma on the table – you can have some first.',
      'The mung bean sweet soup is for dessert.',
      'When your little sibling gets home from school, give them some milk.',
      'If you need anything, call me.',
      'Thank you so much!'
    ],
    hoi: [
      { hoi: 'Mẹ về lúc mấy giờ?', en: 'What time will Mum get home?', chon: ['Năm giờ', 'Sáu giờ', 'Khoảng bảy giờ'], chonEn: ['Five o’clock', 'Six o’clock', 'Around seven'], dung: 2 },
      { hoi: 'Tối nay mẹ nấu món gì?', en: 'What is Mum cooking tonight?', chon: ['Cháo gà', 'Canh chua và sườn xào chua ngọt', 'Trứng rán'], chonEn: ['Chicken porridge', 'Sour soup and sweet-and-sour ribs', 'Fried eggs'], dung: 1 },
      { hoi: 'Mẹ nhờ con làm gì?', en: 'What does Mum ask you to do?', chon: ['Nấu cơm', 'Đi chợ', 'Rửa xe'], chonEn: ['Cook the rice', 'Go to the market', 'Wash the car'], dung: 0 },
      { hoi: 'Món gì để tráng miệng?', en: 'What is for dessert?', chon: ['Xoài', 'Chè đậu xanh', 'Sữa chua'], chonEn: ['Mango', 'Mung bean sweet soup', 'Yoghurt'], dung: 1 }
    ]
  },
  // Nhiệm vụ viết: kể một bữa ăn (máy chấm hình thức trên máy; bài viết không lưu, không gửi)
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [3, 5],
    tinhHuong: { vi: 'Viết 3–5 câu về một bữa ăn bạn nhớ: món gì, ăn với ai, ngon thế nào.', en: 'Write 3–5 sentences about a meal you remember: what you ate, who with, and how it tasted.' },
    y: [
      { vi: 'Kể tên món ăn (món Việt hay món khác đều được).', en: 'Name the dishes (Vietnamese or any other kind).' },
      { vi: 'Viết ai nấu hoặc bạn ăn ở đâu, với ai.', en: 'Say who cooked, or where and who you ate with.' },
      { vi: 'Nói bạn thấy món đó thế nào.', en: 'Say what you thought of it.' }
    ],
    canDung: [
      { ten: { vi: 'một từ có ch / tr (chua, cháo, trứng, trà…)', en: 'a word with ch / tr (chua, cháo, trứng, trà…)' }, tu: ['cháo', 'chả', 'chè', 'chuối', 'chua', 'chiên', 'chín', 'chưng', 'trứng', 'trà', 'tráng', 'trái', 'trưa', 'trong'] },
      { ten: { vi: 'một từ có s / x (sữa, sườn, xôi, xào…)', en: 'a word with s / x (sữa, sườn, xôi, xào…)' }, tu: ['sữa', 'sườn', 'súp', 'sáng', 'sau', 'xôi', 'xào', 'xoài', 'xong'] },
      { ten: { vi: 'ngon', en: 'ngon (tasty)' }, tu: ['ngon'] }
    ],
    goiYO: 'Hôm qua cả nhà ăn canh chua cá.',
    mau: 'Hôm qua cả nhà ăn canh chua cá.\nBố làm thêm đĩa rau muống xào tỏi.\nCả nhà ăn cơm lúc bảy giờ tối.\nMón canh chua rất ngon.'
  },
  qua: {
    bieu: '🍲', ten: 'Mâm cơm gia đình',
    dong: [
      { chu: 'Bữa cơm Việt thường có cơm, một món mặn, một món rau và một bát (tô) canh.', en: 'A Vietnamese family meal usually has rice, a savoury dish, a vegetable dish and a bowl of soup.' },
      { chu: 'Nhiều giọng đọc ch và tr, s và x giống nhau. Viết đúng là nhờ nhớ từ, không phải nhờ giọng.', en: 'Many accents say ch and tr, s and x the same way. Spelling them right comes from remembering the word, not from the accent.' },
      { chu: 'Mời cả nhà ăn cơm ạ.', en: 'Please, everyone, let’s eat. (said before a family meal)', noi: true }
    ]
  },
  tiep: { href: '../dv-05/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
