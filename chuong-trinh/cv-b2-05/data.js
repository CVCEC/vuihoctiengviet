/* Chương trình CVCEC · Bậc 2 · Bài 5 (cv-b2-05) – theo khung CVCEC duyệt 30-11-2026.
   Chủ điểm: thoi-tiet (thời tiết bốn mùa). Ngữ pháp vui: ôn đã / đang / sẽ và so sánh hơn.
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách). Bộ máy: chuong-trinh/cv.js (khuôn bài mẫu cv-b2-01).
   Chữ { vi, en }: lời hướng dẫn, giải thích (đổi theo VI/EN). Chữ thường: câu chữ bài học, luôn tiếng Việt. */
const BAI_HOC = {
  ma: 'cv-b2-05', bac: 2, so: 5, chuDiem: 'thoi-tiet',
  nhan: { vi: 'Chương trình CVCEC · Bậc 2 · Bài 5', en: 'CVCEC Programme · Level 2 · Lesson 5' },
  ten: 'Thời tiết bốn mùa', tenEn: 'Weather and seasons',
  mucTieu: { chu: 'Hôm nay tôi học: nghe bản tin thời tiết ngắn và nói về thời tiết nơi mình sống.', en: 'Today’s lesson: listening to a short weather report and talking about the weather where you live.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Ngày mai', 'sẽ', 'mưa to.'],
    congThuc: [
      { chu: { vi: 'bây giờ, ngày mai', en: 'now, tomorrow' } },
      { chu: 'đang · sẽ', nhan: true },
      { chu: { vi: 'mưa, nắng…', en: 'rain, sun…' } }
    ],
    cau: [
      { chu: 'Bây giờ trời đang mưa.', en: 'It is raining now.' },
      { chu: 'Ngày mai trời sẽ nắng.', en: 'Tomorrow will be sunny.' },
      { chu: 'Mùa đông, Hà Nội lạnh hơn Thành phố Hồ Chí Minh.', en: 'In winter, Hà Nội is colder than Hồ Chí Minh City.' }
    ]
  },
  troChoi: [
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Dự báo thời tiết: ngày mai Hà Nội', sau: 'có mưa rào.', chon: ['đã', 'sẽ', 'đang', '∅'], dung: 1, cungDung: [3],
          ghiChu: { vi: 'Khi đã có từ chỉ thời gian, “sẽ” thường có thể bỏ.', en: 'When the sentence already has a time word, “sẽ” can usually be left out.' },
          goiY: [
            { vi: '“Ngày mai”: dùng “sẽ” hoặc bỏ trống.', en: '“Ngày mai” (tomorrow): use “sẽ” or no word.' }, null,
            { vi: '“Ngày mai”: dùng “sẽ” hoặc bỏ trống.', en: '“Ngày mai” (tomorrow): use “sẽ” or no word.' }, null
          ] },
        { truoc: 'Mùa đông, Hà Nội lạnh', sau: 'Huế.', chon: ['hơn', 'nhất', 'bằng'], dung: 0,
          goiY: [ null,
            { vi: 'So hai nơi: dùng “hơn”.', en: 'Comparing two places: use “hơn”.' },
            { vi: 'Hà Nội lạnh hơn, không bằng nhau.', en: 'Hà Nội is colder; they are not the same.' }
          ] },
        { truoc: 'Bây giờ trời', sau: 'mưa to. Bạn mang ô đi nhé!', chon: ['sẽ', 'đang', 'đã'], dung: 1,
          goiY: [
            { vi: '“Bây giờ”: việc đang xảy ra.', en: '“Bây giờ” (now): it is happening.' }, null,
            { vi: '“Bây giờ”: việc đang xảy ra.', en: '“Bây giờ” (now): it is happening.' }
          ] },
        { truoc: 'Hôm qua trời', sau: 'mưa cả ngày, đường rất ướt.', chon: ['sẽ', 'đang', 'đã', '∅'], dung: 2, cungDung: [3],
          ghiChu: { vi: 'Khi đã có từ chỉ thời gian, “đã” thường có thể bỏ.', en: 'When the sentence already has a time word, “đã” can usually be left out.' },
          goiY: [
            { vi: '“Hôm qua” là quá khứ: dùng “đã” hoặc bỏ trống.', en: '“Hôm qua” (yesterday) is the past: use “đã” or no word.' },
            { vi: '“Hôm qua” là quá khứ: dùng “đã” hoặc bỏ trống.', en: '“Hôm qua” (yesterday) is the past: use “đã” or no word.' }, null, null
          ] },
        { truoc: 'Đà Lạt mát', sau: 'Thành phố Hồ Chí Minh.', chon: ['nhất', 'hơn', 'bằng'], dung: 1,
          goiY: [
            { vi: 'So hai nơi: dùng “hơn”.', en: 'Comparing two places: use “hơn”.' }, null,
            { vi: 'Đà Lạt mát hơn, không bằng nhau.', en: 'Đà Lạt is cooler; they are not the same.' }
          ] },
        { truoc: 'Ở Hà Nội, tháng một là tháng lạnh', sau: 'trong năm.', chon: ['hơn', 'bằng', 'nhất'], dung: 2,
          goiY: [
            { vi: '“Trong năm”: so với mọi tháng, dùng “nhất”.', en: '“Of the year”: compared with every month, use “nhất”.' },
            { vi: '“Trong năm”: so với mọi tháng, dùng “nhất”.', en: '“Of the year”: compared with every month, use “nhất”.' }, null
          ] },
        { truoc: 'Hôm nay trời ấm', sau: 'hôm qua, đều hai mươi lăm độ.', chon: ['hơn', 'bằng', 'nhất'], dung: 1,
          goiY: [
            { vi: '“Đều hai mươi lăm độ”: như nhau, dùng “bằng”.', en: '“Both 25 degrees”: the same, use “bằng”.' }, null,
            { vi: 'So hai ngày, không dùng “nhất”.', en: 'Comparing two days: not “nhất”.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: gio (thời gian đầu câu), chu (trời / nơi / điều nói tới), tg (đã/đang/sẽ), tt (mưa, nắng, tính từ), ss (hơn), bo (cái kia)
      luot: [
        { manh: [['Chiều nay', 'gio'], ['trời', 'chu'], ['sẽ', 'tg'], ['mưa.', 'tt']], tron: [2, 3, 0, 1] },
        { manh: [['Tháng Bảy', 'gio'], ['ở Huế', 'chu'], ['nóng', 'tt'], ['hơn', 'ss'], ['ở Đà Lạt.', 'bo']], tron: [3, 0, 4, 2, 1] },
        { manh: [['Hôm nay', 'chu'], ['ấm', 'tt'], ['hơn', 'ss'], ['hôm qua.', 'bo']], tron: [3, 1, 0, 2] },
        { manh: [['Ngày mai', 'gio'], ['trời', 'chu'], ['sẽ', 'tg'], ['lạnh.', 'tt']], tron: [3, 1, 0, 2] },
        { manh: [['Bây giờ', 'gio'], ['trời', 'chu'], ['đang', 'tg'], ['nắng.', 'tt']], tron: [2, 3, 1, 0] },
        { manh: [['Mùa hè', 'gio'], ['ở Sài Gòn', 'chu'], ['nóng', 'tt'], ['hơn', 'ss'], ['ở Đà Lạt.', 'bo']], tron: [4, 2, 0, 3, 1] },
        { manh: [['Tuần này', 'chu'], ['mát', 'tt'], ['hơn', 'ss'], ['tuần trước.', 'bo']], tron: [3, 0, 2, 1] }
      ],
      goiY: {
        'gio>chu': { vi: 'Câu mở đầu bằng thời gian.', en: 'Start with the time.' },
        'gio>tg': { vi: 'Câu mở đầu bằng thời gian.', en: 'Start with the time.' },
        'gio>tt': { vi: 'Câu mở đầu bằng thời gian.', en: 'Start with the time.' },
        'gio>ss': { vi: 'Câu mở đầu bằng thời gian.', en: 'Start with the time.' },
        'gio>bo': { vi: 'Câu mở đầu bằng thời gian.', en: 'Start with the time.' },
        'tg>tt': { vi: '“sẽ, đang” đứng trước “mưa, nắng”.', en: '“sẽ, đang” come before the weather word.' },
        'tt>ss': { vi: 'Tính từ đứng trước “hơn”.', en: 'The adjective comes before “hơn”.' },
        'tt>bo': { vi: 'Tính từ đứng trước “hơn”.', en: 'The adjective comes before “hơn”.' },
        'ss>bo': { vi: '“hơn” đứng ngay sau tính từ.', en: '“hơn” comes right after the adjective.' },
        'chu': { vi: 'Nói điều mình tả trước: trời, nơi, ngày.', en: 'First say what you describe: the sky, a place, a day.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } },
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe bản tin, chọn tranh.', en: 'Listen to the forecast, pick a picture.' },
      luot: [
        { chu: 'Ngày mai trời nắng, ba mươi hai độ.', tu: 'nắng', dung: 0, tranh: [
          { bieu: '☀️', ten: 'nắng' },
          { bieu: '🌧️', ten: 'mưa', loi: 'nghia', goiY: { vi: 'Nghe lại: nắng hay mưa?', en: 'Listen again: sun or rain?' } },
          { bieu: '☁️', ten: 'nhiều mây', loi: 'nghia', goiY: { vi: 'Nghe lại từ sau “trời”.', en: 'Listen again for the word after “trời”.' } }
        ] },
        { chu: 'Chiều nay có mưa rào và gió mạnh.', tu: 'mưa rào', dung: 2, tranh: [
          { bieu: '☀️', ten: 'nắng', loi: 'nghia', goiY: { vi: 'Nghe lại: “mưa rào”.', en: 'Listen again: “mưa rào” (showers).' } },
          { bieu: '❄️', ten: 'tuyết', loi: 'nghia', goiY: { vi: 'Nghe lại: “mưa rào”.', en: 'Listen again: “mưa rào” (showers).' } },
          { bieu: '🌧️', ten: 'mưa rào' }
        ] },
        { chu: 'Đêm nay trời lạnh, chỉ năm độ.', tu: '5 độ', dung: 0, tranh: [
          { bieu: '🌡️', ten: '5 độ' },
          { bieu: '🌡️', ten: '15 độ', loi: 'nghia', goiY: { vi: 'Nghe lại: “năm”, không phải “mười lăm”.', en: 'Listen again: “năm” (5), not “mười lăm” (15).' } },
          { bieu: '🌡️', ten: '25 độ', loi: 'nghia', goiY: { vi: 'Nghe lại số độ.', en: 'Listen again for the temperature.' } }
        ] },
        { chu: 'Sáng mai có sương mù.', tu: 'sương mù', dung: 1, tranh: [
          { bieu: '☀️', ten: 'nắng', loi: 'nghia', goiY: { vi: 'Nghe lại: “sương mù”.', en: 'Listen again: “sương mù” (fog).' } },
          { bieu: '🌫️', ten: 'sương mù' },
          { bieu: '🌧️', ten: 'mưa', loi: 'nghia', goiY: { vi: 'Nghe lại: “sương mù”.', en: 'Listen again: “sương mù” (fog).' } }
        ] },
        { chu: 'Cuối tuần này có bão.', tu: 'bão', dung: 2, tranh: [
          { bieu: '❄️', ten: 'tuyết', loi: 'nghia', goiY: { vi: 'Nghe lại từ sau “có”.', en: 'Listen again for the word after “có”.' } },
          { bieu: '☁️', ten: 'nhiều mây', loi: 'nghia', goiY: { vi: 'Nghe lại từ sau “có”.', en: 'Listen again for the word after “có”.' } },
          { bieu: '🌀', ten: 'bão' }
        ] },
        { chu: 'Nhiệt độ cao nhất ba mươi lăm độ.', tu: '35 độ', dung: 1, tranh: [
          { bieu: '🌡️', ten: '25 độ', loi: 'nghia', goiY: { vi: 'Nghe lại: “ba mươi lăm”.', en: 'Listen again: “ba mươi lăm” (35).' } },
          { bieu: '🌡️', ten: '35 độ' },
          { bieu: '🌡️', ten: '53 độ', loi: 'nghia', goiY: { vi: 'Nghe lại: “ba mươi lăm”, không phải “năm mươi ba”.', en: 'Listen again: “ba mươi lăm” (35), not “năm mươi ba” (53).' } }
        ] },
        { chu: 'Chiều nay trời nhiều mây, không mưa.', tu: 'nhiều mây', dung: 0, tranh: [
          { bieu: '☁️', ten: 'nhiều mây' },
          { bieu: '🌧️', ten: 'mưa', loi: 'ngu-phap', goiY: { vi: '“không mưa”: nghe lại phần cuối.', en: '“không mưa” (no rain): listen to the end.' } },
          { bieu: '⛈️', ten: 'giông', loi: 'nghia', goiY: { vi: 'Nghe lại từ sau “trời”.', en: 'Listen again for the word after “trời”.' } }
        ] }
      ] }
  ],
  // Đợt C: đoạn nghe (tính vào Nghe) và nhiệm vụ nói (so sánh thời tiết, ghi âm chỉ trên máy)
  doanNghe: {
    bieu: '📻', kieu: { vi: 'Bản tin thời tiết', en: 'Weather forecast' },
    tinhHuong: { vi: 'Bản tin thời tiết buổi sáng trên đài.', en: 'The morning weather report on the radio.' },
    cau: [
      'Kính chào quý vị, sau đây là bản tin thời tiết ngày mai.',
      'Ở Hà Nội, trời nhiều mây, sáng sớm có sương mù nhẹ.',
      'Nhiệt độ từ mười tám đến hai mươi ba độ, lạnh hơn hôm nay khoảng ba độ.',
      'Buổi tối có thể có mưa nhỏ, khi ra đường quý vị nên mang theo áo mưa.',
      'Ở Đà Nẵng, trời nắng, gió nhẹ, nhiệt độ cao nhất hai mươi tám độ.',
      'Thành phố Hồ Chí Minh nóng nhất cả nước, ba mươi bốn độ.',
      'Độ ẩm cao, trời oi bức.',
      'Buổi chiều ở đây sẽ có mưa rào và giông.',
      'Mưa thường kéo dài khoảng một tiếng rồi tạnh.',
      'Cuối tuần này, miền Bắc sẽ đón một đợt không khí lạnh, trời rét hơn.',
      'Cảm ơn quý vị đã theo dõi.'
    ],
    hoi: [
      { hoi: 'Ngày mai nhiệt độ ở Hà Nội thế nào?', en: 'What will the temperature be in Hà Nội tomorrow?', chon: ['Từ mười tám đến hai mươi ba độ', 'Hai mươi tám độ', 'Ba mươi bốn độ'], dung: 0 },
      { hoi: 'Nơi nào nóng nhất?', en: 'Where is the hottest?', chon: ['Hà Nội', 'Đà Nẵng', 'Thành phố Hồ Chí Minh'], dung: 2 },
      { hoi: 'Buổi chiều ở Thành phố Hồ Chí Minh sẽ thế nào?', en: 'What will the afternoon be like in Hồ Chí Minh City?', chon: ['Có sương mù', 'Có mưa rào và giông', 'Trời lạnh'], dung: 1 },
      { hoi: 'Cuối tuần, miền Bắc sẽ thế nào?', en: 'What will the North be like at the weekend?', chon: ['Nóng hơn', 'Rét hơn', 'Có bão'], dung: 1 }
    ]
  },
  nhiemVu: {
    loai: 'noi',
    tinhHuong: { vi: 'Một người bạn ở Việt Nam gọi video, hỏi về thời tiết nơi bạn sống.', en: 'A friend in Vietnam video-calls and asks about the weather where you live.' },
    y: [
      { vi: 'Thời tiết hôm nay và ngày mai.', en: 'Today’s and tomorrow’s weather.' },
      { vi: 'So sánh với Hà Nội hoặc Thành phố Hồ Chí Minh (hơn…).', en: 'Compare with Hà Nội or Hồ Chí Minh City (hơn…).' },
      { vi: 'Mùa bạn thích nhất và vì sao.', en: 'Your favourite season and why.' }
    ],
    cauTruc: { vi: 'đang / sẽ + thời tiết · A lạnh hơn B', en: 'đang / sẽ + weather · A lạnh hơn B' },
    mau: [
      'Ở Toronto bây giờ đang có tuyết, trời lạnh lắm.',
      'Ngày mai trời sẽ nắng, nhưng chỉ âm năm độ.',
      'Mùa đông ở đây lạnh hơn Hà Nội nhiều.',
      'Tôi thích mùa thu nhất, vì trời mát và lá cây rất đẹp.'
    ]
  },
  qua: {
    bieu: '🌧️', ten: 'Mùa mưa miền Nam',
    dong: [
      { chu: 'Ở miền Nam, mùa mưa thường từ tháng năm đến tháng mười một.', en: 'In the South, the rainy season usually lasts from May to November.' },
      { chu: 'Mưa rào hay đến vào buổi chiều, rồi tạnh rất nhanh.', en: 'Showers often come in the afternoon and stop quickly.' },
      { chu: 'Chiều nay trời sẽ mưa, nhớ mang áo mưa nhé!', en: 'It will rain this afternoon – remember your raincoat!', noi: true }
    ]
  },
  tiep: { href: '../cv-b2-06/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
