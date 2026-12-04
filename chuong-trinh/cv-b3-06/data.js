/* Chương trình CVCEC · Bậc 3 · Bài 6 (cv-b3-06) – Đợt G (CVCEC giao 03-12-2026), theo khuôn Bậc 2.
   Chủ điểm: dao-duc (đến chơi nhà người Việt, "nhập gia tuỳ tục"). Ngữ pháp vui: nhỉ / chứ / ư – tình thái thường gặp
   (bài trọng tâm của điểm np-b3-nhi-chu-u); ôn đi / đừng / nhé của Bậc 1 (xếp lại 03-12-2026). Nhiệm vụ: Nói (đóng vai khách đến chơi nhà).
   Mọi câu, trò chơi do CVCEC tự soạn. Song ngữ (nutEn). Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'cv-b3-06', bac: 3, so: 6, chuDiem: 'dao-duc', nutEn: true,
  nhan: { vi: 'Chương trình CVCEC · Bậc 3 · Bài 6', en: 'CVCEC Programme · Level 3 · Lesson 6' },
  ten: 'Đến chơi nhà người Việt', tenEn: 'Visiting a Vietnamese home',
  mucTieu: { chu: 'Hôm nay tôi học: chào hỏi, khen, nhận lời mời và cảm ơn đúng phép lịch sự khi đến chơi nhà.', en: 'Today’s lesson: greeting, complimenting, accepting invitations and thanking people politely when visiting a home.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Hoa lan', 'đẹp quá', 'bác', 'nhỉ!'],
    congThuc: [
      { chu: { vi: 'câu nói', en: 'statement' } },
      { chu: 'nhỉ / chứ / ư', nhan: true },
      { chu: { vi: '(ạ)', en: '(ạ – polite)' } }
    ],
    noi: '+',
    cau: [
      { chu: 'Nhà bác đẹp quá nhỉ!', en: 'Your house is so lovely, isn’t it! (nhỉ: inviting agreement)' },
      { chu: 'Hai bác vẫn khoẻ chứ ạ?', en: 'You are both well, I hope? (chứ: expecting “yes”)' },
      { chu: 'Bác tự trồng hết ư?', en: 'You grew all of this yourself? (ư: surprise)' }
    ],
    tuMoi: [
      { chu: 'khách sáo', nhan: { vi: 'ngại ngùng, giữ lễ quá mức', en: 'overly formal, shy' } },
      { chu: 'tự nhiên', nhan: { vi: 'thoải mái như ở nhà mình', en: 'at ease, “make yourself at home”' } },
      { chu: 'gắp', nhan: { vi: 'lấy thức ăn bằng đũa', en: 'to pick up food with chopsticks' } },
      { chu: 'xin phép', nhan: { vi: 'hỏi ý trước khi làm', en: 'to ask permission' } },
      { chu: 'mời', nhan: { vi: 'nói để người khác làm trước', en: 'to invite, to offer first' } }
    ]
  },
  troChoi: [
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn tình huống.', en: 'Listen, pick the situation.' },
      luot: [
        { chu: 'Cháu vào nhà đi, đừng đứng ngoài cửa nữa.', tu: 'mời vào nhà', dung: 0, en: 'Come in, don’t stand outside the door.', tranh: [
          { bieu: '🚪', ten: 'mời vào nhà' },
          { bieu: '🍵', ten: 'mời uống trà', loi: 'nghia', goiY: { vi: 'Nghe lại: “vào nhà đi”.', en: 'Listen again: “vào nhà đi” (come in).' } },
          { bieu: '👋', ten: 'chào ra về', loi: 'nghia', goiY: { vi: 'Khách vừa đến cửa. Nghe lại.', en: 'The guest has just arrived. Listen again.' } }
        ] },
        { chu: 'Mời cháu uống chén trà đi cho ấm.', tu: 'mời uống trà', dung: 2, en: 'Have a cup of tea to warm up.', tranh: [
          { bieu: '🍚', ten: 'mời ăn cơm', loi: 'nghia', goiY: { vi: 'Nghe lại: “chén trà”.', en: 'Listen again: “chén trà” (cup of tea).' } },
          { bieu: '🍊', ten: 'mời ăn hoa quả', loi: 'nghia', goiY: { vi: 'Nghe lại: “uống trà”.', en: 'Listen again: “uống trà” (drink tea).' } },
          { bieu: '🍵', ten: 'mời uống trà' }
        ] },
        { chu: 'Chậu lan nhà bác đẹp quá nhỉ!', tu: 'khen hoa', dung: 1, en: 'Your pot of orchids is so beautiful, isn’t it!', tranh: [
          { bieu: '🐕', ten: 'khen con chó', loi: 'nghia', goiY: { vi: 'Nghe lại: “chậu lan”.', en: 'Listen again: “chậu lan” (pot of orchids).' } },
          { bieu: '🌸', ten: 'khen hoa' },
          { bieu: '🥢', ten: 'khen món ăn', loi: 'nghia', goiY: { vi: 'Nghe lại: “chậu lan… đẹp quá”.', en: 'Listen again: “chậu lan… đẹp quá” (the orchids are lovely).' } }
        ] },
        { chu: 'Món nem này ngon quá bác nhỉ!', tu: 'khen món ăn', dung: 0, en: 'These spring rolls are delicious, aren’t they!', tranh: [
          { bieu: '🥢', ten: 'khen món ăn' },
          { bieu: '🌸', ten: 'khen hoa', loi: 'nghia', goiY: { vi: 'Nghe lại: “món nem… ngon quá”.', en: 'Listen again: “món nem… ngon quá” (the spring rolls are tasty).' } },
          { bieu: '🏠', ten: 'khen nhà', loi: 'nghia', goiY: { vi: 'Nghe lại: “ngon” là nói về món ăn.', en: 'Listen again: “ngon” (tasty) is about food.' } }
        ] },
        { chu: 'Cháu xin phép về ạ. Lần sau cháu lại đến chơi nhé.', tu: 'chào ra về', dung: 2, en: 'May I take my leave. I’ll come and visit again next time.', tranh: [
          { bieu: '🚪', ten: 'mời vào nhà', loi: 'nghia', goiY: { vi: 'Nghe lại: “xin phép về”.', en: 'Listen again: “xin phép về” (take my leave).' } },
          { bieu: '🍵', ten: 'mời uống trà', loi: 'nghia', goiY: { vi: 'Nghe lại: “xin phép về”.', en: 'Listen again: “xin phép về” (take my leave).' } },
          { bieu: '👋', ten: 'chào ra về' }
        ] },
        { chu: 'Cháu ơi, vào nhà thì để giày ở ngoài nhé.', tu: 'cởi giày', dung: 1, en: 'When you come in, please leave your shoes outside.', tranh: [
          { bieu: '🧥', ten: 'cởi áo khoác', loi: 'nghia', goiY: { vi: 'Nghe lại: “để giày ở ngoài”.', en: 'Listen again: “để giày ở ngoài” (leave your shoes outside).' } },
          { bieu: '👟', ten: 'cởi giày' },
          { bieu: '👜', ten: 'để túi', loi: 'nghia', goiY: { vi: 'Nghe lại: “giày”.', en: 'Listen again: “giày” (shoes).' } }
        ] },
        { chu: 'Cháu ăn thêm bát cơm nữa đi!', tu: 'mời ăn thêm', dung: 0, en: 'Have another bowl of rice!', tranh: [
          { bieu: '🍚', ten: 'mời ăn thêm' },
          { bieu: '🍵', ten: 'mời uống trà', loi: 'nghia', goiY: { vi: 'Nghe lại: “bát cơm”.', en: 'Listen again: “bát cơm” (bowl of rice).' } },
          { bieu: '👋', ten: 'chào ra về', loi: 'nghia', goiY: { vi: 'Nghe lại: “ăn thêm… đi”.', en: 'Listen again: “ăn thêm… đi” (have more).' } }
        ] }
      ] },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ cuối câu.', en: 'Choose the end word.' },
      luot: [
        { truoc: 'Nhà bác đẹp quá', sau: '!', chon: ['nhỉ', 'ư', 'đi'], dung: 0, en: 'Your house is so lovely, isn’t it!',
          goiY: [ null,
            { vi: '“ư” dùng để hỏi khi ngạc nhiên. Đây là lời khen, muốn người nghe đồng ý: “nhỉ”.', en: '“ư” asks in surprise. This is a compliment inviting agreement: “nhỉ”.' },
            { vi: '“đi” dùng để mời, giục ai làm gì.', en: '“đi” urges someone to do something.' }
          ] },
        { truoc: 'Lâu rồi không gặp, bác vẫn khoẻ', sau: 'ạ?', chon: ['chứ', 'nhỉ', 'đi'], dung: 0, en: 'It’s been a long time – you are well, I hope?',
          goiY: [ null,
            { vi: 'Hỏi thăm, mong câu trả lời “có”: dùng “chứ”.', en: 'Asking after someone, expecting “yes”: use “chứ”.' },
            { vi: '“đi” dùng để mời, giục. Đây là câu hỏi thăm.', en: '“đi” urges. This is a polite question.' }
          ] },
        { truoc: 'Cháu ngồi', sau: ', đừng đứng thế.', chon: ['đi', 'ư', 'chứ'], dung: 0, en: 'Sit down – don’t stand like that.',
          goiY: [ null,
            { vi: '“ư” dùng để hỏi ngạc nhiên. Đây là lời mời: “đi”.', en: '“ư” asks in surprise. This is an invitation: “đi”.' },
            { vi: 'Đây là lời mời ngồi: dùng “đi”.', en: 'This invites someone to sit: use “đi”.' }
          ] },
        { truoc: 'Cháu', sau: 'khách sáo nhé, cứ tự nhiên.', chon: ['đừng', 'đi', 'chứ'], dung: 0, en: 'Don’t be shy – make yourself at home.',
          goiY: [ null,
            { vi: 'Khuyên không nên làm gì: “đừng” đứng trước việc đó.', en: 'Advising against something: “đừng” goes before it.' },
            { vi: 'Khuyên không nên làm gì: dùng “đừng”.', en: 'Advising against something: use “đừng”.' }
          ] },
        { truoc: 'Bác tự trồng hết chỗ rau này', sau: '?', chon: ['ư', 'đi', 'nhé'], dung: 0, en: 'You grew all these vegetables yourself?',
          goiY: [ null,
            { vi: 'Đây là câu hỏi ngạc nhiên: dùng “ư”.', en: 'This is a surprised question: use “ư”.' },
            { vi: '“nhé” dùng để rủ, dặn. Đây là câu hỏi ngạc nhiên: “ư”.', en: '“nhé” suggests or reminds. This is a surprised question: “ư”.' }
          ] },
        { truoc: 'Lần sau cháu lại đến chơi', sau: '!', chon: ['nhé', 'ư', 'đừng'], dung: 0, en: 'Come and visit again next time!',
          goiY: [ null,
            { vi: '“ư” dùng để hỏi ngạc nhiên. Đây là lời dặn nhẹ: “nhé”.', en: '“ư” asks in surprise. This is a friendly reminder: “nhé”.' },
            { vi: '“đừng” đứng trước động từ. Cuối lời dặn dùng “nhé”.', en: '“đừng” goes before a verb. A friendly reminder ends with “nhé”.' }
          ] },
        { truoc: '– Cháu có ăn được mắm tôm không? – Dạ, cháu ăn được', sau: 'ạ!', chon: ['chứ', 'ư', 'nhỉ'], dung: 0, en: '– Can you eat shrimp paste? – Of course I can!',
          goiY: [ null,
            { vi: 'Đây là câu trả lời chắc chắn: dùng “chứ”.', en: 'This is a confident answer: use “chứ”.' },
            { vi: 'Khẳng định điều chắc chắn: dùng “chứ”.', en: 'Stating something for sure: use “chứ”.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: tg (thời gian), moi (Mời), chu (người), dg (đừng), vn (việc / tính chất), muc (quá, hết), tt (nhỉ / chứ / ư / đi / nhé), a (ạ)
      luot: [
        { manh: [['Nhà bác', 'chu'], ['đẹp', 'vn'], ['quá', 'muc'], ['nhỉ!', 'tt']], tron: [2, 0, 3, 1], en: 'Your house is so lovely, isn’t it!' },
        { manh: [['Hai bác', 'chu'], ['vẫn khoẻ', 'vn'], ['chứ', 'tt'], ['ạ?', 'a']], tron: [3, 1, 0, 2], en: 'You are both well, I hope?' },
        { manh: [['Cháu', 'chu'], ['ngồi', 'vn'], ['đi!', 'tt']], tron: [2, 0, 1], en: 'Sit down!' },
        { manh: [['Cháu', 'chu'], ['đừng', 'dg'], ['khách sáo', 'vn'], ['nhé!', 'tt']], tron: [3, 2, 0, 1], en: 'Don’t be shy!' },
        { manh: [['Bác', 'chu'], ['tự trồng', 'vn'], ['hết', 'muc'], ['ư?', 'tt']], tron: [1, 3, 0, 2], en: 'You grew all of it yourself?' },
        { manh: [['Lần sau', 'tg'], ['cháu', 'chu'], ['lại đến chơi', 'vn'], ['nhé!', 'tt']], tron: [2, 0, 3, 1], en: 'Come and visit again next time!' },
        { manh: [['Mời', 'moi'], ['hai bác', 'chu'], ['ăn cơm', 'vn'], ['ạ.', 'a']], tron: [2, 3, 1, 0], en: 'Please, both of you, start eating. (inviting elders to eat first)' }
      ],
      goiY: {
        'chu': { vi: 'Câu bắt đầu bằng người hoặc vật được nói tới: “Nhà bác…”, “Cháu…”.', en: 'Start with the person or thing talked about: “Nhà bác…”, “Cháu…”.' },
        'chu>vn': { vi: 'Nói người trước, rồi đến việc.', en: 'Say the person first, then the action.' },
        'chu>a': { vi: 'Nói người trước, rồi đến việc.', en: 'Say the person first, then the action.' },
        'chu>dg': { vi: 'Câu bắt đầu bằng người: “Cháu…”.', en: 'Start with the person: “Cháu…”.' },
        'dg>vn': { vi: '“đừng” đứng trước việc không nên làm.', en: '“đừng” comes before what not to do.' },
        'vn>muc': { vi: 'Nói việc hoặc tính chất trước, rồi đến “quá”, “hết”.', en: 'Say the action or quality first, then “quá”, “hết”.' },
        'tt>a': { vi: '“chứ” đứng trước “ạ”.', en: '“chứ” comes before “ạ”.' },
        '>tt': { vi: '“nhỉ / chứ / ư / đi / nhé” đứng cuối câu.', en: '“nhỉ / chứ / ư / đi / nhé” go at the end of the sentence.' },
        '>a': { vi: '“ạ” đứng cuối cùng.', en: '“ạ” goes at the very end.' },
        'tg>chu': { vi: 'Câu bắt đầu bằng thời gian “Lần sau”.', en: 'The sentence starts with the time “Lần sau” (next time).' },
        'tg>vn': { vi: 'Câu bắt đầu bằng thời gian “Lần sau”.', en: 'The sentence starts with the time “Lần sau” (next time).' },
        'moi>chu': { vi: 'Lời mời bắt đầu bằng “Mời”.', en: 'The invitation starts with “Mời”.' },
        'moi>vn': { vi: 'Lời mời bắt đầu bằng “Mời”.', en: 'The invitation starts with “Mời”.' },
        'khac': { vi: 'Xem lại thứ tự từ; từ tình thái đứng cuối câu.', en: 'Check the word order; the mood word goes at the end.' }
      } }
  ],
  doanNghe: {
    bieu: '🏠', kieu: { vi: 'Lời kể', en: 'Short talk' },
    tinhHuong: { vi: 'Anna kể lần đầu đến chơi nhà bố mẹ một đồng nghiệp người Việt.', en: 'Anna talks about her first visit to a Vietnamese colleague’s parents.' },
    cau: [
      'Chủ nhật vừa rồi, tôi được chị Lan mời đến nhà bố mẹ chị ở Hà Nội chơi.',
      'Tôi mua một giỏ hoa quả nhỏ làm quà, vì chị Lan dặn không cần quà to.',
      'Đến cửa, tôi cởi giày rồi chào: “Cháu chào hai bác ạ.”',
      'Bác trai cười: “Chào cháu, cháu vào nhà đi! Đi đường xa có mệt không?”',
      'Tôi đáp: “Dạ, không mệt ạ. Hai bác khoẻ chứ ạ?”',
      'Bác gái mời tôi uống trà và nói: “Cháu đừng khách sáo nhé, cứ tự nhiên như ở nhà.”',
      'Nhìn chậu lan ngoài ban công, tôi khen: “Hoa lan đẹp quá bác nhỉ!”',
      'Bác trai nói bác tự trồng, tôi ngạc nhiên hỏi: “Bác tự trồng hết ư?”',
      'Bữa trưa có nem rán, canh cua và cá kho.',
      'Tôi mời hai bác ăn trước rồi mới cầm đũa, vì ở Việt Nam người trẻ thường mời người lớn tuổi trước.',
      'Bác gái gắp thức ăn cho tôi liên tục và nói: “Cháu ăn nhiều vào nhé!”',
      'Trước khi về, tôi cảm ơn hai bác và xin phép ra về.',
      'Bác trai dặn: “Lần sau nhớ lại chơi nhé!”'
    ],
    dich: [
      'Last Sunday, Lan invited me to visit her parents’ home in Hà Nội.',
      'I bought a small basket of fruit as a gift, because Lan said a big present wasn’t necessary.',
      'At the door, I took off my shoes and said: “Hello to you both.”',
      'Her father smiled: “Hello, come in! Are you tired after the long trip?”',
      'I answered: “No, not tired. You are both well, I hope?”',
      'Her mother offered me tea and said: “Don’t be shy, make yourself at home.”',
      'Seeing the pot of orchids on the balcony, I said: “The orchids are so lovely, aren’t they!”',
      'Her father said he grew them himself, and I asked in surprise: “You grew them all yourself?”',
      'Lunch was fried spring rolls, crab soup and braised fish.',
      'I invited them both to eat first before picking up my chopsticks, because in Vietnam younger people usually invite their elders first.',
      'Her mother kept putting food in my bowl and said: “Eat plenty!”',
      'Before leaving, I thanked them both and asked permission to go.',
      'Her father said: “Remember to come again next time!”'
    ],
    hoi: [
      { hoi: 'Anna mang quà gì đến?', en: 'What gift did Anna bring?', chon: ['Một bó hoa', 'Một giỏ hoa quả nhỏ', 'Một hộp bánh'], chonEn: ['A bunch of flowers', 'A small basket of fruit', 'A box of cakes'], dung: 1 },
      { hoi: 'Bác gái nói gì khi mời trà?', en: 'What did Lan’s mother say when offering tea?', chon: ['Cháu đừng khách sáo nhé', 'Cháu về sớm nhé', 'Cháu ăn nhiều vào nhé'], chonEn: ['Don’t be shy', 'Go home early', 'Eat plenty'], dung: 0 },
      { hoi: 'Vì sao Anna ngạc nhiên?', en: 'Why was Anna surprised?', chon: ['Vì bữa trưa có nhiều món', 'Vì bác trai tự trồng hoa lan', 'Vì nhà bác rất xa'], chonEn: ['Because lunch had many dishes', 'Because Lan’s father grew the orchids himself', 'Because the house was very far'], dung: 1 },
      { hoi: 'Trước khi cầm đũa, Anna làm gì?', en: 'What did Anna do before picking up her chopsticks?', chon: ['Mời hai bác ăn trước', 'Chụp ảnh món ăn', 'Rửa bát'], chonEn: ['Invited them both to eat first', 'Took photos of the food', 'Washed the bowls'], dung: 0 }
    ]
  },
  // Nhiệm vụ nói: ghi âm trên máy, tự đánh giá; không nhận dạng giọng nói, không gửi đi
  nhiemVu: {
    loai: 'noi',
    tinhHuong: { vi: 'Bạn đến chơi nhà bố mẹ một người bạn Việt Nam. Hãy đóng vai khách, nói từ lúc đến tới lúc về.', en: 'You visit a Vietnamese friend’s parents. Play the guest, from arriving to leaving.' },
    y: [
      { vi: 'Chào và hỏi thăm: “… khoẻ chứ ạ?”', en: 'Greet and ask after them: “… khoẻ chứ ạ?”' },
      { vi: 'Khen một điều trong nhà, dùng “nhỉ”; hỏi lại một câu ngạc nhiên với “ư”.', en: 'Compliment something in the home with “nhỉ”; ask one surprised question with “ư”.' },
      { vi: 'Mời người lớn ăn trước, cảm ơn và xin phép về.', en: 'Invite the elders to eat first, thank them and take your leave.' }
    ],
    cauTruc: { vi: '… khoẻ chứ ạ? · … quá nhỉ! · … ư? · Mời hai bác ăn cơm ạ. · Cháu xin phép về ạ.', en: '… khoẻ chứ ạ? (well, I hope?) · … quá nhỉ! (so …, isn’t it!) · … ư? (really?) · Mời hai bác ăn cơm ạ. (please start eating) · Cháu xin phép về ạ. (may I take my leave)' },
    mau: [
      'Cháu chào hai bác ạ. Hai bác vẫn khoẻ chứ ạ?',
      'Nhà bác nhiều cây xanh, mát quá nhỉ!',
      'Bác tự làm món nem này ư? Ngon quá ạ!',
      'Cháu mời hai bác ăn cơm ạ.',
      'Cháu cảm ơn hai bác. Cháu xin phép về ạ.'
    ],
    mauEn: [
      'Hello to you both. You are well, I hope?',
      'Your house has so many plants – it’s lovely and cool, isn’t it!',
      'You made these spring rolls yourself? They’re delicious!',
      'Please, both of you, start eating.',
      'Thank you both. May I take my leave now.'
    ]
  },
  qua: {
    bieu: '🍵', ten: 'Mời trà',
    dong: [
      { chu: 'Khách đến nhà, người Việt thường mời một chén trà nóng.', en: 'When guests arrive, Vietnamese people usually offer a cup of hot tea.' },
      { chu: 'Nhận chén trà bằng hai tay là cách tỏ lòng kính trọng người lớn.', en: 'Taking the cup with both hands shows respect to elders.' },
      { chu: 'Trà ngon quá bác nhỉ!', en: 'This tea is lovely, isn’t it!', noi: true }
    ]
  },
  tiep: { href: '../cv-b3-07/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
