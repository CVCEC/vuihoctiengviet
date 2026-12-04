/* Tuyến "Đọc – viết cho người đã nói được" · Bài 2 (dv-02) – Đợt E, theo khuôn bài mẫu dv-01 (CVCEC duyệt 03-12-2026).
   Cho người học từ 13 tuổi đã nghe, nói được tiếng Việt ở nhà nhưng còn yếu đọc, viết. Giọng trung tính về tuổi.
   Trọng tâm: g / gh, ng / ngh – gh, ngh đứng trước i, e, ê; g, ng đứng trước các vần còn lại (giống c / k ở Bài 1).
   Chủ điểm: tên gọi người trong nhà (ông ngoại, bà ngoại, chú, cậu, dì, em gái…). Tên người trong bài là tên giả.
   Tranh có doc: false là chữ viết sai cố ý: không đọc thành tiếng, không đưa vào danh sách câu cần đọc.
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn. Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'dv-02', bac: 'dv', so: 2, chuDiem: 'gia-dinh', tuyen: 'doc-viet', nutEn: true,
  nhan: { vi: 'Đọc – viết cho người đã nói được · Bài 2', en: 'Reading & writing for speakers · Lesson 2' },
  ten: 'Tên người trong nhà', tenEn: 'Names for people in the family',
  mucTieu: { chu: 'Hôm nay tôi học: viết tên gọi người trong nhà, đúng g, gh, ng, ngh.', en: 'Today’s lesson: writing the names for family members, spelling g, gh, ng and ngh correctly.' },
  kyNang: ['nghe', 'doc', 'viet'],
  mau: {
    hinhDong: ['ngoại', 'nghe', 'ghế'],
    noi: '·',
    congThuc: [
      { chu: { vi: 'gh + i, e, ê → ghi, ghế', en: 'gh + i, e, ê → ghi, ghế' } },
      { chu: { vi: 'ngh + i, e, ê → nghe, nghỉ', en: 'ngh + i, e, ê → nghe, nghỉ' }, nhan: true },
      { chu: { vi: 'g, ng + vần khác → gái, ngoại', en: 'g, ng + other vowels → gái, ngoại' } }
    ],
    cau: [
      { chu: 'Bà ngoại ngồi trên ghế.', en: 'Grandma (Mum’s mother) is sitting on the chair.' },
      { chu: 'Em gái tôi hay nghe nhạc.', en: 'My younger sister often listens to music.' },
      { chu: 'Chú Nghĩa là em trai của bố.', en: 'Uncle Nghĩa is Dad’s younger brother.' }
    ],
    tuMoi: [
      { chu: 'gh', nhan: { vi: 'trước i, e, ê: ghi, ghế, ghé', en: 'before i, e, ê: ghi, ghế, ghé' } },
      { chu: 'ngh', nhan: { vi: 'trước i, e, ê: nghe, nghỉ, nghĩa', en: 'before i, e, ê: nghe, nghỉ, nghĩa' } },
      { chu: 'g · ng', nhan: { vi: 'trước các vần còn lại: gái, gọi, ngoại, ngủ', en: 'before all other vowels: gái, gọi, ngoại, ngủ' } }
    ]
  },
  troChoi: [
    // Trò 1: nghe một từ quen, chọn cách viết đúng (chữ sai cố ý có doc: false)
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'chinh-ta',
      lenh: { vi: 'Nghe, chọn cách viết đúng.', en: 'Listen, pick the correct spelling.' },
      luot: [
        { chu: 'ông ngoại', tu: 'ông ngoại', dung: 0, en: 'ông ngoại = grandfather (Mum’s father)', tranh: [
          { bieu: '👴', ten: 'ông ngoại' },
          { bieu: '👴', ten: 'ông nghoại', doc: false, loi: 'ng-ngh', goiY: { vi: '“o” không phải i, e, ê: viết “ng”.', en: '“o” is not i, e or ê: write “ng”.' } },
          { bieu: '👴', ten: 'ông ngoài', loi: 'thanh', goiY: { vi: 'Nghe lại thanh: giọng thấp, nặng (dấu nặng).', en: 'Listen to the tone again: low and heavy (dot below).' } }
        ] },
        { chu: 'ghế', tu: 'ghế', dung: 1, en: 'ghế = chair', tranh: [
          { bieu: '🪑', ten: 'gế', doc: false, loi: 'g-gh', goiY: { vi: 'Trước “ê” viết “gh”.', en: 'Before “ê”, write “gh”.' } },
          { bieu: '🪑', ten: 'ghế' },
          { bieu: '🪑', ten: 'ghê', loi: 'thanh', goiY: { vi: 'Nghe lại thanh: giọng đi lên (dấu sắc).', en: 'Listen to the tone again: rising (acute accent).' } }
        ] },
        { chu: 'em gái', tu: 'em gái', dung: 2, en: 'em gái = younger sister', tranh: [
          { bieu: '👧', ten: 'em ghái', doc: false, loi: 'g-gh', goiY: { vi: '“a” không phải i, e, ê: viết “g”.', en: '“a” is not i, e or ê: write “g”.' } },
          { bieu: '👧', ten: 'em gài', doc: false, loi: 'thanh', goiY: { vi: 'Nghe lại thanh: giọng đi lên (dấu sắc).', en: 'Listen to the tone again: rising (acute accent).' } },
          { bieu: '👧', ten: 'em gái' }
        ] },
        { chu: 'nghe', tu: 'nghe', dung: 0, en: 'nghe = to listen, to hear', tranh: [
          { bieu: '👂', ten: 'nghe' },
          { bieu: '👂', ten: 'nge', doc: false, loi: 'ng-ngh', goiY: { vi: 'Trước “e” viết “ngh”.', en: 'Before “e”, write “ngh”.' } },
          { bieu: '👂', ten: 'nghé', loi: 'thanh', goiY: { vi: 'Nghe lại thanh: giọng đều, không dấu.', en: 'Listen to the tone again: level, no mark.' } }
        ] },
        { chu: 'nghỉ', tu: 'nghỉ', dung: 2, en: 'nghỉ = to rest, to take a break', tranh: [
          { bieu: '😴', ten: 'ngỉ', doc: false, loi: 'ng-ngh', goiY: { vi: 'Trước “i” viết “ngh”.', en: 'Before “i”, write “ngh”.' } },
          { bieu: '😴', ten: 'nghĩ', loi: 'thanh', goiY: { vi: '“nghĩ” là suy nghĩ. Nghỉ ngơi viết dấu hỏi: “nghỉ”.', en: '“nghĩ” means to think. To rest is “nghỉ” (hook above).' } },
          { bieu: '😴', ten: 'nghỉ' }
        ] },
        { chu: 'gọi điện', tu: 'gọi điện', dung: 1, en: 'gọi điện = to make a phone call', tranh: [
          { bieu: '📞', ten: 'ghọi điện', doc: false, loi: 'g-gh', goiY: { vi: '“o” không phải i, e, ê: viết “g”.', en: '“o” is not i, e or ê: write “g”.' } },
          { bieu: '📞', ten: 'gọi điện' },
          { bieu: '📞', ten: 'gội điện', doc: false, loi: 'van', goiY: { vi: 'Nghe lại: “o” (gọi), không phải “ô”.', en: 'Listen again: it’s “o” (gọi), not “ô”.' } }
        ] },
        { chu: 'ngủ ngon', tu: 'ngủ ngon', dung: 0, en: 'ngủ ngon = sleep well, good night', tranh: [
          { bieu: '🌙', ten: 'ngủ ngon' },
          { bieu: '🌙', ten: 'nghủ ngon', doc: false, loi: 'ng-ngh', goiY: { vi: '“u” không phải i, e, ê: viết “ng”.', en: '“u” is not i, e or ê: write “ng”.' } },
          { bieu: '🌙', ten: 'ngủ nghon', doc: false, loi: 'ng-ngh', goiY: { vi: '“o” không phải i, e, ê: viết “ngon”.', en: '“o” is not i, e or ê: write “ngon”.' } }
        ] }
      ] },
    // Trò 2: điền từ đúng g / gh, ng / ngh trong câu nói về người trong nhà
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'chinh-ta',
      lenh: { vi: 'Chọn từ viết đúng.', en: 'Choose the correct spelling.' },
      luot: [
        { truoc: 'Cuối tuần, cả nhà đến thăm ông bà', sau: '.', chon: ['ngoại', 'nghoại', 'goại'], dung: 0, en: 'At the weekend the whole family visits our grandparents on Mum’s side.',
          goiY: [ null,
            { vi: '“o” không phải i, e, ê: viết “ng”.', en: '“o” is not i, e or ê: write “ng”.' },
            { vi: 'Nghe lại: âm đầu là “ng”.', en: 'Listen again: it starts with “ng”.' }
          ] },
        { truoc: 'Bà ngồi trên', sau: 'đọc báo.', chon: ['gế', 'ghế', 'nghế'], dung: 1, en: 'Grandma sits on the chair reading the newspaper.',
          goiY: [
            { vi: 'Trước “ê” viết “gh”.', en: 'Before “ê”, write “gh”.' }, null,
            { vi: 'Nghe lại: âm đầu là “g”, không phải “ng”.', en: 'Listen again: it starts with “g”, not “ng”.' }
          ] },
        { truoc: 'Chú', sau: 'là em trai của bố.', chon: ['Ngĩa', 'Ghĩa', 'Nghĩa'], dung: 2, en: 'Uncle Nghĩa is Dad’s younger brother.',
          goiY: [
            { vi: 'Trước “i” viết “ngh”.', en: 'Before “i”, write “ngh”.' },
            { vi: 'Nghe lại: âm đầu là “ng”.', en: 'Listen again: it starts with “ng”.' }, null
          ] },
        { truoc: 'Mẹ bảo con', sau: 'một lát rồi làm bài.', chon: ['nghỉ', 'ngỉ', 'nghĩ'], dung: 0, en: 'Mum tells me to rest for a bit, then do my homework.',
          goiY: [ null,
            { vi: 'Trước “i” viết “ngh”.', en: 'Before “i”, write “ngh”.' },
            { vi: '“nghĩ” là suy nghĩ. Nghỉ ngơi viết “nghỉ”.', en: '“nghĩ” means to think. To rest is “nghỉ”.' }
          ] },
        { truoc: 'Em', sau: 'tôi thích vẽ tranh.', chon: ['ghái', 'gái', 'ngái'], dung: 1, en: 'My younger sister likes drawing.',
          goiY: [
            { vi: '“a” không phải i, e, ê: viết “g”.', en: '“a” is not i, e or ê: write “g”.' }, null,
            { vi: 'Nghe lại: âm đầu là “g”.', en: 'Listen again: it starts with “g”.' }
          ] },
        { truoc: 'Dì', sau: 'gọi điện cho mẹ mỗi tối.', chon: ['Ngha', 'Gha', 'Nga'], dung: 2, en: 'Aunt Nga (Mum’s younger sister) calls Mum every evening.',
          goiY: [
            { vi: '“a” không phải i, e, ê: viết “ng”.', en: '“a” is not i, e or ê: write “ng”.' },
            { vi: 'Nghe lại: âm đầu là “ng”.', en: 'Listen again: it starts with “ng”.' }, null
          ] },
        { truoc: 'Ông thích', sau: 'nhạc cũ.', chon: ['nghe', 'nge', 'ghe'], dung: 0, en: 'Grandpa likes listening to old music.',
          goiY: [ null,
            { vi: 'Trước “e” viết “ngh”.', en: 'Before “e”, write “ngh”.' },
            { vi: 'Nghe lại: âm đầu là “ng”. “ghe” là thuyền nhỏ.', en: 'Listen again: it starts with “ng”. “ghe” is a small boat.' }
          ] }
      ] },
    // Trò 3: xếp lại câu đã biết nói về người trong nhà
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'doc-viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (người được nói tới), phu (đang, hay), dt (việc làm), bo (người, vật, nơi), tg (thời gian), a (nhé)
      luot: [
        { manh: [['Ông ngoại', 'chu'], ['đang', 'phu'], ['nghỉ', 'dt'], ['trưa.', 'bo']], tron: [2, 0, 3, 1], en: 'Grandpa is having his afternoon rest.' },
        { manh: [['Em gái tôi', 'chu'], ['tên là', 'dt'], ['Nghi.', 'bo']], tron: [2, 1, 0], en: 'My younger sister’s name is Nghi.' },
        { manh: [['Bà', 'chu'], ['ngồi', 'dt'], ['trên ghế', 'bo'], ['ngoài sân.', 'bo2']], tron: [3, 0, 2, 1], en: 'Grandma is sitting on a chair in the yard.' },
        { manh: [['Con', 'chu'], ['gọi điện', 'dt'], ['cho dì Nga', 'bo'], ['nhé.', 'a']], tron: [2, 3, 0, 1], en: 'I’ll call Aunt Nga, OK?' },
        { manh: [['Chú Nghĩa', 'chu'], ['hay', 'phu'], ['kể', 'dt'], ['chuyện vui.', 'bo']], tron: [3, 1, 0, 2], en: 'Uncle Nghĩa often tells funny stories.' },
        { manh: [['Cuối tuần,', 'tg'], ['con', 'chu'], ['ghé thăm', 'dt'], ['ông bà.', 'bo']], tron: [2, 3, 1, 0], en: 'At the weekend I drop by to see my grandparents.' },
        { manh: [['Ông bà', 'chu'], ['thích', 'dt'], ['nghe', 'dt2'], ['con hát.', 'bo']], tron: [3, 2, 0, 1], en: 'My grandparents like to hear me sing.' }
      ],
      goiY: {
        '>a': { vi: '“nhé” đứng cuối câu.', en: '“nhé” goes at the end.' },
        'dt>bo': { vi: 'Việc làm đứng trước người, vật: ghé thăm ông bà.', en: 'The action comes before the person or thing: ghé thăm ông bà.' },
        'phu': { vi: '“đang”, “hay” đứng trước việc làm: đang nghỉ, hay kể.', en: '“đang”, “hay” go before the action: đang nghỉ, hay kể.' },
        'tg>chu': { vi: 'Thời gian có thể đứng đầu câu: Cuối tuần, …', en: 'Time can go first: Cuối tuần, … (at the weekend…)' },
        'chu': { vi: 'Câu bắt đầu bằng người được nói tới.', en: 'Start with the person you are talking about.' },
        'khac': { vi: 'Nói câu này thành tiếng, rồi xếp theo lời nói.', en: 'Say the sentence aloud, then follow what you say.' }
      } }
  ],
  // Đoạn nghe: chị họ kể về tấm ảnh gia đình. Khoảng 117 tiếng.
  doanNghe: {
    bieu: '🖼️', kieu: { vi: 'Lời kể', en: 'A short talk' },
    tinhHuong: { vi: 'Chị Ngân kể về tấm ảnh gia đình chụp hôm Tết.', en: 'Ngân, a cousin, talks about a family photo taken at Tết.' },
    cau: [
      'Đây là ảnh cả nhà mình chụp hôm Tết.',
      'Người ngồi giữa là ông ngoại, bên cạnh là bà ngoại.',
      'Ông bảy mươi tuổi rồi nhưng vẫn khoẻ, sáng nào cũng đi bộ.',
      'Đứng sau ghế của ông là bố mẹ mình.',
      'Người đeo kính là cậu Nghĩa, em trai của mẹ.',
      'Cậu làm kỹ sư, hay đi công tác xa.',
      'Cô gái mặc áo dài đỏ là dì Nga.',
      'Dì Nga nấu ăn ngon nhất nhà.',
      'Còn bé nhỏ nhất, ngồi trên ghế đẩu, là em Nghi, con gái của dì.',
      'Nghi mới bốn tuổi mà đã biết hát mấy bài.',
      'Hôm đó cả nhà ăn cơm, nghe ông kể chuyện ngày xưa, vui lắm.'
    ],
    dich: [
      'This is a photo of my whole family taken at Tết.',
      'The man sitting in the middle is my grandfather on Mum’s side, and next to him is my grandmother.',
      'He’s seventy now but still fit – he goes walking every morning.',
      'Standing behind his chair are my parents.',
      'The man with glasses is Uncle Nghĩa, Mum’s younger brother.',
      'He’s an engineer and often travels for work.',
      'The young woman in the red áo dài is Aunt Nga.',
      'Aunt Nga is the best cook in the family.',
      'And the smallest one, sitting on the stool, is little Nghi, Aunt Nga’s daughter.',
      'Nghi is only four but she can already sing a few songs.',
      'That day the whole family ate together and listened to Grandpa’s stories about the old days – it was such fun.'
    ],
    hoi: [
      { hoi: 'Ai ngồi giữa trong ảnh?', en: 'Who is sitting in the middle of the photo?', chon: ['Bố mẹ', 'Ông bà ngoại', 'Dì Nga'], chonEn: ['Mum and Dad', 'The grandparents (Mum’s side)', 'Aunt Nga'], dung: 1 },
      { hoi: 'Cậu Nghĩa là ai?', en: 'Who is Uncle Nghĩa?', chon: ['Em trai của mẹ', 'Anh trai của bố', 'Bạn của ông'], chonEn: ['Mum’s younger brother', 'Dad’s older brother', 'Grandpa’s friend'], dung: 0 },
      { hoi: 'Ai nấu ăn ngon nhất nhà?', en: 'Who is the best cook in the family?', chon: ['Bà ngoại', 'Mẹ', 'Dì Nga'], chonEn: ['Grandma', 'Mum', 'Aunt Nga'], dung: 2 },
      { hoi: 'Em Nghi bao nhiêu tuổi?', en: 'How old is little Nghi?', chon: ['Bốn tuổi', 'Bảy tuổi', 'Mười tuổi'], chonEn: ['Four', 'Seven', 'Ten'], dung: 0 }
    ]
  },
  // Nhiệm vụ viết: giới thiệu người trong nhà (máy chấm hình thức trên máy; bài viết không lưu, không gửi)
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [3, 5],
    tinhHuong: { vi: 'Viết 3–5 câu giới thiệu hai người trong gia đình hoặc họ hàng của bạn. Có thể dùng tên giả.', en: 'Write 3–5 sentences introducing two people in your family or extended family. You can use made-up names.' },
    y: [
      { vi: 'Viết tên gọi và quan hệ: ông, bà, cô, chú, cậu, dì…', en: 'Write what you call them and how they are related: ông, bà, cô, chú, cậu, dì…' },
      { vi: 'Viết một việc người đó hay làm.', en: 'Write one thing each person often does.' },
      { vi: 'Dùng ít nhất một từ có gh hoặc ngh.', en: 'Use at least one word with gh or ngh.' }
    ],
    canDung: [
      { ten: { vi: 'một từ có gh / ngh (ghế, nghe, nghỉ…)', en: 'a word with gh / ngh (ghế, nghe, nghỉ…)' }, tu: ['ghế', 'ghé', 'ghi', 'nghe', 'nghỉ', 'nghĩ', 'nghĩa', 'nghi', 'nghề', 'nghìn'] },
      { ten: { vi: 'một từ có g / ng (gái, ngoại, ngủ…)', en: 'a word with g / ng (gái, ngoại, ngủ…)' }, tu: ['gái', 'ngoại', 'ngủ', 'ngồi', 'người', 'gọi', 'gà', 'gần', 'ngon', 'nga', 'ngọc', 'ngày', 'gửi', 'gặp'] },
      { ten: { vi: 'là', en: 'là (is)' }, tu: ['là'] }
    ],
    goiYO: 'Đây là ông ngoại tôi.',
    mau: 'Đây là ông ngoại tôi.\nÔng thích nghe nhạc cũ.\nDì Nga là em gái của mẹ.\nDì nấu ăn rất ngon.'
  },
  qua: {
    bieu: '👪', ten: 'Gọi theo vai trong nhà',
    dong: [
      { chu: 'Người Việt gọi nhau theo vai trong gia đình: ông, bà, cô, chú, cậu, dì.', en: 'Vietnamese people address each other by their place in the family: ông, bà, cô, chú, cậu, dì.' },
      { chu: 'Em trai của bố là chú, em gái của bố là cô; em trai của mẹ là cậu, em gái của mẹ là dì.', en: 'Dad’s younger brother is chú, his younger sister is cô; Mum’s younger brother is cậu, her younger sister is dì.' },
      { chu: 'Con chào cậu ạ.', en: 'Hello, Uncle (Mum’s younger brother).', noi: true }
    ]
  },
  tiep: { href: '../dv-03/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
