/* Chương trình CVCEC · Bậc 4 · Bài 6 (cv-b4-06) – theo khung CVCEC duyệt 30-11-2026, soạn Đợt G (03-12-2026).
   Chủ điểm: lap-luan (thuyết trình ngắn). Ngữ pháp vui: liên kết đoạn – trước hết, ngoài ra, cuối cùng (np-b4-lien-ket).
   Mọi câu, bài thuyết trình mẫu do CVCEC tự soạn. Bộ máy: chuong-trinh/cv.js.
   Bậc 4: tiếng Anh chỉ cho hướng dẫn, gợi ý và từ khó (nút EN).
   Nhiệm vụ: Nói – thuyết trình 2 phút. (Bài chẵn nhưng tên bài là "Thuyết trình ngắn" nên đổi chỗ với cv-b4-09 "Viết bài nêu quan điểm";
   Bậc 4 vẫn 5 bài Nói, 5 bài Viết.) Bài tiếp: cv-b4-07. */
const BAI_HOC = {
  ma: 'cv-b4-06', bac: 4, so: 6, chuDiem: 'lap-luan', nutEn: true,
  nhan: { vi: 'Chương trình CVCEC · Bậc 4 · Bài 6', en: 'CVCEC Programme · Level 4 · Lesson 6' },
  ten: 'Thuyết trình ngắn', tenEn: 'A short presentation',
  // đối chiếu B4 · Nói 2
  mucTieu: { chu: 'Hôm nay tôi học: thuyết trình ngắn và trả lời câu hỏi.', en: 'Today’s lesson: giving a short presentation and answering questions.' },
  kyNang: ['nghe', 'noi', 'doc'],
  mau: {
    hinhDong: ['Trước hết,', 'ngoài ra,', 'cuối cùng,', 'tóm lại.'],
    noi: '→',
    congThuc: [
      { chu: { vi: 'mở đầu', en: 'opening' } },
      { chu: 'trước hết', nhan: true },
      { chu: 'ngoài ra', nhan: true },
      { chu: 'cuối cùng', nhan: true },
      { chu: { vi: 'kết luận', en: 'conclusion' } }
    ],
    cau: [
      { chu: 'Hôm nay tôi xin giới thiệu về Tết Trung thu.', en: 'Opening: today I’d like to talk about the Mid-Autumn Festival.' },
      { chu: 'Trước hết, Trung thu là ngày rằm tháng Tám âm lịch.', en: 'First point: Mid-Autumn falls on the 15th day of the 8th lunar month.' },
      { chu: 'Tóm lại, Trung thu là ngày đoàn tụ. Xin cảm ơn mọi người đã lắng nghe.', en: 'Conclusion: in short, Mid-Autumn is a day for family reunion. Thank you for listening.' }
    ],
    tuMoi: [
      { chu: 'thuyết trình', nhan: { vi: 'trình bày một chủ đề trước nhiều người', en: 'give a presentation' }, en: 'thuyết trình = presentation · dàn ý = outline · ý chính = main point · tóm lại = in short · lắng nghe = listen attentively' },
      { chu: 'dàn ý', nhan: { vi: 'các ý chính xếp theo thứ tự', en: 'outline' } },
      { chu: 'ý chính', nhan: { vi: 'điều quan trọng nhất của một phần', en: 'main point' } },
      { chu: 'tóm lại', nhan: { vi: 'nói gọn lại để kết thúc', en: 'in short' } },
      { chu: 'lắng nghe', nhan: { vi: 'nghe chăm chú', en: 'listen attentively' } }
    ],
    ghiNho: { vi: 'Mở – thân – kết: Hôm nay tôi xin giới thiệu… → Trước hết… Tiếp theo / Ngoài ra… Cuối cùng… → Tóm lại… Xin cảm ơn… Nêu ví dụ: Ví dụ / Chẳng hạn…', en: 'Open – body – close: Hôm nay tôi xin giới thiệu… → Trước hết… Tiếp theo / Ngoài ra… Cuối cùng… → Tóm lại… Xin cảm ơn… Examples: Ví dụ / Chẳng hạn…' }
  },
  troChoi: [
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ nối đúng.', en: 'Choose the right linking word.' },
      luot: [
        { truoc: 'Hôm nay tôi xin trình bày ba ý.', sau: ', đọc sách giúp mở rộng hiểu biết.', chon: ['Cuối cùng', 'Trước hết', 'Tóm lại'], dung: 1,
          goiY: [
            { vi: 'Đây là ý đầu tiên: “Trước hết”.', en: 'This is the first point: “Trước hết”.' }, null,
            { vi: 'Chưa đến lúc kết luận: “Trước hết”.', en: 'It’s not time to conclude yet: “Trước hết”.' }
          ] },
        { truoc: 'Đọc sách giúp mở rộng hiểu biết.', sau: ', đọc sách còn giúp ta ngủ ngon hơn.', chon: ['Ngoài ra', 'Trước hết', 'Tuy nhiên'], dung: 0,
          goiY: [ null,
            { vi: 'Đây là ý thêm vào ý trước: “Ngoài ra”.', en: 'This adds to the previous point: “Ngoài ra”.' },
            { vi: '“Tuy nhiên” báo ý ngược; ở đây thêm ý cùng chiều: “Ngoài ra”.', en: '“Tuy nhiên” signals a contrast; here it’s an extra point: “Ngoài ra”.' }
          ] },
        { truoc: 'Cuối cùng, đọc sách giúp ta viết tốt hơn.', sau: ', đọc sách mỗi ngày mang lại nhiều lợi ích.', chon: ['Trước hết', 'Ví dụ', 'Tóm lại'], dung: 2,
          goiY: [
            { vi: 'Sau “Cuối cùng” là câu kết: “Tóm lại”.', en: 'After “Cuối cùng” comes the wrap-up: “Tóm lại”.' },
            { vi: 'Câu này gói lại các ý, không phải ví dụ: “Tóm lại”.', en: 'This sums up, it isn’t an example: “Tóm lại”.' }, null
          ] },
        { truoc: 'Đọc sách giúp ta biết thêm nhiều điều.', sau: ', đọc sách lịch sử giúp ta hiểu về một đất nước.', chon: ['Tóm lại', 'Ví dụ', 'Cuối cùng'], dung: 1,
          goiY: [
            { vi: 'Câu sau nêu một trường hợp cụ thể: “Ví dụ”.', en: 'The next sentence gives a specific case: “Ví dụ”.' }, null,
            { vi: 'Câu sau nêu một trường hợp cụ thể: “Ví dụ”.', en: 'The next sentence gives a specific case: “Ví dụ”.' }
          ] },
        { truoc: 'Bài thuyết trình của tôi đến đây là hết. Xin cảm ơn mọi người đã', sau: '.', chon: ['trình bày', 'lắng nghe', 'nói chuyện'], dung: 1,
          goiY: [
            { vi: 'Người trình bày là bạn; người nghe thì “lắng nghe”.', en: 'You did the presenting; the audience “lắng nghe” (listened).' }, null,
            { vi: 'Cảm ơn người nghe đã nghe chăm chú: “lắng nghe”.', en: 'Thank the audience for listening: “lắng nghe”.' }
          ] },
        { truoc: 'Bây giờ, có ai muốn đặt', sau: 'không ạ?', chon: ['câu hỏi', 'dàn ý', 'câu trả lời'], dung: 0,
          goiY: [ null,
            { vi: 'Cuối bài, mời người nghe hỏi: “đặt câu hỏi”.', en: 'At the end, invite questions: “đặt câu hỏi”.' },
            { vi: 'Người nghe đặt câu hỏi, người thuyết trình trả lời.', en: 'The audience asks; the presenter answers.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: lk (từ liên kết), chu, v (động từ), bo; cam (Xin cảm ơn), nn (người được cảm ơn), da (đã)
      luot: [
        { manh: [['Trước hết,', 'lk'], ['tôi', 'chu'], ['xin giới thiệu', 'v'], ['về bản thân.', 'bo']], tron: [2, 0, 3, 1] },
        { manh: [['Ngoài ra,', 'lk'], ['phở', 'chu'], ['còn là', 'v'], ['món ăn sáng quen thuộc.', 'bo']], tron: [3, 1, 0, 2] },
        { manh: [['Cuối cùng,', 'lk'], ['chúng ta', 'chu'], ['cần', 'v'], ['trồng thêm cây xanh.', 'bo']], tron: [1, 3, 2, 0] },
        { manh: [['Tóm lại,', 'lk'], ['học ngoại ngữ', 'chu'], ['mang lại', 'v'], ['nhiều cơ hội.', 'bo']], tron: [3, 2, 0, 1] },
        { manh: [['Xin cảm ơn', 'cam'], ['mọi người', 'nn'], ['đã', 'da'], ['lắng nghe.', 'bo']], tron: [2, 3, 1, 0] },
        { manh: [['Sau đây,', 'lk'], ['tôi', 'chu'], ['xin trả lời', 'v'], ['câu hỏi của các bạn.', 'bo']], tron: [2, 0, 3, 1] }
      ],
      goiY: {
        'lk>chu': { vi: 'Từ liên kết (trước hết, ngoài ra, cuối cùng, tóm lại…) đứng đầu câu.', en: 'The linking word goes at the start.' },
        'lk>v': { vi: 'Từ liên kết (trước hết, ngoài ra, cuối cùng, tóm lại…) đứng đầu câu.', en: 'The linking word goes at the start.' },
        'lk>bo': { vi: 'Từ liên kết (trước hết, ngoài ra, cuối cùng, tóm lại…) đứng đầu câu.', en: 'The linking word goes at the start.' },
        'cam>nn': { vi: 'Câu cảm ơn bắt đầu bằng “Xin cảm ơn”.', en: 'Start with “Xin cảm ơn”.' },
        'cam>da': { vi: 'Câu cảm ơn bắt đầu bằng “Xin cảm ơn”.', en: 'Start with “Xin cảm ơn”.' },
        'cam>bo': { vi: 'Câu cảm ơn bắt đầu bằng “Xin cảm ơn”.', en: 'Start with “Xin cảm ơn”.' },
        '>chu': { vi: 'Sau từ liên kết là chủ ngữ.', en: 'The subject follows the linking word.' },
        '>v': { vi: 'Động từ đứng ngay sau chủ ngữ.', en: 'The verb comes right after the subject.' },
        '>nn': { vi: 'Cảm ơn ai: “mọi người” đứng ngay sau “Xin cảm ơn”.', en: 'Who you thank, “mọi người”, comes right after “Xin cảm ơn”.' },
        '>da': { vi: '“đã” đứng ngay trước “lắng nghe”.', en: '“đã” comes right before “lắng nghe”.' },
        '>bo': { vi: 'Phần bổ sung đứng cuối câu.', en: 'The rest goes at the end.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } },
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe câu, chọn phần của bài.', en: 'Listen, pick the part of the talk.' },
      luot: [
        { chu: 'Xin chào mọi người, hôm nay tôi xin nói về thói quen đọc sách.', tu: 'mở đầu', dung: 0, tranh: [
          { bieu: '👋', ten: 'mở đầu' },
          { bieu: '➕', ten: 'thêm ý', loi: 'nghia', goiY: { vi: '“Xin chào… hôm nay tôi xin nói về…”: phần mở đầu.', en: '“Hello… today I’ll talk about…”: the opening.' } },
          { bieu: '🏁', ten: 'kết luận', loi: 'nghia', goiY: { vi: '“Xin chào… hôm nay tôi xin nói về…”: phần mở đầu.', en: '“Hello… today I’ll talk about…”: the opening.' } }
        ] },
        { chu: 'Ngoài ra, đọc sách còn giúp giảm căng thẳng.', tu: 'thêm ý', dung: 1, tranh: [
          { bieu: '👋', ten: 'mở đầu', loi: 'nghia', goiY: { vi: '“Ngoài ra… còn…”: thêm một ý.', en: '“Ngoài ra… còn…”: an extra point.' } },
          { bieu: '➕', ten: 'thêm ý' },
          { bieu: '❓', ten: 'mời đặt câu hỏi', loi: 'nghia', goiY: { vi: '“Ngoài ra… còn…”: thêm một ý.', en: '“Ngoài ra… còn…”: an extra point.' } }
        ] },
        { chu: 'Tóm lại, mỗi ngày đọc hai mươi phút là đủ.', tu: 'kết luận', dung: 2, tranh: [
          { bieu: '1️⃣', ten: 'ý thứ nhất', loi: 'nghia', goiY: { vi: '“Tóm lại”: phần kết luận.', en: '“Tóm lại”: the conclusion.' } },
          { bieu: '💡', ten: 'ví dụ', loi: 'nghia', goiY: { vi: '“Tóm lại”: phần kết luận.', en: '“Tóm lại”: the conclusion.' } },
          { bieu: '🏁', ten: 'kết luận' }
        ] },
        { chu: 'Bây giờ, ai có câu hỏi thì xin mời ạ.', tu: 'mời đặt câu hỏi', dung: 0, tranh: [
          { bieu: '❓', ten: 'mời đặt câu hỏi' },
          { bieu: '🏁', ten: 'kết luận', loi: 'nghia', goiY: { vi: '“ai có câu hỏi thì xin mời”: mời người nghe hỏi.', en: '“anyone with a question, please”: inviting questions.' } },
          { bieu: '➕', ten: 'thêm ý', loi: 'nghia', goiY: { vi: '“ai có câu hỏi thì xin mời”: mời người nghe hỏi.', en: '“anyone with a question, please”: inviting questions.' } }
        ] },
        { chu: 'Trước hết, xin nói về lợi ích của việc đọc sách.', tu: 'ý thứ nhất', dung: 1, tranh: [
          { bieu: '💡', ten: 'ví dụ', loi: 'nghia', goiY: { vi: '“Trước hết”: ý thứ nhất.', en: '“Trước hết”: the first point.' } },
          { bieu: '1️⃣', ten: 'ý thứ nhất' },
          { bieu: '🏁', ten: 'kết luận', loi: 'nghia', goiY: { vi: '“Trước hết”: ý thứ nhất.', en: '“Trước hết”: the first point.' } }
        ] },
        { chu: 'Chẳng hạn, tôi đọc truyện cổ tích để học từ mới.', tu: 'ví dụ', dung: 2, tranh: [
          { bieu: '1️⃣', ten: 'ý thứ nhất', loi: 'nghia', goiY: { vi: '“Chẳng hạn” = ví dụ.', en: '“Chẳng hạn” = for example.' } },
          { bieu: '👋', ten: 'mở đầu', loi: 'nghia', goiY: { vi: '“Chẳng hạn” = ví dụ.', en: '“Chẳng hạn” = for example.' } },
          { bieu: '💡', ten: 'ví dụ' }
        ] }
      ] }
  ],
  doanNghe: {
    bieu: '🎤', kieu: { vi: 'Bài thuyết trình mẫu', en: 'Model presentation' },
    tinhHuong: { vi: 'Chị Anna thuyết trình ở lớp tiếng Việt về chợ nổi Cái Răng (Cần Thơ). Chú ý các từ nối.', en: 'Anna gives a talk in her Vietnamese class about Cái Răng floating market (Cần Thơ). Notice the linking words.' },
    cau: [
      'Xin chào thầy và các bạn. Hôm nay tôi xin giới thiệu về chợ nổi Cái Răng ở Cần Thơ.',
      'Bài thuyết trình của tôi có ba phần: chợ nổi là gì, cách mua bán, và vì sao nên đến đó.',
      'Trước hết, chợ nổi là gì?',
      'Đó là chợ họp ngay trên sông, người mua và người bán đều ngồi trên thuyền.',
      'Chợ nổi Cái Răng họp từ khoảng năm giờ sáng và đông nhất lúc sáu, bảy giờ.',
      'Tiếp theo, tôi xin nói về cách mua bán ở chợ.',
      'Mỗi thuyền dựng một cây sào cao, người miền Tây gọi là cây bẹo.',
      'Trên cây bẹo, người ta treo thứ mình bán, như bí đỏ, khoai lang, quả dứa, miền Nam gọi là trái thơm.',
      'Nhìn cây bẹo, khách biết ngay thuyền bán gì mà không cần rao.',
      'Ngoài ra, ở chợ còn có thuyền bán hủ tiếu, cà phê cho khách ăn sáng ngay trên sông.',
      'Cuối cùng, vì sao chúng ta nên đến chợ nổi?',
      'Theo tôi, chợ nổi không những là nơi mua bán mà còn là nét văn hoá sông nước của miền Tây.',
      'Tóm lại, nếu có dịp đến Cần Thơ, các bạn hãy dậy sớm đi chợ nổi một lần.',
      'Bài thuyết trình của tôi đến đây là hết. Xin cảm ơn mọi người đã lắng nghe.',
      'Các bạn có câu hỏi nào không ạ?'
    ],
    hoi: [
      { hoi: 'Bài thuyết trình có mấy phần?', chon: ['Hai phần', 'Ba phần', 'Bốn phần'], dung: 1 },
      { hoi: 'Người bán ở chợ nổi cho khách biết mình bán gì bằng cách nào?', chon: ['Rao thật to', 'Treo hàng lên cây bẹo', 'Viết bảng giá'], dung: 1 },
      { hoi: 'Từ nối nào mở đầu phần kết luận?', chon: ['Trước hết', 'Ngoài ra', 'Tóm lại'], dung: 2 },
      { hoi: 'Theo Anna, ngoài là nơi mua bán, chợ nổi còn là gì?', chon: ['Nét văn hoá sông nước miền Tây', 'Nơi tổ chức lễ hội', 'Bến xe khách'], dung: 0 }
    ]
  },
  nhiemVu: {
    loai: 'noi',
    tinhHuong: { vi: 'Lớp tiếng Việt mời bạn thuyết trình 2 phút về một nơi, một món ăn hoặc một lễ hội bạn thích.', en: 'Your Vietnamese class invites you to give a 2-minute talk about a place, a dish or a festival you like.' },
    y: [
      { vi: 'Mở đầu: chào, giới thiệu chủ đề.', en: 'Opening: greet, introduce the topic.' },
      { vi: 'Thân: 2–3 ý, dùng trước hết, ngoài ra, cuối cùng.', en: 'Body: 2–3 points with trước hết, ngoài ra, cuối cùng.' },
      { vi: 'Kết: tóm lại, cảm ơn, mời đặt câu hỏi.', en: 'Close: tóm lại, thank the audience, invite questions.' }
    ],
    cauTruc: { vi: 'Hôm nay tôi xin giới thiệu… · Trước hết… · Ngoài ra… · Cuối cùng… · Tóm lại… · Xin cảm ơn…', en: 'Hôm nay tôi xin giới thiệu… · Trước hết… · Ngoài ra… · Cuối cùng… · Tóm lại… · Xin cảm ơn…' },
    mau: [
      'Xin chào mọi người, hôm nay tôi xin giới thiệu về món bánh mì.',
      'Trước hết, bánh mì Việt Nam có vỏ giòn, ruột mềm, kẹp thịt, rau thơm và nước sốt.',
      'Ngoài ra, bánh mì rất rẻ và có ở khắp nơi, từ xe bánh mì trên vỉa hè đến cửa hàng lớn.',
      'Cuối cùng, nhiều người nước ngoài biết đến Việt Nam qua món bánh mì.',
      'Tóm lại, bánh mì là món ăn nhỏ nhưng mang nhiều nét văn hoá. Xin cảm ơn mọi người đã lắng nghe.'
    ]
  },
  qua: {
    bieu: '🎶', ten: 'Hội Lim – hát quan họ',
    dong: [
      { chu: 'Hội Lim ở Bắc Ninh diễn ra vào đầu xuân, nổi tiếng với những làn điệu quan họ.', en: 'The Lim Festival in Bắc Ninh takes place in early spring and is famous for quan họ singing.' },
      { chu: 'Liền anh, liền chị hát đối đáp: một bên hát hỏi, một bên hát đáp, như một cuộc trò chuyện có vần.', en: 'Male and female singers answer each other in song, like a rhyming conversation.' },
      { chu: 'Dân ca quan họ Bắc Ninh được UNESCO ghi danh là di sản văn hoá phi vật thể năm 2009.', en: 'Quan họ folk songs of Bắc Ninh were inscribed by UNESCO as intangible cultural heritage in 2009.' },
      { chu: 'Người ơi người ở đừng về.', en: '“Dear one, please stay” – the best-known farewell song of quan họ.', noi: true }
    ]
  },
  tiep: { href: '../cv-b4-07/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
