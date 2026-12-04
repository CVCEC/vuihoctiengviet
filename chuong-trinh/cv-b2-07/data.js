/* Chương trình CVCEC · Bậc 2 · Bài 7 (cv-b2-07) – theo khung CVCEC duyệt 30-11-2026.
   Chủ điểm: sinh-hoat (việc nhà). Ngữ pháp vui: chưa / rồi.
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách). Bộ máy: chuong-trinh/cv.js (khuôn bài mẫu cv-b2-01).
   Chữ { vi, en }: lời hướng dẫn, giải thích (đổi theo VI/EN). Chữ thường: câu chữ bài học, luôn tiếng Việt. */
const BAI_HOC = {
  ma: 'cv-b2-07', bac: 2, so: 7, chuDiem: 'sinh-hoat',
  nhan: { vi: 'Chương trình CVCEC · Bậc 2 · Bài 7', en: 'CVCEC Programme · Level 2 · Lesson 7' },
  ten: 'Việc nhà', tenEn: 'Housework',
  mucTieu: { chu: 'Hôm nay tôi học: hỏi và trả lời việc gì đã làm xong, việc gì chưa làm.', en: 'Today’s lesson: asking and answering which jobs are done and which are not done yet.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Con rửa bát', 'chưa?'],
    congThuc: [
      { chu: { vi: 'người + việc', en: 'person + action' } },
      { chu: 'chưa?', nhan: true },
      { chu: { vi: '→ rồi / chưa', en: '→ rồi (done) / chưa (not yet)' } }
    ],
    cau: [
      { chu: 'Con rửa bát chưa?', en: 'Have you washed the dishes yet?' },
      { chu: 'Con rửa rồi ạ.', en: 'Yes, I have.' },
      { chu: 'Em chưa quét nhà.', en: 'I haven’t swept the floor yet.' }
    ],
    // Từ chỉ người trong nhà, hai miền gọi khác nhau (Đợt C)
    tuMoi: [
      { chu: 'bố, mẹ', nhan: { vi: 'miền Bắc', en: 'North' }, en: 'Dad, Mum' },
      { chu: 'ba, má', nhan: { vi: 'miền Nam', en: 'South' }, en: 'Dad, Mum' }
    ]
  },
  troChoi: [
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (người), da (đã), dt (việc), cr (chưa? / rồi cuối câu), a (ạ), cr0 (chưa trước động từ), bo (đồ vật)
      luot: [
        { manh: [['Anh', 'chu'], ['đã', 'da'], ['phơi quần áo', 'dt'], ['chưa?', 'cr']], tron: [3, 2, 0, 1] },
        { manh: [['Em', 'chu'], ['lau nhà', 'dt'], ['rồi', 'cr'], ['ạ.', 'a']], tron: [2, 3, 1, 0] },
        { manh: [['Bố', 'chu'], ['chưa', 'cr0'], ['đổ', 'dt'], ['rác.', 'bo']], tron: [3, 0, 2, 1] },
        { manh: [['Con', 'chu'], ['đã', 'da'], ['làm bài tập', 'dt'], ['chưa?', 'cr']], tron: [2, 3, 0, 1] },
        { manh: [['Chị', 'chu'], ['phơi quần áo', 'dt'], ['rồi', 'cr'], ['ạ.', 'a']], tron: [3, 1, 0, 2] },
        { manh: [['Mẹ', 'chu'], ['chưa', 'cr0'], ['nấu', 'dt'], ['cơm.', 'bo']], tron: [2, 3, 0, 1] },
        { manh: [['Em', 'chu'], ['đã', 'da'], ['cho mèo ăn', 'dt'], ['chưa?', 'cr']], tron: [3, 0, 2, 1] }
      ],
      goiY: {
        'da>dt': { vi: '“đã” đứng trước việc.', en: '“đã” comes before the action.' },
        'da>cr': { vi: '“chưa?” đứng cuối câu hỏi.', en: '“chưa?” goes at the end of the question.' },
        'dt>cr': { vi: 'Nói việc trước, rồi “chưa / rồi”.', en: 'Say the action first, then “chưa / rồi”.' },
        'dt>a': { vi: 'Nói việc trước, rồi “rồi ạ”.', en: 'Say the action first, then “rồi ạ”.' },
        'cr>a': { vi: '“rồi” đứng trước “ạ”.', en: '“rồi” comes before “ạ”.' },
        'cr0>dt': { vi: '“chưa” đứng trước việc chưa làm.', en: '“chưa” (not yet) comes before the action.' },
        'cr0>bo': { vi: '“chưa” đứng trước việc chưa làm.', en: '“chưa” (not yet) comes before the action.' },
        'dt>bo': { vi: 'Động từ trước, đồ vật sau.', en: 'Verb first, then the object.' },
        'chu': { vi: 'Câu bắt đầu bằng người.', en: 'Start with the person.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: '– Con tưới cây chưa? – Con tưới', sau: 'ạ. Con tưới lúc sáng.', chon: ['rồi', 'chưa', 'đã'], dung: 0,
          goiY: [ null,
            { vi: '“Tưới lúc sáng”: việc đã xong.', en: '“Watered this morning”: it is done.' },
            { vi: '“đã” đứng trước động từ; cuối câu dùng “rồi”.', en: '“đã” goes before the verb; at the end use “rồi”.' }
          ] },
        { truoc: 'Mẹ ơi, con', sau: 'nấu cơm. Con đang học bài.', chon: ['rồi', 'đã', 'chưa'], dung: 2,
          goiY: [
            { vi: 'Con đang học, nên chưa nấu.', en: 'Still studying, so not cooked yet.' },
            { vi: '“đã” là làm xong. Con chưa nấu.', en: '“đã” means done. Cooking isn’t done yet.' }, null
          ] },
        { truoc: '– Anh đã giặt quần áo chưa? – Anh', sau: 'giặt. Tối nay anh giặt.', chon: ['chưa', 'rồi', 'đang'], dung: 0,
          goiY: [ null,
            { vi: '“Tối nay anh giặt”: việc chưa làm.', en: '“I’ll do it tonight”: not done yet.' },
            { vi: 'Việc chưa bắt đầu: dùng “chưa”.', en: 'It hasn’t started: use “chưa”.' }
          ] },
        { truoc: '– Anh lau bàn chưa? – Lau', sau: 'em ạ. Bàn sạch lắm.', chon: ['chưa', 'rồi', 'đang'], dung: 1,
          goiY: [
            { vi: '“Bàn sạch lắm”: việc đã xong.', en: '“The table is clean”: it’s done.' }, null,
            { vi: '“Bàn sạch lắm”: việc đã xong, dùng “rồi”.', en: '“The table is clean”: done, use “rồi”.' }
          ] },
        { truoc: 'Ba ơi, con', sau: 'đổ rác. Lát nữa con đổ nha ba.', chon: ['chưa', 'rồi', 'đã'], dung: 0,
          goiY: [ null,
            { vi: '“Lát nữa con đổ”: việc chưa làm.', en: '“I’ll do it in a bit”: not done yet.' },
            { vi: '“Lát nữa con đổ”: chưa làm, dùng “chưa”.', en: '“I’ll do it in a bit”: not done, use “chưa”.' }
          ] },
        { truoc: 'Quần áo khô', sau: 'đấy, con cất vào tủ đi.', chon: ['chưa', 'rồi', 'đang'], dung: 1,
          goiY: [
            { vi: '“Con cất vào tủ đi”: quần áo đã khô.', en: '“Put them away”: the clothes are already dry.' }, null,
            { vi: '“Con cất vào tủ đi”: quần áo đã khô.', en: '“Put them away”: the clothes are already dry.' }
          ] },
        { truoc: '– Em đã cho cá ăn chưa? – Em', sau: 'cho ăn. Em quên mất!', chon: ['rồi', 'chưa', 'đã'], dung: 1,
          goiY: [
            { vi: '“Em quên mất”: việc chưa làm.', en: '“I forgot”: not done yet.' }, null,
            { vi: '“Em quên mất”: chưa làm, dùng “chưa”.', en: '“I forgot”: not done, use “chưa”.' }
          ] }
      ] },
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn việc đã xong.', en: 'Listen, pick the job that is done.' },
      luot: [
        { chu: 'Em quét nhà rồi, nhưng chưa rửa bát.', tu: 'quét nhà', dung: 0, tranh: [
          { bieu: '🧹', ten: 'quét nhà' },
          { bieu: '🍽️', ten: 'rửa bát', loi: 'ngu-phap', goiY: { vi: '“chưa rửa bát”: việc này chưa xong.', en: '“chưa rửa bát”: this job is not done yet.' } },
          { bieu: '🧺', ten: 'giặt quần áo', loi: 'nghia', goiY: { vi: 'Câu không nói việc này.', en: 'This job is not mentioned.' } }
        ] },
        { chu: 'Anh chưa đổ rác, nhưng tưới cây rồi.', tu: 'tưới cây', dung: 2, tranh: [
          { bieu: '🗑️', ten: 'đổ rác', loi: 'ngu-phap', goiY: { vi: '“chưa đổ rác”: việc này chưa xong.', en: '“chưa đổ rác”: this job is not done yet.' } },
          { bieu: '🛏️', ten: 'dọn giường', loi: 'nghia', goiY: { vi: 'Câu không nói việc này.', en: 'This job is not mentioned.' } },
          { bieu: '🪴', ten: 'tưới cây' }
        ] },
        { chu: 'Con nấu cơm rồi, mẹ ạ.', tu: 'nấu cơm', dung: 1, tranh: [
          { bieu: '🧽', ten: 'lau nhà', loi: 'nghia', goiY: { vi: 'Nghe lại việc trước “rồi”.', en: 'Listen again for the job before “rồi”.' } },
          { bieu: '🍚', ten: 'nấu cơm' },
          { bieu: '👕', ten: 'phơi quần áo', loi: 'nghia', goiY: { vi: 'Nghe lại việc trước “rồi”.', en: 'Listen again for the job before “rồi”.' } }
        ] },
        { chu: 'Tôi giặt quần áo rồi, nhưng chưa phơi.', tu: 'giặt quần áo', dung: 1, tranh: [
          { bieu: '👕', ten: 'phơi quần áo', loi: 'ngu-phap', goiY: { vi: '“chưa phơi”: việc này chưa xong.', en: '“chưa phơi”: this job is not done yet.' } },
          { bieu: '🧺', ten: 'giặt quần áo' },
          { bieu: '🧹', ten: 'quét nhà', loi: 'nghia', goiY: { vi: 'Câu không nói việc này.', en: 'This job is not mentioned.' } }
        ] },
        { chu: 'Em chưa lau nhà, em mới dọn giường thôi.', tu: 'dọn giường', dung: 2, tranh: [
          { bieu: '🧽', ten: 'lau nhà', loi: 'ngu-phap', goiY: { vi: '“chưa lau nhà”: việc này chưa xong.', en: '“chưa lau nhà”: this job is not done yet.' } },
          { bieu: '🍽️', ten: 'rửa bát', loi: 'nghia', goiY: { vi: 'Câu không nói việc này.', en: 'This job is not mentioned.' } },
          { bieu: '🛏️', ten: 'dọn giường' }
        ] },
        { chu: 'Bố đã sửa cái quạt rồi.', tu: 'sửa quạt', dung: 0, tranh: [
          { bieu: '🔧', ten: 'sửa quạt' },
          { bieu: '💡', ten: 'thay bóng đèn', loi: 'nghia', goiY: { vi: 'Nghe lại việc sau “đã”.', en: 'Listen again for the job after “đã”.' } },
          { bieu: '🚗', ten: 'rửa xe', loi: 'nghia', goiY: { vi: 'Nghe lại việc sau “đã”.', en: 'Listen again for the job after “đã”.' } }
        ] },
        { chu: 'Chị đi chợ rồi, nhưng chưa nấu cơm.', tu: 'đi chợ', dung: 1, tranh: [
          { bieu: '🍚', ten: 'nấu cơm', loi: 'ngu-phap', goiY: { vi: '“chưa nấu cơm”: việc này chưa xong.', en: '“chưa nấu cơm”: this job is not done yet.' } },
          { bieu: '🛒', ten: 'đi chợ' },
          { bieu: '🗑️', ten: 'đổ rác', loi: 'nghia', goiY: { vi: 'Câu không nói việc này.', en: 'This job is not mentioned.' } }
        ] }
      ] }
  ],
  // Đợt C: đoạn nghe (tính vào Nghe) và nhiệm vụ nói (chia việc nhà, ghi âm chỉ trên máy)
  doanNghe: {
    bieu: '📱', kieu: { vi: 'Tin nhắn thoại', en: 'Voice message' },
    tinhHuong: { vi: 'Mẹ gửi tin nhắn thoại cho con trai trước khi về nhà.', en: 'A mother sends her son a voice message before coming home.' },
    cau: [
      'Minh ơi, mẹ đây.',
      'Mẹ đang ở cơ quan, khoảng sáu giờ mẹ mới về.',
      'Hôm nay mẹ họp nên về muộn hơn mọi ngày.',
      'Sáng nay mẹ giặt quần áo rồi, nhưng chưa phơi, con phơi giúp mẹ nhé.',
      'Bố đi chợ rồi, bố đã mua thịt và rau.',
      'Con nấu cơm trước, mẹ về sẽ nấu thức ăn.',
      'Mẹ chưa đổ rác, túi rác để ở cạnh cửa bếp.',
      'Con nhớ đổ rác trước bảy giờ, vì xe rác đến lúc bảy giờ.',
      'À, em Lan làm bài tập chưa? Nếu em chưa làm thì con nhắc em nhé.',
      'Hôm qua con lau nhà rồi, nên hôm nay không cần lau nữa.',
      'Cảm ơn con. Tối nay cả nhà ăn cơm lúc bảy giờ rưỡi.'
    ],
    hoi: [
      { hoi: 'Việc nào mẹ đã làm rồi?', en: 'Which job has the mother already done?', chon: ['Giặt quần áo', 'Phơi quần áo', 'Đổ rác'], dung: 0 },
      { hoi: 'Ai đã đi chợ?', en: 'Who has been to the market?', chon: ['Mẹ', 'Bố', 'Minh'], dung: 1 },
      { hoi: 'Minh cần đổ rác trước mấy giờ?', en: 'By what time must Minh take out the rubbish?', chon: ['Sáu giờ', 'Bảy giờ', 'Bảy giờ rưỡi'], dung: 1 },
      { hoi: 'Hôm nay Minh không cần làm việc nào?', en: 'Which job doesn’t Minh need to do today?', chon: ['Nấu cơm', 'Phơi quần áo', 'Lau nhà'], dung: 2 }
    ]
  },
  nhiemVu: {
    loai: 'noi',
    tinhHuong: { vi: 'Cuối tuần, bạn và người cùng nhà chia việc nhà. Hỏi xem việc nào đã làm, việc nào chưa, rồi chia việc.', en: 'At the weekend you and your housemate share the chores. Ask what is done and what isn’t, then split the jobs.' },
    y: [
      { vi: 'Hỏi về 2 việc: “… chưa?”', en: 'Ask about 2 jobs: “… chưa?”' },
      { vi: 'Trả lời: “… rồi” / “chưa …”.', en: 'Answer: “… rồi” / “chưa …”.' },
      { vi: 'Nói bạn sẽ làm việc gì.', en: 'Say which job you will do.' }
    ],
    cauTruc: { vi: '… chưa? → … rồi. / Chưa …', en: '… chưa? → … rồi. / Chưa …' },
    mau: [
      'Bạn rửa bát chưa?',
      'Tôi rửa bát rồi, nhưng chưa lau bếp.',
      'Bạn đã đổ rác chưa?',
      'Chưa, tôi chưa đổ rác.',
      'Vậy tôi sẽ đổ rác, còn bạn lau bếp nhé.'
    ]
  },
  qua: {
    bieu: '🍚', ten: 'Mâm cơm gia đình',
    dong: [
      { chu: 'Nhiều gia đình Việt ăn cơm cùng nhau quanh một mâm cơm.', en: 'Many Vietnamese families eat together around one shared tray of food.' },
      { chu: 'Trước khi ăn, người nhỏ tuổi mời người lớn.', en: 'Before eating, the younger people invite the elders to start.' },
      { chu: 'Mời bố mẹ ăn cơm.', en: 'Please start eating, Mum and Dad.', noi: true }
    ]
  },
  tiep: { href: '../cv-b2-08/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
