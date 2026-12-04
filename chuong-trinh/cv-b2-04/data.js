/* Chương trình CVCEC · Bậc 2 · Bài 4 (cv-b2-04) – theo khung CVCEC duyệt 30-11-2026.
   Chủ điểm: thoi-gian (hẹn gặp: ngày và giờ). Ngữ pháp vui: đã / đang / sẽ.
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách). Bộ máy: chuong-trinh/cv.js (khuôn bài mẫu cv-b2-01).
   Chữ { vi, en }: lời hướng dẫn, giải thích (đổi theo VI/EN). Chữ thường: câu chữ bài học, luôn tiếng Việt. */
const BAI_HOC = {
  ma: 'cv-b2-04', bac: 2, so: 4, chuDiem: 'thoi-gian',
  nhan: { vi: 'Chương trình CVCEC · Bậc 2 · Bài 4', en: 'CVCEC Programme · Level 2 · Lesson 4' },
  ten: 'Hẹn gặp: ngày và giờ', tenEn: 'Making plans: days and times',
  mucTieu: { chu: 'Hôm nay tôi học: hẹn ngày giờ và nói việc đã làm, đang làm, sẽ làm.', en: 'Today’s lesson: arranging a day and time, and saying what you did, are doing and will do.' },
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
        ] },
        { chu: 'Chủ nhật này chúng ta gặp nhau lúc chín giờ sáng nhé.', tu: 'chín giờ sáng', dung: 0, tranh: [
          { bieu: '🌅', ten: '9 giờ sáng' },
          { bieu: '🌙', ten: '9 giờ tối', loi: 'nghia', goiY: { vi: 'Nghe lại: sáng hay tối?', en: 'Listen again: morning or evening?' } },
          { bieu: '🌄', ten: '5 giờ sáng', loi: 'nghia', goiY: { vi: 'Nghe lại số giờ: “chín”.', en: 'Listen again for the hour: “chín” (9).' } }
        ] },
        { chu: 'Tôi đang ở quán cà phê gần trường.', tu: 'quán cà phê', dung: 2, tranh: [
          { bieu: '🏫', ten: 'trường học', loi: 'nghia', goiY: { vi: '“gần trường”: trường chỉ là chỗ ở gần.', en: '“near the school”: the school is only nearby.' } },
          { bieu: '🏠', ten: 'ở nhà', loi: 'nghia', goiY: { vi: 'Nghe lại chỗ sau “đang ở”.', en: 'Listen again for the place after “đang ở”.' } },
          { bieu: '☕', ten: 'quán cà phê' }
        ] },
        { chu: 'Cuộc họp đổi sang thứ tư tuần sau.', tu: 'thứ tư', dung: 1, tranh: [
          { bieu: '🗓️', ten: 'thứ ba', loi: 'nghia', goiY: { vi: 'Nghe lại: thứ mấy?', en: 'Listen again: which day?' } },
          { bieu: '🗓️', ten: 'thứ tư' },
          { bieu: '🗓️', ten: 'thứ năm', loi: 'nghia', goiY: { vi: 'Nghe lại: thứ mấy?', en: 'Listen again: which day?' } }
        ] },
        { chu: 'Hẹn gặp anh lúc hai giờ rưỡi chiều.', tu: 'hai giờ rưỡi', dung: 2, tranh: [
          { bieu: '🕑', ten: '2 giờ chiều', loi: 'nghia', goiY: { vi: 'Nghe lại: “rưỡi” là thêm ba mươi phút.', en: 'Listen again: “rưỡi” means half past.' } },
          { bieu: '🕧', ten: '12 giờ 30 trưa', loi: 'nghia', goiY: { vi: 'Nghe lại số giờ: “hai”.', en: 'Listen again for the hour: “hai” (2).' } },
          { bieu: '🕝', ten: '2 giờ 30 chiều' }
        ] }
      ] },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Hôm qua tôi', sau: 'gặp anh Nam ở quán cà phê.', chon: ['đã', 'đang', 'sẽ', '∅'], dung: 0, cungDung: [3],
          ghiChu: { vi: 'Khi đã có từ chỉ thời gian, “đã” thường có thể bỏ.', en: 'When the sentence already has a time word, “đã” can usually be left out.' },
          goiY: [ null,
            { vi: '“Hôm qua” là quá khứ: dùng “đã” hoặc bỏ trống.', en: '“Hôm qua” (yesterday) is the past: use “đã” or no word.' },
            { vi: '“Hôm qua” là quá khứ: dùng “đã” hoặc bỏ trống.', en: '“Hôm qua” (yesterday) is the past: use “đã” or no word.' }, null
          ] },
        { truoc: '– Chị có rảnh không? – Xin lỗi, bây giờ chị', sau: 'họp. Lát nữa chị gọi lại nhé.', chon: ['sẽ', 'đã', 'đang'], dung: 2,
          goiY: [
            { vi: '“Bây giờ”: việc đang diễn ra.', en: '“Bây giờ” (now): it is happening.' },
            { vi: '“Bây giờ”: việc đang diễn ra.', en: '“Bây giờ” (now): it is happening.' }, null
          ] },
        { truoc: 'Chủ nhật tuần sau, chúng tôi', sau: 'đi Hội An.', chon: ['đang', 'sẽ', 'đã', '∅'], dung: 1, cungDung: [3],
          ghiChu: { vi: 'Khi đã có từ chỉ thời gian, “sẽ” thường có thể bỏ.', en: 'When the sentence already has a time word, “sẽ” can usually be left out.' },
          goiY: [
            { vi: '“Tuần sau” là tương lai: dùng “sẽ” hoặc bỏ trống.', en: '“Tuần sau” (next week) is the future: use “sẽ” or no word.' }, null,
            { vi: '“Tuần sau” là tương lai: dùng “sẽ” hoặc bỏ trống.', en: '“Tuần sau” (next week) is the future: use “sẽ” or no word.' }, null
          ] },
        { truoc: 'Tuần trước chúng tôi', sau: 'đi Đà Lạt ba ngày.', chon: ['sẽ', 'đã', 'đang', '∅'], dung: 1, cungDung: [3],
          ghiChu: { vi: 'Khi đã có từ chỉ thời gian, “đã” thường có thể bỏ.', en: 'When the sentence already has a time word, “đã” can usually be left out.' },
          goiY: [
            { vi: '“Tuần trước” là quá khứ: dùng “đã” hoặc bỏ trống.', en: '“Tuần trước” (last week) is the past: use “đã” or no word.' }, null,
            { vi: '“Tuần trước” là quá khứ: dùng “đã” hoặc bỏ trống.', en: '“Tuần trước” (last week) is the past: use “đã” or no word.' }, null
          ] },
        { truoc: 'Đừng gọi anh ấy bây giờ, anh ấy', sau: 'lái xe.', chon: ['đang', 'sẽ', 'đã'], dung: 0,
          goiY: [ null,
            { vi: '“Bây giờ”: việc đang diễn ra.', en: '“Bây giờ” (now): it is happening.' },
            { vi: '“Bây giờ”: việc đang diễn ra.', en: '“Bây giờ” (now): it is happening.' }
          ] },
        { truoc: 'Ngày mai tôi', sau: 'gửi lịch họp cho chị qua email.', chon: ['đã', 'đang', 'sẽ', '∅'], dung: 2, cungDung: [3],
          ghiChu: { vi: 'Khi đã có từ chỉ thời gian, “sẽ” thường có thể bỏ.', en: 'When the sentence already has a time word, “sẽ” can usually be left out.' },
          goiY: [
            { vi: '“Ngày mai” là tương lai: dùng “sẽ” hoặc bỏ trống.', en: '“Ngày mai” (tomorrow) is the future: use “sẽ” or no word.' },
            { vi: '“Ngày mai” là tương lai: dùng “sẽ” hoặc bỏ trống.', en: '“Ngày mai” (tomorrow) is the future: use “sẽ” or no word.' }, null, null
          ] },
        { truoc: '– Em đến chưa? – Em', sau: 'trên đường, mười phút nữa em tới.', chon: ['sẽ', 'đang', 'đã'], dung: 1,
          goiY: [
            { vi: '“Trên đường” là ngay lúc này: dùng “đang”.', en: '“On the way” is right now: use “đang”.' }, null,
            { vi: '“Trên đường” là ngay lúc này: dùng “đang”.', en: '“On the way” is right now: use “đang”.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: gio (thời gian đầu câu), chu (người), tg (đã/đang/sẽ), dt (động từ), bo (nơi, giờ)
      luot: [
        { manh: [['Tối mai', 'gio'], ['chúng ta', 'chu'], ['sẽ', 'tg'], ['ăn tối', 'dt'], ['ở quán quen nhé.', 'bo']], tron: [3, 1, 4, 0, 2] },
        { manh: [['Tôi', 'chu'], ['đã', 'tg'], ['đặt bàn', 'dt'], ['lúc bảy giờ.', 'bo']], tron: [2, 0, 3, 1] },
        { manh: [['Anh', 'chu'], ['sẽ', 'tg'], ['đến', 'dt'], ['lúc mấy giờ?', 'bo']], tron: [3, 1, 0, 2] },
        { manh: [['Hôm qua', 'gio'], ['tôi', 'chu'], ['đã', 'tg'], ['gửi tin nhắn', 'dt'], ['cho anh Nam.', 'bo']], tron: [4, 2, 0, 3, 1] },
        { manh: [['Bây giờ', 'gio'], ['chị ấy', 'chu'], ['đang', 'tg'], ['họp', 'dt'], ['với khách.', 'bo']], tron: [3, 0, 4, 1, 2] },
        { manh: [['Chúng ta', 'chu'], ['sẽ', 'tg'], ['gặp nhau', 'dt'], ['ở cổng công viên.', 'bo']], tron: [2, 3, 0, 1] },
        { manh: [['Thứ hai tới', 'gio'], ['tôi', 'chu'], ['sẽ', 'tg'], ['bay', 'dt'], ['ra Hà Nội.', 'bo']], tron: [1, 4, 3, 0, 2] }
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
  // Đợt C: đoạn nghe (tính vào Nghe) và nhiệm vụ viết (tin nhắn hẹn gặp, máy chấm hình thức)
  doanNghe: {
    bieu: '📱', kieu: { vi: 'Tin nhắn thoại', en: 'Voice message' },
    tinhHuong: { vi: 'Chị Hà để lại tin nhắn thoại hẹn gặp Mai.', en: 'Hà leaves Mai a voice message to arrange a meeting.' },
    cau: [
      'Chào Mai, chị Hà đây.',
      'Chị gọi mà em không nghe máy, chắc em đang họp.',
      'Tuần trước chị đã nói chuyện với em về lớp tiếng Việt cho nhóm bạn người Canada.',
      'Bây giờ chị đang tìm chỗ học.',
      'Chị đã xem hai chỗ rồi, nhưng chưa chọn được.',
      'Chị muốn hẹn em gặp nhau để bàn thêm.',
      'Thứ năm này chị bận, nên mình gặp nhau vào thứ sáu, ngày mười tám, được không em?',
      'Chị sẽ đợi em lúc ba giờ chiều ở quán cà phê Hoa Sữa, trên tầng hai, gần Hồ Gươm.',
      'Em nhớ mang theo lịch học của lớp cũ để chị xem nhé.',
      'Nếu em không đến được thì nhắn cho chị trước tối thứ năm.',
      'Chị cảm ơn em. Hẹn gặp em!'
    ],
    hoi: [
      { hoi: 'Chị Hà muốn gặp Mai vào ngày nào?', en: 'On which day does Hà want to meet Mai?', chon: ['Thứ năm', 'Thứ sáu, ngày mười tám', 'Thứ sáu, ngày tám'], dung: 1 },
      { hoi: 'Hai người gặp nhau lúc mấy giờ?', en: 'What time will they meet?', chon: ['Ba giờ chiều', 'Hai giờ chiều', 'Ba giờ sáng'], dung: 0 },
      { hoi: 'Hai người gặp nhau ở đâu?', en: 'Where will they meet?', chon: ['Ở nhà chị Hà', 'Ở quán cà phê gần Hồ Gươm', 'Ở lớp học tiếng Việt'], dung: 1 },
      { hoi: 'Nếu không đến được, Mai cần làm gì?', en: 'What should Mai do if she can’t come?', chon: ['Gọi điện lúc ba giờ', 'Nhắn tin trước tối thứ năm', 'Mang lịch học đến'], dung: 1 }
    ]
  },
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [2, 5],
    tinhHuong: { vi: 'Bạn muốn hẹn một người bạn đi ăn tối. Viết tin nhắn cho bạn ấy.', en: 'You want to invite a friend out for dinner. Write them a text message.' },
    y: [
      { vi: 'Ngày và giờ gặp.', en: 'The day and time.' },
      { vi: 'Nơi gặp (ở…).', en: 'The place (ở…).' },
      { vi: 'Hỏi bạn có rảnh không, hoặc nói việc bạn đã / đang / sẽ làm.', en: 'Ask if they are free, or say what you did / are doing / will do.' }
    ],
    canDung: [
      { ten: { vi: 'ngày: thứ… / ngày… / mai…', en: 'a day: thứ… / ngày… / mai…' }, tu: ['thứ', 'ngày', 'mai', 'chủ nhật', 'tối nay', 'cuối tuần', 'hôm nay'] },
      { ten: { vi: 'giờ: … giờ', en: 'a time: … giờ' }, tu: ['giờ'] },
      { ten: { vi: 'nơi: ở…', en: 'a place: ở…' }, tu: ['ở'] },
      { ten: { vi: 'đã / đang / sẽ', en: 'đã / đang / sẽ' }, tu: ['đã', 'đang', 'sẽ'] }
    ],
    mau: 'Lan ơi, tối thứ bảy này bạn có rảnh không?\nMình muốn mời bạn đi ăn lẩu.\nMình sẽ đợi bạn lúc bảy giờ ở quán Lẩu Nấm trên phố Bà Triệu nhé.\nNếu bạn bận thì nhắn lại cho mình nhé.'
  },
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
