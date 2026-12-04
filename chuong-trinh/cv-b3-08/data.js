/* Chương trình CVCEC · Bậc 3 · Bài 8 (cv-b3-08) – Đợt G (CVCEC giao 03-12-2026), theo khuôn Bậc 2.
   Chủ điểm: ca-dao-tuc-ngu (thành ngữ trong đời sống). Ngữ pháp vui: ôn mệnh đề với "mà" (người mà…, việc mà…).
   Nhiệm vụ: Nói (kể một tình huống, chèn thành ngữ hợp). Thành ngữ là văn học dân gian; hội thoại, ví dụ, trò chơi do CVCEC tự soạn.
   Song ngữ (nutEn). Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'cv-b3-08', bac: 3, so: 8, chuDiem: 'ca-dao-tuc-ngu', nutEn: true,
  nhan: { vi: 'Chương trình CVCEC · Bậc 3 · Bài 8', en: 'CVCEC Programme · Level 3 · Lesson 8' },
  ten: 'Thành ngữ trong đời sống', tenEn: 'Idioms in everyday life',
  mucTieu: { chu: 'Hôm nay tôi học: nhận ra và dùng vài thành ngữ quen thuộc trong câu.', en: 'Today’s lesson: recognising and using some common idioms in sentences.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Người', 'mà', 'tôi giúp', 'mới chân ướt chân ráo.'],
    congThuc: [
      { chu: { vi: 'người / việc', en: 'person / thing' } },
      { chu: 'mà', nhan: true },
      { chu: { vi: 'ai làm gì', en: 'who does what' } },
      { chu: { vi: 'thành ngữ', en: 'idiom' } }
    ],
    cau: [
      { chu: 'Bạn thực tập sinh mà chị nhận mới chân ướt chân ráo đến công ty.', en: 'The intern you took on has only just arrived at the company. (chân ướt chân ráo: newly arrived)' },
      { chu: 'Chuyến công tác của tôi thuận buồm xuôi gió.', en: 'My business trip went smoothly. (thuận buồm xuôi gió: plain sailing)' },
      { chu: 'Ba ngày đi năm thành phố thì chỉ là cưỡi ngựa xem hoa.', en: 'Five cities in three days is just a quick look. (cưỡi ngựa xem hoa: seeing things in a rush)' }
    ],
    tuMoi: [
      { chu: 'thành ngữ', nhan: { vi: 'cụm từ cố định, có nghĩa bóng', en: 'idiom' } },
      { chu: 'nghĩa đen', nhan: { vi: 'nghĩa của từng chữ', en: 'literal meaning' } },
      { chu: 'nghĩa bóng', nhan: { vi: 'nghĩa ẩn bên trong', en: 'figurative meaning' } },
      { chu: 'công tác', nhan: { vi: 'đi làm việc ở nơi khác', en: 'business trip' } },
      { chu: 'thực tập sinh', nhan: { vi: 'người mới đến học việc', en: 'intern' } }
    ]
  },
  troChoi: [
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn nghĩa của thành ngữ.', en: 'Listen, pick what the idiom means.' },
      luot: [
        { chu: 'Em mới chân ướt chân ráo đến Hà Nội, chưa biết đường.', tu: 'mới đến', dung: 0, en: 'I’ve only just arrived in Hà Nội and don’t know my way yet.', tranh: [
          { bieu: '🧳', ten: 'mới đến' },
          { bieu: '🌧️', ten: 'bị mưa ướt', loi: 'nghia', goiY: { vi: 'Thành ngữ không hiểu theo nghĩa đen. Nghe cả câu: “chưa biết đường”.', en: 'Idioms aren’t literal. Listen to the whole sentence: “chưa biết đường” (doesn’t know the way).' } },
          { bieu: '👣', ten: 'đi chân đất', loi: 'nghia', goiY: { vi: 'Thành ngữ không hiểu theo nghĩa đen. Nghe cả câu.', en: 'Idioms aren’t literal. Listen to the whole sentence.' } }
        ] },
        { chu: 'Anh ấy chỉ cưỡi ngựa xem hoa, nên không nhớ gì về bảo tàng.', tu: 'xem vội', dung: 2, en: 'He only rushed through, so he remembers nothing about the museum.', tranh: [
          { bieu: '🐎', ten: 'cưỡi ngựa', loi: 'nghia', goiY: { vi: 'Không phải nghĩa đen. Nghe: “không nhớ gì”.', en: 'Not literal. Listen: “không nhớ gì” (remembers nothing).' } },
          { bieu: '🌸', ten: 'ngắm hoa', loi: 'nghia', goiY: { vi: 'Không phải nghĩa đen. Nghe: “không nhớ gì”.', en: 'Not literal. Listen: “không nhớ gì” (remembers nothing).' } },
          { bieu: '👀', ten: 'xem vội' }
        ] },
        { chu: 'Tôi nhắc mãi mà con vẫn quên, đúng là nước đổ đầu vịt.', tu: 'nói mãi không nghe', dung: 1, en: 'I keep reminding my child but they still forget – it’s like water off a duck’s back.', tranh: [
          { bieu: '🦆', ten: 'con vịt', loi: 'nghia', goiY: { vi: 'Không phải nghĩa đen. Nghe: “nhắc mãi mà vẫn quên”.', en: 'Not literal. Listen: “nhắc mãi mà vẫn quên” (reminded but still forgets).' } },
          { bieu: '🙉', ten: 'nói mãi không nghe' },
          { bieu: '💧', ten: 'đổ nước', loi: 'nghia', goiY: { vi: 'Không phải nghĩa đen. Nghe cả câu.', en: 'Not literal. Listen to the whole sentence.' } }
        ] },
        { chu: 'Chuyến bay thuận buồm xuôi gió, chúng tôi đến sớm mười phút.', tu: 'suôn sẻ', dung: 0, en: 'The flight was plain sailing; we arrived ten minutes early.', tranh: [
          { bieu: '✅', ten: 'suôn sẻ' },
          { bieu: '⛵', ten: 'đi thuyền buồm', loi: 'nghia', goiY: { vi: 'Đây là chuyến bay. Nghe: “đến sớm”.', en: 'It’s a flight. Listen: “đến sớm” (arrived early).' } },
          { bieu: '🌬️', ten: 'gió to', loi: 'nghia', goiY: { vi: 'Không phải nghĩa đen. Nghe: “đến sớm”.', en: 'Not literal. Listen: “đến sớm” (arrived early).' } }
        ] },
        { chu: 'Bố mẹ tôi làm ruộng một nắng hai sương để nuôi con ăn học.', tu: 'rất vất vả', dung: 2, en: 'My parents toiled from dawn to dusk in the fields to put their children through school.', tranh: [
          { bieu: '☀️', ten: 'trời nắng', loi: 'nghia', goiY: { vi: 'Không phải nói thời tiết. Nghe: “để nuôi con ăn học”.', en: 'It’s not about weather. Listen: “để nuôi con ăn học” (to raise and educate their children).' } },
          { bieu: '🌫️', ten: 'sương mù', loi: 'nghia', goiY: { vi: 'Không phải nói thời tiết. Nghe cả câu.', en: 'It’s not about weather. Listen to the whole sentence.' } },
          { bieu: '💪', ten: 'rất vất vả' }
        ] },
        { chu: 'Đừng làm ếch ngồi đáy giếng, hãy đi xa để biết thêm.', tu: 'hiểu biết hẹp', dung: 1, en: 'Don’t be a frog at the bottom of a well – travel far and learn more.', tranh: [
          { bieu: '🐸', ten: 'con ếch', loi: 'nghia', goiY: { vi: 'Không phải nghĩa đen. Nghe: “đi xa để biết thêm”.', en: 'Not literal. Listen: “đi xa để biết thêm” (travel to learn more).' } },
          { bieu: '🤏', ten: 'hiểu biết hẹp' },
          { bieu: '🪣', ten: 'cái giếng', loi: 'nghia', goiY: { vi: 'Không phải nghĩa đen. Nghe cả câu.', en: 'Not literal. Listen to the whole sentence.' } }
        ] },
        { chu: 'Kế hoạch mà công ty đưa ra rất lớn, nhưng rồi đầu voi đuôi chuột.', tu: 'bắt đầu lớn, kết thúc nhỏ', dung: 0, en: 'The plan the company announced was huge, but it fizzled out.', tranh: [
          { bieu: '📉', ten: 'bắt đầu lớn, kết thúc nhỏ' },
          { bieu: '🐘', ten: 'con voi', loi: 'nghia', goiY: { vi: 'Không phải nghĩa đen. Nghe: “rất lớn, nhưng rồi…”.', en: 'Not literal. Listen: “rất lớn, nhưng rồi…” (huge, but then…).' } },
          { bieu: '🐭', ten: 'con chuột', loi: 'nghia', goiY: { vi: 'Không phải nghĩa đen. Nghe cả câu.', en: 'Not literal. Listen to the whole sentence.' } }
        ] }
      ] },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Em mới chân ướt chân', sau: 'đến công ty, mong mọi người giúp đỡ.', chon: ['ráo', 'khô', 'sạch'], dung: 0, en: 'I’ve only just joined the company and hope everyone will help me.',
          goiY: [ null,
            { vi: 'Thành ngữ cố định, không đổi từ: “chân ướt chân ráo”.', en: 'Idioms are fixed; don’t change the words: “chân ướt chân ráo”.' },
            { vi: 'Thành ngữ cố định: “chân ướt chân ráo”.', en: 'The fixed idiom is “chân ướt chân ráo”.' }
          ] },
        { truoc: 'Đi ba nước trong năm ngày thì chỉ là cưỡi ngựa xem', sau: 'thôi.', chon: ['hoa', 'phim', 'cảnh'], dung: 0, en: 'Three countries in five days is just a whirlwind look.',
          goiY: [ null,
            { vi: 'Thành ngữ cố định: “cưỡi ngựa xem hoa”.', en: 'The fixed idiom is “cưỡi ngựa xem hoa”.' },
            { vi: 'Nghĩa gần đúng, nhưng thành ngữ không đổi từ: “xem hoa”.', en: 'Close in meaning, but idioms don’t change: “xem hoa”.' }
          ] },
        { truoc: 'Người', sau: 'tôi muốn cảm ơn nhất là chị trưởng phòng.', chon: ['mà', 'thì', 'nên'], dung: 0, en: 'The person I most want to thank is the head of department.',
          goiY: [ null,
            { vi: 'Cần nói rõ người nào: “Người mà…”.', en: 'We need to say which person: “Người mà…”.' },
            { vi: '“nên” nói kết quả. Cần nói rõ người nào: “mà”.', en: '“nên” gives a result. We need to say which person: “mà”.' }
          ] },
        { truoc: 'Dự án', sau: 'phòng mình làm từ tháng trước sắp xong rồi.', chon: ['mà', 'vì', 'nhưng'], dung: 0, en: 'The project our department has worked on since last month is almost done.',
          goiY: [ null,
            { vi: '“vì” nêu lý do. Cần nói rõ dự án nào: “mà”.', en: '“vì” gives a reason. We need to say which project: “mà”.' },
            { vi: '“nhưng” nói ý trái ngược. Cần nói rõ dự án nào: “mà”.', en: '“nhưng” shows contrast. We need to say which project: “mà”.' }
          ] },
        { truoc: 'Nói mãi mà nó không nghe, đúng là nước đổ đầu', sau: '.', chon: ['vịt', 'gà', 'cá'], dung: 0, en: 'I keep telling him but he doesn’t listen – water off a duck’s back.',
          goiY: [ null,
            { vi: 'Thành ngữ cố định: “nước đổ đầu vịt”.', en: 'The fixed idiom is “nước đổ đầu vịt”.' },
            { vi: 'Thành ngữ cố định: “nước đổ đầu vịt”.', en: 'The fixed idiom is “nước đổ đầu vịt”.' }
          ] },
        { truoc: 'Việc', sau: 'tôi lo nhất là bài thuyết trình ngày mai.', chon: ['mà', 'nếu', 'tuy'], dung: 0, en: 'What I’m most worried about is tomorrow’s presentation.',
          goiY: [ null,
            { vi: '“nếu” nói giả định. Cần nói rõ việc nào: “mà”.', en: '“nếu” is a condition. We need to say which thing: “mà”.' },
            { vi: '“tuy” nói ý trái ngược. Cần nói rõ việc nào: “mà”.', en: '“tuy” shows contrast. We need to say which thing: “mà”.' }
          ] },
        { truoc: 'Chúc anh chị lên đường thuận buồm xuôi', sau: '!', chon: ['gió', 'nước', 'mưa'], dung: 0, en: 'Wishing you a smooth journey!',
          goiY: [ null,
            { vi: 'Thành ngữ cố định: “thuận buồm xuôi gió”.', en: 'The fixed idiom is “thuận buồm xuôi gió”.' },
            { vi: 'Thành ngữ cố định: “thuận buồm xuôi gió”.', en: 'The fixed idiom is “thuận buồm xuôi gió”.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: dt (người / việc), ma (mà), md, md2 (ai làm gì), vn (nhận xét, thành ngữ), chu (người), chi (chỉ), tn (thành ngữ), thoi (thôi)
      luot: [
        { manh: [['Người', 'dt'], ['mà', 'ma'], ['tôi giúp', 'md'], ['mới chân ướt chân ráo.', 'vn']], tron: [2, 0, 3, 1], en: 'The person I’m helping has only just arrived.' },
        { manh: [['Việc', 'dt'], ['mà', 'ma'], ['anh ấy làm', 'md'], ['đầu voi đuôi chuột.', 'vn']], tron: [3, 1, 0, 2], en: 'The job he did started big and fizzled out.' },
        { manh: [['Chuyến đi', 'dt'], ['mà', 'ma'], ['chúng tôi đặt', 'md'], ['thuận buồm xuôi gió.', 'vn']], tron: [1, 3, 2, 0], en: 'The trip we booked went smoothly.' },
        { manh: [['Những điều', 'dt'], ['mà', 'ma'], ['tôi nhắc', 'md'], ['như nước đổ đầu vịt.', 'vn']], tron: [2, 3, 0, 1], en: 'The things I remind them of are like water off a duck’s back.' },
        { manh: [['Bố mẹ tôi', 'chu'], ['làm ruộng', 'vn'], ['một nắng hai sương.', 'tn']], tron: [2, 0, 1], en: 'My parents toil in the fields from dawn to dusk.' },
        { manh: [['Họ', 'chu'], ['chỉ', 'chi'], ['cưỡi ngựa xem hoa', 'tn'], ['thôi.', 'thoi']], tron: [2, 3, 0, 1], en: 'They only took a quick look.' },
        { manh: [['Thành phố', 'dt'], ['mà', 'ma'], ['tôi', 'md'], ['mới chuyển đến', 'md2'], ['rất đẹp.', 'vn']], tron: [3, 1, 4, 0, 2], en: 'The city I’ve just moved to is very beautiful.' }
      ],
      goiY: {
        'dt>ma': { vi: '“mà” đứng sau người hoặc việc được nói tới.', en: '“mà” comes after the person or thing it describes.' },
        'dt>md': { vi: 'Bắt đầu bằng người hoặc việc được nói tới.', en: 'Start with the person or thing talked about.' },
        'dt>md2': { vi: 'Bắt đầu bằng người hoặc việc được nói tới.', en: 'Start with the person or thing talked about.' },
        'dt>vn': { vi: 'Bắt đầu bằng người hoặc việc được nói tới.', en: 'Start with the person or thing talked about.' },
        'ma>md': { vi: 'Sau danh từ là “mà”, rồi mới đến ai làm gì.', en: 'After the noun comes “mà”, then who does what.' },
        'ma>md2': { vi: 'Sau danh từ là “mà”, rồi mới đến ai làm gì.', en: 'After the noun comes “mà”, then who does what.' },
        'ma>vn': { vi: 'Sau danh từ là “mà”, rồi mới đến ai làm gì.', en: 'After the noun comes “mà”, then who does what.' },
        'md>md2': { vi: 'Nói người trước, rồi đến việc làm.', en: 'Say the person first, then the action.' },
        'md>vn': { vi: 'Nói ai làm gì trước, nhận xét để cuối câu.', en: 'Say who did what first; the comment goes at the end.' },
        'md2>vn': { vi: 'Nói ai làm gì trước, nhận xét để cuối câu.', en: 'Say who did what first; the comment goes at the end.' },
        'chu': { vi: 'Câu bắt đầu bằng người: “Bố mẹ tôi…”, “Họ…”.', en: 'Start with the person: “Bố mẹ tôi…”, “Họ…”.' },
        'vn>tn': { vi: 'Nói việc làm trước, thành ngữ để cuối câu.', en: 'Say the action first; the idiom goes at the end.' },
        'chi>tn': { vi: '“chỉ” đứng trước việc được nói tới.', en: '“chỉ” (only) comes before the action.' },
        'chi>thoi': { vi: '“chỉ” đứng trước việc, “thôi” đứng cuối câu.', en: '“chỉ” comes before the action, “thôi” at the end.' },
        '>thoi': { vi: '“thôi” đứng cuối câu.', en: '“thôi” goes at the end.' },
        'khac': { vi: 'Xem lại thứ tự từ; thành ngữ giữ nguyên, không tách.', en: 'Check the word order; idioms stay together.' }
      } }
  ],
  doanNghe: {
    bieu: '💬', kieu: { vi: 'Hội thoại', en: 'Conversation' },
    tinhHuong: { vi: 'Anh Hùng và chị Thu, hai đồng nghiệp, nói chuyện trong giờ nghỉ trưa.', en: 'Hùng and Thu, two colleagues, chat during their lunch break.' },
    cau: [
      '– Chị Thu ơi, chuyến công tác Đà Nẵng của chị thế nào?',
      '– Thuận buồm xuôi gió em ạ, khách hàng đồng ý ký hợp đồng ngay.',
      '– Hay quá! Chị có đi tham quan được nhiều không?',
      '– Không, chị chỉ cưỡi ngựa xem hoa thôi, vì lịch họp kín cả ba ngày.',
      '– À, còn bạn thực tập sinh mà chị nhận tuần trước thì sao?',
      '– Bạn ấy mới chân ướt chân ráo đến công ty, nhưng học rất nhanh.',
      '– Thế thì tốt. Em thì đang lo dự án mà phòng mình làm từ tháng trước.',
      '– Sao vậy em, có chuyện gì à?',
      '– Lúc đầu ai cũng hăng hái, bây giờ thì mỗi người một việc, em sợ đầu voi đuôi chuột chị ạ.',
      '– Em nên họp cả nhóm, nhắc lại mục tiêu mà mọi người đã thống nhất.',
      '– Em nhắc nhiều lần rồi, nhưng như nước đổ đầu vịt.',
      '– Vậy em thử chia việc nhỏ, ghi rõ ngày xong cho từng người xem.',
      '– Vâng, ý chị hay đấy, chiều nay em thử ngay.',
      '– Cố lên em, việc gì khó lúc đầu cũng thế cả.'
    ],
    dich: [
      '– Thu, how was your business trip to Đà Nẵng?',
      '– Plain sailing – the client agreed to sign the contract straight away.',
      '– Great! Did you get to see much?',
      '– No, I only had a whirlwind look, because my meetings filled all three days.',
      '– Oh, and how about the intern you took on last week?',
      '– She has only just arrived, but she learns very fast.',
      '– Good. I’m worried about the project our department started last month.',
      '– Why, what’s wrong?',
      '– At first everyone was keen, but now everyone is off doing their own thing; I’m afraid it will fizzle out.',
      '– You should meet with the whole team and remind them of the goals everyone agreed on.',
      '– I’ve reminded them many times, but it’s like water off a duck’s back.',
      '– Then try breaking it into small tasks, with a clear deadline for each person.',
      '– Yes, that’s a good idea – I’ll try it this afternoon.',
      '– Keep going – everything difficult is like that at first.'
    ],
    hoi: [
      { hoi: 'Chuyến công tác của chị Thu thế nào?', en: 'How was Thu’s business trip?', chon: ['Rất suôn sẻ', 'Gặp nhiều khó khăn', 'Bị huỷ'], chonEn: ['Very smooth', 'Full of problems', 'Cancelled'], dung: 0 },
      { hoi: 'Vì sao chị Thu chỉ “cưỡi ngựa xem hoa”?', en: 'Why did Thu only have a “whirlwind look”?', chon: ['Vì trời mưa', 'Vì lịch họp kín cả ba ngày', 'Vì chị không thích đi chơi'], chonEn: ['Because it rained', 'Because meetings filled all three days', 'Because she doesn’t like sightseeing'], dung: 1 },
      { hoi: '“Chân ướt chân ráo” nói gì về bạn thực tập sinh?', en: 'What does “chân ướt chân ráo” say about the intern?', chon: ['Bạn ấy mới đến', 'Bạn ấy bị ướt mưa', 'Bạn ấy làm việc chậm'], chonEn: ['She has just arrived', 'She got caught in the rain', 'She works slowly'], dung: 0 },
      { hoi: 'Anh Hùng lo điều gì?', en: 'What is Hùng worried about?', chon: ['Khách hàng không ký hợp đồng', 'Dự án bắt đầu tốt nhưng có thể kết thúc kém', 'Bạn thực tập sinh nghỉ việc'], chonEn: ['The client won’t sign', 'The project started well but may end badly', 'The intern will quit'], dung: 1 }
    ]
  },
  // Nhiệm vụ nói: ghi âm trên máy, tự đánh giá; không nhận dạng giọng nói, không gửi đi
  nhiemVu: {
    loai: 'noi',
    tinhHuong: { vi: 'Ở câu lạc bộ tiếng Việt, mỗi người kể một câu chuyện ngắn có thành ngữ. Đến lượt bạn.', en: 'At the Vietnamese club, everyone tells a short story with idioms. It’s your turn.' },
    y: [
      { vi: 'Kể một việc đã xảy ra với bạn (công việc, học tập, đi lại).', en: 'Tell something that happened to you (work, study, travel).' },
      { vi: 'Dùng ít nhất hai thành ngữ đã học.', en: 'Use at least two idioms from the lesson.' },
      { vi: 'Có một câu “… mà …” (người mà…, việc mà…).', en: 'Include one “… mà …” sentence (người mà…, việc mà…).' }
    ],
    cauTruc: { vi: 'người / việc / chuyến đi + mà + ai làm gì · chân ướt chân ráo · cưỡi ngựa xem hoa · thuận buồm xuôi gió · nước đổ đầu vịt', en: 'person / thing / trip + mà + who does what · chân ướt chân ráo (newly arrived) · cưỡi ngựa xem hoa (a quick look) · thuận buồm xuôi gió (plain sailing) · nước đổ đầu vịt (water off a duck’s back)' },
    mau: [
      'Năm ngoái, tôi mới chân ướt chân ráo đến Thành phố Hồ Chí Minh.',
      'Người mà tôi nhớ nhất là bác hàng xóm, bác chỉ đường cho tôi mỗi ngày.',
      'Tuần đầu, tôi đi thăm năm nơi trong một ngày, chỉ cưỡi ngựa xem hoa thôi.',
      'Sau đó tôi đi chậm hơn và học được nhiều hơn.',
      'Bây giờ công việc của tôi ở đây thuận buồm xuôi gió.'
    ],
    mauEn: [
      'Last year, I had only just arrived in Hồ Chí Minh City.',
      'The person I remember most is my neighbour, who showed me the way every day.',
      'In the first week I visited five places in one day – just a whirlwind look.',
      'After that I went more slowly and learned much more.',
      'Now my work here is plain sailing.'
    ]
  },
  qua: {
    bieu: '💧', ten: 'Uống nước nhớ nguồn',
    dong: [
      { chu: 'Uống nước nhớ nguồn: khi hưởng điều tốt, hãy nhớ người đã làm ra nó.', en: 'Drink water, remember its source: when you enjoy something good, remember who made it possible.' },
      { chu: 'Người Việt hay nhắc câu này vào ngày Nhà giáo hai mươi tháng mười một.', en: 'Vietnamese people often quote it on Teachers’ Day, 20 November.' },
      { chu: 'Uống nước nhớ nguồn.', en: 'Drink water, remember its source.', noi: true }
    ]
  },
  tiep: { href: '../cv-b3-09/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
