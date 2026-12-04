/* Chương trình CVCEC · Bậc 1 cho người lớn · Bài 11 (cv-b1-11) – Đợt E, theo khuôn bài mẫu cv-b1-01 (CVCEC duyệt 03-12-2026).
   Chủ điểm: ru-moi (rủ đi chơi, mời, đề nghị). Ngữ pháp vui Bậc 1: nhé, đi, đừng – rủ, đề nghị, dặn nhẹ (np-b1-nhe-di-dung, bài trọng tâm).
   Nhiệm vụ: Viết (tin nhắn rủ bạn đi chơi). Song ngữ đầy đủ (nutEn). Mọi câu do CVCEC tự soạn. Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'cv-b1-11', bac: 1, so: 11, chuDiem: 'ru-moi', tuyen: 'nguoi-lon', nutEn: true,
  nhan: { vi: 'Bậc 1 cho người lớn · Bài 11', en: 'Level 1 for adults · Lesson 11' },
  ten: 'Rủ đi chơi, mời, đề nghị', tenEn: 'Invitations and suggestions',
  // 1. Câu mục tiêu (đối chiếu B1 · Nói 2, B1 · Viết 1)
  mucTieu: { chu: 'Hôm nay tôi học: rủ, mời, đề nghị bằng “nhé”, “đi” và dặn nhẹ bằng “đừng”.', en: 'Today’s lesson: inviting and suggesting with “nhé” and “đi”, and giving a gentle warning with “đừng”.' },
  kyNang: ['nghe', 'doc', 'viet'],
  mau: {
    hinhDong: ['Mình', 'đi', 'ăn phở', 'nhé!'],
    congThuc: [
      { chu: { vi: 'lời rủ, mời, đề nghị', en: 'invitation, suggestion' } },
      { chu: 'nhé · đi', nhan: true }
    ],
    cau: [
      { chu: 'Tối nay mình đi xem phim nhé!', en: 'Let’s go to the cinema tonight! (“nhé” – soft, friendly)' },
      { chu: 'Phim hay lắm, anh xem đi!', en: 'It’s a great film – go on, watch it! (“đi” – urging, between friends)' },
      { chu: 'Đừng lo, tôi đến đúng giờ.', en: 'Don’t worry, I’ll be on time. (“đừng” + verb = don’t)' }
    ],
    tuMoi: [
      { chu: 'nhé', nhan: { vi: 'cuối câu: rủ, nhờ nhẹ nhàng (miền Nam: nha)', en: 'end of sentence: soft suggestion or request (South: nha)' } },
      { chu: 'đi', nhan: { vi: 'cuối câu: giục, rủ (với bạn bè)', en: 'end of sentence: urging (with friends)' } },
      { chu: 'đừng', nhan: { vi: 'trước động từ: không nên làm', en: 'before a verb: don’t' } },
      { chu: 'mời', nhan: { vi: 'mời ăn, mời uống, mời đến chơi', en: 'to invite, to offer' } },
      { chu: 'rảnh', nhan: { vi: 'có thời gian', en: 'free (not busy)' } }
    ]
  },
  troChoi: [
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn tranh đúng.', en: 'Listen, pick the picture.' },
      luot: [
        { chu: 'Tối nay mình đi xem phim nhé!', tu: 'xem phim', dung: 0, en: 'Let’s go to the cinema tonight!', tranh: [
          { bieu: '🎬', ten: 'xem phim' },
          { bieu: '🍜', ten: 'ăn phở', loi: 'nghia', goiY: { vi: 'Nghe lại: rủ đi đâu?', en: 'Listen again: where to?' } },
          { bieu: '⚽', ten: 'đá bóng', loi: 'nghia', goiY: { vi: 'Nghe lại: rủ làm gì?', en: 'Listen again: to do what?' } }
        ] },
        { chu: 'Chủ nhật đi leo núi đi!', tu: 'leo núi', dung: 1, en: 'Let’s go hiking on Sunday!', tranh: [
          { bieu: '🏊', ten: 'đi bơi', loi: 'nghia', goiY: { vi: 'Nghe lại: “leo núi”.', en: 'Listen again: “leo núi” (hiking).' } },
          { bieu: '⛰️', ten: 'leo núi' },
          { bieu: '🚴', ten: 'đạp xe', loi: 'nghia', goiY: { vi: 'Nghe lại: “leo núi”.', en: 'Listen again: “leo núi” (hiking).' } }
        ] },
        { chu: 'Đừng quên mang ô nhé, trời sắp mưa.', tu: 'mang ô', dung: 2, en: 'Don’t forget your umbrella – it’s going to rain.', tranh: [
          { bieu: '🕶️', ten: 'mang kính râm', loi: 'nghia', goiY: { vi: 'Nghe lại: trời sắp mưa, mang gì?', en: 'Listen again: it’s going to rain – bring what?' } },
          { bieu: '🧥', ten: 'mặc áo ấm', loi: 'nghia', goiY: { vi: 'Nghe lại: “mang ô”.', en: 'Listen again: “mang ô” (bring an umbrella).' } },
          { bieu: '☂️', ten: 'mang ô' }
        ] },
        { chu: 'Mời anh chị ăn cơm ạ.', tu: 'ăn cơm', dung: 0, en: 'Please, have some food. (polite invitation to eat)', tranh: [
          { bieu: '🍚', ten: 'ăn cơm' },
          { bieu: '☕', ten: 'uống cà phê', loi: 'nghia', goiY: { vi: 'Nghe lại: mời ăn gì?', en: 'Listen again: invited to eat what?' } },
          { bieu: '🍰', ten: 'ăn bánh', loi: 'nghia', goiY: { vi: 'Nghe lại: mời ăn gì?', en: 'Listen again: invited to eat what?' } }
        ] },
        { chu: 'Đừng đi xe máy, mình đi bộ đi!', tu: 'đi bộ', dung: 1, en: 'Don’t take the motorbike – let’s walk!', tranh: [
          { bieu: '🛵', ten: 'đi xe máy', loi: 'nghia', goiY: { vi: 'Nghe lại: “Đừng đi xe máy”.', en: 'Listen again: “Đừng đi xe máy” (don’t take the motorbike).' } },
          { bieu: '🚶', ten: 'đi bộ' },
          { bieu: '🚕', ten: 'đi taxi', loi: 'nghia', goiY: { vi: 'Nghe lại: “đi bộ đi”.', en: 'Listen again: “đi bộ đi” (let’s walk).' } }
        ] },
        { chu: 'Cuối tuần chúng ta đi biển nhé!', tu: 'đi biển', dung: 2, en: 'Let’s go to the beach this weekend!', tranh: [
          { bieu: '🏔️', ten: 'đi núi', loi: 'nghia', goiY: { vi: 'Nghe lại: đi đâu?', en: 'Listen again: where to?' } },
          { bieu: '🏙️', ten: 'đi phố', loi: 'nghia', goiY: { vi: 'Nghe lại: đi đâu?', en: 'Listen again: where to?' } },
          { bieu: '🏖️', ten: 'đi biển' }
        ] },
        { chu: 'Mình đi ăn kem đi!', tu: 'ăn kem', dung: 0, en: 'Let’s go for ice cream!', tranh: [
          { bieu: '🍦', ten: 'ăn kem' },
          { bieu: '🍫', ten: 'ăn sô-cô-la', loi: 'nghia', goiY: { vi: 'Nghe lại: ăn gì?', en: 'Listen again: eat what?' } },
          { bieu: '🥤', ten: 'uống nước ngọt', loi: 'nghia', goiY: { vi: 'Nghe lại: “ăn kem”.', en: 'Listen again: “ăn kem” (ice cream).' } }
        ] }
      ] },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { bieu: '🧑‍🤝‍🧑', boiCanh: { vi: 'Bạn rủ một người bạn.', en: 'You invite a friend.' },
          truoc: 'Tối nay mình đi ăn phở', sau: '!', chon: ['nhé', 'ạ', 'à'], dung: 0, en: 'Let’s have phở tonight!',
          goiY: [ null,
            { vi: '“ạ” dùng với người lớn tuổi hơn. Rủ bạn: “nhé”.', en: '“ạ” is for older people. Inviting a friend: “nhé”.' },
            { vi: '“à” để hỏi lại cho chắc. Lời rủ: “nhé”.', en: '“à” checks a fact. To invite: “nhé”.' }
          ] },
        { truoc: 'Trời mưa to.', sau: 'quên mang ô!', chon: ['Đừng', 'Nhé', 'Đi'], dung: 0, en: 'It’s raining hard. Don’t forget your umbrella!',
          goiY: [ null,
            { vi: '“nhé” đứng cuối câu. Dặn không làm: “Đừng” trước động từ.', en: '“nhé” goes at the end. A warning: “Đừng” before the verb.' },
            { vi: '“Đi quên” không có nghĩa. Dặn: “Đừng quên”.', en: '“Đi quên” makes no sense. The warning is “Đừng quên” (don’t forget).' }
          ] },
        { truoc: 'Phim này hay lắm, anh xem', sau: '!', chon: ['đi', 'đừng', 'à'], dung: 0, en: 'This film is great – go on, watch it!',
          goiY: [ null,
            { vi: '“đừng” đứng trước động từ. Cuối câu, giục: “đi”.', en: '“đừng” goes before a verb. At the end, to urge: “đi”.' },
            { vi: '“à” để hỏi lại. Câu có “!” là lời giục: “đi”.', en: '“à” checks a fact. With “!”, it’s urging: “đi”.' }
          ] },
        { bieu: '😟', boiCanh: { vi: 'Người bạn của bạn đang lo lắng.', en: 'Your friend is worried.' },
          truoc: 'Không sao,', sau: 'lo!', chon: ['đừng', 'đi', 'nhé'], dung: 0, en: 'It’s OK, don’t worry!',
          goiY: [ null,
            { vi: '“đi lo” không có nghĩa. Bảo bạn không lo: “đừng lo”.', en: '“đi lo” makes no sense. To say don’t worry: “đừng lo”.' },
            { vi: '“nhé” đứng cuối câu, không đứng trước động từ.', en: '“nhé” goes at the end, not before the verb.' }
          ] },
        { bieu: '👩‍🏫', boiCanh: { vi: 'Bạn mời cô giáo ăn bánh.', en: 'You offer your teacher some cake.' },
          truoc: 'Em mời cô ăn bánh', sau: '.', chon: ['ạ', 'đi', 'đừng'], dung: 0, en: 'Please have some cake. (polite, to a teacher)',
          goiY: [ null,
            { vi: '“đi” dùng với bạn bè. Với cô giáo: “ạ”.', en: '“đi” is for friends. With a teacher: “ạ”.' },
            { vi: '“đừng” đứng trước động từ. Mời lễ phép: “ạ”.', en: '“đừng” goes before a verb. A polite offer ends with “ạ”.' }
          ] },
        { truoc: 'Chủ nhật này anh có', sau: 'không? Mình đi cà phê nhé.', chon: ['rảnh', 'đừng', 'nhé'], dung: 0, en: 'Are you free this Sunday? Let’s go for coffee.',
          goiY: [ null,
            { vi: 'Hỏi có thời gian không: “có rảnh không?”.', en: 'To ask if someone is free: “có rảnh không?”.' },
            { vi: '“nhé” đứng cuối câu rủ. Ở đây hỏi: “có rảnh không?”.', en: '“nhé” ends a suggestion. Here you ask: “có rảnh không?”.' }
          ] },
        { truoc: 'Đường đông lắm,', sau: 'đi nhanh quá nhé!', chon: ['đừng', 'đi', 'à'], dung: 0, en: 'The road is very busy – don’t go too fast!',
          goiY: [ null,
            { vi: '“đi” cuối câu là giục. Dặn không làm: “đừng” trước động từ.', en: '“đi” at the end urges. A warning: “đừng” before the verb.' },
            { vi: '“à” để hỏi lại. Dặn không làm: “đừng”.', en: '“à” checks a fact. For a warning: “đừng”.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: tg (thời gian), chu (người), dt (động từ), dv, nhe (nhé), dung (đừng), di (đi – giục), tt, moi (mời), ai (người được mời), a (ạ), ks (Không sao,)
      luot: [
        { manh: [['Tối nay', 'tg'], ['mình', 'chu'], ['đi', 'dt'], ['xem phim', 'dv'], ['nhé!', 'nhe']], tron: [3, 4, 1, 0, 2], en: 'Let’s go to the cinema tonight!' },
        { manh: [['Đừng', 'dung'], ['quên', 'dt'], ['mang ô', 'dv'], ['nhé.', 'nhe']], tron: [2, 3, 1, 0], en: 'Don’t forget your umbrella.' },
        { manh: [['Phim này', 'dv'], ['hay lắm,', 'tt'], ['anh', 'chu'], ['xem', 'dt'], ['đi!', 'di']], tron: [4, 2, 0, 3, 1], en: 'This film is great – go on, watch it!' },
        { manh: [['Mời', 'moi'], ['chị', 'ai'], ['uống', 'dt'], ['trà', 'dv'], ['ạ.', 'a']], tron: [3, 4, 1, 0, 2], en: 'Please have some tea.' },
        { manh: [['Không sao,', 'ks'], ['anh', 'chu'], ['đừng', 'dung'], ['lo.', 'dt']], tron: [2, 3, 0, 1], en: 'It’s OK, don’t worry.' },
        { manh: [['Chủ nhật', 'tg'], ['chúng ta', 'chu'], ['leo núi', 'dt'], ['nhé!', 'nhe']], tron: [3, 2, 0, 1], en: 'Let’s go hiking on Sunday!' },
        { manh: [['Anh', 'chu'], ['đừng', 'dung'], ['đến', 'dt'], ['muộn', 'tt'], ['nhé!', 'nhe']], tron: [3, 0, 4, 2, 1], en: 'Don’t be late!' }
      ],
      goiY: {
        'dung>dt': { vi: '“đừng” đứng ngay trước động từ: đừng quên.', en: '“đừng” comes right before the verb: đừng quên.' },
        'chu>dung': { vi: 'Người trước, “đừng” sau: anh đừng lo.', en: 'The person first, then “đừng”: anh đừng lo.' },
        'tg>chu': { vi: 'Thời gian đứng đầu, rồi đến người: tối nay mình…', en: 'The time comes first, then the person.' },
        'moi>ai': { vi: '“Mời” + người: mời chị.', en: '“Mời” + person: mời chị.' },
        'dt>tt': { vi: 'Động từ trước: đến muộn.', en: 'The verb comes first: đến muộn.' },
        'dt>dv': { vi: 'Động từ trước, việc sau: xem phim.', en: 'The verb comes first: xem phim.' },
        '>nhe': { vi: '“nhé” đứng cuối câu.', en: '“nhé” goes at the end.' },
        '>di': { vi: '“đi” (lời giục) đứng cuối câu.', en: 'The urging “đi” goes at the end.' },
        '>a': { vi: '“ạ” đứng cuối câu.', en: '“ạ” goes at the end.' },
        'chu': { vi: 'Câu bắt đầu bằng người.', en: 'Start with the person.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  // Đoạn nghe: anh Tuấn nhắn rủ đi ăn cuối tuần. Khoảng 105 tiếng.
  doanNghe: {
    bieu: '📱', kieu: { vi: 'Tin nhắn thoại', en: 'Voice message' },
    tinhHuong: { vi: 'Anh Tuấn nhắn tin thoại rủ anh Minh đi ăn tối với nhóm bạn.', en: 'Tuấn leaves Minh a voice message inviting him to dinner with friends.' },
    cau: [
      'A lô, Minh à? Tuấn đây.',
      'Thứ Bảy này cậu có rảnh không?',
      'Nhóm mình đi ăn lẩu ở quán Bếp Nhà nhé.',
      'Quán ở gần hồ, đi xe máy khoảng mười lăm phút.',
      'Mình hẹn nhau lúc sáu giờ tối ở cửa quán nhé.',
      'Chị Lan và anh Bình cũng đi.',
      'Cậu rủ cả vợ cậu đi cùng đi, chị ấy vui lắm.',
      'À, đừng đi ô tô nhé, ở đó không có chỗ đỗ ô tô.',
      'Đừng ăn tối trước nhé, quán này món nào cũng ngon.',
      'Ăn xong, mình đi dạo quanh hồ một chút.',
      'Cậu nhắn lại cho mình trước thứ Năm nhé.'
    ],
    dich: [
      'Hello, Minh? It’s Tuấn.',
      'Are you free this Saturday?',
      'Our group is going for hotpot at Bếp Nhà – come along.',
      'It’s near the lake, about fifteen minutes by motorbike.',
      'Let’s meet at six p.m. at the restaurant door.',
      'Lan and Bình are coming too.',
      'Bring your wife along – she’s great fun.',
      'Oh, don’t come by car – there’s no car parking there.',
      'Don’t eat dinner beforehand – every dish there is delicious.',
      'After dinner we’ll take a short walk around the lake.',
      'Let me know before Thursday.'
    ],
    hoi: [
      { hoi: 'Anh Tuấn rủ đi ăn gì?', en: 'What does Tuấn suggest eating?', chon: ['Lẩu', 'Phở', 'Bánh mì'], chonEn: ['Hotpot', 'Phở', 'Bánh mì'], dung: 0 },
      { hoi: 'Mọi người hẹn nhau lúc mấy giờ?', en: 'What time are they meeting?', chon: ['Năm giờ chiều', 'Sáu giờ tối', 'Bảy giờ tối'], chonEn: ['5 p.m.', '6 p.m.', '7 p.m.'], dung: 1 },
      { hoi: 'Vì sao đừng đi ô tô?', en: 'Why shouldn’t Minh come by car?', chon: ['Quán ở xa', 'Không có chỗ đỗ ô tô', 'Đường đông'], chonEn: ['It’s far', 'There’s no car parking', 'The road is busy'], dung: 1 },
      { hoi: 'Anh Minh nhắn lại trước ngày nào?', en: 'By which day should Minh reply?', chon: ['Thứ Tư', 'Thứ Bảy', 'Thứ Năm'], chonEn: ['Wednesday', 'Saturday', 'Thursday'], dung: 2 }
    ]
  },
  // Nhiệm vụ viết: tin nhắn rủ bạn đi chơi (máy chấm hình thức trên máy; bài viết không lưu, không gửi)
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [3, 5],
    tinhHuong: { vi: 'Bạn muốn rủ một người bạn đi chơi cuối tuần. Hãy viết tin nhắn rủ bạn.', en: 'You want to invite a friend out this weekend. Write the text message.' },
    y: [
      { vi: 'Rủ đi đâu, làm gì, có “nhé” hoặc “đi” cuối câu.', en: 'Say where and what to do, ending with “nhé” or “đi”.' },
      { vi: 'Nói thời gian và nơi gặp.', en: 'Say the time and the meeting place.' },
      { vi: 'Dặn nhẹ một điều với “đừng”.', en: 'Add one gentle warning with “đừng”.' }
    ],
    canDung: [
      { ten: { vi: 'nhé (hoặc nha)', en: 'nhé (or nha)' }, tu: ['nhé', 'nha'] },
      { ten: { vi: 'đừng', en: 'đừng (don’t)' }, tu: ['đừng'] },
      { ten: { vi: 'thời gian: giờ, thứ, sáng, tối…', en: 'a time: giờ, thứ, sáng, tối…' }, tu: ['giờ', 'thứ', 'chủ nhật', 'sáng', 'chiều', 'tối'] }
    ],
    goiYO: '… ơi, cuối tuần này…',
    mau: 'Hoa ơi, Chủ nhật này mình đi chợ hoa nhé!\nMình gặp nhau lúc tám giờ sáng ở cổng chợ.\nĐừng quên mang mũ, trời nắng lắm.\nĂn sáng xong rồi đi nhé!'
  },
  qua: {
    bieu: '🎉', ten: 'Lời mời kiểu Việt',
    dong: [
      { chu: 'Trước bữa ăn, người Việt hay mời mọi người: “Mời cả nhà ăn cơm ạ.”', en: 'Before a meal, Vietnamese people invite everyone to start: “Mời cả nhà ăn cơm ạ.”' },
      { chu: 'Miền Bắc nói “nhé”, miền Nam thường nói “nha”.', en: 'The North says “nhé”, the South often says “nha”.' },
      { chu: 'Cuối tuần mình đi chơi nhé!', en: 'Let’s go out this weekend!', noi: true }
    ]
  },
  tiep: { href: '../cv-b1-12/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
