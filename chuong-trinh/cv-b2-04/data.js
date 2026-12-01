/* Chương trình CVCEC · Bậc 2 · Bài 4 (cv-b2-04) – theo khung CVCEC duyệt 30-11-2026.
   Chủ điểm: thoi-gian (hẹn gặp: ngày và giờ). Ngữ pháp vui: đã / đang / sẽ.
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách). Bộ máy: chuong-trinh/cv.js (khuôn bài mẫu cv-b2-01).
   Chữ { vi, en }: lời hướng dẫn, giải thích (đổi theo VI/EN). Chữ thường: câu chữ bài học, luôn tiếng Việt. */
const BAI_HOC = {
  ma: 'cv-b2-04', bac: 2, so: 4, chuDiem: 'thoi-gian',
  nhan: { vi: 'Chương trình CVCEC · Bậc 2 · Bài 4', en: 'CVCEC Programme · Level 2 · Lesson 4' },
  ten: 'Hẹn gặp: ngày và giờ', tenEn: 'Making plans: days and times',
  mucTieu: { chu: 'Mình hẹn được ngày giờ và nói việc đã làm, đang làm, sẽ làm.', en: 'I can arrange a day and time, and say what I did, am doing and will do.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Tôi', 'sẽ', 'gặp bạn', 'lúc bảy giờ.'],
    congThuc: [
      { chu: { vi: 'người', en: 'person' } },
      { chu: 'đã · đang · sẽ', nhan: true },
      { chu: { vi: 'động từ', en: 'verb' } }
    ],
    cau: [
      { chu: 'Hôm qua tôi đã gọi cho chị Mai.', en: 'Yesterday I called Mai.' },
      { chu: 'Bây giờ anh ấy đang ăn trưa.', en: 'He is having lunch right now.' },
      { chu: 'Thứ bảy này chúng ta sẽ đi xem phim.', en: 'This Saturday we will go to the cinema.' }
    ]
  },
  troChoi: [
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn ngày giờ hẹn.', en: 'Listen, pick the day or time.' },
      luot: [
        { chu: 'Mình gặp nhau lúc bảy giờ tối nhé.', tu: 'bảy giờ tối', dung: 1, tranh: [
          { bieu: '🌅', ten: '7 giờ sáng', loi: 'nghia', goiY: { vi: 'Nghe lại: sáng hay tối?', en: 'Listen again: morning or evening?' } },
          { bieu: '🌙', ten: '7 giờ tối' },
          { bieu: '🕗', ten: '8 giờ tối', loi: 'nghia', goiY: { vi: 'Nghe lại số giờ.', en: 'Listen again for the hour.' } }
        ] },
        { chu: 'Thứ sáu này tôi sẽ rảnh.', tu: 'thứ sáu', dung: 2, tranh: [
          { bieu: '🗓️', ten: 'thứ năm', loi: 'nghia', goiY: { vi: 'Nghe lại: thứ mấy?', en: 'Listen again: which day?' } },
          { bieu: '🗓️', ten: 'thứ bảy', loi: 'nghia', goiY: { vi: 'Nghe lại: thứ mấy?', en: 'Listen again: which day?' } },
          { bieu: '🗓️', ten: 'thứ sáu' }
        ] },
        { chu: 'Chúng ta hẹn nhau ngày mười lăm tháng ba.', tu: 'ngày 15 tháng 3', dung: 0, tranh: [
          { bieu: '📆', ten: 'ngày 15 tháng 3' },
          { bieu: '📆', ten: 'ngày 5 tháng 3', loi: 'nghia', goiY: { vi: 'Nghe lại: “mười lăm”, không phải “năm”.', en: 'Listen again: “mười lăm” (15), not “năm” (5).' } },
          { bieu: '📆', ten: 'ngày 15 tháng 4', loi: 'nghia', goiY: { vi: 'Nghe lại tháng.', en: 'Listen again for the month.' } }
        ] }
      ] },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Hôm qua tôi', sau: 'gặp anh Nam ở quán cà phê.', chon: ['đã', 'đang', 'sẽ'], dung: 0,
          goiY: [ null,
            { vi: '“Hôm qua” là quá khứ: dùng “đã”.', en: '“Hôm qua” (yesterday) is the past: use “đã”.' },
            { vi: '“Hôm qua” là quá khứ: dùng “đã”.', en: '“Hôm qua” (yesterday) is the past: use “đã”.' }
          ] },
        { truoc: '– Chị có rảnh không? – Xin lỗi, bây giờ chị', sau: 'họp. Lát nữa chị gọi lại nhé.', chon: ['sẽ', 'đã', 'đang'], dung: 2,
          goiY: [
            { vi: '“Bây giờ”: việc đang diễn ra.', en: '“Bây giờ” (now): it is happening.' },
            { vi: '“Bây giờ”: việc đang diễn ra.', en: '“Bây giờ” (now): it is happening.' }, null
          ] },
        { truoc: 'Chủ nhật tuần sau, chúng tôi', sau: 'đi Hội An.', chon: ['đang', 'sẽ', 'đã'], dung: 1,
          goiY: [
            { vi: '“Tuần sau” là tương lai: dùng “sẽ”.', en: '“Tuần sau” (next week) is the future: use “sẽ”.' }, null,
            { vi: '“Tuần sau” là tương lai: dùng “sẽ”.', en: '“Tuần sau” (next week) is the future: use “sẽ”.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: gio (thời gian đầu câu), chu (người), tg (đã/đang/sẽ), dt (động từ), bo (nơi, giờ)
      luot: [
        { manh: [['Tối mai', 'gio'], ['chúng ta', 'chu'], ['sẽ', 'tg'], ['ăn tối', 'dt'], ['ở quán quen nhé.', 'bo']], tron: [3, 1, 4, 0, 2] },
        { manh: [['Tôi', 'chu'], ['đã', 'tg'], ['đặt bàn', 'dt'], ['lúc bảy giờ.', 'bo']], tron: [2, 0, 3, 1] },
        { manh: [['Anh', 'chu'], ['sẽ', 'tg'], ['đến', 'dt'], ['lúc mấy giờ?', 'bo']], tron: [3, 1, 0, 2] }
      ],
      goiY: {
        'gio>chu': { vi: 'Câu mở đầu bằng thời gian.', en: 'Start with the time.' },
        'gio>tg': { vi: 'Câu mở đầu bằng thời gian.', en: 'Start with the time.' },
        'gio>dt': { vi: 'Câu mở đầu bằng thời gian.', en: 'Start with the time.' },
        'gio>bo': { vi: 'Câu mở đầu bằng thời gian.', en: 'Start with the time.' },
        'tg>dt': { vi: '“đã, đang, sẽ” đứng trước động từ.', en: '“đã, đang, sẽ” come before the verb.' },
        'tg>bo': { vi: '“đã, đang, sẽ” đứng trước động từ.', en: '“đã, đang, sẽ” come before the verb.' },
        'dt>bo': { vi: 'Động từ đứng ngay sau “đã, đang, sẽ”.', en: 'The verb comes right after “đã, đang, sẽ”.' },
        'chu': { vi: 'Người đứng trước “đã, đang, sẽ”.', en: 'The person comes before “đã, đang, sẽ”.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  qua: {
    bieu: '🌕', ten: 'Lịch âm',
    dong: [
      { chu: 'Người Việt dùng cả lịch dương và lịch âm.', en: 'Vietnamese people use both the solar and the lunar calendar.' },
      { chu: 'Vào mùng một và ngày rằm âm lịch, nhiều nhà thắp hương.', en: 'On the 1st and the full-moon 15th of each lunar month, many families burn incense.' },
      { chu: 'Hẹn gặp nhau vào mùng hai Tết nhé!', en: 'See you on the second day of Tết!', noi: true }
    ]
  },
  tiep: { href: '../cv-b2-05/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
