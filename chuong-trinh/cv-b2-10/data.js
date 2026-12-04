/* Chương trình CVCEC · Bậc 2 · Bài 10 (cv-b2-10) – ôn tập Bậc 2, theo khung CVCEC duyệt 30-11-2026.
   Chủ điểm: thoi-gian (tin nhắn và thiệp chúc mừng). Ngữ pháp vui: ôn tổng hợp 6 điểm Bậc 2
   (đã/đang/sẽ, chưa/rồi, so sánh, ở/trong/trên/dưới, trước khi/sau khi, loại từ mở rộng – xếp lại 03-12-2026; muốn/thích/cần nay ở Bậc 1).
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách). Bộ máy: chuong-trinh/cv.js (khuôn bài mẫu cv-b2-01).
   Chữ { vi, en }: lời hướng dẫn, giải thích (đổi theo VI/EN). Chữ thường: câu chữ bài học, luôn tiếng Việt.
   Bài tiếp: Bậc 3 · Bài 1 "Tết ở nhà em" (trung-cap/bai-01, mã tc-b01). */
const BAI_HOC = {
  ma: 'cv-b2-10', bac: 2, so: 10, chuDiem: 'thoi-gian',
  nhan: { vi: 'Chương trình CVCEC · Bậc 2 · Bài 10 · Ôn tập', en: 'CVCEC Programme · Level 2 · Lesson 10 · Review' },
  ten: 'Tin nhắn và thiệp chúc mừng', tenEn: 'Messages and greeting cards',
  mucTieu: { chu: 'Hôm nay tôi học: viết tin nhắn và thiệp chúc mừng ngắn.', en: 'Today’s lesson: writing short messages and greeting cards.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Cháu', 'chúc', 'ông bà', 'mạnh khoẻ!'],
    congThuc: [
      { chu: { vi: 'người gửi', en: 'from' } },
      { chu: 'chúc', nhan: true },
      { chu: { vi: 'người nhận', en: 'to' } },
      { chu: { vi: 'lời chúc', en: 'wish' } }
    ],
    cau: [
      { chu: 'Chúc mừng sinh nhật bạn!', en: 'Happy birthday!' },
      { chu: 'Cháu chúc ông bà năm mới mạnh khoẻ, sống lâu.', en: 'Grandma and Grandpa, I wish you good health and a long life in the new year.' },
      { chu: 'Bảy giờ tối thứ bảy, mời bạn đến nhà mình nhé.', en: 'Please come to my place at 7 pm on Saturday.' }
    ]
  },
  troChoi: [
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Bạn ơi, mình', sau: 'đến quán rồi. Bạn đang ở đâu?', chon: ['sẽ', 'đã', 'đang', '∅'], dung: 1, cungDung: [3],
          ghiChu: { vi: 'Câu đã có “rồi” nên “đã” thường có thể bỏ.', en: 'The sentence already has “rồi”, so “đã” can usually be left out.' },
          goiY: [
            { vi: '“rồi” cho biết việc đã xong: dùng “đã” hoặc bỏ trống.', en: '“rồi” shows it is done: use “đã” or no word.' }, null,
            { vi: '“rồi” cho biết việc đã xong: dùng “đã” hoặc bỏ trống.', en: '“rồi” shows it is done: use “đã” or no word.' }, null
          ] },
        { truoc: 'Tiệc sinh nhật ở nhà hàng Hoa Sen,', sau: 'tầng hai.', chon: ['trên', 'dưới', 'trong'], dung: 0,
          goiY: [ null,
            { vi: 'Tầng hai ở phía trên: dùng “trên”.', en: 'The second floor is upstairs: use “trên”.' },
            { vi: 'Nói tầng nhà: dùng “trên tầng…”.', en: 'For a floor, say “trên tầng…”.' }
          ] },
        { truoc: 'Bà đi ngủ lúc chín giờ. Nhớ gọi điện cho bà', sau: 'bà đi ngủ nhé!', chon: ['sau khi', 'trước khi', 'trước'], dung: 1,
          goiY: [
            { vi: 'Bà ngủ rồi thì không gọi được.', en: 'Once she’s asleep, you can’t call.' }, null,
            { vi: 'Trước động từ, dùng “trước khi”.', en: 'Before a verb, use “trước khi”.' }
          ] },
        { truoc: 'Cảm ơn bạn đã đến dự tiệc. Đây là món quà đẹp', sau: 'mình nhận được hôm nay.', chon: ['hơn', 'nhất', 'bằng'], dung: 1,
          goiY: [
            { vi: 'So với mọi món quà: dùng “nhất”.', en: 'Compared with every gift: use “nhất”.' }, null,
            { vi: 'So với mọi món quà: dùng “nhất”.', en: 'Compared with every gift: use “nhất”.' }
          ] },
        { truoc: '– Bạn đã nhận được thiệp mời chưa? – Mình nhận', sau: 'rồi, cảm ơn bạn nhé!', chon: ['được', 'chưa', 'đang'], dung: 0,
          goiY: [ null,
            { vi: 'Có “rồi” ở sau: “nhận được rồi”.', en: '“rồi” follows: “nhận được rồi” (got it).' },
            { vi: 'Có “rồi” ở sau: “nhận được rồi”.', en: '“rồi” follows: “nhận được rồi” (got it).' }
          ] },
        { truoc: 'Cháu', sau: 'gửi lời chúc Tết đến ông bà sớm, vì Tết này cháu không về được.', chon: ['muốn', 'cần', 'thích'], dung: 0,
          goiY: [ null,
            { vi: 'Đây là mong muốn của cháu: dùng “muốn”.', en: 'This is the grandchild’s wish: use “muốn”.' },
            { vi: '“Thích” nói sở thích lâu dài, không phải mong muốn lúc này.', en: '“Thích” is a lasting liking, not a wish right now.' }
          ] },
        { truoc: 'Thiệp mời ghi: tiệc cưới tổ chức', sau: 'nhà hàng Sen Vàng, sáu giờ tối chủ nhật.', chon: ['ở', 'trên', 'dưới'], dung: 0,
          goiY: [ null,
            { vi: 'Nói nơi tổ chức: “ở nhà hàng…”.', en: 'For the venue: “ở nhà hàng…”.' },
            { vi: 'Nói nơi tổ chức: “ở nhà hàng…”.', en: 'For the venue: “ở nhà hàng…”.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chuc (Chúc), ng (người nhận), tm (dịp), bo (lời chúc / việc), chu (người viết), tt (muốn), dt (động từ), ng2 (người được mời), duoc (được), cr (chưa?)
      luot: [
        { manh: [['Chúc', 'chuc'], ['bạn', 'ng'], ['tuổi mới', 'tm'], ['thật vui!', 'bo']], tron: [2, 0, 3, 1] },
        { manh: [['Mình', 'chu'], ['muốn', 'tt'], ['mời', 'dt'], ['bạn', 'ng2'], ['đi ăn tối.', 'bo']], tron: [3, 0, 4, 2, 1] },
        { manh: [['Bạn', 'chu'], ['nhận', 'dt'], ['được', 'duoc'], ['thiệp', 'bo'], ['chưa?', 'cr']], tron: [4, 2, 0, 3, 1] },
        { manh: [['Chúc', 'chuc'], ['ông bà', 'ng'], ['năm mới', 'tm'], ['mạnh khoẻ!', 'bo']], tron: [3, 1, 0, 2] },
        { manh: [['Mình', 'chu'], ['muốn', 'tt'], ['mời', 'dt'], ['cả nhà', 'ng2'], ['đến dự sinh nhật.', 'bo']], tron: [2, 4, 0, 3, 1] },
        { manh: [['Bạn', 'chu'], ['nhận', 'dt'], ['được', 'duoc'], ['quà', 'bo'], ['chưa?', 'cr']], tron: [3, 4, 1, 0, 2] },
        { manh: [['Chúc', 'chuc'], ['cô', 'ng'], ['ngày Nhà giáo', 'tm'], ['vui vẻ!', 'bo']], tron: [2, 0, 3, 1] }
      ],
      goiY: {
        'chuc>ng': { vi: 'Lời chúc mở đầu bằng “Chúc”.', en: 'A wish starts with “Chúc”.' },
        'chuc>tm': { vi: 'Lời chúc mở đầu bằng “Chúc”.', en: 'A wish starts with “Chúc”.' },
        'chuc>bo': { vi: 'Lời chúc mở đầu bằng “Chúc”.', en: 'A wish starts with “Chúc”.' },
        'ng>tm': { vi: 'Sau “Chúc” là người nhận.', en: 'After “Chúc” comes the person.' },
        'ng>bo': { vi: 'Sau “Chúc” là người nhận.', en: 'After “Chúc” comes the person.' },
        'tm>bo': { vi: 'Nói dịp “tuổi mới” rồi đến lời chúc.', en: 'Say the occasion first, then the wish.' },
        'tt>dt': { vi: '“muốn” đứng trước động từ.', en: '“muốn” comes before the verb.' },
        'tt>ng2': { vi: '“muốn” đứng trước động từ.', en: '“muốn” comes before the verb.' },
        'tt>bo': { vi: '“muốn” đứng trước động từ.', en: '“muốn” comes before the verb.' },
        'dt>ng2': { vi: 'Nói động từ trước, rồi người được mời.', en: 'Verb first, then the person invited.' },
        'ng2>bo': { vi: 'Mời ai trước, rồi đến việc.', en: 'Who you invite first, then the activity.' },
        'dt>bo': { vi: 'Động từ “nhận được” đứng ngay sau người.', en: 'The verb “nhận được” comes right after the person.' },
        'dt>cr': { vi: 'Động từ “nhận được” đứng ngay sau người.', en: 'The verb “nhận được” comes right after the person.' },
        'dt>duoc': { vi: '“nhận được”: “nhận” đứng trước.', en: '“nhận được” (receive): “nhận” comes first.' },
        'duoc>bo': { vi: '“nhận được”: “được” đứng ngay sau “nhận”.', en: '“nhận được”: “được” comes right after “nhận”.' },
        'duoc>cr': { vi: '“nhận được”: “được” đứng ngay sau “nhận”.', en: '“nhận được”: “được” comes right after “nhận”.' },
        'bo>cr': { vi: '“chưa?” đứng cuối câu hỏi.', en: '“chưa?” goes at the end of the question.' },
        'chu': { vi: 'Câu bắt đầu bằng người.', en: 'Start with the person.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } },
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe lời chúc, chọn dịp.', en: 'Listen to the wish, pick the occasion.' },
      luot: [
        { chu: 'Chúc mừng năm mới! An khang thịnh vượng!', tu: 'Tết', dung: 0, tranh: [
          { bieu: '🧧', ten: 'Tết' },
          { bieu: '🎂', ten: 'sinh nhật', loi: 'nghia', goiY: { vi: '“Năm mới” là dịp Tết.', en: '“Năm mới” (new year) means Tết.' } },
          { bieu: '💒', ten: 'đám cưới', loi: 'nghia', goiY: { vi: '“Năm mới” là dịp Tết.', en: '“Năm mới” (new year) means Tết.' } }
        ] },
        { chu: 'Chúc mừng sinh nhật! Chúc bạn tuổi mới khoẻ hơn, vui hơn.', tu: 'sinh nhật', dung: 2, tranh: [
          { bieu: '🧧', ten: 'Tết', loi: 'nghia', goiY: { vi: '“Tuổi mới” là dịp sinh nhật.', en: '“Tuổi mới” (new age) means a birthday.' } },
          { bieu: '🎓', ten: 'tốt nghiệp', loi: 'nghia', goiY: { vi: '“Tuổi mới” là dịp sinh nhật.', en: '“Tuổi mới” (new age) means a birthday.' } },
          { bieu: '🎂', ten: 'sinh nhật' }
        ] },
        { chu: 'Chúc hai bạn trăm năm hạnh phúc!', tu: 'đám cưới', dung: 1, tranh: [
          { bieu: '🎂', ten: 'sinh nhật', loi: 'nghia', goiY: { vi: '“Trăm năm hạnh phúc” là lời chúc đám cưới.', en: '“A hundred years of happiness” is a wedding wish.' } },
          { bieu: '💒', ten: 'đám cưới' },
          { bieu: '🎓', ten: 'tốt nghiệp', loi: 'nghia', goiY: { vi: '“Trăm năm hạnh phúc” là lời chúc đám cưới.', en: '“A hundred years of happiness” is a wedding wish.' } }
        ] },
        { chu: 'Chúc mừng bạn tốt nghiệp! Chúc bạn sớm tìm được việc tốt.', tu: 'tốt nghiệp', dung: 1, tranh: [
          { bieu: '🎂', ten: 'sinh nhật', loi: 'nghia', goiY: { vi: '“Tốt nghiệp” là học xong.', en: '“Tốt nghiệp” means graduating.' } },
          { bieu: '🎓', ten: 'tốt nghiệp' },
          { bieu: '🧧', ten: 'Tết', loi: 'nghia', goiY: { vi: '“Tốt nghiệp” là học xong.', en: '“Tốt nghiệp” means graduating.' } }
        ] },
        { chu: 'Chúc mừng anh chị có em bé! Chúc bé ngoan, mau lớn.', tu: 'có em bé', dung: 2, tranh: [
          { bieu: '💒', ten: 'đám cưới', loi: 'nghia', goiY: { vi: '“Bé ngoan, mau lớn”: lời chúc em bé mới sinh.', en: '“Be good, grow fast”: a wish for a newborn.' } },
          { bieu: '🏠', ten: 'nhà mới', loi: 'nghia', goiY: { vi: '“Bé ngoan, mau lớn”: lời chúc em bé mới sinh.', en: '“Be good, grow fast”: a wish for a newborn.' } },
          { bieu: '👶', ten: 'có em bé' }
        ] },
        { chu: 'Chúc mừng nhà mới! Chúc anh chị nhiều niềm vui ở tổ ấm mới.', tu: 'nhà mới', dung: 0, tranh: [
          { bieu: '🏠', ten: 'nhà mới' },
          { bieu: '🎓', ten: 'tốt nghiệp', loi: 'nghia', goiY: { vi: '“Tổ ấm mới” là ngôi nhà mới.', en: '“A new nest” means a new home.' } },
          { bieu: '👶', ten: 'có em bé', loi: 'nghia', goiY: { vi: '“Tổ ấm mới” là ngôi nhà mới.', en: '“A new nest” means a new home.' } }
        ] },
        { chu: 'Chúc ông bà năm mới sống lâu trăm tuổi.', tu: 'Tết', dung: 1, tranh: [
          { bieu: '🎂', ten: 'sinh nhật', loi: 'nghia', goiY: { vi: '“Năm mới” là dịp Tết.', en: '“Năm mới” (new year) means Tết.' } },
          { bieu: '🧧', ten: 'Tết' },
          { bieu: '💒', ten: 'đám cưới', loi: 'nghia', goiY: { vi: '“Năm mới” là dịp Tết.', en: '“Năm mới” (new year) means Tết.' } }
        ] }
      ] }
  ],
  // Đợt C: đoạn nghe (tính vào Nghe) và nhiệm vụ viết (thiệp chúc mừng, máy chấm hình thức)
  doanNghe: {
    bieu: '📱', kieu: { vi: 'Tin nhắn thoại', en: 'Voice message' },
    tinhHuong: { vi: 'Thảo gửi tin nhắn thoại mời bạn dự sinh nhật.', en: 'Thảo sends you a voice message inviting you to her birthday party.' },
    cau: [
      'Chào bạn, mình là Thảo đây.',
      'Thứ bảy tuần này là sinh nhật mình, mình muốn mời bạn đến dự.',
      'Tiệc bắt đầu lúc sáu giờ rưỡi tối, ở nhà hàng Sen Vàng, trên tầng ba.',
      'Nhà hàng ở đường Lê Lợi, đối diện bưu điện.',
      'Mình đã mời các bạn trong lớp tiếng Việt, cả cô giáo nữa.',
      'Bạn không cần mang quà đâu, bạn đến là mình vui rồi.',
      'Nếu bạn đi xe máy thì gửi xe ở dưới tầng hầm nhé.',
      'Trước khi đến, bạn nhắn cho mình một tin để mình xuống đón.',
      'Bạn đã nhận được thiệp mời mình gửi qua email chưa?',
      'Nếu chưa nhận được thì nhắn mình, mình gửi lại.',
      'Nhà hàng có món lẩu rất ngon, mình đã đặt bàn cho mười người rồi.',
      'Hẹn gặp bạn tối thứ bảy nhé!'
    ],
    hoi: [
      { hoi: 'Tiệc sinh nhật bắt đầu lúc mấy giờ?', en: 'What time does the party start?', chon: ['Sáu giờ tối', 'Sáu giờ rưỡi tối', 'Bảy giờ rưỡi tối'], dung: 1 },
      { hoi: 'Nhà hàng ở đâu?', en: 'Where is the restaurant?', chon: ['Đường Lê Lợi, đối diện bưu điện', 'Cạnh lớp tiếng Việt', 'Đường Lê Lợi, cạnh chợ'], dung: 0 },
      { hoi: 'Thảo đã mời những ai?', en: 'Who has Thảo invited?', chon: ['Chỉ gia đình', 'Các bạn lớp tiếng Việt và cô giáo', 'Đồng nghiệp ở công ty'], dung: 1 },
      { hoi: 'Trước khi đến, bạn cần làm gì?', en: 'What should you do before you arrive?', chon: ['Mua quà', 'Nhắn tin cho Thảo', 'Gửi email'], dung: 1 }
    ]
  },
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [3, 6],
    tinhHuong: { vi: 'Một người bạn Việt Nam sắp sinh nhật (hoặc sắp đến Tết). Viết thiệp chúc mừng gửi bạn ấy.', en: 'A Vietnamese friend has a birthday coming up (or Tết is coming). Write them a greeting card.' },
    y: [
      { vi: 'Gọi tên người nhận.', en: 'Address the person.' },
      { vi: 'Lời chúc: Chúc… / Chúc mừng…', en: 'A wish: Chúc… / Chúc mừng…' },
      { vi: 'Một câu về bạn ấy hoặc một kỷ niệm, rồi ký tên.', en: 'A line about them or a memory, then sign your name.' }
    ],
    canDung: [
      { ten: { vi: 'Chúc / Chúc mừng', en: 'Chúc / Chúc mừng' }, tu: ['chúc'] },
      { ten: { vi: 'lời chúc: vui, khoẻ, hạnh phúc…', en: 'a wish word: vui, khoẻ, hạnh phúc…' }, tu: ['vui', 'khoẻ', 'khỏe', 'hạnh phúc', 'thành công', 'may mắn', 'bình an', 'an khang', 'như ý', 'thịnh vượng'] },
      { ten: { vi: 'ôn Bậc 2: đã / sẽ / muốn / hơn…', en: 'Level 2 review: đã / sẽ / muốn / hơn…' }, tu: ['đã', 'đang', 'sẽ', 'muốn', 'thích', 'cần', 'hơn', 'nhất', 'rồi', 'chưa', 'trước khi', 'sau khi'] }
    ],
    mau: 'Hà thân mến,\nChúc mừng sinh nhật bạn!\nChúc bạn tuổi mới luôn khoẻ mạnh, vui vẻ và thành công hơn.\nCảm ơn bạn đã giúp mình học tiếng Việt suốt năm qua.\nThân mến, Anna'
  },
  qua: {
    bieu: '🧧', ten: 'Lời chúc Tết',
    dong: [
      { chu: 'Ngày Tết, người Việt chúc nhau bằng những câu bốn chữ.', en: 'At Tết, Vietnamese people greet each other with four-word wishes.' },
      { chu: '“An khang thịnh vượng”: bình an, khoẻ mạnh, làm ăn phát đạt.', en: '“An khang thịnh vượng”: peace, good health and prosperity.' },
      { chu: 'Chúc ông bà năm mới vạn sự như ý!', en: 'Grandma and Grandpa, may all your wishes come true in the new year!', noi: true }
    ]
  },
  tiep: { href: '../../trung-cap/bai-01/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
