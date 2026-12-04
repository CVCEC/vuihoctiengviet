/* Chương trình CVCEC · Bậc 0 cho người lớn · Bài 10 (cv-b0-10) – Đợt E, theo khuôn bài mẫu cv-b0-01 (CVCEC duyệt 03-12-2026).
   Chủ điểm: cong-viec (Ôn tập: gặp đồng nghiệp mới). Ngữ pháp vui Bậc 0: ôn cả 6 điểm – là · xưng hô · ạ · gì/ai/đâu/nào ·
   không phải (là) · à (hỏi lại). Trò 1 nghe – chọn tổng hợp (nghề, số, quốc tịch, à/ạ, email giả).
   Dữ liệu giả: email @vidu.vn, số điện thoại đầu 012. Song ngữ đầy đủ (nutEn). Mọi câu do CVCEC tự soạn; tên người là tên giả.
   Nhiệm vụ: Viết. Bài cuối Bậc 0 cho người lớn: "Bài tiếp" nối sang cv-b1-01. */
const BAI_HOC = {
  ma: 'cv-b0-10', bac: 0, so: 10, chuDiem: 'cong-viec', tuyen: 'nguoi-lon', nutEn: true,
  nhan: { vi: 'Bậc 0 cho người lớn · Bài 10 · Ôn tập', en: 'Level 0 for adults · Lesson 10 · Review' },
  ten: 'Ôn tập: gặp đồng nghiệp mới', tenEn: 'Review: meeting a new colleague',
  // 1. Nghe câu mục tiêu (đối chiếu B0 · Nghe 1–2, B0 · Nói 2–3, B0 · Viết 1)
  mucTieu: { chu: 'Hôm nay tôi học: chào, giới thiệu mình và hỏi chuyện đồng nghiệp mới.', en: 'Today’s lesson: greeting, introducing yourself and talking with a new colleague.' },
  kyNang: ['nghe', 'doc', 'viet'],
  // 2. Xem mẫu
  mau: {
    hinhDong: ['Chị', 'làm việc', 'ở', 'phòng nào', 'ạ?'],
    congThuc: [
      { chu: 'Chào + chị + ạ' },
      { chu: 'Tôi là… · Tôi không phải là…', nhan: true },
      { chu: '… à? · … gì / ai / đâu / nào?' }
    ],
    cau: [
      { chu: 'Chào chị ạ, tôi là Sara.', en: 'Hello (polite), I’m Sara.' },
      { chu: 'Anh là người Huế à?', en: 'You’re from Huế, right?' },
      { chu: 'Tôi không phải là quản lý.', en: 'I am not the manager.' }
    ],
    tuMoi: [
      { chu: 'đồng nghiệp', nhan: { vi: 'người làm cùng công ty', en: 'colleague' } },
      { chu: 'phòng', nhan: { vi: 'bộ phận trong công ty; căn phòng', en: 'department; room' } },
      { chu: 'trưởng phòng', nhan: { vi: 'người đứng đầu phòng', en: 'head of department' } },
      { chu: 'nhân viên mới', nhan: { vi: 'người mới vào làm', en: 'new employee' } }
    ]
  },
  troChoi: [
    // Trò 1: nghe – chọn tổng hợp
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn đáp án đúng.', en: 'Listen, pick the right answer.' },
      luot: [
        { chu: 'Tôi là kế toán.', tu: 'kế toán', dung: 0, en: 'I am an accountant.', tranh: [
          { bieu: '🧮', ten: 'kế toán' },
          { bieu: '💻', ten: 'kỹ sư', loi: 'nghe', goiY: { vi: 'Nghe lại: tiếng đầu là “kế” – giọng đi lên.', en: 'Listen again: the first syllable is “kế”, rising.' } },
          { bieu: '🧑‍🏫', ten: 'giáo viên', loi: 'nghe', goiY: { vi: 'Nghe lại: tiếng sau là “toán”.', en: 'Listen again: the second syllable is “toán”.' } }
        ] },
        { chu: 'Phòng họp ở tầng mười hai.', tu: 'mười hai', dung: 1, en: 'The meeting room is on the twelfth floor.', tranh: [
          { bieu: '20', ten: 'hai mươi', loi: 'so', goiY: { vi: 'Nghe lại: “mười” đứng trước: mười hai.', en: 'Listen again: “mười” comes first: mười hai.' } },
          { bieu: '12', ten: 'mười hai' },
          { bieu: '2', ten: 'hai', loi: 'so', goiY: { vi: 'Nghe lại: có “mười” trước “hai”.', en: 'Listen again: there is “mười” before “hai”.' } }
        ] },
        { chu: 'Chị ấy là người Hàn Quốc.', tu: 'Hàn Quốc', dung: 2, en: 'She is Korean.', tranh: [
          { bieu: '🇯🇵', ten: 'Nhật', loi: 'nghe', goiY: { vi: 'Nghe lại: hai tiếng, tiếng đầu giọng đi xuống.', en: 'Listen again: two syllables, the first one falls.' } },
          { bieu: '🇹🇭', ten: 'Thái Lan', loi: 'nghe', goiY: { vi: 'Nghe lại: tiếng sau là “Quốc”.', en: 'Listen again: the second syllable is “Quốc”.' } },
          { bieu: '🇰🇷', ten: 'Hàn Quốc' }
        ] },
        { chu: 'Anh là người Úc à?', tu: 'à', dung: 0, en: 'You’re Australian, right?', tranh: [
          { bieu: '❓', ten: 'Anh là người Úc à?' },
          { bieu: '🙏', ten: 'Anh là người Úc ạ.', loi: 'thanh', goiY: { vi: 'Nghe lại tiếng cuối: giọng đi xuống, câu hỏi – “à”.', en: 'Listen again to the last word: it falls, a question – “à”.' } },
          { bieu: '💬', ten: 'Anh là người Úc.', loi: 'nghe', goiY: { vi: 'Nghe lại: cuối câu còn một tiếng nữa.', en: 'Listen again: there is one more word at the end.' } }
        ] },
        { chu: 'Tôi không phải là quản lý.', tu: 'không phải là', dung: 1, en: 'I am not the manager.', tranh: [
          { bieu: '🙆', ten: 'Tôi là quản lý.', loi: 'nghe', goiY: { vi: 'Nghe lại: có “không phải” trước “là”.', en: 'Listen again: there is “không phải” before “là”.' } },
          { bieu: '🙅', ten: 'Tôi không phải là quản lý.' },
          { bieu: '❓', ten: 'Anh là quản lý à?', loi: 'nghe', goiY: { vi: 'Nghe lại: câu bắt đầu bằng “Tôi”, không phải câu hỏi.', en: 'Listen again: it starts with “Tôi”, it isn’t a question.' } }
        ] },
        { chu: 'Em cảm ơn chị ạ.', tu: 'cảm ơn', dung: 2, en: 'Thank you (polite).', tranh: [
          { bieu: '😥', ten: 'xin lỗi', loi: 'nghe', goiY: { vi: 'Nghe lại: “cảm ơn” – giọng xuống rồi lên, rồi đều.', en: 'Listen again: “cảm ơn” – a dip and rise, then level.' } },
          { bieu: '👌', ten: 'không sao', loi: 'nghe', goiY: { vi: 'Nghe lại: không có “không”.', en: 'Listen again: there is no “không”.' } },
          { bieu: '🙏', ten: 'cảm ơn' }
        ] },
        { chu: 'Email là hoa a còng vidu chấm vê nờ.', tu: 'hoa@vidu.vn', dung: 0, en: 'The email is hoa@vidu.vn.', tranh: [
          { bieu: '📧', ten: 'hoa@vidu.vn', doc: false },
          { bieu: '📧', ten: 'hoa.vidu@vn', doc: false, loi: 'ky-hieu', goiY: { vi: 'Nghe lại: sau “hoa” là “a còng” (@).', en: 'Listen again: after “hoa” comes “a còng” (@).' } },
          { bieu: '📧', ten: 'hoa_vidu.vn', doc: false, loi: 'ky-hieu', goiY: { vi: 'Nghe lại: không có “gạch dưới”.', en: 'Listen again: there is no “gạch dưới” (_).' } }
        ] }
      ] },
    // Trò 2: điền từ – ôn 6 điểm Bậc 0
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { bieu: '👩‍💼', boiCanh: { vi: 'Chị trưởng phòng lớn hơn bạn khoảng mười tuổi.', en: 'The head of department is about ten years older than you, a woman.' },
          truoc: 'Em chào', sau: 'ạ.', chon: ['chị', 'em', 'bạn'], dung: 0, en: 'Hello (polite, to an older woman).',
          goiY: [ null,
            { vi: '“em” là người nhỏ tuổi hơn bạn.', en: '“em” is for someone younger than you.' },
            { vi: '“bạn” là người bằng tuổi. Chị ấy lớn hơn bạn.', en: '“bạn” is for someone your age. She is older.' }
          ] },
        { truoc: 'Tôi', sau: 'Sara, nhân viên mới.', chon: ['là', 'gì', 'à'], dung: 0, en: 'I am Sara, the new employee.',
          goiY: [ null,
            { vi: '“gì” dùng để hỏi. Giới thiệu: “Tôi là…”.', en: '“gì” is for asking. To introduce yourself: “Tôi là…”.' },
            { vi: '“à” đứng cuối câu hỏi lại. Giới thiệu: “Tôi là…”.', en: '“à” ends a checking question. To introduce yourself: “Tôi là…”.' }
          ] },
        { truoc: '– Anh làm việc ở phòng', sau: '? – Tôi làm ở phòng kế toán.', chon: ['nào', 'ai', 'đâu'], dung: 0, en: '– Which department do you work in? – I work in accounts.',
          goiY: [ null,
            { vi: '“ai” hỏi người. Hỏi chọn một phòng: “phòng nào?”.', en: '“ai” asks who. To ask which department: “phòng nào?”.' },
            { vi: '“ở đâu” không cần “phòng”. Ở đây: “phòng nào?”.', en: '“ở đâu” doesn’t need “phòng”. Here: “phòng nào?”.' }
          ] },
        { truoc: 'Tôi', sau: 'quản lý. Tôi là nhân viên.', chon: ['không phải là', 'không', 'là'], dung: 0, en: 'I am not the manager. I am an employee.',
          goiY: [ null,
            { vi: 'Trước danh từ nói “không phải là”, không nói “không quản lý”.', en: 'Before a noun say “không phải là”, not “không quản lý”.' },
            { vi: 'Câu sau nói “Tôi là nhân viên”, nên câu này phủ định.', en: 'The next sentence says “Tôi là nhân viên”, so this one is negative.' }
          ] },
        { truoc: '– Chị là người Huế', sau: '? – Vâng, tôi là người Huế.', chon: ['à', 'ạ', 'đâu'], dung: 0, en: '– You’re from Huế, right? – Yes, I’m from Huế.',
          goiY: [ null,
            { vi: '“ạ” là lời lễ phép. Hỏi lại cho chắc: “à?”.', en: '“ạ” is polite. To check: “à?”.' },
            { vi: '“đâu” hỏi nơi chốn chưa biết. Bạn đã đoán: “à?”.', en: '“đâu” asks about an unknown place. You already guess: “à?”.' }
          ] },
        { bieu: '👴', boiCanh: { vi: 'Bác bảo vệ ở cổng công ty chào bạn.', en: 'The older security guard at the company gate greets you.' },
          truoc: 'Cháu chào bác', sau: '.', chon: ['ạ', 'à', 'nhé'], dung: 0, en: 'Hello, sir (polite).',
          goiY: [ null,
            { vi: '“à” dùng để hỏi lại. Chào lễ phép: “ạ”.', en: '“à” is for checking. A polite greeting ends with “ạ”.' },
            { vi: '“nhé” là lời rủ, dặn (Bậc 1). Chào lễ phép: “ạ”.', en: '“nhé” makes a suggestion (Level 1). A polite greeting ends with “ạ”.' }
          ] },
        { truoc: '– Anh Long là', sau: '? – Anh Long là trưởng phòng.', chon: ['ai', 'đâu', 'nào'], dung: 0, en: '– Who is Long? – Long is the head of department.',
          goiY: [ null,
            { vi: '“đâu” hỏi nơi chốn. Hỏi người: “là ai?”.', en: '“đâu” asks where. To ask about a person: “là ai?”.' },
            { vi: '“nào” cần danh từ trước. Hỏi người: “là ai?”.', en: '“nào” needs a noun before it. To ask about a person: “là ai?”.' }
          ] }
      ] },
    // Trò 3: xếp câu – ôn tập
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (người nói / người, vật), chao (chào), xh (người nghe), a (ạ / à), la (là, không phải là), dt (làm việc, được làm việc), noi (thông tin, nơi), hoi (từ hỏi)
      luot: [
        { manh: [['Em', 'chu'], ['chào', 'chao'], ['chị', 'xh'], ['ạ.', 'a']], tron: [3, 1, 0, 2], en: 'Hello (polite, to an older woman).' },
        { manh: [['Tôi', 'chu'], ['là', 'la'], ['nhân viên mới.', 'noi']], tron: [2, 0, 1], en: 'I am the new employee.' },
        { manh: [['Chị', 'chu'], ['làm việc', 'dt'], ['ở phòng nào?', 'hoi']], tron: [1, 2, 0], en: 'Which department do you work in?' },
        { manh: [['Anh', 'chu'], ['là người Huế', 'la'], ['à?', 'a']], tron: [2, 0, 1], en: 'You’re from Huế, right?' },
        { manh: [['Tôi', 'chu'], ['không phải là', 'la'], ['quản lý.', 'noi']], tron: [1, 2, 0], en: 'I am not the manager.' },
        { manh: [['Rất vui', 'chao'], ['được làm việc', 'dt'], ['với anh.', 'xh']], tron: [2, 0, 1], en: 'Nice to be working with you.' },
        { manh: [['Phòng họp', 'chu'], ['ở', 'la'], ['đâu ạ?', 'hoi']], tron: [1, 2, 0], en: 'Where is the meeting room, please?' }
      ],
      goiY: {
        '>a': { vi: '“ạ”, “à” đứng cuối câu.', en: '“ạ” and “à” go at the end.' },
        '>hoi': { vi: 'Từ hỏi đứng cuối câu.', en: 'The question word goes at the end.' },
        'chao>xh': { vi: 'Chào trước, rồi gọi người nghe.', en: 'Greet first, then the person.' },
        'la>noi': { vi: '“là / không phải là” đứng trước thông tin.', en: '“là / không phải là” comes before the information.' },
        'chao>dt': { vi: 'Bắt đầu bằng “Rất vui”.', en: 'Start with “Rất vui”.' },
        'dt>xh': { vi: '“được làm việc” rồi mới “với anh”.', en: '“được làm việc” first, then “với anh”.' },
        'chu': { vi: 'Câu bắt đầu bằng người hoặc vật: Em, Tôi, Chị, Phòng họp…', en: 'Start with the person or thing: Em, Tôi, Chị, Phòng họp…' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  // Đoạn nghe: chị trưởng phòng giới thiệu đồng nghiệp mới trong buổi họp (dữ liệu giả, nói chậm). Khoảng 120 tiếng.
  doanNghe: {
    bieu: '👩‍💼', kieu: { vi: 'Lời giới thiệu trong buổi họp', en: 'An introduction at a meeting' },
    tinhHuong: { vi: 'Sáng thứ Hai, chị Thanh – trưởng phòng – giới thiệu một đồng nghiệp mới.', en: 'Monday morning: Thanh, the head of department, introduces a new colleague.' },
    cau: [
      'Chào cả phòng.',
      'Hôm nay phòng mình có một đồng nghiệp mới.',
      'Đây là anh Daniel.',
      'Anh Daniel là người Úc.',
      'Anh ấy không phải là kế toán.',
      'Anh ấy là kỹ sư phần mềm.',
      'Anh Daniel sống ở quận Ba.',
      'Email là daniel a còng vidu chấm vê nờ.',
      'Số điện thoại: không một hai, sáu sáu sáu, tám tám chín chín.',
      'Bàn làm việc của anh Daniel ở tầng mười, gần cửa sổ.',
      'Anh Daniel nói được một chút tiếng Việt.',
      'Mọi người chào anh Daniel nhé.'
    ],
    dich: [
      'Hello, everyone.',
      'Today our department has a new colleague.',
      'This is Daniel.',
      'Daniel is Australian.',
      'He is not an accountant.',
      'He is a software engineer.',
      'Daniel lives in District 3.',
      'His email is daniel@vidu.vn.',
      'Phone number: 012 666 8899.',
      'Daniel’s desk is on the tenth floor, near the window.',
      'Daniel speaks a little Vietnamese.',
      'Everyone, please say hello to Daniel.'
    ],
    hoi: [
      { hoi: 'Anh Daniel là người nước nào?', en: 'Where is Daniel from?', chon: ['Mỹ', 'Úc', 'Anh'], chonEn: ['The USA', 'Australia', 'England'], dung: 1 },
      { hoi: 'Anh Daniel làm nghề gì?', en: 'What does Daniel do?', chon: ['Kế toán', 'Quản lý', 'Kỹ sư phần mềm'], chonEn: ['Accountant', 'Manager', 'Software engineer'], dung: 2 },
      { hoi: 'Bàn làm việc của anh Daniel ở tầng nào?', en: 'Which floor is Daniel’s desk on?', chon: ['Tầng 10', 'Tầng 12', 'Tầng 2'], chonEn: ['10th floor', '12th floor', '2nd floor'], dung: 0 },
      { hoi: 'Email của anh Daniel là gì?', en: 'What is Daniel’s email?', chon: ['daniel.vidu@vn', 'daniel@vidu.vn', 'daniel_vidu.vn'], chonEn: ['daniel.vidu@vn', 'daniel@vidu.vn', 'daniel_vidu.vn'], dung: 1 }
    ]
  },
  // Nhiệm vụ viết: tin nhắn chào nhóm chat của phòng (chấm hình thức trên máy, không lưu, không gửi)
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [3, 6],
    tinhHuong: { vi: 'Ngày đầu đi làm, bạn viết tin nhắn chào nhóm chat của phòng: chào, giới thiệu mình (tên, quốc tịch, nghề), và hỏi một câu.', en: 'On your first day at work, write a message to your department’s group chat: greet everyone, introduce yourself (name, nationality, job) and ask one question.' },
    y: [
      { vi: 'Chào cả phòng lễ phép, có “ạ”.', en: 'Greet everyone politely, with “ạ”.' },
      { vi: 'Giới thiệu: Tôi là…; có thể thêm “không phải là”.', en: 'Introduce yourself: Tôi là…; you can add “không phải là”.' },
      { vi: 'Hỏi một câu có gì / ai / đâu / nào.', en: 'Ask one question with gì / ai / đâu / nào.' }
    ],
    canDung: [
      { ten: { vi: 'là', en: 'là (to be)' }, tu: ['là'] },
      { ten: { vi: 'ạ', en: 'ạ (polite word)' }, tu: ['ạ'] },
      { ten: { vi: 'một từ hỏi: gì, ai, đâu, nào', en: 'a question word: gì, ai, đâu, nào' }, tu: ['gì', 'ai', 'đâu', 'nào'] }
    ],
    goiYO: 'Chào cả phòng ạ.',
    mau: 'Chào cả phòng ạ.\nTôi là Sara, nhân viên mới.\nTôi là người Canada.\nTôi không phải là kế toán, tôi là kỹ sư.\nPhòng họp ở đâu ạ?'
  },
  // 4. Quà văn hoá
  qua: {
    bieu: '🏢', ten: 'Ngày đầu đi làm',
    dong: [
      { chu: 'Ngày đầu đi làm, người Việt hay chào từng người và tự giới thiệu ngắn.', en: 'On the first day at work, Vietnamese people usually greet each person and give a short introduction.' },
      { chu: 'Ở công ty, đồng nghiệp gọi nhau anh, chị, em theo tuổi; gọi người lớn tuổi hơn là anh, chị kèm tên.', en: 'At work, colleagues call each other anh, chị, em by age; older colleagues are called anh or chị plus their name.' },
      { chu: 'Rất vui được làm việc với mọi người.', en: 'Very happy to be working with you all.', noi: true }
    ]
  },
  // 5. Bài tiếp: sang Bậc 1 cho người lớn
  tiep: { href: '../cv-b1-01/', nhan: { vi: 'Sang Bậc 1 →', en: 'On to Level 1 →' } }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
