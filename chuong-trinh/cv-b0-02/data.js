/* Chương trình CVCEC · Bậc 0 cho người lớn · Bài 2 (cv-b0-02) – Đợt E, theo khuôn bài mẫu cv-b0-01 (CVCEC duyệt 03-12-2026).
   Chủ điểm: chu-cai (Sáu thanh và bảng chữ cái). Ngữ pháp vui Bậc 0: ôn ạ (Dạ, em tên là… ạ).
   Bậc 0 làm quen chữ và thanh: trò 1 nghe – chọn tiếng đúng (dấu thanh hiện trên chữ "a" làm tranh); đánh vần tên Việt theo âm
   (lờ, a, nờ – Lan; hờ, a, ha, huyền – Hà). Tên nước ngoài đánh vần bằng tên chữ cái quốc tế (T, O, M – Tom), đọc bằng giọng
   tiếng Anh; phiên âm IPA của tên chữ cái chỉ nằm ở phần giải thích (Ghi nhớ, ghi chú sau khi đúng, nghĩa tiếng Anh)
   – theo CVCEC 03-12-2026. Ngoài tên chữ cái quốc tế: không IPA; cách đọc đưa bằng nút loa và lời tả giọng; không ghi cách đọc dưới chữ.
   Song ngữ đầy đủ (nutEn). Mọi câu, ví dụ, trò chơi do CVCEC tự soạn. Nhiệm vụ: Viết. Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'cv-b0-02', bac: 0, so: 2, chuDiem: 'chu-cai', tuyen: 'nguoi-lon', nutEn: true,
  nhan: { vi: 'Bậc 0 cho người lớn · Bài 2', en: 'Level 0 for adults · Lesson 2' },
  ten: 'Sáu thanh và bảng chữ cái', tenEn: 'Six tones and the alphabet',
  // 1. Nghe câu mục tiêu (đối chiếu B0 · Nghe 1, B0 · Đọc 1, B0 · Viết 1)
  mucTieu: { chu: 'Hôm nay tôi học: nghe sáu thanh và đánh vần tên của mình.', en: 'Today’s lesson: hearing the six tones and spelling your name.' },
  kyNang: ['nghe', 'doc', 'viet'],
  // 2. Xem mẫu
  mau: {
    hinhDong: ['ma', 'mà', 'má', 'mả', 'mã', 'mạ'],
    congThuc: [
      { chu: 'm' },
      { chu: 'a' },
      { chu: 'dấu thanh', nhan: true }
    ],
    cau: [
      { chu: 'Tên tôi là Lan: lờ, a, nờ, Lan.', en: 'My name is Lan: L, A, N – Lan.' },
      { chu: 'Hà: hờ, a, ha, huyền, Hà.', en: 'Hà: H, A – ha, with the huyền tone – Hà.' },
      { chu: 'Dạ, em tên là Mai ạ.', en: 'Yes, my name is Mai (polite, to an older person).' }
    ],
    tuMoi: [
      { chu: 'ma', nhan: { vi: 'thanh ngang: giọng đều', en: 'level tone: the voice stays flat' } },
      { chu: 'mà', nhan: { vi: 'thanh huyền: giọng đi xuống, thấp', en: 'huyền: the voice falls low' } },
      { chu: 'má', nhan: { vi: 'thanh sắc: giọng đi lên', en: 'sắc: the voice rises' } },
      { chu: 'mả', nhan: { vi: 'thanh hỏi: giọng xuống rồi lên', en: 'hỏi: the voice dips, then rises' } },
      { chu: 'mã', nhan: { vi: 'thanh ngã: giọng lên, gãy ở giữa', en: 'ngã: the voice rises with a break in the middle' } },
      { chu: 'mạ', nhan: { vi: 'thanh nặng: giọng thấp, ngắn, nặng', en: 'nặng: short, low and heavy' } }
    ],
    ghiNho: {
      vi: 'Tên Việt đánh vần theo âm: lờ, a, nờ – Lan. Tên nước ngoài đánh vần bằng tên chữ cái quốc tế (như tiếng Anh): T /tiː/, O /oʊ/, M /ɛm/ – Tom.',
      en: 'Vietnamese names are spelled by sound: lờ, a, nờ – Lan. Foreign names are spelled with international (English) letter names: T /tiː/, O /oʊ/, M /ɛm/ – Tom.'
    }
  },
  troChoi: [
    // Trò 1: nghe – chọn tiếng đúng (sáu thanh qua từ thường gặp). Tranh = dấu thanh trên chữ "a".
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn tiếng đúng.', en: 'Listen, pick the word you hear.' },
      luot: [
        { chu: 'cà', tu: 'cà', dung: 1, en: 'cà = aubergine (as in cà phê = coffee)', tranh: [
          { bieu: 'a', ten: 'ca', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng đi xuống, thấp (thanh huyền).', en: 'Listen again: the voice falls low (huyền tone).' } },
          { bieu: 'à', ten: 'cà' },
          { bieu: 'á', ten: 'cá', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng đi xuống, không đi lên.', en: 'Listen again: the voice goes down, not up.' } }
        ] },
        { chu: 'bố', tu: 'bố', dung: 2, en: 'bố = father', tranh: [
          { bieu: 'a', ten: 'bô', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng đi lên (thanh sắc).', en: 'Listen again: the voice rises (sắc tone).' } },
          { bieu: 'ả', ten: 'bổ', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng đi lên thẳng, không xuống trước.', en: 'Listen again: it rises straight up, with no dip first.' } },
          { bieu: 'á', ten: 'bố' }
        ] },
        { chu: 'phở', tu: 'phở', dung: 0, en: 'phở = phở, rice noodle soup', tranh: [
          { bieu: 'ả', ten: 'phở' },
          { bieu: 'á', ten: 'phố', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng xuống trước rồi mới lên (thanh hỏi).', en: 'Listen again: it dips first, then rises (hỏi tone).' } },
          { bieu: 'a', ten: 'phơ', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng không đều, xuống rồi lên.', en: 'Listen again: it is not flat – it dips, then rises.' } }
        ] },
        { chu: 'sữa', tu: 'sữa', dung: 1, en: 'sữa = milk', tranh: [
          { bieu: 'ả', ten: 'sửa', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng lên, có chỗ gãy ở giữa (thanh ngã).', en: 'Listen again: it rises with a break in the middle (ngã tone).' } },
          { bieu: 'ã', ten: 'sữa' },
          { bieu: 'á', ten: 'sứa', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng lên nhưng gãy ở giữa, không lên thẳng.', en: 'Listen again: it rises but breaks in the middle, not straight up.' } }
        ] },
        { chu: 'mẹ', tu: 'mẹ', dung: 2, en: 'mẹ = mother', tranh: [
          { bieu: 'a', ten: 'me', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng thấp, ngắn, nặng (thanh nặng).', en: 'Listen again: short, low and heavy (nặng tone).' } },
          { bieu: 'á', ten: 'mé', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng đi xuống, nặng, không đi lên.', en: 'Listen again: low and heavy, not rising.' } },
          { bieu: 'ạ', ten: 'mẹ' }
        ] },
        { chu: 'thư', tu: 'thư', dung: 0, en: 'thư = letter (mail)', tranh: [
          { bieu: 'a', ten: 'thư' },
          { bieu: 'á', ten: 'thứ', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng đều, không lên (thanh ngang).', en: 'Listen again: the voice stays level (no tone mark).' } },
          { bieu: 'ả', ten: 'thử', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng đều, không xuống rồi lên.', en: 'Listen again: the voice is level, it doesn’t dip.' } }
        ] },
        { chu: 'nghĩ', tu: 'nghĩ', dung: 2, en: 'nghĩ = to think', tranh: [
          { bieu: 'a', ten: 'nghi', loi: 'thanh', goiY: { vi: 'Nghe lại: giọng lên, gãy ở giữa (thanh ngã).', en: 'Listen again: it rises with a break (ngã tone).' } },
          { bieu: 'ả', ten: 'nghỉ', loi: 'thanh', goiY: { vi: '“nghỉ” (rest) xuống rồi lên. Từ bạn nghe lên và gãy ở giữa.', en: '“nghỉ” (rest) dips then rises. The word you heard rises with a break.' } },
          { bieu: 'ã', ten: 'nghĩ' }
        ] }
      ] },
    // Trò 2: điền từ – đánh vần tên theo âm, tên dấu thanh, ôn "ạ"
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { bieu: '👩‍🏫', boiCanh: { vi: 'Cô giáo hỏi tên bạn.', en: 'The teacher asks your name.' },
          truoc: 'Dạ, em tên là Lan', sau: '.', chon: ['ạ', 'à', 'á'], dung: 0, en: 'Yes, my name is Lan (polite).',
          goiY: [ null,
            { vi: '“à” dùng để hỏi lại. Lời lễ phép là “ạ”.', en: '“à” is for checking something. The polite word is “ạ”.' },
            { vi: '“á” là tiếng kêu khi ngạc nhiên. Lời lễ phép là “ạ”.', en: '“á” is a cry of surprise. The polite word is “ạ”.' }
          ] },
        { boiCanh: { vi: 'Đánh vần tên “Lan”.', en: 'Spell the name “Lan”.' },
          truoc: 'Lan: lờ, a,', sau: ', Lan.', chon: ['nờ', 'mờ', 'lờ'], dung: 0, en: 'Lan: L, A, N – Lan.',
          goiY: [ null,
            { vi: '“mờ” là chữ m. Chữ cuối của “Lan” là n.', en: '“mờ” is the letter m. “Lan” ends in n.' },
            { vi: '“lờ” là chữ đầu. Chữ cuối của “Lan” là n.', en: '“lờ” is the first letter. “Lan” ends in n.' }
          ] },
        { boiCanh: { vi: 'Đánh vần tên “Nam”.', en: 'Spell the name “Nam”.' },
          truoc: 'Nam: nờ, a,', sau: ', Nam.', chon: ['nờ', 'mờ', 'ngờ'], dung: 1, en: 'Nam: N, A, M – Nam.',
          goiY: [
            { vi: '“nờ” là chữ đầu. Chữ cuối của “Nam” là m.', en: '“nờ” is the first letter. “Nam” ends in m.' }, null,
            { vi: '“ngờ” là ng. Chữ cuối của “Nam” là m.', en: '“ngờ” is ng. “Nam” ends in m.' }
          ] },
        { boiCanh: { vi: 'Đánh vần tên nước ngoài “Tom”.', en: 'Spell the foreign name “Tom”.' },
          truoc: 'Tom: T, O,', sau: ', Tom.', chon: ['M', 'N', 'W'], dung: 0, en: 'Tom: T, O, M – Tom.',
          ghiChu: { vi: 'Tên nước ngoài: đánh vần bằng tên chữ cái quốc tế. T /tiː/, O /oʊ/, M /ɛm/.', en: 'Foreign names use international letter names: T /tiː/, O /oʊ/, M /ɛm/.' },
          goiY: [ null,
            { vi: 'N /ɛn/ là chữ n. Chữ cuối của “Tom” là M /ɛm/.', en: 'N /ɛn/ is the letter n. “Tom” ends in M /ɛm/.' },
            { vi: 'W /ˈdʌbəl.juː/ là chữ w. Chữ cuối của “Tom” là M /ɛm/.', en: 'W /ˈdʌbəl.juː/ is the letter w. “Tom” ends in M /ɛm/.' }
          ] },
        { boiCanh: { vi: 'Đánh vần tên “Hà”. Dấu thanh đọc sau cùng.', en: 'Spell the name “Hà”. The tone mark comes last.' },
          truoc: 'Hà: hờ, a, ha,', sau: ', Hà.', chon: ['sắc', 'huyền', 'nặng'], dung: 1, en: 'Hà: H, A – ha, huyền tone – Hà.',
          goiY: [
            { vi: 'Dấu sắc là “á”. “Hà” có dấu huyền (`).', en: 'Sắc is “á”. “Hà” has the huyền mark (`).' }, null,
            { vi: 'Dấu nặng là “ạ”. “Hà” có dấu huyền (`).', en: 'Nặng is “ạ”. “Hà” has the huyền mark (`).' }
          ] },
        { truoc: 'Chữ “má” có dấu', sau: '.', chon: ['huyền', 'sắc', 'hỏi'], dung: 1, en: 'The word “má” has the sắc tone mark.',
          goiY: [
            { vi: 'Dấu huyền (`) là “mà”, giọng đi xuống.', en: 'Huyền (`) is “mà”, the voice falls.' }, null,
            { vi: 'Dấu hỏi là “mả”, giọng xuống rồi lên.', en: 'Hỏi is “mả”, the voice dips, then rises.' }
          ] },
        { truoc: 'Chữ “mả” có dấu', sau: '.', chon: ['ngã', 'nặng', 'hỏi'], dung: 2, en: 'The word “mả” has the hỏi tone mark.',
          goiY: [
            { vi: 'Dấu ngã (~) là “mã”.', en: 'Ngã (~) is “mã”.' },
            { vi: 'Dấu nặng là chấm dưới chữ: “mạ”.', en: 'Nặng is the dot under the letter: “mạ”.' }, null
          ] },
        { truoc: 'Chữ “mã” có dấu', sau: '.', chon: ['ngã', 'sắc', 'hỏi'], dung: 0, en: 'The word “mã” has the ngã tone mark.',
          goiY: [ null,
            { vi: 'Dấu sắc (´) là “má”.', en: 'Sắc (´) is “má”.' },
            { vi: 'Dấu hỏi giống dấu chấm hỏi nhỏ: “mả”. “mã” có dấu ngã (~).', en: 'Hỏi looks like a small question mark: “mả”. “mã” has ngã (~).' }
          ] }
      ] },
    // Trò 3: xếp câu – giới thiệu tên, dấu thanh, lời lễ phép
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (người nói), la (là, tên là), ten (tên), a (ạ), chao (chào), xh (người nghe), dau (dấu thanh), da (Dạ)
      luot: [
        { manh: [['Tên', 'chu'], ['tôi', 'chu2'], ['là', 'la'], ['Lan.', 'ten']], tron: [2, 3, 0, 1], en: 'My name is Lan.' },
        { manh: [['Dạ,', 'da'], ['tôi', 'chu'], ['tên là', 'la'], ['Nam', 'ten'], ['ạ.', 'a']], tron: [4, 2, 0, 3, 1], en: 'Yes, my name is Nam (polite).' },
        { manh: [['Chữ này', 'chu'], ['có', 'co'], ['dấu sắc.', 'dau']], tron: [2, 0, 1], en: 'This word has the sắc tone mark.' },
        { manh: [['Tôi', 'chu'], ['đánh vần', 'dv'], ['tên tôi.', 'ten']], tron: [1, 2, 0], en: 'I spell my name.' },
        { manh: [['Dạ,', 'da'], ['vâng', 'vang'], ['ạ.', 'a']], tron: [2, 0, 1], en: 'Yes, of course (polite).' },
        { manh: [['Em', 'chu'], ['chào', 'chao'], ['cô', 'xh'], ['ạ.', 'a']], tron: [3, 1, 0, 2], en: 'Hello, teacher (polite).' }
      ],
      goiY: {
        '>a': { vi: '“ạ” đứng cuối câu.', en: '“ạ” goes at the end.' },
        'chao>xh': { vi: 'Chào trước, rồi gọi người nghe: chào cô.', en: 'Greet first, then the person: chào cô.' },
        'la>ten': { vi: '“là” đứng trước tên: Tôi tên là…', en: '“là” comes before the name: Tôi tên là…' },
        'chu2>la': { vi: '“Tên tôi” đi liền nhau: Tên tôi là…', en: '“Tên tôi” (my name) goes together: Tên tôi là…' },
        '>da': { vi: '“Dạ” đứng đầu câu trả lời.', en: '“Dạ” starts the reply.' },
        'co>dau': { vi: 'có + dấu…: Chữ này có dấu sắc.', en: 'có + the tone: Chữ này có dấu sắc.' },
        'chu': { vi: 'Câu bắt đầu bằng người nói hoặc “Dạ”.', en: 'Start with the speaker or “Dạ”.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  // Đoạn nghe: cô giáo dạy sáu thanh và đánh vần tên (nói chậm). Khoảng 100 tiếng.
  doanNghe: {
    bieu: '👩‍🏫', kieu: { vi: 'Lời cô giáo', en: 'The teacher speaking' },
    tinhHuong: { vi: 'Ở lớp tiếng Việt, cô Hà dạy sáu thanh và cách đánh vần tên.', en: 'In Vietnamese class, Ms Hà teaches the six tones and how to spell names.' },
    cau: [
      'Chào các bạn.',
      'Hôm nay chúng ta học sáu thanh.',
      'Thanh ngang: ma. Giọng đều.',
      'Thanh huyền: mà. Giọng đi xuống.',
      'Thanh sắc: má. Giọng đi lên.',
      'Thanh hỏi: mả. Giọng xuống rồi lên.',
      'Thanh ngã: mã. Giọng lên, gãy ở giữa.',
      'Thanh nặng: mạ. Giọng thấp và nặng.',
      'Bây giờ chúng ta đánh vần tên.',
      'Tên cô là Hà: hờ, a, ha, huyền, Hà.',
      'Tên nước ngoài thì đánh vần như tiếng Anh.',
      'Anh Tom đánh vần: T, O, M, Tom.',
      'Chị Lan đánh vần: lờ, a, nờ, Lan.',
      'Các bạn giỏi lắm!'
    ],
    dich: [
      'Hello, everyone.',
      'Today we are learning the six tones.',
      'Level tone: ma. The voice stays flat.',
      'Huyền tone: mà. The voice falls.',
      'Sắc tone: má. The voice rises.',
      'Hỏi tone: mả. The voice dips, then rises.',
      'Ngã tone: mã. The voice rises with a break in the middle.',
      'Nặng tone: mạ. The voice is low and heavy.',
      'Now let’s spell our names.',
      'My name is Hà: H, A – ha, huyền – Hà.',
      'Foreign names are spelled with the English letter names.',
      'Tom spells: T, O, M – Tom.',
      'Lan spells: L, A, N – Lan.',
      'Well done, everyone!'
    ],
    hoi: [
      { hoi: 'Thanh nào có giọng đi lên?', en: 'Which tone rises?', chon: ['Thanh huyền', 'Thanh sắc', 'Thanh nặng'], chonEn: ['Huyền', 'Sắc', 'Nặng'], dung: 1 },
      { hoi: 'Cô giáo tên là gì?', en: 'What is the teacher’s name?', chon: ['Lan', 'Mai', 'Hà'], chonEn: ['Lan', 'Mai', 'Hà'], dung: 2 },
      { hoi: 'Anh Tom đánh vần tên thế nào?', en: 'How does Tom spell his name?', chon: ['T, O, M', 'T, O, N', 'D, O, M'], chonEn: ['T, O, M', 'T, O, N', 'D, O, M'], dung: 0,
        goiY: [ null,
          { vi: 'Nghe lại chữ cuối: M /ɛm/, không phải N /ɛn/.', en: 'Listen again to the last letter: M /ɛm/, not N /ɛn/.' },
          { vi: 'Nghe lại chữ đầu: T /tiː/, không phải D /diː/.', en: 'Listen again to the first letter: T /tiː/, not D /diː/.' }
        ],
        ghiChu: { vi: 'Tên nước ngoài đánh vần bằng tên chữ cái quốc tế: T /tiː/, O /oʊ/, M /ɛm/.', en: 'Foreign names use international letter names: T /tiː/, O /oʊ/, M /ɛm/.' } },
      { hoi: 'Thanh hỏi nghe thế nào?', en: 'What does the hỏi tone sound like?', chon: ['Giọng đều', 'Giọng xuống rồi lên', 'Giọng thấp và nặng'], chonEn: ['Flat', 'It dips, then rises', 'Low and heavy'], dung: 1 }
    ]
  },
  // Nhiệm vụ viết: tin nhắn giới thiệu và đánh vần tên (chấm hình thức trên máy, không lưu, không gửi)
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [3, 5],
    tinhHuong: { vi: 'Một đồng nghiệp người Việt nhắn tin hỏi tên bạn. Viết trả lời: chào, nói tên và đánh vần tên.', en: 'A Vietnamese colleague texts to ask your name. Write back: greet, say your name and spell it.' },
    y: [
      { vi: 'Chào lễ phép, có “ạ”.', en: 'Greet politely, with “ạ”.' },
      { vi: 'Nói tên: Tôi tên là…', en: 'Say your name: Tôi tên là…' },
      { vi: 'Đánh vần tên: tên Việt theo âm (lờ, a, nờ…); tên nước ngoài theo tên chữ cái quốc tế (T, O, M…).', en: 'Spell your name: a Vietnamese name by sound (lờ, a, nờ…); a foreign name with international letter names (T /tiː/, O /oʊ/, M /ɛm/…).' }
    ],
    canDung: [
      { ten: { vi: 'là (tên là)', en: 'là (tên là = my name is)' }, tu: ['là'] },
      { ten: { vi: 'ạ', en: 'ạ (polite word)' }, tu: ['ạ'] }
    ],
    goiYO: 'Chào chị ạ. Tôi tên là…',
    mau: 'Chào chị ạ.\nTôi tên là Lan.\nLờ, a, nờ, Lan.\nRất vui được gặp chị.'
  },
  // 4. Quà văn hoá
  qua: {
    bieu: '🎶', ten: 'Sáu thanh, sáu nghĩa',
    dong: [
      { chu: 'Tiếng Việt có sáu thanh. Đổi thanh là đổi nghĩa.', en: 'Vietnamese has six tones. Change the tone and you change the meaning.' },
      { chu: 'Ma, mà, má, mả, mã, mạ là sáu từ khác nhau.', en: 'Ma, mà, má, mả, mã, mạ are six different words.' },
      { chu: 'Bà Ba bán bánh bò.', en: 'Mrs Ba sells sponge cakes – a tone practice line.', noi: true }
    ]
  },
  // 5. Bài tiếp
  tiep: { href: '../cv-b0-03/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
