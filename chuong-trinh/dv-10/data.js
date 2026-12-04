/* Tuyến "Đọc – viết cho người đã nói được" · Bài 10 (dv-10) – Đợt E, theo khuôn bài mẫu dv-01 (CVCEC duyệt 03-12-2026).
   Bài ôn tập cuối tuyến: viết một đoạn nhật ký về một ngày và tự soát chính tả.
   Ôn lại mọi điểm của tuyến: c / k / q, g / gh, ng / ngh, ch / tr, s / x, d / gi / r, dấu thanh kiểu mới, dấu câu.
   Cách phát âm ch / tr, s / x, d / gi / r khác nhau theo vùng miền; bài dạy cách viết qua nghĩa và từ quen, không chê giọng nào.
   Tranh có doc: false là chữ viết sai cố ý: không đọc thành tiếng. Mọi câu do CVCEC tự soạn. Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'dv-10', bac: 'dv', so: 10, chuDiem: 'nhat-ky', tuyen: 'doc-viet', nutEn: true,
  nhan: { vi: 'Đọc – viết cho người đã nói được · Bài 10', en: 'Reading & writing for speakers · Lesson 10' },
  ten: 'Ôn tập: nhật ký một ngày', tenEn: 'Review: a diary entry',
  mucTieu: { chu: 'Hôm nay tôi học: viết một đoạn nhật ký và tự soát chính tả.', en: 'Today’s lesson: writing a diary entry and checking your own spelling.' },
  kyNang: ['nghe', 'doc', 'viet'],
  mau: {
    hinhDong: ['Viết', 'Đọc lại', 'Sửa'],
    noi: '→',
    congThuc: [
      { chu: { vi: 'Viết: kể theo thứ tự sáng – chiều – tối', en: 'Write: morning – afternoon – evening' } },
      { chu: { vi: 'Đọc lại: soát âm đầu, dấu thanh, dấu câu', en: 'Read back: check first letters, tone marks, punctuation' }, nhan: true },
      { chu: { vi: 'Sửa: chữ nào chưa chắc thì nghĩ đến nghĩa của từ', en: 'Fix: if unsure, think of the word’s meaning' } }
    ],
    cau: [
      { chu: 'Hôm nay trời mưa từ sáng.', en: 'Today it rained from the morning.' },
      { chu: 'Buổi chiều, tôi giúp mẹ dọn nhà.', en: 'In the afternoon I helped Mum tidy the house.' },
      { chu: 'Tối đến, cả nhà cùng xem phim.', en: 'In the evening the whole family watched a film.' }
    ],
    tuMoi: [
      { chu: 'nhật ký', nhan: { vi: 'những dòng ghi lại việc trong ngày', en: 'diary, journal' } },
      { chu: 'soát', nhan: { vi: 'đọc lại để tìm lỗi', en: 'to check, proofread' } },
      { chu: 'thứ tự', nhan: { vi: 'cái gì trước, cái gì sau', en: 'order, sequence' } }
    ]
  },
  troChoi: [
    // Trò 1: nghe từ, chọn cách viết đúng (ôn mọi điểm chính tả của tuyến)
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'chinh-ta',
      lenh: { vi: 'Nghe, chọn cách viết đúng.', en: 'Listen, pick the correct spelling.' },
      luot: [
        { chu: 'cái kéo', tu: 'cái kéo', dung: 1, en: 'cái kéo = scissors', tranh: [
          { bieu: '✂️', ten: 'cái céo', doc: false, loi: 'c-k', goiY: { vi: 'Trước e, ê, i viết “k”: kéo.', en: 'Before e, ê, i write “k”: kéo.' } },
          { bieu: '✂️', ten: 'cái kéo' },
          { bieu: '✂️', ten: 'kái kéo', doc: false, loi: 'c-k', goiY: { vi: 'Trước “a” viết “c”: cái.', en: 'Before “a” write “c”: cái.' } }
        ] },
        { chu: 'nghỉ ngơi', tu: 'nghỉ ngơi', dung: 0, en: 'nghỉ ngơi = to rest', tranh: [
          { bieu: '🛋️', ten: 'nghỉ ngơi' },
          { bieu: '🛋️', ten: 'ngỉ ngơi', doc: false, loi: 'ng-ngh', goiY: { vi: 'Trước “i” viết “ngh”: nghỉ.', en: 'Before “i” write “ngh”: nghỉ.' } },
          { bieu: '🛋️', ten: 'nghỉ nghơi', doc: false, loi: 'ng-ngh', goiY: { vi: '“ơ” không phải i, e, ê: viết “ng”.', en: '“ơ” is not i, e or ê: write “ng”.' } }
        ] },
        { chu: 'trời mưa', tu: 'trời mưa', dung: 2, en: 'trời mưa = it’s raining', tranh: [
          { bieu: '🌧️', ten: 'chời mưa', doc: false, loi: 'ch-tr', goiY: { vi: '“trời” (bầu trời) viết “tr”.', en: '“trời” (sky) is spelled with “tr”.' } },
          { bieu: '🌧️', ten: 'trời mứa', doc: false, loi: 'thanh', goiY: { vi: '“mưa” không có dấu thanh.', en: '“mưa” has no tone mark.' } },
          { bieu: '🌧️', ten: 'trời mưa' }
        ] },
        { chu: 'xem phim', tu: 'xem phim', dung: 0, en: 'xem phim = to watch a film', tranh: [
          { bieu: '🎬', ten: 'xem phim' },
          { bieu: '🎬', ten: 'sem phim', doc: false, loi: 's-x', goiY: { vi: '“xem” (nhìn, coi) viết “x”.', en: '“xem” (to watch) is spelled with “x”.' } },
          { bieu: '🎬', ten: 'xem fim', doc: false, loi: 'ph', goiY: { vi: 'Tiếng Việt viết “ph”, không dùng “f”.', en: 'Vietnamese writes “ph”, not “f”.' } }
        ] },
        { chu: 'giúp mẹ', tu: 'giúp mẹ', dung: 1, en: 'giúp mẹ = to help Mum', tranh: [
          { bieu: '🧺', ten: 'dúp mẹ', doc: false, loi: 'd-gi-r', goiY: { vi: '“giúp” (giúp đỡ) viết “gi”.', en: '“giúp” (to help) is spelled with “gi”.' } },
          { bieu: '🧺', ten: 'giúp mẹ' },
          { bieu: '🧺', ten: 'rúp mẹ', doc: false, loi: 'd-gi-r', goiY: { vi: '“giúp” viết “gi”, như “giúp đỡ”.', en: '“giúp” is spelled with “gi”, like “giúp đỡ”.' } }
        ] },
        { chu: 'khoẻ mạnh', tu: 'khoẻ mạnh', dung: 2, en: 'khoẻ mạnh = healthy, strong', tranh: [
          { bieu: '💪', ten: 'khoẽ mạnh', doc: false, loi: 'thanh', goiY: { vi: '“khoẻ” có dấu hỏi.', en: '“khoẻ” has a hook above.' } },
          { bieu: '💪', ten: 'khoẻ mạn', doc: false, loi: 'van', goiY: { vi: 'Viết “mạnh”, có “nh” cuối.', en: 'Write “mạnh”, ending in “nh”.' } },
          { bieu: '💪', ten: 'khoẻ mạnh' }
        ] },
        { chu: 'ghi nhật ký', tu: 'ghi nhật ký', dung: 0, en: 'ghi nhật ký = to keep a diary', tranh: [
          { bieu: '📔', ten: 'ghi nhật ký' },
          { bieu: '📔', ten: 'gi nhật ký', doc: false, loi: 'g-gh', goiY: { vi: '“ghi” (ghi chép) viết “gh”.', en: '“ghi” (to note down) is spelled with “gh”.' } },
          { bieu: '📔', ten: 'ghi nhật cý', doc: false, loi: 'c-k', goiY: { vi: '“ký” viết “k” (y giống i).', en: '“ký” is spelled with “k” (y counts like i).' } }
        ] }
      ] },
    // Trò 2: tự soát một trang nhật ký – chọn chữ đúng cho chỗ trống
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'chinh-ta',
      lenh: { vi: 'Soát nhật ký: chọn chữ đúng.', en: 'Check the diary: choose the right spelling.' },
      luot: [
        { bieu: '📔', boiCanh: { vi: 'Nhật ký, dòng đầu.', en: 'Diary, first line.' },
          truoc: 'Hôm nay tôi dậy', sau: 'vì là ngày nghỉ.', chon: ['muộn', 'muộng', 'muôn'], dung: 0, en: 'Today I got up late because it was a day off.',
          goiY: [ null,
            { vi: 'Viết “muộn”, có “n” cuối.', en: 'Write “muộn”, ending in “n”.' },
            { vi: '“muộn” có dấu nặng.', en: '“muộn” has a dot below.' }
          ] },
        { truoc: 'Ăn sáng xong, tôi', sau: 'bát đĩa giúp bố.', chon: ['rửa', 'rữa', 'dửa'], dung: 0, en: 'After breakfast I washed the dishes for Dad.',
          goiY: [ null,
            { vi: '“rửa” có dấu hỏi.', en: '“rửa” has a hook above.' },
            { vi: '“rửa” (rửa bát, rửa tay) viết “r”.', en: '“rửa” (to wash) is spelled with “r”.' }
          ] },
        { truoc: 'Bà tôi nói: “Dạo này bà', sau: 'nhiều rồi.”', chon: ['khoẻ', 'khỏe', 'khoẽ'], dung: 0, cungDung: [1], en: 'Grandma said: “I’ve been much better lately.”', // kiểu cũ
          ghiChu: { vi: '“khỏe” là cách đặt dấu kiểu cũ, vẫn đúng và còn gặp nhiều.', en: '“khỏe” is the older tone-mark placement; it is still correct and common.' }, // kiểu cũ
          goiY: [ null, null,
            { vi: '“khoẻ” có dấu hỏi.', en: '“khoẻ” has a hook above.' }
          ] },
        { truoc: 'Buổi trưa, tôi giúp mẹ', sau: 'rau.', chon: ['nhặc', 'nhặt', 'nhạt'], dung: 1, en: 'At noon I helped Mum pick over the vegetables.',
          goiY: [
            { vi: 'Viết “nhặt”, có “t” cuối.', en: 'Write “nhặt”, ending in “t”.' }, null,
            { vi: '“nhạt” là ít muối; nhặt rau thì viết “ă”.', en: '“nhạt” means bland; for picking vegetables write “ă”: nhặt.' }
          ] },
        { truoc: 'Buổi chiều, trời mưa nên tôi ở nhà', sau: 'sách.', chon: ['đọc', 'độc', 'đóc'], dung: 0, en: 'In the afternoon it rained, so I stayed home and read.',
          goiY: [ null,
            { vi: '“đọc” có dấu nặng, không có dấu mũ.', en: '“đọc” has a dot below and no hat.' },
            { vi: '“đọc” có dấu nặng.', en: '“đọc” has a dot below.' }
          ] },
        { truoc: 'Tối đến, cả nhà cùng xem một bộ', sau: 'rất hay.', chon: ['fim', 'phim', 'phin'], dung: 1, en: 'In the evening the whole family watched a really good film.',
          goiY: [
            { vi: 'Tiếng Việt viết “ph”, không dùng “f”.', en: 'Vietnamese writes “ph”, not “f”.' }, null,
            { vi: 'Viết “phim”, có “m” cuối.', en: 'Write “phim”, ending in “m”.' }
          ] },
        { truoc: 'Trước khi đi ngủ, tôi', sau: 'lại những gì đã viết.', chon: ['soát', 'xoát', 'xoác'], dung: 0, en: 'Before bed, I checked what I had written.',
          goiY: [ null,
            { vi: '“soát” (kiểm tra) viết “s”.', en: '“soát” (to check) is spelled with “s”.' },
            { vi: 'Viết “soát”, có “s” đầu và “t” cuối.', en: 'Write “soát”, with “s” first and “t” last.' }
          ] }
      ] },
    // Trò 3: xếp câu nhật ký
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'doc-viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: tg (thời gian), chu (người, vật làm chủ), dt (việc làm), bo (người, vật), bo2 (phần thêm), noi (nên, rồi)
      luot: [
        { manh: [['Hôm nay', 'tg'], ['trời', 'chu'], ['mưa', 'dt'], ['từ sáng.', 'bo2']], tron: [2, 3, 0, 1], en: 'Today it rained from the morning.' },
        { manh: [['Buổi sáng,', 'tg'], ['tôi', 'chu'], ['dọn', 'dt'], ['góc học tập.', 'bo']], tron: [3, 2, 1, 0], en: 'In the morning I tidied my study corner.' },
        { manh: [['Buổi trưa,', 'tg'], ['tôi', 'chu'], ['giúp mẹ', 'dt'], ['nấu cơm.', 'bo2']], tron: [2, 0, 3, 1], en: 'At noon I helped Mum cook.' },
        { manh: [['Trời mưa', 'chu'], ['nên', 'noi'], ['tôi', 'chu2'], ['ở nhà.', 'dt']], tron: [3, 1, 0, 2], en: 'It was raining, so I stayed home.' },
        { manh: [['Tôi', 'chu'], ['đọc', 'dt'], ['một truyện ngắn', 'bo'], ['rất hay.', 'bo2']], tron: [2, 0, 3, 1], en: 'I read a really good short story.' },
        { manh: [['Tối đến,', 'tg'], ['cả nhà', 'chu'], ['cùng xem', 'dt'], ['phim.', 'bo']], tron: [1, 3, 0, 2], en: 'In the evening the whole family watched a film.' },
        { manh: [['Tôi', 'chu'], ['soát', 'dt'], ['chính tả', 'bo'], ['rồi đi ngủ.', 'bo2']], tron: [3, 2, 0, 1], en: 'I checked my spelling and then went to bed.' }
      ],
      goiY: {
        'tg>chu': { vi: 'Nhật ký thường mở câu bằng thời gian: Hôm nay…, Buổi sáng…', en: 'Diary sentences often start with the time: Hôm nay…, Buổi sáng…' },
        'dt>bo': { vi: 'Việc làm đứng trước điều được làm: đọc một truyện ngắn.', en: 'The action comes before its object: đọc một truyện ngắn.' },
        'bo>bo2': { vi: 'Điều được làm trước, phần thêm sau: truyện ngắn rất hay.', en: 'The object first, then the extra: truyện ngắn rất hay.' },
        'noi>chu': { vi: '“nên” nối lý do với kết quả: Trời mưa nên tôi ở nhà.', en: '“nên” (so) links cause and result: Trời mưa nên tôi ở nhà.' },
        'chu': { vi: 'Ai, cái gì đứng trước việc làm.', en: 'Who or what comes before the action.' },
        'khac': { vi: 'Đọc to câu này, rồi xếp theo lời đọc.', en: 'Read the sentence aloud, then follow what you say.' }
      } }
  ],
  // Đoạn nghe: nhật ký của An. Khoảng 124 tiếng.
  doanNghe: {
    bieu: '📔', kieu: { vi: 'Nhật ký', en: 'A diary entry' },
    tinhHuong: { vi: 'An đọc trang nhật ký hôm thứ Bảy.', en: 'An reads out her diary entry for Saturday.' },
    cau: [
      'Thứ Bảy.',
      'Hôm nay tôi dậy sớm vì cả nhà định đi chợ phiên.',
      'Nhưng trời mưa to từ sáng, nên chúng tôi ở nhà.',
      'Buổi sáng, tôi giúp bố sửa cái kệ sách bị gãy chân.',
      'Bố cầm búa, còn tôi giữ đinh, hơi sợ nhưng vui.',
      'Buổi trưa, mẹ nấu canh chua, tôi được nêm thử.',
      'Chiều tạnh mưa, tôi đạp xe sang nhà bạn Giang để trả quyển truyện.',
      'Hai đứa ngồi nói chuyện đến lúc trời tối.',
      'Tối nay tôi viết nhật ký bằng tiếng Việt, rồi đọc lại để soát chính tả.',
      'Tôi sửa được ba chữ sai: “trời”, “giữ” và “nghỉ”.',
      'Ngày mai được nghỉ, tôi sẽ đi chợ phiên với mẹ.'
    ],
    dich: [
      'Saturday.',
      'Today I got up early because the family planned to go to the weekend market.',
      'But it poured from the morning, so we stayed home.',
      'In the morning I helped Dad fix the bookshelf with a broken leg.',
      'Dad held the hammer and I held the nails – a bit scary but fun.',
      'At lunch Mum made sour soup and I got to taste and season it.',
      'In the afternoon the rain stopped, and I cycled to my friend Giang’s house to return a book.',
      'The two of us sat and chatted until it got dark.',
      'Tonight I’m writing my diary in Vietnamese, then reading it back to check the spelling.',
      'I fixed three misspelled words: “trời”, “giữ” and “nghỉ”.',
      'Tomorrow is a day off; I’ll go to the market with Mum.'
    ],
    hoi: [
      { hoi: 'Vì sao cả nhà An không đi chợ phiên?', en: 'Why didn’t An’s family go to the market?', chon: ['Vì An bị ốm', 'Vì trời mưa to', 'Vì chợ đóng cửa'], chonEn: ['Because An was ill', 'Because it poured with rain', 'Because the market was closed'], dung: 1 },
      { hoi: 'Buổi sáng, An giúp bố làm gì?', en: 'What did An help Dad with in the morning?', chon: ['Sửa kệ sách', 'Nấu canh', 'Rửa xe'], chonEn: ['Fixing the bookshelf', 'Making soup', 'Washing the car'], dung: 0 },
      { hoi: 'Buổi chiều, An đi đâu?', en: 'Where did An go in the afternoon?', chon: ['Đi chợ', 'Sang nhà bạn Giang', 'Đi bơi'], chonEn: ['To the market', 'To her friend Giang’s house', 'Swimming'], dung: 1 },
      { hoi: 'An sửa được mấy chữ sai?', en: 'How many misspelled words did An fix?', chon: ['Hai chữ', 'Ba chữ', 'Năm chữ'], chonEn: ['Two', 'Three', 'Five'], dung: 1 }
    ]
  },
  // Nhiệm vụ viết: một đoạn nhật ký 5–8 câu (máy chấm hình thức trên máy; bài viết không lưu, không gửi)
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [5, 8],
    tinhHuong: { vi: 'Viết nhật ký về một ngày của bạn: một đoạn 5–8 câu. Viết xong, đọc lại để soát âm đầu, dấu thanh, dấu câu.', en: 'Write a diary entry about one of your days: one paragraph of 5–8 sentences. When you finish, read it back to check first letters, tone marks and punctuation.' },
    y: [
      { vi: 'Mở đầu: hôm nay là ngày gì, trời thế nào.', en: 'Start: what day it is and what the weather was like.' },
      { vi: 'Kể việc theo thứ tự: sáng, trưa, chiều, tối.', en: 'Tell what happened in order: morning, noon, afternoon, evening.' },
      { vi: 'Kết: bạn thấy ngày hôm nay thế nào.', en: 'End: how you felt about the day.' }
    ],
    canDung: [
      { ten: { vi: 'hôm nay', en: 'hôm nay (today)' }, tu: ['hôm nay'] },
      { ten: { vi: 'buổi trong ngày (sáng, trưa, chiều, tối)', en: 'a time of day (sáng, trưa, chiều, tối)' }, tu: ['sáng', 'trưa', 'chiều', 'tối'] },
      { ten: { vi: 'từ nối (rồi, nên, nhưng, sau đó, vì)', en: 'a linking word (rồi, nên, nhưng, sau đó, vì)' }, tu: ['rồi', 'nên', 'nhưng', 'sau đó', 'vì'] }
    ],
    goiYO: 'Hôm nay là',
    mau: 'Hôm nay là Chủ nhật, trời nắng đẹp.\nBuổi sáng, tôi dậy sớm và tưới cây.\nSau đó, tôi giúp mẹ dọn nhà.\nBuổi chiều, tôi đi bơi với anh trai.\nTối đến, cả nhà cùng ăn cơm và xem phim.\nHôm nay tôi thấy rất vui nhưng hơi mệt.'
  },
  qua: {
    bieu: '📔', ten: 'Trang nhật ký',
    dong: [
      { chu: 'Viết vài dòng nhật ký mỗi ngày bằng tiếng Việt giúp tay quen chữ, mắt quen dấu.', en: 'Writing a few diary lines in Vietnamese each day trains your hand and your eye for tone marks.' },
      { chu: 'Chữ nào chưa chắc, hãy nghĩ đến nghĩa của từ hoặc một từ quen đi cùng: trời mưa, giúp đỡ, nghỉ ngơi.', en: 'If unsure of a spelling, think of the meaning or a familiar word that goes with it: trời mưa, giúp đỡ, nghỉ ngơi.' },
      { chu: 'Mỗi giọng vùng miền đều đẹp; chữ viết thì cả nước dùng chung.', en: 'Every regional accent is beautiful; the written language is shared by the whole country.' },
      { chu: 'Hôm nay tôi đã viết được một trang nhật ký.', en: 'Today I wrote a diary page.', noi: true }
    ]
  },
  tiep: { href: '../cv-b2-01/', nhan: { vi: 'Sang Bậc 2: Tôi muốn gọi món', en: 'On to Level 2: I’d like to order' } }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
