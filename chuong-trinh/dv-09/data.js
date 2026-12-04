/* Tuyến "Đọc – viết cho người đã nói được" · Bài 9 (dv-09) – Đợt E, theo khuôn bài mẫu dv-01 (CVCEC duyệt 03-12-2026).
   Trọng tâm: viết một đoạn văn 5–6 câu – bức thư thân mật cho một người bạn ở Việt Nam
   (mở đầu: "… thân mến," và hỏi thăm → thân thư: kể 2–3 việc → kết thư: chúc, hẹn).
   Trò 1 ôn chính tả của các bài trước (d, k, g / gh, ng / ngh, tr, s, dấu thanh) qua từ hay gặp trong thư.
   Bài không giả định người học sống ở đâu; người bạn trong bài sống ở Đà Nẵng (tên giả).
   Tranh có doc: false là chữ viết sai cố ý: không đọc thành tiếng. Mọi câu do CVCEC tự soạn. Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'dv-09', bac: 'dv', so: 9, chuDiem: 'viet-thu', tuyen: 'doc-viet', nutEn: true,
  nhan: { vi: 'Đọc – viết cho người đã nói được · Bài 9', en: 'Reading & writing for speakers · Lesson 9' },
  ten: 'Viết thư cho bạn ở Việt Nam', tenEn: 'Writing to a friend in Vietnam',
  mucTieu: { chu: 'Hôm nay tôi học: viết một bức thư ngắn 5–6 câu cho một người bạn.', en: 'Today’s lesson: writing a short letter of 5–6 sentences to a friend.' },
  kyNang: ['nghe', 'doc', 'viet'],
  mau: {
    hinhDong: ['Mở đầu', 'Thân thư', 'Kết thư'],
    noi: '→',
    congThuc: [
      { chu: { vi: 'Mở đầu: … thân mến, hỏi thăm', en: 'Opening: … thân mến (dear …), ask how they are' } },
      { chu: { vi: 'Thân thư: kể 2–3 việc', en: 'Body: tell 2–3 things' }, nhan: true },
      { chu: { vi: 'Kết thư: chúc, hẹn viết tiếp', en: 'Closing: a wish, “write soon”' } }
    ],
    cau: [
      { chu: 'Thảo thân mến, dạo này bạn có khoẻ không?', en: 'Dear Thảo, how have you been lately?' },
      { chu: 'Mình vừa có một kỳ nghỉ rất vui.', en: 'I’ve just had a really fun holiday.' },
      { chu: 'Mong sớm nhận được thư của bạn.', en: 'Hope to hear from you soon.' }
    ],
    tuMoi: [
      { chu: 'thân mến', nhan: { vi: 'lời gọi thân mật đầu thư', en: 'dear (friendly letter opening)' } },
      { chu: 'dạo này', nhan: { vi: 'thời gian gần đây', en: 'lately, these days' } },
      { chu: 'mong', nhan: { vi: 'muốn điều gì sớm đến', en: 'to hope for, look forward to' } }
    ]
  },
  troChoi: [
    // Trò 1: nghe một từ hay gặp trong thư, chọn cách viết đúng (ôn chính tả cả tuyến)
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'chinh-ta',
      lenh: { vi: 'Nghe, chọn cách viết đúng.', en: 'Listen, pick the correct spelling.' },
      luot: [
        { chu: 'dạo này', tu: 'dạo này', dung: 0, en: 'dạo này = lately', tranh: [
          { bieu: '🗓️', ten: 'dạo này' },
          { bieu: '🗓️', ten: 'giạo này', doc: false, loi: 'd-gi-r', goiY: { vi: '“dạo này” viết “d”, như “đi dạo”.', en: '“dạo này” is spelled with “d”, like “đi dạo”.' } },
          { bieu: '🗓️', ten: 'rạo này', doc: false, loi: 'd-gi-r', goiY: { vi: '“dạo này” viết “d”.', en: '“dạo này” is spelled with “d”.' } }
        ] },
        { chu: 'kỳ nghỉ', tu: 'kỳ nghỉ', dung: 1, en: 'kỳ nghỉ = holiday, vacation', tranh: [
          { bieu: '🏖️', ten: 'cỳ nghỉ', doc: false, loi: 'c-k', goiY: { vi: '“kỳ” viết “k” (y giống i).', en: '“kỳ” is spelled with “k” (y counts like i).' } },
          { bieu: '🏖️', ten: 'kỳ nghỉ' },
          { bieu: '🏖️', ten: 'kỳ ngỉ', doc: false, loi: 'ng-ngh', goiY: { vi: 'Trước “i” viết “ngh”: nghỉ.', en: 'Before “i”, write “ngh”: nghỉ.' } }
        ] },
        { chu: 'mong gặp lại', tu: 'mong gặp lại', dung: 0, en: 'mong gặp lại = hope to see you again', tranh: [
          { bieu: '🤗', ten: 'mong gặp lại' },
          { bieu: '🤗', ten: 'mong ghặp lại', doc: false, loi: 'g-gh', goiY: { vi: '“ă” không phải i, e, ê: viết “g”.', en: '“ă” is not i, e or ê: write “g”.' } },
          { bieu: '🤗', ten: 'mon gặp lại', doc: false, loi: 'van', goiY: { vi: 'Viết “mong”, có “ng” cuối.', en: 'Write “mong”, ending in “ng”.' } }
        ] },
        { chu: 'trường học', tu: 'trường học', dung: 2, en: 'trường học = school', tranh: [
          { bieu: '🏫', ten: 'chường học', doc: false, loi: 'ch-tr', goiY: { vi: '“trường” (trường học) viết “tr”.', en: '“trường” (school) is spelled with “tr”.' } },
          { bieu: '🏫', ten: 'trườn học', doc: false, loi: 'van', goiY: { vi: 'Viết “trường”, có “ng” cuối.', en: 'Write “trường”, ending in “ng”.' } },
          { bieu: '🏫', ten: 'trường học' }
        ] },
        { chu: 'thân mến', tu: 'thân mến', dung: 2, en: 'thân mến = dear (in a letter)', tranh: [
          { bieu: '💌', ten: 'thân mếng', doc: false, loi: 'van', goiY: { vi: 'Viết “mến”, có “n” cuối.', en: 'Write “mến”, ending in “n”.' } },
          { bieu: '💌', ten: 'thâng mến', doc: false, loi: 'van', goiY: { vi: 'Viết “thân”, có “n” cuối.', en: 'Write “thân”, ending in “n”.' } },
          { bieu: '💌', ten: 'thân mến' }
        ] },
        { chu: 'sinh nhật', tu: 'sinh nhật', dung: 1, en: 'sinh nhật = birthday', tranh: [
          { bieu: '🎂', ten: 'xinh nhật', doc: false, loi: 's-x', goiY: { vi: '“sinh nhật” viết “s”.', en: '“sinh nhật” is spelled with “s”.' } },
          { bieu: '🎂', ten: 'sinh nhật' },
          { bieu: '🎂', ten: 'sinh nhậc', doc: false, loi: 'van', goiY: { vi: 'Viết “nhật”, có “t” cuối.', en: 'Write “nhật”, ending in “t”.' } }
        ] },
        { chu: 'gửi thư', tu: 'gửi thư', dung: 0, en: 'gửi thư = to send a letter', tranh: [
          { bieu: '✉️', ten: 'gửi thư' },
          { bieu: '✉️', ten: 'ghửi thư', doc: false, loi: 'g-gh', goiY: { vi: '“ư” không phải i, e, ê: viết “g”.', en: '“ư” is not i, e or ê: write “g”.' } },
          { bieu: '✉️', ten: 'gữi thư', doc: false, loi: 'thanh', goiY: { vi: '“gửi” có dấu hỏi.', en: '“gửi” has a hook above.' } }
        ] }
      ] },
    // Trò 2: chọn từ đúng cho các phần của bức thư
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'doc-viet',
      lenh: { vi: 'Chọn từ đúng cho bức thư.', en: 'Choose the right word for the letter.' },
      luot: [
        { bieu: '✉️', boiCanh: { vi: 'Dòng đầu thư.', en: 'The first line of the letter.' },
          truoc: 'Thảo', sau: ',', chon: ['thân mến', 'tạm biệt', 'cảm ơn'], dung: 0, en: 'Dear Thảo,',
          goiY: [ null,
            { vi: '“tạm biệt” là lời chào khi chia tay, để cuối thư.', en: '“tạm biệt” (goodbye) belongs at the end of a letter.' },
            { vi: '“cảm ơn” không dùng để mở đầu thư.', en: '“cảm ơn” (thank you) isn’t used to open a letter.' }
          ] },
        { truoc: 'Dạo này bạn có khoẻ', sau: '?', chon: ['rồi', 'không', 'chưa'], dung: 1, en: 'How have you been lately?',
          goiY: [
            { vi: '“rồi” không dùng ở câu hỏi này.', en: '“rồi” doesn’t fit this question.' }, null,
            { vi: 'Hỏi thăm sức khoẻ: “có khoẻ không?”', en: 'Asking about health: “có khoẻ không?”' }
          ] },
        { truoc: 'Mình xin lỗi vì lâu rồi mới', sau: 'thư cho bạn.', chon: ['đọc', 'nghe', 'viết'], dung: 2, en: 'Sorry it’s taken me so long to write to you.',
          goiY: [
            { vi: 'Mình là người gửi thư: “viết thư”.', en: 'You are the one sending the letter: “viết thư” (write).' },
            { vi: '“nghe” không đi với “thư”.', en: '“nghe” (listen) doesn’t go with “thư” (letter).' }, null
          ] },
        { truoc: 'Tháng trước, mình', sau: 'vào đội bóng rổ của trường.', chon: ['đã', 'sẽ', '∅'], dung: 0, cungDung: [2], en: 'Last month I joined the school basketball team.',
          ghiChu: { vi: 'Khi đã có từ chỉ thời gian, “đã” thường có thể bỏ.', en: 'When the sentence already has a time word, “đã” can usually be left out.' },
          goiY: [ null,
            { vi: '“Tháng trước” là việc đã qua: dùng “đã” hoặc bỏ trống.', en: '“Tháng trước” (last month) is in the past: use “đã” or leave it out.' }, null
          ] },
        { truoc: 'Bạn', sau: 'kể cho mình nghe về trường mới nhé.', chon: ['quên', 'nhớ', 'đừng'], dung: 1, en: 'Remember to tell me about your new school.',
          goiY: [
            { vi: '“quên” là ngược với “nhớ”.', en: '“quên” (forget) is the opposite of “nhớ” (remember).' }, null,
            { vi: '“đừng” là bảo không làm.', en: '“đừng” means “don’t”.' }
          ] },
        { truoc: 'Mình', sau: 'sớm nhận được thư của bạn.', chon: ['mông', 'móng', 'mong'], dung: 2, en: 'I hope to hear from you soon.',
          goiY: [
            { vi: 'Viết “mong”, không có dấu mũ.', en: 'Write “mong”, without the hat.' },
            { vi: '“mong” không có dấu thanh.', en: '“mong” has no tone mark.' }, null
          ] },
        { bieu: '✍️', boiCanh: { vi: 'Dòng trước tên, cuối thư.', en: 'The line before your name, at the end.' },
          truoc: 'Bạn', sau: 'của Thảo,', chon: ['thân', 'thăm', 'thơm'], dung: 0, en: 'Your good friend,',
          goiY: [ null,
            { vi: '“thăm” là đi thăm.', en: '“thăm” means to visit.' },
            { vi: '“thơm” là có mùi dễ chịu.', en: '“thơm” means fragrant.' }
          ] }
      ] },
    // Trò 3: xếp lại câu trong thư
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'doc-viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: tg (thời gian, nơi), chu (người), dt (việc làm), bo (người, vật), bo2 (phần thêm), phu (không?, sớm)
      luot: [
        { manh: [['Dạo này', 'tg'], ['bạn', 'chu'], ['có khoẻ', 'dt'], ['không?', 'phu']], tron: [2, 0, 3, 1], en: 'How have you been lately?' },
        { manh: [['Mình', 'chu'], ['vừa có', 'dt'], ['một kỳ nghỉ', 'bo'], ['rất vui.', 'bo2']], tron: [3, 1, 0, 2], en: 'I’ve just had a really fun holiday.' },
        { manh: [['Cả nhà mình', 'chu'], ['đi biển', 'dt'], ['ba ngày.', 'bo']], tron: [2, 0, 1], en: 'My family went to the beach for three days.' },
        { manh: [['Ở đó,', 'tg'], ['mình', 'chu'], ['học lặn', 'dt'], ['với bố.', 'bo']], tron: [3, 2, 0, 1], en: 'There, I learned to snorkel with my dad.' },
        { manh: [['Mình', 'chu'], ['gửi bạn', 'dt'], ['mấy tấm', 'bo'], ['ảnh.', 'bo2']], tron: [2, 3, 0, 1], en: 'I’m sending you a few photos.' },
        { manh: [['Mong', 'dt'], ['sớm', 'phu'], ['nhận được', 'dt2'], ['thư của bạn.', 'bo']], tron: [3, 0, 2, 1], en: 'Hope to hear from you soon.' },
        { manh: [['Chúc', 'dt'], ['bạn', 'bo'], ['học tốt!', 'bo2']], tron: [1, 2, 0], en: 'Good luck with your studies!' }
      ],
      goiY: {
        'tg>chu': { vi: 'Thời gian, nơi chốn có thể đứng đầu câu: Dạo này…, Ở đó…', en: 'Time or place can go first: Dạo này…, Ở đó…' },
        'dt>bo': { vi: 'Việc làm đứng trước người, vật: gửi bạn mấy tấm ảnh, chúc bạn.', en: 'The action comes before the person or thing: gửi bạn mấy tấm ảnh, chúc bạn.' },
        'bo>bo2': { vi: 'Người, vật trước, phần thêm sau: một kỳ nghỉ rất vui.', en: 'The person or thing first, then the extra: một kỳ nghỉ rất vui.' },
        'phu': { vi: '“… không?” đứng cuối câu hỏi; “sớm” đứng trước việc làm: sớm nhận được.', en: '“… không?” ends the question; “sớm” goes before the action: sớm nhận được.' },
        'chu': { vi: 'Câu bắt đầu bằng người viết hoặc người được hỏi.', en: 'Start with the writer or the person being asked.' },
        'khac': { vi: 'Đọc to câu này, rồi xếp theo lời đọc.', en: 'Read the sentence aloud, then follow what you say.' }
      } }
  ],
  // Đoạn nghe: thư của Thảo. Khoảng 118 tiếng.
  doanNghe: {
    bieu: '✉️', kieu: { vi: 'Thư', en: 'A letter' },
    tinhHuong: { vi: 'Thư của Thảo, một người bạn ở Đà Nẵng.', en: 'A letter from Thảo, a friend in Đà Nẵng.' },
    cau: [
      'Chào bạn,',
      'Mình là Thảo đây. Lâu rồi bạn chưa viết thư cho mình đấy nhé!',
      'Ở Đà Nẵng bây giờ đang mùa mưa, ngày nào cũng mưa to.',
      'Tuần trước, trường mình tổ chức hội chợ ẩm thực.',
      'Lớp mình bán bánh xèo và nước mía, được nhiều người khen lắm.',
      'Mình phụ trách thu tiền, mệt nhưng vui.',
      'Tháng sau, mình bắt đầu học thêm tiếng Anh vào buổi tối.',
      'Mình hơi lo vì nói còn chậm.',
      'Bạn viết thư cho mình bằng tiếng Việt nhé, mình sẽ trả lời bằng tiếng Anh, hai đứa cùng luyện.',
      'Kể cho mình nghe chỗ bạn ở có gì vui.',
      'Mong thư bạn!',
      'Bạn thân của bạn, Thảo.'
    ],
    dich: [
      'Hi,',
      'It’s Thảo. You haven’t written to me for ages!',
      'It’s the rainy season in Đà Nẵng now – it pours every day.',
      'Last week my school held a food fair.',
      'My class sold bánh xèo (crispy pancakes) and sugarcane juice, and lots of people loved them.',
      'I was in charge of taking the money – tiring but fun.',
      'Next month I’m starting extra English classes in the evenings.',
      'I’m a bit worried because I still speak slowly.',
      'Write to me in Vietnamese, and I’ll reply in English – we can both practise.',
      'Tell me what’s fun where you live.',
      'Write soon!',
      'Your good friend, Thảo.'
    ],
    hoi: [
      { hoi: 'Ở Đà Nẵng bây giờ thời tiết thế nào?', en: 'What is the weather like in Đà Nẵng now?', chon: ['Nắng nóng', 'Đang mùa mưa', 'Lạnh có tuyết'], chonEn: ['Hot and sunny', 'It’s the rainy season', 'Cold and snowy'], dung: 1 },
      { hoi: 'Lớp Thảo bán gì ở hội chợ?', en: 'What did Thảo’s class sell at the fair?', chon: ['Bánh xèo và nước mía', 'Phở và trà đá', 'Bánh mì và sữa'], chonEn: ['Bánh xèo and sugarcane juice', 'Phở and iced tea', 'Bánh mì and milk'], dung: 0 },
      { hoi: 'Thảo làm việc gì ở hội chợ?', en: 'What was Thảo’s job at the fair?', chon: ['Nấu bánh', 'Thu tiền', 'Mời khách'], chonEn: ['Cooking', 'Taking the money', 'Inviting customers'], dung: 1 },
      { hoi: 'Thảo muốn hai bạn cùng luyện gì?', en: 'What does Thảo want the two of you to practise?', chon: ['Tiếng Việt và tiếng Anh', 'Bơi', 'Nấu ăn'], chonEn: ['Vietnamese and English', 'Swimming', 'Cooking'], dung: 0 }
    ]
  },
  // Nhiệm vụ viết: thư trả lời Thảo, một đoạn 5–6 câu (máy chấm hình thức trên máy; bài viết không lưu, không gửi)
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [5, 6],
    tinhHuong: { vi: 'Viết thư trả lời Thảo: một đoạn 5–6 câu. Mỗi câu kết thúc bằng dấu chấm, chấm hỏi hoặc chấm than.', en: 'Write a reply to Thảo: one paragraph of 5–6 sentences. End each sentence with a full stop, question mark or exclamation mark.' },
    y: [
      { vi: 'Mở đầu: “Thảo thân mến,”, hỏi thăm Thảo.', en: 'Opening: “Thảo thân mến,” and ask how she is.' },
      { vi: 'Thân thư: kể 2–3 việc của bạn gần đây.', en: 'Body: tell 2–3 things you’ve done recently.' },
      { vi: 'Kết thư: chúc Thảo học tiếng Anh tốt, hẹn viết tiếp.', en: 'Closing: wish her luck with English and say you’ll write again.' }
    ],
    canDung: [
      { ten: { vi: 'Thảo', en: 'Thảo (her name)' }, tu: ['Thảo'] },
      { ten: { vi: 'chúc', en: 'chúc (to wish)' }, tu: ['chúc'] },
      { ten: { vi: 'từ chỉ thời gian (tuần trước, hôm qua…)', en: 'a time phrase (tuần trước, hôm qua…)' }, tu: ['tuần trước', 'hôm qua', 'tháng trước', 'cuối tuần', 'dạo này', 'hôm nay', 'tuần này', 'năm nay', 'tháng này'] }
    ],
    goiYO: 'Thảo thân mến,',
    mau: 'Thảo thân mến,\nDạo này mình khoẻ, cảm ơn bạn đã viết thư.\nTuần trước, mình vừa thi xong học kỳ.\nCuối tuần, mình đi xem bóng đá với bố.\nMình chúc bạn học tiếng Anh thật tốt.\nMong thư bạn!'
  },
  qua: {
    bieu: '✉️', ten: 'Bạn qua thư',
    dong: [
      { chu: 'Viết thư cho bạn bằng tiếng Việt là cách luyện chữ rất tốt: mỗi bức thư là một đoạn văn.', en: 'Writing to a friend in Vietnamese is great writing practice: every letter is a paragraph.' },
      { chu: 'Thư thân mật thường mở đầu bằng “… thân mến,” và kết thúc bằng lời chúc.', en: 'A friendly letter often opens with “… thân mến,” (dear …) and ends with a wish.' },
      { chu: 'Mong sớm nhận được thư của bạn!', en: 'Hope to hear from you soon!', noi: true }
    ]
  },
  tiep: { href: '../dv-10/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
