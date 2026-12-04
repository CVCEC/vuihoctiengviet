/* Chương trình CVCEC · Bậc 1 cho người lớn · Bài 3 (cv-b1-03) – Đợt E, theo khuôn bài mẫu cv-b1-01 (CVCEC duyệt 03-12-2026).
   Chủ điểm: nha-o (hỏi thuê phòng, hỏi thăm). Ngữ pháp vui Bậc 1: có … không? – hỏi có / không (np-b1-co-khong).
   Nhiệm vụ: Viết (tin nhắn hỏi chủ nhà về căn phòng). Song ngữ đầy đủ (nutEn). Mọi câu do CVCEC tự soạn. Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'cv-b1-03', bac: 1, so: 3, chuDiem: 'nha-o', tuyen: 'nguoi-lon', nutEn: true,
  nhan: { vi: 'Bậc 1 cho người lớn · Bài 3', en: 'Level 1 for adults · Lesson 3' },
  ten: 'Bạn có… không?', tenEn: 'Do you have…?',
  // 1. Câu mục tiêu (đối chiếu B1 · Nói 2, B1 · Viết 1)
  mucTieu: { chu: 'Hôm nay tôi học: hỏi và trả lời câu “có … không?”.', en: 'Today’s lesson: asking and answering yes/no questions with “có … không?”.' },
  kyNang: ['nghe', 'doc', 'viet'],
  mau: {
    hinhDong: ['Anh', 'có', 'xe máy', 'không?'],
    congThuc: [
      { chu: { vi: 'người', en: 'person' } },
      { chu: 'có', nhan: true },
      { chu: { vi: 'danh từ / động từ', en: 'noun / verb' } },
      { chu: 'không?', nhan: true }
    ],
    cau: [
      { chu: 'Anh có xe máy không? – Có, tôi có.', en: 'Do you have a motorbike? – Yes, I do.' },
      { chu: 'Chị có thích cà phê không? – Không, tôi không thích.', en: 'Do you like coffee? – No, I don’t.' },
      { chu: 'Phòng này có điều hoà không? – Có ạ.', en: 'Does this room have air conditioning? – Yes, it does.' }
    ],
    tuMoi: [
      { chu: 'Có.', nhan: { vi: 'trả lời “có”', en: 'answer “yes”' } },
      { chu: 'Không.', nhan: { vi: 'trả lời “không”; không + động từ', en: 'answer “no”; không + verb = not' } },
      { chu: 'điều hoà', nhan: { vi: 'miền Nam: máy lạnh', en: 'air conditioner (South: máy lạnh)' } },
      { chu: 'tủ lạnh', nhan: { vi: 'để đồ ăn lạnh', en: 'fridge' } },
      { chu: 'chỗ để xe', nhan: { vi: 'nơi để xe máy, xe đạp', en: 'parking space' } }
    ]
  },
  troChoi: [
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn tranh đúng.', en: 'Listen, pick the picture.' },
      luot: [
        { chu: 'Anh có xe máy không? – Có, tôi có xe máy.', tu: 'xe máy', dung: 0, en: 'Do you have a motorbike? – Yes, I have a motorbike.', tranh: [
          { bieu: '🛵', ten: 'xe máy' },
          { bieu: '🚲', ten: 'xe đạp', loi: 'nghia', goiY: { vi: 'Nghe lại: xe máy hay xe đạp?', en: 'Listen again: motorbike or bicycle?' } },
          { bieu: '🚗', ten: 'ô tô', loi: 'nghia', goiY: { vi: 'Nghe lại: xe gì?', en: 'Listen again: which vehicle?' } }
        ] },
        { chu: 'Chị có con không? – Có, tôi có hai con.', tu: 'hai con', dung: 1, en: 'Do you have children? – Yes, I have two.', tranh: [
          { bieu: '👧', ten: 'một con', loi: 'so', goiY: { vi: 'Nghe lại số: “hai”.', en: 'Listen again for the number: “hai” (2).' } },
          { bieu: '👧👦', ten: 'hai con' },
          { bieu: '🚫👶', ten: 'không có con', loi: 'nghia', goiY: { vi: 'Nghe lại: chị ấy trả lời “Có”.', en: 'Listen again: she answers “Có” (yes).' } }
        ] },
        { chu: 'Phòng này có điều hoà không? – Có.', tu: 'điều hoà', dung: 2, en: 'Does this room have air conditioning? – Yes.', tranh: [
          { bieu: '📺', ten: 'ti vi', loi: 'nghia', goiY: { vi: 'Nghe lại: phòng có cái gì?', en: 'Listen again: what does the room have?' } },
          { bieu: '🛏️', ten: 'giường', loi: 'nghia', goiY: { vi: 'Nghe lại: phòng có cái gì?', en: 'Listen again: what does the room have?' } },
          { bieu: '❄️', ten: 'điều hoà' }
        ] },
        { chu: 'Bạn có thích trà không? – Không, tôi thích cà phê.', tu: 'cà phê', dung: 1, en: 'Do you like tea? – No, I like coffee.', tranh: [
          { bieu: '🍵', ten: 'trà', loi: 'nghia', goiY: { vi: 'Nghe lại câu trả lời: “Không, tôi thích…”.', en: 'Listen to the answer: “No, I like…”.' } },
          { bieu: '☕', ten: 'cà phê' },
          { bieu: '🥤', ten: 'nước ngọt', loi: 'nghia', goiY: { vi: 'Nghe lại: thích gì?', en: 'Listen again: likes what?' } }
        ] },
        { chu: 'Hôm nay anh có bận không? – Không, tôi không bận.', tu: 'không bận', dung: 0, en: 'Are you busy today? – No, I’m not busy.', tranh: [
          { bieu: '😌', ten: 'không bận' },
          { bieu: '😫', ten: 'rất bận', loi: 'nghia', goiY: { vi: 'Nghe lại: “Không, tôi không bận”.', en: 'Listen again: “No, I’m not busy”.' } },
          { bieu: '🤒', ten: 'bị ốm', loi: 'nghia', goiY: { vi: 'Nghe lại: bận hay không bận?', en: 'Listen again: busy or not busy?' } }
        ] },
        { chu: 'Anh có nuôi chó không? – Không, tôi nuôi một con mèo.', tu: 'con mèo', dung: 1, en: 'Do you keep a dog? – No, I have a cat.', tranh: [
          { bieu: '🐕', ten: 'con chó', loi: 'nghia', goiY: { vi: 'Nghe lại câu trả lời: “Không, tôi nuôi…”.', en: 'Listen to the answer: “No, I keep…”.' } },
          { bieu: '🐈', ten: 'con mèo' },
          { bieu: '🐟', ten: 'con cá', loi: 'nghia', goiY: { vi: 'Nghe lại: con gì?', en: 'Listen again: which animal?' } }
        ] },
        { chu: 'Chị có khoẻ không? – Cảm ơn anh, tôi khoẻ.', tu: 'khoẻ', dung: 2, en: 'How are you? – I’m well, thank you.', tranh: [
          { bieu: '🤒', ten: 'bị ốm', loi: 'nghia', goiY: { vi: 'Nghe lại: “tôi khoẻ”.', en: 'Listen again: “tôi khoẻ” (I’m well).' } },
          { bieu: '😴', ten: 'mệt', loi: 'nghia', goiY: { vi: 'Nghe lại: “tôi khoẻ”.', en: 'Listen again: “tôi khoẻ” (I’m well).' } },
          { bieu: '💪', ten: 'khoẻ' }
        ] }
      ] },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Anh', sau: 'xe máy không?', chon: ['có', 'là', 'của'], dung: 0, en: 'Do you have a motorbike?',
          goiY: [ null,
            { vi: 'Hỏi có / không: có … không?', en: 'Yes/no question: có … không?' },
            { vi: '“của” nói ai sở hữu. Câu hỏi: có … không?', en: '“của” shows the owner. The question is: có … không?' }
          ] },
        { truoc: 'Chị có thích ăn phở', sau: '?', chon: ['không', 'có', 'nhé'], dung: 0, en: 'Do you like eating phở?',
          goiY: [ null,
            { vi: '“có” đã ở trước. Cuối câu hỏi là “không”.', en: '“có” is already there. End the question with “không”.' },
            { vi: '“nhé” dùng để rủ, nhờ; câu hỏi có … không?', en: '“nhé” is for suggestions; this is a có … không? question.' }
          ] },
        { bieu: '😌', boiCanh: { vi: 'Người ta hỏi: “Anh có bận không?”. Anh ấy rảnh.', en: 'Someone asks “Are you busy?”. He is free.' },
          truoc: 'Không, tôi', sau: 'bận.', chon: ['không', 'có', 'là'], dung: 0, en: 'No, I’m not busy.',
          goiY: [ null,
            { vi: 'Trả lời “Không” thì nói: không + bận.', en: 'After “No”, say không + bận (not busy).' },
            { vi: 'Không dùng “là” trước tính từ: không bận.', en: 'Don’t use “là” before an adjective: không bận.' }
          ] },
        { truoc: 'Phòng này', sau: 'tủ lạnh không? – Có ạ.', chon: ['có', 'của', 'này'], dung: 0, en: 'Does this room have a fridge? – Yes.',
          goiY: [ null,
            { vi: 'Hỏi phòng có đồ gì: có … không?', en: 'Asking what the room has: có … không?' },
            { vi: '“này” đã ở sau “phòng”. Cần “có”.', en: '“này” is already after “phòng”. You need “có”.' }
          ] },
        { bieu: '👩‍👦', boiCanh: { vi: 'Chị ấy có một con trai.', en: 'She has one son.' },
          truoc: 'Chị có con không? –', sau: ', tôi có một con trai.', chon: ['Có', 'Không', 'Là'], dung: 0, en: 'Do you have children? – Yes, I have a son.',
          goiY: [ null,
            { vi: 'Sau đó là “tôi có…”, vậy trả lời “Có”.', en: 'Next comes “tôi có…”, so the answer is “Có” (yes).' },
            { vi: 'Trả lời câu có … không? bằng “Có” hoặc “Không”.', en: 'Answer có … không? with “Có” or “Không”.' }
          ] },
        { truoc: 'Anh có biết nói tiếng Việt', sau: '? – Có, một chút.', chon: ['không', 'à', 'đi'], dung: 0, en: 'Can you speak Vietnamese? – Yes, a little.',
          goiY: [ null,
            { vi: '“à” để hỏi lại cho chắc. Câu có “có” thì cuối câu là “không”.', en: '“à” checks a fact. With “có”, end the question with “không”.' },
            { vi: '“đi” dùng để rủ. Câu hỏi: có … không?', en: '“đi” is for suggestions. This is a có … không? question.' }
          ] },
        { truoc: 'Ngày mai chị', sau: 'đi làm không? – Không, mai là Chủ nhật.', chon: ['có', 'là', 'của'], dung: 0, en: 'Are you going to work tomorrow? – No, tomorrow is Sunday.',
          goiY: [ null,
            { vi: 'Hỏi có / không với động từ: có đi làm không?', en: 'Yes/no question with a verb: có đi làm không?' },
            { vi: '“của” nói ai sở hữu. Cần “có”.', en: '“của” shows the owner. You need “có”.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (người), co (có), dt (động từ / tính từ), dv (danh từ), chi (này), phu (không?), tl (Có, / Không,), khong (không), so, a (ạ), noi (ở đây)
      luot: [
        { manh: [['Anh', 'chu'], ['có', 'co'], ['xe máy', 'dv'], ['không?', 'phu']], tron: [2, 3, 0, 1], en: 'Do you have a motorbike?' },
        { manh: [['Chị', 'chu'], ['có', 'co'], ['thích', 'dt'], ['cà phê', 'dv'], ['không?', 'phu']], tron: [4, 2, 0, 3, 1], en: 'Do you like coffee?' },
        { manh: [['Phòng', 'dv'], ['này', 'chi'], ['có', 'co'], ['điều hoà', 'dv2'], ['không?', 'phu']], tron: [2, 4, 1, 3, 0], en: 'Does this room have air conditioning?' },
        { manh: [['Không,', 'tl'], ['tôi', 'chu'], ['không', 'khong'], ['bận.', 'dt']], tron: [2, 3, 1, 0], en: 'No, I’m not busy.' },
        { manh: [['Có,', 'tl'], ['tôi', 'chu'], ['có', 'co'], ['hai', 'so'], ['con.', 'dv']], tron: [3, 4, 2, 0, 1], en: 'Yes, I have two children.' },
        { manh: [['Bác', 'chu'], ['có', 'co'], ['khoẻ', 'dt'], ['không', 'phu'], ['ạ?', 'a']], tron: [4, 2, 3, 0, 1], en: 'How are you? (polite, to an older person)' },
        { manh: [['Ở đây', 'noi'], ['có', 'co'], ['chỗ', 'dv'], ['để xe', 'dt'], ['không?', 'phu']], tron: [3, 1, 4, 0, 2], en: 'Is there a parking space here?' }
      ],
      goiY: {
        '>phu': { vi: '“không” của câu hỏi đứng cuối câu.', en: 'The question word “không” goes at the end.' },
        'co>dv': { vi: '“có” đứng trước đồ vật: có xe máy.', en: '“có” comes before the thing: có xe máy.' },
        'co>dt': { vi: '“có” đứng trước động từ, tính từ: có thích, có khoẻ.', en: '“có” comes before the verb or adjective: có thích.' },
        'co>dv2': { vi: '“có” đứng trước đồ vật: có điều hoà.', en: '“có” comes before the thing: có điều hoà.' },
        'dv>chi': { vi: '“này” đứng sau đồ vật: phòng này.', en: '“này” comes after the thing: phòng này.' },
        'tl>chu': { vi: 'Trả lời “Có,” hoặc “Không,” trước.', en: 'Answer “Có,” or “Không,” first.' },
        'khong>dt': { vi: '“không” đứng trước tính từ: không bận.', en: '“không” comes before the adjective: không bận.' },
        'so>dv': { vi: 'Số đứng trước danh từ: hai con.', en: 'The number comes before the noun: hai con.' },
        '>a': { vi: '“ạ” đứng cuối cùng.', en: '“ạ” goes at the very end.' },
        'phu': { vi: 'Câu hỏi: có … không?', en: 'Question pattern: có … không?' },
        'chu': { vi: 'Câu bắt đầu bằng người.', en: 'Start with the person.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  // Đoạn nghe: chủ nhà gọi lại, trả lời câu hỏi về căn phòng. Khoảng 120 tiếng.
  doanNghe: {
    bieu: '📱', kieu: { vi: 'Tin nhắn thoại', en: 'Voice message' },
    tinhHuong: { vi: 'Chị Lan, chủ nhà, trả lời câu hỏi của bạn về căn phòng cho thuê.', en: 'Lan, the landlady, answers your questions about a room for rent.' },
    cau: [
      'A lô, chào em. Chị là Lan, chủ nhà ở đường Hoa Sữa đây.',
      'Em hỏi phòng có điều hoà không. Có em nhé, điều hoà còn mới.',
      'Phòng cũng có giường, tủ quần áo và một cái bàn nhỏ.',
      'Phòng không có tủ lạnh, nhưng bếp chung có một cái tủ lạnh to.',
      'Ở đây có mạng wifi, em không phải trả thêm tiền.',
      'Nhà có chỗ để xe máy ở tầng một.',
      'Em hỏi có được nuôi mèo không. Xin lỗi em, nhà chị không cho nuôi chó mèo.',
      'Tiền phòng là ba triệu đồng một tháng.',
      'Thứ Bảy này em có rảnh không? Em đến xem phòng nhé.',
      'Em gọi lại cho chị nhé. Cảm ơn em.'
    ],
    dich: [
      'Hello. This is Lan, the landlady on Hoa Sữa Street.',
      'You asked if the room has air conditioning. Yes, it does – the air conditioner is still new.',
      'The room also has a bed, a wardrobe and a small table.',
      'There’s no fridge in the room, but the shared kitchen has a big one.',
      'There is wifi here; you don’t have to pay extra.',
      'There is a motorbike parking space on the ground floor.',
      'You asked if you can keep a cat. Sorry, I don’t allow cats or dogs.',
      'The rent is three million đồng a month.',
      'Are you free this Saturday? Come and see the room.',
      'Please call me back. Thank you.'
    ],
    hoi: [
      { hoi: 'Phòng có điều hoà không?', en: 'Does the room have air conditioning?', chon: ['Có, điều hoà còn mới', 'Không, phòng không có điều hoà', 'Có, nhưng điều hoà cũ'], chonEn: ['Yes, a new one', 'No, it doesn’t', 'Yes, but it’s old'], dung: 0 },
      { hoi: 'Tủ lạnh ở đâu?', en: 'Where is the fridge?', chon: ['Trong phòng', 'Ở bếp chung', 'Ở tầng một'], chonEn: ['In the room', 'In the shared kitchen', 'On the ground floor'], dung: 1 },
      { hoi: 'Có được nuôi mèo không?', en: 'Can you keep a cat?', chon: ['Có, được nuôi', 'Không được nuôi', 'Chỉ được nuôi chó'], chonEn: ['Yes, you can', 'No, you can’t', 'Only dogs'], dung: 1 },
      { hoi: 'Tiền phòng bao nhiêu một tháng?', en: 'How much is the rent per month?', chon: ['Hai triệu đồng', 'Ba triệu đồng', 'Ba trăm nghìn đồng'], chonEn: ['Two million đồng', 'Three million đồng', 'Three hundred thousand đồng'], dung: 1 }
    ]
  },
  // Nhiệm vụ viết: tin nhắn hỏi chủ nhà (máy chấm hình thức trên máy; bài viết không lưu, không gửi)
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [3, 5],
    tinhHuong: { vi: 'Bạn thấy tin cho thuê phòng trên mạng. Hãy nhắn tin cho chủ nhà, hỏi về căn phòng.', en: 'You see a room for rent online. Text the landlord to ask about the room.' },
    y: [
      { vi: 'Chào và nói bạn muốn hỏi về phòng.', en: 'Greet them and say you want to ask about the room.' },
      { vi: 'Hỏi ít nhất hai câu “có … không?” (điều hoà, tủ lạnh, chỗ để xe…).', en: 'Ask at least two “có … không?” questions (air conditioning, fridge, parking…).' },
      { vi: 'Cảm ơn ở cuối tin nhắn.', en: 'Say thank you at the end.' }
    ],
    canDung: [
      { ten: { vi: 'có', en: 'có' }, tu: ['có'] },
      { ten: { vi: 'không (cuối câu hỏi)', en: 'không (at the end of the question)' }, tu: ['không'] },
      { ten: { vi: 'cảm ơn', en: 'cảm ơn (thank you)' }, tu: ['cảm ơn', 'cám ơn'] }
    ],
    goiYO: 'Chào chị, tôi muốn hỏi…',
    mau: 'Chào chị, tôi muốn hỏi về căn phòng cho thuê.\nPhòng có điều hoà không ạ?\nNhà có chỗ để xe máy không ạ?\nThứ Bảy chị có ở nhà không ạ?\nCảm ơn chị!'
  },
  qua: {
    bieu: '🏠', ten: 'Thuê phòng ở Việt Nam',
    dong: [
      { chu: 'Khi thuê phòng, người ta thường hỏi: có điều hoà không, có chỗ để xe không.', en: 'When renting a room, people usually ask: is there air conditioning, is there parking?' },
      { chu: 'Miền Bắc nói “điều hoà”, miền Nam nói “máy lạnh”.', en: 'The North says “điều hoà”, the South says “máy lạnh”.' },
      { chu: 'Phòng này có điều hoà không ạ?', en: 'Does this room have air conditioning?', noi: true }
    ]
  },
  tiep: { href: '../cv-b1-04/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
