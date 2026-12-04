/* Chương trình CVCEC · Bậc 1 cho người lớn · Bài 12 (cv-b1-12) – Đợt E, theo khuôn bài mẫu cv-b1-01 (CVCEC duyệt 03-12-2026).
   Chủ điểm: on-tap (ôn tập Bậc 1). Ngữ pháp vui: ôn 6 điểm Bậc 1 – có … không?; muốn / thích / cần; loại từ; của, này / kia / đó; mấy / bao nhiêu; nhé, đi, đừng.
   Nhiệm vụ: Nói (đi chợ cuối tuần: hỏi, mua, rủ). Song ngữ đầy đủ (nutEn). Mọi câu do CVCEC tự soạn. Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'cv-b1-12', bac: 1, so: 12, chuDiem: 'on-tap', tuyen: 'nguoi-lon', nutEn: true,
  nhan: { vi: 'Bậc 1 cho người lớn · Bài 12', en: 'Level 1 for adults · Lesson 12' },
  ten: 'Ôn tập Bậc 1', tenEn: 'Level 1 review',
  // 1. Câu mục tiêu (ôn các câu "Tôi làm được" của Bậc 1)
  mucTieu: { chu: 'Hôm nay tôi học: ôn lại cách hỏi giá, mua hàng, rủ bạn và nói về đồ của mình khi đi chợ.', en: 'Today’s lesson: reviewing how to ask prices, buy, invite a friend and talk about your things at the market.' },
  kyNang: ['nghe', 'noi', 'doc'],
  mau: {
    hinhDong: ['Chị', 'có', 'xoài', 'không?'],
    congThuc: [
      { chu: 'có … không? · muốn / thích / cần', nhan: true },
      { chu: 'số + loại từ · của · này / kia', nhan: true },
      { chu: 'mấy / bao nhiêu · nhé / đi / đừng', nhan: true }
    ],
    cau: [
      { chu: 'Chị có xoài không? – Có, xoài này ngọt lắm.', en: 'Do you have mangoes? – Yes, these mangoes are very sweet. (có … không?, này)' },
      { chu: 'Tôi muốn mua hai quả. Bao nhiêu tiền một cân?', en: 'I want to buy two. How much per kilo? (muốn, loại từ “quả”, bao nhiêu)' },
      { chu: 'Cái túi kia là của tôi. Mình về nhà nhé!', en: 'That bag is mine. Let’s go home! (kia, của, nhé)' }
    ],
    tuMoi: [
      { chu: 'chợ', nhan: { vi: 'nơi mua bán đồ ăn, đồ dùng', en: 'market' } },
      { chu: 'quả / trái', nhan: { vi: 'loại từ cho hoa quả (miền Nam: trái)', en: 'classifier for fruit (South: trái)' } },
      { chu: 'cân / ký', nhan: { vi: 'một kí-lô-gam (miền Nam: ký)', en: 'one kilogram (South: ký)' } },
      { chu: 'bớt', nhan: { vi: 'giảm giá một chút', en: 'to lower the price a little' } },
      { chu: 'tươi', nhan: { vi: 'mới, còn ngon', en: 'fresh' } }
    ]
  },
  troChoi: [
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn tranh đúng.', en: 'Listen, pick the picture.' },
      luot: [
        { chu: 'Chị có xoài không?', tu: 'xoài', dung: 1, en: 'Do you have mangoes?', tranh: [
          { bieu: '🍌', ten: 'chuối', loi: 'nghia', goiY: { vi: 'Nghe lại: hỏi quả gì?', en: 'Listen again: which fruit?' } },
          { bieu: '🥭', ten: 'xoài' },
          { bieu: '🍊', ten: 'cam', loi: 'nghia', goiY: { vi: 'Nghe lại: “xoài”.', en: 'Listen again: “xoài” (mango).' } }
        ] },
        { chu: 'Tôi muốn mua ba quả cam.', tu: 'ba quả cam', dung: 2, en: 'I want to buy three oranges.', tranh: [
          { bieu: '🍊', ten: 'một quả cam', loi: 'so', goiY: { vi: 'Nghe lại: mấy quả?', en: 'Listen again: how many?' } },
          { bieu: '🍊🍊', ten: 'hai quả cam', loi: 'so', goiY: { vi: 'Nghe lại: “ba quả”.', en: 'Listen again: “ba quả” (three).' } },
          { bieu: '🍊🍊🍊', ten: 'ba quả cam' }
        ] },
        { chu: 'Cái mũ này là của tôi.', tu: 'cái mũ', dung: 0, en: 'This hat is mine.', tranh: [
          { bieu: '👒', ten: 'cái mũ' },
          { bieu: '👜', ten: 'cái túi', loi: 'nghia', goiY: { vi: 'Nghe lại: cái gì của tôi?', en: 'Listen again: what is mine?' } },
          { bieu: '☂️', ten: 'cái ô', loi: 'nghia', goiY: { vi: 'Nghe lại: “cái mũ”.', en: 'Listen again: “cái mũ” (hat).' } }
        ] },
        { chu: 'Bây giờ là mười giờ.', tu: 'mười giờ', dung: 1, en: 'It’s ten o’clock now.', tranh: [
          { bieu: '🕗', ten: 'tám giờ', loi: 'so', goiY: { vi: 'Nghe lại: mấy giờ?', en: 'Listen again: what time?' } },
          { bieu: '🕙', ten: 'mười giờ' },
          { bieu: '🕛', ten: 'mười hai giờ', loi: 'so', goiY: { vi: 'Nghe lại: “mười giờ”.', en: 'Listen again: “mười giờ” (ten).' } }
        ] },
        { chu: 'Tôi thích ăn dưa hấu.', tu: 'dưa hấu', dung: 2, en: 'I like eating watermelon.', tranh: [
          { bieu: '🍇', ten: 'nho', loi: 'nghia', goiY: { vi: 'Nghe lại: thích ăn gì?', en: 'Listen again: likes eating what?' } },
          { bieu: '🍍', ten: 'dứa', loi: 'nghia', goiY: { vi: 'Nghe lại: “dưa hấu”.', en: 'Listen again: “dưa hấu” (watermelon).' } },
          { bieu: '🍉', ten: 'dưa hấu' }
        ] },
        { chu: 'Đừng mua nhiều quá nhé, mình cần hai cân thôi.', tu: 'hai cân', dung: 0, en: 'Don’t buy too much – we only need two kilos.', tranh: [
          { bieu: '⚖️', ten: 'hai cân' },
          { bieu: '⚖️', ten: 'năm cân', loi: 'so', goiY: { vi: 'Nghe lại: cần mấy cân?', en: 'Listen again: how many kilos?' } },
          { bieu: '⚖️', ten: 'mười cân', loi: 'so', goiY: { vi: 'Nghe lại: “hai cân thôi”.', en: 'Listen again: “hai cân thôi” (only two).' } }
        ] },
        { chu: 'Mình đi uống nước mía đi!', tu: 'nước mía', dung: 1, en: 'Let’s go for some sugarcane juice!', tranh: [
          { bieu: '🍵', ten: 'trà nóng', loi: 'nghia', goiY: { vi: 'Nghe lại: uống gì?', en: 'Listen again: drink what?' } },
          { bieu: '🥤', ten: 'nước mía' },
          { bieu: '🥛', ten: 'sữa', loi: 'nghia', goiY: { vi: 'Nghe lại: “nước mía”.', en: 'Listen again: “nước mía” (sugarcane juice).' } }
        ] }
      ] },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Chị có chuối', sau: '? – Có, chuối rất tươi.', chon: ['không', 'nhé', 'đi'], dung: 0, en: 'Do you have bananas? – Yes, very fresh ones.',
          goiY: [ null,
            { vi: '“nhé” để rủ. Hỏi có / không: “có … không?”.', en: '“nhé” is for suggesting. Yes/no question: “có … không?”.' },
            { vi: '“đi” để giục. Hỏi có / không: “có … không?”.', en: '“đi” is for urging. Yes/no question: “có … không?”.' }
          ] },
        { truoc: 'Tôi muốn mua hai', sau: 'dưa hấu.', chon: ['quả', 'con', 'quyển'], dung: 0, en: 'I want to buy two watermelons.',
          goiY: [ null,
            { vi: '“con” cho con vật. Hoa quả: “quả” (miền Nam: trái).', en: '“con” is for animals. Fruit: “quả” (South: trái).' },
            { vi: '“quyển” cho sách vở. Hoa quả: “quả”.', en: '“quyển” is for books. Fruit: “quả”.' }
          ] },
        { truoc: 'Xoài', sau: 'bao nhiêu tiền một cân ạ?', chon: ['này', 'của', 'đừng'], dung: 0, en: 'How much are these mangoes per kilo?',
          goiY: [ null,
            { vi: '“của” cần người đi sau: của tôi. Chỉ đồ trước mặt: “này”.', en: '“của” needs an owner after it. To point at something here: “này”.' },
            { vi: '“đừng” đứng trước động từ. Chỉ đồ trước mặt: “này”.', en: '“đừng” goes before a verb. To point here: “này”.' }
          ] },
        { truoc: 'Chị muốn mua', sau: 'quả cam?', chon: ['mấy', 'không', 'nhé'], dung: 0, en: 'How many oranges would you like?',
          goiY: [ null,
            { vi: '“không” để hỏi có / không. Hỏi số lượng nhỏ: “mấy”.', en: '“không” is for yes/no. To ask a small number: “mấy”.' },
            { vi: '“nhé” để rủ. Hỏi số lượng: “mấy”.', en: '“nhé” is for suggesting. To ask a number: “mấy”.' }
          ] },
        { truoc: 'Cái túi màu xanh kia là', sau: 'tôi.', chon: ['của', 'này', 'mấy'], dung: 0, en: 'That blue bag over there is mine.',
          goiY: [ null,
            { vi: '“này” đi sau danh từ. Nói chủ: “của tôi”.', en: '“này” goes after a noun. For an owner: “của tôi”.' },
            { vi: '“mấy” để hỏi số. Nói chủ: “của tôi”.', en: '“mấy” asks a number. For an owner: “của tôi”.' }
          ] },
        { bieu: '☀️', truoc: 'Trời nắng to.', sau: 'quên đội mũ nhé!', chon: ['Đừng', 'Mấy', 'Của'], dung: 0, en: 'It’s very sunny. Don’t forget your hat!',
          goiY: [ null,
            { vi: '“Mấy” để hỏi số. Dặn không làm: “Đừng”.', en: '“Mấy” asks a number. A warning: “Đừng”.' },
            { vi: '“Của” để nói chủ. Dặn không làm: “Đừng”.', en: '“Của” shows an owner. A warning: “Đừng”.' }
          ] },
        { truoc: 'Mua xong rồi, mình đi ăn bún chả', sau: '!', chon: ['nhé', 'không', 'của'], dung: 0, en: 'We’re done shopping – let’s go and have bún chả!',
          goiY: [ null,
            { vi: '“không” cuối câu là câu hỏi. Rủ bạn: “nhé”.', en: '“không” at the end makes a question. To invite: “nhé”.' },
            { vi: '“của” cần người đi sau. Rủ bạn: “nhé”.', en: '“của” needs an owner after it. To invite: “nhé”.' }
          ] },
        { truoc: 'Tôi', sau: 'mua rau và thịt cho bữa tối.', chon: ['cần', 'này', 'đi'], dung: 0, en: 'I need to buy vegetables and meat for dinner.',
          goiY: [ null,
            { vi: '“này” đi sau danh từ. Trước động từ “mua”: “cần” (hoặc muốn).', en: '“này” goes after a noun. Before the verb “mua”: “cần”.' },
            { vi: '“đi” cuối câu là lời giục. Trước động từ “mua”: “cần” (hoặc muốn).', en: '“đi” at the end urges. Before the verb “mua”: “cần” (need).' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (người), co (có), dv (đồ vật), kh (không?), md (muốn/thích/cần), dt (động từ), so (số), lt (loại từ), nay (này/kia), cua (của), hoi (bao nhiêu/mấy), nhe (nhé), dung (đừng), tt
      luot: [
        { manh: [['Chị', 'chu'], ['có', 'co'], ['xoài', 'dv'], ['không?', 'kh']], tron: [2, 3, 0, 1], en: 'Do you have mangoes?' },
        { manh: [['Tôi', 'chu'], ['muốn', 'md'], ['mua', 'dt'], ['hai', 'so'], ['quả', 'lt'], ['dứa.', 'dv']], tron: [4, 2, 5, 0, 3, 1], en: 'I want to buy two pineapples.' },
        { manh: [['Cam', 'dv'], ['này', 'nay'], ['bao nhiêu tiền', 'hoi'], ['một cân?', 'tt']], tron: [2, 0, 3, 1], en: 'How much are these oranges per kilo?' },
        { manh: [['Cái túi', 'dv'], ['kia', 'nay'], ['là', 'dt'], ['của', 'cua'], ['tôi.', 'chu']], tron: [3, 4, 1, 0, 2], en: 'That bag is mine.' },
        { manh: [['Anh', 'chu'], ['mua', 'dt'], ['mấy', 'hoi'], ['quả', 'lt'], ['trứng?', 'dv']], tron: [2, 4, 0, 3, 1], en: 'How many eggs are you buying?' },
        { manh: [['Đừng', 'dung'], ['mua', 'dt'], ['nhiều quá', 'tt'], ['nhé.', 'nhe']], tron: [2, 3, 0, 1], en: 'Don’t buy too much.' },
        { manh: [['Tôi', 'chu'], ['thích', 'md'], ['ăn', 'dt'], ['bún chả', 'dv'], ['lắm.', 'tt']], tron: [3, 0, 4, 1, 2], en: 'I really like bún chả.' }
      ],
      goiY: {
        'co>dv': { vi: '“có” + đồ: có xoài.', en: '“có” + thing: có xoài.' },
        'md>dt': { vi: '“muốn / thích / cần” đứng trước động từ: muốn mua.', en: '“muốn / thích / cần” comes before the verb.' },
        'so>lt': { vi: 'Số + loại từ + đồ: hai quả dứa.', en: 'Number + classifier + noun: hai quả dứa.' },
        'lt>dv': { vi: 'Loại từ trước đồ vật: quả dứa.', en: 'The classifier comes before the noun.' },
        'dv>nay': { vi: 'Đồ vật trước, “này / kia” sau: cam này.', en: 'The noun first, then “này / kia”.' },
        'cua>chu': { vi: '“của” + người: của tôi.', en: '“của” + owner: của tôi.' },
        'dung>dt': { vi: '“đừng” đứng ngay trước động từ.', en: '“đừng” comes right before the verb.' },
        'hoi>lt': { vi: '“mấy” + loại từ: mấy quả.', en: '“mấy” + classifier: mấy quả.' },
        '>kh': { vi: '“không?” đứng cuối câu hỏi.', en: '“không?” goes at the end of the question.' },
        '>nhe': { vi: '“nhé” đứng cuối câu.', en: '“nhé” goes at the end.' },
        'chu': { vi: 'Câu bắt đầu bằng người.', en: 'Start with the person.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  // Đoạn nghe: chị Hương kể buổi đi chợ sáng Chủ nhật. Khoảng 140 tiếng.
  doanNghe: {
    bieu: '🧺', kieu: { vi: 'Lời kể', en: 'Short talk' },
    tinhHuong: { vi: 'Chị Hương kể về buổi đi chợ sáng Chủ nhật với bạn.', en: 'Hương talks about going to the market on Sunday morning with a friend.' },
    cau: [
      'Sáng Chủ nhật, tôi và chị Mai đi chợ gần nhà.',
      'Chúng tôi đi lúc bảy giờ, vì buổi sáng rau rất tươi.',
      'Tôi hỏi cô bán hoa quả: “Cô có xoài không ạ?”',
      'Cô nói: “Có, xoài này ngọt lắm, sáu mươi nghìn một cân.”',
      'Tôi muốn mua hai cân, nhưng chị Mai nói: “Đừng mua nhiều quá nhé, nhà mình ít người.”',
      'Vậy tôi mua một cân xoài và năm quả cam.',
      'Chị Mai cần mua thịt, rau và ba quả dưa chuột.',
      'Ở chợ có một chiếc túi vải màu xanh rất đẹp.',
      'Tôi hỏi: “Cái túi kia bao nhiêu tiền ạ?” Cô bán hàng nói: “Tám mươi nghìn.”',
      'Bây giờ chiếc túi đó là của tôi.',
      'Mua xong, chị Mai rủ: “Mình đi uống nước mía đi!”'
    ],
    dich: [
      'On Sunday morning, Mai and I went to the market near home.',
      'We went at seven, because the vegetables are very fresh in the morning.',
      'I asked the fruit seller: “Do you have mangoes?”',
      'She said: “Yes, these mangoes are very sweet – sixty thousand a kilo.”',
      'I wanted to buy two kilos, but Mai said: “Don’t buy too much – there are only a few of us at home.”',
      'So I bought one kilo of mangoes and five oranges.',
      'Mai needed to buy meat, vegetables and three cucumbers.',
      'At the market there was a very pretty blue cloth bag.',
      'I asked: “How much is that bag?” The seller said: “Eighty thousand.”',
      'Now that bag is mine.',
      'When we finished shopping, Mai said: “Let’s go for sugarcane juice!”'
    ],
    hoi: [
      { hoi: 'Hai chị đi chợ lúc mấy giờ?', en: 'What time did they go to the market?', chon: ['Sáu giờ', 'Bảy giờ', 'Tám giờ'], chonEn: ['Six', 'Seven', 'Eight'], dung: 1 },
      { hoi: 'Chị Hương mua bao nhiêu xoài?', en: 'How many mangoes did Hương buy?', chon: ['Một cân', 'Hai cân', 'Năm quả'], chonEn: ['One kilo', 'Two kilos', 'Five'], dung: 0 },
      { hoi: 'Cái túi vải giá bao nhiêu?', en: 'How much was the cloth bag?', chon: ['Sáu mươi nghìn', 'Tám mươi nghìn', 'Một trăm nghìn'], chonEn: ['60,000', '80,000', '100,000'], dung: 1 },
      { hoi: 'Mua xong, chị Mai rủ đi đâu?', en: 'After shopping, where did Mai suggest going?', chon: ['Đi ăn phở', 'Về nhà', 'Đi uống nước mía'], chonEn: ['For phở', 'Home', 'For sugarcane juice'], dung: 2 }
    ]
  },
  // Nhiệm vụ nói: ghi âm trên máy, tự đánh giá; không nhận dạng giọng nói, không gửi đi
  nhiemVu: {
    loai: 'noi',
    tinhHuong: { vi: 'Bạn đi chợ cuối tuần với một người bạn. Hãy nói với người bán hàng, rồi rủ bạn của bạn đi ăn.', en: 'You go to the weekend market with a friend. Talk to the seller, then invite your friend for a meal.' },
    y: [
      { vi: 'Hỏi người bán: có … không? và bao nhiêu tiền?', en: 'Ask the seller: có … không? and bao nhiêu tiền?' },
      { vi: 'Nói bạn muốn mua mấy quả / mấy cân.', en: 'Say how many pieces or kilos you want to buy.' },
      { vi: 'Rủ bạn đi ăn hoặc uống bằng “nhé” hoặc “đi”.', en: 'Invite your friend to eat or drink with “nhé” or “đi”.' }
    ],
    cauTruc: { vi: 'Chị có … không? · … bao nhiêu tiền? · Tôi muốn mua + số + loại từ · Mình đi … nhé!', en: 'Chị có … không? (do you have …?) · … bao nhiêu tiền? (how much?) · Tôi muốn mua + number + classifier · Mình đi … nhé! (let’s …)' },
    mau: [
      'Chị ơi, chị có cam không ạ?',
      'Cam này bao nhiêu tiền một cân?',
      'Tôi muốn mua hai cân cam và một quả dưa hấu.',
      'Cảm ơn chị.',
      'Lan ơi, mua xong rồi, mình đi ăn phở nhé!'
    ],
    mauEn: [
      'Excuse me, do you have oranges?',
      'How much are these oranges per kilo?',
      'I’d like two kilos of oranges and one watermelon.',
      'Thank you.',
      'Lan, we’re done shopping – let’s go and have phở!'
    ]
  },
  qua: {
    bieu: '🏆', ten: 'Xong Bậc 1!',
    dong: [
      { chu: 'Ở chợ Việt Nam, người mua hay hỏi “Bớt cho em một chút nhé?” và cười vui vẻ.', en: 'At Vietnamese markets, buyers often ask “Bớt cho em một chút nhé?” (a little discount?) with a smile.' },
      { chu: 'Huy hiệu Bậc 1 là tham chiếu Khung năng lực, không phải chứng chỉ.', en: 'The Level 1 badge is a reference to the proficiency framework, not a certificate.' },
      { chu: 'Tôi học xong Bậc 1 rồi!', en: 'I have finished Level 1!', noi: true }
    ]
  },
  tiep: { href: '../cv-b2-01/', nhan: { vi: 'Sang Bậc 2 →', en: 'On to Level 2 →' } }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
