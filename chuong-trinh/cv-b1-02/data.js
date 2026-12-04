/* Chương trình CVCEC · Bậc 1 cho người lớn · Bài 2 (cv-b1-02) – Đợt E, theo khuôn bài mẫu cv-b1-01 (CVCEC duyệt 03-12-2026).
   Chủ điểm: gia-dinh (giới thiệu gia đình, đồ vật của ai). Ngữ pháp vui Bậc 1: của; này / kia / đó (np-b1-cua-nay-kia).
   Nhiệm vụ: Nói (giới thiệu ảnh gia đình). Song ngữ đầy đủ (nutEn). Mọi câu do CVCEC tự soạn. Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'cv-b1-02', bac: 1, so: 2, chuDiem: 'gia-dinh', tuyen: 'nguoi-lon', nutEn: true,
  nhan: { vi: 'Bậc 1 cho người lớn · Bài 2', en: 'Level 1 for adults · Lesson 2' },
  ten: 'Gia đình tôi', tenEn: 'My family',
  // 1. Câu mục tiêu (đối chiếu B1 · Nói 1, B1 · Nghe 1)
  mucTieu: { chu: 'Hôm nay tôi học: giới thiệu gia đình và nói đồ vật này, kia là của ai.', en: 'Today’s lesson: introducing your family and saying who this or that thing belongs to.' },
  kyNang: ['nghe', 'noi', 'doc'],
  mau: {
    hinhDong: ['Mẹ', 'của', 'tôi', 'là', 'giáo viên.'],
    congThuc: [
      { chu: { vi: 'người / đồ vật', en: 'person / thing' } },
      { chu: 'này · kia · đó', nhan: true },
      { chu: 'của', nhan: true },
      { chu: { vi: 'ai', en: 'whose' } }
    ],
    cau: [
      { chu: 'Đây là mẹ của tôi.', en: 'This is my mother.' },
      { chu: 'Cái túi này là của chị Lan.', en: 'This bag is Lan’s.' },
      { chu: 'Người kia là anh trai tôi.', en: 'That person is my older brother. (with family, “của” can be left out)' }
    ],
    tuMoi: [
      { chu: 'bố · mẹ', nhan: { vi: 'miền Nam: ba · má', en: 'father · mother (South: ba · má)' } },
      { chu: 'anh trai · chị gái', nhan: { vi: 'anh, chị lớn tuổi hơn mình', en: 'older brother · older sister' } },
      { chu: 'em trai · em gái', nhan: { vi: 'em nhỏ tuổi hơn mình', en: 'younger brother · younger sister' } },
      { chu: 'vợ · chồng · con', nhan: { vi: 'con trai, con gái', en: 'wife · husband · child (son, daughter)' } },
      { chu: 'này · kia · đó', nhan: { vi: 'ở gần · ở xa · cái vừa nói tới', en: 'near · far · the one just mentioned' } }
    ]
  },
  troChoi: [
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn tranh đúng.', en: 'Listen, pick the picture.' },
      luot: [
        { chu: 'Đây là bố của tôi.', tu: 'bố', dung: 0, en: 'This is my father.', tranh: [
          { bieu: '👨', ten: 'bố' },
          { bieu: '👩', ten: 'mẹ', loi: 'nghia', goiY: { vi: 'Nghe lại: bố hay mẹ?', en: 'Listen again: father or mother?' } },
          { bieu: '👴', ten: 'ông', loi: 'nghia', goiY: { vi: 'Nghe lại: “bố”, không phải “ông”.', en: 'Listen again: “bố” (father), not “ông” (grandfather).' } }
        ] },
        { chu: 'Gia đình tôi có bốn người.', tu: 'bốn người', dung: 1, en: 'There are four people in my family.', tranh: [
          { bieu: '👨‍👩‍👧', ten: 'ba người', loi: 'so', goiY: { vi: 'Nghe lại số: “bốn”.', en: 'Listen again for the number: “bốn” (4).' } },
          { bieu: '👨‍👩‍👧‍👦', ten: 'bốn người' },
          { bieu: '👩‍👦', ten: 'hai người', loi: 'so', goiY: { vi: 'Nghe lại số: “bốn”.', en: 'Listen again for the number: “bốn” (4).' } }
        ] },
        { chu: 'Cái túi này là của mẹ tôi.', tu: 'cái túi', dung: 2, en: 'This bag is my mother’s.', tranh: [
          { bieu: '🎒', ten: 'cái ba lô', loi: 'nghia', goiY: { vi: 'Nghe lại: cái gì?', en: 'Listen again: what thing?' } },
          { bieu: '👓', ten: 'cái kính', loi: 'nghia', goiY: { vi: 'Nghe lại: cái gì?', en: 'Listen again: what thing?' } },
          { bieu: '👜', ten: 'cái túi' }
        ] },
        { chu: 'Con mèo kia là của em gái tôi.', tu: 'con mèo', dung: 0, en: 'That cat is my younger sister’s.', tranh: [
          { bieu: '🐈', ten: 'con mèo' },
          { bieu: '🐕', ten: 'con chó', loi: 'nghia', goiY: { vi: 'Nghe lại: con gì?', en: 'Listen again: which animal?' } },
          { bieu: '🐇', ten: 'con thỏ', loi: 'nghia', goiY: { vi: 'Nghe lại: con gì?', en: 'Listen again: which animal?' } }
        ] },
        { chu: 'Đó là chiếc xe máy của anh trai tôi.', tu: 'chiếc xe máy', dung: 1, en: 'That is my older brother’s motorbike.', tranh: [
          { bieu: '🚲', ten: 'chiếc xe đạp', loi: 'nghia', goiY: { vi: 'Nghe lại: xe máy hay xe đạp?', en: 'Listen again: motorbike or bicycle?' } },
          { bieu: '🛵', ten: 'chiếc xe máy' },
          { bieu: '🚗', ten: 'chiếc ô tô', loi: 'nghia', goiY: { vi: 'Nghe lại: chiếc xe gì?', en: 'Listen again: what vehicle?' } }
        ] },
        { chu: 'Người này là chị gái tôi.', tu: 'chị gái', dung: 2, en: 'This person is my older sister.', tranh: [
          { bieu: '👦', ten: 'em trai', loi: 'nghia', goiY: { vi: 'Nghe lại: chị gái hay em trai?', en: 'Listen again: older sister or younger brother?' } },
          { bieu: '👨', ten: 'anh trai', loi: 'nghia', goiY: { vi: 'Nghe lại: “chị gái”.', en: 'Listen again: “chị gái” (older sister).' } },
          { bieu: '👩', ten: 'chị gái' }
        ] },
        { chu: 'Quyển sách kia là của bố tôi.', tu: 'quyển sách', dung: 0, en: 'That book is my father’s.', tranh: [
          { bieu: '📕', ten: 'quyển sách' },
          { bieu: '📰', ten: 'tờ báo', loi: 'nghia', goiY: { vi: 'Nghe lại: “quyển sách”.', en: 'Listen again: “quyển sách” (book).' } },
          { bieu: '📱', ten: 'cái điện thoại', loi: 'nghia', goiY: { vi: 'Nghe lại: cái gì?', en: 'Listen again: what thing?' } }
        ] }
      ] },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Cái điện thoại', sau: 'là của ai? – Của tôi.', chon: ['này', 'của', 'đâu'], dung: 0, en: 'Whose phone is this? – Mine.',
          goiY: [ null,
            { vi: '“của” đứng trước người: của tôi. Sau đồ vật cần này / kia / đó.', en: '“của” goes before the owner. After the thing, use này / kia / đó.' },
            { vi: '“đâu” hỏi nơi chốn.', en: '“đâu” asks about place.' }
          ] },
        { truoc: 'Anh Nam là anh trai', sau: 'chị Mai.', chon: ['của', 'đó', 'này'], dung: 0, en: 'Nam is Mai’s older brother.',
          goiY: [ null,
            { vi: 'Trước tên người sở hữu: dùng “của”.', en: 'Before the owner’s name, use “của”.' },
            { vi: 'Trước tên người sở hữu: dùng “của”.', en: 'Before the owner’s name, use “của”.' }
          ] },
        { bieu: '👉🏠', boiCanh: { vi: 'Bạn chỉ một ngôi nhà ở xa.', en: 'You point at a house far away.' },
          truoc: 'Ngôi nhà', sau: 'là nhà của bố mẹ tôi.', chon: ['này', 'kia', 'của'], dung: 1, en: 'That house over there is my parents’ house.',
          goiY: [
            { vi: 'Nhà ở xa: dùng “kia”.', en: 'The house is far away: use “kia”.' }, null,
            { vi: 'Sau “ngôi nhà” cần này / kia / đó.', en: 'After “ngôi nhà”, use này / kia / đó.' }
          ] },
        { bieu: '🤲👕', boiCanh: { vi: 'Bạn cầm chiếc áo trên tay.', en: 'You are holding the shirt.' },
          truoc: 'Chiếc áo', sau: 'là của chồng tôi.', chon: ['kia', 'này', 'của'], dung: 1, en: 'This shirt is my husband’s.',
          goiY: [
            { vi: 'Áo ở ngay trên tay: dùng “này”.', en: 'It is in your hands: use “này”.' }, null,
            { vi: 'Sau “chiếc áo” cần này / kia / đó.', en: 'After “chiếc áo”, use này / kia / đó.' }
          ] },
        { bieu: '💬', boiCanh: { vi: 'Bạn của bạn vừa nói về một nhà hàng.', en: 'Your friend has just mentioned a restaurant.' },
          truoc: 'Nhà hàng', sau: 'ở đâu?', chon: ['đó', 'này', 'của'], dung: 0, en: 'Where is that restaurant?',
          goiY: [ null,
            { vi: '“này” chỉ cái ở gần mình. Cái bạn vừa nói: “đó”.', en: '“này” is for something near you. The one just mentioned: “đó”.' },
            { vi: 'Sau “nhà hàng” cần này / kia / đó.', en: 'After “nhà hàng”, use này / kia / đó.' }
          ] },
        { truoc: 'Cháu bé kia là con', sau: 'ai? – Con của chị Hoa.', chon: ['của', 'nào', 'kia'], dung: 0, en: 'Whose child is that little one? – Hoa’s.',
          goiY: [ null,
            { vi: 'Hỏi ai sở hữu: “của ai?”.', en: 'To ask whose: “của ai?”.' },
            { vi: 'Hỏi ai sở hữu: “của ai?”.', en: 'To ask whose: “của ai?”.' }
          ] },
        { truoc: 'Đây là vợ tôi. Còn người', sau: 'là em gái tôi.', chon: ['của', 'kia', 'đâu'], dung: 1, en: 'This is my wife. And that person is my younger sister.',
          goiY: [
            { vi: 'Sau “người” cần này / kia / đó.', en: 'After “người”, use này / kia / đó.' }, null,
            { vi: '“đâu” hỏi nơi chốn.', en: '“đâu” asks about place.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (Đây/Đó), la (là), dv (người/đồ vật), dv2 (danh từ sau), chi (này/kia), cua (của), ai (người sở hữu), co, so, phu
      luot: [
        { manh: [['Đây', 'chu'], ['là', 'la'], ['mẹ', 'dv'], ['của', 'cua'], ['tôi.', 'ai']], tron: [2, 4, 0, 3, 1], en: 'This is my mother.' },
        { manh: [['Cái túi', 'dv'], ['này', 'chi'], ['là', 'la'], ['của', 'cua'], ['chị Lan.', 'ai']], tron: [3, 0, 4, 2, 1], en: 'This bag is Lan’s.' },
        { manh: [['Người', 'dv'], ['kia', 'chi'], ['là', 'la'], ['anh trai', 'dv2'], ['tôi.', 'ai']], tron: [4, 2, 0, 3, 1], en: 'That person is my older brother.' },
        { manh: [['Gia đình', 'dv'], ['tôi', 'ai'], ['có', 'co'], ['năm', 'so'], ['người.', 'dv2']], tron: [2, 4, 1, 3, 0], en: 'There are five people in my family.' },
        { manh: [['Đó', 'chu'], ['là', 'la'], ['xe máy', 'dv'], ['của', 'cua'], ['bố tôi.', 'ai']], tron: [3, 1, 4, 2, 0], en: 'That is my father’s motorbike.' },
        { manh: [['Quyển sách', 'dv'], ['kia', 'chi'], ['có phải là', 'la'], ['của anh', 'ai'], ['không?', 'phu']], tron: [4, 0, 2, 3, 1], en: 'Is that book yours?' },
        { manh: [['Con chó', 'dv'], ['này', 'chi'], ['là', 'la'], ['của', 'cua'], ['ai?', 'ai']], tron: [4, 1, 3, 0, 2], en: 'Whose dog is this?' }
      ],
      goiY: {
        'dv>chi': { vi: 'Sau người, đồ vật mới đến này / kia: cái túi này.', en: 'này / kia come after the person or thing: cái túi này.' },
        '>chi': { vi: '“này, kia” đứng sau người, đồ vật.', en: '“này, kia” come after the person or thing.' },
        'cua>ai': { vi: '“của” đứng trước người sở hữu: của tôi.', en: '“của” comes before the owner: của tôi.' },
        'la>cua': { vi: '“là” đứng trước “của”: là của chị Lan.', en: '“là” comes before “của”: là của chị Lan.' },
        'chi>la': { vi: 'Nói này / kia trước, rồi mới đến “là”.', en: 'Say này / kia first, then “là”.' },
        '>cua': { vi: '“của” đứng ngay trước người sở hữu.', en: '“của” comes right before the owner.' },
        'so>dv2': { vi: 'Số đứng trước danh từ: năm người.', en: 'The number comes before the noun: năm người.' },
        'phu': { vi: 'Câu hỏi: có phải là … không?', en: 'Question pattern: có phải là … không?' },
        'chu': { vi: 'Câu bắt đầu bằng “Đây” hoặc “Đó”.', en: 'Start with “Đây” (this) or “Đó” (that).' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  // Đoạn nghe: anh Minh giới thiệu ảnh gia đình. Khoảng 115 tiếng, 60–90 giây.
  doanNghe: {
    bieu: '🖼️', kieu: { vi: 'Lời giới thiệu', en: 'A short talk' },
    tinhHuong: { vi: 'Anh Minh cho đồng nghiệp xem ảnh gia đình.', en: 'Minh shows his colleagues a family photo.' },
    cau: [
      'Đây là ảnh gia đình của tôi.',
      'Gia đình tôi có năm người: bố, mẹ, vợ tôi, con gái tôi và tôi.',
      'Người này là bố tôi.',
      'Bố tôi là kỹ sư, năm nay bố sáu mươi tuổi.',
      'Người đứng cạnh bố là mẹ tôi.',
      'Mẹ tôi là giáo viên tiếng Anh.',
      'Còn người kia là vợ tôi, chị Thu.',
      'Vợ tôi làm ở ngân hàng.',
      'Cháu bé này là con gái của chúng tôi.',
      'Cháu tên là Bông, năm nay cháu năm tuổi.',
      'Con chó nhỏ kia là của con gái tôi.',
      'Còn cái xe đạp đỏ đó là của vợ tôi.',
      'Các bạn có ảnh gia đình không? Cho tôi xem với nhé!'
    ],
    dich: [
      'This is a photo of my family.',
      'There are five of us: my father, my mother, my wife, my daughter and me.',
      'This is my father.',
      'He is an engineer; he is sixty this year.',
      'The person standing next to him is my mother.',
      'My mother is an English teacher.',
      'And that is my wife, Thu.',
      'My wife works at a bank.',
      'This little one is our daughter.',
      'Her name is Bông; she is five this year.',
      'That little dog belongs to my daughter.',
      'And that red bicycle is my wife’s.',
      'Do you have family photos? Let me see, please!'
    ],
    hoi: [
      { hoi: 'Gia đình anh Minh có mấy người?', en: 'How many people are there in Minh’s family?', chon: ['Bốn người', 'Năm người', 'Sáu người'], chonEn: ['Four', 'Five', 'Six'], dung: 1 },
      { hoi: 'Mẹ anh Minh làm nghề gì?', en: 'What does Minh’s mother do?', chon: ['Kỹ sư', 'Giáo viên', 'Nhân viên ngân hàng'], chonEn: ['Engineer', 'Teacher', 'Bank employee'], dung: 1 },
      { hoi: 'Con chó nhỏ là của ai?', en: 'Whose is the little dog?', chon: ['Của vợ anh Minh', 'Của bố anh Minh', 'Của con gái anh Minh'], chonEn: ['Minh’s wife’s', 'Minh’s father’s', 'Minh’s daughter’s'], dung: 2 },
      { hoi: 'Chị Thu là ai?', en: 'Who is Thu?', chon: ['Mẹ anh Minh', 'Vợ anh Minh', 'Con gái anh Minh'], chonEn: ['Minh’s mother', 'Minh’s wife', 'Minh’s daughter'], dung: 1 }
    ]
  },
  // Nhiệm vụ nói: giới thiệu ảnh gia đình (ghi âm chỉ trên máy, tự đánh giá; không gửi, không lưu)
  nhiemVu: {
    loai: 'noi',
    tinhHuong: { vi: 'Một đồng nghiệp người Việt muốn xem ảnh gia đình của bạn. Hãy giới thiệu ảnh (có thể nói về một gia đình tưởng tượng).', en: 'A Vietnamese colleague wants to see a photo of your family. Introduce the photo (you can talk about an imaginary family).' },
    y: [
      { vi: 'Nói gia đình bạn có mấy người.', en: 'Say how many people are in your family.' },
      { vi: 'Giới thiệu 2–3 người: Người này là…, người kia là…', en: 'Introduce 2–3 people: Người này là… (this is…), người kia là… (that is…)' },
      { vi: 'Nói một đồ vật hoặc con vật là của ai.', en: 'Say whose a thing or a pet is.' }
    ],
    cauTruc: { vi: 'Đây là… của tôi · Người này / kia là… · … là của …', en: 'Đây là… của tôi (this is my…) · Người này / kia là… · … là của … (… is …’s)' },
    mau: [
      'Đây là ảnh gia đình của tôi.',
      'Gia đình tôi có bốn người.',
      'Người này là mẹ tôi, còn người kia là anh trai tôi.',
      'Con mèo này là của anh trai tôi.'
    ],
    mauEn: [
      'This is a photo of my family.',
      'There are four people in my family.',
      'This is my mother, and that is my older brother.',
      'This cat is my older brother’s.'
    ]
  },
  qua: {
    bieu: '👨‍👩‍👧', ten: 'Gọi người trong gia đình',
    dong: [
      { chu: 'Người Việt gọi nhau trong nhà theo vai: bố, mẹ, anh, chị, em.', en: 'At home, Vietnamese people call each other by family role: father, mother, older brother, older sister, younger sibling.' },
      { chu: 'Miền Bắc nói “bố, mẹ”; miền Nam thường nói “ba, má”.', en: 'The North says “bố, mẹ”; the South often says “ba, má”.' },
      { chu: 'Đây là bố mẹ của tôi.', en: 'These are my parents.', noi: true }
    ]
  },
  tiep: { href: '../cv-b1-03/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
