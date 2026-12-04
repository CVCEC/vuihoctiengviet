/* Chương trình CVCEC · Bậc 1 cho người lớn · Bài 9 (cv-b1-09) – Đợt E, theo khuôn bài mẫu cv-b1-01 (CVCEC duyệt 03-12-2026).
   Chủ điểm: thoi-gian (thứ, ngày, tháng, lịch hẹn). Ngữ pháp vui Bậc 1: ôn mấy (thứ mấy, ngày mấy, tháng mấy, mấy giờ).
   Nhiệm vụ: Viết (tin nhắn xin đổi lịch hẹn). Song ngữ đầy đủ (nutEn). Mọi câu do CVCEC tự soạn. Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'cv-b1-09', bac: 1, so: 9, chuDiem: 'thoi-gian', tuyen: 'nguoi-lon', nutEn: true,
  nhan: { vi: 'Bậc 1 cho người lớn · Bài 9', en: 'Level 1 for adults · Lesson 9' },
  ten: 'Ngày, tháng, lịch hẹn', tenEn: 'Dates and appointments',
  // 1. Câu mục tiêu (đối chiếu B1 · Nghe 2, B1 · Viết 1)
  mucTieu: { chu: 'Hôm nay tôi học: hỏi và nói thứ, ngày, tháng, giờ để hẹn gặp hoặc đổi lịch hẹn.', en: 'Today’s lesson: asking and saying days, dates, months and times to make or change an appointment.' },
  kyNang: ['nghe', 'doc', 'viet'],
  mau: {
    hinhDong: ['Thứ', 'mấy', 'mình gặp nhau?'],
    congThuc: [
      { chu: { vi: 'thứ · ngày · tháng · lúc … giờ', en: 'weekday · date · month · at … o’clock' } },
      { chu: 'mấy?', nhan: true }
    ],
    cau: [
      { chu: 'Hôm nay là thứ mấy? – Thứ Năm.', en: 'What day is it today? – Thursday.' },
      { chu: 'Hôm nay là ngày mấy? – Ngày mười hai tháng ba.', en: 'What’s the date today? – The twelfth of March.' },
      { chu: 'Tôi hẹn gặp bác sĩ lúc chín giờ sáng thứ Hai.', en: 'I have a doctor’s appointment at nine on Monday morning.' }
    ],
    tuMoi: [
      { chu: 'thứ Hai … thứ Bảy, Chủ nhật', nhan: { vi: 'các ngày trong tuần', en: 'Monday … Saturday, Sunday' } },
      { chu: 'ngày · tháng · năm', nhan: { vi: 'viết ngày trước, tháng sau: 15/8', en: 'day · month · year (day first: 15/8)' } },
      { chu: 'lịch hẹn', nhan: { vi: 'giờ đã hẹn', en: 'appointment' } },
      { chu: 'đổi lịch', nhan: { vi: 'hẹn ngày khác', en: 'to reschedule' } },
      { chu: 'rảnh · bận', nhan: { vi: 'có thời gian · không có thời gian', en: 'free · busy' } }
    ]
  },
  troChoi: [
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn tranh đúng.', en: 'Listen, pick the picture.' },
      luot: [
        { chu: 'Hôm nay là thứ Hai.', tu: 'thứ Hai', dung: 0, en: 'Today is Monday.', tranh: [
          { bieu: '📅 T2', ten: 'thứ Hai' },
          { bieu: '📅 T3', ten: 'thứ Ba', loi: 'nghia', goiY: { vi: 'Nghe lại: thứ mấy?', en: 'Listen again: which day?' } },
          { bieu: '📅 CN', ten: 'Chủ nhật', loi: 'nghia', goiY: { vi: 'Nghe lại: thứ mấy?', en: 'Listen again: which day?' } }
        ] },
        { chu: 'Tôi hẹn gặp bác sĩ lúc chín giờ.', tu: 'chín giờ', dung: 1, en: 'My doctor’s appointment is at nine.', tranh: [
          { bieu: '🕔', ten: 'năm giờ', loi: 'so', goiY: { vi: 'Nghe lại số: “chín”.', en: 'Listen again for the number: “chín” (9).' } },
          { bieu: '🕘', ten: 'chín giờ' },
          { bieu: '🕛', ten: 'mười hai giờ', loi: 'so', goiY: { vi: 'Nghe lại số: “chín”.', en: 'Listen again for the number: “chín” (9).' } }
        ] },
        { chu: 'Sinh nhật tôi là ngày mười lăm tháng tám.', tu: 'ngày 15 tháng 8', dung: 0, en: 'My birthday is the fifteenth of August.', tranh: [
          { bieu: '15/8', ten: 'ngày mười lăm tháng tám' },
          { bieu: '5/8', ten: 'ngày năm tháng tám', loi: 'so', goiY: { vi: 'Nghe lại: “mười lăm”.', en: 'Listen again: “mười lăm” (15).' } },
          { bieu: '15/6', ten: 'ngày mười lăm tháng sáu', loi: 'so', goiY: { vi: 'Nghe lại tháng: “tháng tám”.', en: 'Listen again for the month: “tháng tám” (August).' } }
        ] },
        { chu: 'Cuộc họp vào thứ Tư tuần này.', tu: 'thứ Tư', dung: 2, en: 'The meeting is on Wednesday this week.', tranh: [
          { bieu: '📅 T5', ten: 'thứ Năm', loi: 'nghia', goiY: { vi: 'Nghe lại: “thứ Tư”.', en: 'Listen again: “thứ Tư” (Wednesday).' } },
          { bieu: '📅 T7', ten: 'thứ Bảy', loi: 'nghia', goiY: { vi: 'Nghe lại: “thứ Tư”.', en: 'Listen again: “thứ Tư” (Wednesday).' } },
          { bieu: '📅 T4', ten: 'thứ Tư' }
        ] },
        { chu: 'Chúng ta gặp nhau vào Chủ nhật nhé.', tu: 'Chủ nhật', dung: 1, en: 'Let’s meet on Sunday.', tranh: [
          { bieu: '📅 T7', ten: 'thứ Bảy', loi: 'nghia', goiY: { vi: 'Nghe lại: “Chủ nhật”.', en: 'Listen again: “Chủ nhật” (Sunday).' } },
          { bieu: '📅 CN', ten: 'Chủ nhật' },
          { bieu: '📅 T6', ten: 'thứ Sáu', loi: 'nghia', goiY: { vi: 'Nghe lại: “Chủ nhật”.', en: 'Listen again: “Chủ nhật” (Sunday).' } }
        ] },
        { chu: 'Lớp tiếng Việt bắt đầu ngày một tháng chín.', tu: 'ngày 1 tháng 9', dung: 0, en: 'The Vietnamese class starts on the first of September.', tranh: [
          { bieu: '1/9', ten: 'ngày một tháng chín' },
          { bieu: '9/1', ten: 'ngày chín tháng một', loi: 'trat-tu', goiY: { vi: 'Ngày trước, tháng sau: “ngày một tháng chín”.', en: 'Day first, then month: “ngày một tháng chín” (1 September).' } },
          { bieu: '1/10', ten: 'ngày một tháng mười', loi: 'so', goiY: { vi: 'Nghe lại tháng: “tháng chín”.', en: 'Listen again for the month: “tháng chín” (September).' } }
        ] },
        { chu: 'Tôi đi công tác từ thứ Ba đến thứ Năm.', tu: 'thứ Ba – thứ Năm', dung: 1, en: 'I’m on a business trip from Tuesday to Thursday.', tranh: [
          { bieu: 'T2 → T4', ten: 'từ thứ Hai đến thứ Tư', loi: 'nghia', goiY: { vi: 'Nghe lại: “từ thứ Ba”.', en: 'Listen again: “từ thứ Ba” (from Tuesday).' } },
          { bieu: 'T3 → T5', ten: 'từ thứ Ba đến thứ Năm' },
          { bieu: 'T5 → T7', ten: 'từ thứ Năm đến thứ Bảy', loi: 'nghia', goiY: { vi: 'Nghe lại: “từ thứ Ba”.', en: 'Listen again: “từ thứ Ba” (from Tuesday).' } }
        ] }
      ] },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Hôm nay là thứ', sau: '? – Thứ Sáu.', chon: ['mấy', 'bao nhiêu', 'gì'], dung: 0, en: 'What day is it today? – Friday.',
          goiY: [ null,
            { vi: 'Hỏi thứ: “thứ mấy?”.', en: 'To ask the weekday: “thứ mấy?”.' },
            { vi: 'Hỏi thứ: “thứ mấy?”.', en: 'To ask the weekday: “thứ mấy?”.' }
          ] },
        { truoc: 'Hôm nay là ngày', sau: '? – Ngày hai mươi.', chon: ['mấy', 'ai', 'đâu'], dung: 0, en: 'What’s the date today? – The twentieth.',
          goiY: [ null,
            { vi: '“ai” hỏi người. Hỏi ngày: “ngày mấy?”.', en: '“ai” asks who. To ask the date: “ngày mấy?”.' },
            { vi: '“đâu” hỏi nơi chốn. Hỏi ngày: “ngày mấy?”.', en: '“đâu” asks where. To ask the date: “ngày mấy?”.' }
          ] },
        { truoc: 'Chị sinh tháng', sau: '? – Tháng mười một.', chon: ['mấy', 'bao nhiêu', 'ai'], dung: 0, en: 'Which month were you born in? – November.',
          goiY: [ null,
            { vi: 'Hỏi tháng: “tháng mấy?”.', en: 'To ask the month: “tháng mấy?”.' },
            { vi: '“ai” hỏi người. Hỏi tháng: “tháng mấy?”.', en: '“ai” asks who. To ask the month: “tháng mấy?”.' }
          ] },
        { truoc: 'Anh có rảnh', sau: 'thứ Bảy không?', chon: ['vào', 'của', 'mấy'], dung: 0, en: 'Are you free on Saturday?',
          goiY: [ null,
            { vi: '“của” nói ai sở hữu. Trước ngày: “vào”.', en: '“của” shows the owner. Before a day: “vào” (on).' },
            { vi: '“mấy” dùng để hỏi; ở đây đã có “thứ Bảy”.', en: '“mấy” is for questions; the day is already given.' }
          ] },
        { truoc: 'Cuộc họp bắt đầu', sau: 'mấy giờ? – Mười giờ.', chon: ['lúc', 'ngày', 'thứ'], dung: 0, en: 'What time does the meeting start? – Ten.',
          goiY: [ null,
            { vi: 'Trước giờ: “lúc”.', en: 'Before a time: “lúc” (at).' },
            { vi: 'Trước giờ: “lúc”.', en: 'Before a time: “lúc” (at).' }
          ] },
        { truoc: 'Hôm nay là ngày mười', sau: 'ba.', chon: ['tháng', 'năm', 'thứ'], dung: 0, en: 'Today is the tenth of March.',
          goiY: [ null,
            { vi: '“năm” là năm (year). Ngày trước, tháng sau: ngày mười tháng ba.', en: '“năm” means year. Day first, then month: ngày mười tháng ba.' },
            { vi: '“thứ” là ngày trong tuần. Ở đây cần “tháng”.', en: '“thứ” is the weekday. Here you need “tháng” (month).' }
          ] },
        { bieu: '🧑‍🤝‍🧑', boiCanh: { vi: 'Thứ Hai bạn bận. Bạn hẹn lại với một người bạn.', en: 'You are busy on Monday. You suggest another day to a friend.' },
          truoc: 'Xin lỗi, thứ Hai mình bận. Mình gặp nhau thứ Ba', sau: '?', chon: ['nhé', 'ạ', 'à'], dung: 0, en: 'Sorry, I’m busy on Monday. Shall we meet on Tuesday?',
          goiY: [ null,
            { vi: '“ạ” dùng với người lớn tuổi hơn. Đề nghị với bạn: “nhé”.', en: '“ạ” is for older people. Suggesting to a friend: “nhé”.' },
            { vi: '“à” để hỏi lại cho chắc. Đề nghị: “nhé”.', en: '“à” checks a fact. To suggest: “nhé”.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: tg (thời gian), la, ngay (ngày), hoi (mấy), dv, cua, chu, dt / dt2, luc (lúc … giờ), so / so2, thang (tháng), vao, nhe, co, tt (rảnh), phu, gio
      luot: [
        { manh: [['Hôm nay', 'tg'], ['là', 'la'], ['ngày', 'ngay'], ['mấy?', 'hoi']], tron: [2, 3, 0, 1], en: 'What’s the date today?' },
        { manh: [['Sinh nhật', 'dv'], ['của chị', 'cua'], ['là', 'la'], ['ngày', 'ngay'], ['mấy?', 'hoi']], tron: [3, 0, 4, 2, 1], en: 'When is your birthday?' },
        { manh: [['Tôi', 'chu'], ['hẹn', 'dt'], ['gặp', 'dt2'], ['bác sĩ', 'dv'], ['lúc chín giờ.', 'luc']], tron: [4, 2, 0, 3, 1], en: 'I have an appointment with the doctor at nine.' },
        { manh: [['Ngày', 'ngay'], ['hai mươi', 'so'], ['tháng', 'thang'], ['mười.', 'so2']], tron: [2, 3, 0, 1], en: 'The twentieth of October.' },
        { manh: [['Chúng ta', 'chu'], ['gặp nhau', 'dt'], ['vào', 'vao'], ['thứ Bảy', 'tg'], ['nhé.', 'nhe']], tron: [3, 1, 4, 0, 2], en: 'Let’s meet on Saturday.' },
        { manh: [['Anh', 'chu'], ['có', 'co'], ['rảnh', 'tt'], ['vào Chủ nhật', 'tg'], ['không?', 'phu']], tron: [3, 4, 1, 0, 2], en: 'Are you free on Sunday?' },
        { manh: [['Lớp học', 'dv'], ['bắt đầu', 'dt'], ['lúc', 'luc'], ['mấy', 'hoi'], ['giờ?', 'gio']], tron: [3, 0, 4, 2, 1], en: 'What time does the class start?' }
      ],
      goiY: {
        'ngay>hoi': { vi: '“ngày” đứng trước “mấy”: ngày mấy?', en: '“ngày” comes before “mấy”: ngày mấy?' },
        'luc>hoi': { vi: '“lúc” đứng trước “mấy giờ”.', en: '“lúc” (at) comes before “mấy giờ”.' },
        '>gio': { vi: '“giờ” đứng sau “mấy”: mấy giờ.', en: '“giờ” comes after “mấy”: mấy giờ.' },
        'dv>cua': { vi: '“của chị” đứng sau đồ vật: sinh nhật của chị.', en: '“của chị” comes after the noun.' },
        'dt>dt2': { vi: 'hẹn + gặp: hẹn gặp bác sĩ.', en: 'hẹn + gặp: arrange to see.' },
        '>luc': { vi: '“lúc … giờ” đứng sau việc làm.', en: '“lúc … giờ” comes after the action.' },
        'ngay>so': { vi: 'ngày + số: ngày hai mươi.', en: 'ngày + number: ngày hai mươi.' },
        'so>thang': { vi: 'Ngày trước, tháng sau: ngày hai mươi tháng mười.', en: 'Day first, then month.' },
        'thang>so2': { vi: '“tháng” đứng trước số: tháng mười.', en: '“tháng” comes before the number: tháng mười.' },
        'vao>tg': { vi: '“vào” đứng trước ngày: vào thứ Bảy.', en: '“vào” (on) comes before the day.' },
        'co>tt': { vi: '“có” đứng trước “rảnh”: có rảnh không?', en: '“có” comes before “rảnh”.' },
        '>nhe': { vi: '“nhé” đứng cuối câu.', en: '“nhé” goes at the end.' },
        'phu': { vi: 'Câu hỏi: có … không?', en: 'Question pattern: có … không?' },
        'chu': { vi: 'Câu bắt đầu bằng người.', en: 'Start with the person.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  // Đoạn nghe: phòng khám nha khoa nhắn đổi lịch hẹn. Khoảng 110 tiếng.
  doanNghe: {
    bieu: '🦷', kieu: { vi: 'Tin nhắn thoại', en: 'Voice message' },
    tinhHuong: { vi: 'Phòng khám nha khoa nhắn tin thoại cho chị Sara về lịch hẹn.', en: 'A dental clinic leaves Sara a voice message about her appointment.' },
    cau: [
      'Xin chào chị Sara, đây là phòng khám nha khoa Nụ Cười.',
      'Chị có lịch hẹn khám răng vào thứ Năm tuần này, ngày mười bốn tháng ba, lúc chín giờ sáng.',
      'Xin lỗi chị, hôm đó bác sĩ Minh bị ốm.',
      'Chị đổi lịch sang thứ Sáu, ngày mười lăm, lúc hai giờ chiều được không ạ?',
      'Thứ Sáu chị bận thì chị đến vào thứ Hai tuần sau cũng được.',
      'Phòng khám mở cửa từ thứ Hai đến thứ Bảy.',
      'Chủ nhật phòng khám nghỉ.',
      'Chị nhớ đến sớm mười phút nhé.',
      'Chị gọi lại hoặc nhắn tin cho phòng khám nhé.',
      'Cảm ơn chị.'
    ],
    dich: [
      'Hello Sara, this is Nụ Cười dental clinic.',
      'You have a dental appointment this Thursday, the fourteenth of March, at nine a.m.',
      'We’re sorry – Dr Minh is ill that day.',
      'Could you change to Friday the fifteenth, at two p.m.?',
      'If you’re busy on Friday, next Monday is also fine.',
      'The clinic is open from Monday to Saturday.',
      'The clinic is closed on Sundays.',
      'Please remember to come ten minutes early.',
      'Please call back or send the clinic a message.',
      'Thank you.'
    ],
    hoi: [
      { hoi: 'Lịch hẹn cũ của chị Sara vào thứ mấy?', en: 'What day was Sara’s original appointment?', chon: ['Thứ Tư', 'Thứ Năm', 'Thứ Sáu'], chonEn: ['Wednesday', 'Thursday', 'Friday'], dung: 1 },
      { hoi: 'Phòng khám đề nghị lịch mới vào ngày mấy?', en: 'What date does the clinic suggest for the new appointment?', chon: ['Ngày mười bốn', 'Ngày mười lăm', 'Ngày mười sáu'], chonEn: ['The 14th', 'The 15th', 'The 16th'], dung: 1 },
      { hoi: 'Vì sao phải đổi lịch?', en: 'Why does the appointment need to change?', chon: ['Chị Sara bận', 'Bác sĩ bị ốm', 'Phòng khám nghỉ'], chonEn: ['Sara is busy', 'The dentist is ill', 'The clinic is closed'], dung: 1 },
      { hoi: 'Phòng khám nghỉ vào ngày nào?', en: 'Which day is the clinic closed?', chon: ['Thứ Bảy', 'Chủ nhật', 'Thứ Hai'], chonEn: ['Saturday', 'Sunday', 'Monday'], dung: 1 }
    ]
  },
  // Nhiệm vụ viết: tin nhắn xin đổi lịch hẹn (máy chấm hình thức trên máy; bài viết không lưu, không gửi)
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [3, 5],
    tinhHuong: { vi: 'Bạn có hẹn với anh Tuấn, một đồng nghiệp, vào thứ Ba, nhưng hôm đó bạn bận. Hãy nhắn tin xin đổi lịch.', en: 'You have a meeting with Tuấn, a colleague, on Tuesday, but you are busy that day. Text him to reschedule.' },
    y: [
      { vi: 'Xin lỗi và nói bạn bận ngày nào.', en: 'Apologise and say which day you are busy.' },
      { vi: 'Đề nghị thứ, ngày, giờ mới: thứ…, ngày…, lúc … giờ.', en: 'Suggest a new day, date and time: thứ…, ngày…, lúc … giờ.' },
      { vi: 'Hỏi lại: … được không? hoặc … nhé?', en: 'Check with him: … được không? (is that OK?) or … nhé?' }
    ],
    canDung: [
      { ten: { vi: 'thứ hoặc ngày', en: 'a weekday or date (thứ / ngày)' }, tu: ['thứ', 'ngày', 'chủ nhật'] },
      { ten: { vi: 'giờ: lúc … giờ', en: 'a time: lúc … giờ' }, tu: ['giờ'] },
      { ten: { vi: 'xin lỗi', en: 'xin lỗi (sorry)' }, tu: ['xin lỗi'] }
    ],
    goiYO: 'Chào anh Tuấn, xin lỗi anh…',
    mau: 'Chào anh Tuấn, xin lỗi anh, thứ Ba tôi bận.\nChúng ta gặp nhau vào thứ Năm, ngày mười hai, được không?\nTôi rảnh lúc ba giờ chiều.\nAnh trả lời tôi nhé!'
  },
  qua: {
    bieu: '📅', ten: 'Ngày tháng kiểu Việt',
    dong: [
      { chu: 'Người Việt viết ngày trước, tháng sau: 15/8 là ngày mười lăm tháng tám.', en: 'Vietnamese dates put the day first: 15/8 is the fifteenth of August.' },
      { chu: 'Người Việt dùng cả lịch dương và lịch âm; Tết tính theo lịch âm.', en: 'Vietnamese people use both the solar and the lunar calendar; Tết follows the lunar calendar.' },
      { chu: 'Hôm nay là thứ mấy?', en: 'What day is it today?', noi: true }
    ]
  },
  tiep: { href: '../cv-b1-10/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
