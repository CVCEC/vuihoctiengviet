/* Chương trình CVCEC · Bậc 1 cho người lớn · Bài 4 (cv-b1-04) – Đợt E, theo khuôn bài mẫu cv-b1-01 (CVCEC duyệt 03-12-2026).
   Chủ điểm: di-lai (mua vé xe, hỏi giờ, hỏi giá). Ngữ pháp vui Bậc 1: mấy / bao nhiêu (np-b1-may-bao-nhieu).
   Nhiệm vụ: Nói (gọi điện mua vé xe). Song ngữ đầy đủ (nutEn). Mọi câu do CVCEC tự soạn. Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'cv-b1-04', bac: 1, so: 4, chuDiem: 'di-lai', tuyen: 'nguoi-lon', nutEn: true,
  nhan: { vi: 'Bậc 1 cho người lớn · Bài 4', en: 'Level 1 for adults · Lesson 4' },
  ten: 'Bao nhiêu tiền? Mấy giờ?', tenEn: 'How much? What time?',
  // 1. Câu mục tiêu (đối chiếu B1 · Nghe 2, B1 · Nói 2)
  mucTieu: { chu: 'Hôm nay tôi học: hỏi giá tiền, giờ giấc, số lượng bằng “mấy” và “bao nhiêu”.', en: 'Today’s lesson: asking about prices, times and amounts with “mấy” and “bao nhiêu”.' },
  kyNang: ['nghe', 'noi', 'doc'],
  mau: {
    hinhDong: ['Vé', 'bao nhiêu', 'tiền?'],
    noi: '·',
    congThuc: [
      { chu: 'mấy', nhan: true },
      { chu: { vi: 'giờ, ngày, số nhỏ', en: 'time, days, small numbers' } },
      { chu: 'bao nhiêu', nhan: true },
      { chu: { vi: 'giá tiền, số lớn', en: 'prices, big numbers' } }
    ],
    cau: [
      { chu: 'Vé này bao nhiêu tiền? – Tám mươi nghìn đồng.', en: 'How much is this ticket? – Eighty thousand đồng.' },
      { chu: 'Bây giờ là mấy giờ? – Bảy giờ rưỡi.', en: 'What time is it now? – Half past seven.' },
      { chu: 'Anh mua mấy vé? – Hai vé.', en: 'How many tickets are you buying? – Two.' }
    ],
    tuMoi: [
      { chu: 'mấy', nhan: { vi: 'hỏi số nhỏ (dưới 10), giờ, thứ', en: 'asks about small numbers (under 10), time, weekdays' } },
      { chu: 'bao nhiêu', nhan: { vi: 'hỏi giá, số lớn', en: 'asks about prices, big numbers' } },
      { chu: 'nghìn', nhan: { vi: 'miền Nam: ngàn', en: 'thousand (South: ngàn)' } },
      { chu: 'rưỡi', nhan: { vi: 'bảy giờ rưỡi = 7:30', en: 'half: bảy giờ rưỡi = 7:30' } },
      { chu: 'vé', nhan: { vi: 'vé xe, vé tàu', en: 'ticket' } }
    ]
  },
  troChoi: [
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn tranh đúng.', en: 'Listen, pick the picture.' },
      luot: [
        { chu: 'Bây giờ là bảy giờ.', tu: 'bảy giờ', dung: 0, en: 'It is seven o’clock now.', tranh: [
          { bieu: '🕖', ten: 'bảy giờ' },
          { bieu: '🕗', ten: 'tám giờ', loi: 'so', goiY: { vi: 'Nghe lại số: “bảy”.', en: 'Listen again for the number: “bảy” (7).' } },
          { bieu: '🕒', ten: 'ba giờ', loi: 'so', goiY: { vi: 'Nghe lại số: “bảy”.', en: 'Listen again for the number: “bảy” (7).' } }
        ] },
        { chu: 'Vé tàu giá ba trăm nghìn đồng.', tu: 'ba trăm nghìn đồng', dung: 1, en: 'The train ticket costs three hundred thousand đồng.', tranh: [
          { bieu: '30.000 ₫', ten: 'ba mươi nghìn đồng', loi: 'so', goiY: { vi: 'Nghe lại: “ba trăm”, không phải “ba mươi”.', en: 'Listen again: “ba trăm” (300), not “ba mươi” (30).' } },
          { bieu: '300.000 ₫', ten: 'ba trăm nghìn đồng' },
          { bieu: '3.000.000 ₫', ten: 'ba triệu đồng', loi: 'so', goiY: { vi: 'Nghe lại: “ba trăm nghìn”.', en: 'Listen again: “ba trăm nghìn” (300,000).' } }
        ] },
        { chu: 'Xe chạy lúc chín giờ rưỡi.', tu: 'chín giờ rưỡi', dung: 2, en: 'The bus leaves at half past nine.', tranh: [
          { bieu: '🕘', ten: 'chín giờ', loi: 'so', goiY: { vi: 'Nghe lại: có “rưỡi” không?', en: 'Listen again: is there “rưỡi” (half past)?' } },
          { bieu: '🕥', ten: 'mười giờ rưỡi', loi: 'so', goiY: { vi: 'Nghe lại số: “chín”.', en: 'Listen again for the number: “chín” (9).' } },
          { bieu: '🕤', ten: 'chín giờ rưỡi' }
        ] },
        { chu: 'Cho tôi hai vé nhé.', tu: 'hai vé', dung: 1, en: 'Two tickets, please.', tranh: [
          { bieu: '🎫', ten: 'một vé', loi: 'so', goiY: { vi: 'Nghe lại số: “hai”.', en: 'Listen again for the number: “hai” (2).' } },
          { bieu: '🎫🎫', ten: 'hai vé' },
          { bieu: '🎫🎫🎫', ten: 'ba vé', loi: 'so', goiY: { vi: 'Nghe lại số: “hai”.', en: 'Listen again for the number: “hai” (2).' } }
        ] },
        { chu: 'Một ly cà phê sữa giá hai mươi lăm nghìn.', tu: 'hai mươi lăm nghìn', dung: 0, en: 'A glass of milk coffee costs twenty-five thousand.', tranh: [
          { bieu: '25.000 ₫', ten: 'hai mươi lăm nghìn' },
          { bieu: '15.000 ₫', ten: 'mười lăm nghìn', loi: 'so', goiY: { vi: 'Nghe lại: “hai mươi lăm”.', en: 'Listen again: “hai mươi lăm” (25).' } },
          { bieu: '52.000 ₫', ten: 'năm mươi hai nghìn', loi: 'so', goiY: { vi: 'Nghe lại: “hai mươi lăm”, không phải “năm mươi hai”.', en: 'Listen again: “hai mươi lăm” (25), not “năm mươi hai” (52).' } }
        ] },
        { chu: 'Con gái tôi năm nay sáu tuổi.', tu: 'sáu tuổi', dung: 2, en: 'My daughter is six this year.', tranh: [
          { bieu: '🎂 7', ten: 'bảy tuổi', loi: 'so', goiY: { vi: 'Nghe lại số: “sáu”.', en: 'Listen again for the number: “sáu” (6).' } },
          { bieu: '🎂 9', ten: 'chín tuổi', loi: 'so', goiY: { vi: 'Nghe lại số: “sáu”.', en: 'Listen again for the number: “sáu” (6).' } },
          { bieu: '🎂 6', ten: 'sáu tuổi' }
        ] },
        { chu: 'Siêu thị mở cửa lúc tám giờ sáng.', tu: 'tám giờ sáng', dung: 0, en: 'The supermarket opens at eight in the morning.', tranh: [
          { bieu: '🕗☀️', ten: 'tám giờ sáng' },
          { bieu: '🕓🌇', ten: 'bốn giờ chiều', loi: 'so', goiY: { vi: 'Nghe lại: “tám giờ sáng”.', en: 'Listen again: “tám giờ sáng” (8 a.m.).' } },
          { bieu: '🕙☀️', ten: 'mười giờ sáng', loi: 'so', goiY: { vi: 'Nghe lại số: “tám”.', en: 'Listen again for the number: “tám” (8).' } }
        ] }
      ] },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Bây giờ là', sau: 'giờ?', chon: ['mấy', 'bao nhiêu', 'đâu'], dung: 0, en: 'What time is it now?',
          goiY: [ null,
            { vi: 'Hỏi giờ: dùng “mấy giờ”.', en: 'To ask the time, say “mấy giờ”.' },
            { vi: '“đâu” hỏi nơi chốn.', en: '“đâu” asks about place.' }
          ] },
        { truoc: 'Cái áo này', sau: 'tiền?', chon: ['bao nhiêu', 'mấy', 'nào'], dung: 0, en: 'How much is this shirt?',
          goiY: [ null,
            { vi: 'Hỏi giá: nói “bao nhiêu tiền”.', en: 'To ask a price, say “bao nhiêu tiền”.' },
            { vi: '“nào” dùng để chọn: cái nào?', en: '“nào” is for choosing: which one?' }
          ] },
        { bieu: '👧', boiCanh: { vi: 'Bạn hỏi về một em bé.', en: 'You ask about a small child.' },
          truoc: 'Con chị năm nay', sau: 'tuổi? – Cháu bốn tuổi.', chon: ['mấy', 'bao nhiêu', 'gì'], dung: 0, cungDung: [1], en: 'How old is your child? – Four.',
          ghiChu: { vi: 'Với trẻ nhỏ, người Việt thường hỏi “mấy tuổi”; với người lớn, “bao nhiêu tuổi”.', en: 'For a small child people usually ask “mấy tuổi”; for adults, “bao nhiêu tuổi”.' },
          goiY: [ null, null,
            { vi: 'Hỏi tuổi: “mấy tuổi” hoặc “bao nhiêu tuổi”.', en: 'To ask age: “mấy tuổi” or “bao nhiêu tuổi”.' }
          ] },
        { truoc: 'Công ty anh có', sau: 'nhân viên? – Khoảng hai trăm người.', chon: ['bao nhiêu', 'mấy', 'ai'], dung: 0, en: 'How many employees does your company have? – About two hundred.',
          goiY: [ null,
            { vi: 'Số lớn (hai trăm): dùng “bao nhiêu”.', en: 'A big number (200): use “bao nhiêu”.' },
            { vi: '“ai” hỏi người nào, không hỏi số.', en: '“ai” asks who, not how many.' }
          ] },
        { truoc: 'Hôm nay là thứ', sau: '? – Thứ Tư.', chon: ['mấy', 'bao nhiêu', 'nào'], dung: 0, en: 'What day is it today? – Wednesday.',
          goiY: [ null,
            { vi: 'Hỏi thứ trong tuần: “thứ mấy?”.', en: 'To ask the weekday: “thứ mấy?”.' },
            { vi: 'Hỏi thứ trong tuần: “thứ mấy?”.', en: 'To ask the weekday: “thứ mấy?”.' }
          ] },
        { truoc: 'Một cân cam giá', sau: '? – Bốn mươi nghìn.', chon: ['bao nhiêu', 'mấy', 'nào'], dung: 0, en: 'How much is a kilo of oranges? – Forty thousand. (cân = ký in the South)',
          goiY: [ null,
            { vi: 'Hỏi giá: “giá bao nhiêu?”.', en: 'To ask a price: “giá bao nhiêu?”.' },
            { vi: '“nào” dùng để chọn. Hỏi giá: “bao nhiêu”.', en: '“nào” is for choosing. For a price: “bao nhiêu”.' }
          ] },
        { truoc: 'Tàu chạy lúc', sau: 'giờ? – Lúc mười giờ tối.', chon: ['mấy', 'bao nhiêu', 'gì'], dung: 0, en: 'What time does the train leave? – At ten p.m.',
          goiY: [ null,
            { vi: 'Hỏi giờ: “lúc mấy giờ?”.', en: 'To ask the time: “lúc mấy giờ?”.' },
            { vi: 'Hỏi giờ: “lúc mấy giờ?”.', en: 'To ask the time: “lúc mấy giờ?”.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: dv (đồ vật), chi (này), hoi (mấy / bao nhiêu), tien (tiền?), gio (giờ?), tg (thời gian), la (là), chu (người), dt (động từ), luc (lúc), so, lt (loại từ), nhe, thu (thứ)
      luot: [
        { manh: [['Vé', 'dv'], ['này', 'chi'], ['bao nhiêu', 'hoi'], ['tiền?', 'tien']], tron: [2, 0, 3, 1], en: 'How much is this ticket?' },
        { manh: [['Bây giờ', 'tg'], ['là', 'la'], ['mấy', 'hoi'], ['giờ?', 'gio']], tron: [2, 3, 0, 1], en: 'What time is it now?' },
        { manh: [['Anh', 'chu'], ['mua', 'dt'], ['mấy', 'hoi'], ['vé?', 'dv']], tron: [3, 2, 0, 1], en: 'How many tickets are you buying?' },
        { manh: [['Xe', 'dv'], ['chạy', 'dt'], ['lúc', 'luc'], ['mấy', 'hoi'], ['giờ?', 'gio']], tron: [3, 0, 4, 2, 1], en: 'What time does the bus leave?' },
        { manh: [['Cho tôi', 'chu'], ['hai', 'so'], ['vé', 'dv'], ['đi Huế', 'dt'], ['nhé.', 'nhe']], tron: [3, 4, 1, 0, 2], en: 'Two tickets to Huế, please.' },
        { manh: [['Một', 'so'], ['ly', 'lt'], ['trà đá', 'dv'], ['bao nhiêu', 'hoi'], ['tiền?', 'tien']], tron: [3, 1, 4, 0, 2], en: 'How much is a glass of iced tea? (ly = cốc in the North)' },
        { manh: [['Hôm nay', 'tg'], ['là', 'la'], ['thứ', 'thu'], ['mấy?', 'hoi']], tron: [3, 2, 0, 1], en: 'What day is it today?' }
      ],
      goiY: {
        'dv>hoi': { vi: 'Nói đồ vật trước, rồi mới hỏi: vé này bao nhiêu tiền?', en: 'Name the thing first, then ask: vé này bao nhiêu tiền?' },
        '>tien': { vi: '“tiền” đứng sau “bao nhiêu”.', en: '“tiền” comes after “bao nhiêu”.' },
        '>gio': { vi: '“giờ” đứng sau “mấy”: mấy giờ.', en: '“giờ” comes after “mấy”: mấy giờ.' },
        'luc>hoi': { vi: '“lúc” đứng trước “mấy giờ”.', en: '“lúc” (at) comes before “mấy giờ”.' },
        'hoi>dv': { vi: '“mấy” đứng trước đồ vật: mấy vé.', en: '“mấy” comes before the thing: mấy vé.' },
        'dt>hoi': { vi: 'Động từ trước, “mấy” sau: mua mấy vé.', en: 'The verb comes first, then “mấy”: mua mấy vé.' },
        'so>lt': { vi: 'Số đứng trước loại từ: một ly.', en: 'The number comes before the classifier: một ly.' },
        'so>dv': { vi: 'Số đứng trước đồ vật: hai vé.', en: 'The number comes before the thing: hai vé.' },
        'thu>hoi': { vi: '“thứ” đứng trước “mấy”: thứ mấy?', en: '“thứ” comes before “mấy”: thứ mấy?' },
        '>nhe': { vi: '“nhé” đứng cuối câu.', en: '“nhé” goes at the end.' },
        'chu': { vi: 'Câu bắt đầu bằng người.', en: 'Start with the person.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  // Đoạn nghe: lời ghi âm của phòng vé bến xe (giờ xe, giá vé). Khoảng 120 tiếng.
  doanNghe: {
    bieu: '🚌', kieu: { vi: 'Lời ghi âm của phòng vé', en: 'Ticket office recording' },
    tinhHuong: { vi: 'Bạn gọi đến bến xe để hỏi xe đi Hạ Long.', en: 'You call the bus station to ask about buses to Hạ Long.' },
    cau: [
      'Xin chào quý khách, đây là phòng vé của bến xe Sao Mai.',
      'Mỗi ngày có bốn chuyến xe đi Hạ Long.',
      'Xe chạy lúc sáu giờ sáng, tám giờ rưỡi, mười một giờ và hai giờ chiều.',
      'Đi Hạ Long mất khoảng ba tiếng.',
      'Vé người lớn giá một trăm hai mươi nghìn đồng.',
      'Trẻ em dưới mười tuổi mua vé nửa giá, sáu mươi nghìn đồng.',
      'Trẻ em dưới hai tuổi không phải mua vé.',
      'Phòng vé mở cửa từ năm giờ rưỡi sáng đến chín giờ tối.',
      'Quý khách nên đến bến xe trước giờ xe chạy mười lăm phút.',
      'Quý khách muốn mua mấy vé, đi lúc mấy giờ, xin gọi số máy này.',
      'Xin cảm ơn quý khách.'
    ],
    dich: [
      'Hello, this is the ticket office of Sao Mai bus station.',
      'There are four buses to Hạ Long every day.',
      'They leave at six a.m., half past eight, eleven, and two p.m.',
      'The trip to Hạ Long takes about three hours.',
      'An adult ticket costs one hundred and twenty thousand đồng.',
      'Children under ten pay half price, sixty thousand đồng.',
      'Children under two don’t need a ticket.',
      'The ticket office is open from half past five in the morning to nine at night.',
      'Please arrive at the station fifteen minutes before departure.',
      'To book – how many tickets, what time – please call this number.',
      'Thank you.'
    ],
    hoi: [
      { hoi: 'Mỗi ngày có mấy chuyến xe đi Hạ Long?', en: 'How many buses go to Hạ Long each day?', chon: ['Ba chuyến', 'Bốn chuyến', 'Năm chuyến'], chonEn: ['Three', 'Four', 'Five'], dung: 1 },
      { hoi: 'Vé người lớn giá bao nhiêu?', en: 'How much is an adult ticket?', chon: ['Sáu mươi nghìn đồng', 'Một trăm nghìn đồng', 'Một trăm hai mươi nghìn đồng'], chonEn: ['60,000 đồng', '100,000 đồng', '120,000 đồng'], dung: 2 },
      { hoi: 'Chuyến xe cuối cùng chạy lúc mấy giờ?', en: 'What time does the last bus leave?', chon: ['Mười một giờ', 'Hai giờ chiều', 'Chín giờ tối'], chonEn: ['Eleven', 'Two p.m.', 'Nine p.m.'], dung: 1 },
      { hoi: 'Phòng vé mở cửa lúc mấy giờ?', en: 'What time does the ticket office open?', chon: ['Năm giờ rưỡi sáng', 'Sáu giờ sáng', 'Tám giờ rưỡi sáng'], chonEn: ['5:30 a.m.', '6:00 a.m.', '8:30 a.m.'], dung: 0 }
    ]
  },
  // Nhiệm vụ nói: gọi điện mua vé (ghi âm chỉ trên máy, tự đánh giá; không gửi, không lưu)
  nhiemVu: {
    loai: 'noi',
    tinhHuong: { vi: 'Bạn gọi điện đến bến xe để mua vé đi Hạ Long cho hai người.', en: 'You call the bus station to buy tickets to Hạ Long for two people.' },
    y: [
      { vi: 'Hỏi xe chạy lúc mấy giờ.', en: 'Ask what time the bus leaves.' },
      { vi: 'Hỏi vé bao nhiêu tiền.', en: 'Ask how much a ticket costs.' },
      { vi: 'Nói bạn mua mấy vé, đi chuyến nào.', en: 'Say how many tickets you want and which bus.' }
    ],
    cauTruc: { vi: '… lúc mấy giờ? · … bao nhiêu tiền? · Cho tôi + số + vé', en: '… lúc mấy giờ? (what time) · … bao nhiêu tiền? (how much) · Cho tôi + number + vé' },
    mau: [
      'Chào chị, xe đi Hạ Long chạy lúc mấy giờ ạ?',
      'Vé người lớn bao nhiêu tiền ạ?',
      'Cho tôi hai vé chuyến tám giờ rưỡi nhé.',
      'Cảm ơn chị.'
    ],
    mauEn: [
      'Hello, what time do the buses to Hạ Long leave?',
      'How much is an adult ticket?',
      'Two tickets for the half past eight bus, please.',
      'Thank you.'
    ]
  },
  qua: {
    bieu: '💵', ten: 'Tiền Việt Nam',
    dong: [
      { chu: 'Tiền Việt Nam là đồng. Giá thường nói bằng nghìn: hai mươi nghìn, một trăm nghìn.', en: 'Vietnam’s money is the đồng. Prices are usually said in thousands: twenty thousand, a hundred thousand.' },
      { chu: 'Miền Bắc nói “nghìn”, miền Nam nói “ngàn”.', en: 'The North says “nghìn”, the South says “ngàn”.' },
      { chu: 'Cái này bao nhiêu tiền ạ?', en: 'How much is this?', noi: true }
    ]
  },
  tiep: { href: '../cv-b1-05/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
