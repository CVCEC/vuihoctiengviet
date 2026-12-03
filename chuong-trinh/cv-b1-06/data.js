/* Chương trình CVCEC · Bậc 1 cho người lớn · Bài 6 (cv-b1-06) – Đợt E, theo khuôn bài mẫu cv-b1-01 (CVCEC duyệt 03-12-2026).
   Chủ điểm: hoi-duong (hỏi đường đơn giản). Ngữ pháp vui Bậc 1: ôn "đâu" (từ hỏi Bậc 0), "đi" (đi thẳng, đi bộ; "đi" cuối câu để rủ).
   Nhiệm vụ: Nói (hỏi đường đến hiệu thuốc). Song ngữ đầy đủ (nutEn). Mọi câu do CVCEC tự soạn. Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'cv-b1-06', bac: 1, so: 6, chuDiem: 'hoi-duong', tuyen: 'nguoi-lon', nutEn: true,
  nhan: { vi: 'Bậc 1 cho người lớn · Bài 6', en: 'Level 1 for adults · Lesson 6' },
  ten: 'Hỏi đường đơn giản', tenEn: 'Asking the way: the basics',
  // 1. Câu mục tiêu (đối chiếu B1 · Nghe 1, B1 · Nói 2)
  mucTieu: { chu: 'Tôi hỏi được một nơi ở đâu và hiểu lời chỉ đường đơn giản: đi thẳng, rẽ trái, rẽ phải.', en: 'I can ask where a place is and understand simple directions: go straight, turn left, turn right.' },
  kyNang: ['nghe', 'noi', 'doc'],
  mau: {
    hinhDong: ['Ga tàu', 'ở đâu', 'ạ?'],
    noi: '→',
    congThuc: [
      { chu: { vi: 'nơi', en: 'place' } },
      { chu: 'ở đâu?', nhan: true },
      { chu: 'đi thẳng · rẽ trái · rẽ phải', nhan: true }
    ],
    cau: [
      { chu: 'Xin lỗi, hiệu thuốc ở đâu ạ?', en: 'Excuse me, where is the pharmacy?' },
      { chu: 'Anh đi thẳng, rồi rẽ trái.', en: 'Go straight, then turn left.' },
      { chu: 'Ngân hàng ở bên phải, gần siêu thị.', en: 'The bank is on the right, near the supermarket.' }
    ],
    tuMoi: [
      { chu: 'đi thẳng', nhan: { vi: 'đi tiếp, không rẽ', en: 'go straight on' } },
      { chu: 'rẽ trái · rẽ phải', nhan: { vi: 'miền Nam: quẹo trái, quẹo phải', en: 'turn left · turn right (South: quẹo)' } },
      { chu: 'ngã tư', nhan: { vi: 'chỗ hai đường gặp nhau', en: 'crossroads' } },
      { chu: 'gần · xa', nhan: { vi: 'gần: đi bộ được', en: 'near · far' } },
      { chu: 'bên cạnh', nhan: { vi: 'ngay sát', en: 'next to' } }
    ]
  },
  troChoi: [
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn tranh đúng.', en: 'Listen, pick the picture.' },
      luot: [
        { chu: 'Anh đi thẳng.', tu: 'đi thẳng', dung: 0, en: 'Go straight.', tranh: [
          { bieu: '⬆️', ten: 'đi thẳng' },
          { bieu: '⬅️', ten: 'rẽ trái', loi: 'nghia', goiY: { vi: 'Nghe lại: “đi thẳng”.', en: 'Listen again: “đi thẳng” (go straight).' } },
          { bieu: '➡️', ten: 'rẽ phải', loi: 'nghia', goiY: { vi: 'Nghe lại: “đi thẳng”.', en: 'Listen again: “đi thẳng” (go straight).' } }
        ] },
        { chu: 'Chị rẽ trái ở ngã tư.', tu: 'rẽ trái', dung: 1, en: 'Turn left at the crossroads.', tranh: [
          { bieu: '➡️', ten: 'rẽ phải', loi: 'nghia', goiY: { vi: 'Nghe lại: trái hay phải?', en: 'Listen again: left or right?' } },
          { bieu: '⬅️', ten: 'rẽ trái' },
          { bieu: '⬆️', ten: 'đi thẳng', loi: 'nghia', goiY: { vi: 'Nghe lại: có “rẽ” không?', en: 'Listen again: is there “rẽ” (turn)?' } }
        ] },
        { chu: 'Bệnh viện ở đâu ạ?', tu: 'bệnh viện', dung: 2, en: 'Where is the hospital?', tranh: [
          { bieu: '🏦', ten: 'ngân hàng', loi: 'nghia', goiY: { vi: 'Nghe lại: nơi nào?', en: 'Listen again: which place?' } },
          { bieu: '🏫', ten: 'trường học', loi: 'nghia', goiY: { vi: 'Nghe lại: nơi nào?', en: 'Listen again: which place?' } },
          { bieu: '🏥', ten: 'bệnh viện' }
        ] },
        { chu: 'Ga tàu ở gần đây.', tu: 'ga tàu', dung: 0, en: 'The train station is near here.', tranh: [
          { bieu: '🚉', ten: 'ga tàu' },
          { bieu: '🚏', ten: 'bến xe buýt', loi: 'nghia', goiY: { vi: 'Nghe lại: “ga tàu”.', en: 'Listen again: “ga tàu” (train station).' } },
          { bieu: '✈️', ten: 'sân bay', loi: 'nghia', goiY: { vi: 'Nghe lại: “ga tàu”.', en: 'Listen again: “ga tàu” (train station).' } }
        ] },
        { chu: 'Đi thẳng, rồi rẽ phải.', tu: 'đi thẳng, rẽ phải', dung: 1, en: 'Go straight, then turn right.', tranh: [
          { bieu: '⬆️⬅️', ten: 'đi thẳng, rẽ trái', loi: 'nghia', goiY: { vi: 'Nghe lại: rẽ trái hay rẽ phải?', en: 'Listen again: left or right?' } },
          { bieu: '⬆️➡️', ten: 'đi thẳng, rẽ phải' },
          { bieu: '➡️⬆️', ten: 'rẽ phải, đi thẳng', loi: 'trat-tu', goiY: { vi: 'Nghe lại: việc nào trước?', en: 'Listen again: which comes first?' } }
        ] },
        { chu: 'Hiệu thuốc ở bên cạnh ngân hàng.', tu: 'hiệu thuốc', dung: 0, en: 'The pharmacy is next to the bank.', tranh: [
          { bieu: '💊', ten: 'hiệu thuốc' },
          { bieu: '📮', ten: 'bưu điện', loi: 'nghia', goiY: { vi: 'Nghe lại: nơi nào ở bên cạnh ngân hàng?', en: 'Listen again: which place is next to the bank?' } },
          { bieu: '🏪', ten: 'cửa hàng tiện lợi', loi: 'nghia', goiY: { vi: 'Nghe lại: “hiệu thuốc”.', en: 'Listen again: “hiệu thuốc” (pharmacy).' } }
        ] },
        { chu: 'Tôi đi xe buýt đến chợ.', tu: 'xe buýt', dung: 2, en: 'I take the bus to the market.', tranh: [
          { bieu: '🚕', ten: 'taxi', loi: 'nghia', goiY: { vi: 'Nghe lại: đi bằng gì?', en: 'Listen again: how?' } },
          { bieu: '🚶', ten: 'đi bộ', loi: 'nghia', goiY: { vi: 'Nghe lại: đi bằng gì?', en: 'Listen again: how?' } },
          { bieu: '🚌', ten: 'xe buýt' }
        ] }
      ] },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Xin lỗi, nhà vệ sinh ở', sau: 'ạ?', chon: ['đâu', 'gì', 'ai'], dung: 0, en: 'Excuse me, where is the toilet?',
          goiY: [ null,
            { vi: 'Hỏi nơi chốn: “ở đâu?”.', en: 'To ask about a place: “ở đâu?”.' },
            { vi: '“ai” hỏi người. Hỏi nơi chốn: “đâu”.', en: '“ai” asks who. For a place: “đâu”.' }
          ] },
        { truoc: 'Anh đi', sau: ', rồi rẽ trái.', chon: ['thẳng', 'đâu', 'gần'], dung: 0, en: 'Go straight, then turn left.',
          goiY: [ null,
            { vi: '“đâu” dùng để hỏi. Chỉ đường: “đi thẳng”.', en: '“đâu” is for questions. Giving directions: “đi thẳng”.' },
            { vi: '“gần” nói khoảng cách. Hướng đi: “thẳng”.', en: '“gần” is about distance. The direction is “thẳng”.' }
          ] },
        { bieu: '➡️', boiCanh: { vi: 'Mũi tên chỉ sang phải.', en: 'The arrow points right.' },
          truoc: 'Đến ngã tư, chị rẽ', sau: '.', chon: ['phải', 'trái', 'thẳng'], dung: 0, en: 'At the crossroads, turn right.',
          goiY: [ null,
            { vi: 'Mũi tên chỉ sang phải: “rẽ phải”.', en: 'The arrow points right: “rẽ phải”.' },
            { vi: 'Sau “rẽ” là “trái” hoặc “phải”.', en: 'After “rẽ” comes “trái” (left) or “phải” (right).' }
          ] },
        { truoc: 'Siêu thị có', sau: 'không? – Không xa, đi bộ năm phút.', chon: ['xa', 'đâu', 'đi'], dung: 0, en: 'Is the supermarket far? – No, it’s a five-minute walk.',
          goiY: [ null,
            { vi: 'Câu trả lời “Không xa”: hỏi “có xa không?”.', en: 'The answer is “Không xa”, so ask “có xa không?”.' },
            { vi: 'Câu trả lời “Không xa”: hỏi “có xa không?”.', en: 'The answer is “Không xa”, so ask “có xa không?”.' }
          ] },
        { truoc: 'Bưu điện ở', sau: 'trường học.', chon: ['bên cạnh', 'đâu', 'thẳng'], dung: 0, en: 'The post office is next to the school.',
          goiY: [ null,
            { vi: '“đâu” dùng để hỏi. Ở đây nói chỗ: “bên cạnh”.', en: '“đâu” is for questions. Here you say the place: “bên cạnh”.' },
            { vi: '“thẳng” đi với “đi”. Nói chỗ: “bên cạnh”.', en: '“thẳng” goes with “đi”. To say where: “bên cạnh”.' }
          ] },
        { bieu: '🧑‍🤝‍🧑', boiCanh: { vi: 'Bạn rủ đồng nghiệp đi bộ ra ga.', en: 'You suggest walking to the station with a colleague.' },
          truoc: 'Ga gần lắm, mình đi bộ', sau: '!', chon: ['đi', 'đâu', 'ạ'], dung: 0, en: 'The station is very close – let’s walk!',
          goiY: [ null,
            { vi: '“đâu” dùng để hỏi nơi chốn. Lời rủ: “đi” cuối câu.', en: '“đâu” asks about place. To suggest: “đi” at the end.' },
            { vi: '“ạ” dùng với người lớn tuổi hơn. Rủ bạn: “đi” cuối câu.', en: '“ạ” is for older people. Suggesting to a friend: “đi” at the end.' }
          ] },
        { truoc: 'Anh đi làm bằng', sau: '? – Tôi đi xe máy.', chon: ['gì', 'đâu', 'ai'], dung: 0, en: 'How do you get to work? – By motorbike.',
          goiY: [ null,
            { vi: 'Hỏi đi bằng xe nào: “bằng gì?”.', en: 'To ask how someone travels: “bằng gì?”.' },
            { vi: '“ai” hỏi người. Hỏi xe: “bằng gì?”.', en: '“ai” asks who. To ask how: “bằng gì?”.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: xl (Xin lỗi), noi / noi2 (nơi), o (ở), hoi (đâu), a (ạ), chu (người), dt (động từ), huong (thẳng, phải), roi, re (rẽ), vt (bên cạnh), co, tt (xa), phu, goi, den (đến), di (đi – lời rủ), pt (xe)
      luot: [
        { manh: [['Xin lỗi,', 'xl'], ['ga tàu', 'noi'], ['ở', 'o'], ['đâu', 'hoi'], ['ạ?', 'a']], tron: [3, 1, 4, 0, 2], en: 'Excuse me, where is the train station?' },
        { manh: [['Anh', 'chu'], ['đi', 'dt'], ['thẳng,', 'huong'], ['rồi', 'roi'], ['rẽ trái.', 're']], tron: [4, 2, 0, 3, 1], en: 'Go straight, then turn left.' },
        { manh: [['Hiệu thuốc', 'noi'], ['ở', 'o'], ['bên cạnh', 'vt'], ['ngân hàng.', 'noi2']], tron: [2, 3, 1, 0], en: 'The pharmacy is next to the bank.' },
        { manh: [['Chợ', 'noi'], ['có', 'co'], ['xa', 'tt'], ['không', 'phu'], ['chị?', 'goi']], tron: [2, 4, 0, 3, 1], en: 'Is the market far?' },
        { manh: [['Đến', 'den'], ['ngã tư,', 'noi'], ['chị', 'chu'], ['rẽ', 're'], ['phải.', 'huong']], tron: [3, 0, 4, 2, 1], en: 'At the crossroads, turn right.' },
        { manh: [['Mình', 'chu'], ['đi bộ', 'dt'], ['ra ga', 'noi'], ['đi!', 'di']], tron: [3, 2, 0, 1], en: 'Let’s walk to the station!' },
        { manh: [['Tôi', 'chu'], ['đi', 'dt'], ['xe buýt', 'pt'], ['đến', 'den'], ['chợ.', 'noi']], tron: [2, 4, 0, 3, 1], en: 'I take the bus to the market.' }
      ],
      goiY: {
        'noi>o': { vi: 'Nơi đứng trước “ở đâu”: ga tàu ở đâu?', en: 'The place comes before “ở đâu”: ga tàu ở đâu?' },
        'o>hoi': { vi: '“ở” đứng trước “đâu”.', en: '“ở” comes before “đâu”.' },
        'xl>noi': { vi: 'Bắt đầu bằng “Xin lỗi,”.', en: 'Start with “Xin lỗi,” (excuse me).' },
        'dt>huong': { vi: '“đi” trước, “thẳng” sau: đi thẳng.', en: '“đi” first, then “thẳng”: đi thẳng.' },
        'roi>re': { vi: '“rồi” nối hai việc: đi thẳng, rồi rẽ trái.', en: '“rồi” (then) joins the two steps.' },
        're>huong': { vi: '“rẽ” trước, “phải” sau: rẽ phải.', en: '“rẽ” first, then “phải”: rẽ phải.' },
        'o>vt': { vi: '“ở” đứng trước chỗ: ở bên cạnh.', en: '“ở” comes before the position: ở bên cạnh.' },
        'vt>noi2': { vi: '“bên cạnh” đứng trước nơi: bên cạnh ngân hàng.', en: '“bên cạnh” comes before the place.' },
        'co>tt': { vi: '“có” đứng trước “xa”: có xa không?', en: '“có” comes before “xa”: có xa không?' },
        'den>noi': { vi: '“đến” đứng trước nơi: đến ngã tư, đến chợ.', en: '“đến” comes before the place.' },
        'dt>pt': { vi: '“đi” + xe: đi xe buýt.', en: '“đi” + vehicle: đi xe buýt.' },
        '>di': { vi: '“đi” của lời rủ đứng cuối câu.', en: 'The suggestion word “đi” goes at the end.' },
        '>a': { vi: '“ạ” đứng cuối câu.', en: '“ạ” goes at the end.' },
        '>goi': { vi: 'Lời gọi “chị” đứng cuối câu hỏi.', en: 'The address word “chị” goes at the end.' },
        'phu': { vi: 'Câu hỏi: có … không?', en: 'Question pattern: có … không?' },
        'chu': { vi: 'Câu bắt đầu bằng người.', en: 'Start with the person.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  // Đoạn nghe: đồng nghiệp chỉ đường từ ga đến văn phòng mới. Khoảng 115 tiếng.
  doanNghe: {
    bieu: '📱', kieu: { vi: 'Cuộc gọi', en: 'Phone call' },
    tinhHuong: { vi: 'Chị Hà chỉ đường cho bạn từ ga tàu đến văn phòng mới.', en: 'Hà gives you directions from the train station to the new office.' },
    cau: [
      'A lô, chị Hà đây. Em đến ga rồi à?',
      'Văn phòng mới của công ty ở gần ga, em đi bộ khoảng mười phút.',
      'Em ra cửa ga, rồi đi thẳng đường Lê Lợi.',
      'Đến ngã tư thứ nhất, em rẽ trái.',
      'Em đi thẳng một chút, bên phải có một hiệu thuốc.',
      'Văn phòng ở ngay bên cạnh hiệu thuốc, trong một toà nhà màu trắng.',
      'Văn phòng ở tầng ba.',
      'Đối diện văn phòng là một quán phở, trưa nay mình ăn phở ở đó nhé.',
      'Đường này đông xe lắm, em đi cẩn thận nhé.',
      'Em không cần đi taxi đâu, gần lắm.',
      'Em đến nơi thì gọi chị nhé.'
    ],
    dich: [
      'Hello, it’s Hà. You’re at the station already?',
      'The company’s new office is near the station, about ten minutes on foot.',
      'Leave the station and go straight along Lê Lợi Street.',
      'At the first crossroads, turn left.',
      'Go straight a little; there’s a pharmacy on the right.',
      'The office is right next to the pharmacy, in a white building.',
      'The office is on the third floor.',
      'Opposite the office there’s a phở place – let’s have phở there for lunch.',
      'This street is very busy, so be careful.',
      'You don’t need a taxi, it’s very close.',
      'Call me when you get here.'
    ],
    hoi: [
      { hoi: 'Đi bộ từ ga đến văn phòng khoảng mấy phút?', en: 'About how many minutes is the walk from the station to the office?', chon: ['Năm phút', 'Mười phút', 'Mười lăm phút'], chonEn: ['Five', 'Ten', 'Fifteen'], dung: 1 },
      { hoi: 'Đến ngã tư thứ nhất thì rẽ thế nào?', en: 'What do you do at the first crossroads?', chon: ['Rẽ trái', 'Rẽ phải', 'Đi thẳng'], chonEn: ['Turn left', 'Turn right', 'Go straight'], dung: 0 },
      { hoi: 'Văn phòng ở bên cạnh cái gì?', en: 'What is the office next to?', chon: ['Quán phở', 'Hiệu thuốc', 'Ngân hàng'], chonEn: ['A phở place', 'A pharmacy', 'A bank'], dung: 1 },
      { hoi: 'Văn phòng ở tầng mấy?', en: 'Which floor is the office on?', chon: ['Tầng một', 'Tầng hai', 'Tầng ba'], chonEn: ['First', 'Second', 'Third'], dung: 2 }
    ]
  },
  // Nhiệm vụ nói: hỏi đường (ghi âm chỉ trên máy, tự đánh giá; không gửi, không lưu)
  nhiemVu: {
    loai: 'noi',
    tinhHuong: { vi: 'Bạn đang ở trên phố và cần tìm hiệu thuốc. Hãy hỏi đường một bác lớn tuổi.', en: 'You are out in the street and need a pharmacy. Ask an older man the way.' },
    y: [
      { vi: 'Xin lỗi và hỏi hiệu thuốc ở đâu.', en: 'Say excuse me and ask where the pharmacy is.' },
      { vi: 'Hỏi có xa không.', en: 'Ask if it is far.' },
      { vi: 'Nhắc lại lời chỉ đường (đi thẳng, rẽ…) và cảm ơn.', en: 'Repeat the directions (go straight, turn…) and say thank you.' }
    ],
    cauTruc: { vi: 'Xin lỗi, … ở đâu ạ? · … có xa không ạ? · Đi thẳng, rồi rẽ trái / phải', en: 'Xin lỗi, … ở đâu ạ? (where is…) · … có xa không ạ? (is it far) · Đi thẳng, rồi rẽ trái / phải' },
    mau: [
      'Xin lỗi bác, hiệu thuốc ở đâu ạ?',
      'Hiệu thuốc có xa không ạ?',
      'Đi thẳng, rồi rẽ phải, phải không ạ?',
      'Cháu cảm ơn bác ạ.'
    ],
    mauEn: [
      'Excuse me, sir, where is the pharmacy?',
      'Is the pharmacy far?',
      'Go straight, then turn right – is that right?',
      'Thank you very much, sir.'
    ]
  },
  qua: {
    bieu: '🧭', ten: 'Hỏi đường ở Việt Nam',
    dong: [
      { chu: 'Người Việt hay chỉ đường bằng những chỗ dễ thấy: hiệu thuốc, quán phở, ngã tư.', en: 'Vietnamese people often give directions using landmarks: a pharmacy, a phở place, a crossroads.' },
      { chu: 'Miền Bắc nói “rẽ trái”, miền Nam nói “quẹo trái”.', en: 'The North says “rẽ trái”, the South says “quẹo trái”.' },
      { chu: 'Xin lỗi, ga tàu ở đâu ạ?', en: 'Excuse me, where is the train station?', noi: true }
    ]
  },
  tiep: { href: '../cv-b1-07/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
