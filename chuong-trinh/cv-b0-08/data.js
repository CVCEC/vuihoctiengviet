/* Chương trình CVCEC · Bậc 0 cho người lớn · Bài 8 (cv-b0-08) – Đợt E, theo khuôn bài mẫu cv-b0-01 (CVCEC duyệt 03-12-2026).
   Chủ điểm: thong-tin (Đánh vần tên, địa chỉ email). Ngữ pháp vui Bậc 0: ôn là (Tên tôi là… / Email là…).
   Tên Việt đánh vần theo âm (lờ, a, nờ – Lan); tên nước ngoài đánh vần bằng tên chữ cái quốc tế (A, N, N, A – Anna; T, O, M – Tom),
   đọc bằng giọng tiếng Anh, phiên âm IPA của tên chữ cái chỉ ở phần giải thích (Ghi nhớ, ghi chú sau khi đúng, nghĩa tiếng Anh)
   – theo CVCEC 03-12-2026. @ đọc "a còng", dấu chấm đọc "chấm", _ đọc "gạch dưới", .vn đọc "chấm vê nờ".
   DỮ LIỆU GIẢ: mọi email dùng tên miền ví dụ @vidu.vn, số điện thoại đầu 012 (nay không dùng); bài không thu thông tin thật,
   bài viết chỉ chấm hình thức trên máy, không lưu, không gửi. Chữ viết email trong lựa chọn có doc: false (không đọc thành tiếng).
   Song ngữ đầy đủ (nutEn). Mọi câu do CVCEC tự soạn; tên người, tên trung tâm là tên giả. Nhiệm vụ: Viết. */
const BAI_HOC = {
  ma: 'cv-b0-08', bac: 0, so: 8, chuDiem: 'thong-tin', tuyen: 'nguoi-lon', nutEn: true,
  nhan: { vi: 'Bậc 0 cho người lớn · Bài 8', en: 'Level 0 for adults · Lesson 8' },
  ten: 'Đánh vần tên, địa chỉ email', tenEn: 'Spelling names and email addresses',
  // 1. Nghe câu mục tiêu (đối chiếu B0 · Nghe 2, B0 · Đọc 1, B0 · Viết 1)
  mucTieu: { chu: 'Hôm nay tôi học: đánh vần tên và đọc địa chỉ email.', en: 'Today’s lesson: spelling names and saying email addresses.' },
  kyNang: ['nghe', 'doc', 'viet'],
  // 2. Xem mẫu
  mau: {
    hinhDong: ['Email', 'là', 'anna', 'a còng', 'vidu', 'chấm', 'vê nờ.'],
    congThuc: [
      { chu: 'anna' },
      { chu: '@ = a còng', nhan: true },
      { chu: 'vidu chấm vê nờ' }
    ],
    cau: [
      { chu: 'Tên tôi là Anna: A, N, N, A.', en: 'My name is Anna: A /eɪ/, N /ɛn/, N /ɛn/, A /eɪ/.' },
      { chu: 'Email là anna a còng vidu chấm vê nờ.', en: 'My email is anna@vidu.vn.' },
      { chu: 'Anh đánh vần giúp tôi ạ.', en: 'Could you spell it for me, please?' }
    ],
    tuMoi: [
      { chu: 'a còng', nhan: { vi: 'ký hiệu @', en: 'the @ sign' } },
      { chu: 'chấm', nhan: { vi: 'dấu chấm (.)', en: 'dot (.)' } },
      { chu: 'gạch dưới', nhan: { vi: 'dấu _', en: 'underscore (_)' } },
      { chu: 'đánh vần', nhan: { vi: 'đọc từng chữ cái', en: 'to spell' } }
    ],
    ghiNho: {
      vi: 'Tên Việt đánh vần theo âm: lờ, a, nờ – Lan. Tên nước ngoài đánh vần bằng tên chữ cái quốc tế (như tiếng Anh): A /eɪ/, B /biː/, E /iː/, M /ɛm/, N /ɛn/, O /oʊ/, R /ɑːr/, S /ɛs/, T /tiː/. Chữ không có trong bảng chữ cái tiếng Việt: F /ɛf/, J /dʒeɪ/, W /ˈdʌbəl.juː/, Z /zɛd/ (Canada, Anh; Mỹ: /ziː/).',
      en: 'Vietnamese names are spelled by sound: lờ, a, nờ – Lan. Foreign names are spelled with international (English) letter names: A /eɪ/, B /biː/, E /iː/, M /ɛm/, N /ɛn/, O /oʊ/, R /ɑːr/, S /ɛs/, T /tiː/. Letters not in the Vietnamese alphabet: F /ɛf/, J /dʒeɪ/, W /ˈdʌbəl.juː/, Z /zɛd/ (Canada, UK; US: /ziː/).'
    }
  },
  troChoi: [
    // Trò 1: nghe đánh vần / đọc email – chọn cách viết đúng
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn chữ viết đúng.', en: 'Listen, pick the right spelling.' },
      luot: [
        { chu: 'Lan: lờ, a, nờ.', tu: 'Lan', dung: 0, en: 'Lan: L, A, N.', tranh: [
          { bieu: '🔤', ten: 'Lan', doc: false },
          { bieu: '🔤', ten: 'Nan', doc: false, loi: 'chu', goiY: { vi: 'Nghe lại chữ đầu: “lờ”, không phải “nờ”.', en: 'Listen again to the first letter: “lờ” (L), not “nờ” (N).' } },
          { bieu: '🔤', ten: 'Lam', doc: false, loi: 'chu', goiY: { vi: 'Nghe lại chữ cuối: “nờ”, không phải “mờ”.', en: 'Listen again to the last letter: “nờ” (N), not “mờ” (M).' } }
        ] },
        { chu: 'Tom: T, O, M.', tu: 'Tom', dung: 2, en: 'Tom: T /tiː/, O /oʊ/, M /ɛm/.',
          ghiChu: { vi: 'Tên nước ngoài đánh vần bằng tên chữ cái quốc tế: T /tiː/, O /oʊ/, M /ɛm/.', en: 'Foreign names use international letter names: T /tiː/, O /oʊ/, M /ɛm/.' }, tranh: [
          { bieu: '🔤', ten: 'Tim', doc: false, loi: 'chu', goiY: { vi: 'Nghe lại chữ giữa: O /oʊ/, không phải I /aɪ/.', en: 'Listen again to the middle letter: O /oʊ/, not I /aɪ/.' } },
          { bieu: '🔤', ten: 'Ton', doc: false, loi: 'chu', goiY: { vi: 'Nghe lại chữ cuối: M /ɛm/, không phải N /ɛn/.', en: 'Listen again to the last letter: M /ɛm/, not N /ɛn/.' } },
          { bieu: '🔤', ten: 'Tom', doc: false }
        ] },
        { chu: 'Hà: hờ, a, ha, huyền, Hà.', tu: 'Hà', dung: 1, en: 'Hà: H, A – ha, huyền tone – Hà.', tranh: [
          { bieu: '🔤', ten: 'Há', doc: false, loi: 'thanh', goiY: { vi: 'Nghe lại: dấu “huyền” (`), giọng đi xuống.', en: 'Listen again: the “huyền” mark (`), falling voice.' } },
          { bieu: '🔤', ten: 'Hà', doc: false },
          { bieu: '🔤', ten: 'Hạ', doc: false, loi: 'thanh', goiY: { vi: 'Nghe lại: dấu “huyền”, không phải “nặng”.', en: 'Listen again: the “huyền” mark, not “nặng”.' } }
        ] },
        { chu: 'Minh: mờ, i, nờ, hờ.', tu: 'Minh', dung: 0, en: 'Minh: M, I, N, H.', tranh: [
          { bieu: '🔤', ten: 'Minh', doc: false },
          { bieu: '🔤', ten: 'Ninh', doc: false, loi: 'chu', goiY: { vi: 'Nghe lại chữ đầu: “mờ”.', en: 'Listen again to the first letter: “mờ” (M).' } },
          { bieu: '🔤', ten: 'Min', doc: false, loi: 'chu', goiY: { vi: 'Nghe lại: cuối còn “hờ” (h).', en: 'Listen again: there is “hờ” (H) at the end.' } }
        ] },
        { chu: 'nam a còng vidu chấm vê nờ', tu: 'nam@vidu.vn', dung: 1, en: 'nam@vidu.vn', tranh: [
          { bieu: '📧', ten: 'nam.vidu.vn', doc: false, loi: 'ky-hieu', goiY: { vi: 'Nghe lại: sau “nam” là “a còng” (@).', en: 'Listen again: after “nam” comes “a còng” (@).' } },
          { bieu: '📧', ten: 'nam@vidu.vn', doc: false },
          { bieu: '📧', ten: 'nam@vidu.com', doc: false, loi: 'ky-hieu', goiY: { vi: 'Nghe lại phần cuối: “chấm vê nờ” (.vn).', en: 'Listen again to the end: “chấm vê nờ” (.vn).' } }
        ] },
        { chu: 'mai chấm hoa a còng vidu chấm vê nờ', tu: 'mai.hoa@vidu.vn', dung: 2, en: 'mai.hoa@vidu.vn', tranh: [
          { bieu: '📧', ten: 'maihoa@vidu.vn', doc: false, loi: 'ky-hieu', goiY: { vi: 'Nghe lại: giữa “mai” và “hoa” có “chấm”.', en: 'Listen again: there is “chấm” (.) between “mai” and “hoa”.' } },
          { bieu: '📧', ten: 'mai_hoa@vidu.vn', doc: false, loi: 'ky-hieu', goiY: { vi: 'Nghe lại: “chấm” (.), không phải “gạch dưới” (_).', en: 'Listen again: “chấm” (.), not “gạch dưới” (_).' } },
          { bieu: '📧', ten: 'mai.hoa@vidu.vn', doc: false }
        ] },
        { chu: 'ben gạch dưới le a còng vidu chấm vê nờ', tu: 'ben_le@vidu.vn', dung: 0, en: 'ben_le@vidu.vn', tranh: [
          { bieu: '📧', ten: 'ben_le@vidu.vn', doc: false },
          { bieu: '📧', ten: 'ben.le@vidu.vn', doc: false, loi: 'ky-hieu', goiY: { vi: 'Nghe lại: “gạch dưới” (_), không phải “chấm” (.).', en: 'Listen again: “gạch dưới” (_), not “chấm” (.).' } },
          { bieu: '📧', ten: 'benle@vidu.vn', doc: false, loi: 'ky-hieu', goiY: { vi: 'Nghe lại: giữa “ben” và “le” có “gạch dưới”.', en: 'Listen again: there is “gạch dưới” (_) between “ben” and “le”.' } }
        ] }
      ] },
    // Trò 2: điền từ – là, a còng, chấm, gạch dưới, gì, ạ
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Email', sau: 'nam a còng vidu chấm vê nờ.', chon: ['là', 'gì', 'ạ'], dung: 0, en: 'The email is nam@vidu.vn.',
          goiY: [ null,
            { vi: '“gì” dùng để hỏi. Ở đây nói: Email là…', en: '“gì” is for asking. Here we say: Email là…' },
            { vi: '“ạ” đứng cuối câu. Ở đây cần “là”.', en: '“ạ” goes at the end. Here we need “là”.' }
          ] },
        { bieu: '📧', boiCanh: { vi: 'Đọc địa chỉ “nam@vidu.vn”.', en: 'Say the address “nam@vidu.vn”.' },
          truoc: 'nam', sau: 'vidu chấm vê nờ.', chon: ['a còng', 'chấm', 'gạch dưới'], dung: 0, en: 'nam@vidu.vn',
          goiY: [ null,
            { vi: '“chấm” là dấu chấm (.). Ký hiệu @ là “a còng”.', en: '“chấm” is the dot (.). The @ sign is “a còng”.' },
            { vi: '“gạch dưới” là dấu _. Ký hiệu @ là “a còng”.', en: '“gạch dưới” is _. The @ sign is “a còng”.' }
          ] },
        { bieu: '📧', boiCanh: { vi: 'Đọc “vidu.vn”.', en: 'Say “vidu.vn”.' },
          truoc: 'vidu', sau: 'vê nờ.', chon: ['a còng', 'chấm', 'gạch dưới'], dung: 1, en: 'vidu.vn',
          goiY: [
            { vi: '“a còng” là @. Dấu (.) đọc là “chấm”.', en: '“a còng” is @. The dot (.) is “chấm”.' }, null,
            { vi: '“gạch dưới” là _. Dấu (.) đọc là “chấm”.', en: '“gạch dưới” is _. The dot (.) is “chấm”.' }
          ] },
        { bieu: '📧', boiCanh: { vi: 'Đọc “ben_le@vidu.vn”.', en: 'Say “ben_le@vidu.vn”.' },
          truoc: 'ben', sau: 'le a còng vidu chấm vê nờ.', chon: ['chấm', 'a còng', 'gạch dưới'], dung: 2, en: 'ben_le@vidu.vn',
          goiY: [
            { vi: '“chấm” là dấu (.). Dấu _ đọc là “gạch dưới”.', en: '“chấm” is (.). The _ sign is “gạch dưới”.' },
            { vi: '“a còng” là @. Dấu _ đọc là “gạch dưới”.', en: '“a còng” is @. The _ sign is “gạch dưới”.' }, null
          ] },
        { truoc: 'Tên tôi', sau: 'Ben: B, E, N.', chon: ['là', 'ạ', 'à'], dung: 0, en: 'My name is Ben: B /biː/, E /iː/, N /ɛn/.',
          goiY: [ null,
            { vi: '“ạ” đứng cuối câu. Ở đây cần “là”: Tên tôi là…', en: '“ạ” goes at the end. Here we need “là”: Tên tôi là…' },
            { vi: '“à” dùng để hỏi lại. Ở đây cần “là”.', en: '“à” is for checking. Here we need “là”.' }
          ] },
        { truoc: '– Chị tên là', sau: '? – Tôi tên là Hoa: hờ, o, a.', chon: ['gì', 'ai', 'đâu'], dung: 0, en: '– What is your name? – My name is Hoa: H, O, A.',
          goiY: [ null,
            { vi: '“ai” hỏi người. Hỏi tên: “tên là gì?”.', en: '“ai” asks who. For a name: “tên là gì?”.' },
            { vi: '“đâu” hỏi nơi chốn. Hỏi tên: “tên là gì?”.', en: '“đâu” asks where. For a name: “tên là gì?”.' }
          ] },
        { bieu: '🙋', boiCanh: { vi: 'Bạn nghe chưa rõ tên một chị đồng nghiệp.', en: 'You didn’t catch an older female colleague’s name.' },
          truoc: 'Xin lỗi, chị đánh vần lại giúp tôi', sau: '.', chon: ['ạ', 'à', 'gì'], dung: 0, en: 'Sorry, could you spell it again for me, please?',
          goiY: [ null,
            { vi: '“à” dùng để hỏi lại điều đã đoán. Lời nhờ lễ phép kết thúc bằng “ạ”.', en: '“à” checks a guess. A polite request ends with “ạ”.' },
            { vi: '“gì” dùng để hỏi. Lời nhờ lễ phép kết thúc bằng “ạ”.', en: '“gì” is for asking. A polite request ends with “ạ”.' }
          ] }
      ] },
    // Trò 3: xếp câu – tên, email, lời nhờ đánh vần
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (người, vật), la (là, tên là), tt (thông tin: tên, email), dt (đánh vần), nho (giúp tôi ạ, lại ạ), xl (Xin lỗi,)
      luot: [
        { manh: [['Tên tôi', 'chu'], ['là', 'la'], ['Ben.', 'tt']], tron: [2, 0, 1], en: 'My name is Ben.' },
        { manh: [['Email', 'chu'], ['là', 'la'], ['ben a còng vidu chấm vê nờ.', 'tt']], tron: [1, 2, 0], en: 'The email is ben@vidu.vn.' },
        { manh: [['Anh', 'chu'], ['đánh vần', 'dt'], ['giúp tôi ạ.', 'nho']], tron: [2, 0, 1], en: 'Could you spell it for me, please?' },
        { manh: [['Chị ấy', 'chu'], ['tên là', 'la'], ['Mai.', 'tt']], tron: [1, 2, 0], en: 'Her name is Mai.' },
        { manh: [['Đây', 'chu'], ['là', 'la'], ['email công ty.', 'tt']], tron: [2, 0, 1], en: 'This is the company email.' },
        { manh: [['Xin lỗi,', 'xl'], ['chị', 'chu'], ['đánh vần lại ạ.', 'dt']], tron: [2, 0, 1], en: 'Sorry, could you spell it again, please?' }
      ],
      goiY: {
        'la>tt': { vi: '“là” đứng trước thông tin: Email là…', en: '“là” comes before the information: Email là…' },
        'dt>nho': { vi: 'Nói việc trước (đánh vần), lời nhờ sau (giúp tôi ạ).', en: 'Say the action first (đánh vần), then the request (giúp tôi ạ).' },
        '>xl': { vi: '“Xin lỗi” đứng đầu câu.', en: '“Xin lỗi” goes first.' },
        'chu': { vi: 'Câu bắt đầu bằng người hoặc vật: Tên tôi, Email, Anh…', en: 'Start with the person or thing: Tên tôi, Email, Anh…' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  // Đoạn nghe: tin nhắn thoại của trung tâm tiếng Việt đọc lại thông tin đăng ký (dữ liệu giả, nói chậm). Khoảng 100 tiếng.
  doanNghe: {
    bieu: '📞', kieu: { vi: 'Tin nhắn thoại', en: 'Voicemail' },
    tinhHuong: { vi: 'Chị Sara đăng ký lớp tiếng Việt. Nhân viên trung tâm gọi điện, đọc lại tên và email.', en: 'Sara signed up for a Vietnamese class. A staff member calls and reads back her name and email.' },
    cau: [
      'Chào chị Sara ạ.',
      'Đây là trung tâm tiếng Việt Hoa Sen.',
      'Tôi là Thảo.',
      'Tôi đọc lại tên và email ạ.',
      'Tên: Sara, S, A, R, A.',
      'Email: sara chấm kim a còng vidu chấm vê nờ.',
      'Tôi nhắc lại email: sara chấm kim a còng vidu chấm vê nờ.',
      'Số điện thoại: không một hai, ba ba ba, bốn bốn năm năm.',
      'Lớp tiếng Việt bắt đầu thứ Hai, lúc sáu giờ tối.',
      'Lớp học ở phòng mười hai, tầng ba.',
      'Thông tin không đúng thì chị gọi lại cho tôi ạ.',
      'Cảm ơn chị.'
    ],
    dich: [
      'Hello, Sara.',
      'This is the Hoa Sen Vietnamese Centre.',
      'I am Thảo.',
      'I’ll read back your name and email.',
      'Name: Sara, S /ɛs/, A /eɪ/, R /ɑːr/, A /eɪ/.',
      'Email: sara.kim@vidu.vn.',
      'I’ll repeat the email: sara.kim@vidu.vn.',
      'Phone number: 012 333 4455.',
      'The Vietnamese class starts on Monday at six p.m.',
      'The class is in room twelve, on the third floor.',
      'If anything is wrong, please call me back.',
      'Thank you.'
    ],
    hoi: [
      { hoi: 'Tên chị ấy viết thế nào?', en: 'How is her name spelled?', chon: ['Sarah', 'Sara', 'Sala'], chonEn: ['Sarah', 'Sara', 'Sala'], dung: 1,
        goiY: [
          { vi: 'Nghe lại: S, A, R, A – không có H /eɪtʃ/ ở cuối.', en: 'Listen again: S, A, R, A – no H /eɪtʃ/ at the end.' }, null,
          { vi: 'Nghe lại chữ thứ ba: R /ɑːr/, không phải L /ɛl/.', en: 'Listen again to the third letter: R /ɑːr/, not L /ɛl/.' }
        ],
        ghiChu: { vi: 'Tên nước ngoài đánh vần bằng tên chữ cái quốc tế: S /ɛs/, A /eɪ/, R /ɑːr/, A /eɪ/.', en: 'Foreign names use international letter names: S /ɛs/, A /eɪ/, R /ɑːr/, A /eɪ/.' } },
      { hoi: 'Email của chị Sara là gì?', en: 'What is Sara’s email?', chon: ['sarakim@vidu.vn', 'sara_kim@vidu.vn', 'sara.kim@vidu.vn'], chonEn: ['sarakim@vidu.vn', 'sara_kim@vidu.vn', 'sara.kim@vidu.vn'], dung: 2 },
      { hoi: 'Lớp học bắt đầu khi nào?', en: 'When does the class start?', chon: ['Thứ Hai, sáu giờ tối', 'Thứ Ba, sáu giờ sáng', 'Chủ nhật, hai giờ chiều'], chonEn: ['Monday, 6 p.m.', 'Tuesday, 6 a.m.', 'Sunday, 2 p.m.'], dung: 0 },
      { hoi: 'Ai gọi điện cho chị Sara?', en: 'Who called Sara?', chon: ['Cô giáo', 'Thảo, nhân viên trung tâm', 'Bạn của Sara'], chonEn: ['The teacher', 'Thảo, a centre staff member', 'Sara’s friend'], dung: 1 }
    ]
  },
  // Nhiệm vụ viết: tin nhắn gửi cô giáo với tên, đánh vần, email giả (chấm hình thức trên máy, không lưu, không gửi)
  nhiemVu: {
    loai: 'viet', kieu: 'danh-sach', soCau: [3, 5],
    tinhHuong: { vi: 'Bạn mới vào lớp tiếng Việt. Viết 3–5 dòng gửi cô giáo: chào, tên, đánh vần tên, email. Dùng email giả có đuôi @vidu.vn, không viết email thật.', en: 'You have just joined a Vietnamese class. Write 3–5 lines to the teacher: a greeting, your name, its spelling and an email. Use a made-up email ending in @vidu.vn, not your real one.' },
    y: [
      { vi: 'Chào cô lễ phép, có “ạ”.', en: 'Greet the teacher politely, with “ạ”.' },
      { vi: 'Tên và đánh vần tên: tên Việt theo âm (lờ, a, nờ…); tên nước ngoài theo tên chữ cái quốc tế (A, N, N, A…).', en: 'Your name and its spelling: a Vietnamese name by sound (lờ, a, nờ…); a foreign name with international letter names (A /eɪ/, N /ɛn/, N /ɛn/, A /eɪ/…).' },
      { vi: 'Email (giả): Email là …@vidu.vn.', en: 'An email (made-up): Email là …@vidu.vn.' }
    ],
    canDung: [
      { ten: { vi: 'là', en: 'là (to be)' }, tu: ['là'] },
      { ten: { vi: 'email', en: 'email' }, tu: ['email', 'thư điện tử'] },
      { ten: { vi: 'ạ', en: 'ạ (polite word)' }, tu: ['ạ'] }
    ],
    goiYO: 'Em chào cô ạ.',
    mau: 'Em chào cô ạ.\nEm tên là Anna.\nAnna: A, N, N, A.\nEmail là anna@vidu.vn.'
  },
  // 4. Quà văn hoá
  qua: {
    bieu: '📧', ten: 'Đọc email kiểu Việt',
    dong: [
      { chu: 'Người Việt đọc @ là “a còng”, dấu chấm là “chấm”: anna a còng vidu chấm vê nờ.', en: 'Vietnamese people say @ as “a còng” (curled a) and the dot as “chấm”.' },
      { chu: 'Khi đánh vần, dấu thanh đọc sau cùng: hờ, a, ha, huyền, Hà.', en: 'When spelling, the tone comes last: H, A – ha, huyền – Hà.' },
      { chu: 'Hờ, a, ha, huyền, Hà.', en: 'H, A – ha, huyền – Hà.', noi: true }
    ]
  },
  // 5. Bài tiếp
  tiep: { href: '../cv-b0-09/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
