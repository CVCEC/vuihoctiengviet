/* Chương trình CVCEC · Bậc 0 cho người lớn · Bài 9 (cv-b0-09) – Đợt E, theo khuôn bài mẫu cv-b0-01 (CVCEC duyệt 03-12-2026).
   Chủ điểm: lop-hoc (Câu dùng trong lớp học). Ngữ pháp vui Bậc 0: ôn ạ, gì (… nghĩa là gì ạ? … tiếng Anh là gì ạ?).
   Trò 1 nghe – chọn việc (tranh). Người lớn đi học vẫn gọi thầy, cô và xưng "em". Hai miền: gấp sách (Bắc) / xếp sách (Nam).
   Song ngữ đầy đủ (nutEn). Mọi câu do CVCEC tự soạn. Nhiệm vụ: Nói. */
const BAI_HOC = {
  ma: 'cv-b0-09', bac: 0, so: 9, chuDiem: 'lop-hoc', tuyen: 'nguoi-lon', nutEn: true,
  nhan: { vi: 'Bậc 0 cho người lớn · Bài 9', en: 'Level 0 for adults · Lesson 9' },
  ten: 'Câu dùng trong lớp học', tenEn: 'Classroom phrases',
  // 1. Nghe câu mục tiêu (đối chiếu B0 · Nghe 1, B0 · Nói 1, B0 · Nói 3)
  mucTieu: { chu: 'Hôm nay tôi học: những câu thường dùng trong lớp học.', en: 'Today’s lesson: useful phrases for the classroom.' },
  kyNang: ['nghe', 'noi', 'doc'],
  // 2. Xem mẫu
  mau: {
    hinhDong: ['Xin', 'cô', 'nói', 'chậm lại', 'ạ.'],
    congThuc: [
      { chu: 'Xin cô' },
      { chu: 'nói chậm lại · nhắc lại', nhan: true },
      { chu: 'ạ' }
    ],
    cau: [
      { chu: 'Xin cô nói chậm lại ạ.', en: 'Could you speak more slowly, please? (to a female teacher)' },
      { chu: '“Cảm ơn” tiếng Anh là gì ạ?', en: 'What is “cảm ơn” in English?' },
      { chu: 'Em không hiểu ạ.', en: 'I don’t understand (polite).' }
    ],
    tuMoi: [
      { chu: 'nói chậm lại', nhan: { vi: 'nói chậm hơn', en: 'speak more slowly' } },
      { chu: 'nhắc lại', nhan: { vi: 'nói lại một lần nữa', en: 'repeat, say it again' } },
      { chu: 'hiểu', nhan: { vi: 'biết nghĩa', en: 'to understand' } },
      { chu: 'nghĩa là gì', nhan: { vi: 'hỏi nghĩa của từ', en: 'what does it mean' } }
    ]
  },
  troChoi: [
    // Trò 1: nghe – chọn việc (tranh)
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn tranh đúng.', en: 'Listen, pick the right picture.' },
      luot: [
        { chu: 'Xin cô nói chậm lại ạ.', tu: 'nói chậm lại', dung: 0, en: 'Could you speak more slowly, please?', tranh: [
          { bieu: '🐢', ten: 'nói chậm lại' },
          { bieu: '🔁', ten: 'nhắc lại', loi: 'nghe', goiY: { vi: 'Nghe lại: có “chậm” – giọng thấp, nặng.', en: 'Listen again: there is “chậm”, low and heavy.' } },
          { bieu: '🙋', ten: 'hỏi', loi: 'nghe', goiY: { vi: 'Nghe lại: “nói chậm lại”.', en: 'Listen again: “nói chậm lại” (speak slowly).' } }
        ] },
        { chu: 'Xin cô nhắc lại ạ.', tu: 'nhắc lại', dung: 1, en: 'Could you repeat that, please?', tranh: [
          { bieu: '🐢', ten: 'nói chậm lại', loi: 'nghe', goiY: { vi: 'Nghe lại: tiếng đầu sau “cô” là “nhắc” – giọng lên, ngắn.', en: 'Listen again: after “cô” comes “nhắc”, short and rising.' } },
          { bieu: '🔁', ten: 'nhắc lại' },
          { bieu: '👂', ten: 'nghe', loi: 'nghe', goiY: { vi: 'Nghe lại: có hai tiếng “nhắc lại”.', en: 'Listen again: two syllables, “nhắc lại”.' } }
        ] },
        { chu: 'Em không hiểu ạ.', tu: 'không hiểu', dung: 2, en: 'I don’t understand (polite).', tranh: [
          { bieu: '💡', ten: 'hiểu rồi', loi: 'nghe', goiY: { vi: 'Nghe lại: có “không” trước “hiểu”.', en: 'Listen again: there is “không” before “hiểu”.' } },
          { bieu: '👂', ten: 'nghe', loi: 'nghe', goiY: { vi: 'Nghe lại: “hiểu” – giọng xuống rồi lên.', en: 'Listen again: “hiểu” dips, then rises.' } },
          { bieu: '🤔', ten: 'không hiểu' }
        ] },
        { chu: 'Các bạn mở sách ra.', tu: 'mở sách', dung: 0, en: 'Open your books.', tranh: [
          { bieu: '📖', ten: 'mở sách' },
          { bieu: '📕', ten: 'gấp sách', loi: 'nghe', goiY: { vi: 'Nghe lại: tiếng đầu là “mở” – giọng xuống rồi lên.', en: 'Listen again: the first word is “mở”, dipping then rising.' } },
          { bieu: '✍️', ten: 'viết', loi: 'nghe', goiY: { vi: 'Nghe lại: có “sách”.', en: 'Listen again: there is “sách” (book).' } }
        ] },
        { chu: 'Các bạn nghe cô đọc.', tu: 'nghe', dung: 1, en: 'Listen to me read.', tranh: [
          { bieu: '🗣️', ten: 'nói', loi: 'nghe', goiY: { vi: 'Nghe lại: “nghe” – giọng đều.', en: 'Listen again: “nghe”, level voice.' } },
          { bieu: '👂', ten: 'nghe' },
          { bieu: '✍️', ten: 'viết', loi: 'nghe', goiY: { vi: 'Nghe lại: các bạn nghe, cô đọc.', en: 'Listen again: you listen, the teacher reads.' } }
        ] },
        { chu: 'Các bạn viết vào vở.', tu: 'viết', dung: 2, en: 'Write in your notebooks.', tranh: [
          { bieu: '📖', ten: 'đọc', loi: 'nghe', goiY: { vi: 'Nghe lại: “viết” – giọng đi lên, ngắn.', en: 'Listen again: “viết”, short and rising.' } },
          { bieu: '👂', ten: 'nghe', loi: 'nghe', goiY: { vi: 'Nghe lại: có “vở” (notebook).', en: 'Listen again: there is “vở” (notebook).' } },
          { bieu: '✍️', ten: 'viết' }
        ] },
        { chu: 'Em hiểu rồi ạ.', tu: 'hiểu rồi', dung: 0, en: 'I understand now (polite).', tranh: [
          { bieu: '💡', ten: 'hiểu rồi' },
          { bieu: '🤔', ten: 'không hiểu', loi: 'nghe', goiY: { vi: 'Nghe lại: không có “không”.', en: 'Listen again: there is no “không”.' } },
          { bieu: '🐢', ten: 'nói chậm lại', loi: 'nghe', goiY: { vi: 'Nghe lại: có “hiểu”.', en: 'Listen again: there is “hiểu” (understand).' } }
        ] }
      ] },
    // Trò 2: điền từ – câu trong lớp, ôn ạ, gì
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { bieu: '👩‍🏫', boiCanh: { vi: 'Cô giáo nói nhanh quá.', en: 'The teacher is speaking too fast.' },
          truoc: 'Xin cô nói', sau: 'lại ạ.', chon: ['chậm', 'nhanh', 'to'], dung: 0, en: 'Could you speak more slowly, please?',
          goiY: [ null,
            { vi: 'Cô nói nhanh rồi. Bạn muốn cô nói chậm hơn.', en: 'She is already fast. You want her to slow down.' },
            { vi: '“to” đi với “lên”: nói to lên. Ở đây cần “chậm lại”.', en: '“to” goes with “lên”: nói to lên. Here we need “chậm lại”.' }
          ] },
        { truoc: '“Thank you” tiếng Việt là', sau: 'ạ?', chon: ['gì', 'ai', 'đâu'], dung: 0, en: 'What is “thank you” in Vietnamese?',
          goiY: [ null,
            { vi: '“ai” hỏi người. Hỏi từ: “là gì?”.', en: '“ai” asks who. To ask for a word: “là gì?”.' },
            { vi: '“đâu” hỏi nơi chốn. Hỏi từ: “là gì?”.', en: '“đâu” asks where. To ask for a word: “là gì?”.' }
          ] },
        { truoc: 'Xin lỗi cô, em không', sau: 'ạ.', chon: ['hiểu', 'là', 'gì'], dung: 0, en: 'Sorry, I don’t understand.',
          goiY: [ null,
            { vi: '“không là” không đúng. Ở đây cần động từ: không hiểu.', en: '“không là” is wrong. We need a verb here: không hiểu.' },
            { vi: '“gì” dùng để hỏi. Ở đây: em không hiểu.', en: '“gì” is for asking. Here: em không hiểu.' }
          ] },
        { truoc: 'Cô ơi, “ăn” tiếng Anh là gì', sau: '?', chon: ['ạ', 'à', 'ai'], dung: 0, en: 'Excuse me, what is “ăn” in English?',
          goiY: [ null,
            { vi: '“à” dùng khi đã đoán. Hỏi cô lễ phép: “… là gì ạ?”.', en: '“à” is for checking a guess. To ask politely: “… là gì ạ?”.' },
            { vi: '“ai” là từ hỏi người. Cuối câu hỏi lễ phép là “ạ”.', en: '“ai” asks who. A polite question ends with “ạ”.' }
          ] },
        { truoc: 'Xin cô nhắc', sau: 'ạ.', chon: ['lại', 'gì', 'chậm'], dung: 0, en: 'Could you repeat that, please?',
          goiY: [ null,
            { vi: '“nhắc gì” là hỏi. Muốn cô nói lại: “nhắc lại”.', en: '“nhắc gì” is a question. To ask her to say it again: “nhắc lại”.' },
            { vi: '“chậm” đi với “nói … lại”. Ở đây: nhắc lại.', en: '“chậm” goes with “nói … lại”. Here: nhắc lại.' }
          ] },
        { truoc: '– Các bạn hiểu không? –', sau: ', em hiểu rồi ạ.', chon: ['Dạ', 'Không', 'Gì'], dung: 0, en: '– Do you understand? – Yes, I understand (polite).',
          goiY: [ null,
            { vi: 'Câu sau nói “em hiểu rồi”, nên trả lời “Dạ”.', en: 'The reply says “em hiểu rồi”, so answer “Dạ”.' },
            { vi: '“Gì” là từ hỏi. Trả lời lễ phép: “Dạ”.', en: '“Gì” is a question word. A polite yes is “Dạ”.' }
          ] },
        { truoc: 'Cô ơi, chữ này đọc thế', sau: 'ạ?', chon: ['nào', 'gì', 'đâu'], dung: 0, en: 'Excuse me, how do you read this word?',
          goiY: [ null,
            { vi: 'Hỏi cách làm: “thế nào?”.', en: 'To ask how: “thế nào?”.' },
            { vi: '“đâu” hỏi nơi chốn. Hỏi cách đọc: “thế nào?”.', en: '“đâu” asks where. To ask how to read: “thế nào?”.' }
          ] }
      ] },
    // Trò 3: xếp câu – câu trong lớp học
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (Xin cô, Em, từ đang hỏi), dt (nói chậm lại, nhắc lại, không hiểu, đọc…), a (ạ), hoi (là gì ạ?, thế nào ạ?)
      luot: [
        { manh: [['Xin cô', 'chu'], ['nói chậm lại', 'dt'], ['ạ.', 'a']], tron: [2, 0, 1], en: 'Could you speak more slowly, please?' },
        { manh: [['Em', 'chu'], ['không hiểu', 'dt'], ['ạ.', 'a']], tron: [1, 2, 0], en: 'I don’t understand (polite).' },
        { manh: [['“Bàn”', 'chu'], ['tiếng Anh', 'dt'], ['là gì ạ?', 'hoi']], tron: [2, 0, 1], en: 'What is “bàn” in English?' },
        { manh: [['Xin cô', 'chu'], ['nhắc lại', 'dt'], ['ạ.', 'a']], tron: [1, 2, 0], en: 'Could you repeat that, please?' },
        { manh: [['Chữ này', 'chu'], ['đọc', 'dt'], ['thế nào ạ?', 'hoi']], tron: [2, 0, 1], en: 'How do you read this word?' },
        { manh: [['Em', 'chu'], ['hiểu rồi', 'dt'], ['ạ.', 'a']], tron: [2, 1, 0], en: 'I understand now (polite).' }
      ],
      goiY: {
        '>a': { vi: '“ạ” đứng cuối câu.', en: '“ạ” goes at the end.' },
        '>hoi': { vi: 'Phần hỏi (là gì ạ?, thế nào ạ?) đứng cuối câu.', en: 'The question part (là gì ạ?, thế nào ạ?) goes at the end.' },
        'chu': { vi: 'Câu bắt đầu bằng “Xin cô”, “Em” hoặc từ bạn hỏi.', en: 'Start with “Xin cô”, “Em” or the word you are asking about.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  // Đoạn nghe: lời cô giáo đầu giờ học (nói chậm). Khoảng 110 tiếng.
  doanNghe: {
    bieu: '👩‍🏫', kieu: { vi: 'Lời cô giáo', en: 'The teacher speaking' },
    tinhHuong: { vi: 'Đầu giờ học, cô giáo dặn cả lớp.', en: 'At the start of the lesson, the teacher gives the class instructions.' },
    cau: [
      'Chào các bạn.',
      'Bây giờ chúng ta học bài mới.',
      'Các bạn mở sách, trang mười hai.',
      'Các bạn nghe cô đọc.',
      'Cô đọc chậm, các bạn đọc theo cô.',
      'Các bạn không hiểu thì hỏi cô.',
      'Các bạn có thể nói: Xin cô nói chậm lại ạ.',
      'Hoặc: Xin cô nhắc lại ạ.',
      'Có từ mới, các bạn hỏi: Từ này nghĩa là gì ạ?',
      'Sau đó, các bạn viết năm câu vào vở.',
      'Cuối giờ, chúng ta nghỉ mười phút.',
      'Bây giờ, chúng ta bắt đầu nhé.'
    ],
    dich: [
      'Hello, everyone.',
      'Now we’ll start a new lesson.',
      'Open your books at page twelve.',
      'Listen to me read.',
      'I’ll read slowly; you read after me.',
      'If you don’t understand, ask me.',
      'You can say: Could you speak more slowly, please?',
      'Or: Could you repeat that, please?',
      'When there’s a new word, ask: What does this word mean?',
      'After that, write five sentences in your notebook.',
      'At the end of the lesson, we’ll have a ten-minute break.',
      'Now, let’s begin.'
    ],
    hoi: [
      { hoi: 'Các bạn mở sách trang nào?', en: 'Which page do you open the book at?', chon: ['Trang 2', 'Trang 12', 'Trang 20'], chonEn: ['Page 2', 'Page 12', 'Page 20'], dung: 1 },
      { hoi: 'Muốn cô nói chậm hơn, các bạn nói gì?', en: 'To ask the teacher to slow down, what do you say?', chon: ['Xin cô nhắc lại ạ.', 'Em hiểu rồi ạ.', 'Xin cô nói chậm lại ạ.'], chonEn: ['Could you repeat that, please?', 'I understand now.', 'Could you speak more slowly, please?'], dung: 2 },
      { hoi: 'Các bạn viết gì vào vở?', en: 'What do you write in your notebook?', chon: ['Năm câu', 'Mười câu', 'Một từ mới'], chonEn: ['Five sentences', 'Ten sentences', 'One new word'], dung: 0 },
      { hoi: 'Cuối giờ, cả lớp làm gì?', en: 'What does the class do at the end?', chon: ['Đọc sách', 'Nghỉ mười phút', 'Viết vào vở'], chonEn: ['Read the book', 'Have a ten-minute break', 'Write in their notebooks'], dung: 1 }
    ]
  },
  // Nhiệm vụ nói: trong lớp học trực tuyến (ghi âm chỉ trên máy, không gửi, không lưu)
  nhiemVu: {
    loai: 'noi',
    tinhHuong: { vi: 'Trong lớp học trực tuyến, cô giáo nói nhanh. Bạn không hiểu từ “hẹn”. Nói với cô.', en: 'In an online class, the teacher is speaking fast. You don’t understand the word “hẹn”. Tell her.' },
    y: [
      { vi: 'Nói lễ phép: Xin lỗi cô, em không hiểu ạ.', en: 'Say politely: Xin lỗi cô, em không hiểu ạ.' },
      { vi: 'Xin cô nói chậm lại.', en: 'Ask her to speak more slowly.' },
      { vi: 'Hỏi nghĩa từ “hẹn”, rồi cảm ơn cô.', en: 'Ask what “hẹn” means, then thank her.' }
    ],
    cauTruc: { vi: 'Xin cô + nói chậm lại + ạ · “…” nghĩa là gì ạ?', en: 'Xin cô + nói chậm lại + ạ (please speak slowly) · “…” nghĩa là gì ạ? (what does … mean?)' },
    mau: [
      'Xin lỗi cô, em không hiểu ạ.',
      'Xin cô nói chậm lại ạ.',
      '“Hẹn” nghĩa là gì ạ?',
      'Em cảm ơn cô ạ.'
    ],
    mauEn: [
      'Excuse me, I don’t understand.',
      'Could you speak more slowly, please?',
      'What does “hẹn” mean?',
      'Thank you.'
    ]
  },
  // 4. Quà văn hoá
  qua: {
    bieu: '💐', ten: 'Thầy cô trong lớp học Việt',
    dong: [
      { chu: 'Trong lớp, người học gọi thầy giáo là “thầy”, cô giáo là “cô”, và xưng “em”, cả khi đã lớn tuổi.', en: 'In class, learners call a male teacher “thầy” and a female teacher “cô”, and call themselves “em”, even as adults.' },
      { chu: 'Ngày 20 tháng 11 là Ngày Nhà giáo Việt Nam: học trò tặng hoa, chúc thầy cô.', en: '20 November is Vietnamese Teachers’ Day: students give flowers and send good wishes to their teachers.' },
      { chu: 'Em cảm ơn cô ạ.', en: 'Thank you, teacher (polite).', noi: true }
    ]
  },
  // 5. Bài tiếp
  tiep: { href: '../cv-b0-10/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
