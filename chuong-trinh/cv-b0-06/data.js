/* Chương trình CVCEC · Bậc 0 cho người lớn · Bài 6 (cv-b0-06) – Đợt E, theo khuôn bài mẫu cv-b0-01 (CVCEC duyệt 03-12-2026).
   Chủ điểm: le-phep (Cảm ơn, xin lỗi, không sao). Ngữ pháp vui Bậc 0: ạ, dạ, vâng (ôn và mở rộng np-b0-a).
   Trả lời người lớn tuổi: "Dạ", "Vâng" (miền Nam hay nói "Dạ"); "Ừ" chỉ dùng với bạn thân hoặc người nhỏ tuổi.
   Trò 1 nghe – chọn tình huống (tranh). Song ngữ đầy đủ (nutEn). Mọi câu do CVCEC tự soạn; tên người là tên giả. Nhiệm vụ: Viết. */
const BAI_HOC = {
  ma: 'cv-b0-06', bac: 0, so: 6, chuDiem: 'le-phep', tuyen: 'nguoi-lon', nutEn: true,
  nhan: { vi: 'Bậc 0 cho người lớn · Bài 6', en: 'Level 0 for adults · Lesson 6' },
  ten: 'Cảm ơn, xin lỗi, không sao', tenEn: 'Thank you, sorry, no problem',
  // 1. Nghe câu mục tiêu (đối chiếu B0 · Nói 1, B0 · Nghe 1, B0 · Viết 1)
  mucTieu: { chu: 'Hôm nay tôi học: nói cảm ơn, xin lỗi và đáp lại lễ phép.', en: 'Today’s lesson: saying thank you and sorry, and replying politely.' },
  kyNang: ['nghe', 'doc', 'viet'],
  // 2. Xem mẫu
  mau: {
    hinhDong: ['Dạ,', 'cảm ơn', 'chị', 'ạ.'],
    congThuc: [
      { chu: 'Dạ · Vâng' },
      { chu: 'cảm ơn · xin lỗi', nhan: true },
      { chu: 'chị + ạ' }
    ],
    cau: [
      { chu: 'Em cảm ơn chị ạ.', en: 'Thank you (polite, to an older woman).' },
      { chu: 'Xin lỗi anh.', en: 'Sorry (to a man).' },
      { chu: 'Không sao đâu.', en: 'No problem. / It’s all right.' }
    ],
    tuMoi: [
      { chu: 'dạ', nhan: { vi: 'lời đáp lễ phép với người lớn tuổi', en: 'yes – polite reply to someone older' } },
      { chu: 'vâng', nhan: { vi: 'đồng ý, lễ phép', en: 'yes, OK – polite' } },
      { chu: 'không sao', nhan: { vi: 'đáp lời xin lỗi', en: 'no problem (reply to sorry)' } },
      { chu: 'không có gì', nhan: { vi: 'đáp lời cảm ơn', en: 'you’re welcome (reply to thanks)' } }
    ]
  },
  troChoi: [
    // Trò 1: nghe – chọn tình huống
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn lời đúng.', en: 'Listen, pick what you hear.' },
      luot: [
        { chu: 'Cảm ơn anh ạ.', tu: 'cảm ơn', dung: 0, en: 'Thank you (polite).', tranh: [
          { bieu: '🎁', ten: 'cảm ơn' },
          { bieu: '😥', ten: 'xin lỗi', loi: 'nghe', goiY: { vi: 'Nghe lại tiếng đầu: “cảm” – giọng xuống rồi lên.', en: 'Listen again to the first syllable: “cảm” dips, then rises.' } },
          { bieu: '👋', ten: 'tạm biệt', loi: 'nghe', goiY: { vi: 'Nghe lại: tiếng sau là “ơn”, giọng đều.', en: 'Listen again: the second syllable is “ơn”, level voice.' } }
        ] },
        { chu: 'Xin lỗi chị.', tu: 'xin lỗi', dung: 1, en: 'Sorry.', tranh: [
          { bieu: '🎁', ten: 'cảm ơn', loi: 'nghe', goiY: { vi: 'Nghe lại tiếng đầu: “xin” – giọng đều.', en: 'Listen again to the first syllable: “xin”, level voice.' } },
          { bieu: '😥', ten: 'xin lỗi' },
          { bieu: '👌', ten: 'không sao', loi: 'nghe', goiY: { vi: 'Nghe lại: tiếng sau là “lỗi” – giọng lên, gãy ở giữa.', en: 'Listen again: the second syllable is “lỗi”, rising with a break.' } }
        ] },
        { chu: 'Không sao.', tu: 'không sao', dung: 2, en: 'No problem.', tranh: [
          { bieu: '😥', ten: 'xin lỗi', loi: 'nghe', goiY: { vi: 'Nghe lại: tiếng đầu là “không”.', en: 'Listen again: the first syllable is “không”.' } },
          { bieu: '🎁', ten: 'cảm ơn', loi: 'nghe', goiY: { vi: 'Nghe lại: cả hai tiếng đều có giọng đều.', en: 'Listen again: both syllables are level.' } },
          { bieu: '👌', ten: 'không sao' }
        ] },
        { chu: 'Không có gì.', tu: 'không có gì', dung: 0, en: 'You’re welcome.', tranh: [
          { bieu: '😊', ten: 'không có gì' },
          { bieu: '👌', ten: 'không sao', loi: 'nghe', goiY: { vi: 'Nghe lại: ba tiếng, cuối là “gì”.', en: 'Listen again: three syllables, ending with “gì”.' } },
          { bieu: '❓', ten: 'gì', loi: 'nghe', goiY: { vi: 'Nghe lại: có ba tiếng, không chỉ “gì”.', en: 'Listen again: three syllables, not just “gì”.' } }
        ] },
        { chu: 'Dạ, vâng ạ.', tu: 'dạ, vâng', dung: 1, en: 'Yes, of course (polite).', tranh: [
          { bieu: '🙅', ten: 'không', loi: 'nghe', goiY: { vi: 'Nghe lại: tiếng đầu là “dạ” – giọng thấp, nặng.', en: 'Listen again: the first syllable is “dạ”, low and heavy.' } },
          { bieu: '🙆', ten: 'dạ, vâng' },
          { bieu: '👋', ten: 'chào', loi: 'nghe', goiY: { vi: 'Nghe lại: có “vâng” – lời đồng ý.', en: 'Listen again: there is “vâng” – a yes.' } }
        ] },
        { chu: 'Tạm biệt chị.', tu: 'tạm biệt', dung: 2, en: 'Goodbye.', tranh: [
          { bieu: '🎁', ten: 'cảm ơn', loi: 'nghe', goiY: { vi: 'Nghe lại: tiếng sau là “biệt” – giọng thấp, nặng.', en: 'Listen again: the second syllable is “biệt”, low and heavy.' } },
          { bieu: '🤝', ten: 'rất vui được gặp', loi: 'nghe', goiY: { vi: 'Nghe lại: chỉ có hai tiếng.', en: 'Listen again: only two syllables.' } },
          { bieu: '👋', ten: 'tạm biệt' }
        ] },
        { chu: 'Xin lỗi, tôi đến muộn.', tu: 'xin lỗi', dung: 0, en: 'Sorry, I’m late.', tranh: [
          { bieu: '⏰', ten: 'xin lỗi' },
          { bieu: '🎁', ten: 'cảm ơn', loi: 'nghe', goiY: { vi: 'Nghe lại tiếng đầu: “xin” – giọng đều.', en: 'Listen again to the first syllable: “xin”, level voice.' } },
          { bieu: '👌', ten: 'không sao', loi: 'nghe', goiY: { vi: 'Nghe lại: người nói đến muộn và xin lỗi.', en: 'Listen again: the speaker is late and apologises.' } }
        ] }
      ] },
    // Trò 2: điền từ – cảm ơn, xin lỗi, đáp lời, dạ / vâng / ạ
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { bieu: '🎁', boiCanh: { vi: 'Chị đồng nghiệp tặng bạn một món quà nhỏ.', en: 'An older female colleague gives you a small present.' },
          truoc: 'Em', sau: 'chị ạ.', chon: ['cảm ơn', 'xin lỗi', 'không sao'], dung: 0, en: 'Thank you (polite).',
          goiY: [ null,
            { vi: 'Bạn không làm gì sai. Nhận quà thì nói “cảm ơn”.', en: 'You did nothing wrong. When you get a gift, say “cảm ơn”.' },
            { vi: '“không sao” đáp lời xin lỗi. Nhận quà thì nói “cảm ơn”.', en: '“không sao” replies to sorry. For a gift, say “cảm ơn”.' }
          ] },
        { bieu: '☕', boiCanh: { vi: 'Bạn làm đổ cà phê lên bàn của anh Minh.', en: 'You spill coffee on Minh’s desk.' },
          truoc: 'Ôi, em', sau: 'anh ạ.', chon: ['cảm ơn', 'tạm biệt', 'xin lỗi'], dung: 2, en: 'Oh, I’m so sorry (polite).',
          goiY: [
            { vi: 'Bạn làm đổ cà phê. Nói “xin lỗi”.', en: 'You spilled the coffee. Say “xin lỗi”.' },
            { vi: '“tạm biệt” là goodbye. Bạn cần xin lỗi.', en: '“tạm biệt” is goodbye. You need to apologise.' }, null
          ] },
        { bieu: '🙂', boiCanh: { vi: 'Anh Minh đáp lời xin lỗi của bạn.', en: 'Minh replies to your apology.' },
          truoc: 'Anh Minh nói:', sau: 'đâu, em.', chon: ['Không sao', 'Cảm ơn', 'Xin lỗi'], dung: 0, en: 'Minh says: No problem.',
          goiY: [ null,
            { vi: 'Đáp lời xin lỗi: “Không sao đâu”.', en: 'To reply to sorry: “Không sao đâu”.' },
            { vi: 'Anh Minh không làm sai. Đáp lời xin lỗi: “Không sao đâu”.', en: 'Minh did nothing wrong. Reply to sorry: “Không sao đâu”.' }
          ] },
        { bieu: '👵', boiCanh: { vi: 'Bà hàng xóm gọi: “Tom ơi!”.', en: 'Your elderly neighbour calls: “Tom!”.' },
          truoc: 'Tom nói:', sau: ', cháu đây ạ.', chon: ['Dạ', 'Không', 'Ừ'], dung: 0, en: 'Tom says: Yes, I’m here (polite).',
          goiY: [ null,
            { vi: '“Không” là no. Trả lời người lớn tuổi gọi: “Dạ”.', en: '“Không” means no. To answer an older person: “Dạ”.' },
            { vi: '“Ừ” dùng với bạn thân, người nhỏ tuổi. Với bà, nói “Dạ”.', en: '“Ừ” is for close friends or younger people. To an older woman, say “Dạ”.' }
          ] },
        { bieu: '👨‍💼', boiCanh: { vi: 'Sếp dặn: “Mai em đến lúc tám giờ nhé.”', en: 'Your boss says: “Come in at eight tomorrow, OK?”' },
          truoc: 'Bạn nói:', sau: ', em biết rồi ạ.', chon: ['Vâng', 'Không sao', 'Xin lỗi'], dung: 0, en: 'You say: Yes, I understand (polite).',
          goiY: [ null,
            { vi: '“Không sao” đáp lời xin lỗi. Đồng ý thì nói “Vâng”.', en: '“Không sao” replies to sorry. To agree, say “Vâng”.' },
            { vi: 'Bạn không làm sai. Đồng ý thì nói “Vâng”.', en: 'You did nothing wrong. To agree, say “Vâng”.' }
          ] },
        { bieu: '👩', boiCanh: { vi: 'Bạn cảm ơn chị Lan. Chị Lan đáp lời.', en: 'You thank Lan. She replies.' },
          truoc: 'Chị Lan nói:', sau: '.', chon: ['Không có gì', 'Xin lỗi', 'Tạm biệt'], dung: 0, en: 'Lan says: You’re welcome.',
          goiY: [ null,
            { vi: 'Đáp lời cảm ơn: “Không có gì”.', en: 'To reply to thanks: “Không có gì”.' },
            { vi: '“Tạm biệt” là goodbye. Đáp lời cảm ơn: “Không có gì”.', en: '“Tạm biệt” is goodbye. Reply to thanks: “Không có gì”.' }
          ] },
        { bieu: '👴', boiCanh: { vi: 'Bác bảo vệ giúp bạn mang đồ.', en: 'The older security guard helps you carry your things.' },
          truoc: 'Cháu cảm ơn bác', sau: '.', chon: ['ạ', 'à', 'ơi'], dung: 0, en: 'Thank you, sir (polite).',
          goiY: [ null,
            { vi: '“à” dùng để hỏi lại. Lời lễ phép là “ạ”.', en: '“à” is for checking something. The polite word is “ạ”.' },
            { vi: '“ơi” dùng để gọi. Cuối lời cảm ơn là “ạ”.', en: '“ơi” is for calling someone. End the thanks with “ạ”.' }
          ] }
      ] },
    // Trò 3: xếp câu – lời cảm ơn, xin lỗi, đáp lời
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (người nói), loi (cảm ơn, xin lỗi), xh (người nghe), a (ạ), da (Dạ,), dap (không sao, không có gì, vâng)
      luot: [
        { manh: [['Cảm ơn', 'loi'], ['chị', 'xh'], ['ạ.', 'a']], tron: [2, 0, 1], en: 'Thank you (polite, to a woman).' },
        { manh: [['Em', 'chu'], ['xin lỗi', 'loi'], ['anh', 'xh'], ['ạ.', 'a']], tron: [3, 1, 0, 2], en: 'I’m sorry (polite, to an older man).' },
        { manh: [['Không sao', 'dap'], ['đâu,', 'dau'], ['em.', 'xh']], tron: [1, 2, 0], en: 'It’s all right.' },
        { manh: [['Dạ,', 'da'], ['vâng', 'dap'], ['ạ.', 'a']], tron: [2, 0, 1], en: 'Yes, of course (polite).' },
        { manh: [['Dạ,', 'da'], ['không có gì', 'dap'], ['ạ.', 'a']], tron: [1, 2, 0], en: 'You’re welcome (polite).' },
        { manh: [['Cháu', 'chu'], ['cảm ơn', 'loi'], ['bác', 'xh'], ['ạ.', 'a']], tron: [2, 3, 0, 1], en: 'Thank you (polite, to an older person).' },
        { manh: [['Xin lỗi,', 'loi'], ['tôi', 'chu'], ['đến muộn.', 'dt']], tron: [2, 0, 1], en: 'Sorry, I’m late.' }
      ],
      goiY: {
        '>a': { vi: '“ạ” đứng cuối câu.', en: '“ạ” goes at the end.' },
        'loi>xh': { vi: 'Cảm ơn / xin lỗi trước, rồi gọi người nghe.', en: 'Say thanks / sorry first, then the person.' },
        '>da': { vi: '“Dạ” đứng đầu câu trả lời.', en: '“Dạ” starts the reply.' },
        'dap>dau': { vi: '“Không sao” đứng trước “đâu”.', en: '“Không sao” comes before “đâu”.' },
        'dau>xh': { vi: '“đâu” đứng trước người nghe: Không sao đâu, em.', en: '“đâu” comes before the person: Không sao đâu, em.' },
        'chu': { vi: 'Câu bắt đầu bằng người nói: Em, Cháu…', en: 'Start with the speaker: Em, Cháu…' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  // Đoạn nghe: kể một buổi sáng ở văn phòng (nói chậm). Khoảng 110 tiếng.
  doanNghe: {
    bieu: '🏢', kieu: { vi: 'Câu chuyện ngắn', en: 'A short story' },
    tinhHuong: { vi: 'Một buổi sáng của anh Peter ở văn phòng.', en: 'A morning at the office for Peter.' },
    cau: [
      'Sáng nay, anh Peter đến văn phòng muộn.',
      'Chị Hoa là trưởng phòng.',
      'Anh ấy nói: Em xin lỗi chị Hoa ạ.',
      'Chị Hoa nói: Không sao đâu em.',
      'Rồi Peter làm đổ nước lên bàn.',
      'Anh ấy nói: Ôi, em xin lỗi!',
      'Anh Tuấn đưa khăn giấy cho Peter.',
      'Peter nói: Em cảm ơn anh ạ.',
      'Anh Tuấn nói: Không có gì.',
      'Buổi trưa, bác bảo vệ gọi: Peter ơi, có thư!',
      'Peter nói: Dạ, cháu đây ạ.',
      'Cháu cảm ơn bác ạ.',
      'Buổi chiều, Peter về nhà.',
      'Anh ấy nói: Tạm biệt cả phòng!'
    ],
    dich: [
      'This morning, Peter came to the office late.',
      'Hoa is the head of the department.',
      'He said: I’m sorry, Hoa.',
      'Hoa said: It’s all right.',
      'Then Peter spilled water on the desk.',
      'He said: Oh, I’m sorry!',
      'Tuấn gave Peter some tissues.',
      'Peter said: Thank you.',
      'Tuấn said: You’re welcome.',
      'At noon, the older security guard called: Peter, there’s a letter!',
      'Peter said: Yes, I’m here.',
      'Thank you, sir.',
      'In the afternoon, Peter went home.',
      'He said: Goodbye, everyone!'
    ],
    hoi: [
      { hoi: 'Sáng nay anh Peter thế nào?', en: 'What happened to Peter this morning?', chon: ['Đến sớm', 'Đến muộn', 'Bị ốm'], chonEn: ['He came early', 'He came late', 'He was ill'], dung: 1 },
      { hoi: 'Chị Hoa nói gì?', en: 'What did Hoa say?', chon: ['Không sao đâu em.', 'Cảm ơn em.', 'Tạm biệt em.'], chonEn: ['It’s all right.', 'Thank you.', 'Goodbye.'], dung: 0 },
      { hoi: 'Ai đưa khăn giấy cho Peter?', en: 'Who gave Peter tissues?', chon: ['Chị Hoa', 'Bác bảo vệ', 'Anh Tuấn'], chonEn: ['Hoa', 'The security guard', 'Tuấn'], dung: 2 },
      { hoi: 'Peter trả lời bác bảo vệ thế nào?', en: 'How did Peter answer the security guard?', chon: ['Ừ, tôi đây.', 'Dạ, cháu đây ạ.', 'Không có gì.'], chonEn: ['Yeah, here.', 'Yes, I’m here (polite).', 'You’re welcome.'], dung: 1 }
    ]
  },
  // Nhiệm vụ viết: tin nhắn xin lỗi vì đến muộn (chấm hình thức trên máy, không lưu, không gửi)
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [2, 4],
    tinhHuong: { vi: 'Hôm nay bạn đến cuộc họp muộn. Nhắn tin cho chị Hoa (lớn tuổi hơn bạn): xin lỗi, nói ngắn lý do, cảm ơn.', en: 'You will be late for a meeting today. Text Hoa (older than you): apologise, give a short reason, and thank her.' },
    y: [
      { vi: 'Xin lỗi lễ phép: Em xin lỗi chị ạ.', en: 'Apologise politely: Em xin lỗi chị ạ.' },
      { vi: 'Nói ngắn: Hôm nay em đến muộn…', en: 'Say briefly: Hôm nay em đến muộn… (I’m late today)' },
      { vi: 'Cảm ơn chị.', en: 'Thank her.' }
    ],
    canDung: [
      { ten: { vi: 'xin lỗi', en: 'xin lỗi (sorry)' }, tu: ['xin lỗi'] },
      { ten: { vi: 'cảm ơn', en: 'cảm ơn (thank you)' }, tu: ['cảm ơn', 'cám ơn'] },
      { ten: { vi: 'ạ', en: 'ạ (polite word)' }, tu: ['ạ'] }
    ],
    goiYO: 'Chị Hoa ơi, em xin lỗi ạ…',
    mau: 'Chị Hoa ơi, em xin lỗi ạ.\nHôm nay em đến muộn mười phút.\nEm cảm ơn chị ạ.'
  },
  // 4. Quà văn hoá
  qua: {
    bieu: '🙇', ten: 'Dạ, vâng, ạ',
    dong: [
      { chu: 'Người Việt trả lời người lớn tuổi bằng “Dạ” hoặc “Vâng”. Miền Nam hay nói “Dạ”.', en: 'Vietnamese people answer someone older with “Dạ” or “Vâng”. In the South, “Dạ” is more common.' },
      { chu: 'Khi người khác xin lỗi, người Việt hay nói “Không sao đâu” cho người kia yên tâm.', en: 'When someone apologises, people often say “Không sao đâu” to put them at ease.' },
      { chu: 'Dạ, cháu cảm ơn bác ạ.', en: 'Yes, thank you, sir / madam (polite).', noi: true }
    ]
  },
  // 5. Bài tiếp
  tiep: { href: '../cv-b0-07/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
