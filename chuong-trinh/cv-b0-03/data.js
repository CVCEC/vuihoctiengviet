/* Chương trình CVCEC · Bậc 0 cho người lớn · Bài 3 (cv-b0-03) – Đợt E, theo khuôn bài mẫu cv-b0-01 (CVCEC duyệt 03-12-2026).
   Chủ điểm: quoc-tich (Bạn là người nước nào?). Ngữ pháp vui Bậc 0 – trọng tâm: từ hỏi gì / ai / đâu / nào (np-b0-tu-hoi).
   Trò 1 nghe – chọn tên nước (tranh = biểu tượng quen của nước đó, không dùng lá cờ – CVCEC 07-12-2026). Cách đọc đưa bằng nút loa và lời tả giọng; không IPA, không ghi cách đọc dưới chữ.
   Song ngữ đầy đủ (nutEn). Mọi câu, ví dụ, trò chơi do CVCEC tự soạn; tên người trong bài là tên giả. Nhiệm vụ: Nói. */
const BAI_HOC = {
  ma: 'cv-b0-03', bac: 0, so: 3, chuDiem: 'quoc-tich', tuyen: 'nguoi-lon', nutEn: true,
  nhan: { vi: 'Bậc 0 cho người lớn · Bài 3', en: 'Level 0 for adults · Lesson 3' },
  ten: 'Bạn là người nước nào?', tenEn: 'Where are you from?',
  // 1. Nghe câu mục tiêu (đối chiếu B0 · Nghe 1, B0 · Nói 2, B0 · Nói 3)
  mucTieu: { chu: 'Hôm nay tôi học: hỏi và nói tên, quốc tịch, nơi ở.', en: 'Today’s lesson: asking and saying a name, a nationality and where someone lives.' },
  kyNang: ['nghe', 'noi', 'doc'],
  // 2. Xem mẫu
  mau: {
    hinhDong: ['Anh', 'là', 'người', 'nước', 'nào?'],
    congThuc: [
      { chu: 'Anh là người nước' },
      { chu: 'nào', nhan: true },
      { chu: '?' }
    ],
    cau: [
      { chu: 'Anh là người nước nào?', en: 'Where are you from? (to a man)' },
      { chu: 'Chị sống ở đâu?', en: 'Where do you live? (to a woman)' },
      { chu: 'Đây là ai?', en: 'Who is this?' }
    ],
    tuMoi: [
      { chu: 'gì', nhan: { vi: 'hỏi vật, việc, tên', en: 'what' } },
      { chu: 'ai', nhan: { vi: 'hỏi người', en: 'who' } },
      { chu: 'đâu', nhan: { vi: 'hỏi nơi chốn', en: 'where' } },
      { chu: 'nào', nhan: { vi: 'hỏi chọn một trong nhiều', en: 'which' } }
    ]
  },
  troChoi: [
    // Trò 1: nghe – chọn nước (tranh = biểu tượng của nước, không dùng cờ)
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn nước đúng.', en: 'Listen, pick the country.' },
      luot: [
        { chu: 'Tôi là người Pháp.', tu: 'Pháp', dung: 0, en: 'I am French.', tranh: [
          { bieu: '🥖', ten: 'Pháp' },
          { bieu: '🥨', ten: 'Đức', loi: 'nghe', goiY: { vi: 'Nghe lại: một tiếng, đầu tiếng là “ph”, giọng đi lên.', en: 'Listen again: one syllable starting with “ph”, rising voice.' } },
          { bieu: '💂', ten: 'Anh', loi: 'nghe', goiY: { vi: 'Nghe lại: không phải “Anh”. Tiếng bạn nghe giọng đi lên.', en: 'Listen again: not “Anh”. The word you heard has a rising voice.' } }
        ] },
        { chu: 'Chị ấy là người Hàn Quốc.', tu: 'Hàn Quốc', dung: 1, en: 'She is Korean.', tranh: [
          { bieu: '🗻', ten: 'Nhật', loi: 'nghe', goiY: { vi: 'Nghe lại: hai tiếng, tiếng đầu giọng đi xuống.', en: 'Listen again: two syllables, the first one falls.' } },
          { bieu: '🥢', ten: 'Hàn Quốc' },
          { bieu: '🛺', ten: 'Thái Lan', loi: 'nghe', goiY: { vi: 'Nghe lại: tiếng sau là “Quốc”, không phải “Lan”.', en: 'Listen again: the second syllable is “Quốc”, not “Lan”.' } }
        ] },
        { chu: 'Anh ấy là người Mỹ.', tu: 'Mỹ', dung: 2, en: 'He is American.', tranh: [
          { bieu: '🦘', ten: 'Úc', loi: 'nghe', goiY: { vi: 'Nghe lại: đầu tiếng là “m”, giọng lên, gãy ở giữa.', en: 'Listen again: it starts with “m”, rising with a break.' } },
          { bieu: '🍁', ten: 'Canada', loi: 'nghe', goiY: { vi: 'Nghe lại: chỉ một tiếng ngắn.', en: 'Listen again: just one short syllable.' } },
          { bieu: '🗽', ten: 'Mỹ' }
        ] },
        { chu: 'Tôi là người Đức.', tu: 'Đức', dung: 0, en: 'I am German.', tranh: [
          { bieu: '🥨', ten: 'Đức' },
          { bieu: '🥖', ten: 'Pháp', loi: 'nghe', goiY: { vi: 'Nghe lại: đầu tiếng là “đ”.', en: 'Listen again: it starts with “đ”.' } },
          { bieu: '🪆', ten: 'Nga', loi: 'nghe', goiY: { vi: 'Nghe lại: giọng đi lên, không đều.', en: 'Listen again: the voice rises, it isn’t flat.' } }
        ] },
        { chu: 'Bạn ấy là người Lào.', tu: 'Lào', dung: 1, en: 'My friend is Lao.', tranh: [
          { bieu: '🛺', ten: 'Thái Lan', loi: 'nghe', goiY: { vi: 'Nghe lại: chỉ một tiếng, giọng đi xuống.', en: 'Listen again: just one syllable, falling voice.' } },
          { bieu: '🐘', ten: 'Lào' },
          { bieu: '🛕', ten: 'Campuchia', loi: 'nghe', goiY: { vi: 'Nghe lại: chỉ một tiếng, đầu tiếng là “l”.', en: 'Listen again: one syllable, starting with “l”.' } }
        ] },
        { chu: 'Ông ấy là người Ấn Độ.', tu: 'Ấn Độ', dung: 2, en: 'He is Indian.', tranh: [
          { bieu: '🌋', ten: 'Indonesia', loi: 'nghe', goiY: { vi: 'Nghe lại: hai tiếng, tiếng sau giọng thấp, nặng.', en: 'Listen again: two syllables, the second is low and heavy.' } },
          { bieu: '🏙️', ten: 'Malaysia', loi: 'nghe', goiY: { vi: 'Nghe lại: hai tiếng ngắn: “Ấn” và “Độ”.', en: 'Listen again: two short syllables.' } },
          { bieu: '🕌', ten: 'Ấn Độ' }
        ] },
        { chu: 'Tôi là người Anh.', tu: 'Anh', dung: 1, en: 'I am English / British.', tranh: [
          { bieu: '🗽', ten: 'Mỹ', loi: 'nghe', goiY: { vi: 'Nghe lại: giọng đều, không có dấu thanh.', en: 'Listen again: the voice stays level, no tone mark.' } },
          { bieu: '💂', ten: 'Anh' },
          { bieu: '🍁', ten: 'Canada', loi: 'nghe', goiY: { vi: 'Nghe lại: chỉ một tiếng.', en: 'Listen again: just one syllable.' } }
        ] }
      ] },
    // Trò 2: điền từ hỏi – gì / ai / đâu / nào
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ hỏi đúng.', en: 'Choose the right question word.' },
      luot: [
        { truoc: '– Anh tên là', sau: '? – Tôi tên là Minh.', chon: ['gì', 'ai', 'đâu'], dung: 0, en: '– What is your name? – My name is Minh.',
          goiY: [ null,
            { vi: '“ai” hỏi người. Hỏi tên: “tên là gì?”.', en: '“ai” asks who. For a name: “tên là gì?”.' },
            { vi: '“đâu” hỏi nơi chốn. Hỏi tên: “tên là gì?”.', en: '“đâu” asks where. For a name: “tên là gì?”.' }
          ] },
        { truoc: '– Đây là', sau: '? – Đây là chị Sara.', chon: ['đâu', 'ai', 'nào'], dung: 1, en: '– Who is this? – This is Sara.',
          goiY: [
            { vi: '“đâu” hỏi nơi chốn. Hỏi người: “ai?”.', en: '“đâu” asks where. To ask who: “ai?”.' }, null,
            { vi: '“nào” cần một danh từ trước: người nào, nước nào.', en: '“nào” needs a noun before it: người nào, nước nào.' }
          ] },
        { truoc: '– Bạn sống ở', sau: '? – Tôi sống ở Hà Nội.', chon: ['gì', 'ai', 'đâu'], dung: 2, en: '– Where do you live? – I live in Hanoi.',
          goiY: [
            { vi: '“gì” hỏi vật, việc. Hỏi nơi chốn: “ở đâu?”.', en: '“gì” asks what. For a place: “ở đâu?”.' },
            { vi: '“ai” hỏi người. Hỏi nơi chốn: “ở đâu?”.', en: '“ai” asks who. For a place: “ở đâu?”.' }, null
          ] },
        { truoc: '– Anh là người nước', sau: '? – Tôi là người Úc.', chon: ['nào', 'gì', 'đâu'], dung: 0, en: '– Where are you from? – I am Australian.',
          goiY: [ null,
            { vi: 'Hỏi quốc tịch: “người nước nào?”.', en: 'To ask nationality: “người nước nào?”.' },
            { vi: '“đâu” đi với “ở”: ở đâu. Hỏi quốc tịch: “nước nào?”.', en: '“đâu” goes with “ở”: ở đâu. For nationality: “nước nào?”.' }
          ] },
        { truoc: '– Chị làm việc ở', sau: '? – Tôi làm việc ở ngân hàng.', chon: ['nào', 'đâu', 'ai'], dung: 1, en: '– Where do you work? – I work at a bank.',
          goiY: [
            { vi: '“nào” cần danh từ trước: công ty nào. Ở đây hỏi “ở đâu?”.', en: '“nào” needs a noun: công ty nào. Here we ask “ở đâu?”.' }, null,
            { vi: '“ai” hỏi người. Hỏi nơi làm việc: “ở đâu?”.', en: '“ai” asks who. For a workplace: “ở đâu?”.' }
          ] },
        { truoc: '– Anh nói tiếng', sau: '? – Tôi nói tiếng Anh và tiếng Pháp.', chon: ['gì', 'ai', 'đâu'], dung: 0, en: '– What languages do you speak? – I speak English and French.',
          goiY: [ null,
            { vi: '“ai” hỏi người. Hỏi ngôn ngữ: “tiếng gì?”.', en: '“ai” asks who. For a language: “tiếng gì?”.' },
            { vi: '“đâu” hỏi nơi chốn. Hỏi ngôn ngữ: “tiếng gì?”.', en: '“đâu” asks where. For a language: “tiếng gì?”.' }
          ] },
        { truoc: '–', sau: 'là anh Ben? – Tôi là Ben ạ.', chon: ['Ai', 'Gì', 'Đâu'], dung: 0, en: '– Who is Ben? – I am Ben.',
          goiY: [ null,
            { vi: 'Hỏi người: “Ai?”.', en: 'To ask about a person: “Ai?”.' },
            { vi: '“Đâu” hỏi nơi chốn. Hỏi người: “Ai?”.', en: '“Đâu” asks where. To ask about a person: “Ai?”.' }
          ] }
      ] },
    // Trò 3: xếp câu – câu hỏi có từ hỏi cuối câu, câu trả lời
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (người nói / người được hỏi), dt (động từ: là, sống, tên là), hoi (từ hỏi), noi (nơi, tên, nước)
      luot: [
        { manh: [['Anh', 'chu'], ['tên là', 'dt'], ['gì?', 'hoi']], tron: [2, 0, 1], en: 'What is your name?' },
        { manh: [['Chị', 'chu'], ['là người', 'dt'], ['nước nào?', 'hoi']], tron: [1, 2, 0], en: 'Where are you from?' },
        { manh: [['Bạn', 'chu'], ['sống', 'dt'], ['ở đâu?', 'hoi']], tron: [2, 1, 0], en: 'Where do you live?' },
        { manh: [['Đây', 'chu'], ['là', 'dt'], ['ai?', 'hoi']], tron: [1, 2, 0], en: 'Who is this?' },
        { manh: [['Tôi', 'chu'], ['là người', 'dt'], ['Hàn Quốc.', 'noi']], tron: [2, 0, 1], en: 'I am Korean.' },
        { manh: [['Tôi', 'chu'], ['sống', 'dt'], ['ở Toronto.', 'noi']], tron: [1, 2, 0], en: 'I live in Toronto.' },
        { manh: [['Chị ấy', 'chu'], ['là', 'dt'], ['cô Mai.', 'noi']], tron: [2, 0, 1], en: 'She is Ms Mai.' }
      ],
      goiY: {
        '>hoi': { vi: 'Từ hỏi (gì, ai, đâu, nào) đứng cuối câu.', en: 'The question word (gì, ai, đâu, nào) goes at the end.' },
        'dt>noi': { vi: '“là”, “sống” đứng trước: Tôi sống ở…', en: 'The verb comes first: Tôi sống ở…' },
        'chu': { vi: 'Câu bắt đầu bằng người: Anh, Chị, Tôi, Đây…', en: 'Start with the person: Anh, Chị, Tôi, Đây…' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  // Đoạn nghe: lời giới thiệu ở buổi gặp câu lạc bộ (nói chậm). Khoảng 100 tiếng.
  doanNghe: {
    bieu: '🎙️', kieu: { vi: 'Lời giới thiệu', en: 'Introductions' },
    tinhHuong: { vi: 'Buổi gặp mặt câu lạc bộ tiếng Việt ở Đà Nẵng. Anh Hùng giới thiệu hai bạn mới.', en: 'A Vietnamese club meeting in Đà Nẵng. Hùng introduces two new members.' },
    cau: [
      'Xin chào các bạn.',
      'Tôi là Hùng.',
      'Tôi là người Việt Nam.',
      'Tôi sống ở Đà Nẵng.',
      'Hôm nay câu lạc bộ có hai bạn mới.',
      'Đây là ai? Đây là chị Yuki.',
      'Chị Yuki là người Nhật.',
      'Chị ấy sống ở Hội An.',
      'Còn đây là anh Ben.',
      'Anh Ben là người nước nào?',
      'Anh ấy là người Anh.',
      'Anh Ben sống ở Đà Nẵng.',
      'Anh ấy nói tiếng Anh và tiếng Pháp.',
      'Chào mừng chị Yuki và anh Ben!'
    ],
    dich: [
      'Hello, everyone.',
      'I am Hùng.',
      'I am Vietnamese.',
      'I live in Đà Nẵng.',
      'Today the club has two new members.',
      'Who is this? This is Yuki.',
      'Yuki is Japanese.',
      'She lives in Hội An.',
      'And this is Ben.',
      'Where is Ben from?',
      'He is English.',
      'Ben lives in Đà Nẵng.',
      'He speaks English and French.',
      'Welcome, Yuki and Ben!'
    ],
    hoi: [
      { hoi: 'Anh Hùng sống ở đâu?', en: 'Where does Hùng live?', chon: ['Hội An', 'Đà Nẵng', 'Hà Nội'], chonEn: ['Hội An', 'Đà Nẵng', 'Hanoi'], dung: 1 },
      { hoi: 'Chị Yuki là người nước nào?', en: 'Where is Yuki from?', chon: ['Nhật', 'Hàn Quốc', 'Anh'], chonEn: ['Japan', 'Korea', 'England'], dung: 0 },
      { hoi: 'Anh Ben nói tiếng gì?', en: 'What languages does Ben speak?', chon: ['Tiếng Nhật', 'Tiếng Việt và tiếng Anh', 'Tiếng Anh và tiếng Pháp'], chonEn: ['Japanese', 'Vietnamese and English', 'English and French'], dung: 2 },
      { hoi: 'Ai sống ở Hội An?', en: 'Who lives in Hội An?', chon: ['Anh Hùng', 'Chị Yuki', 'Anh Ben'], chonEn: ['Hùng', 'Yuki', 'Ben'], dung: 1 }
    ]
  },
  // Nhiệm vụ nói: hỏi một người mới ở câu lạc bộ (ghi âm chỉ trên máy, không gửi, không lưu)
  nhiemVu: {
    loai: 'noi',
    tinhHuong: { vi: 'Ở câu lạc bộ, bạn gặp một người mới, nam, khoảng tuổi anh trai bạn. Chào và hỏi tên, quốc tịch, nơi ở.', en: 'At the club you meet a new member, a man about your older brother’s age. Greet him and ask his name, nationality and where he lives.' },
    y: [
      { vi: 'Hỏi tên: Anh tên là gì?', en: 'Ask his name: Anh tên là gì?' },
      { vi: 'Hỏi quốc tịch: Anh là người nước nào?', en: 'Ask his nationality: Anh là người nước nào?' },
      { vi: 'Hỏi nơi ở: Anh sống ở đâu?', en: 'Ask where he lives: Anh sống ở đâu?' }
    ],
    cauTruc: { vi: '… tên là gì? · … là người nước nào? · … sống ở đâu?', en: '… tên là gì? (what name) · … là người nước nào? (which country) · … sống ở đâu? (live where)' },
    mau: [
      'Chào anh.',
      'Anh tên là gì?',
      'Anh là người nước nào?',
      'Anh sống ở đâu?'
    ],
    mauEn: [
      'Hello.',
      'What is your name?',
      'Where are you from?',
      'Where do you live?'
    ]
  },
  // 4. Quà văn hoá
  qua: {
    bieu: '🌏', ten: 'Tên nước bằng tiếng Việt',
    dong: [
      { chu: 'Nhiều tên nước trong tiếng Việt rất ngắn: Pháp, Đức, Mỹ, Anh, Úc.', en: 'Many country names in Vietnamese are very short: Pháp (France), Đức (Germany), Mỹ (USA), Anh (England), Úc (Australia).' },
      { chu: '“Anh” là nước Anh, cũng là “anh” – người nam lớn hơn bạn một chút.', en: '“Anh” is England, and also “anh” – a man a little older than you.' },
      { chu: 'Tôi là người Anh.', en: 'I am English.', noi: true }
    ]
  },
  // 5. Bài tiếp
  tiep: { href: '../cv-b0-04/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
