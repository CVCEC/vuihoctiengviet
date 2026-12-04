/* Tuyến "Đọc – viết cho người đã nói được" · Bài 6 (dv-06) – Đợt E, theo khuôn bài mẫu dv-01 (CVCEC duyệt 03-12-2026).
   Trọng tâm: đọc to, đọc hiểu câu ngắn – lời chúc trên thiệp Tết (an khang thịnh vượng, sống lâu trăm tuổi,
   học hành tấn tới, buôn bán phát đạt, vạn sự như ý) và chọn lời chúc hợp với người nhận.
   Đoạn nghe là chính tấm thiệp (khoảng 108 tiếng): người học bấm "Xem lời" để đọc, hoặc nghe từng câu rồi trả lời.
   Tranh có doc: false là chữ viết sai cố ý: không đọc thành tiếng. Mọi câu do CVCEC tự soạn. Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'dv-06', bac: 'dv', so: 6, chuDiem: 'le-tet', tuyen: 'doc-viet', nutEn: true,
  nhan: { vi: 'Đọc – viết cho người đã nói được · Bài 6', en: 'Reading & writing for speakers · Lesson 6' },
  ten: 'Đọc thiệp Tết', tenEn: 'Reading a Tết card',
  mucTieu: { chu: 'Hôm nay tôi học: đọc to và hiểu lời chúc trên thiệp Tết.', en: 'Today’s lesson: reading aloud and understanding the wishes on a Tết card.' },
  kyNang: ['nghe', 'doc', 'viet'],
  mau: {
    hinhDong: ['Chúc', 'ông bà', 'mạnh khoẻ'],
    noi: '+',
    congThuc: [
      { chu: { vi: 'Chúc', en: 'Chúc (wish)' } },
      { chu: { vi: 'người nhận', en: 'who it’s for' }, nhan: true },
      { chu: { vi: 'điều tốt', en: 'something good' } }
    ],
    cau: [
      { chu: 'Chúc mừng năm mới!', en: 'Happy New Year!' },
      { chu: 'Con chúc ông bà sống lâu trăm tuổi.', en: 'I wish you both a long life – a hundred years.' },
      { chu: 'Chúc cả nhà an khang thịnh vượng.', en: 'Wishing the whole family peace and prosperity.' }
    ],
    tuMoi: [
      { chu: 'an khang', nhan: { vi: 'bình an, khoẻ mạnh', en: 'peace and good health' } },
      { chu: 'thịnh vượng', nhan: { vi: 'làm ăn tốt, đủ đầy', en: 'prosperity' } },
      { chu: 'vạn sự như ý', nhan: { vi: 'mọi việc như mong muốn', en: 'may everything go as you wish' } }
    ]
  },
  troChoi: [
    // Trò 1: nghe một lời chúc, chọn cách viết đúng
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'chinh-ta',
      lenh: { vi: 'Nghe, chọn chữ đúng.', en: 'Listen, pick the correct spelling.' },
      luot: [
        { chu: 'an khang', tu: 'an khang', dung: 0, en: 'an khang = peace and good health', tranh: [
          { bieu: '🏮', ten: 'an khang' },
          { bieu: '🏮', ten: 'an kang', doc: false, loi: 'kh', goiY: { vi: 'Nghe lại: “khang” bắt đầu bằng “kh”.', en: 'Listen again: “khang” starts with “kh”.' } },
          { bieu: '🏮', ten: 'an khăng', doc: false, loi: 'van', goiY: { vi: 'Nghe lại vần: “ang”, không phải “ăng”.', en: 'Listen to the vowel again: “ang”, not “ăng”.' } }
        ] },
        { chu: 'thịnh vượng', tu: 'thịnh vượng', dung: 1, en: 'thịnh vượng = prosperity', tranh: [
          { bieu: '🌾', ten: 'thịn vượng', doc: false, loi: 'van', goiY: { vi: 'Viết “thịnh”, có “nh” cuối.', en: 'Write “thịnh”, ending in “nh”.' } },
          { bieu: '🌾', ten: 'thịnh vượng' },
          { bieu: '🌾', ten: 'thình vượng', doc: false, loi: 'thanh', goiY: { vi: 'Nghe lại thanh: dấu nặng.', en: 'Listen to the tone again: dot below (nặng).' } }
        ] },
        { chu: 'mạnh khoẻ', tu: 'mạnh khoẻ', dung: 2, en: 'mạnh khoẻ = strong and healthy', tranh: [
          { bieu: '💪', ten: 'mạn khoẻ', doc: false, loi: 'van', goiY: { vi: 'Viết “mạnh”, có “nh” cuối.', en: 'Write “mạnh”, ending in “nh”.' } },
          { bieu: '💪', ten: 'mạnh khoe', doc: false, loi: 'thanh', goiY: { vi: 'Thiếu dấu hỏi: “khoẻ”.', en: 'Missing the hook above: “khoẻ”.' } },
          { bieu: '💪', ten: 'mạnh khoẻ' }
        ] },
        { chu: 'lì xì', tu: 'lì xì', dung: 0, en: 'lì xì = lucky money (in a red envelope)', tranh: [
          { bieu: '🧧', ten: 'lì xì' },
          { bieu: '🧧', ten: 'lì sì', doc: false, loi: 's-x', goiY: { vi: '“xì” viết “x”: lì xì.', en: '“xì” is spelled with “x”: lì xì.' } },
          { bieu: '🧧', ten: 'li xi', doc: false, loi: 'thanh', goiY: { vi: 'Thiếu dấu huyền ở cả hai tiếng.', en: 'Both syllables need a grave accent.' } }
        ] },
        { chu: 'bánh chưng', tu: 'bánh chưng', dung: 1, en: 'bánh chưng = square sticky rice cake', tranh: [
          { bieu: '🟩', ten: 'bánh trưng', doc: false, loi: 'ch-tr', goiY: { vi: '“chưng” viết “ch”: bánh chưng.', en: '“chưng” is spelled with “ch”: bánh chưng.' } },
          { bieu: '🟩', ten: 'bánh chưng' },
          { bieu: '🟩', ten: 'bánh chung', doc: false, loi: 'van', goiY: { vi: '“chưng” có “ư” (có móc).', en: '“chưng” has “ư” (with the hook).' } }
        ] },
        { chu: 'sống lâu trăm tuổi', tu: 'sống lâu trăm tuổi', dung: 2, en: 'sống lâu trăm tuổi = live to a hundred', tranh: [
          { bieu: '👵', ten: 'sống lâu chăm tuổi', doc: false, loi: 'ch-tr', goiY: { vi: '“trăm” (một trăm) viết “tr”.', en: '“trăm” (hundred) is spelled with “tr”.' } },
          { bieu: '👵', ten: 'sống lâu trăm tủi', doc: false, loi: 'van', goiY: { vi: '“tuổi” có vần “uôi”.', en: '“tuổi” has the vowel “uôi”.' } },
          { bieu: '👵', ten: 'sống lâu trăm tuổi' }
        ] },
        { chu: 'học hành tấn tới', tu: 'học hành tấn tới', dung: 0, en: 'học hành tấn tới = make good progress in your studies', tranh: [
          { bieu: '📚', ten: 'học hành tấn tới' },
          { bieu: '📚', ten: 'học hàng tấn tới', doc: false, loi: 'van', goiY: { vi: '“hành” có vần “anh”.', en: '“hành” has the vowel “anh”.' } },
          { bieu: '📚', ten: 'học hành tấn tơi', doc: false, loi: 'thanh', goiY: { vi: 'Thiếu dấu sắc: “tới”.', en: 'Missing the acute accent: “tới”.' } }
        ] }
      ] },
    // Trò 2: đọc câu trên thiệp, chọn lời chúc hợp nghĩa
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'doc-hieu',
      lenh: { vi: 'Đọc, chọn lời chúc hợp.', en: 'Read, choose the right wish.' },
      luot: [
        { bieu: '👵', boiCanh: { vi: 'Thiệp gửi ông bà.', en: 'A card for the grandparents.' },
          truoc: 'Con chúc ông bà', sau: 'trăm tuổi.', chon: ['sống lâu', 'học giỏi', 'làm ăn'], dung: 0, en: 'I wish you both a long life of a hundred years.',
          goiY: [ null,
            { vi: '“học giỏi” là chúc người đi học.', en: '“học giỏi” is a wish for students.' },
            { vi: '“làm ăn” là chuyện buôn bán. Với ông bà: “sống lâu trăm tuổi”.', en: '“làm ăn” is about business. For grandparents: “sống lâu trăm tuổi”.' }
          ] },
        { bieu: '🎒', boiCanh: { vi: 'Thiệp gửi em họ đang đi học.', en: 'A card for a younger cousin at school.' },
          truoc: 'Chúc em học hành', sau: '.', chon: ['trăm tuổi', 'tấn tới', 'phát tài'], dung: 1, en: 'Wishing you good progress in your studies.',
          goiY: [
            { vi: '“trăm tuổi” là chúc người lớn tuổi.', en: '“trăm tuổi” is a wish for elderly people.' }, null,
            { vi: '“phát tài” là chúc làm ăn, tiền bạc.', en: '“phát tài” is a wish for business and money.' }
          ] },
        { bieu: '🏪', boiCanh: { vi: 'Thiệp gửi cô chú bán hàng ở đầu phố.', en: 'A card for the couple who run the shop down the street.' },
          truoc: 'Chúc cô chú buôn bán', sau: '.', chon: ['tấn tới', 'ngủ ngon', 'phát đạt'], dung: 2, en: 'Wishing you a prosperous business.',
          goiY: [
            { vi: '“tấn tới” thường dùng cho việc học.', en: '“tấn tới” is usually for studies.' },
            { vi: '“ngủ ngon” là lời chúc buổi tối.', en: '“ngủ ngon” is a good-night wish.' }, null
          ] },
        { truoc: 'Năm mới, chúc cả nhà', sau: 'thịnh vượng.', chon: ['an khang', 'an ủi', 'an toàn'], dung: 0, en: 'In the new year, wishing the whole family peace and prosperity.',
          goiY: [ null,
            { vi: '“an ủi” là nói cho người buồn vui lên.', en: '“an ủi” means to comfort someone who is sad.' },
            { vi: '“an toàn” là không nguy hiểm. Câu chúc Tết: “an khang thịnh vượng”.', en: '“an toàn” means safe. The Tết wish is “an khang thịnh vượng”.' }
          ] },
        { truoc: 'Chúc mừng', sau: '!', chon: ['sinh nhật', 'năm mới', 'năm cũ'], dung: 1, en: 'Happy New Year!',
          goiY: [
            { vi: 'Đây là thiệp Tết, không phải thiệp sinh nhật.', en: 'This is a Tết card, not a birthday card.' }, null,
            { vi: 'Tết là đón năm mới.', en: 'Tết is about welcoming the new year.' }
          ] },
        { truoc: 'Chúc bạn một năm mới vạn sự', sau: '.', chon: ['như vậy', 'như nhau', 'như ý'], dung: 2, en: 'Wishing you a new year where everything goes as you wish.',
          goiY: [
            { vi: '“như vậy” là “like that”. Câu chúc: “vạn sự như ý”.', en: '“như vậy” means “like that”. The wish is “vạn sự như ý”.' },
            { vi: '“như nhau” là giống nhau.', en: '“như nhau” means the same.' }, null
          ] },
        { bieu: '🧧', boiCanh: { vi: 'Nhận lì xì bằng hai tay.', en: 'Receiving lucky money with both hands.' },
          truoc: 'Nhận lì xì, con nói: “Con', sau: 'ông bà ạ.”', chon: ['cảm ơn', 'xin lỗi', 'tạm biệt'], dung: 0, en: 'When I receive lucky money, I say: “Thank you, Grandma and Grandpa.”',
          goiY: [ null,
            { vi: '“xin lỗi” là khi mình làm sai.', en: '“xin lỗi” is for when you’ve done something wrong.' },
            { vi: '“tạm biệt” là lúc chia tay.', en: '“tạm biệt” is for saying goodbye.' }
          ] }
      ] },
    // Trò 3: xếp lại lời chúc
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'doc-viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (người chúc), tg (thời gian), dt (chúc), bo (người được chúc), bo2/bo3 (điều chúc)
      luot: [
        { manh: [['Chúc mừng', 'dt'], ['năm', 'bo'], ['mới!', 'bo2']], tron: [2, 0, 1], en: 'Happy New Year!' },
        { manh: [['Con', 'chu'], ['chúc', 'dt'], ['ông bà', 'bo'], ['sống lâu trăm tuổi.', 'bo2']], tron: [3, 1, 0, 2], en: 'I wish you both a long life of a hundred years.' },
        { manh: [['Chúc', 'dt'], ['cả nhà', 'bo'], ['an khang', 'bo2'], ['thịnh vượng.', 'bo3']], tron: [2, 0, 3, 1], en: 'Wishing the whole family peace and prosperity.' },
        { manh: [['Năm mới,', 'tg'], ['chúc', 'dt'], ['em', 'bo'], ['học hành tấn tới.', 'bo2']], tron: [3, 2, 0, 1], en: 'In the new year, I wish you good progress in your studies.' },
        { manh: [['Chúc', 'dt'], ['cô chú', 'bo'], ['buôn bán', 'bo2'], ['phát đạt.', 'bo3']], tron: [1, 3, 0, 2], en: 'Wishing you a prosperous business.' },
        { manh: [['Con', 'chu'], ['kính chúc', 'dt'], ['ông bà', 'bo'], ['mạnh khoẻ.', 'bo2']], tron: [2, 0, 3, 1], en: 'I respectfully wish you good health, Grandma and Grandpa.' },
        { manh: [['Chúc bạn', 'dt'], ['một năm', 'bo'], ['vạn sự', 'bo2'], ['như ý.', 'bo3']], tron: [3, 1, 0, 2], en: 'Wishing you a year where everything goes as you wish.' }
      ],
      goiY: {
        'chu': { vi: 'Câu bắt đầu bằng người chúc: Con…', en: 'Start with the person giving the wish: Con…' },
        'dt>bo': { vi: 'Sau “chúc” là người được chúc: chúc ông bà.', en: 'After “chúc” comes the person: chúc ông bà.' },
        'bo>bo2': { vi: 'Người được chúc đứng trước điều chúc: chúc cả nhà an khang.', en: 'The person comes before the wish: chúc cả nhà an khang.' },
        'tg>dt': { vi: 'Thời gian có thể đứng đầu: Năm mới, …', en: 'Time can go first: Năm mới, … (in the new year…)' },
        'khac': { vi: 'Đọc to lời chúc, rồi xếp theo lời đọc.', en: 'Read the wish aloud, then follow what you say.' }
      } }
  ],
  // Đoạn nghe / đọc: thiệp Tết của dì Lan. Khoảng 108 tiếng.
  doanNghe: {
    bieu: '🧧', kieu: { vi: 'Thiệp Tết', en: 'Tết card' },
    tinhHuong: { vi: 'Thiệp Tết của dì Lan. Bấm “Xem lời” để đọc, hoặc nghe từng câu, rồi trả lời.', en: 'A Tết card from Aunt Lan. Tap “Show text” to read it, or listen sentence by sentence, then answer.' },
    cau: [
      'Gửi cả nhà thân yêu,',
      'Thế là một năm nữa lại sắp qua.',
      'Năm nay dì không về ăn Tết cùng cả nhà được, dì nhớ mọi người lắm.',
      'Dì kính chúc ông bà sống lâu trăm tuổi, lúc nào cũng mạnh khoẻ.',
      'Chúc anh chị năm mới an khang thịnh vượng, công việc thuận lợi.',
      'Chúc hai cháu học hành tấn tới, ngoan ngoãn, vâng lời ông bà và bố mẹ.',
      'Dì gửi kèm mấy bao lì xì nhỏ cho hai cháu.',
      'Cháu nào viết thư trả lời dì, dì sẽ có quà riêng.',
      'Rằm tháng Giêng dì sẽ về thăm nhà.',
      'Chúc mừng năm mới!',
      'Dì Lan.'
    ],
    dich: [
      'To my dear family,',
      'So another year is nearly over.',
      'This year I can’t come home for Tết, and I miss you all so much.',
      'I respectfully wish Grandma and Grandpa a long life and good health always.',
      'To my brother and sister-in-law: a peaceful, prosperous new year and smooth work.',
      'To my two nephews and nieces: good progress at school – be good and listen to your grandparents and parents.',
      'I’m sending a few little lucky-money envelopes for the two of you.',
      'Whoever writes back to me will get a special present.',
      'I’ll come home to visit at the first full moon of the new year.',
      'Happy New Year!',
      'Aunt Lan.'
    ],
    hoi: [
      { hoi: 'Ai gửi thiệp?', en: 'Who sent the card?', chon: ['Bà', 'Dì Lan', 'Cô giáo'], chonEn: ['Grandma', 'Aunt Lan', 'The teacher'], dung: 1 },
      { hoi: 'Dì chúc ông bà điều gì?', en: 'What does she wish the grandparents?', chon: ['Sống lâu, mạnh khoẻ', 'Học hành tấn tới', 'Buôn bán phát đạt'], chonEn: ['A long life and good health', 'Good progress at school', 'A prosperous business'], dung: 0 },
      { hoi: 'Dì gửi kèm gì cho hai cháu?', en: 'What did she send for the two children?', chon: ['Bánh chưng', 'Bao lì xì', 'Sách'], chonEn: ['Bánh chưng', 'Lucky-money envelopes', 'Books'], dung: 1 },
      { hoi: 'Khi nào dì về thăm nhà?', en: 'When will she come to visit?', chon: ['Đêm Giao thừa', 'Mùng một Tết', 'Rằm tháng Giêng'], chonEn: ['New Year’s Eve', 'The first day of Tết', 'The first full moon of the year'], dung: 2 }
    ]
  },
  // Nhiệm vụ viết: thiệp Tết ngắn (máy chấm hình thức trên máy; bài viết không lưu, không gửi)
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [3, 6],
    tinhHuong: { vi: 'Viết một thiệp Tết ngắn gửi một người bạn quý: ông bà, thầy cô, bạn bè hoặc hàng xóm.', en: 'Write a short Tết card to someone you care about: grandparents, a teacher, a friend or a neighbour.' },
    y: [
      { vi: 'Viết lời gửi: “Gửi …” hoặc “Kính gửi …”.', en: 'Start with “Gửi …” (To …) or “Kính gửi …” (more formal).' },
      { vi: 'Viết hai lời chúc hợp với người nhận.', en: 'Write two wishes that suit the person.' },
      { vi: 'Ký tên ở cuối (có thể dùng tên giả).', en: 'Sign at the end (a made-up name is fine).' }
    ],
    canDung: [
      { ten: { vi: 'chúc', en: 'chúc (to wish)' }, tu: ['chúc'] },
      { ten: { vi: 'năm mới', en: 'năm mới (new year)' }, tu: ['năm mới'] },
      { ten: { vi: 'một lời chúc Tết (an khang, mạnh khoẻ…)', en: 'a Tết wish (an khang, mạnh khoẻ…)' }, tu: ['an khang', 'thịnh vượng', 'mạnh khoẻ', 'mạnh khỏe', 'như ý', 'tấn tới', 'phát đạt', 'sống lâu', 'sức khoẻ', 'sức khỏe'] }
    ],
    goiYO: 'Kính gửi ông bà,',
    mau: 'Kính gửi ông bà,\nCon chúc ông bà năm mới mạnh khoẻ.\nChúc ông bà sống lâu trăm tuổi.\nCon nhớ ông bà nhiều ạ.\nMinh'
  },
  qua: {
    bieu: '🧧', ten: 'Lì xì đầu năm',
    dong: [
      { chu: 'Ngày Tết, người lớn mừng tuổi (lì xì) cho trẻ em một phong bao đỏ, kèm lời chúc.', en: 'At Tết, adults give children lucky money in a red envelope, together with a wish.' },
      { chu: 'Thiệp Tết thường có những câu chúc bốn chữ: an khang thịnh vượng, vạn sự như ý.', en: 'Tết cards often carry four-word wishes: an khang thịnh vượng, vạn sự như ý.' },
      { chu: 'Chúc mừng năm mới!', en: 'Happy New Year!', noi: true }
    ]
  },
  tiep: { href: '../dv-07/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
