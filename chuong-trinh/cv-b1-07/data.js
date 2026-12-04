/* Chương trình CVCEC · Bậc 1 cho người lớn · Bài 7 (cv-b1-07) – Đợt E, theo khuôn bài mẫu cv-b1-01 (CVCEC duyệt 03-12-2026).
   Chủ điểm: cong-viec (nghề nghiệp, nơi làm việc). Ngữ pháp vui Bậc 1: ôn thích, có … không? (và của, mấy).
   Nhiệm vụ: Viết (vài câu giới thiệu công việc). Song ngữ đầy đủ (nutEn). Mọi câu do CVCEC tự soạn. Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'cv-b1-07', bac: 1, so: 7, chuDiem: 'cong-viec', tuyen: 'nguoi-lon', nutEn: true,
  nhan: { vi: 'Bậc 1 cho người lớn · Bài 7', en: 'Level 1 for adults · Lesson 7' },
  ten: 'Công việc của tôi', tenEn: 'My job',
  // 1. Câu mục tiêu (đối chiếu B1 · Nói 1, B1 · Viết 2)
  mucTieu: { chu: 'Hôm nay tôi học: nói và viết vài câu về công việc: làm nghề gì, làm ở đâu, có thích không.', en: 'Today’s lesson: saying and writing a few sentences about your job: what you do, where, and whether you like it.' },
  kyNang: ['nghe', 'doc', 'viet'],
  mau: {
    hinhDong: ['Tôi', 'thích', 'công việc', 'này.'],
    congThuc: [
      { chu: { vi: 'người', en: 'person' } },
      { chu: 'thích · có … không?', nhan: true },
      { chu: { vi: 'công việc', en: 'job, work' } }
    ],
    cau: [
      { chu: 'Tôi là kỹ sư. Tôi làm việc ở một công ty máy tính.', en: 'I’m an engineer. I work at a computer company.' },
      { chu: 'Chị có thích công việc này không? – Có, tôi rất thích.', en: 'Do you like this job? – Yes, I like it a lot.' },
      { chu: 'Anh ấy làm việc từ thứ Hai đến thứ Sáu.', en: 'He works from Monday to Friday.' }
    ],
    tuMoi: [
      { chu: 'làm nghề gì?', nhan: { vi: 'hỏi về nghề nghiệp', en: 'what do you do (for a living)?' } },
      { chu: 'làm việc', nhan: { vi: 'đi làm', en: 'to work' } },
      { chu: 'công ty', nhan: { vi: 'nơi làm việc', en: 'company' } },
      { chu: 'đồng nghiệp', nhan: { vi: 'người làm cùng chỗ', en: 'colleague' } },
      { chu: 'nghỉ', nhan: { vi: 'không đi làm', en: 'to have a day off, to rest' } }
    ]
  },
  troChoi: [
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn tranh đúng.', en: 'Listen, pick the picture.' },
      luot: [
        { chu: 'Tôi là giáo viên.', tu: 'giáo viên', dung: 0, en: 'I’m a teacher.', tranh: [
          { bieu: '🧑‍🏫', ten: 'giáo viên' },
          { bieu: '🧑‍⚕️', ten: 'bác sĩ', loi: 'nghia', goiY: { vi: 'Nghe lại: nghề gì?', en: 'Listen again: which job?' } },
          { bieu: '🧑‍🍳', ten: 'đầu bếp', loi: 'nghia', goiY: { vi: 'Nghe lại: nghề gì?', en: 'Listen again: which job?' } }
        ] },
        { chu: 'Chị ấy làm ở bệnh viện.', tu: 'bệnh viện', dung: 1, en: 'She works at a hospital.', tranh: [
          { bieu: '🏫', ten: 'trường học', loi: 'nghia', goiY: { vi: 'Nghe lại: làm ở đâu?', en: 'Listen again: works where?' } },
          { bieu: '🏥', ten: 'bệnh viện' },
          { bieu: '🏦', ten: 'ngân hàng', loi: 'nghia', goiY: { vi: 'Nghe lại: làm ở đâu?', en: 'Listen again: works where?' } }
        ] },
        { chu: 'Anh ấy là đầu bếp, anh ấy làm ở nhà hàng.', tu: 'đầu bếp', dung: 2, en: 'He is a chef; he works at a restaurant.', tranh: [
          { bieu: '🧑‍💻', ten: 'lập trình viên', loi: 'nghia', goiY: { vi: 'Nghe lại: “đầu bếp”.', en: 'Listen again: “đầu bếp” (chef).' } },
          { bieu: '🧑‍🌾', ten: 'nông dân', loi: 'nghia', goiY: { vi: 'Nghe lại: “đầu bếp”.', en: 'Listen again: “đầu bếp” (chef).' } },
          { bieu: '🧑‍🍳', ten: 'đầu bếp' }
        ] },
        { chu: 'Tôi làm việc ở nhà, trên máy tính.', tu: 'làm ở nhà', dung: 0, en: 'I work from home, on a computer.', tranh: [
          { bieu: '🏠💻', ten: 'làm ở nhà' },
          { bieu: '🏢', ten: 'làm ở văn phòng', loi: 'nghia', goiY: { vi: 'Nghe lại: “ở nhà”.', en: 'Listen again: “ở nhà” (at home).' } },
          { bieu: '🏭', ten: 'làm ở nhà máy', loi: 'nghia', goiY: { vi: 'Nghe lại: “ở nhà”, không phải “nhà máy”.', en: 'Listen again: “ở nhà” (at home), not “nhà máy” (factory).' } }
        ] },
        { chu: 'Bạn tôi là lái xe taxi.', tu: 'lái xe taxi', dung: 1, en: 'My friend is a taxi driver.', tranh: [
          { bieu: '🚌', ten: 'lái xe buýt', loi: 'nghia', goiY: { vi: 'Nghe lại: xe gì?', en: 'Listen again: which vehicle?' } },
          { bieu: '🚕', ten: 'lái xe taxi' },
          { bieu: '🛵📦', ten: 'người giao hàng', loi: 'nghia', goiY: { vi: 'Nghe lại: “lái xe taxi”.', en: 'Listen again: “lái xe taxi” (taxi driver).' } }
        ] },
        { chu: 'Tôi thích công việc này lắm.', tu: 'thích lắm', dung: 2, en: 'I really like this job.', tranh: [
          { bieu: '😞', ten: 'không thích', loi: 'nghia', goiY: { vi: 'Nghe lại: “thích … lắm”.', en: 'Listen again: “thích … lắm” (really like).' } },
          { bieu: '😐', ten: 'bình thường', loi: 'nghia', goiY: { vi: 'Nghe lại: “thích … lắm”.', en: 'Listen again: “thích … lắm” (really like).' } },
          { bieu: '😊', ten: 'rất thích' }
        ] },
        { chu: 'Anh có làm việc vào thứ Bảy không? – Không, tôi nghỉ.', tu: 'nghỉ', dung: 0, en: 'Do you work on Saturdays? – No, I have the day off.', tranh: [
          { bieu: '🛋️', ten: 'nghỉ ở nhà' },
          { bieu: '💼', ten: 'đi làm', loi: 'nghia', goiY: { vi: 'Nghe lại câu trả lời: “Không, tôi nghỉ”.', en: 'Listen to the answer: “No, I’m off”.' } },
          { bieu: '✈️', ten: 'đi du lịch', loi: 'nghia', goiY: { vi: 'Nghe lại: “tôi nghỉ”.', en: 'Listen again: “tôi nghỉ” (I’m off).' } }
        ] }
      ] },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Chị làm nghề', sau: '? – Tôi là bác sĩ.', chon: ['gì', 'đâu', 'mấy'], dung: 0, en: 'What do you do? – I’m a doctor.',
          goiY: [ null,
            { vi: '“đâu” hỏi nơi chốn. Hỏi nghề: “làm nghề gì?”.', en: '“đâu” asks where. To ask about a job: “làm nghề gì?”.' },
            { vi: '“mấy” hỏi số. Hỏi nghề: “làm nghề gì?”.', en: '“mấy” asks how many. To ask about a job: “làm nghề gì?”.' }
          ] },
        { truoc: 'Anh làm việc ở', sau: '? – Ở một ngân hàng.', chon: ['đâu', 'gì', 'ai'], dung: 0, en: 'Where do you work? – At a bank.',
          goiY: [ null,
            { vi: 'Câu trả lời là nơi chốn: hỏi “ở đâu?”.', en: 'The answer is a place: ask “ở đâu?”.' },
            { vi: '“ai” hỏi người. Hỏi nơi chốn: “đâu”.', en: '“ai” asks who. For a place: “đâu”.' }
          ] },
        { truoc: 'Chị', sau: 'thích công việc này không?', chon: ['có', 'là', 'của'], dung: 0, en: 'Do you like this job?',
          goiY: [ null,
            { vi: 'Hỏi có / không: có thích … không?', en: 'Yes/no question: có thích … không?' },
            { vi: '“của” nói ai sở hữu. Cần “có”.', en: '“của” shows the owner. You need “có”.' }
          ] },
        { truoc: 'Tôi rất', sau: 'nấu ăn. Tôi là đầu bếp.', chon: ['thích', 'cần', 'không'], dung: 0, en: 'I really like cooking. I’m a chef.',
          goiY: [ null,
            { vi: 'Nấu ăn là sở thích ở đây: “rất thích”.', en: 'Cooking is something enjoyed here: “rất thích”.' },
            { vi: 'Không nói “rất không”. Dùng “rất thích”.', en: 'You can’t say “rất không”. Use “rất thích”.' }
          ] },
        { truoc: 'Tôi', sau: 'thích làm thêm giờ. Tôi muốn về nhà sớm.', chon: ['không', 'có', 'rất'], dung: 0, en: 'I don’t like working overtime. I want to go home early.',
          goiY: [ null,
            { vi: 'Câu sau: “muốn về nhà sớm”. Vậy là không thích.', en: 'The next sentence says “wants to go home early” – so: doesn’t like it.' },
            { vi: 'Câu sau: “muốn về nhà sớm”. Vậy là không thích.', en: 'The next sentence says “wants to go home early” – so: doesn’t like it.' }
          ] },
        { truoc: 'Đây là bàn làm việc', sau: 'tôi.', chon: ['của', 'có', 'này'], dung: 0, en: 'This is my desk.',
          goiY: [ null,
            { vi: 'Nói bàn là của ai: “của tôi”.', en: 'To say whose desk: “của tôi”.' },
            { vi: '“này” đứng sau đồ vật, không đứng trước “tôi”.', en: '“này” comes after the thing, not before “tôi”.' }
          ] },
        { truoc: 'Anh làm việc mấy', sau: 'một ngày? – Tám tiếng.', chon: ['tiếng', 'người', 'tuổi'], dung: 0, en: 'How many hours a day do you work? – Eight hours.',
          goiY: [ null,
            { vi: 'Câu trả lời “Tám tiếng”: hỏi “mấy tiếng”.', en: 'The answer is “eight hours”: ask “mấy tiếng”.' },
            { vi: 'Câu trả lời “Tám tiếng”: hỏi “mấy tiếng”.', en: 'The answer is “eight hours”: ask “mấy tiếng”.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (người), dt (động từ), o (ở), so, noi (nơi), ng (nghề), hoi (gì), co, tt (thích), dv, phu, rat, cua, la, tg / tg2 (thời gian)
      luot: [
        { manh: [['Tôi', 'chu'], ['làm việc', 'dt'], ['ở', 'o'], ['một', 'so'], ['công ty.', 'noi']], tron: [3, 1, 4, 0, 2], en: 'I work at a company.' },
        { manh: [['Chị', 'chu'], ['làm', 'dt'], ['nghề', 'ng'], ['gì?', 'hoi']], tron: [2, 3, 0, 1], en: 'What do you do?' },
        { manh: [['Anh', 'chu'], ['có', 'co'], ['thích', 'tt'], ['công việc này', 'dv'], ['không?', 'phu']], tron: [4, 2, 0, 3, 1], en: 'Do you like this job?' },
        { manh: [['Tôi', 'chu'], ['rất', 'rat'], ['thích', 'tt'], ['đồng nghiệp', 'dv'], ['của tôi.', 'cua']], tron: [3, 4, 1, 0, 2], en: 'I really like my colleagues.' },
        { manh: [['Chị ấy', 'chu'], ['là', 'la'], ['y tá', 'dv'], ['ở', 'o'], ['bệnh viện.', 'noi']], tron: [2, 4, 0, 3, 1], en: 'She is a nurse at the hospital.' },
        { manh: [['Tôi', 'chu'], ['làm việc', 'dt'], ['từ thứ Hai', 'tg'], ['đến thứ Sáu.', 'tg2']], tron: [2, 3, 1, 0], en: 'I work from Monday to Friday.' },
        { manh: [['Thứ Bảy', 'tg'], ['anh', 'chu'], ['có', 'co'], ['đi làm', 'dt'], ['không?', 'phu']], tron: [3, 4, 1, 0, 2], en: 'Do you work on Saturdays?' }
      ],
      goiY: {
        'dt>o': { vi: '“ở” đứng sau động từ: làm việc ở…', en: '“ở” comes after the verb: làm việc ở…' },
        'o>so': { vi: '“ở” đứng trước nơi: ở một công ty.', en: '“ở” comes before the place.' },
        'o>noi': { vi: '“ở” đứng trước nơi: ở bệnh viện.', en: '“ở” comes before the place.' },
        'so>noi': { vi: 'Số đứng trước nơi: một công ty.', en: 'The number comes before the noun: một công ty.' },
        'dt>ng': { vi: 'làm + nghề + gì?', en: 'làm + nghề + gì?' },
        'ng>hoi': { vi: '“nghề” đứng trước “gì”.', en: '“nghề” comes before “gì”.' },
        'co>tt': { vi: '“có” đứng trước “thích”: có thích … không?', en: '“có” comes before “thích”.' },
        'co>dt': { vi: '“có” đứng trước động từ: có đi làm không?', en: '“có” comes before the verb.' },
        'rat>tt': { vi: '“rất” đứng trước “thích”.', en: '“rất” (very) comes before “thích”.' },
        '>cua': { vi: '“của tôi” đứng sau người, đồ vật.', en: '“của tôi” comes after the person or thing.' },
        'la>dv': { vi: '“là” đứng trước nghề: là y tá.', en: '“là” comes before the job: là y tá.' },
        'tg>tg2': { vi: 'từ … đến …: từ thứ Hai đến thứ Sáu.', en: 'từ … đến … (from … to …).' },
        '>phu': { vi: '“không?” đứng cuối câu hỏi.', en: '“không?” goes at the end of the question.' },
        'phu': { vi: 'Câu hỏi: có … không?', en: 'Question pattern: có … không?' },
        'chu': { vi: 'Câu bắt đầu bằng người.', en: 'Start with the person.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  // Đoạn nghe: chị Lan kể về công việc hướng dẫn viên du lịch. Khoảng 115 tiếng.
  doanNghe: {
    bieu: '🎙️', kieu: { vi: 'Lời kể', en: 'A short talk' },
    tinhHuong: { vi: 'Chị Lan giới thiệu công việc của mình ở câu lạc bộ tiếng Việt.', en: 'Lan talks about her job at a Vietnamese club.' },
    cau: [
      'Xin chào, tôi tên là Lan.',
      'Tôi là hướng dẫn viên du lịch.',
      'Tôi làm việc ở một công ty du lịch nhỏ ở Đà Nẵng.',
      'Công ty tôi có mười hai nhân viên.',
      'Tôi đưa khách đi thăm Hội An, Huế và Bà Nà.',
      'Khách của tôi là người Úc, người Mỹ và người Hàn Quốc.',
      'Tôi nói tiếng Anh với khách, và dạy khách vài câu tiếng Việt.',
      'Tôi rất thích công việc này, vì tôi thích gặp người mới.',
      'Nhưng công việc của tôi cũng rất mệt.',
      'Tôi không có nhiều ngày nghỉ vào mùa hè.',
      'Còn các bạn? Các bạn làm nghề gì? Các bạn có thích công việc của mình không?'
    ],
    dich: [
      'Hello, my name is Lan.',
      'I’m a tour guide.',
      'I work at a small travel company in Đà Nẵng.',
      'My company has twelve employees.',
      'I take visitors to Hội An, Huế and Bà Nà.',
      'My visitors are Australian, American and Korean.',
      'I speak English with them, and teach them a few Vietnamese phrases.',
      'I really like this job, because I like meeting new people.',
      'But my job is also very tiring.',
      'I don’t get many days off in summer.',
      'And you? What do you do? Do you like your jobs?'
    ],
    hoi: [
      { hoi: 'Chị Lan làm nghề gì?', en: 'What does Lan do?', chon: ['Giáo viên', 'Hướng dẫn viên du lịch', 'Nhân viên khách sạn'], chonEn: ['Teacher', 'Tour guide', 'Hotel staff'], dung: 1 },
      { hoi: 'Công ty của chị Lan ở đâu?', en: 'Where is Lan’s company?', chon: ['Ở Hội An', 'Ở Huế', 'Ở Đà Nẵng'], chonEn: ['In Hội An', 'In Huế', 'In Đà Nẵng'], dung: 2 },
      { hoi: 'Chị Lan có thích công việc của mình không?', en: 'Does Lan like her job?', chon: ['Có, rất thích', 'Không, không thích', 'Chỉ thích vào mùa hè'], chonEn: ['Yes, very much', 'No, she doesn’t', 'Only in summer'], dung: 0 },
      { hoi: 'Công ty có mấy nhân viên?', en: 'How many employees does the company have?', chon: ['Mười người', 'Mười hai người', 'Hai mươi người'], chonEn: ['Ten', 'Twelve', 'Twenty'], dung: 1 }
    ]
  },
  // Nhiệm vụ viết: giới thiệu công việc (máy chấm hình thức trên máy; bài viết không lưu, không gửi)
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [3, 5],
    tinhHuong: { vi: 'Bạn vào một nhóm học tiếng Việt trên mạng. Hãy viết vài câu giới thiệu công việc của mình (có thể là công việc tưởng tượng).', en: 'You join an online Vietnamese study group. Write a few sentences about your job (it can be an imaginary job).' },
    y: [
      { vi: 'Bạn làm nghề gì, làm ở đâu.', en: 'What you do and where you work.' },
      { vi: 'Bạn có thích công việc này không.', en: 'Whether you like your job.' },
      { vi: 'Hỏi lại các bạn một câu “có … không?”.', en: 'Ask the group one “có … không?” question.' }
    ],
    canDung: [
      { ten: { vi: 'là / làm', en: 'là / làm (be / work as)' }, tu: ['là', 'làm'] },
      { ten: { vi: 'thích', en: 'thích (like)' }, tu: ['thích'] },
      { ten: { vi: 'câu hỏi có … không?', en: 'a có … không? question' }, tu: ['không'] }
    ],
    goiYO: 'Tôi là…',
    mau: 'Tôi là kế toán.\nTôi làm việc ở một công ty nhỏ ở Toronto.\nTôi khá thích công việc này, vì đồng nghiệp của tôi rất vui.\nCòn các bạn, các bạn có thích công việc của mình không?'
  },
  qua: {
    bieu: '💼', ten: 'Ở chỗ làm',
    dong: [
      { chu: 'Ở chỗ làm, người Việt thường gọi đồng nghiệp là anh, chị, em theo tuổi.', en: 'At work, Vietnamese people usually call colleagues anh, chị or em depending on age.' },
      { chu: 'Nhiều nơi có giờ nghỉ trưa khá dài; có người ăn trưa rồi ngủ một chút.', en: 'Many workplaces have a fairly long lunch break; some people eat and then take a short nap.' },
      { chu: 'Anh làm nghề gì ạ?', en: 'What do you do?', noi: true }
    ]
  },
  tiep: { href: '../cv-b1-08/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
