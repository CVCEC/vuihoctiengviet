/* Chương trình CVCEC · Bậc 0 cho người lớn · Bài 4 (cv-b0-04) – Đợt E, theo khuôn bài mẫu cv-b0-01 (CVCEC duyệt 03-12-2026).
   Chủ điểm: nghe-nghiep (Tôi không phải là bác sĩ). Ngữ pháp vui Bậc 0 – trọng tâm: không phải (là) (np-b0-khong-phai).
   Phủ định của "là" là "không phải là", khác phủ định của động từ ("không"). Trò 1 nghe – chọn nghề (tranh).
   Từ hai miền: lái xe (Bắc) / tài xế (Nam). Song ngữ đầy đủ (nutEn). Mọi câu do CVCEC tự soạn; tên người là tên giả. Nhiệm vụ: Viết. */
const BAI_HOC = {
  ma: 'cv-b0-04', bac: 0, so: 4, chuDiem: 'nghe-nghiep', tuyen: 'nguoi-lon', nutEn: true,
  nhan: { vi: 'Bậc 0 cho người lớn · Bài 4', en: 'Level 0 for adults · Lesson 4' },
  ten: 'Tôi không phải là bác sĩ', tenEn: 'I’m not a doctor',
  // 1. Nghe câu mục tiêu (đối chiếu B0 · Nói 2, B0 · Nghe 1, B0 · Viết 1)
  mucTieu: { chu: 'Hôm nay tôi học: nói về nghề nghiệp và cách dùng “không phải là”.', en: 'Today’s lesson: talking about jobs and using “không phải là”.' },
  kyNang: ['nghe', 'doc', 'viet'],
  // 2. Xem mẫu
  mau: {
    hinhDong: ['Tôi', 'không phải là', 'bác sĩ.'],
    congThuc: [
      { chu: 'Tôi' },
      { chu: 'không phải là', nhan: true },
      { chu: 'bác sĩ' }
    ],
    cau: [
      { chu: 'Tôi là giáo viên.', en: 'I am a teacher.' },
      { chu: 'Tôi không phải là bác sĩ.', en: 'I am not a doctor.' },
      { chu: 'Anh ấy không phải là người Mỹ.', en: 'He is not American.' }
    ],
    tuMoi: [
      { chu: 'bác sĩ', nhan: { vi: 'làm ở bệnh viện, chữa bệnh', en: 'doctor' } },
      { chu: 'giáo viên', nhan: { vi: 'dạy học ở trường', en: 'teacher' } },
      { chu: 'kỹ sư', nhan: { vi: 'làm máy móc, nhà cửa, phần mềm', en: 'engineer' } },
      { chu: 'nhân viên', nhan: { vi: 'làm ở công ty, văn phòng', en: 'employee, office worker' } }
    ]
  },
  troChoi: [
    // Trò 1: nghe – chọn nghề (tranh)
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn nghề đúng.', en: 'Listen, pick the job.' },
      luot: [
        { chu: 'Tôi là bác sĩ.', tu: 'bác sĩ', dung: 0, en: 'I am a doctor.', tranh: [
          { bieu: '🩺', ten: 'bác sĩ' },
          { bieu: '💉', ten: 'y tá', loi: 'nghe', goiY: { vi: '“y tá” là nurse. Nghe lại: tiếng đầu là “bác”.', en: '“y tá” is a nurse. Listen again: the first syllable is “bác”.' } },
          { bieu: '🧑‍🏫', ten: 'giáo viên', loi: 'nghe', goiY: { vi: '“giáo viên” là teacher. Nghe lại: tiếng sau giọng lên, gãy ở giữa.', en: '“giáo viên” is a teacher. Listen again: the second syllable rises with a break.' } }
        ] },
        { chu: 'Chị ấy là giáo viên.', tu: 'giáo viên', dung: 1, en: 'She is a teacher.', tranh: [
          { bieu: '🧑‍🌾', ten: 'nông dân', loi: 'nghe', goiY: { vi: '“nông dân” là farmer. Nghe lại: tiếng đầu giọng đi lên.', en: '“nông dân” is a farmer. Listen again: the first syllable rises.' } },
          { bieu: '🧑‍🏫', ten: 'giáo viên' },
          { bieu: '🧑‍🍳', ten: 'đầu bếp', loi: 'nghe', goiY: { vi: '“đầu bếp” là cook. Nghe lại: tiếng sau giọng đều.', en: '“đầu bếp” is a cook. Listen again: the second syllable is level.' } }
        ] },
        { chu: 'Anh ấy là đầu bếp.', tu: 'đầu bếp', dung: 2, en: 'He is a cook.', tranh: [
          { bieu: '🩺', ten: 'bác sĩ', loi: 'nghe', goiY: { vi: '“bác sĩ” là doctor. Nghe lại: tiếng đầu giọng đi xuống.', en: '“bác sĩ” is a doctor. Listen again: the first syllable falls.' } },
          { bieu: '🚕', ten: 'lái xe', loi: 'nghe', goiY: { vi: '“lái xe” là driver. Nghe lại: tiếng đầu là “đầu”.', en: '“lái xe” is a driver. Listen again: the first syllable is “đầu”.' } },
          { bieu: '🧑‍🍳', ten: 'đầu bếp' }
        ] },
        { chu: 'Tôi là kỹ sư.', tu: 'kỹ sư', dung: 0, en: 'I am an engineer.', tranh: [
          { bieu: '👷', ten: 'kỹ sư' },
          { bieu: '🎤', ten: 'ca sĩ', loi: 'nghe', goiY: { vi: '“ca sĩ” là singer. Nghe lại: tiếng sau giọng đều: “sư”.', en: '“ca sĩ” is a singer. Listen again: the second syllable is level: “sư”.' } },
          { bieu: '💉', ten: 'y tá', loi: 'nghe', goiY: { vi: '“y tá” là nurse. Nghe lại: tiếng đầu là “kỹ”.', en: '“y tá” is a nurse. Listen again: the first syllable is “kỹ”.' } }
        ] },
        { chu: 'Bà ấy là nông dân.', tu: 'nông dân', dung: 1, en: 'She is a farmer.', tranh: [
          { bieu: '💼', ten: 'nhân viên', loi: 'nghe', goiY: { vi: '“nhân viên” là office worker. Nghe lại: tiếng đầu là “nông”.', en: '“nhân viên” is an office worker. Listen again: the first syllable is “nông”.' } },
          { bieu: '🧑‍🌾', ten: 'nông dân' },
          { bieu: '🧑‍🍳', ten: 'đầu bếp', loi: 'nghe', goiY: { vi: '“đầu bếp” là cook. Nghe lại: cả hai tiếng đều có giọng đều.', en: '“đầu bếp” is a cook. Listen again: both syllables are level.' } }
        ] },
        { chu: 'Em ấy là sinh viên.', tu: 'sinh viên', dung: 2, en: 'He / she is a university student.', tranh: [
          { bieu: '🧑‍🏫', ten: 'giáo viên', loi: 'nghe', goiY: { vi: '“giáo viên” là teacher. Nghe lại: tiếng đầu giọng đều: “sinh”.', en: '“giáo viên” is a teacher. Listen again: the first syllable is level: “sinh”.' } },
          { bieu: '🎤', ten: 'ca sĩ', loi: 'nghe', goiY: { vi: '“ca sĩ” là singer. Nghe lại: tiếng sau là “viên”.', en: '“ca sĩ” is a singer. Listen again: the second syllable is “viên”.' } },
          { bieu: '🎓', ten: 'sinh viên' }
        ] },
        { chu: 'Anh Nam là lái xe.', tu: 'lái xe', dung: 0, en: 'Nam is a driver. (South: tài xế)', tranh: [
          { bieu: '🚕', ten: 'lái xe' },
          { bieu: '👷', ten: 'kỹ sư', loi: 'nghe', goiY: { vi: '“kỹ sư” là engineer. Nghe lại: tiếng đầu là “lái”.', en: '“kỹ sư” is an engineer. Listen again: the first syllable is “lái”.' } },
          { bieu: '💼', ten: 'nhân viên', loi: 'nghe', goiY: { vi: '“nhân viên” là office worker. Nghe lại: tiếng đầu giọng đi lên.', en: '“nhân viên” is an office worker. Listen again: the first syllable rises.' } }
        ] }
      ] },
    // Trò 2: điền từ – không phải (là) / không / là
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Tôi', sau: 'là bác sĩ. Tôi là y tá.', chon: ['không phải', 'không', 'chưa'], dung: 0, en: 'I am not a doctor. I am a nurse.',
          goiY: [ null,
            { vi: '“không” đứng trước động từ (không ăn). Trước “là” dùng “không phải”.', en: '“không” goes before verbs (không ăn). Before “là” use “không phải”.' },
            { vi: '“chưa” là not yet (Bậc 2). Ở đây dùng “không phải là”.', en: '“chưa” means not yet (Level 2). Here use “không phải là”.' }
          ] },
        { truoc: 'Anh Tom', sau: 'người Mỹ. Anh ấy là người Úc.', chon: ['không phải là', 'không', 'là'], dung: 0, en: 'Tom is not American. He is Australian.',
          goiY: [ null,
            { vi: 'Không nói “không người Mỹ”. Nói: “không phải là người Mỹ”.', en: 'We don’t say “không người Mỹ”. Say “không phải là người Mỹ”.' },
            { vi: 'Câu sau nói anh ấy là người Úc, nên câu này phủ định.', en: 'The next sentence says he is Australian, so this one is negative.' }
          ] },
        { truoc: 'Tôi là giáo viên. Tôi', sau: 'học sinh.', chon: ['không phải là', 'không là', 'không có'], dung: 0, en: 'I am a teacher. I am not a student.',
          goiY: [ null,
            { vi: 'Không nói “không là”. Nói: “không phải là”.', en: 'We don’t say “không là”. Say “không phải là”.' },
            { vi: '“không có” là don’t have. Ở đây dùng “không phải là”.', en: '“không có” means don’t have. Here use “không phải là”.' }
          ] },
        { truoc: 'Tôi không phải là người Pháp. Tôi', sau: 'người Canada.', chon: ['là', 'không', 'không phải là'], dung: 0, en: 'I am not French. I am Canadian.',
          goiY: [ null,
            { vi: 'Câu này khẳng định: Tôi là người Canada.', en: 'This sentence is positive: Tôi là người Canada.' },
            { vi: 'Câu này khẳng định, không phủ định.', en: 'This sentence is positive, not negative.' }
          ] },
        { truoc: 'Anh ấy là', sau: '. Anh ấy làm việc ở bệnh viện.', chon: ['bác sĩ', 'đầu bếp', 'nông dân'], dung: 0, en: 'He is a doctor. He works at a hospital.',
          goiY: [ null,
            { vi: 'Đầu bếp làm ở nhà hàng. Ai làm ở bệnh viện?', en: 'A cook works in a restaurant. Who works in a hospital?' },
            { vi: 'Nông dân làm ở ruộng. Ai làm ở bệnh viện?', en: 'A farmer works in the fields. Who works in a hospital?' }
          ] },
        { truoc: 'Chị ấy làm việc ở trường học. Chị ấy là', sau: '.', chon: ['lái xe', 'giáo viên', 'ca sĩ'], dung: 1, en: 'She works at a school. She is a teacher.',
          goiY: [
            { vi: 'Lái xe làm trên xe. Ai làm ở trường học?', en: 'A driver works in a car. Who works at a school?' }, null,
            { vi: 'Ca sĩ hát. Ai làm ở trường học?', en: 'A singer sings. Who works at a school?' }
          ] },
        { truoc: 'Bà Lan không phải là bác sĩ.', sau: 'là y tá.', chon: ['Bà ấy', 'Anh ấy', 'Em ấy'], dung: 0, en: 'Mrs Lan is not a doctor. She is a nurse.',
          goiY: [ null,
            { vi: '“Anh ấy” là nam. Bà Lan là “bà ấy”.', en: '“Anh ấy” is a man. Mrs Lan is “bà ấy”.' },
            { vi: '“Em ấy” là người nhỏ tuổi. Bà Lan là “bà ấy”.', en: '“Em ấy” is someone young. Mrs Lan is “bà ấy”.' }
          ] }
      ] },
    // Trò 3: xếp câu – là / không phải là + nghề
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (người), la (là / không phải là), nghe (nghề, quốc tịch), dt (làm việc), noi (nơi)
      luot: [
        { manh: [['Tôi', 'chu'], ['không phải là', 'la'], ['bác sĩ.', 'nghe']], tron: [2, 0, 1], en: 'I am not a doctor.' },
        { manh: [['Chị ấy', 'chu'], ['là', 'la'], ['giáo viên.', 'nghe']], tron: [1, 2, 0], en: 'She is a teacher.' },
        { manh: [['Anh Nam', 'chu'], ['không phải là', 'la'], ['kỹ sư.', 'nghe']], tron: [2, 1, 0], en: 'Nam is not an engineer.' },
        { manh: [['Tôi', 'chu'], ['là', 'la'], ['sinh viên.', 'nghe']], tron: [2, 0, 1], en: 'I am a university student.' },
        { manh: [['Bà ấy', 'chu'], ['không phải là', 'la'], ['người Pháp.', 'nghe']], tron: [1, 2, 0], en: 'She is not French.' },
        { manh: [['Anh ấy', 'chu'], ['làm việc', 'dt'], ['ở bệnh viện.', 'noi']], tron: [2, 0, 1], en: 'He works at a hospital.' },
        { manh: [['Tôi', 'chu'], ['không phải là', 'la'], ['ca sĩ.', 'nghe']], tron: [1, 2, 0], en: 'I am not a singer.' }
      ],
      goiY: {
        'la>nghe': { vi: '“là / không phải là” đứng trước nghề.', en: '“là / không phải là” comes before the job.' },
        'dt>noi': { vi: '“làm việc” đứng trước “ở…”.', en: '“làm việc” comes before “ở…”.' },
        'chu': { vi: 'Câu bắt đầu bằng người: Tôi, Anh ấy, Chị ấy…', en: 'Start with the person: Tôi, Anh ấy, Chị ấy…' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  // Đoạn nghe: chị Linh giới thiệu bạn bè và em trai qua ảnh (nói chậm). Khoảng 100 tiếng.
  doanNghe: {
    bieu: '📷', kieu: { vi: 'Lời giới thiệu qua ảnh', en: 'Introducing people in a photo' },
    tinhHuong: { vi: 'Chị Linh cho bạn xem ảnh và giới thiệu từng người.', en: 'Linh shows you a photo and introduces each person.' },
    cau: [
      'Chào bạn. Tôi là Linh.',
      'Tôi là kế toán.',
      'Tôi không phải là giáo viên.',
      'Đây là anh Phong.',
      'Anh Phong là bác sĩ.',
      'Anh ấy làm việc ở bệnh viện.',
      'Còn đây là chị Thu.',
      'Nhiều người nghĩ chị Thu là ca sĩ.',
      'Nhưng chị ấy không phải là ca sĩ.',
      'Chị Thu là giáo viên âm nhạc.',
      'Chị ấy dạy ở một trường học.',
      'Và đây là Bình, em trai tôi.',
      'Bình không phải là kỹ sư.',
      'Bình là sinh viên.',
      'Em ấy sống ở Hà Nội.',
      'Còn bạn, bạn làm nghề gì?'
    ],
    dich: [
      'Hello. I am Linh.',
      'I am an accountant.',
      'I am not a teacher.',
      'This is Phong.',
      'Phong is a doctor.',
      'He works at a hospital.',
      'And this is Thu.',
      'Many people think Thu is a singer.',
      'But she is not a singer.',
      'Thu is a music teacher.',
      'She teaches at a school.',
      'And this is Bình, my younger brother.',
      'Bình is not an engineer.',
      'Bình is a university student.',
      'He lives in Hanoi.',
      'And you – what do you do?'
    ],
    hoi: [
      { hoi: 'Chị Linh làm nghề gì?', en: 'What does Linh do?', chon: ['Giáo viên', 'Kế toán', 'Bác sĩ'], chonEn: ['Teacher', 'Accountant', 'Doctor'], dung: 1 },
      { hoi: 'Anh Phong làm việc ở đâu?', en: 'Where does Phong work?', chon: ['Ở bệnh viện', 'Ở trường học', 'Ở nhà hàng'], chonEn: ['At a hospital', 'At a school', 'At a restaurant'], dung: 0 },
      { hoi: 'Chị Thu là ca sĩ, đúng không?', en: 'Thu is a singer, right?', chon: ['Đúng, chị ấy là ca sĩ.', 'Không, chị ấy là giáo viên âm nhạc.', 'Không, chị ấy là bác sĩ.'], chonEn: ['Yes, she is a singer.', 'No, she is a music teacher.', 'No, she is a doctor.'], dung: 1 },
      { hoi: 'Bình là ai?', en: 'Who is Bình?', chon: ['Kỹ sư', 'Sinh viên, em trai chị Linh', 'Bạn của anh Phong'], chonEn: ['An engineer', 'A student, Linh’s younger brother', 'Phong’s friend'], dung: 1 }
    ]
  },
  // Nhiệm vụ viết: hồ sơ ngắn trên trang mạng công việc (chấm hình thức trên máy, không lưu, không gửi)
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [3, 5],
    tinhHuong: { vi: 'Bạn viết vài câu giới thiệu mình cho nhóm đồng nghiệp người Việt. Nói tên, nghề, và một nghề bạn không làm.', en: 'Write a few sentences introducing yourself to a group of Vietnamese colleagues. Say your name, your job, and one job you don’t do.' },
    y: [
      { vi: 'Nói tên và quốc tịch: Tôi là…', en: 'Say your name and nationality: Tôi là…' },
      { vi: 'Nói nghề của bạn: Tôi là kỹ sư…', en: 'Say your job: Tôi là kỹ sư…' },
      { vi: 'Nói một câu có “không phải là”.', en: 'Write one sentence with “không phải là”.' }
    ],
    canDung: [
      { ten: { vi: 'là', en: 'là (to be)' }, tu: ['là'] },
      { ten: { vi: 'không phải (là)', en: 'không phải (là) (am not)' }, tu: ['không phải'] }
    ],
    goiYO: 'Tôi tên là…',
    mau: 'Tôi tên là Anna.\nTôi là người Canada.\nTôi là kỹ sư.\nTôi không phải là giáo viên.'
  },
  // 4. Quà văn hoá
  qua: {
    bieu: '👩‍🏫', ten: 'Gọi người theo nghề',
    dong: [
      { chu: 'Người Việt gọi thầy giáo là “thầy”, cô giáo là “cô”, cả khi đã lớn.', en: 'Vietnamese people call their teachers “thầy” (male) and “cô” (female), even as adults.' },
      { chu: 'Gặp bác sĩ, người ta hay gọi “bác sĩ” hoặc “anh”, “chị” theo tuổi.', en: 'People often address a doctor as “bác sĩ”, or “anh” / “chị” by age.' },
      { chu: 'Chị làm nghề gì ạ?', en: 'What do you do? (polite)', noi: true }
    ]
  },
  // 5. Bài tiếp
  tiep: { href: '../cv-b0-05/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
