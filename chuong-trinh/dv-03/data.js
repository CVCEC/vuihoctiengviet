/* Tuyến "Đọc – viết cho người đã nói được" · Bài 3 (dv-03) – Đợt E, theo khuôn bài mẫu dv-01 (CVCEC duyệt 03-12-2026).
   Trọng tâm: sáu thanh trên chữ (không dấu, huyền, sắc, hỏi, ngã, nặng) và chỗ đặt dấu.
   Bài dạy cách bỏ dấu kiểu mới (hoà, khoẻ, thuỷ: dấu trên chữ sau của oa, oe, uy) và ghi rõ kiểu cũ (hòa, khỏe, thủy)   // kiểu cũ
   vẫn gặp trong sách báo, không sai: ở trò điền từ, chọn kiểu cũ cũng được tính đúng (cungDung) kèm ghi chú.
   Các dòng có chữ kiểu cũ ghi "// kiểu cũ" ở cuối để tools/kiem-cv.js không báo lỗi.
   Hỏi / ngã: nhiều giọng đọc hai thanh này giống nhau, nên gợi ý dựa vào nghĩa (sửa chữa / uống sữa), không chê giọng nào.
   Tranh có doc: false là chữ viết sai cố ý: không đọc thành tiếng. Mọi câu do CVCEC tự soạn. Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'dv-03', bac: 'dv', so: 3, chuDiem: 'chu-viet', tuyen: 'doc-viet', nutEn: true,
  nhan: { vi: 'Đọc – viết cho người đã nói được · Bài 3', en: 'Reading & writing for speakers · Lesson 3' },
  ten: 'Sáu thanh trên chữ', tenEn: 'Six tones on the page',
  mucTieu: { chu: 'Hôm nay tôi học: đặt dấu thanh trên chữ theo cách bỏ dấu kiểu mới.', en: 'Today’s lesson: putting tone marks on words, using the new placement style.' },
  kyNang: ['nghe', 'doc', 'viet'],
  mau: {
    hinhDong: ['hoà', 'khoẻ', 'thuỷ'],
    noi: '·',
    congThuc: [
      { chu: { vi: 'a · à · á · ả · ã · ạ', en: 'a · à · á · ả · ã · ạ' } },
      { chu: { vi: 'oa, oe, uy → hoà, khoẻ, thuỷ', en: 'oa, oe, uy → hoà, khoẻ, thuỷ' }, nhan: true },
      { chu: { vi: 'ươ, uô → người, muốn', en: 'ươ, uô → người, muốn' } }
    ],
    cau: [
      { chu: 'Bà ơi, bà có khoẻ không ạ?', en: 'Grandma, are you well?' },
      { chu: 'Ông bà sống rất hoà thuận.', en: 'My grandparents live together in harmony.' },
      { chu: 'Em tôi thích đi thuỷ cung.', en: 'My younger sibling loves going to the aquarium.' }
    ],
    tuMoi: [
      { chu: 'hoà, khoẻ, thuỷ', nhan: { vi: 'kiểu mới: dấu trên chữ sau', en: 'new style: the mark sits on the second vowel' } },
      { chu: 'hòa, khỏe, thủy', nhan: { vi: 'kiểu cũ: vẫn gặp, không sai', en: 'old style: still common, not wrong' } }, // kiểu cũ
      { chu: 'người, muốn', nhan: { vi: 'ươ, uô: dấu trên ơ, ô', en: 'ươ, uô: the mark sits on ơ, ô' } }
    ]
  },
  troChoi: [
    // Trò 1: nghe một từ quen, chọn chữ có dấu thanh đúng
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'chinh-ta',
      lenh: { vi: 'Nghe, chọn chữ có dấu đúng.', en: 'Listen, pick the right tone mark.' },
      luot: [
        { chu: 'bà', tu: 'bà', dung: 1, en: 'bà = grandmother', tranh: [
          { bieu: '👵', ten: 'ba', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng đi xuống – dấu huyền.', en: 'Listen again: the voice falls – grave accent (huyền).' } },
          { bieu: '👵', ten: 'bà' },
          { bieu: '👵', ten: 'bá', loi: 'thanh', goiY: { vi: 'Dấu sắc là giọng đi lên. Ở đây giọng đi xuống.', en: 'The acute accent rises. Here the voice falls.' } }
        ] },
        { chu: 'mẹ', tu: 'mẹ', dung: 0, en: 'mẹ = mother', tranh: [
          { bieu: '👩', ten: 'mẹ' },
          { bieu: '👩', ten: 'mè', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng thấp, nặng – dấu nặng dưới chữ.', en: 'Listen again: low and heavy – the dot below (nặng).' } },
          { bieu: '👩', ten: 'mé', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng không đi lên – dấu nặng.', en: 'Listen again: the voice doesn’t rise – it’s the dot below.' } }
        ] },
        { chu: 'sữa', tu: 'sữa', dung: 1, en: 'sữa = milk', tranh: [
          { bieu: '🥛', ten: 'sửa', loi: 'thanh', goiY: { vi: '“sửa” là sửa chữa. Đồ uống viết dấu ngã: “sữa”.', en: '“sửa” means to fix. The drink is “sữa” (tilde).' } },
          { bieu: '🥛', ten: 'sữa' },
          { bieu: '🥛', ten: 'sứa', loi: 'thanh', goiY: { vi: '“sứa” là con sứa. Đồ uống là “sữa”.', en: '“sứa” is a jellyfish. The drink is “sữa”.' } }
        ] },
        { chu: 'khoẻ', tu: 'khoẻ', dung: 2, en: 'khoẻ = well, healthy', tranh: [
          { bieu: '💪', ten: 'khoé', loi: 'thanh', goiY: { vi: '“khoé” là khoé mắt. Khoẻ mạnh viết dấu hỏi.', en: '“khoé” is the corner (of the eye). Healthy is “khoẻ” (hook above).' } },
          { bieu: '💪', ten: 'khoe', loi: 'thanh', goiY: { vi: '“khoe” là khoe đồ. Nghe lại: có dấu hỏi.', en: '“khoe” means to show off. Listen again: there is a hook above.' } },
          { bieu: '💪', ten: 'khoẻ' }
        ] },
        { chu: 'người', tu: 'người', dung: 0, en: 'người = person, people', tranh: [
          { bieu: '🧑', ten: 'người' },
          { bieu: '🧑', ten: 'ngừơi', doc: false, loi: 'cho-dau', goiY: { vi: 'Với “ươ”, dấu đặt trên “ơ”: người.', en: 'With “ươ”, the mark goes on “ơ”: người.' } },
          { bieu: '🧑', ten: 'ngưởi', doc: false, loi: 'thanh', goiY: { vi: 'Nghe lại: giọng đi xuống – dấu huyền, không phải dấu hỏi.', en: 'Listen again: the voice falls – grave accent, not hook above.' } }
        ] },
        { chu: 'thuỷ cung', tu: 'thuỷ cung', dung: 2, en: 'thuỷ cung = aquarium', tranh: [
          { bieu: '🐠', ten: 'thuy cung', doc: false, loi: 'thanh', goiY: { vi: 'Thiếu dấu: nghe lại, có dấu hỏi.', en: 'A mark is missing: listen again, there is a hook above.' } },
          { bieu: '🐠', ten: 'thuỳ cung', doc: false, loi: 'thanh', goiY: { vi: 'Nghe lại: dấu hỏi, không phải dấu huyền.', en: 'Listen again: hook above, not grave accent.' } },
          { bieu: '🐠', ten: 'thuỷ cung' }
        ] },
        { chu: 'nước', tu: 'nước', dung: 1, en: 'nước = water', tranh: [
          { bieu: '💧', ten: 'nuốc', doc: false, loi: 'van', goiY: { vi: 'Nghe lại vần: “ươc”, không phải “uôc”.', en: 'Listen to the vowel again: “ươc”, not “uôc”.' } },
          { bieu: '💧', ten: 'nước' },
          { bieu: '💧', ten: 'nưóc', doc: false, loi: 'cho-dau', goiY: { vi: 'Với “ươ”, dấu đặt trên “ơ”: nước.', en: 'With “ươ”, the mark goes on “ơ”: nước.' } }
        ] }
      ] },
    // Trò 2: chọn chữ có dấu đúng; kiểu cũ (khỏe, thủy, hòa) cũng được tính đúng
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'chinh-ta',
      lenh: { vi: 'Chọn từ viết đúng.', en: 'Choose the correct spelling.' },
      luot: [
        { truoc: 'Bà ơi, bà có', sau: 'không ạ?', chon: ['khoẻ', 'khỏe', 'khoe'], dung: 0, cungDung: [1], en: 'Grandma, are you well?', // kiểu cũ
          ghiChu: { vi: 'Kiểu mới “khoẻ” và kiểu cũ “khỏe” đều đúng.', en: 'New style “khoẻ” and old style “khỏe” are both correct.' }, // kiểu cũ
          goiY: [ null, null,
            { vi: '“khoe” là khoe đồ. Hỏi thăm sức khoẻ: có dấu hỏi.', en: '“khoe” means to show off. Asking about health: hook above.' }
          ] },
        { truoc: 'Mẹ pha cho em một ly (cốc)', sau: '.', chon: ['sửa', 'sữa', 'sứa'], dung: 1, en: 'Mum makes my little sibling a glass of milk.',
          goiY: [
            { vi: '“sửa” là sửa chữa. Đồ uống viết “sữa”.', en: '“sửa” means to fix. The drink is “sữa”.' }, null,
            { vi: '“sứa” là con sứa. Đồ uống là “sữa”.', en: '“sứa” is a jellyfish. The drink is “sữa”.' }
          ] },
        { truoc: 'Cuối tuần, cả nhà đi', sau: 'cung.', chon: ['thuỳ', 'thuỷ', 'thủy'], dung: 1, cungDung: [2], en: 'At the weekend the whole family goes to the aquarium.', // kiểu cũ
          ghiChu: { vi: 'Kiểu mới “thuỷ” và kiểu cũ “thủy” đều đúng.', en: 'New style “thuỷ” and old style “thủy” are both correct.' }, // kiểu cũ
          goiY: [
            { vi: 'Nghe lại: dấu hỏi, không phải dấu huyền.', en: 'Listen again: hook above, not grave accent.' }, null, null
          ] },
        { truoc: 'Bố đang', sau: 'xe đạp cho con.', chon: ['sữa', 'sứa', 'sửa'], dung: 2, en: 'Dad is fixing the bike for me.',
          goiY: [
            { vi: '“sữa” là đồ uống. Sửa chữa viết “sửa”.', en: '“sữa” is the drink. To fix is “sửa”.' },
            { vi: '“sứa” là con sứa. Ở đây là “sửa”.', en: '“sứa” is a jellyfish. Here it’s “sửa” (to fix).' }, null
          ] },
        { truoc: 'Ông bà sống rất', sau: 'thuận.', chon: ['hoà', 'hoá', 'hòa'], dung: 0, cungDung: [2], en: 'My grandparents live together in harmony.', // kiểu cũ
          ghiChu: { vi: 'Kiểu mới “hoà” và kiểu cũ “hòa” đều đúng.', en: 'New style “hoà” and old style “hòa” are both correct.' }, // kiểu cũ
          goiY: [ null,
            { vi: 'Nghe lại: dấu huyền (giọng đi xuống).', en: 'Listen again: grave accent (the voice falls).' }, null
          ] },
        { truoc: 'Nhà bác Tư có năm', sau: '.', chon: ['ngừơi', 'người', 'ngưởi'], dung: 1, en: 'There are five people in Uncle Tư’s family.',
          goiY: [
            { vi: 'Với “ươ”, dấu đặt trên “ơ”.', en: 'With “ươ”, the mark goes on “ơ”.' }, null,
            { vi: 'Nghe lại: dấu huyền, không phải dấu hỏi.', en: 'Listen again: grave accent, not hook above.' }
          ] },
        { truoc: 'Con', sau: 'ăn cơm mẹ nấu.', chon: ['muốn', 'múôn', 'muôn'], dung: 0, en: 'I want to eat the food Mum cooks.',
          goiY: [ null,
            { vi: 'Với “uô”, dấu đặt trên “ô”: muốn.', en: 'With “uô”, the mark goes on “ô”: muốn.' },
            { vi: 'Nghe lại: có dấu sắc (giọng đi lên).', en: 'Listen again: there is an acute accent (rising).' }
          ] }
      ] },
    // Trò 3: xếp lại câu có nhiều dấu thanh
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'doc-viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: tg (thời gian), chu (người làm), phu (có, rất, đều), dt (việc làm), bo (người, vật), a (không ạ?)
      luot: [
        { manh: [['Dạo này', 'tg'], ['ông', 'chu'], ['có', 'phu'], ['khoẻ', 'dt'], ['không ạ?', 'a']], tron: [4, 1, 3, 0, 2], en: 'Grandpa, have you been well lately?' },
        { manh: [['Bố', 'chu'], ['sửa', 'dt'], ['xe đạp', 'bo'], ['cho con.', 'bo2']], tron: [2, 3, 0, 1], en: 'Dad fixes the bike for me.' },
        { manh: [['Em', 'chu'], ['uống', 'dt'], ['một ly', 'bo'], ['sữa.', 'bo2']], tron: [3, 1, 0, 2], en: 'My little sibling drinks a glass of milk.' },
        { manh: [['Cả nhà', 'chu'], ['đi', 'dt'], ['thuỷ cung', 'bo'], ['cuối tuần này.', 'tg2']], tron: [2, 0, 3, 1], en: 'The whole family is going to the aquarium this weekend.' },
        { manh: [['Ông bà', 'chu'], ['sống', 'dt'], ['rất', 'phu'], ['hoà thuận.', 'bo']], tron: [3, 2, 0, 1], en: 'My grandparents live together in harmony.' },
        { manh: [['Mọi người', 'chu'], ['đều', 'phu'], ['muốn', 'dt'], ['nghe bà kể chuyện.', 'bo']], tron: [1, 3, 0, 2], en: 'Everyone wants to hear Grandma tell stories.' },
        { manh: [['Chị tôi', 'chu'], ['vẽ', 'dt'], ['tranh', 'bo'], ['rất đẹp.', 'bo2']], tron: [2, 3, 1, 0], en: 'My older sister paints beautifully.' }
      ],
      goiY: {
        '>a': { vi: '“không ạ?” đứng cuối câu hỏi.', en: '“không ạ?” goes at the end of the question.' },
        'tg>chu': { vi: 'Thời gian có thể đứng đầu câu: Dạo này…', en: 'Time can go first: Dạo này… (lately…)' },
        'dt>bo': { vi: 'Việc làm đứng trước người, vật: sửa xe đạp, uống sữa.', en: 'The action comes before the thing: sửa xe đạp, uống sữa.' },
        'phu': { vi: '“có”, “rất”, “đều” đứng trước từ nó đi kèm: có khoẻ, rất hoà thuận.', en: '“có”, “rất”, “đều” go before the word they go with: có khoẻ, rất hoà thuận.' },
        'chu': { vi: 'Câu bắt đầu bằng người làm.', en: 'Start with the person doing it.' },
        'khac': { vi: 'Nói câu này thành tiếng, rồi xếp theo lời nói.', en: 'Say the sentence aloud, then follow what you say.' }
      } }
  ],
  // Đoạn nghe: tin nhắn thoại của anh họ kể chuyến đi thuỷ cung. Khoảng 113 tiếng.
  doanNghe: {
    bieu: '📱', kieu: { vi: 'Tin nhắn thoại', en: 'Voice message' },
    tinhHuong: { vi: 'Anh họ Khoa kể về chuyến đi thuỷ cung.', en: 'Khoa, an older cousin, talks about a trip to the aquarium.' },
    cau: [
      'Chào em, anh Khoa đây.',
      'Chủ nhật vừa rồi, nhà anh đi thuỷ cung.',
      'Ở đó có rất nhiều cá, có cả rùa biển và sứa.',
      'Con sứa trong suốt, bơi chậm lắm, nhìn như cái ô nhỏ.',
      'Bé Hoà, em gái anh, thích nhất bể cá mập.',
      'Bé đứng xem mãi, không chịu về.',
      'Trưa, cả nhà ăn cơm gà, uống sữa đậu nành.',
      'Bố bảo tháng sau sẽ đưa ông bà đi cùng.',
      'Ông bà vẫn khoẻ, nhưng ông đi bộ hơi chậm, nên mình sẽ mượn xe lăn ở cửa.',
      'Em có muốn đi với nhà anh không?',
      'Nhắn lại cho anh nhé!'
    ],
    dich: [
      'Hi, it’s Khoa.',
      'Last Sunday my family went to the aquarium.',
      'There were lots of fish, and even sea turtles and jellyfish.',
      'The jellyfish were see-through and swam very slowly – they looked like little umbrellas.',
      'Little Hoà, my younger sister, loved the shark tank most.',
      'She stood watching for ages and didn’t want to leave.',
      'At lunch we had chicken rice and soy milk.',
      'Dad says next month we’ll take Grandma and Grandpa too.',
      'They’re still well, but Grandpa walks a bit slowly, so we’ll borrow a wheelchair at the entrance.',
      'Do you want to come with us?',
      'Message me back!'
    ],
    hoi: [
      { hoi: 'Nhà anh Khoa đi đâu?', en: 'Where did Khoa’s family go?', chon: ['Đi chợ', 'Đi thuỷ cung', 'Đi biển'], chonEn: ['To the market', 'To the aquarium', 'To the beach'], dung: 1 },
      { hoi: 'Bé Hoà thích nhất cái gì?', en: 'What did little Hoà like most?', chon: ['Con sứa', 'Rùa biển', 'Bể cá mập'], chonEn: ['The jellyfish', 'The sea turtles', 'The shark tank'], dung: 2 },
      { hoi: 'Buổi trưa, cả nhà uống gì?', en: 'What did the family drink at lunch?', chon: ['Sữa đậu nành', 'Nước cam', 'Trà đá'], chonEn: ['Soy milk', 'Orange juice', 'Iced tea'], dung: 0 },
      { hoi: 'Tháng sau ai sẽ đi cùng?', en: 'Who will come along next month?', chon: ['Bạn của bố', 'Ông bà', 'Cô giáo'], chonEn: ['Dad’s friend', 'The grandparents', 'The teacher'], dung: 1 }
    ]
  },
  // Nhiệm vụ viết: tin nhắn trả lời anh Khoa (máy chấm hình thức trên máy; bài viết không lưu, không gửi)
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [3, 5],
    tinhHuong: { vi: 'Viết tin nhắn trả lời anh Khoa. Viết những câu bạn vẫn nói, chú ý dấu thanh.', en: 'Write a message back to Khoa. Write the sentences you would normally say, and watch the tone marks.' },
    y: [
      { vi: 'Cảm ơn anh Khoa, trả lời có đi hay không.', en: 'Thank Khoa and say whether you’ll come.' },
      { vi: 'Nói bạn thích xem con gì ở thuỷ cung.', en: 'Say which animal you’d like to see at the aquarium.' },
      { vi: 'Viết “thuỷ cung” theo kiểu mới (kiểu cũ cũng được).', en: 'Write “thuỷ cung” in the new style (the old style is fine too).' }
    ],
    canDung: [
      { ten: { vi: 'thuỷ cung', en: 'thuỷ cung (aquarium)' }, tu: ['thuỷ cung', 'thủy cung'] },
      { ten: { vi: 'muốn', en: 'muốn (want)' }, tu: ['muốn'] },
      { ten: { vi: 'cảm ơn', en: 'cảm ơn (thank you)' }, tu: ['cảm ơn', 'cám ơn'] }
    ],
    goiYO: 'Em chào anh Khoa ạ.',
    mau: 'Em chào anh Khoa ạ.\nEm cảm ơn anh đã rủ em.\nEm rất muốn đi thuỷ cung với nhà anh.\nEm thích xem rùa biển.'
  },
  qua: {
    bieu: '🎵', ten: 'Sáu thanh – sáu nốt nhạc',
    dong: [
      { chu: 'Tiếng Việt có sáu thanh. Đổi dấu là đổi nghĩa: mua, múa, mùa.', en: 'Vietnamese has six tones. Change the mark and the meaning changes: mua (buy), múa (dance), mùa (season).' },
      { chu: 'Kiểu bỏ dấu cũ (hòa, khỏe, thủy) vẫn gặp trong sách báo. Hai kiểu đọc giống nhau.', en: 'The old style (hòa, khỏe, thủy) is still common in books and newspapers. Both styles are read the same way.' }, // kiểu cũ
      { chu: 'Bà có khoẻ không ạ?', en: 'Grandma, are you well?', noi: true }
    ]
  },
  tiep: { href: '../dv-04/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
