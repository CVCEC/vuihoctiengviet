/* Chương trình CVCEC · Bậc 1 cho người lớn · Bài 10 (cv-b1-10) – Đợt E, theo khuôn bài mẫu cv-b1-01 (CVCEC duyệt 03-12-2026).
   Chủ điểm: giay-to (điền phiếu đăng ký). Ngữ pháp vui Bậc 1: ôn là (Bậc 0), của (np-b1-cua-nay-kia); ôn không phải là.
   Dữ liệu giả: mọi tên, số điện thoại (0123 456 789 – đầu số không còn dùng), email @vidu.vn đều là giả.
   Bài KHÔNG thu thông tin thật: không có ô nhập thông tin cá nhân; nhiệm vụ nói dùng thẻ giả; máy không lưu gì.
   Nhiệm vụ: Nói (trả lời nhân viên điền phiếu, theo thẻ giả). Song ngữ đầy đủ (nutEn). Mọi câu do CVCEC tự soạn. Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'cv-b1-10', bac: 1, so: 10, chuDiem: 'giay-to', tuyen: 'nguoi-lon', nutEn: true,
  nhan: { vi: 'Bậc 1 cho người lớn · Bài 10', en: 'Level 1 for adults · Lesson 10' },
  ten: 'Điền phiếu đăng ký', tenEn: 'Filling in a form',
  // 1. Câu mục tiêu (đối chiếu B1 · Đọc 2, B1 · Nói 2)
  mucTieu: { chu: 'Tôi hiểu được các mục trên phiếu đăng ký và trả lời được câu hỏi: tên, quốc tịch, nghề nghiệp, số điện thoại.', en: 'I can understand the items on a registration form and answer questions about name, nationality, job and phone number.' },
  kyNang: ['nghe', 'noi', 'doc'],
  mau: {
    hinhDong: ['Tên', 'của', 'chị', 'là', 'gì?'],
    congThuc: [
      { chu: { vi: 'tên · số điện thoại · nghề nghiệp', en: 'name · phone number · job' } },
      { chu: 'của', nhan: true },
      { chu: { vi: 'người', en: 'person' } },
      { chu: 'là', nhan: true },
      { chu: '…' }
    ],
    cau: [
      { chu: 'Tên của chị là gì? – Tên tôi là Anna Lee.', en: 'What is your name? – My name is Anna Lee.' },
      { chu: 'Số điện thoại của anh là bao nhiêu?', en: 'What is your phone number?' },
      { chu: 'Nghề nghiệp của tôi là y tá.', en: 'My occupation is nurse.' }
    ],
    tuMoi: [
      { chu: 'họ và tên', nhan: { vi: 'họ trước, tên sau', en: 'full name (family name first)' } },
      { chu: 'quốc tịch', nhan: { vi: 'người nước nào', en: 'nationality' } },
      { chu: 'nghề nghiệp', nhan: { vi: 'làm nghề gì', en: 'occupation' } },
      { chu: 'số điện thoại', nhan: { vi: 'đọc từng số: không một hai…', en: 'phone number (read digit by digit)' } },
      { chu: 'ký tên', nhan: { vi: 'viết chữ ký', en: 'to sign' } }
    ]
  },
  troChoi: [
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn tranh đúng.', en: 'Listen, pick the picture.' },
      luot: [
        { chu: 'Xin anh cho biết họ và tên.', tu: 'họ và tên', dung: 0, en: 'Please tell me your full name.', tranh: [
          { bieu: '🪪', ten: 'họ và tên' },
          { bieu: '📞', ten: 'số điện thoại', loi: 'nghia', goiY: { vi: 'Nghe lại: “họ và tên”.', en: 'Listen again: “họ và tên” (full name).' } },
          { bieu: '🏠', ten: 'địa chỉ', loi: 'nghia', goiY: { vi: 'Nghe lại: “họ và tên”.', en: 'Listen again: “họ và tên” (full name).' } }
        ] },
        { chu: 'Số điện thoại của chị là bao nhiêu?', tu: 'số điện thoại', dung: 1, en: 'What is your phone number?', tranh: [
          { bieu: '📧', ten: 'email', loi: 'nghia', goiY: { vi: 'Nghe lại: “số điện thoại”.', en: 'Listen again: “số điện thoại” (phone number).' } },
          { bieu: '📞', ten: 'số điện thoại' },
          { bieu: '💼', ten: 'nghề nghiệp', loi: 'nghia', goiY: { vi: 'Nghe lại: “số điện thoại”.', en: 'Listen again: “số điện thoại” (phone number).' } }
        ] },
        { chu: 'Chị ghi địa chỉ email ở đây.', tu: 'email', dung: 2, en: 'Write your email address here.', tranh: [
          { bieu: '🏠', ten: 'địa chỉ nhà', loi: 'nghia', goiY: { vi: 'Nghe lại: địa chỉ “email”.', en: 'Listen again: “email” address.' } },
          { bieu: '✍️', ten: 'chữ ký', loi: 'nghia', goiY: { vi: 'Nghe lại: “email”.', en: 'Listen again: “email”.' } },
          { bieu: '📧', ten: 'email' }
        ] },
        { chu: 'Nghề nghiệp của tôi là kỹ sư.', tu: 'kỹ sư', dung: 0, en: 'My occupation is engineer.', tranh: [
          { bieu: '👷', ten: 'kỹ sư' },
          { bieu: '🧑‍🏫', ten: 'giáo viên', loi: 'nghia', goiY: { vi: 'Nghe lại: nghề gì?', en: 'Listen again: which job?' } },
          { bieu: '🧑‍⚕️', ten: 'bác sĩ', loi: 'nghia', goiY: { vi: 'Nghe lại: nghề gì?', en: 'Listen again: which job?' } }
        ] },
        { chu: 'Anh ấy là người Úc.', tu: 'người Úc', dung: 1, en: 'He is Australian.', tranh: [
          { bieu: '🇨🇦', ten: 'người Canada', loi: 'nghia', goiY: { vi: 'Nghe lại: người nước nào?', en: 'Listen again: which country?' } },
          { bieu: '🇦🇺', ten: 'người Úc' },
          { bieu: '🇺🇸', ten: 'người Mỹ', loi: 'nghia', goiY: { vi: 'Nghe lại: người nước nào?', en: 'Listen again: which country?' } }
        ] },
        { chu: 'Chị ký tên ở cuối phiếu nhé.', tu: 'ký tên', dung: 2, en: 'Please sign at the bottom of the form.', tranh: [
          { bieu: '📷', ten: 'dán ảnh', loi: 'nghia', goiY: { vi: 'Nghe lại: “ký tên”.', en: 'Listen again: “ký tên” (sign).' } },
          { bieu: '📞', ten: 'ghi số điện thoại', loi: 'nghia', goiY: { vi: 'Nghe lại: “ký tên”.', en: 'Listen again: “ký tên” (sign).' } },
          { bieu: '✍️', ten: 'ký tên' }
        ] },
        { chu: 'Đây là thẻ thư viện của anh.', tu: 'thẻ thư viện', dung: 0, en: 'Here is your library card.', tranh: [
          { bieu: '🪪📚', ten: 'thẻ thư viện' },
          { bieu: '🎫', ten: 'vé xe', loi: 'nghia', goiY: { vi: 'Nghe lại: “thẻ thư viện”.', en: 'Listen again: “thẻ thư viện” (library card).' } },
          { bieu: '📕', ten: 'quyển sách', loi: 'nghia', goiY: { vi: 'Nghe lại: “thẻ thư viện”.', en: 'Listen again: “thẻ thư viện” (library card).' } }
        ] }
      ] },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Tên', sau: 'chị là gì ạ?', chon: ['của', 'là', 'có'], dung: 0, en: 'What is your name?',
          goiY: [ null,
            { vi: '“là” đã ở sau. Trước người: “của”.', en: '“là” comes later. Before the person: “của”.' },
            { vi: 'Nói tên là của ai: “tên của chị”.', en: 'To say whose name: “tên của chị”.' }
          ] },
        { truoc: 'Tôi', sau: 'người Canada.', chon: ['là', 'của', 'có'], dung: 0, en: 'I am Canadian.',
          goiY: [ null,
            { vi: '“của” nói ai sở hữu. Nói quốc tịch: “Tôi là người…”.', en: '“của” shows the owner. For nationality: “Tôi là người…”.' },
            { vi: 'Nói quốc tịch: “Tôi là người…”.', en: 'For nationality: “Tôi là người…”.' }
          ] },
        { truoc: 'Số điện thoại của anh', sau: 'bao nhiêu?', chon: ['là', 'của', 'mấy'], dung: 0, en: 'What is your phone number?',
          goiY: [ null,
            { vi: '“của anh” đã có. Trước “bao nhiêu” cần “là”.', en: '“của anh” is already there. Before “bao nhiêu” you need “là”.' },
            { vi: '“bao nhiêu” đã là từ hỏi. Cần “là”.', en: '“bao nhiêu” is already the question word. You need “là”.' }
          ] },
        { truoc: 'Đây là địa chỉ email', sau: 'tôi.', chon: ['của', 'là', 'này'], dung: 0, en: 'This is my email address.',
          goiY: [ null,
            { vi: 'Trước người sở hữu: “của”.', en: 'Before the owner: “của”.' },
            { vi: '“này” đứng sau đồ vật, không đứng trước “tôi”.', en: '“này” comes after the thing, not before “tôi”.' }
          ] },
        { bieu: '📋', boiCanh: { vi: 'Trên phiếu: “Nghề nghiệp: giáo viên”.', en: 'On the form: “Occupation: teacher”.' },
          truoc: 'Nghề nghiệp của chị ấy', sau: 'giáo viên.', chon: ['là', 'của', 'ở'], dung: 0, en: 'Her occupation is teacher.',
          goiY: [ null,
            { vi: '“của chị ấy” đã có. Cần “là”.', en: '“của chị ấy” is already there. You need “là”.' },
            { vi: '“ở” chỉ nơi chốn. Nghề: “là giáo viên”.', en: '“ở” is for places. For a job: “là giáo viên”.' }
          ] },
        { truoc: 'Anh ấy', sau: 'phải là sinh viên, anh ấy là kỹ sư.', chon: ['không', 'có', 'là'], dung: 0, en: 'He isn’t a student; he’s an engineer.',
          goiY: [ null,
            { vi: 'Phủ định của “là”: “không phải là”.', en: 'The negative of “là” is “không phải là”.' },
            { vi: 'Phủ định của “là”: “không phải là”.', en: 'The negative of “là” is “không phải là”.' }
          ] },
        { truoc: 'Xin lỗi, đây', sau: 'phiếu đăng ký của ai?', chon: ['là', 'của', 'có'], dung: 0, en: 'Excuse me, whose registration form is this?',
          goiY: [ null,
            { vi: '“của ai” đã có ở sau. Cần “Đây là…”.', en: '“của ai” is already there. You need “Đây là…”.' },
            { vi: 'Giới thiệu đồ vật: “Đây là…”.', en: 'To introduce something: “Đây là…”.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: dv (mục trên phiếu, đồ vật), cua (của), ai (người), la (là), hoi (gì / bao nhiêu), chu, ng (người), qt (nước), tl / tl2 (câu trả lời), kp (không phải là), dt, noi, nhe
      luot: [
        { manh: [['Tên', 'dv'], ['của', 'cua'], ['chị', 'ai'], ['là', 'la'], ['gì?', 'hoi']], tron: [3, 0, 4, 2, 1], en: 'What is your name?' },
        { manh: [['Tôi', 'chu'], ['là', 'la'], ['người', 'ng'], ['Canada.', 'qt']], tron: [2, 3, 0, 1], en: 'I am Canadian.' },
        { manh: [['Số điện thoại', 'dv'], ['của', 'cua'], ['anh', 'ai'], ['là', 'la'], ['bao nhiêu?', 'hoi']], tron: [4, 2, 0, 3, 1], en: 'What is your phone number?' },
        { manh: [['Nghề nghiệp', 'dv'], ['của tôi', 'cua'], ['là', 'la'], ['kỹ sư.', 'tl']], tron: [2, 3, 1, 0], en: 'My occupation is engineer.' },
        { manh: [['Đây', 'chu'], ['là', 'la'], ['thẻ thư viện', 'dv'], ['của', 'cua'], ['anh.', 'ai']], tron: [2, 4, 0, 3, 1], en: 'Here is your library card.' },
        { manh: [['Chị ấy', 'chu'], ['không phải là', 'kp'], ['sinh viên,', 'tl'], ['chị ấy là', 'la'], ['giáo viên.', 'tl2']], tron: [3, 1, 4, 0, 2], en: 'She isn’t a student; she’s a teacher.' },
        { manh: [['Anh', 'chu'], ['ký tên', 'dt'], ['ở đây', 'noi'], ['nhé.', 'nhe']], tron: [2, 3, 0, 1], en: 'Please sign here.' }
      ],
      goiY: {
        'dv>cua': { vi: '“của” đứng sau mục: tên của chị.', en: '“của” comes after the item: tên của chị.' },
        'cua>ai': { vi: '“của” đứng trước người: của chị.', en: '“của” comes before the person.' },
        'ai>la': { vi: 'Người trước, “là” sau: tên của chị là…', en: 'The person first, then “là”: tên của chị là…' },
        'dv>la': { vi: 'Nói mục trước: nghề nghiệp của tôi là…', en: 'Say the item first: nghề nghiệp của tôi là…' },
        '>hoi': { vi: 'Từ hỏi đứng cuối: là gì? là bao nhiêu?', en: 'The question word goes last: là gì? là bao nhiêu?' },
        'la>ng': { vi: '“là” đứng trước “người”: là người Canada.', en: '“là” comes before “người”.' },
        'ng>qt': { vi: '“người” + tên nước: người Canada.', en: '“người” + country: người Canada.' },
        'la>dv': { vi: '“là” đứng trước đồ vật: Đây là thẻ…', en: '“là” comes before the thing: Đây là thẻ…' },
        'kp>tl': { vi: '“không phải là” đứng trước nghề.', en: '“không phải là” comes before the job.' },
        'tl>la': { vi: 'Nói vế “không phải là…” trước.', en: 'Say the “không phải là…” part first.' },
        'dt>noi': { vi: '“ở đây” đứng sau việc làm: ký tên ở đây.', en: '“ở đây” comes after the action.' },
        '>nhe': { vi: '“nhé” đứng cuối câu.', en: '“nhé” goes at the end.' },
        'chu': { vi: 'Câu bắt đầu bằng người hoặc “Đây”.', en: 'Start with the person or “Đây”.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  // Đoạn nghe: làm thẻ thư viện – nhân viên hỏi, chị Anna trả lời (dữ liệu giả). Khoảng 115 tiếng.
  doanNghe: {
    bieu: '📋', kieu: { vi: 'Hội thoại', en: 'Conversation' },
    tinhHuong: { vi: 'Chị Anna làm thẻ thư viện. Nhân viên hỏi để điền phiếu. (Tên và số điện thoại trong bài là giả.)', en: 'Anna is getting a library card. The librarian asks questions to fill in the form. (The name and phone number are made up.)' },
    cau: [
      '– Chào chị. Chị muốn làm thẻ thư viện phải không ạ?',
      '– Vâng. Tôi cần điền phiếu này à?',
      '– Vâng, chị điền phiếu đăng ký này nhé. Tên của chị là gì ạ?',
      '– Tên tôi là Anna Lee. Anna là tên, Lee là họ.',
      '– Chị là người nước nào ạ?',
      '– Tôi là người Canada.',
      '– Nghề nghiệp của chị là gì?',
      '– Tôi là y tá ở một bệnh viện quốc tế.',
      '– Số điện thoại của chị là bao nhiêu ạ?',
      '– Không một hai ba, bốn năm sáu, bảy tám chín.',
      '– Chị ký tên ở cuối phiếu nhé. Đây là thẻ thư viện của chị.',
      '– Thẻ này dùng một năm. Mỗi lần chị mượn được năm quyển sách.'
    ],
    dich: [
      '– Hello. You’d like a library card, right?',
      '– Yes. Do I need to fill in this form?',
      '– Yes, please fill in this registration form. What is your name?',
      '– My name is Anna Lee. Anna is my first name, Lee is my family name.',
      '– What nationality are you?',
      '– I’m Canadian.',
      '– What is your occupation?',
      '– I’m a nurse at an international hospital.',
      '– What is your phone number?',
      '– Zero one two three, four five six, seven eight nine.',
      '– Please sign at the bottom of the form. Here is your library card.',
      '– The card is valid for one year. You can borrow five books at a time.'
    ],
    hoi: [
      { hoi: 'Họ của chị Anna là gì?', en: 'What is Anna’s family name?', chon: ['Anna', 'Lee', 'Canada'], chonEn: ['Anna', 'Lee', 'Canada'], dung: 1 },
      { hoi: 'Chị Anna làm nghề gì?', en: 'What does Anna do?', chon: ['Bác sĩ', 'Y tá', 'Giáo viên'], chonEn: ['Doctor', 'Nurse', 'Teacher'], dung: 1 },
      { hoi: 'Thẻ thư viện dùng mấy năm?', en: 'How many years is the library card valid for?', chon: ['Một năm', 'Hai năm', 'Năm năm'], chonEn: ['One year', 'Two years', 'Five years'], dung: 0 },
      { hoi: 'Mỗi lần chị Anna mượn được mấy quyển sách?', en: 'How many books can Anna borrow at a time?', chon: ['Ba quyển', 'Năm quyển', 'Mười quyển'], chonEn: ['Three', 'Five', 'Ten'], dung: 1 }
    ]
  },
  // Nhiệm vụ nói: trả lời nhân viên theo THẺ GIẢ (không dùng thông tin thật; ghi âm chỉ trên máy, không gửi, không lưu)
  nhiemVu: {
    loai: 'noi',
    tinhHuong: { vi: 'Bạn đăng ký một lớp học bơi. Nhân viên hỏi để điền phiếu. Hãy đóng vai người trên thẻ giả này, không dùng thông tin thật của bạn: Tom Smith · người Úc · giáo viên · 0123 456 789.', en: 'You are signing up for a swimming class. The staff member asks questions to fill in the form. Play the person on this made-up card – do not use your real details: Tom Smith · Australian · teacher · 0123 456 789.' },
    y: [
      { vi: 'Nói họ tên và quốc tịch (theo thẻ).', en: 'Say the name and nationality (from the card).' },
      { vi: 'Nói nghề nghiệp và số điện thoại (theo thẻ), có “của tôi là…”.', en: 'Say the job and phone number (from the card), using “của tôi là…”.' },
      { vi: 'Hỏi: Tôi ký tên ở đâu ạ?', en: 'Ask: Tôi ký tên ở đâu ạ? (Where do I sign?)' }
    ],
    cauTruc: { vi: 'Tên tôi là… · Tôi là người… · … của tôi là…', en: 'Tên tôi là… (my name is) · Tôi là người… (I am …) · … của tôi là… (my … is)' },
    mau: [
      'Tên tôi là Tom Smith, Smith là họ.',
      'Tôi là người Úc.',
      'Nghề nghiệp của tôi là giáo viên.',
      'Số điện thoại của tôi là không một hai ba, bốn năm sáu, bảy tám chín.',
      'Tôi ký tên ở đâu ạ?'
    ],
    mauEn: [
      'My name is Tom Smith; Smith is my family name.',
      'I’m Australian.',
      'My occupation is teacher.',
      'My phone number is 0123 456 789.',
      'Where do I sign?'
    ]
  },
  qua: {
    bieu: '🪪', ten: 'Tên người Việt',
    dong: [
      { chu: 'Tên người Việt thường có ba phần: họ, tên đệm, tên. Ví dụ: Nguyễn Thị Mai.', en: 'Vietnamese names usually have three parts: family name, middle name, given name. Example: Nguyễn Thị Mai.' },
      { chu: 'Người Việt gọi nhau bằng tên: gọi “chị Mai”, không gọi “chị Nguyễn”.', en: 'People are called by their given name: “chị Mai”, not “chị Nguyễn”.' },
      { chu: 'Tên của chị là gì ạ?', en: 'What is your name?', noi: true }
    ]
  },
  tiep: { href: '../cv-b1-11/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
