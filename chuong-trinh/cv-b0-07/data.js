/* Chương trình CVCEC · Bậc 0 cho người lớn · Bài 7 (cv-b0-07) – Đợt E, theo khuôn bài mẫu cv-b0-01 (CVCEC duyệt 03-12-2026).
   Chủ điểm: quoc-tich (Anh là người Canada à?). Ngữ pháp vui Bậc 0 – trọng tâm: à – hỏi lại cho chắc (np-b0-a-hoi-lai);
   ôn không phải là, từ hỏi. Trò 1 nghe – chọn câu: "à" (giọng đi xuống, câu hỏi lại) khác "ạ" (giọng thấp, nặng, lễ phép).
   Hai miền: "Thế à?" (Bắc) / "Vậy hả?" (Nam). Song ngữ đầy đủ (nutEn). Mọi câu do CVCEC tự soạn; tên người là tên giả. Nhiệm vụ: Nói. */
const BAI_HOC = {
  ma: 'cv-b0-07', bac: 0, so: 7, chuDiem: 'quoc-tich', tuyen: 'nguoi-lon', nutEn: true,
  nhan: { vi: 'Bậc 0 cho người lớn · Bài 7', en: 'Level 0 for adults · Lesson 7' },
  ten: 'Anh là người Canada à?', tenEn: 'You’re Canadian, right?',
  // 1. Nghe câu mục tiêu (đối chiếu B0 · Nghe 1, B0 · Nói 2, B0 · Nói 3)
  mucTieu: { chu: 'Hôm nay tôi học: hỏi lại cho chắc bằng “à” và cách trả lời.', en: 'Today’s lesson: checking what you think is true with “à”, and how to answer.' },
  kyNang: ['nghe', 'noi', 'doc'],
  // 2. Xem mẫu
  mau: {
    hinhDong: ['Anh', 'là', 'người Canada', 'à?'],
    congThuc: [
      { chu: 'Anh là người Canada' },
      { chu: 'à', nhan: true },
      { chu: '?' }
    ],
    cau: [
      { chu: 'Anh là người Canada à?', en: 'You’re Canadian, right?' },
      { chu: 'Vâng, tôi là người Canada.', en: 'Yes, I am Canadian.' },
      { chu: 'Không, tôi không phải là người Canada. Tôi là người Mỹ.', en: 'No, I’m not Canadian. I’m American.' }
    ],
    tuMoi: [
      { chu: 'à', nhan: { vi: 'cuối câu: hỏi lại điều mình đoán', en: 'at the end: checks what you think is true' } },
      { chu: 'vâng / dạ', nhan: { vi: 'đúng vậy', en: 'yes, that’s right' } },
      { chu: 'không', nhan: { vi: 'không đúng', en: 'no, that’s not right' } },
      { chu: 'thế à?', nhan: { vi: 'khi ngạc nhiên (miền Nam: vậy hả?)', en: 'really? (South: vậy hả?)' } }
    ]
  },
  troChoi: [
    // Trò 1: nghe – chọn câu đúng (à hỏi lại / ạ lễ phép / câu kể)
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn câu đúng.', en: 'Listen, pick the sentence you hear.' },
      luot: [
        { chu: 'Chị là giáo viên à?', tu: 'à', dung: 0, en: 'You’re a teacher, right?', tranh: [
          { bieu: '❓', ten: 'Chị là giáo viên à?' },
          { bieu: '🙏', ten: 'Chị là giáo viên ạ.', loi: 'thanh', goiY: { vi: 'Nghe lại tiếng cuối: giọng đi xuống, câu hỏi – “à”.', en: 'Listen again to the last word: it falls, it’s a question – “à”.' } },
          { bieu: '💬', ten: 'Chị là giáo viên.', loi: 'nghe', goiY: { vi: 'Nghe lại: cuối câu còn một tiếng nữa.', en: 'Listen again: there is one more word at the end.' } }
        ] },
        { chu: 'Bà ấy là bác sĩ ạ.', tu: 'ạ', dung: 1, en: 'She is a doctor (polite).', tranh: [
          { bieu: '❓', ten: 'Bà ấy là bác sĩ à?', loi: 'thanh', goiY: { vi: 'Nghe lại tiếng cuối: giọng thấp, ngắn, nặng – “ạ”.', en: 'Listen again to the last word: short, low and heavy – “ạ”.' } },
          { bieu: '🙏', ten: 'Bà ấy là bác sĩ ạ.' },
          { bieu: '💬', ten: 'Bà ấy là bác sĩ.', loi: 'nghe', goiY: { vi: 'Nghe lại: cuối câu còn một tiếng nữa.', en: 'Listen again: there is one more word at the end.' } }
        ] },
        { chu: 'Anh là người Úc à?', tu: 'à', dung: 2, en: 'You’re Australian, right?', tranh: [
          { bieu: '💬', ten: 'Anh là người Úc.', loi: 'nghe', goiY: { vi: 'Nghe lại: cuối câu còn “à” – câu hỏi.', en: 'Listen again: there is “à” at the end – a question.' } },
          { bieu: '🙏', ten: 'Anh là người Úc ạ.', loi: 'thanh', goiY: { vi: 'Nghe lại tiếng cuối: giọng đi xuống, không nặng.', en: 'Listen again to the last word: it falls, it isn’t heavy.' } },
          { bieu: '❓', ten: 'Anh là người Úc à?' }
        ] },
        { chu: 'Em là sinh viên.', tu: 'sinh viên', dung: 0, en: 'I am a student.', tranh: [
          { bieu: '💬', ten: 'Em là sinh viên.' },
          { bieu: '❓', ten: 'Em là sinh viên à?', loi: 'nghe', goiY: { vi: 'Nghe lại: câu dừng ở “sinh viên”, không có “à”.', en: 'Listen again: the sentence ends at “sinh viên”, no “à”.' } },
          { bieu: '🙏', ten: 'Em là sinh viên ạ.', loi: 'nghe', goiY: { vi: 'Nghe lại: câu dừng ở “sinh viên”, không có “ạ”.', en: 'Listen again: the sentence ends at “sinh viên”, no “ạ”.' } }
        ] },
        { chu: 'Đây là anh Nam à?', tu: 'à', dung: 1, en: 'This is Nam, right?', tranh: [
          { bieu: '🙏', ten: 'Đây là anh Nam ạ.', loi: 'thanh', goiY: { vi: 'Nghe lại tiếng cuối: giọng đi xuống – câu hỏi lại.', en: 'Listen again to the last word: it falls – a checking question.' } },
          { bieu: '❓', ten: 'Đây là anh Nam à?' },
          { bieu: '💬', ten: 'Đây là anh Nam.', loi: 'nghe', goiY: { vi: 'Nghe lại: cuối câu còn một tiếng nữa.', en: 'Listen again: there is one more word at the end.' } }
        ] },
        { chu: 'Chị sống ở Huế à?', tu: 'à', dung: 0, en: 'You live in Huế, right?', tranh: [
          { bieu: '❓', ten: 'Chị sống ở Huế à?' },
          { bieu: '💬', ten: 'Chị sống ở Huế.', loi: 'nghe', goiY: { vi: 'Nghe lại: cuối câu còn “à” – câu hỏi.', en: 'Listen again: there is “à” at the end – a question.' } },
          { bieu: '🙏', ten: 'Chị sống ở Huế ạ.', loi: 'thanh', goiY: { vi: 'Nghe lại tiếng cuối: giọng đi xuống, không nặng.', en: 'Listen again to the last word: it falls, it isn’t heavy.' } }
        ] },
        { chu: 'Thế à?', tu: 'thế à', dung: 2, en: 'Really?', tranh: [
          { bieu: '🙏', ten: 'Thế ạ.', loi: 'thanh', goiY: { vi: 'Nghe lại tiếng cuối: giọng đi xuống – “à”.', en: 'Listen again to the last word: it falls – “à”.' } },
          { bieu: '👋', ten: 'Chào anh.', loi: 'nghe', goiY: { vi: 'Nghe lại: tiếng đầu là “thế”.', en: 'Listen again: the first word is “thế”.' } },
          { bieu: '😮', ten: 'Thế à?' }
        ] }
      ] },
    // Trò 2: điền từ – à / ạ, trả lời câu hỏi lại, thế à, ôn từ hỏi
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: '– Anh là người Canada', sau: '? – Vâng, tôi là người Canada.', chon: ['à', 'ạ', 'gì'], dung: 0, en: '– You’re Canadian, right? – Yes, I am Canadian.',
          goiY: [ null,
            { vi: '“ạ” là lời lễ phép, không hỏi. Hỏi lại cho chắc: “à?”.', en: '“ạ” is polite, not a question. To check: “à?”.' },
            { vi: '“gì” hỏi điều chưa biết. Bạn đã đoán, nên hỏi lại: “à?”.', en: '“gì” asks about something unknown. You already guess, so check with “à?”.' }
          ] },
        { truoc: '– Chị là bác sĩ à? –', sau: ', tôi không phải là bác sĩ. Tôi là y tá.', chon: ['Không', 'Vâng', 'Thế à'], dung: 0, en: '– You’re a doctor, right? – No, I’m not a doctor. I’m a nurse.',
          goiY: [ null,
            { vi: '“Vâng” là đúng vậy. Chị ấy nói “không phải là”, nên trả lời “Không”.', en: '“Vâng” means yes. She says “không phải là”, so answer “Không”.' },
            { vi: '“Thế à?” là khi ngạc nhiên. Ở đây trả lời “Không”.', en: '“Thế à?” shows surprise. Here the answer is “Không”.' }
          ] },
        { truoc: '– Em là sinh viên à? –', sau: ', em là sinh viên ạ.', chon: ['Dạ', 'Không', 'Ai'], dung: 0, en: '– You’re a student, right? – Yes, I am (polite).',
          goiY: [ null,
            { vi: 'Câu sau nói “em là sinh viên”, nên trả lời đúng: “Dạ”.', en: 'The answer says “em là sinh viên”, so reply yes: “Dạ”.' },
            { vi: '“Ai” là từ hỏi. Trả lời lễ phép: “Dạ”.', en: '“Ai” is a question word. A polite yes is “Dạ”.' }
          ] },
        { truoc: '– Tôi là người Việt Nam. –', sau: '? Tôi cũng là người Việt Nam!', chon: ['Thế à', 'Xin lỗi', 'Tạm biệt'], dung: 0, en: '– I am Vietnamese. – Really? I’m Vietnamese too!',
          goiY: [ null,
            { vi: '“Xin lỗi” là sorry. Khi ngạc nhiên, nói “Thế à?”.', en: '“Xin lỗi” is sorry. To show surprise, say “Thế à?”.' },
            { vi: '“Tạm biệt” là goodbye. Khi ngạc nhiên, nói “Thế à?”.', en: '“Tạm biệt” is goodbye. To show surprise, say “Thế à?”.' }
          ] },
        { truoc: '– Đây là chị Lan', sau: '? – Không, đây là chị Hoa.', chon: ['à', 'ạ', 'đâu'], dung: 0, en: '– This is Lan, right? – No, this is Hoa.',
          goiY: [ null,
            { vi: '“ạ” là lời lễ phép. Hỏi lại cho chắc: “à?”.', en: '“ạ” is polite. To check: “à?”.' },
            { vi: '“đâu” hỏi nơi chốn. Hỏi lại cho chắc: “à?”.', en: '“đâu” asks where. To check: “à?”.' }
          ] },
        { truoc: '– Chị là người Hàn Quốc à? – Không, tôi là người', sau: '.', chon: ['Hàn Quốc', 'Nhật', 'Hàn'], dung: 1, en: '– You’re Korean, right? – No, I’m Japanese.',
          goiY: [
            { vi: 'Chị ấy nói “Không”, nên không phải người Hàn Quốc.', en: 'She says “Không”, so she isn’t Korean.' }, null,
            { vi: '“Hàn” cũng là Hàn Quốc. Chị ấy nói “Không”.', en: '“Hàn” also means Korea. She says “Không”.' }
          ] },
        { truoc: '– Anh sống ở', sau: '? – Tôi sống ở Đà Lạt.', chon: ['đâu', 'à', 'ai'], dung: 0, en: '– Where do you live? – I live in Đà Lạt.',
          goiY: [ null,
            { vi: 'Bạn chưa biết nơi ở, nên hỏi “ở đâu?”. “à” dùng khi đã đoán.', en: 'You don’t know the place, so ask “ở đâu?”. “à” is for when you already guess.' },
            { vi: '“ai” hỏi người. Hỏi nơi chốn: “ở đâu?”.', en: '“ai” asks who. For a place: “ở đâu?”.' }
          ] }
      ] },
    // Trò 3: xếp câu – câu hỏi lại với "à", câu trả lời
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (người), dt (là…, sống ở…), a (à?), tl (Vâng, Không, Thế à?), noi (thông tin)
      luot: [
        { manh: [['Anh', 'chu'], ['là người Canada', 'dt'], ['à?', 'a']], tron: [2, 0, 1], en: 'You’re Canadian, right?' },
        { manh: [['Chị', 'chu'], ['là giáo viên', 'dt'], ['à?', 'a']], tron: [1, 2, 0], en: 'You’re a teacher, right?' },
        { manh: [['Vâng,', 'tl'], ['tôi', 'chu'], ['là người Canada.', 'dt']], tron: [2, 0, 1], en: 'Yes, I am Canadian.' },
        { manh: [['Không,', 'tl'], ['tôi', 'chu'], ['là người Mỹ.', 'dt']], tron: [1, 2, 0], en: 'No, I am American.' },
        { manh: [['Đây là', 'dt'], ['chị Hoa', 'noi'], ['à?', 'a']], tron: [2, 1, 0], en: 'This is Hoa, right?' },
        { manh: [['Thế à?', 'tl'], ['Tôi cũng', 'chu'], ['là người Úc.', 'dt']], tron: [2, 0, 1], en: 'Really? I’m Australian too.' },
        { manh: [['Chị ấy', 'chu'], ['sống ở Huế', 'dt'], ['à?', 'a']], tron: [1, 2, 0], en: 'She lives in Huế, right?' }
      ],
      goiY: {
        '>a': { vi: '“à” đứng cuối câu hỏi lại.', en: '“à” goes at the end of the checking question.' },
        '>tl': { vi: 'Câu trả lời bắt đầu bằng “Vâng”, “Không” hoặc “Thế à?”.', en: 'The reply starts with “Vâng”, “Không” or “Thế à?”.' },
        'dt>noi': { vi: '“Đây là” đứng trước tên người.', en: '“Đây là” comes before the name.' },
        'chu': { vi: 'Câu bắt đầu bằng người: Anh, Chị, Tôi…', en: 'Start with the person: Anh, Chị, Tôi…' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  // Đoạn nghe: Lan gặp một người mới ở bữa tiệc công ty (kể lại, nói chậm). Khoảng 100 tiếng.
  doanNghe: {
    bieu: '🎉', kieu: { vi: 'Hội thoại ở bữa tiệc', en: 'A conversation at a party' },
    tinhHuong: { vi: 'Ở bữa tiệc cuối năm của công ty, chị Lan gặp một người mới.', en: 'At the company’s year-end party, Lan meets someone new.' },
    cau: [
      'Ở bữa tiệc của công ty, Lan gặp một người mới.',
      'Lan hỏi: Anh tên là gì ạ?',
      'Anh ấy nói: Tôi tên là David.',
      'Lan hỏi: Anh là người Mỹ à?',
      'David nói: Không, tôi không phải là người Mỹ.',
      'Tôi là người Canada.',
      'Lan nói: Thế à? Chị gái tôi sống ở Canada.',
      'Anh sống ở Hà Nội à?',
      'David nói: Vâng, tôi sống ở Hà Nội.',
      'Tôi là giáo viên tiếng Anh.',
      'Lan nói: Rất vui được gặp anh.',
      'David nói: Tôi cũng rất vui được gặp chị.'
    ],
    dich: [
      'At the company party, Lan meets someone new.',
      'Lan asks: What is your name?',
      'He says: My name is David.',
      'Lan asks: You’re American, right?',
      'David says: No, I’m not American.',
      'I’m Canadian.',
      'Lan says: Really? My older sister lives in Canada.',
      'You live in Hanoi, right?',
      'David says: Yes, I live in Hanoi.',
      'I’m an English teacher.',
      'Lan says: Nice to meet you.',
      'David says: Nice to meet you too.'
    ],
    hoi: [
      { hoi: 'David là người nước nào?', en: 'Where is David from?', chon: ['Mỹ', 'Canada', 'Anh'], chonEn: ['The USA', 'Canada', 'England'], dung: 1 },
      { hoi: 'Lan đoán David là người nước nào?', en: 'Where does Lan guess David is from?', chon: ['Mỹ', 'Canada', 'Úc'], chonEn: ['The USA', 'Canada', 'Australia'], dung: 0 },
      { hoi: 'Ai sống ở Canada?', en: 'Who lives in Canada?', chon: ['David', 'Lan', 'Chị gái của Lan'], chonEn: ['David', 'Lan', 'Lan’s older sister'], dung: 2 },
      { hoi: 'David làm nghề gì?', en: 'What does David do?', chon: ['Giáo viên tiếng Anh', 'Kỹ sư', 'Bác sĩ'], chonEn: ['English teacher', 'Engineer', 'Doctor'], dung: 0 }
    ]
  },
  // Nhiệm vụ nói: hỏi lại cho chắc ở buổi họp (ghi âm chỉ trên máy, không gửi, không lưu)
  nhiemVu: {
    loai: 'noi',
    tinhHuong: { vi: 'Ở buổi họp, bạn gặp anh Hải. Bạn nghĩ anh ấy là người Đà Nẵng và là kỹ sư. Hỏi lại cho chắc bằng “à”, rồi nói một câu về bạn.', en: 'At a meeting you meet Hải. You think he is from Đà Nẵng and is an engineer. Check with “à”, then say one thing about yourself.' },
    y: [
      { vi: 'Hỏi lại quê: Anh là người Đà Nẵng à?', en: 'Check where he’s from: Anh là người Đà Nẵng à?' },
      { vi: 'Hỏi lại nghề: Anh là kỹ sư à?', en: 'Check his job: Anh là kỹ sư à?' },
      { vi: 'Nói “Thế à?” và một câu về bạn.', en: 'Say “Thế à?” and one sentence about yourself.' }
    ],
    cauTruc: { vi: '… à? · Thế à? Tôi cũng…', en: '… à? (… right?) · Thế à? Tôi cũng… (Really? I’m also…)' },
    mau: [
      'Anh là người Đà Nẵng à?',
      'Anh là kỹ sư à?',
      'Thế à? Tôi cũng là kỹ sư.',
      'Rất vui được gặp anh.'
    ],
    mauEn: [
      'You’re from Đà Nẵng, right?',
      'You’re an engineer, right?',
      'Really? I’m an engineer too.',
      'Nice to meet you.'
    ]
  },
  // 4. Quà văn hoá
  qua: {
    bieu: '😮', ten: 'Hỏi lại cho chắc',
    dong: [
      { chu: 'Người Việt hay hỏi lại bằng “à” khi đã đoán được: Anh là người Canada à?', en: 'Vietnamese people often check with “à” when they already have a guess: Anh là người Canada à?' },
      { chu: 'Khi ngạc nhiên, người miền Bắc nói “Thế à?”, người miền Nam nói “Vậy hả?”.', en: 'To show surprise, people in the North say “Thế à?”, in the South “Vậy hả?”.' },
      { chu: 'Thế à? Tôi cũng là người Canada.', en: 'Really? I’m Canadian too.', noi: true }
    ]
  },
  // 5. Bài tiếp
  tiep: { href: '../cv-b0-08/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
