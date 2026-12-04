/* Chương trình CVCEC · Bậc 1 cho người lớn · Bài 5 (cv-b1-05) – Đợt E, theo khuôn bài mẫu cv-b1-01 (CVCEC duyệt 03-12-2026).
   Chủ điểm: an-uong (gọi đồ uống ở quán cà phê). Ngữ pháp vui Bậc 1: ôn muốn / thích / cần + loại từ (ly, cốc, cái, đĩa).
   Nhiệm vụ: Viết (danh sách gọi đồ cho nhóm). Song ngữ đầy đủ (nutEn). Mọi câu do CVCEC tự soạn. Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'cv-b1-05', bac: 1, so: 5, chuDiem: 'an-uong', tuyen: 'nguoi-lon', nutEn: true,
  nhan: { vi: 'Bậc 1 cho người lớn · Bài 5', en: 'Level 1 for adults · Lesson 5' },
  ten: 'Ở quán cà phê', tenEn: 'At the café',
  // 1. Câu mục tiêu (đối chiếu B1 · Nói 2, B1 · Viết 1)
  mucTieu: { chu: 'Hôm nay tôi học: gọi đồ uống ở quán cà phê và nói số lượng: một ly, hai cốc.', en: 'Today’s lesson: ordering drinks at a café and saying how many: một ly, hai cốc.' },
  kyNang: ['nghe', 'doc', 'viet'],
  mau: {
    hinhDong: ['Tôi', 'muốn', 'hai', 'ly', 'cà phê sữa.'],
    congThuc: [
      { chu: { vi: 'người', en: 'person' } },
      { chu: 'muốn · cần', nhan: true },
      { chu: { vi: 'số', en: 'number' } },
      { chu: 'ly · cốc · cái · đĩa', nhan: true },
      { chu: { vi: 'đồ uống, món', en: 'drink, food' } }
    ],
    cau: [
      { chu: 'Cho tôi một ly cà phê đen.', en: 'A black coffee, please. (ly – South; cốc – North)' },
      { chu: 'Chị muốn uống gì ạ? – Tôi muốn một cốc trà nóng.', en: 'What would you like to drink? – I’d like a cup of hot tea.' },
      { chu: 'Anh ấy thích nước cam, không thích nước ngọt.', en: 'He likes orange juice, not soft drinks.' }
    ],
    tuMoi: [
      { chu: 'ly · cốc', nhan: { vi: 'miền Nam: ly; miền Bắc: cốc', en: 'glass / cup (South: ly; North: cốc)' } },
      { chu: 'đĩa', nhan: { vi: 'miền Nam: dĩa', en: 'plate (South: dĩa)' } },
      { chu: 'cà phê sữa đá', nhan: { vi: 'cà phê có sữa và đá', en: 'iced milk coffee' } },
      { chu: 'sinh tố', nhan: { vi: 'hoa quả xay', en: 'smoothie' } },
      { chu: 'mang về', nhan: { vi: 'không uống ở quán', en: 'takeaway' } }
    ]
  },
  troChoi: [
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn tranh đúng.', en: 'Listen, pick the picture.' },
      luot: [
        { chu: 'Cho tôi một ly cà phê đen.', tu: 'cà phê đen', dung: 0, en: 'A black coffee, please.', tranh: [
          { bieu: '☕', ten: 'cà phê đen' },
          { bieu: '🥛☕', ten: 'cà phê sữa', loi: 'nghia', goiY: { vi: 'Nghe lại: cà phê đen hay cà phê sữa?', en: 'Listen again: black coffee or milk coffee?' } },
          { bieu: '🍵', ten: 'trà nóng', loi: 'nghia', goiY: { vi: 'Nghe lại: uống gì?', en: 'Listen again: what drink?' } }
        ] },
        { chu: 'Tôi muốn hai cốc trà đá.', tu: 'hai cốc trà đá', dung: 1, en: 'I’d like two glasses of iced tea.', tranh: [
          { bieu: '🥤', ten: 'một cốc trà đá', loi: 'so', goiY: { vi: 'Nghe lại số: “hai”.', en: 'Listen again for the number: “hai” (2).' } },
          { bieu: '🥤🥤', ten: 'hai cốc trà đá' },
          { bieu: '🍵🍵', ten: 'hai cốc trà nóng', loi: 'nghia', goiY: { vi: 'Nghe lại: trà đá hay trà nóng?', en: 'Listen again: iced tea or hot tea?' } }
        ] },
        { chu: 'Anh ấy muốn một ly nước cam.', tu: 'nước cam', dung: 2, en: 'He wants a glass of orange juice.', tranh: [
          { bieu: '🍋', ten: 'một ly nước chanh', loi: 'nghia', goiY: { vi: 'Nghe lại: nước gì?', en: 'Listen again: what juice?' } },
          { bieu: '🥥', ten: 'một quả dừa', loi: 'nghia', goiY: { vi: 'Nghe lại: nước gì?', en: 'Listen again: what drink?' } },
          { bieu: '🍊', ten: 'một ly nước cam' }
        ] },
        { chu: 'Cho tôi ba cái bánh mì.', tu: 'ba cái bánh mì', dung: 1, en: 'Three bánh mì, please.', tranh: [
          { bieu: '🥖', ten: 'một cái bánh mì', loi: 'so', goiY: { vi: 'Nghe lại số: “ba”.', en: 'Listen again for the number: “ba” (3).' } },
          { bieu: '🥖🥖🥖', ten: 'ba cái bánh mì' },
          { bieu: '🥐🥐🥐', ten: 'ba cái bánh sừng bò', loi: 'nghia', goiY: { vi: 'Nghe lại: bánh gì?', en: 'Listen again: what kind of bread?' } }
        ] },
        { chu: 'Chị ấy thích sinh tố bơ.', tu: 'sinh tố bơ', dung: 0, en: 'She likes avocado smoothies.', tranh: [
          { bieu: '🥑', ten: 'sinh tố bơ' },
          { bieu: '🥭', ten: 'sinh tố xoài', loi: 'nghia', goiY: { vi: 'Nghe lại: sinh tố gì?', en: 'Listen again: which smoothie?' } },
          { bieu: '🍓', ten: 'sinh tố dâu', loi: 'nghia', goiY: { vi: 'Nghe lại: sinh tố gì?', en: 'Listen again: which smoothie?' } }
        ] },
        { chu: 'Cho tôi một đĩa bánh ngọt nhé.', tu: 'một đĩa bánh ngọt', dung: 2, en: 'A plate of cake, please.', tranh: [
          { bieu: '🍰🍰', ten: 'hai đĩa bánh ngọt', loi: 'so', goiY: { vi: 'Nghe lại số: “một”.', en: 'Listen again for the number: “một” (1).' } },
          { bieu: '🍪', ten: 'một đĩa bánh quy', loi: 'nghia', goiY: { vi: 'Nghe lại: bánh gì?', en: 'Listen again: what kind of cake?' } },
          { bieu: '🍰', ten: 'một đĩa bánh ngọt' }
        ] },
        { chu: 'Mang về hai ly cà phê sữa đá nhé.', tu: 'hai ly mang về', dung: 0, en: 'Two iced milk coffees to take away, please.', tranh: [
          { bieu: '🛍️☕☕', ten: 'hai ly mang về' },
          { bieu: '🪑☕☕', ten: 'hai ly uống ở quán', loi: 'nghia', goiY: { vi: 'Nghe lại: “mang về”.', en: 'Listen again: “mang về” (takeaway).' } },
          { bieu: '🛍️☕', ten: 'một ly mang về', loi: 'so', goiY: { vi: 'Nghe lại số: “hai”.', en: 'Listen again for the number: “hai” (2).' } }
        ] }
      ] },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Cho tôi hai', sau: 'cà phê sữa.', chon: ['ly', 'con', 'quyển'], dung: 0, en: 'Two milk coffees, please. (ly = cốc in the North)',
          goiY: [ null,
            { vi: '“con” dùng cho con vật.', en: '“con” is for animals.' },
            { vi: '“quyển” dùng cho sách, vở.', en: '“quyển” is for books.' }
          ] },
        { truoc: 'Anh', sau: 'uống gì? – Tôi muốn một cốc trà.', chon: ['muốn', 'cái', 'nhé'], dung: 0, en: 'What would you like to drink? – I’d like a cup of tea.',
          goiY: [ null,
            { vi: '“cái” là loại từ, đứng trước đồ vật.', en: '“cái” is a classifier; it goes before a thing.' },
            { vi: '“nhé” đứng cuối câu.', en: '“nhé” goes at the end of a sentence.' }
          ] },
        { truoc: 'Tôi rất', sau: 'cà phê Việt Nam. Ngày nào tôi cũng uống.', chon: ['thích', 'cần', 'ly'], dung: 0, en: 'I really like Vietnamese coffee. I drink it every day.',
          goiY: [ null,
            { vi: '“Ngày nào cũng uống”: đó là sở thích, dùng “thích”.', en: '“Every day”: it’s something you enjoy – use “thích”.' },
            { vi: '“ly” là loại từ, đứng trước đồ uống.', en: '“ly” is a classifier; it goes before a drink.' }
          ] },
        { truoc: 'Cho tôi thêm một', sau: 'bánh mì.', chon: ['cái', 'ly', 'con'], dung: 0, en: 'One more bánh mì, please.',
          goiY: [ null,
            { vi: '“ly” dùng cho đồ uống. Bánh: “cái”.', en: '“ly” is for drinks. For bread: “cái”.' },
            { vi: '“con” dùng cho con vật.', en: '“con” is for animals.' }
          ] },
        { bieu: '🧑‍🤝‍🧑', boiCanh: { vi: 'Bạn mời một đồng nghiệp đi uống cà phê.', en: 'You invite a colleague for coffee.' },
          truoc: 'Chiều nay mình đi uống cà phê', sau: '!', chon: ['nhé', 'ạ', 'không'], dung: 0, en: 'Let’s go for coffee this afternoon!',
          goiY: [ null,
            { vi: '“ạ” dùng với người lớn tuổi hơn. Lời rủ: “nhé”.', en: '“ạ” is for older people. To invite: “nhé”.' },
            { vi: '“không” cuối câu là câu hỏi. Lời rủ có “!”: dùng “nhé”.', en: '“không” at the end makes a question. An invitation with “!”: use “nhé”.' }
          ] },
        { truoc: 'Chị ấy không', sau: 'đường, cảm ơn em.', chon: ['cần', 'ly', 'của'], dung: 0, en: 'She doesn’t need sugar, thank you.',
          goiY: [ null,
            { vi: '“ly” là loại từ. Ở đây cần động từ: “cần”.', en: '“ly” is a classifier. You need a verb: “cần”.' },
            { vi: '“của” nói ai sở hữu. Ở đây: “không cần”.', en: '“của” shows the owner. Here: “không cần” (don’t need).' }
          ] },
        { truoc: 'Hai', sau: 'sinh tố xoài bao nhiêu tiền?', chon: ['cốc', 'cái', 'con'], dung: 0, en: 'How much are two mango smoothies? (cốc = ly in the South)',
          goiY: [ null,
            { vi: 'Sinh tố là đồ uống: dùng “cốc” hoặc “ly”.', en: 'A smoothie is a drink: use “cốc” or “ly”.' },
            { vi: '“con” dùng cho con vật.', en: '“con” is for animals.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (người), tt (muốn/thích/cần), dt, dt2 (động từ), so (số), lt (loại từ), dv (đồ uống, món), hoi (gì), a (ạ), nhe (nhé), mv (mang về), noi (ở đây), co, phu (không), goi (em)
      luot: [
        { manh: [['Cho tôi', 'chu'], ['một', 'so'], ['ly', 'lt'], ['cà phê đen.', 'dv']], tron: [2, 3, 0, 1], en: 'A black coffee, please.' },
        { manh: [['Tôi', 'chu'], ['muốn', 'tt'], ['hai', 'so'], ['cốc', 'lt'], ['trà nóng.', 'dv']], tron: [3, 1, 4, 0, 2], en: 'I’d like two cups of hot tea.' },
        { manh: [['Anh', 'chu'], ['muốn', 'tt'], ['uống', 'dt'], ['gì', 'hoi'], ['ạ?', 'a']], tron: [4, 2, 0, 3, 1], en: 'What would you like to drink?' },
        { manh: [['Mình', 'chu'], ['đi', 'dt'], ['uống', 'dt2'], ['trà sữa', 'dv'], ['nhé!', 'nhe']], tron: [4, 2, 0, 3, 1], en: 'Let’s go for milk tea!' },
        { manh: [['Cho tôi', 'chu'], ['ba', 'so'], ['cái', 'lt'], ['bánh mì', 'dv'], ['mang về.', 'mv']], tron: [4, 2, 0, 3, 1], en: 'Three bánh mì to take away, please.' },
        { manh: [['Anh ấy', 'chu'], ['cần', 'tt'], ['một', 'so'], ['chai', 'lt'], ['nước.', 'dv']], tron: [2, 4, 0, 3, 1], en: 'He needs a bottle of water.' },
        { manh: [['Ở đây', 'noi'], ['có', 'co'], ['cà phê dừa', 'dv'], ['không', 'phu'], ['em?', 'goi']], tron: [3, 0, 4, 2, 1], en: 'Do you have coconut coffee here? (said to a young waiter)' }
      ],
      goiY: {
        'so>lt': { vi: 'Số đứng trước loại từ: một ly.', en: 'The number comes before the classifier: một ly.' },
        'so>dv': { vi: 'Số + loại từ + món: một ly cà phê.', en: 'Number + classifier + item: một ly cà phê.' },
        'lt>dv': { vi: 'Loại từ đứng trước món: ly cà phê.', en: 'The classifier comes before the item: ly cà phê.' },
        'tt>so': { vi: '“muốn, cần” đứng trước số lượng.', en: '“muốn, cần” come before the amount.' },
        'tt>dt': { vi: '“muốn” đứng trước động từ: muốn uống.', en: '“muốn” comes before the verb: muốn uống.' },
        'dt>dt2': { vi: 'đi + uống: đi uống trà sữa.', en: 'đi + uống: go and drink.' },
        '>mv': { vi: '“mang về” đứng cuối câu.', en: '“mang về” goes at the end.' },
        '>nhe': { vi: '“nhé” đứng cuối câu.', en: '“nhé” goes at the end.' },
        '>a': { vi: '“ạ” đứng cuối câu.', en: '“ạ” goes at the end.' },
        '>goi': { vi: 'Lời gọi “em” đứng cuối câu hỏi.', en: 'The address word “em” goes at the very end.' },
        'phu': { vi: 'Câu hỏi: có … không?', en: 'Question pattern: có … không?' },
        'chu': { vi: 'Câu bắt đầu bằng người.', en: 'Start with the person.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  // Đoạn nghe: nhân viên quán giới thiệu đồ uống hôm nay. Khoảng 120 tiếng.
  doanNghe: {
    bieu: '☕', kieu: { vi: 'Lời nhân viên quán', en: 'A café server' },
    tinhHuong: { vi: 'Bạn và đồng nghiệp vào một quán cà phê. Nhân viên giới thiệu đồ uống.', en: 'You and a colleague walk into a café. The server tells you about the drinks.' },
    cau: [
      'Chào anh chị, mời anh chị vào quán ạ.',
      'Hôm nay quán có cà phê đen, cà phê sữa và cà phê dừa.',
      'Một ly cà phê đen giá hai mươi nghìn đồng.',
      'Cà phê sữa giá hai mươi lăm nghìn.',
      'Cà phê dừa là món đặc biệt của quán, giá ba mươi lăm nghìn.',
      'Quán cũng có trà nóng, trà đá, sinh tố xoài và sinh tố bơ.',
      'Trà đá thì miễn phí ạ.',
      'Hôm nay ai mua hai ly sinh tố, quán tặng một cái bánh nhỏ.',
      'Anh chị muốn uống ở đây hay mang về ạ?',
      'Anh chị gọi món ở quầy này, rồi ngồi chờ ở bàn nhé.',
      'Mật khẩu wifi của quán ở trên bàn ạ.'
    ],
    dich: [
      'Hello, please come in.',
      'Today we have black coffee, milk coffee and coconut coffee.',
      'A black coffee is twenty thousand đồng.',
      'Milk coffee is twenty-five thousand.',
      'Coconut coffee is our special – thirty-five thousand.',
      'We also have hot tea, iced tea, mango smoothies and avocado smoothies.',
      'Iced tea is free.',
      'Today, anyone who buys two smoothies gets a small cake.',
      'Would you like to drink here or take away?',
      'Please order at this counter, then wait at your table.',
      'The wifi password is on the table.'
    ],
    hoi: [
      { hoi: 'Cà phê dừa giá bao nhiêu?', en: 'How much is coconut coffee?', chon: ['Hai mươi nghìn', 'Hai mươi lăm nghìn', 'Ba mươi lăm nghìn'], chonEn: ['20,000', '25,000', '35,000'], dung: 2 },
      { hoi: 'Đồ uống nào miễn phí?', en: 'Which drink is free?', chon: ['Trà đá', 'Trà nóng', 'Cà phê đen'], chonEn: ['Iced tea', 'Hot tea', 'Black coffee'], dung: 0 },
      { hoi: 'Ai mua hai ly sinh tố được tặng gì?', en: 'What do you get if you buy two smoothies?', chon: ['Một ly trà', 'Một cái bánh nhỏ', 'Một ly cà phê'], chonEn: ['A cup of tea', 'A small cake', 'A coffee'], dung: 1 },
      { hoi: 'Gọi món ở đâu?', en: 'Where do you order?', chon: ['Ở bàn', 'Ở quầy', 'Ở cửa'], chonEn: ['At the table', 'At the counter', 'At the door'], dung: 1 }
    ]
  },
  // Nhiệm vụ viết: danh sách gọi đồ cho nhóm (máy chấm hình thức trên máy; bài viết không lưu, không gửi)
  nhiemVu: {
    loai: 'viet', kieu: 'danh-sach', soCau: [3, 6],
    tinhHuong: { vi: 'Bạn đi mua đồ uống cho nhóm đồng nghiệp. Hãy viết danh sách gọi đồ để đưa cho nhân viên quán.', en: 'You are getting drinks for your team. Write an order list to hand to the café staff.' },
    y: [
      { vi: '3–6 dòng, mỗi dòng một món.', en: '3–6 lines, one item per line.' },
      { vi: 'Mỗi dòng có số và loại từ: hai ly, một cốc, ba cái…', en: 'Each line has a number and a classifier: hai ly, một cốc, ba cái…' },
      { vi: 'Một dòng có ghi chú với “muốn” hoặc “cần”: anh Nam cần ít đường.', en: 'One line has a note with “muốn” or “cần”: anh Nam cần ít đường (Nam needs less sugar).' }
    ],
    moiDong: { ten: { vi: 'mỗi dòng có số lượng', en: 'a quantity on every line' }, so: true,
      tu: ['một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'] },
    canDung: [
      { ten: { vi: 'loại từ: ly / cốc / cái / đĩa', en: 'a classifier: ly / cốc / cái / đĩa' }, tu: ['ly', 'cốc', 'cái', 'đĩa', 'dĩa', 'chai'] },
      { ten: { vi: 'muốn / cần', en: 'muốn / cần (want / need)' }, tu: ['muốn', 'cần'] }
    ],
    goiYO: 'Ví dụ: Hai ly cà phê sữa đá',
    mau: 'Hai ly cà phê sữa đá\nMột cốc trà nóng\nBa ly sinh tố xoài\nHai cái bánh mì\nMột ly cà phê đen, anh Nam cần ít đường'
  },
  qua: {
    bieu: '☕', ten: 'Cà phê Việt Nam',
    dong: [
      { chu: 'Cà phê sữa đá là đồ uống rất quen thuộc ở Việt Nam.', en: 'Iced milk coffee is a very familiar drink in Vietnam.' },
      { chu: 'Miền Nam nói “ly”, miền Bắc thường nói “cốc”.', en: 'The South says “ly”, the North usually says “cốc”.' },
      { chu: 'Cho tôi một ly cà phê sữa đá nhé.', en: 'An iced milk coffee, please.', noi: true }
    ]
  },
  tiep: { href: '../cv-b1-06/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
