/* Chương trình CVCEC · Bậc 2 · Bài 9 (cv-b2-09) – theo khung CVCEC duyệt 30-11-2026.
   Chủ điểm: so-thich (sở thích, thể thao). Ngữ pháp vui: ôn thích + động từ và so sánh (thích A hơn B).
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách). Bộ máy: chuong-trinh/cv.js (khuôn bài mẫu cv-b2-01).
   Chữ { vi, en }: lời hướng dẫn, giải thích (đổi theo VI/EN). Chữ thường: câu chữ bài học, luôn tiếng Việt. */
const BAI_HOC = {
  ma: 'cv-b2-09', bac: 2, so: 9, chuDiem: 'so-thich',
  nhan: { vi: 'Chương trình CVCEC · Bậc 2 · Bài 9', en: 'CVCEC Programme · Level 2 · Lesson 9' },
  ten: 'Sở thích, thể thao', tenEn: 'Hobbies and sport',
  mucTieu: { chu: 'Hôm nay tôi học: nói điều mình thích, không thích và lý do ngắn.', en: 'Today’s lesson: saying what you like and don’t like, with a short reason.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Tôi', 'thích', 'bơi', 'hơn chạy.'],
    congThuc: [
      { chu: { vi: 'người', en: 'person' } },
      { chu: 'thích', nhan: true },
      { chu: { vi: 'việc A', en: 'activity A' } },
      { chu: 'hơn', nhan: true },
      { chu: { vi: 'việc B', en: 'activity B' } }
    ],
    cau: [
      { chu: 'Tôi thích chơi cầu lông vì vui và khoẻ người.', en: 'I like playing badminton because it’s fun and keeps me fit.' },
      { chu: 'Chị ấy không thích chạy bộ.', en: 'She doesn’t like running.' },
      { chu: 'Anh ấy thích bơi hơn chạy.', en: 'He prefers swimming to running.' }
    ]
  },
  troChoi: [
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (người), kh (không), tt (thích), dt (việc thích), ss (hơn), bo (việc kia, thời gian)
      luot: [
        { manh: [['Tôi', 'chu'], ['thích', 'tt'], ['đọc sách', 'dt'], ['vào cuối tuần.', 'bo']], tron: [2, 3, 0, 1] },
        { manh: [['Em', 'chu'], ['không', 'kh'], ['thích', 'tt'], ['chơi điện tử.', 'dt']], tron: [2, 3, 1, 0] },
        { manh: [['Anh ấy', 'chu'], ['thích', 'tt'], ['đạp xe', 'dt'], ['hơn', 'ss'], ['đi bộ.', 'bo']], tron: [4, 1, 3, 0, 2] },
        { manh: [['Chị ấy', 'chu'], ['thích', 'tt'], ['nấu ăn', 'dt'], ['cho cả nhà.', 'bo']], tron: [3, 1, 0, 2] },
        { manh: [['Tôi', 'chu'], ['không', 'kh'], ['thích', 'tt'], ['xem bóng đá.', 'dt']], tron: [3, 2, 0, 1] },
        { manh: [['Bố tôi', 'chu'], ['thích', 'tt'], ['câu cá', 'dt'], ['hơn', 'ss'], ['chơi cờ.', 'bo']], tron: [2, 4, 0, 3, 1] },
        { manh: [['Các bạn ấy', 'chu'], ['thích', 'tt'], ['chơi bóng chuyền', 'dt'], ['sau giờ học.', 'bo']], tron: [1, 3, 2, 0] }
      ],
      goiY: {
        'tt>dt': { vi: '“thích” đứng trước việc mình thích.', en: '“thích” comes before the activity.' },
        'tt>ss': { vi: '“thích” đứng trước việc mình thích.', en: '“thích” comes before the activity.' },
        'tt>bo': { vi: '“thích” đứng trước việc mình thích.', en: '“thích” comes before the activity.' },
        'kh>tt': { vi: '“không” đứng trước “thích”.', en: '“không” comes before “thích”.' },
        'kh>dt': { vi: '“không” đứng trước “thích”.', en: '“không” comes before “thích”.' },
        'dt>ss': { vi: 'Việc mình thích đứng ngay sau “thích”.', en: 'The activity comes right after “thích”.' },
        'dt>bo': { vi: 'Việc mình thích đứng ngay sau “thích”.', en: 'The activity comes right after “thích”.' },
        'ss>bo': { vi: '“hơn” đứng giữa hai việc.', en: '“hơn” goes between the two activities.' },
        'chu': { vi: 'Câu bắt đầu bằng người.', en: 'Start with the person.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } },
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn việc người đó thích.', en: 'Listen, pick what they like.' },
      luot: [
        { chu: 'Cuối tuần, Hoa thích đi bơi.', tu: 'bơi', dung: 0, tranh: [
          { bieu: '🏊', ten: 'bơi' },
          { bieu: '🚴', ten: 'đạp xe', loi: 'nghia', goiY: { vi: 'Nghe lại việc sau “thích”.', en: 'Listen again for the activity after “thích”.' } },
          { bieu: '📚', ten: 'đọc sách', loi: 'nghia', goiY: { vi: 'Nghe lại việc sau “thích”.', en: 'Listen again for the activity after “thích”.' } }
        ] },
        { chu: 'Anh Minh thích đá cầu hơn đá bóng.', tu: 'đá cầu', dung: 1, tranh: [
          { bieu: '⚽', ten: 'đá bóng', loi: 'ngu-phap', goiY: { vi: '“thích A hơn B”: A là việc thích hơn.', en: '“thích A hơn B”: A is the one he prefers.' } },
          { bieu: '🪶', ten: 'đá cầu' },
          { bieu: '🏓', ten: 'bóng bàn', loi: 'nghia', goiY: { vi: 'Nghe lại việc sau “thích”.', en: 'Listen again for the activity after “thích”.' } }
        ] },
        { chu: 'Chị Lan không thích chạy bộ, chị thích tập yoga.', tu: 'tập yoga', dung: 2, tranh: [
          { bieu: '🏃', ten: 'chạy bộ', loi: 'ngu-phap', goiY: { vi: '“không thích chạy bộ”: nghe tiếp phần sau.', en: '“không thích chạy bộ” (doesn’t like running): listen to the end.' } },
          { bieu: '🎤', ten: 'hát karaoke', loi: 'nghia', goiY: { vi: 'Câu không nói việc này.', en: 'This activity is not mentioned.' } },
          { bieu: '🧘', ten: 'tập yoga' }
        ] },
        { chu: 'Chị Mai thích chụp ảnh khi đi du lịch.', tu: 'chụp ảnh', dung: 2, tranh: [
          { bieu: '🎨', ten: 'vẽ tranh', loi: 'nghia', goiY: { vi: 'Nghe lại việc sau “thích”.', en: 'Listen again for the activity after “thích”.' } },
          { bieu: '🎸', ten: 'chơi đàn ghi-ta', loi: 'nghia', goiY: { vi: 'Nghe lại việc sau “thích”.', en: 'Listen again for the activity after “thích”.' } },
          { bieu: '📷', ten: 'chụp ảnh' }
        ] },
        { chu: 'Ông tôi thích chơi cờ tướng hơn đọc báo.', tu: 'cờ tướng', dung: 0, tranh: [
          { bieu: '♟️', ten: 'chơi cờ tướng' },
          { bieu: '📰', ten: 'đọc báo', loi: 'ngu-phap', goiY: { vi: '“thích A hơn B”: A là việc thích hơn.', en: '“thích A hơn B”: A is the one he prefers.' } },
          { bieu: '🎣', ten: 'câu cá', loi: 'nghia', goiY: { vi: 'Câu không nói việc này.', en: 'This activity is not mentioned.' } }
        ] },
        { chu: 'Tôi không thích bơi, tôi thích leo núi.', tu: 'leo núi', dung: 1, tranh: [
          { bieu: '🏊', ten: 'bơi', loi: 'ngu-phap', goiY: { vi: '“không thích bơi”: nghe tiếp phần sau.', en: '“không thích bơi” (doesn’t like swimming): listen to the end.' } },
          { bieu: '🧗', ten: 'leo núi' },
          { bieu: '⛷️', ten: 'trượt tuyết', loi: 'nghia', goiY: { vi: 'Câu không nói việc này.', en: 'This activity is not mentioned.' } }
        ] },
        { chu: 'Cuối tuần, anh Nam thích đi xem phim.', tu: 'xem phim', dung: 2, tranh: [
          { bieu: '🎤', ten: 'hát karaoke', loi: 'nghia', goiY: { vi: 'Nghe lại việc sau “thích”.', en: 'Listen again for the activity after “thích”.' } },
          { bieu: '🛍️', ten: 'đi mua sắm', loi: 'nghia', goiY: { vi: 'Nghe lại việc sau “thích”.', en: 'Listen again for the activity after “thích”.' } },
          { bieu: '🎬', ten: 'xem phim' }
        ] }
      ] },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Tôi thích bơi', sau: 'chạy, vì bơi mát hơn.', chon: ['hơn', 'nhất', 'bằng'], dung: 0,
          goiY: [ null,
            { vi: 'So hai việc: “thích A hơn B”.', en: 'Two activities: “thích A hơn B”.' },
            { vi: 'So hai việc: “thích A hơn B”.', en: 'Two activities: “thích A hơn B”.' }
          ] },
        { truoc: 'Tôi thích bóng rổ', sau: 'trong các môn thể thao.', chon: ['hơn', 'bằng', 'nhất'], dung: 2,
          goiY: [
            { vi: '“Trong các môn”: so với tất cả.', en: '“Of all sports”: compared with all of them.' },
            { vi: '“Trong các môn”: so với tất cả.', en: '“Of all sports”: compared with all of them.' }, null
          ] },
        { truoc: 'Anh ấy rất', sau: 'chơi cờ tướng. Tối nào cũng chơi.', chon: ['cần', 'thích', 'muốn'], dung: 1,
          goiY: [
            { vi: '“Tối nào cũng chơi”: đó là sở thích.', en: '“Plays every evening”: it’s a hobby.' }, null,
            { vi: '“muốn” là mong làm. Đây là sở thích.', en: '“muốn” is a wish; this is a hobby.' }
          ] },
        { truoc: 'Tôi thích đi bộ', sau: 'đi xe đạp, vì đi bộ chậm và thư thả hơn.', chon: ['nhất', 'hơn', 'bằng'], dung: 1,
          goiY: [
            { vi: 'So hai việc: “thích A hơn B”.', en: 'Two activities: “thích A hơn B”.' }, null,
            { vi: 'So hai việc: “thích A hơn B”.', en: 'Two activities: “thích A hơn B”.' }
          ] },
        { truoc: 'Trong các môn thể thao, tôi thích bơi', sau: 'vì mùa hè bơi rất mát.', chon: ['hơn', 'nhất', 'bằng'], dung: 1,
          goiY: [
            { vi: '“Trong các môn”: so với tất cả.', en: '“Of all sports”: compared with all of them.' }, null,
            { vi: '“Trong các môn”: so với tất cả.', en: '“Of all sports”: compared with all of them.' }
          ] },
        { truoc: 'Tôi', sau: 'thích chơi điện tử, vì chơi lâu bị mỏi mắt.', chon: ['rất', 'không', 'cần'], dung: 1,
          goiY: [
            { vi: '“Bị mỏi mắt”: lý do không thích.', en: '“Tired eyes”: a reason for not liking it.' }, null,
            { vi: '“Cần” không đi trước “thích”.', en: '“Cần” doesn’t go before “thích”.' }
          ] },
        { truoc: 'Anh ấy rất thích bóng đá. Tuần sau anh ấy', sau: 'đi xem trận chung kết.', chon: ['đã', 'sẽ', 'đang', '∅'], dung: 1, cungDung: [3],
          ghiChu: { vi: 'Khi đã có từ chỉ thời gian, “sẽ” thường có thể bỏ.', en: 'When the sentence already has a time word, “sẽ” can usually be left out.' },
          goiY: [
            { vi: '“Tuần sau” là tương lai: dùng “sẽ” hoặc bỏ trống.', en: '“Tuần sau” (next week) is the future: use “sẽ” or no word.' }, null,
            { vi: '“Tuần sau” là tương lai: dùng “sẽ” hoặc bỏ trống.', en: '“Tuần sau” (next week) is the future: use “sẽ” or no word.' }, null
          ] }
      ] }
  ],
  // Đợt C: đoạn nghe (tính vào Nghe) và nhiệm vụ nói (giới thiệu sở thích, ghi âm chỉ trên máy)
  doanNghe: {
    bieu: '🎙️', kieu: { vi: 'Lời giới thiệu', en: 'Self-introduction' },
    tinhHuong: { vi: 'Một thành viên mới giới thiệu sở thích ở câu lạc bộ tiếng Việt.', en: 'A new member talks about his hobbies at a Vietnamese club.' },
    mien: { vi: '“Gỏi cuốn” (miền Nam) = “nem cuốn” (miền Bắc).', en: '“Gỏi cuốn” (South) = “nem cuốn” (North): fresh spring rolls.' },
    cau: [
      'Xin chào mọi người, tôi tên là Daniel, tôi đến từ Canada.',
      'Tôi học tiếng Việt được sáu tháng rồi.',
      'Lúc rảnh, tôi thích nấu món ăn Việt Nam, nhất là phở và gỏi cuốn.',
      'Tôi cũng thích chơi thể thao.',
      'Mùa hè tôi thích đạp xe, còn mùa đông tôi thích trượt băng.',
      'Tôi thích đạp xe hơn chạy bộ, vì đạp xe đi được xa và ngắm được nhiều cảnh đẹp.',
      'Tôi không thích xem ti vi lắm, vì tôi thấy hơi chán.',
      'Vợ tôi là người Việt, cô ấy thích hát karaoke nhất.',
      'Cuối tuần nào cô ấy cũng rủ tôi đi hát, nhưng tôi hát dở lắm!',
      'Bạn nào thích đạp xe thì cuối tuần đi cùng tôi nhé.',
      'Tôi mong được làm quen với các bạn. Cảm ơn mọi người!'
    ],
    hoi: [
      { hoi: 'Daniel thích nấu món gì?', en: 'What does Daniel like to cook?', chon: ['Bún chả và nem rán', 'Phở và gỏi cuốn', 'Cơm tấm'], dung: 1 },
      { hoi: 'Vì sao Daniel thích đạp xe hơn chạy bộ?', en: 'Why does Daniel prefer cycling to running?', chon: ['Vì đạp xe đi được xa, ngắm được cảnh đẹp', 'Vì đạp xe nhanh hơn ô tô', 'Vì vợ anh ấy thích đạp xe'], dung: 0 },
      { hoi: 'Daniel không thích làm gì lắm?', en: 'What doesn’t Daniel really like doing?', chon: ['Trượt băng', 'Xem ti vi', 'Nấu ăn'], dung: 1 },
      { hoi: 'Vợ Daniel thích gì nhất?', en: 'What does Daniel’s wife like most?', chon: ['Hát karaoke', 'Đạp xe', 'Trượt băng'], dung: 0 }
    ]
  },
  nhiemVu: {
    loai: 'noi',
    tinhHuong: { vi: 'Ở câu lạc bộ tiếng Việt, mọi người giới thiệu sở thích. Đến lượt bạn.', en: 'At the Vietnamese club, everyone shares their hobbies. It’s your turn.' },
    y: [
      { vi: 'Hai việc bạn thích làm lúc rảnh, kèm lý do (vì…).', en: 'Two things you like doing in your free time, with a reason (vì…).' },
      { vi: 'Một việc bạn không thích.', en: 'One thing you don’t like.' },
      { vi: 'So sánh: thích A hơn B.', en: 'Compare: thích A hơn B.' }
    ],
    cauTruc: { vi: 'thích / không thích + việc · thích A hơn B · vì…', en: 'thích / không thích + activity · thích A hơn B · vì…' },
    mau: [
      'Lúc rảnh, tôi thích đọc sách và chơi cầu lông.',
      'Tôi thích chơi cầu lông vì vui và khoẻ người.',
      'Tôi không thích chạy bộ, vì tôi thấy hơi mệt.',
      'Tôi thích bơi hơn chạy bộ.'
    ]
  },
  qua: {
    bieu: '🪶', ten: 'Đá cầu',
    dong: [
      { chu: 'Đá cầu là trò chơi quen thuộc ở công viên, sân trường, vỉa hè.', en: 'Đá cầu (shuttlecock kicking) is a familiar game in parks, schoolyards and on pavements.' },
      { chu: 'Người chơi dùng chân giữ quả cầu bay trên không, không để rơi.', en: 'Players use their feet to keep the shuttlecock in the air.' },
      { chu: 'Sáng mai mình đi đá cầu nhé!', en: 'Let’s go and play đá cầu tomorrow morning!', noi: true }
    ]
  },
  tiep: { href: '../cv-b2-10/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
