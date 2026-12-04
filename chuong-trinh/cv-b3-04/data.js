/* Chương trình CVCEC · Bậc 3 · Bài 4 (cv-b3-04) – Đợt G (CVCEC giao 03-12-2026), theo khuôn Bậc 2.
   Chủ điểm: que-huong (chuyến về quê). Ngữ pháp vui: vì … nên … (bài trọng tâm của điểm np-b3-vi-nen).
   Nhiệm vụ: Nói (kể chuyến đi đáng nhớ, giải thích lý do). Đoạn nghe: lời kể về chuyến về quê ngoại ở Đồng Tháp (từ miền Nam: bông súng, xuồng).
   Mọi câu, trò chơi do CVCEC tự soạn. Song ngữ (nutEn). Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'cv-b3-04', bac: 3, so: 4, chuDiem: 'que-huong', nutEn: true,
  nhan: { vi: 'Chương trình CVCEC · Bậc 3 · Bài 4', en: 'CVCEC Programme · Level 3 · Lesson 4' },
  ten: 'Chuyến về quê', tenEn: 'A trip to the countryside',
  mucTieu: { chu: 'Hôm nay tôi học: kể về một chuyến đi và giải thích lý do.', en: 'Today’s lesson: describing a trip and explaining the reasons.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Vì', 'đường xa', 'nên', 'chúng tôi đi sớm.'],
    congThuc: [
      { chu: 'Vì', nhan: true },
      { chu: { vi: 'lý do', en: 'reason' } },
      { chu: 'nên', nhan: true },
      { chu: { vi: 'kết quả', en: 'result' } }
    ],
    cau: [
      { chu: 'Vì đường xa nên chúng tôi đi từ sáu giờ sáng.', en: 'Because it was a long way, we left at six in the morning.' },
      { chu: 'Vì nhớ bà nên tôi về quê.', en: 'Because I missed my grandmother, I went back to the countryside.' },
      { chu: 'Tôi phải về sớm vì công ty có việc gấp.', en: 'I had to go back early because my company had something urgent. (result first, then “vì” + reason)' }
    ],
    tuMoi: [
      { chu: 'quê ngoại', nhan: { vi: 'quê của mẹ', en: 'mother’s home village' } },
      { chu: 'kênh rạch', nhan: { vi: 'đường nước nhỏ', en: 'canals and creeks' } },
      { chu: 'xuồng', nhan: { vi: 'thuyền nhỏ (miền Nam)', en: 'small boat (South)' } },
      { chu: 'bông súng / hoa súng', nhan: { vi: 'hoa mọc dưới nước (Nam / Bắc)', en: 'water lily (South / North)' } },
      { chu: 'ngạc nhiên', nhan: { vi: 'thấy lạ, không nghĩ tới', en: 'surprised' } }
    ]
  },
  troChoi: [
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn kết quả.', en: 'Listen, pick the result.' },
      luot: [
        { chu: 'Vì trời mưa to nên chúng tôi ở nhà.', tu: 'ở nhà', dung: 0, en: 'Because it rained heavily, we stayed home.', tranh: [
          { bieu: '🏠', ten: 'ở nhà' },
          { bieu: '🏖️', ten: 'đi biển', loi: 'nghia', goiY: { vi: 'Nghe phần sau “nên”.', en: 'Listen to the part after “nên”.' } },
          { bieu: '🚲', ten: 'đạp xe', loi: 'nghia', goiY: { vi: 'Nghe lại: “nên chúng tôi ở nhà”.', en: 'Listen again: “nên chúng tôi ở nhà” (so we stayed home).' } }
        ] },
        { chu: 'Vì đường xa nên chúng tôi đi xe khách.', tu: 'đi xe khách', dung: 2, en: 'Because it was far, we took the coach.', tranh: [
          { bieu: '🚶', ten: 'đi bộ', loi: 'nghia', goiY: { vi: 'Đường xa thì không đi bộ. Nghe phần sau “nên”.', en: 'It’s far, so not on foot. Listen after “nên”.' } },
          { bieu: '🚲', ten: 'đi xe đạp', loi: 'nghia', goiY: { vi: 'Nghe lại: “xe khách”.', en: 'Listen again: “xe khách” (coach).' } },
          { bieu: '🚌', ten: 'đi xe khách' }
        ] },
        { chu: 'Vì nước lên nên người ta đi lại bằng xuồng.', tu: 'đi xuồng', dung: 1, en: 'Because the water has risen, people get around by boat.', tranh: [
          { bieu: '🚗', ten: 'đi ô tô', loi: 'nghia', goiY: { vi: 'Nước lên thì đi gì? Nghe lại.', en: 'The water is high – how do people travel? Listen again.' } },
          { bieu: '🛶', ten: 'đi xuồng' },
          { bieu: '🛵', ten: 'đi xe máy', loi: 'nghia', goiY: { vi: 'Nghe lại: “bằng xuồng”.', en: 'Listen again: “bằng xuồng” (by boat).' } }
        ] },
        { chu: 'Vì trời nóng quá nên cả nhà ngồi dưới gốc cây cho mát.', tu: 'ngồi dưới gốc cây', dung: 0, en: 'Because it was so hot, the whole family sat under a tree to cool down.', tranh: [
          { bieu: '🌳', ten: 'ngồi dưới gốc cây' },
          { bieu: '🔥', ten: 'nhóm bếp', loi: 'nghia', goiY: { vi: 'Trời nóng thì tìm chỗ mát. Nghe lại.', en: 'When it’s hot, you look for shade. Listen again.' } },
          { bieu: '🛏️', ten: 'đi ngủ', loi: 'nghia', goiY: { vi: 'Nghe lại: “dưới gốc cây”.', en: 'Listen again: “dưới gốc cây” (under a tree).' } }
        ] },
        { chu: 'Vì lúa đã chín nên cả làng ra đồng gặt lúa.', tu: 'gặt lúa', dung: 2, en: 'Because the rice was ripe, the whole village went to the fields to harvest.', tranh: [
          { bieu: '🎣', ten: 'câu cá', loi: 'nghia', goiY: { vi: 'Nghe lại: làm gì với lúa chín?', en: 'Listen again: what do you do with ripe rice?' } },
          { bieu: '🌱', ten: 'cấy lúa', loi: 'nghia', goiY: { vi: 'Lúa đã chín thì gặt, không cấy nữa.', en: 'Ripe rice is harvested, not planted.' } },
          { bieu: '🌾', ten: 'gặt lúa' }
        ] },
        { chu: 'Vì nhớ bà nên tuần nào tôi cũng gọi điện cho bà.', tu: 'gọi điện', dung: 1, en: 'Because I miss my grandmother, I call her every week.', tranh: [
          { bieu: '✉️', ten: 'viết thư', loi: 'nghia', goiY: { vi: 'Nghe lại: “gọi điện”.', en: 'Listen again: “gọi điện” (phone).' } },
          { bieu: '📞', ten: 'gọi điện' },
          { bieu: '🎁', ten: 'gửi quà', loi: 'nghia', goiY: { vi: 'Nghe lại: “gọi điện”.', en: 'Listen again: “gọi điện” (phone).' } }
        ] },
        { chu: 'Vì xe bị hỏng giữa đường nên chúng tôi đến muộn hai tiếng.', tu: 'đến muộn', dung: 0, en: 'Because the car broke down on the way, we arrived two hours late.', tranh: [
          { bieu: '⏰', ten: 'đến muộn' },
          { bieu: '🏁', ten: 'đến sớm', loi: 'nghia', goiY: { vi: 'Xe hỏng thì sớm hay muộn? Nghe lại.', en: 'The car broke down – early or late? Listen again.' } },
          { bieu: '🏨', ten: 'ở khách sạn', loi: 'nghia', goiY: { vi: 'Nghe lại: “đến muộn hai tiếng”.', en: 'Listen again: “đến muộn hai tiếng” (two hours late).' } }
        ] }
      ] },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Hôm ấy,', sau: 'trời mưa to nên chúng tôi hoãn chuyến đi.', chon: ['vì', 'nên', 'nhưng'], dung: 0, en: 'That day, because it rained heavily, we put off the trip.',
          goiY: [ null,
            { vi: 'Câu đã có “nên” ở vế sau. Vế lý do mở đầu bằng “vì”.', en: 'The sentence already has “nên” later. The reason starts with “vì”.' },
            { vi: '“nhưng” nói ý trái ngược. Đây là lý do: dùng “vì”.', en: '“nhưng” shows contrast. This is a reason: use “vì”.' }
          ] },
        { truoc: 'Vì đường xa', sau: 'chúng tôi đi từ sáu giờ sáng.', chon: ['nên', 'vì', 'nhưng'], dung: 0, en: 'Because it was a long way, we left at six in the morning.',
          goiY: [ null,
            { vi: 'Câu đã có “Vì”. Vế kết quả dùng “nên”.', en: 'The sentence already has “Vì”. The result uses “nên”.' },
            { vi: 'Đi sớm là kết quả của đường xa: dùng “nên”.', en: 'Leaving early is the result of the distance: use “nên”.' }
          ] },
        { truoc: 'Bà nấu canh chua cá lóc', sau: 'biết tôi thích món này.', chon: ['vì', 'nên', 'nếu'], dung: 0, en: 'Grandma cooked sour fish soup because she knows I like it.',
          goiY: [ null,
            { vi: 'Vế sau là lý do (bà biết tôi thích): dùng “vì”.', en: 'The second part is the reason: use “vì”.' },
            { vi: '“nếu” nói giả định. Đây là lý do thật: dùng “vì”.', en: '“nếu” is for a condition. This is a real reason: use “vì”.' }
          ] },
        { truoc: 'Vì ở thành phố lâu', sau: 'vợ tôi rất ngạc nhiên khi thấy trời đầy sao.', chon: ['nên', 'nhưng', 'thì'], dung: 0, en: 'Because she has lived in the city for a long time, my wife was amazed to see a sky full of stars.',
          goiY: [ null,
            { vi: 'Ngạc nhiên là kết quả: “Vì … nên …”.', en: 'Being amazed is the result: “Vì … nên …”.' },
            { vi: 'Sau “Vì” dùng “nên”, không dùng “thì”.', en: 'After “Vì” use “nên”, not “thì”.' }
          ] },
        { truoc: 'Tôi phải về sớm', sau: 'công ty có việc gấp.', chon: ['vì', 'nên', 'tuy'], dung: 0, en: 'I had to go back early because my company had something urgent.',
          goiY: [ null,
            { vi: 'Kết quả đứng trước, lý do đứng sau: dùng “vì”.', en: 'The result comes first, the reason after: use “vì”.' },
            { vi: '“tuy” nói ý trái ngược. Đây là lý do: dùng “vì”.', en: '“tuy” shows contrast. This is a reason: use “vì”.' }
          ] },
        { truoc: 'Quê tôi rất đẹp,', sau: 'đường về hơi xa.', chon: ['nhưng', 'nên', 'vì'], dung: 0, en: 'My home village is very beautiful, but the road there is rather long.',
          goiY: [ null,
            { vi: 'Quê đẹp không làm đường xa. Hai ý trái nhau: dùng “nhưng”.', en: 'A beautiful village doesn’t make the road long. The ideas contrast: use “nhưng”.' },
            { vi: 'Hai ý trái nhau, không phải lý do: dùng “nhưng”.', en: 'The ideas contrast; it is not a reason: use “nhưng”.' }
          ] },
        { truoc: 'Vì xe khách đông quá', sau: 'chúng tôi phải đứng suốt một tiếng.', chon: ['nên', 'vì', 'nhưng'], dung: 0, en: 'Because the coach was so crowded, we had to stand for a whole hour.',
          goiY: [ null,
            { vi: 'Câu đã có “Vì”. Vế kết quả dùng “nên”.', en: 'The sentence already has “Vì”. The result uses “nên”.' },
            { vi: 'Phải đứng là kết quả của xe đông: dùng “nên”.', en: 'Having to stand is the result of the crowd: use “nên”.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: vi (vì), ly (lý do), nen (nên), kq (người ở vế kết quả), kq2 (việc ở vế kết quả)
      luot: [
        { manh: [['Vì', 'vi'], ['trời mưa to', 'ly'], ['nên', 'nen'], ['chúng tôi ở nhà.', 'kq']], tron: [2, 0, 3, 1], en: 'Because it rained heavily, we stayed home.' },
        { manh: [['Vì', 'vi'], ['đường xa', 'ly'], ['nên', 'nen'], ['chúng tôi đi xe khách.', 'kq']], tron: [3, 2, 1, 0], en: 'Because it was far, we took the coach.' },
        { manh: [['Vì', 'vi'], ['nhớ bà', 'ly'], ['nên', 'nen'], ['tôi về quê.', 'kq']], tron: [1, 3, 0, 2], en: 'Because I missed my grandmother, I went back to the village.' },
        { manh: [['Vì', 'vi'], ['nước lên', 'ly'], ['nên', 'nen'], ['người ta', 'kq'], ['đi bằng xuồng.', 'kq2']], tron: [4, 2, 0, 3, 1], en: 'Because the water rose, people travelled by boat.' },
        { manh: [['Tôi', 'kq'], ['về sớm', 'kq2'], ['vì', 'vi'], ['công ty có việc gấp.', 'ly']], tron: [2, 3, 1, 0], en: 'I went back early because my company had something urgent.' },
        { manh: [['Vì', 'vi'], ['lúa đã chín', 'ly'], ['nên', 'nen'], ['cả làng', 'kq'], ['ra đồng gặt.', 'kq2']], tron: [2, 4, 1, 0, 3], en: 'Because the rice was ripe, the whole village went out to harvest.' },
        { manh: [['Bà', 'kq'], ['nấu canh chua', 'kq2'], ['vì', 'vi'], ['tôi thích món này.', 'ly']], tron: [3, 0, 2, 1], en: 'Grandma cooked sour soup because I like it.' }
      ],
      goiY: {
        'vi>ly': { vi: '“Vì” đứng trước lý do.', en: '“Vì” comes before the reason.' },
        'vi>nen': { vi: 'Lý do mở đầu bằng “Vì”.', en: 'The reason starts with “Vì”.' },
        'vi>kq': { vi: 'Câu này bắt đầu bằng “Vì” + lý do.', en: 'This sentence starts with “Vì” + reason.' },
        'vi>kq2': { vi: 'Lý do mở đầu bằng “vì”.', en: 'The reason starts with “vì”.' },
        'ly>nen': { vi: 'Sau “Vì” là lý do, rồi mới đến “nên”.', en: 'After “Vì” comes the reason, then “nên”.' },
        'ly>kq': { vi: 'Sau “Vì” là lý do.', en: 'After “Vì” comes the reason.' },
        'ly>kq2': { vi: 'Sau “vì” là lý do.', en: 'After “vì” comes the reason.' },
        'nen>kq': { vi: '“nên” đứng trước kết quả.', en: '“nên” comes before the result.' },
        'nen>kq2': { vi: '“nên” đứng trước kết quả.', en: '“nên” comes before the result.' },
        'kq>vi': { vi: 'Ở câu này, kết quả đứng trước; “vì” + lý do đứng sau.', en: 'In this sentence the result comes first; “vì” + reason comes after.' },
        'kq>ly': { vi: 'Bắt đầu bằng người: “Tôi…”, “Bà…”.', en: 'Start with the person: “Tôi…”, “Bà…”.' },
        'kq>kq2': { vi: 'Nói người trước, rồi đến việc làm.', en: 'Say the person first, then the action.' },
        'kq2>vi': { vi: 'Nói hết việc làm trước, rồi mới đến “vì”.', en: 'Finish the action first, then “vì”.' },
        'kq2>ly': { vi: 'Nói hết việc làm trước, rồi mới đến “vì” + lý do.', en: 'Finish the action first, then “vì” + reason.' },
        'khac': { vi: 'Xem lại: Vì + lý do + nên + kết quả.', en: 'Check: Vì + reason + nên + result.' }
      } }
  ],
  doanNghe: {
    bieu: '🌾', kieu: { vi: 'Lời kể', en: 'Short talk' },
    tinhHuong: { vi: 'Anh Minh kể chuyến về quê ngoại ở Đồng Tháp.', en: 'Minh talks about his trip to his mother’s home village in Đồng Tháp.' },
    mien: { vi: 'Lời kể có từ miền Nam: bông súng (hoa súng), xuồng (thuyền nhỏ).', en: 'Southern words: bông súng (water lily), xuồng (small boat).' },
    cau: [
      'Tháng trước, tôi đưa vợ con về quê ngoại ở Đồng Tháp.',
      'Vì đường xa nên chúng tôi đi xe khách từ sáu giờ sáng.',
      'Quê ngoại tôi có những cánh đồng lúa rộng và rất nhiều kênh rạch.',
      'Ông bà ngoại tôi đã ngoài tám mươi tuổi nhưng vẫn rất khoẻ.',
      'Mùa này nước lên, nên người ta đi lại bằng xuồng.',
      'Con trai tôi thích nhất là được ngồi xuồng đi hái bông súng.',
      'Bà ngoại nấu canh chua cá lóc, vì biết tôi thích món này từ nhỏ.',
      'Buổi chiều, cả nhà ra vườn hái xoài, hái ổi.',
      'Tối đến, trời mát, ông ngoại kể chuyện ngày xưa cho các cháu nghe.',
      'Vì ở thành phố lâu nên vợ tôi rất ngạc nhiên khi thấy trời đầy sao.',
      'Chúng tôi định ở lại một tuần, nhưng chỉ ở được bốn ngày.',
      'Vì công ty có việc gấp nên tôi phải về sớm.',
      'Đó là chuyến đi mà cả nhà tôi nhớ mãi.',
      'Vì chuyến đi vui như vậy nên chúng tôi hẹn Tết này sẽ về lại.'
    ],
    dich: [
      'Last month, I took my wife and children to my mother’s home village in Đồng Tháp.',
      'Because it is a long way, we took the coach at six in the morning.',
      'My mother’s village has wide rice fields and lots of canals and creeks.',
      'My grandparents are over eighty but still very healthy.',
      'In this season the water rises, so people get around by small boat.',
      'What my son liked best was riding in the boat to pick water lilies.',
      'Grandma cooked sour snakehead-fish soup, because she knows I have loved it since I was little.',
      'In the afternoon, the whole family went into the garden to pick mangoes and guavas.',
      'In the evening, when it was cool, Grandpa told the grandchildren stories of the old days.',
      'Because she has lived in the city for a long time, my wife was amazed to see a sky full of stars.',
      'We planned to stay a week, but could only stay four days.',
      'Because my company had something urgent, I had to go back early.',
      'It was a trip my whole family will always remember.',
      'Because it was such a happy trip, we promised to come back this Tết.'
    ],
    hoi: [
      { hoi: 'Vì sao gia đình anh Minh đi từ sáu giờ sáng?', en: 'Why did Minh’s family leave at six in the morning?', chon: ['Vì đường xa', 'Vì trời nóng', 'Vì xe khách hết vé'], chonEn: ['Because it is a long way', 'Because it was hot', 'Because the coach was sold out'], dung: 0 },
      { hoi: 'Mùa nước lên, người ta đi lại bằng gì?', en: 'When the water rises, how do people get around?', chon: ['Xe máy', 'Xuồng', 'Xe đạp'], chonEn: ['Motorbike', 'Small boat', 'Bicycle'], dung: 1 },
      { hoi: 'Vì sao bà ngoại nấu canh chua cá lóc?', en: 'Why did Grandma cook sour fish soup?', chon: ['Vì đó là món dễ nấu', 'Vì bà biết anh Minh thích món này', 'Vì nhà có khách'], chonEn: ['Because it’s easy to cook', 'Because she knows Minh likes it', 'Because there were guests'], dung: 1 },
      { hoi: 'Vì sao anh Minh phải về sớm?', en: 'Why did Minh have to go back early?', chon: ['Vì con bị ốm', 'Vì trời mưa to', 'Vì công ty có việc gấp'], chonEn: ['Because his child was ill', 'Because it rained heavily', 'Because his company had something urgent'], dung: 2 }
    ]
  },
  // Nhiệm vụ nói: ghi âm trên máy, tự đánh giá; không nhận dạng giọng nói, không gửi đi
  nhiemVu: {
    loai: 'noi',
    tinhHuong: { vi: 'Trong giờ nghỉ, đồng nghiệp hỏi: “Chuyến đi nào bạn nhớ nhất?” Hãy kể lại.', en: 'During a break, a colleague asks: “Which trip do you remember most?” Tell them about it.' },
    y: [
      { vi: 'Đi đâu, khi nào, với ai.', en: 'Where, when and with whom.' },
      { vi: 'Hai việc đã làm, có ít nhất một câu “Vì … nên …”.', en: 'Two things you did, with at least one “Vì … nên …” sentence.' },
      { vi: 'Vì sao bạn nhớ chuyến đi đó.', en: 'Why you remember that trip.' }
    ],
    cauTruc: { vi: 'Vì + lý do + nên + kết quả · kết quả + vì + lý do · Đó là chuyến đi mà…', en: 'Vì + reason + nên + result · result + vì + reason · Đó là chuyến đi mà… (it was the trip that…)' },
    mau: [
      'Chuyến đi mà tôi nhớ nhất là chuyến về quê bà nội ở Nam Định năm ngoái.',
      'Tôi đi với bố mẹ và em gái.',
      'Vì đường đông nên chúng tôi đi mất bốn tiếng.',
      'Ở quê, tôi được bà dạy nấu bánh đúc và đi thăm cánh đồng lúa.',
      'Tôi nhớ chuyến đi đó vì bà rất vui khi cả nhà về.'
    ],
    mauEn: [
      'The trip I remember most is when we went to my grandmother’s village in Nam Định last year.',
      'I went with my parents and my younger sister.',
      'Because the roads were busy, the journey took four hours.',
      'In the village, Grandma taught me to make rice cake and we visited the rice fields.',
      'I remember that trip because Grandma was so happy when the whole family came.'
    ]
  },
  qua: {
    bieu: '🌾', ten: 'Cánh đồng lúa chín',
    dong: [
      { chu: 'Ở miền Bắc, lúa thường chín vào tháng năm và tháng mười.', en: 'In the North, rice usually ripens in May and October.' },
      { chu: 'Con trâu được coi là bạn của nhà nông, cùng người cày ruộng.', en: 'The water buffalo is seen as the farmer’s friend, ploughing the fields with them.' },
      { chu: 'Vì nhớ cánh đồng lúa nên tôi về quê.', en: 'Because I missed the rice fields, I went back to the village.', noi: true }
    ]
  },
  tiep: { href: '../cv-b3-05/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
