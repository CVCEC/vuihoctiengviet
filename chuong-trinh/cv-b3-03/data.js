/* Chương trình CVCEC · Bậc 3 · Bài 3 (cv-b3-03) – Đợt G (CVCEC giao 03-12-2026), theo khuôn Bậc 2.
   Chủ điểm: truyen-ke (kể lại truyện cổ tích). Ngữ pháp vui: bị / được (bị lừa, được giúp). Nhiệm vụ: Viết (tóm tắt truyện 5–8 câu).
   Truyện dân gian (Cây khế, Tấm Cám, Sơn Tinh – Thuỷ Tinh, chú Cuội) do CVCEC kể lại bằng lời mới; câu "Ăn một quả, trả cục vàng…"
   là lời dân gian. Mọi câu, trò chơi do CVCEC tự soạn. Song ngữ (nutEn). Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'cv-b3-03', bac: 3, so: 3, chuDiem: 'truyen-ke', nutEn: true,
  nhan: { vi: 'Chương trình CVCEC · Bậc 3 · Bài 3', en: 'CVCEC Programme · Level 3 · Lesson 3' },
  ten: 'Kể lại một truyện cổ tích', tenEn: 'Retelling a folk tale',
  mucTieu: { chu: 'Hôm nay tôi học: kể lại một truyện ngắn bằng lời của mình.', en: 'Today’s lesson: retelling a short story in your own words.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Cô Tấm', 'được', 'Bụt', 'giúp đỡ.'],
    congThuc: [
      { chu: { vi: 'người / vật', en: 'person / thing' } },
      { chu: 'bị / được', nhan: true },
      { chu: { vi: '(ai)', en: '(by whom)' } },
      { chu: { vi: 'làm gì', en: 'does what' } }
    ],
    cau: [
      { chu: 'Cô Tấm được Bụt giúp đỡ.', en: 'Tấm is helped by Bụt. (được: something good)' },
      { chu: 'Cây khế bị chim ăn gần hết quả.', en: 'The star-fruit tree has almost all its fruit eaten by a bird. (bị: something bad)' },
      { chu: 'Người anh tham lam bị rơi xuống biển.', en: 'The greedy elder brother falls into the sea.' }
    ],
    tuMoi: [
      { chu: 'gia tài', nhan: { vi: 'của cải cha mẹ để lại', en: 'inheritance' } },
      { chu: 'tham lam', nhan: { vi: 'muốn có thật nhiều cho mình', en: 'greedy' } },
      { chu: 'mồ côi', nhan: { vi: 'không còn cha mẹ', en: 'orphaned' } },
      { chu: 'dì ghẻ', nhan: { vi: 'vợ sau của bố', en: 'stepmother' } },
      { chu: 'Bụt', nhan: { vi: 'ông tiên hiền trong truyện cổ', en: 'a kind fairy figure in folk tales' } }
    ]
  },
  troChoi: [
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn việc đúng.', en: 'Listen, pick what happened.' },
      luot: [
        { chu: 'Cô Tấm bị dì ghẻ bắt đi chăn trâu.', tu: 'đi chăn trâu', dung: 0, en: 'Tấm is made to herd the buffalo by her stepmother.', tranh: [
          { bieu: '🐃', ten: 'đi chăn trâu' },
          { bieu: '🧵', ten: 'ngồi may áo', loi: 'nghia', goiY: { vi: 'Nghe lại: “chăn trâu”.', en: 'Listen again: “chăn trâu” (herd the buffalo).' } },
          { bieu: '🍚', ten: 'nấu cơm', loi: 'nghia', goiY: { vi: 'Nghe lại: “chăn trâu”.', en: 'Listen again: “chăn trâu” (herd the buffalo).' } }
        ] },
        { chu: 'Cô Tấm được Bụt cho quần áo đẹp để đi xem hội.', tu: 'quần áo đẹp', dung: 2, en: 'Tấm is given beautiful clothes by Bụt to go to the festival.', tranh: [
          { bieu: '🧺', ten: 'giỏ tép', loi: 'nghia', goiY: { vi: 'Nghe lại: Bụt cho cái gì?', en: 'Listen again: what did Bụt give?' } },
          { bieu: '🐃', ten: 'con trâu', loi: 'nghia', goiY: { vi: 'Nghe lại: “quần áo đẹp”.', en: 'Listen again: “quần áo đẹp” (beautiful clothes).' } },
          { bieu: '👘', ten: 'quần áo đẹp' }
        ] },
        { chu: 'Cô Tấm bị rơi một chiếc hài ở bờ sông.', tu: 'chiếc hài', dung: 1, en: 'Tấm loses one of her embroidered slippers by the river.', tranh: [
          { bieu: '💍', ten: 'chiếc nhẫn', loi: 'nghia', goiY: { vi: 'Nghe lại: “chiếc hài” là một loại giày.', en: 'Listen again: “chiếc hài” is a kind of shoe.' } },
          { bieu: '🥿', ten: 'chiếc hài' },
          { bieu: '🧣', ten: 'chiếc khăn', loi: 'nghia', goiY: { vi: 'Nghe lại: “chiếc hài”.', en: 'Listen again: “chiếc hài” (slipper).' } }
        ] },
        { chu: 'Người em được chim đưa ra đảo xa lấy vàng.', tu: 'ra đảo', dung: 0, en: 'The younger brother is carried by the bird to a faraway island to collect gold.', tranh: [
          { bieu: '🏝️', ten: 'ra đảo' },
          { bieu: '🏔️', ten: 'lên núi', loi: 'nghia', goiY: { vi: 'Nghe lại: “ra đảo xa”.', en: 'Listen again: “ra đảo xa” (to a faraway island).' } },
          { bieu: '🏙️', ten: 'ra phố', loi: 'nghia', goiY: { vi: 'Nghe lại: “ra đảo xa”.', en: 'Listen again: “ra đảo xa” (to a faraway island).' } }
        ] },
        { chu: 'Cây khế bị một con chim lạ ăn gần hết quả.', tu: 'chim ăn khế', dung: 2, en: 'The star-fruit tree has almost all its fruit eaten by a strange bird.', tranh: [
          { bieu: '🐛', ten: 'sâu ăn lá', loi: 'nghia', goiY: { vi: 'Nghe lại: ai ăn quả khế?', en: 'Listen again: who ate the star fruit?' } },
          { bieu: '🐒', ten: 'khỉ hái quả', loi: 'nghia', goiY: { vi: 'Nghe lại: “con chim lạ”.', en: 'Listen again: “con chim lạ” (a strange bird).' } },
          { bieu: '🐦', ten: 'chim ăn khế' }
        ] },
        { chu: 'Chú Cuội bị cây đa kéo bay lên cung trăng.', tu: 'lên cung trăng', dung: 1, en: 'Cuội is pulled up to the moon by the banyan tree.', tranh: [
          { bieu: '🌊', ten: 'xuống biển', loi: 'nghia', goiY: { vi: 'Nghe lại: “bay lên…”.', en: 'Listen again: “bay lên…” (fly up…).' } },
          { bieu: '🌕', ten: 'lên cung trăng' },
          { bieu: '⛰️', ten: 'lên núi', loi: 'nghia', goiY: { vi: 'Nghe lại: “cung trăng”.', en: 'Listen again: “cung trăng” (the moon).' } }
        ] },
        { chu: 'Sơn Tinh mang lễ vật đến trước nên được cưới công chúa Mị Nương.', tu: 'đám cưới', dung: 0, en: 'Sơn Tinh brings his gifts first, so he gets to marry Princess Mị Nương.', tranh: [
          { bieu: '💒', ten: 'đám cưới' },
          { bieu: '⚔️', ten: 'đánh nhau', loi: 'nghia', goiY: { vi: 'Nghe lại: “được cưới công chúa”.', en: 'Listen again: “được cưới công chúa” (gets to marry the princess).' } },
          { bieu: '🌊', ten: 'nước dâng', loi: 'nghia', goiY: { vi: 'Nghe lại: “được cưới công chúa”.', en: 'Listen again: “được cưới công chúa” (gets to marry the princess).' } }
        ] }
      ] },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn “bị” hay “được”.', en: 'Choose “bị” or “được”.' },
      luot: [
        { truoc: 'Người em buồn vì cây khế', sau: 'chim ăn gần hết.', chon: ['bị', 'được', 'cho'], dung: 0, en: 'The younger brother is sad because the tree has been almost stripped by the bird.',
          goiY: [ null,
            { vi: 'Việc không mong muốn: dùng “bị”.', en: 'Something unwanted: use “bị”.' },
            { vi: 'Cây khế chịu việc không mong muốn: dùng “bị”.', en: 'The tree suffers something unwanted: use “bị”.' }
          ] },
        { truoc: 'Cô Tấm', sau: 'Bụt giúp nên có quần áo đẹp đi xem hội.', chon: ['được', 'bị', 'cho'], dung: 0, en: 'Tấm is helped by Bụt, so she has beautiful clothes for the festival.',
          goiY: [ null,
            { vi: 'Việc tốt, mong muốn: dùng “được”.', en: 'Something good and wanted: use “được”.' },
            { vi: 'Tấm nhận sự giúp đỡ: “được Bụt giúp”.', en: 'Tấm receives help: “được Bụt giúp”.' }
          ] },
        { truoc: 'Người anh tham lam', sau: 'rơi xuống biển.', chon: ['bị', 'được', 'nên'], dung: 0, en: 'The greedy elder brother falls into the sea.',
          goiY: [ null,
            { vi: 'Rơi xuống biển là việc xấu: dùng “bị”.', en: 'Falling into the sea is bad: use “bị”.' },
            { vi: '“nên” nói kết quả, cần vế “vì” đi trước. Ở đây dùng “bị”.', en: '“nên” gives a result after a “vì” clause. Here use “bị”.' }
          ] },
        { truoc: 'Hôm qua tôi', sau: 'cô giáo khen vì kể chuyện hay.', chon: ['được', 'bị', 'đã'], dung: 0, en: 'Yesterday I was praised by the teacher for telling the story well.',
          goiY: [ null,
            { vi: 'Được khen là việc tốt: dùng “được”.', en: 'Being praised is good: use “được”.' },
            { vi: 'Có người khen mình: cần “được cô giáo khen”.', en: 'Someone praised me: we need “được cô giáo khen”.' }
          ] },
        { truoc: 'Chiếc ví của anh ấy', sau: 'mất trên xe buýt.', chon: ['bị', 'được', 'thì'], dung: 0, en: 'His wallet was lost on the bus.',
          goiY: [ null,
            { vi: 'Mất ví là việc xấu: dùng “bị”.', en: 'Losing a wallet is bad: use “bị”.' },
            { vi: 'Chiếc ví chịu việc không mong muốn: “bị mất”.', en: 'The wallet suffers something unwanted: “bị mất”.' }
          ] },
        { truoc: 'Truyện “Tấm Cám”', sau: 'nhiều thế hệ người Việt kể cho con cháu.', chon: ['được', 'bị', 'mà'], dung: 0, en: '“Tấm Cám” has been told to children by many generations of Vietnamese people.',
          goiY: [ null,
            { vi: 'Được kể lại là việc tốt, bình thường: dùng “được”.', en: 'Being retold is good or neutral: use “được”.' },
            { vi: 'Truyện là cái được kể: “được … kể”.', en: 'The story is what gets told: “được … kể”.' }
          ] },
        { truoc: 'Cám', sau: 'mẹ chiều nên không phải làm việc nặng.', chon: ['được', 'bị', 'vì'], dung: 0, en: 'Cám is spoiled by her mother, so she doesn’t have to do heavy work.',
          goiY: [ null,
            { vi: 'Cám có lợi (không phải làm việc nặng): dùng “được”.', en: 'Cám benefits (no heavy work): use “được”.' },
            { vi: 'Câu đã có “nên”; ở đây cần “được mẹ chiều”.', en: 'The sentence already has “nên”; here we need “được mẹ chiều”.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (người / vật chịu việc), bd (bị / được), tn (người làm việc), dt (động từ), bo (phần nói thêm), nc (nơi chốn)
      luot: [
        { manh: [['Cô Tấm', 'chu'], ['được', 'bd'], ['Bụt', 'tn'], ['giúp đỡ.', 'dt']], tron: [2, 0, 3, 1], en: 'Tấm is helped by Bụt.' },
        { manh: [['Cây khế', 'chu'], ['bị', 'bd'], ['chim', 'tn'], ['ăn gần hết.', 'dt']], tron: [3, 1, 0, 2], en: 'The star-fruit tree is almost stripped by the bird.' },
        { manh: [['Người em', 'chu'], ['được', 'bd'], ['chim', 'tn'], ['đưa ra đảo.', 'dt']], tron: [1, 3, 0, 2], en: 'The younger brother is carried to the island by the bird.' },
        { manh: [['Người anh', 'chu'], ['bị', 'bd'], ['rơi', 'dt'], ['xuống biển.', 'bo']], tron: [2, 3, 0, 1], en: 'The elder brother falls into the sea.' },
        { manh: [['Tôi', 'chu'], ['được', 'bd'], ['bà', 'tn'], ['kể cho nghe', 'dt'], ['truyện cổ tích.', 'bo']], tron: [4, 1, 0, 3, 2], en: 'My grandmother tells me folk tales.' },
        { manh: [['Anh ấy', 'chu'], ['bị', 'bd'], ['mất', 'dt'], ['ví', 'bo'], ['trên xe buýt.', 'nc']], tron: [2, 4, 0, 1, 3], en: 'He lost his wallet on the bus.' },
        { manh: [['Truyện này', 'chu'], ['được', 'bd'], ['nhiều người', 'tn'], ['yêu thích.', 'dt']], tron: [3, 0, 2, 1], en: 'This story is loved by many people.' }
      ],
      goiY: {
        'chu': { vi: 'Câu bắt đầu bằng người hoặc vật chịu việc: “Cô Tấm…”, “Cây khế…”.', en: 'Start with the person or thing affected: “Cô Tấm…”, “Cây khế…”.' },
        'bd>tn': { vi: '“bị / được” đứng ngay sau người hoặc vật chịu việc.', en: '“bị / được” comes right after the person or thing affected.' },
        'bd>dt': { vi: '“bị / được” đứng ngay sau người hoặc vật chịu việc.', en: '“bị / được” comes right after the person or thing affected.' },
        'bd>bo': { vi: '“bị / được” đứng ngay sau người hoặc vật chịu việc.', en: '“bị / được” comes right after the person or thing affected.' },
        'bd>nc': { vi: '“bị / được” đứng ngay sau người hoặc vật chịu việc.', en: '“bị / được” comes right after the person or thing affected.' },
        'tn>dt': { vi: 'Sau “bị / được” là người làm việc đó (Bụt, chim…), rồi mới đến động từ.', en: 'After “bị / được” comes the doer (Bụt, the bird…), then the verb.' },
        'tn>bo': { vi: 'Sau “bị / được” là người làm việc đó, rồi mới đến động từ.', en: 'After “bị / được” comes the doer, then the verb.' },
        'dt>bo': { vi: 'Động từ đứng trước phần nói thêm.', en: 'The verb comes before the rest.' },
        'dt>nc': { vi: 'Động từ đứng trước, nơi chốn để cuối câu.', en: 'Verb first; the place goes at the end.' },
        'bo>nc': { vi: 'Nói vật bị mất trước, nơi chốn để cuối câu.', en: 'Say what was lost first; the place goes at the end.' },
        'khac': { vi: 'Xem lại thứ tự: ai/cái gì + bị/được + (ai) + làm gì.', en: 'Check the order: who/what + bị/được + (by whom) + does what.' }
      } }
  ],
  doanNghe: {
    bieu: '📖', kieu: { vi: 'Truyện kể', en: 'Story' },
    tinhHuong: { vi: 'Nghe Trâu Con kể lại truyện cổ tích “Cây khế”.', en: 'Listen to Trâu Con retell the folk tale “The Star-Fruit Tree”.' },
    cau: [
      'Ngày xưa, có hai anh em mồ côi cha mẹ.',
      'Khi chia gia tài, người anh tham lam lấy hết nhà cửa, ruộng vườn.',
      'Người em chỉ được một túp lều nhỏ và một cây khế ở góc vườn.',
      'Người em chăm sóc cây khế rất cẩn thận, nên cây ra rất nhiều quả.',
      'Một hôm, có một con chim lạ, rất to, bay đến ăn khế.',
      'Người em buồn vì cây khế bị chim ăn gần hết.',
      'Chim nói: “Ăn một quả, trả cục vàng, may túi ba gang, mang đi mà đựng.”',
      'Người em may một cái túi nhỏ và được chim đưa ra đảo xa lấy vàng.',
      'Từ đó, người em trở nên giàu có và hay giúp người nghèo.',
      'Người anh biết chuyện, xin đổi hết gia tài lấy cây khế.',
      'Khi chim đến, người anh may một cái túi rất to và lấy thật nhiều vàng.',
      'Trên đường về, túi vàng quá nặng, chim không bay nổi.',
      'Người anh bị rơi xuống biển, vì quá tham lam.',
      'Truyện khuyên chúng ta sống hiền lành, không tham lam.'
    ],
    dich: [
      'Once upon a time, there were two brothers whose parents had died.',
      'When they divided the inheritance, the greedy elder brother took all the house and fields.',
      'The younger brother got only a small hut and a star-fruit tree in the corner of the garden.',
      'He looked after the tree very carefully, so it bore a lot of fruit.',
      'One day, a strange, very large bird flew in to eat the star fruit.',
      'The younger brother was sad because the bird had eaten almost all the fruit.',
      'The bird said: “Eat one fruit, pay back gold; sew a bag three spans long and take it to fill.”',
      'He sewed a small bag, and the bird carried him to a faraway island to collect gold.',
      'From then on, he became rich and often helped poor people.',
      'The elder brother heard the story and offered his whole inheritance for the tree.',
      'When the bird came, the elder brother sewed a huge bag and took lots of gold.',
      'On the way back, the bag was so heavy that the bird could not keep flying.',
      'The elder brother fell into the sea, because he was too greedy.',
      'The story teaches us to be kind and not greedy.'
    ],
    hoi: [
      { hoi: 'Khi chia gia tài, người em được gì?', en: 'What did the younger brother get from the inheritance?', chon: ['Nhà cửa, ruộng vườn', 'Một túp lều và một cây khế', 'Một túi vàng'], chonEn: ['The house and fields', 'A hut and a star-fruit tree', 'A bag of gold'], dung: 1 },
      { hoi: 'Vì sao người em buồn?', en: 'Why was the younger brother sad?', chon: ['Vì cây khế bị chim ăn gần hết', 'Vì người anh lấy hết nhà', 'Vì túi vàng quá nặng'], chonEn: ['Because the bird ate almost all the fruit', 'Because his brother took the house', 'Because the bag of gold was too heavy'], dung: 0 },
      { hoi: 'Chim đưa người em đi đâu?', en: 'Where did the bird take the younger brother?', chon: ['Ra chợ', 'Ra đảo xa lấy vàng', 'Về nhà người anh'], chonEn: ['To the market', 'To a faraway island for gold', 'To his brother’s house'], dung: 1 },
      { hoi: 'Cuối truyện, người anh thế nào?', en: 'What happened to the elder brother at the end?', chon: ['Được chim cho thêm vàng', 'Bị rơi xuống biển', 'Giúp người nghèo'], chonEn: ['The bird gave him more gold', 'He fell into the sea', 'He helped poor people'], dung: 1 }
    ]
  },
  // Nhiệm vụ viết: tóm tắt truyện; máy chấm hình thức trên máy, không lưu, không gửi
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [5, 8],
    tinhHuong: { vi: 'Lớp tiếng Việt làm một cuốn sổ truyện. Hãy viết tóm tắt một truyện cổ tích bạn biết (Tấm Cám, Cây khế… hoặc một truyện ở nước bạn).', en: 'Your Vietnamese class is making a story book. Write a summary of a folk tale you know (Tấm Cám, The Star-Fruit Tree… or one from your country).' },
    y: [
      { vi: 'Mở đầu: Ngày xưa… nhân vật chính là ai.', en: 'Opening: Ngày xưa (once upon a time)… who the main character is.' },
      { vi: 'Diễn biến: nhân vật bị gì, được ai giúp (Một hôm, Sau đó…).', en: 'Events: what bad thing happened, who helped (Một hôm, Sau đó…).' },
      { vi: 'Kết thúc: Cuối cùng… và truyện khuyên điều gì.', en: 'Ending: Cuối cùng (finally)… and what the story teaches.' }
    ],
    canDung: [
      { ten: { vi: 'bị', en: 'bị' }, tu: ['bị'] },
      { ten: { vi: 'được', en: 'được' }, tu: ['được'] },
      { ten: { vi: 'trình tự: một hôm / sau đó…', en: 'sequence: một hôm / sau đó…' }, tu: ['ngày xưa', 'một hôm', 'sau đó', 'cuối cùng', 'từ đó', 'lúc đầu'] }
    ],
    mau: 'Ngày xưa, có cô Tấm hiền lành sống với dì ghẻ và em gái tên là Cám.\nTấm bị dì ghẻ bắt làm hết việc nặng trong nhà.\nMột hôm, Tấm bị Cám lừa lấy mất giỏ tép.\nTấm được Bụt giúp nên có quần áo đẹp đi xem hội.\nSau đó, Tấm đánh rơi một chiếc hài và được nhà vua tìm thấy.\nCuối cùng, Tấm trở thành hoàng hậu.\nTruyện cho thấy người hiền lành sẽ được giúp đỡ.'
  },
  qua: {
    bieu: '🐭', ten: 'Tranh Đông Hồ',
    dong: [
      { chu: 'Tranh Đông Hồ được in trên giấy điệp, màu lấy từ cây cỏ và vỏ sò.', en: 'Đông Hồ prints are made on “điệp” paper, with colours from plants and shells.' },
      { chu: 'Bức “Đám cưới chuột” vẽ đàn chuột rước dâu và mang quà biếu mèo.', en: 'The print “The Mouse Wedding” shows mice in a wedding procession, bringing gifts to the cat.' },
      { chu: 'Bức tranh này được nhiều người yêu thích.', en: 'This picture is loved by many people.', noi: true }
    ]
  },
  tiep: { href: '../cv-b3-04/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
