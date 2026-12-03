/* Chương trình CVCEC · Bậc 0 cho người lớn · Bài 1 (cv-b0-01) – BÀI MẪU, chờ CVCEC duyệt (Đợt D, 03-12-2026).
   Tuyến "Bậc 0–1 cho người lớn" (CHUONG-TRINH-CVCEC.md): tình huống đời sống, công việc; lựa chọn khác cho Quyển 1–2.
   Chủ điểm: chao-hoi (Chào hỏi, lời lễ phép). Ngữ pháp vui Bậc 0: là (Tôi tên là…) · xưng hô theo quan hệ · ạ (lễ phép).
   Bậc 0 làm quen chữ và thanh: trò 1 nghe – chọn tiếng đúng (6 thanh, dấu thanh hiện trên chữ "a" làm tranh).
   Cách đọc đưa bằng âm thanh (nút loa) và lời tả giọng (lên, xuống…); không IPA, không ghi cách đọc dưới chữ (quy tắc 5).
   Song ngữ đầy đủ: mỗi lượt có nghĩa tiếng Anh (en), đoạn nghe có dich, câu hỏi có chonEn, câu mẫu nói có mauEn; nutEn = true.
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách). Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'cv-b0-01', bac: 0, so: 1, chuDiem: 'chao-hoi', tuyen: 'nguoi-lon', mau_cho_duyet: true, nutEn: true,
  nhan: { vi: 'Bậc 0 cho người lớn · Bài 1 (bài mẫu)', en: 'Level 0 for adults · Lesson 1 (sample)' },
  ten: 'Xin chào, tôi là…', tenEn: 'Hello, I’m…',
  // 1. Nghe câu mục tiêu (đối chiếu B0 · Nói 2, B0 · Nói 3, B0 · Nghe 1)
  mucTieu: { chu: 'Tôi chào hỏi lễ phép và nói được tên của tôi.', en: 'I can greet people politely and say my name.' },
  kyNang: ['nghe', 'noi', 'doc'],
  // 2. Xem mẫu
  mau: {
    hinhDong: ['Chào', 'chị', 'ạ.'],
    congThuc: [
      { chu: 'Chào' },
      { chu: 'anh · chị · em · bác', nhan: true },
      { chu: 'ạ' }
    ],
    cau: [
      { chu: 'Chào chị ạ.', en: 'Hello (to a woman a little older than you) – polite.' },
      { chu: 'Tôi tên là Minh.', en: 'My name is Minh.' },
      { chu: 'Rất vui được gặp anh.', en: 'Nice to meet you (to a man).' }
    ],
    tuMoi: [
      { chu: 'anh', nhan: { vi: 'nam, lớn hơn bạn một chút', en: 'a man a little older than you' } },
      { chu: 'chị', nhan: { vi: 'nữ, lớn hơn bạn một chút', en: 'a woman a little older than you' } },
      { chu: 'em', nhan: { vi: 'người nhỏ tuổi hơn', en: 'someone younger' } },
      { chu: 'bác', nhan: { vi: 'người lớn tuổi hơn bố mẹ', en: 'someone older than your parents' } }
    ]
  },
  troChoi: [
    // Trò 1: nghe – chọn tiếng đúng (làm quen 6 thanh). Tranh = dấu thanh trên chữ "a".
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn tiếng đúng.', en: 'Listen, pick the word you hear.' },
      luot: [
        { chu: 'chào', tu: 'chào', dung: 1, en: 'chào = hello', tranh: [
          { bieu: 'a', ten: 'chao', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng đi xuống, thấp (thanh huyền).', en: 'Listen again: the voice falls low (huyền tone).' } },
          { bieu: 'à', ten: 'chào' },
          { bieu: 'á', ten: 'cháo', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng đi xuống, không đi lên.', en: 'Listen again: the voice goes down, not up.' } }
        ] },
        { chu: 'anh', tu: 'anh', dung: 0, en: 'anh = you (to a man a little older)', tranh: [
          { bieu: 'a', ten: 'anh' },
          { bieu: 'á', ten: 'ánh', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng đều, không lên (thanh ngang).', en: 'Listen again: the voice stays level (no tone mark).' } },
          { bieu: 'ả', ten: 'ảnh', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng đều, không xuống rồi lên.', en: 'Listen again: the voice is level, it doesn’t dip.' } }
        ] },
        { chu: 'chị', tu: 'chị', dung: 2, en: 'chị = you (to a woman a little older)', tranh: [
          { bieu: 'a', ten: 'chi', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng thấp, ngắn, nặng (thanh nặng).', en: 'Listen again: short, low and heavy (nặng tone).' } },
          { bieu: 'à', ten: 'chì', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng ngắn, dừng gấp.', en: 'Listen again: it is short and stops sharply.' } },
          { bieu: 'ạ', ten: 'chị' }
        ] },
        { chu: 'ạ', tu: 'ạ', dung: 2, en: 'ạ = a polite word at the end of a sentence', tranh: [
          { bieu: 'a', ten: 'a', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng thấp, ngắn, nặng.', en: 'Listen again: short, low and heavy.' } },
          { bieu: 'à', ten: 'à', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng ngắn hơn, dừng gấp.', en: 'Listen again: shorter, with a sharp stop.' } },
          { bieu: 'ạ', ten: 'ạ' }
        ] },
        { chu: 'là', tu: 'là', dung: 1, en: 'là = to be (Tôi là… = I am…)', tranh: [
          { bieu: 'a', ten: 'la', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng đi xuống (thanh huyền).', en: 'Listen again: the voice falls (huyền tone).' } },
          { bieu: 'à', ten: 'là' },
          { bieu: 'á', ten: 'lá', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng đi xuống, không đi lên.', en: 'Listen again: the voice goes down, not up.' } }
        ] },
        { chu: 'bạn', tu: 'bạn', dung: 1, en: 'bạn = friend; you (to someone your age)', tranh: [
          { bieu: 'a', ten: 'ban', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng thấp, ngắn, nặng (thanh nặng).', en: 'Listen again: short, low and heavy (nặng tone).' } },
          { bieu: 'ạ', ten: 'bạn' },
          { bieu: 'á', ten: 'bán', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng đi xuống, nặng, không đi lên.', en: 'Listen again: low and heavy, not rising.' } }
        ] },
        { chu: 'khoẻ', tu: 'khoẻ', dung: 0, en: 'khoẻ = well, healthy', tranh: [
          { bieu: 'ả', ten: 'khoẻ' },
          { bieu: 'a', ten: 'khoe', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng xuống rồi lên (thanh hỏi).', en: 'Listen again: the voice dips, then rises (hỏi tone).' } },
          { bieu: 'á', ten: 'khoé', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng xuống trước rồi mới lên.', en: 'Listen again: it dips first, then rises.' } }
        ] }
      ] },
    // Trò 2: điền từ – xưng hô theo người nghe, "ạ", "tên là", "gì"
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { bieu: '👵', boiCanh: { vi: 'Bạn gặp một bà cụ.', en: 'You meet an elderly woman.' },
          truoc: 'Cháu chào', sau: 'ạ.', chon: ['bà', 'em', 'bạn'], dung: 0, en: 'Hello, madam (polite).',
          goiY: [ null,
            { vi: '“Em” dùng cho người nhỏ tuổi hơn bạn.', en: '“Em” is for someone younger than you.' },
            { vi: '“Bạn” dùng cho người bằng tuổi.', en: '“Bạn” is for someone your age.' }
          ] },
        { bieu: '👨', boiCanh: { vi: 'Một đồng nghiệp nam, lớn hơn bạn vài tuổi.', en: 'A male colleague a few years older than you.' },
          truoc: 'Em chào', sau: 'ạ.', chon: ['bà', 'anh', 'cháu'], dung: 1, en: 'Hello (to an older male colleague) – polite.',
          goiY: [
            { vi: '“Bà” dùng cho phụ nữ lớn tuổi.', en: '“Bà” is for an elderly woman.' }, null,
            { vi: '“Cháu” là người nhỏ tuổi, như con cháu.', en: '“Cháu” is for a child or someone much younger.' }
          ] },
        { bieu: '👩', boiCanh: { vi: 'Một đồng nghiệp nữ, lớn hơn bạn vài tuổi.', en: 'A female colleague a few years older than you.' },
          truoc: 'Em chào', sau: 'ạ.', chon: ['anh', 'ông', 'chị'], dung: 2, en: 'Hello (to an older female colleague) – polite.',
          goiY: [
            { vi: '“Anh” dùng cho nam.', en: '“Anh” is for a man.' },
            { vi: '“Ông” dùng cho đàn ông lớn tuổi.', en: '“Ông” is for an elderly man.' }, null
          ] },
        { bieu: '🧑', boiCanh: { vi: 'Một người bạn cùng lớp, bằng tuổi bạn.', en: 'A classmate the same age as you.' },
          truoc: 'Chào', sau: '! Bạn khoẻ không?', chon: ['bác', 'bạn', 'cô'], dung: 1, en: 'Hi! How are you?',
          goiY: [
            { vi: '“Bác” dùng cho người lớn tuổi hơn bố mẹ.', en: '“Bác” is for someone older than your parents.' }, null,
            { vi: '“Cô” dùng cho cô giáo hoặc phụ nữ lớn tuổi hơn.', en: '“Cô” is for a female teacher or an older woman.' }
          ] },
        { bieu: '👴', boiCanh: { vi: 'Ông cụ hàng xóm cho bạn quả cam.', en: 'Your elderly neighbour gives you an orange.' },
          truoc: 'Cháu cảm ơn ông', sau: '.', chon: ['ạ', 'à', 'nhé'], dung: 0, en: 'Thank you, sir (polite).',
          goiY: [ null,
            { vi: '“à” dùng để hỏi lại. Lời lễ phép là “ạ”.', en: '“à” is for checking something. The polite word is “ạ”.' },
            { vi: '“nhé” là lời đề nghị, rủ (Bậc 1). Lời lễ phép là “ạ”.', en: '“nhé” makes a suggestion (Level 1). The polite word is “ạ”.' }
          ] },
        { truoc: 'Tôi tên', sau: 'Anna. Tôi là người Canada.', chon: ['là', 'gì', 'ạ'], dung: 0, en: 'My name is Anna. I am Canadian.',
          goiY: [ null,
            { vi: '“gì” dùng để hỏi.', en: '“gì” is for asking (what?).' },
            { vi: '“ạ” đứng cuối câu.', en: '“ạ” goes at the end of a sentence.' }
          ] },
        { truoc: '– Anh tên là', sau: '? – Tôi tên là Minh.', chon: ['gì', 'ai', 'đâu'], dung: 0, en: '– What is your name? – My name is Minh.',
          goiY: [ null,
            { vi: 'Hỏi tên: “tên là gì?”.', en: 'To ask a name: “tên là gì?”.' },
            { vi: '“đâu” hỏi nơi chốn. Hỏi tên: “tên là gì?”.', en: '“đâu” asks where. To ask a name: “tên là gì?”.' }
          ] }
      ] },
    // Trò 3: xếp câu – câu chào, giới thiệu
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (người nói), chao (chào, cảm ơn), xh (người nghe: anh, chị, bác…), a (ạ), la (là, tên là), ten (tên, nước), hoi (gì?)
      luot: [
        { manh: [['Chào', 'chao'], ['chị', 'xh'], ['ạ.', 'a']], tron: [2, 0, 1], en: 'Hello (polite, to a woman).' },
        { manh: [['Tôi', 'chu'], ['tên là', 'la'], ['Minh.', 'ten']], tron: [1, 2, 0], en: 'My name is Minh.' },
        { manh: [['Em', 'chu'], ['chào', 'chao'], ['anh', 'xh'], ['ạ.', 'a']], tron: [3, 1, 0, 2], en: 'Hello (polite, to an older man).' },
        { manh: [['Tôi', 'chu'], ['là', 'la'], ['người Canada.', 'ten']], tron: [2, 0, 1], en: 'I am Canadian.' },
        { manh: [['Rất vui', 'chao'], ['được gặp', 'gap'], ['chị.', 'xh']], tron: [1, 2, 0], en: 'Nice to meet you.' },
        { manh: [['Cháu', 'chu'], ['cảm ơn', 'chao'], ['bác', 'xh'], ['ạ.', 'a']], tron: [2, 3, 0, 1], en: 'Thank you (polite, to an older person).' },
        { manh: [['Anh', 'chu'], ['tên là', 'la'], ['gì?', 'hoi']], tron: [2, 0, 1], en: 'What is your name?' }
      ],
      goiY: {
        '>a': { vi: '“ạ” đứng cuối câu.', en: '“ạ” goes at the end.' },
        'chao>xh': { vi: 'Chào trước, rồi gọi người nghe: Chào chị.', en: 'Greet first, then the person: Chào chị.' },
        'xh>a': { vi: '“ạ” đứng cuối câu.', en: '“ạ” goes at the end.' },
        'la>ten': { vi: '“là” đứng trước tên: Tôi là…', en: '“là” comes before the name: Tôi là…' },
        'gap>xh': { vi: 'Rất vui được gặp + người nghe.', en: 'Rất vui được gặp + the person.' },
        'chao>gap': { vi: 'Bắt đầu bằng “Rất vui”.', en: 'Start with “Rất vui”.' },
        'chu': { vi: 'Câu bắt đầu bằng người nói.', en: 'Start with the speaker.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  // Đoạn nghe: lời giới thiệu ngày đầu ở lớp (nói chậm). Khoảng 90 tiếng, 60–90 giây.
  doanNghe: {
    bieu: '🎙️', kieu: { vi: 'Lời giới thiệu', en: 'Introductions' },
    tinhHuong: { vi: 'Ngày đầu ở lớp tiếng Việt. Cô giáo giới thiệu mọi người.', en: 'First day of Vietnamese class. The teacher introduces everyone.' },
    cau: [
      'Xin chào các bạn.',
      'Tôi tên là Mai.',
      'Tôi là người Việt Nam.',
      'Tôi là giáo viên tiếng Việt.',
      'Đây là anh Tom.',
      'Anh Tom là người Úc.',
      'Anh ấy là kỹ sư.',
      'Đây là chị Sara.',
      'Chị Sara không phải là người Mỹ.',
      'Chị ấy là người Canada.',
      'Còn đây là bà Lan.',
      'Bà Lan bảy mươi tuổi.',
      'Các bạn nói: Cháu chào bà ạ!',
      'Rất vui được gặp các bạn.',
      'Chúng ta học tiếng Việt cùng nhau.',
      'Cảm ơn các bạn.'
    ],
    dich: [
      'Hello, everyone.',
      'My name is Mai.',
      'I am Vietnamese.',
      'I am a Vietnamese teacher.',
      'This is Tom.',
      'Tom is Australian.',
      'He is an engineer.',
      'This is Sara.',
      'Sara is not American.',
      'She is Canadian.',
      'And this is Mrs Lan.',
      'Mrs Lan is seventy years old.',
      'You say: Hello, madam (polite)!',
      'Nice to meet you all.',
      'We will learn Vietnamese together.',
      'Thank you, everyone.'
    ],
    hoi: [
      { hoi: 'Cô Mai là người nước nào?', en: 'Where is Mai from?', chon: ['Việt Nam', 'Úc', 'Canada'], chonEn: ['Vietnam', 'Australia', 'Canada'], dung: 0 },
      { hoi: 'Anh Tom làm nghề gì?', en: 'What does Tom do?', chon: ['Giáo viên', 'Kỹ sư', 'Bác sĩ'], chonEn: ['Teacher', 'Engineer', 'Doctor'], dung: 1 },
      { hoi: 'Chị Sara là người nước nào?', en: 'Where is Sara from?', chon: ['Mỹ', 'Việt Nam', 'Canada'], chonEn: ['The USA', 'Vietnam', 'Canada'], dung: 2 },
      { hoi: 'Các bạn chào bà Lan thế nào?', en: 'How do you greet Mrs Lan?', chon: ['Chào bạn!', 'Cháu chào bà ạ!', 'Chào em!'], chonEn: ['Hi, friend!', 'Hello, madam (polite)!', 'Hi (to someone younger)!'], dung: 1 }
    ]
  },
  // Nhiệm vụ nói: tự giới thiệu với đồng nghiệp mới (ghi âm chỉ trên máy, không gửi, không lưu)
  nhiemVu: {
    loai: 'noi',
    tinhHuong: { vi: 'Bạn gặp một đồng nghiệp người Việt lần đầu. Chị ấy lớn hơn bạn vài tuổi. Chào và giới thiệu mình.', en: 'You meet a Vietnamese colleague for the first time. She is a few years older than you. Greet her and introduce yourself.' },
    y: [
      { vi: 'Chào lễ phép: Chào chị ạ.', en: 'Greet politely: Chào chị ạ.' },
      { vi: 'Nói tên và quốc tịch của bạn.', en: 'Say your name and nationality.' },
      { vi: 'Nói: Rất vui được gặp chị.', en: 'Say: Rất vui được gặp chị (nice to meet you).' }
    ],
    cauTruc: { vi: 'Chào + chị + ạ · Tôi tên là… · Tôi là người…', en: 'Chào + chị + ạ · Tôi tên là… (my name is) · Tôi là người… (I am …)' },
    mau: [
      'Chào chị ạ.',
      'Tôi tên là Anna.',
      'Tôi là người Canada.',
      'Rất vui được gặp chị.'
    ],
    mauEn: [
      'Hello (polite).',
      'My name is Anna.',
      'I am Canadian.',
      'Nice to meet you.'
    ]
  },
  // 4. Quà văn hoá
  qua: {
    bieu: '🤝', ten: 'Chào hỏi kiểu Việt',
    dong: [
      { chu: 'Người Việt chào theo tuổi và quan hệ: chào bác, chào anh, chào chị, chào em.', en: 'Vietnamese greetings depend on age and relationship: bác, anh, chị, em…' },
      { chu: 'Thêm “ạ” ở cuối câu là lễ phép với người lớn tuổi hơn.', en: 'Adding “ạ” at the end is polite with someone older.' },
      { chu: 'Cháu chào bà ạ.', en: 'Hello, madam (polite).', noi: true }
    ]
  },
  // 5. Bài tiếp: bài mẫu Bậc 1 cho người lớn
  tiep: { href: '../cv-b1-01/', nhan: { vi: 'Bài mẫu Bậc 1 →', en: 'Level 1 sample →' } }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
