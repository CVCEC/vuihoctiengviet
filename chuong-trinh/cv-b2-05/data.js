/* Chương trình CVCEC · Bậc 2 · Bài 5 (cv-b2-05) – theo khung CVCEC duyệt 30-11-2026.
   Chủ điểm: thoi-tiet (thời tiết bốn mùa). Ngữ pháp vui: ôn đã / đang / sẽ và so sánh hơn.
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách). Bộ máy: chuong-trinh/cv.js (khuôn bài mẫu cv-b2-01).
   Chữ { vi, en }: lời hướng dẫn, giải thích (đổi theo VI/EN). Chữ thường: câu chữ bài học, luôn tiếng Việt. */
const BAI_HOC = {
  ma: 'cv-b2-05', bac: 2, so: 5, chuDiem: 'thoi-tiet',
  nhan: { vi: 'Chương trình CVCEC · Bậc 2 · Bài 5', en: 'CVCEC Programme · Level 2 · Lesson 5' },
  ten: 'Thời tiết bốn mùa', tenEn: 'Weather and seasons',
  mucTieu: { chu: 'Mình hiểu bản tin thời tiết ngắn và nói về thời tiết nơi mình sống.', en: 'I can understand a short weather report and talk about the weather where I live.' },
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
        { truoc: 'Dự báo thời tiết: ngày mai Hà Nội', sau: 'có mưa rào.', chon: ['đã', 'sẽ', 'đang'], dung: 1,
          goiY: [
            { vi: '“Ngày mai”: dùng “sẽ”.', en: '“Ngày mai” (tomorrow): use “sẽ”.' }, null,
            { vi: '“Ngày mai”: dùng “sẽ”.', en: '“Ngày mai” (tomorrow): use “sẽ”.' }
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
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: gio (thời gian đầu câu), chu (trời / nơi / điều nói tới), tg (đã/đang/sẽ), tt (mưa, nắng, tính từ), ss (hơn), bo (cái kia)
      luot: [
        { manh: [['Chiều nay', 'gio'], ['trời', 'chu'], ['sẽ', 'tg'], ['mưa.', 'tt']], tron: [2, 3, 0, 1] },
        { manh: [['Tháng Bảy', 'gio'], ['ở Huế', 'chu'], ['nóng', 'tt'], ['hơn', 'ss'], ['ở Đà Lạt.', 'bo']], tron: [3, 0, 4, 2, 1] },
        { manh: [['Hôm nay', 'chu'], ['ấm', 'tt'], ['hơn', 'ss'], ['hôm qua.', 'bo']], tron: [3, 1, 0, 2] }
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
        ] }
      ] }
  ],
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
