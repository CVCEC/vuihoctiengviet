/* Chương trình CVCEC · Bậc 3 · Bài 7 (cv-b3-07) – Đợt G (CVCEC giao 03-12-2026), theo khuôn Bậc 2.
   Chủ điểm: ca-dao-tuc-ngu (ca dao, tục ngữ về gia đình). Ngữ pháp vui: ôn vì … nên … (giải thích nghĩa).
   Nhiệm vụ: Viết (5–8 câu dùng một câu tục ngữ đã học, kể một việc thật).
   Ca dao, tục ngữ là văn học dân gian; lời giảng, ví dụ, trò chơi do CVCEC tự soạn. Song ngữ (nutEn). Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'cv-b3-07', bac: 3, so: 7, chuDiem: 'ca-dao-tuc-ngu', nutEn: true,
  nhan: { vi: 'Chương trình CVCEC · Bậc 3 · Bài 7', en: 'CVCEC Programme · Level 3 · Lesson 7' },
  ten: 'Ca dao, tục ngữ về gia đình', tenEn: 'Folk verses and proverbs about family',
  mucTieu: { chu: 'Hôm nay tôi học: nghĩa thường gặp của một số ca dao, tục ngữ quen thuộc về gia đình.', en: 'Today’s lesson: the usual meaning of some well-known folk verses and proverbs about family.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Anh em', 'như thể', 'tay chân.'],
    congThuc: [
      { chu: { vi: 'người / việc', en: 'person / thing' } },
      { chu: 'như / như thể', nhan: true },
      { chu: { vi: 'hình ảnh so sánh', en: 'image' } }
    ],
    cau: [
      { chu: 'Anh em như thể tay chân.', en: 'Brothers and sisters are like hands and feet. (they belong together and help each other)' },
      { chu: 'Vì tay chân cùng một cơ thể nên anh em phải giúp đỡ nhau.', en: 'Because hands and feet belong to one body, siblings must help each other. (explaining with vì … nên)' },
      { chu: 'Con có cha như nhà có nóc.', en: 'A child with a father is like a house with a roof. (a father protects the family)' }
    ],
    tuMoi: [
      { chu: 'công', nhan: { vi: 'công lao, sự vất vả nuôi dạy', en: 'devotion, hard work of raising a child' } },
      { chu: 'nghĩa', nhan: { vi: 'tình thương và bổn phận', en: 'love and duty' } },
      { chu: 'nguồn', nhan: { vi: 'nơi nước bắt đầu chảy ra', en: 'spring, source of a stream' } },
      { chu: 'láng giềng', nhan: { vi: 'hàng xóm', en: 'neighbour' } },
      { chu: 'đồng lòng', nhan: { vi: 'cùng một ý, cùng làm', en: 'of one mind' } }
    ]
  },
  troChoi: [
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn hình ảnh được nhắc tới.', en: 'Listen, pick the image mentioned.' },
      luot: [
        { chu: 'Công cha như núi Thái Sơn.', tu: 'núi', dung: 0, en: 'A father’s devotion is like Mount Tai.', tranh: [
          { bieu: '⛰️', ten: 'núi' },
          { bieu: '🌊', ten: 'biển', loi: 'nghia', goiY: { vi: 'Nghe lại: “núi Thái Sơn”.', en: 'Listen again: “núi Thái Sơn” (Mount Tai).' } },
          { bieu: '🌳', ten: 'cây', loi: 'nghia', goiY: { vi: 'Nghe lại: “núi”.', en: 'Listen again: “núi” (mountain).' } }
        ] },
        { chu: 'Nghĩa mẹ như nước trong nguồn chảy ra.', tu: 'nước nguồn', dung: 2, en: 'A mother’s love is like water flowing from its source.', tranh: [
          { bieu: '🔥', ten: 'lửa', loi: 'nghia', goiY: { vi: 'Nghe lại: “nước”.', en: 'Listen again: “nước” (water).' } },
          { bieu: '⛰️', ten: 'núi', loi: 'nghia', goiY: { vi: '“Núi” là công cha. Nghĩa mẹ như gì?', en: '“Núi” is the father. What is the mother like?' } },
          { bieu: '💧', ten: 'nước nguồn' }
        ] },
        { chu: 'Anh em như thể tay chân.', tu: 'tay chân', dung: 1, en: 'Brothers and sisters are like hands and feet.', tranh: [
          { bieu: '👀', ten: 'mắt', loi: 'nghia', goiY: { vi: 'Nghe lại: “tay chân”.', en: 'Listen again: “tay chân” (hands and feet).' } },
          { bieu: '✋', ten: 'tay chân' },
          { bieu: '👂', ten: 'tai', loi: 'nghia', goiY: { vi: 'Nghe lại: “tay chân”.', en: 'Listen again: “tay chân” (hands and feet).' } }
        ] },
        { chu: 'Con có cha như nhà có nóc.', tu: 'nóc nhà', dung: 0, en: 'A child with a father is like a house with a roof.', tranh: [
          { bieu: '🏠', ten: 'nóc nhà' },
          { bieu: '🚪', ten: 'cửa chính', loi: 'nghia', goiY: { vi: 'Nghe lại: “nóc” là mái nhà.', en: 'Listen again: “nóc” is the roof.' } },
          { bieu: '🪟', ten: 'cửa sổ', loi: 'nghia', goiY: { vi: 'Nghe lại: “nhà có nóc”.', en: 'Listen again: “nhà có nóc” (a house with a roof).' } }
        ] },
        { chu: 'Ăn quả nhớ kẻ trồng cây.', tu: 'trồng cây', dung: 2, en: 'When you eat the fruit, remember who planted the tree.', tranh: [
          { bieu: '🐟', ten: 'nuôi cá', loi: 'nghia', goiY: { vi: 'Nghe lại: “trồng cây”.', en: 'Listen again: “trồng cây” (plant a tree).' } },
          { bieu: '🌾', ten: 'gặt lúa', loi: 'nghia', goiY: { vi: 'Nghe lại: “quả” và “cây”.', en: 'Listen again: “quả” (fruit) and “cây” (tree).' } },
          { bieu: '🌳', ten: 'trồng cây' }
        ] },
        { chu: 'Thuận vợ thuận chồng, tát biển Đông cũng cạn.', tu: 'biển', dung: 1, en: 'When husband and wife agree, they could even bail the East Sea dry.', tranh: [
          { bieu: '⛰️', ten: 'núi', loi: 'nghia', goiY: { vi: 'Nghe lại: “biển Đông”.', en: 'Listen again: “biển Đông” (the East Sea).' } },
          { bieu: '🌊', ten: 'biển' },
          { bieu: '🏞️', ten: 'sông', loi: 'nghia', goiY: { vi: 'Nghe lại: “biển”, không phải “sông”.', en: 'Listen again: “biển” (sea), not “sông” (river).' } }
        ] },
        { chu: 'Bán anh em xa, mua láng giềng gần.', tu: 'láng giềng', dung: 0, en: 'Sell your distant relatives, buy your close neighbours.', tranh: [
          { bieu: '🏘️', ten: 'láng giềng' },
          { bieu: '🏫', ten: 'trường học', loi: 'nghia', goiY: { vi: 'Nghe lại: “láng giềng” là hàng xóm.', en: 'Listen again: “láng giềng” means neighbours.' } },
          { bieu: '🛒', ten: 'cửa hàng', loi: 'nghia', goiY: { vi: '“Mua” ở đây không phải đi chợ. Nghe lại: “láng giềng”.', en: '“Mua” (buy) here isn’t shopping. Listen again: “láng giềng”.' } }
        ] }
      ] },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Công cha như núi Thái Sơn, nghĩa mẹ như', sau: 'trong nguồn chảy ra.', chon: ['nước', 'núi', 'biển'], dung: 0, en: 'A father’s devotion is like Mount Tai, a mother’s love like water flowing from its source.',
          goiY: [ null,
            { vi: '“Núi” là hình ảnh của công cha. Nghĩa mẹ như nước.', en: '“Núi” is the image for the father. The mother is like water.' },
            { vi: 'Nước “trong nguồn chảy ra”, không phải biển.', en: 'Water “flowing from the source”, not the sea.' }
          ] },
        { truoc: 'Anh em như thể', sau: '.', chon: ['tay chân', 'mắt mũi', 'bạn bè'], dung: 0, en: 'Brothers and sisters are like hands and feet.',
          goiY: [ null,
            { vi: 'Câu tục ngữ: “Anh em như thể tay chân”.', en: 'The proverb: “Anh em như thể tay chân”.' },
            { vi: 'Câu tục ngữ so anh em với một phần cơ thể: “tay chân”.', en: 'The proverb compares siblings to parts of the body: “tay chân”.' }
          ] },
        { truoc: 'Núi Thái Sơn rất cao,', sau: 'người xưa so công cha với núi.', chon: ['nên', 'vì', 'nhưng'], dung: 0, en: 'Mount Tai is very high, so people of old compared a father’s devotion to it.',
          goiY: [ null,
            { vi: 'Vế sau là kết quả: dùng “nên”.', en: 'The second part is the result: use “nên”.' },
            { vi: 'Hai ý không trái nhau. Vế sau là kết quả: “nên”.', en: 'The ideas don’t contrast. The second part is a result: “nên”.' }
          ] },
        { truoc: 'Người Việt hay nói “Chị ngã em nâng”', sau: 'muốn nhắc anh chị em giúp đỡ nhau.', chon: ['vì', 'nên', 'tuy'], dung: 0, en: 'Vietnamese people often say “When the elder sister falls, the younger one lifts her up” because they want to remind siblings to help each other.',
          goiY: [ null,
            { vi: 'Vế sau là lý do (muốn nhắc): dùng “vì”.', en: 'The second part is the reason: use “vì”.' },
            { vi: '“tuy” nói ý trái ngược. Vế sau là lý do: “vì”.', en: '“tuy” shows contrast. The second part is the reason: “vì”.' }
          ] },
        { truoc: 'Vì vợ chồng đồng lòng', sau: 'việc khó đến đâu cũng làm được.', chon: ['nên', 'vì', 'nhưng'], dung: 0, en: 'Because husband and wife are of one mind, they can do even the hardest job.',
          goiY: [ null,
            { vi: 'Câu đã có “Vì”. Vế kết quả dùng “nên”.', en: 'The sentence already has “Vì”. The result uses “nên”.' },
            { vi: 'Làm được việc khó là kết quả: “nên”.', en: 'Managing the hard job is the result: “nên”.' }
          ] },
        { truoc: 'Bán anh em xa, mua', sau: 'gần.', chon: ['láng giềng', 'họ hàng', 'bạn học'], dung: 0, en: 'Sell your distant relatives, buy your close neighbours.',
          goiY: [ null,
            { vi: '“Họ hàng” cũng là anh em. Câu tục ngữ so với hàng xóm: “láng giềng”.', en: '“Họ hàng” are relatives too. The proverb contrasts them with neighbours: “láng giềng”.' },
            { vi: 'Câu tục ngữ: “mua láng giềng gần”.', en: 'The proverb: “mua láng giềng gần”.' }
          ] },
        { truoc: 'Tôi rất thích câu “Ăn quả nhớ kẻ trồng cây”', sau: 'nó nhắc tôi biết ơn thầy cô.', chon: ['vì', 'nên', 'nếu'], dung: 0, en: 'I really like the saying “When you eat the fruit, remember who planted the tree” because it reminds me to be grateful to my teachers.',
          goiY: [ null,
            { vi: 'Vế sau là lý do tôi thích: dùng “vì”.', en: 'The second part is why I like it: use “vì”.' },
            { vi: '“nếu” nói giả định. Đây là lý do thật: “vì”.', en: '“nếu” is a condition. This is a real reason: “vì”.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: a (vế đầu của tục ngữ), nt (như / như thể / nhớ), b (vế sau), vi, ly (lý do), nen, chu (người nói), kq, kq2 (kết quả)
      luot: [
        { manh: [['Anh em', 'a'], ['như thể', 'nt'], ['tay chân.', 'b']], tron: [2, 0, 1], en: 'Brothers and sisters are like hands and feet.' },
        { manh: [['Công cha', 'a'], ['như', 'nt'], ['núi Thái Sơn.', 'b']], tron: [1, 2, 0], en: 'A father’s devotion is like Mount Tai.' },
        { manh: [['Con có cha', 'a'], ['như', 'nt'], ['nhà có nóc.', 'b']], tron: [2, 1, 0], en: 'A child with a father is like a house with a roof.' },
        { manh: [['Ăn quả', 'a'], ['nhớ', 'nt'], ['kẻ trồng cây.', 'b']], tron: [2, 0, 1], en: 'When you eat the fruit, remember who planted the tree.' },
        { manh: [['Vì', 'vi'], ['tay chân cùng một cơ thể', 'ly'], ['nên', 'nen'], ['anh em phải giúp nhau.', 'kq']], tron: [2, 0, 3, 1], en: 'Because hands and feet are one body, siblings must help each other.' },
        { manh: [['Tôi', 'chu'], ['thích câu này', 'kq'], ['vì', 'vi'], ['nó nhắc tôi nhớ ơn cha mẹ.', 'ly']], tron: [2, 3, 1, 0], en: 'I like this saying because it reminds me to be grateful to my parents.' },
        { manh: [['Vì', 'vi'], ['vợ chồng đồng lòng', 'ly'], ['nên', 'nen'], ['việc khó', 'kq'], ['cũng làm được.', 'kq2']], tron: [4, 2, 0, 3, 1], en: 'Because husband and wife are of one mind, even hard jobs get done.' }
      ],
      goiY: {
        'a>nt': { vi: 'Câu tục ngữ bắt đầu bằng người hoặc việc được nói tới: “Anh em…”, “Công cha…”.', en: 'The proverb starts with who or what it is about: “Anh em…”, “Công cha…”.' },
        'a>b': { vi: 'Câu tục ngữ bắt đầu bằng người hoặc việc được nói tới.', en: 'The proverb starts with who or what it is about.' },
        'nt>b': { vi: '“như / như thể / nhớ” đứng giữa hai vế.', en: '“như / như thể / nhớ” goes between the two halves.' },
        'chu': { vi: 'Câu bắt đầu bằng “Tôi”.', en: 'The sentence starts with “Tôi”.' },
        'vi>ly': { vi: '“Vì” đứng trước lý do.', en: '“Vì” comes before the reason.' },
        'vi>nen': { vi: 'Lý do mở đầu bằng “Vì”.', en: 'The reason starts with “Vì”.' },
        'vi>kq': { vi: 'Câu này bắt đầu bằng “Vì” + lý do.', en: 'This sentence starts with “Vì” + reason.' },
        'vi>kq2': { vi: 'Lý do mở đầu bằng “Vì”.', en: 'The reason starts with “Vì”.' },
        'ly>nen': { vi: 'Sau “Vì” là lý do, rồi mới đến “nên”.', en: 'After “Vì” comes the reason, then “nên”.' },
        'ly>kq': { vi: 'Sau “vì” là lý do.', en: 'After “vì” comes the reason.' },
        'ly>kq2': { vi: 'Sau “Vì” là lý do.', en: 'After “Vì” comes the reason.' },
        'nen>kq': { vi: '“nên” đứng trước kết quả.', en: '“nên” comes before the result.' },
        'nen>kq2': { vi: '“nên” đứng trước kết quả.', en: '“nên” comes before the result.' },
        'kq>vi': { vi: 'Nói việc trước, rồi mới đến “vì” + lý do.', en: 'Say the action first, then “vì” + reason.' },
        'kq>ly': { vi: 'Nói việc trước, rồi mới đến “vì” + lý do.', en: 'Say the action first, then “vì” + reason.' },
        'kq>kq2': { vi: 'Nói việc trước, rồi đến “cũng làm được”.', en: 'Say the job first, then “cũng làm được”.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  doanNghe: {
    bieu: '📜', kieu: { vi: 'Lời giảng', en: 'Mini-lecture' },
    tinhHuong: { vi: 'Cô giáo giảng nghĩa năm câu ca dao, tục ngữ về gia đình.', en: 'The teacher explains five folk verses and proverbs about family.' },
    cau: [
      'Hôm nay chúng ta học một câu ca dao quen thuộc với người Việt.',
      '“Công cha như núi Thái Sơn, nghĩa mẹ như nước trong nguồn chảy ra.”',
      'Núi Thái Sơn là một ngọn núi rất cao, nên công cha được so với núi.',
      'Nước trong nguồn chảy mãi không hết, vì vậy tình mẹ được so với nước nguồn.',
      'Câu ca dao nhắc con cái nhớ ơn cha mẹ.',
      'Câu thứ hai là tục ngữ: “Anh em như thể tay chân.”',
      'Tay và chân cùng một cơ thể, nên anh chị em trong nhà phải giúp đỡ nhau.',
      'Người Việt còn nói “Chị ngã em nâng”, nghĩa là khi chị gặp khó khăn thì em giúp.',
      'Câu thứ ba vui hơn: “Thuận vợ thuận chồng, tát biển Đông cũng cạn.”',
      'Vì vợ chồng đồng lòng nên việc khó đến đâu cũng làm được.',
      'Cuối cùng là câu “Bán anh em xa, mua láng giềng gần.”',
      'Câu này không có nghĩa là bán anh em thật.',
      'Nó muốn nói khi cần giúp gấp, hàng xóm ở gần giúp được nhanh hơn người thân ở xa.',
      'Về nhà, các bạn thử hỏi người thân xem họ thích câu nào nhất nhé.'
    ],
    dich: [
      'Today we will learn a folk verse that is very familiar to Vietnamese people.',
      '“A father’s devotion is like Mount Tai; a mother’s love is like water flowing from its source.”',
      'Mount Tai is a very high mountain, so a father’s devotion is compared to it.',
      'Water from a spring never stops flowing, so a mother’s love is compared to spring water.',
      'The verse reminds children to be grateful to their parents.',
      'The second is a proverb: “Brothers and sisters are like hands and feet.”',
      'Hands and feet belong to one body, so siblings in a family must help each other.',
      'Vietnamese people also say “When the elder sister falls, the younger one lifts her up” – when the elder has trouble, the younger helps.',
      'The third is more playful: “When husband and wife agree, they could bail the East Sea dry.”',
      'Because husband and wife are of one mind, they can manage even the hardest task.',
      'Finally: “Sell your distant relatives, buy your close neighbours.”',
      'It does not mean really selling your family.',
      'It means that when you need urgent help, neighbours nearby can help faster than relatives far away.',
      'At home, try asking your family which saying they like best.'
    ],
    hoi: [
      { hoi: 'Trong câu ca dao, công cha được so với gì?', en: 'In the verse, what is a father’s devotion compared to?', chon: ['Nước trong nguồn', 'Núi Thái Sơn', 'Biển Đông'], chonEn: ['Spring water', 'Mount Tai', 'The East Sea'], dung: 1 },
      { hoi: 'Vì sao anh chị em được so với tay chân?', en: 'Why are siblings compared to hands and feet?', chon: ['Vì cùng một cơ thể, phải giúp nhau', 'Vì tay chân rất khoẻ', 'Vì anh em hay chơi thể thao'], chonEn: ['Because they are one body and must help each other', 'Because hands and feet are strong', 'Because siblings often play sport'], dung: 0 },
      { hoi: '“Thuận vợ thuận chồng, tát biển Đông cũng cạn” nghĩa là gì?', en: 'What does “When husband and wife agree, they could bail the East Sea dry” mean?', chon: ['Vợ chồng nên đi biển', 'Vợ chồng đồng lòng thì việc khó cũng làm được', 'Biển Đông rất cạn'], chonEn: ['Couples should go to the sea', 'If a couple are of one mind, they can do hard things', 'The East Sea is shallow'], dung: 1 },
      { hoi: '“Bán anh em xa, mua láng giềng gần” muốn nói gì?', en: 'What does “Sell your distant relatives, buy your close neighbours” mean?', chon: ['Nên bán nhà ở xa', 'Hàng xóm ở gần giúp được nhanh hơn', 'Anh em không quan trọng'], chonEn: ['You should sell a distant house', 'Neighbours nearby can help faster', 'Family is not important'], dung: 1 }
    ]
  },
  // Nhiệm vụ viết: máy chấm hình thức trên máy, không lưu, không gửi
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [5, 8],
    tinhHuong: { vi: 'Diễn đàn của lớp tiếng Việt có chủ đề “Câu tục ngữ tôi thích”. Hãy viết một đoạn ngắn.', en: 'Your Vietnamese class forum has the topic “A proverb I like”. Write a short paragraph.' },
    y: [
      { vi: 'Ghi lại một câu ca dao hoặc tục ngữ đã học.', en: 'Write down a folk verse or proverb from the lesson.' },
      { vi: 'Giải thích nghĩa bằng lời của bạn, có “vì … nên …”.', en: 'Explain its meaning in your own words, with “vì … nên …”.' },
      { vi: 'Kể một việc thật trong gia đình hoặc quanh bạn hợp với câu đó.', en: 'Tell a real story from your family or life that fits it.' }
    ],
    canDung: [
      { ten: { vi: 'một câu đã học trong bài', en: 'a saying from the lesson' }, tu: ['như thể tay chân', 'núi thái sơn', 'nước trong nguồn', 'chị ngã em nâng', 'láng giềng gần', 'biển đông', 'nhà có nóc', 'kẻ trồng cây'] },
      { ten: { vi: 'vì', en: 'vì' }, tu: ['vì'] },
      { ten: { vi: 'nên', en: 'nên' }, tu: ['nên'] }
    ],
    mau: 'Tôi thích câu tục ngữ “Anh em như thể tay chân”.\nTay và chân cùng một cơ thể, nên anh chị em phải thương nhau, giúp nhau.\nTôi có một em trai, năm nay em học năm cuối đại học.\nTháng trước, em bị ốm đúng mùa thi.\nVì tôi ở gần trường của em nên tối nào tôi cũng nấu cháo mang đến cho em.\nEm nói: “Có anh, em thấy yên tâm hơn.”\nLúc đó tôi hiểu câu tục ngữ này rõ hơn.'
  },
  qua: {
    bieu: '⛰️', ten: 'Công cha như núi Thái Sơn',
    dong: [
      { chu: 'Câu ca dao đầy đủ có bốn dòng, nhắc con cái nhớ ơn cha mẹ.', en: 'The full verse has four lines and reminds children to be grateful to their parents.' },
      { chu: 'Nhiều bà, nhiều mẹ dùng câu ca dao này để hát ru con.', en: 'Many grandmothers and mothers sing this verse as a lullaby.' },
      { chu: 'Công cha như núi Thái Sơn, nghĩa mẹ như nước trong nguồn chảy ra.', en: 'A father’s devotion is like Mount Tai; a mother’s love is like water flowing from its source.', noi: true }
    ]
  },
  tiep: { href: '../cv-b3-08/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
