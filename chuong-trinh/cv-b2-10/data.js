/* Chương trình CVCEC · Bậc 2 · Bài 10 (cv-b2-10) – ôn tập Bậc 2, theo khung CVCEC duyệt 30-11-2026.
   Chủ điểm: thoi-gian (tin nhắn và thiệp chúc mừng). Ngữ pháp vui: ôn tổng hợp 6 điểm Bậc 2
   (đã/đang/sẽ, chưa/rồi, so sánh, muốn/thích/cần, ở/trong/trên/dưới, trước khi/sau khi).
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách). Bộ máy: chuong-trinh/cv.js (khuôn bài mẫu cv-b2-01).
   Chữ { vi, en }: lời hướng dẫn, giải thích (đổi theo VI/EN). Chữ thường: câu chữ bài học, luôn tiếng Việt.
   Bài tiếp: Bậc 3 · Bài 1 "Tết ở nhà em" (trung-cap/bai-01, mã tc-b01). */
const BAI_HOC = {
  ma: 'cv-b2-10', bac: 2, so: 10, chuDiem: 'thoi-gian',
  nhan: { vi: 'Chương trình CVCEC · Bậc 2 · Bài 10 · Ôn tập', en: 'CVCEC Programme · Level 2 · Lesson 10 · Review' },
  ten: 'Tin nhắn và thiệp chúc mừng', tenEn: 'Messages and greeting cards',
  mucTieu: { chu: 'Mình viết được tin nhắn, thiệp chúc mừng ngắn.', en: 'I can write short messages and greeting cards.' },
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
        { truoc: 'Bạn ơi, mình', sau: 'đến quán rồi. Bạn đang ở đâu?', chon: ['sẽ', 'đã', 'đang'], dung: 1,
          goiY: [
            { vi: '“rồi” cho biết việc đã xong: dùng “đã”.', en: '“rồi” shows it is done: use “đã”.' }, null,
            { vi: '“rồi” cho biết việc đã xong: dùng “đã”.', en: '“rồi” shows it is done: use “đã”.' }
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
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chuc (Chúc), ng (người nhận), tm (dịp), bo (lời chúc / việc), chu (người viết), tt (muốn), dt (động từ), ng2 (người được mời), duoc (được), cr (chưa?)
      luot: [
        { manh: [['Chúc', 'chuc'], ['bạn', 'ng'], ['tuổi mới', 'tm'], ['thật vui!', 'bo']], tron: [2, 0, 3, 1] },
        { manh: [['Mình', 'chu'], ['muốn', 'tt'], ['mời', 'dt'], ['bạn', 'ng2'], ['đi ăn tối.', 'bo']], tron: [3, 0, 4, 2, 1] },
        { manh: [['Bạn', 'chu'], ['nhận', 'dt'], ['được', 'duoc'], ['thiệp', 'bo'], ['chưa?', 'cr']], tron: [4, 2, 0, 3, 1] }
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
        ] }
      ] }
  ],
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
