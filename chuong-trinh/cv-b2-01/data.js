/* Chương trình CVCEC · Bậc 2 · Bài 1 (cv-b2-01) – bài mẫu CVCEC duyệt 30-11-2026.
   Chủ điểm: mon-an (Món ăn, đi chợ, gọi món).
   Ngữ pháp vui (xếp lại 03-12-2026, bình duyệt chuyên môn): ÔN VÀ MỞ RỘNG "muốn / thích / cần + động từ" – điểm này nay học
   ở Bậc 1 (np-b1-muon-thich-can, mức A1). Bài Bậc 2 mở rộng: kết hợp với tân ngữ có số lượng và đơn vị (một bát phở bò,
   hai cân xoài), phủ định (không thích ăn cay), câu hỏi (có … không? · muốn … gì?). Nội dung các lượt chơi giữ nguyên
   (quy tắc "không đổi nội dung bài khi sắp xếp lại"); chỉ sửa mô tả, nhãn điểm ngữ pháp và câu mục tiêu.
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách). Thứ tự kiến thức tham chiếu:
   Binh Ngo, Vietnamese: An Essential Grammar (Routledge, 2020); Tri C. Tran, Essential Vietnamese Grammar (Tuttle).
   Vòng học 5 bước (chuong-trinh/cv.js): Nghe câu mục tiêu → Xem mẫu → Chơi (3 trò × 7 lượt) → Đoạn nghe → Nhiệm vụ nói/viết → Sao và bưu thiếp → Bài tiếp / Ôn lại.
   Chữ { vi, en }: lời hướng dẫn và giải thích (đổi theo VI/EN). Chữ thường (chu, manh…): câu chữ bài học, luôn tiếng Việt.
   Âm thanh: TTV.phat({ tep, chu }); tệp giọng AI của trường lấy từ am-ai.js (tools/thieu_tieng.js --gan), chưa có thì giọng máy. */
const BAI_HOC = {
  ma: 'cv-b2-01', bac: 2, so: 1, chuDiem: 'mon-an',
  nhan: { vi: 'Chương trình CVCEC · Bậc 2 · Bài 1', en: 'CVCEC Programme · Level 2 · Lesson 1' },
  ten: 'Tôi muốn gọi món', tenEn: 'I’d like to order',
  // 1. Nghe câu mục tiêu
  mucTieu: { chu: 'Tôi gọi được món, hỏi và trả lời được về điều tôi muốn, thích, cần.', en: 'I can order food, and ask and answer about what I want, like and need.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  // 2. Xem mẫu: hình động 2 giây ghép câu, rồi công thức và 3 câu mẫu
  mau: {
    hinhDong: ['Tôi', 'muốn', 'ăn', 'phở.'],
    congThuc: [
      { chu: { vi: 'người', en: 'person' } },
      { chu: 'muốn · thích · cần', nhan: true },
      { chu: { vi: 'động từ', en: 'verb' } },
      { chu: { vi: 'món, việc', en: 'thing' } }
    ],
    cau: [
      { chu: 'Tôi muốn ăn phở.', en: 'I want to eat phở.' },
      { chu: 'Anh ấy thích uống cà phê sữa đá.', en: 'He likes drinking iced milk coffee.' },
      { chu: 'Mẹ cần mua rau.', en: 'Mum needs to buy vegetables.' }
    ]
  },
  // 3. Chơi: mỗi trò 7 lượt (Đợt C, bình duyệt N5); điểm = số lượt đúng ngay lần đầu
  troChoi: [
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn tranh đúng.', en: 'Listen, pick the picture.' },
      luot: [
        { chu: 'Tôi muốn ăn phở.', tu: 'phở', dung: 0, tranh: [
          { bieu: '🍜', ten: 'phở' },
          { bieu: '🥖', ten: 'bánh mì', loi: 'nghia', goiY: { vi: 'Nghe lại món sau “ăn”.', en: 'Listen again for the dish after “ăn”.' } },
          { bieu: '🍚', ten: 'cơm', loi: 'nghia', goiY: { vi: 'Nghe lại món sau “ăn”.', en: 'Listen again for the dish after “ăn”.' } }
        ] },
        { chu: 'Anh ấy thích uống cà phê.', tu: 'cà phê', dung: 2, tranh: [
          { bieu: '🍜', ten: 'phở', loi: 'ngu-phap', goiY: { vi: '“Uống” đi với đồ uống.', en: '“Uống” (drink) goes with drinks.' } },
          { bieu: '🍊', ten: 'nước cam', loi: 'nghia', goiY: { vi: 'Nghe lại đồ uống sau “uống”.', en: 'Listen again for the drink after “uống”.' } },
          { bieu: '☕', ten: 'cà phê' }
        ] },
        { chu: 'Mẹ cần mua cá.', tu: 'cá', dung: 1, tranh: [
          { bieu: '🥚', ten: 'trứng', loi: 'nghia', goiY: { vi: 'Nghe lại thứ sau “mua”.', en: 'Listen again for the thing after “mua”.' } },
          { bieu: '🐟', ten: 'cá' },
          { bieu: '🥬', ten: 'rau', loi: 'nghia', goiY: { vi: 'Nghe lại thứ sau “mua”.', en: 'Listen again for the thing after “mua”.' } }
        ] },
        { chu: 'Chị ấy muốn uống nước mía.', tu: 'nước mía', dung: 1, tranh: [
          { bieu: '🍵', ten: 'trà nóng', loi: 'nghia', goiY: { vi: 'Nghe lại đồ uống sau “uống”.', en: 'Listen again for the drink after “uống”.' } },
          { bieu: '🥤', ten: 'nước mía' },
          { bieu: '🥥', ten: 'nước dừa', loi: 'nghia', goiY: { vi: 'Nghe lại đồ uống sau “uống”.', en: 'Listen again for the drink after “uống”.' } }
        ] },
        { chu: 'Tôi cần mua bánh mì cho cả nhà.', tu: 'bánh mì', dung: 2, tranh: [
          { bieu: '🍜', ten: 'phở', loi: 'nghia', goiY: { vi: 'Nghe lại thứ sau “mua”.', en: 'Listen again for the thing after “mua”.' } },
          { bieu: '🍚', ten: 'cơm', loi: 'nghia', goiY: { vi: 'Nghe lại thứ sau “mua”.', en: 'Listen again for the thing after “mua”.' } },
          { bieu: '🥖', ten: 'bánh mì' }
        ] },
        { chu: 'Bọn trẻ thích ăn kem.', tu: 'kem', dung: 0, tranh: [
          { bieu: '🍦', ten: 'kem' },
          { bieu: '🍰', ten: 'bánh ngọt', loi: 'nghia', goiY: { vi: 'Nghe lại món sau “ăn”.', en: 'Listen again for the food after “ăn”.' } },
          { bieu: '🍉', ten: 'dưa hấu', loi: 'nghia', goiY: { vi: 'Nghe lại món sau “ăn”.', en: 'Listen again for the food after “ăn”.' } }
        ] },
        { chu: 'Ông tôi thích ăn chè đậu xanh.', tu: 'chè', dung: 1, tranh: [
          { bieu: '🍜', ten: 'bún', loi: 'nghia', goiY: { vi: 'Nghe lại món sau “ăn”.', en: 'Listen again for the food after “ăn”.' } },
          { bieu: '🍧', ten: 'chè' },
          { bieu: '🥟', ten: 'bánh bao', loi: 'nghia', goiY: { vi: 'Nghe lại món sau “ăn”.', en: 'Listen again for the food after “ăn”.' } }
        ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (người), tt (muốn/thích/cần), dt (động từ), bo (món, việc), phu (có … không)
      luot: [
        { manh: [['Tôi', 'chu'], ['muốn', 'tt'], ['gọi', 'dt'], ['một bát phở bò.', 'bo']], tron: [3, 1, 0, 2] },
        { manh: [['Chúng tôi', 'chu'], ['cần', 'tt'], ['mua', 'dt'], ['hai cân xoài.', 'bo']], tron: [2, 3, 1, 0] },
        { manh: [['Chị', 'chu'], ['có', 'phu'], ['thích', 'tt'], ['ăn', 'dt'], ['bún chả', 'bo'], ['không?', 'phu']], tron: [4, 2, 5, 0, 3, 1] },
        { manh: [['Anh ấy', 'chu'], ['thích', 'tt'], ['uống', 'dt'], ['trà đá.', 'bo']], tron: [2, 0, 3, 1] },
        { manh: [['Mẹ tôi', 'chu'], ['cần', 'tt'], ['mua', 'dt'], ['một bó rau muống.', 'bo']], tron: [3, 1, 0, 2] },
        { manh: [['Các bạn', 'chu'], ['muốn', 'tt'], ['ăn', 'dt'], ['gì ạ?', 'bo']], tron: [1, 3, 2, 0] },
        { manh: [['Em', 'chu'], ['có', 'phu'], ['cần', 'tt'], ['thêm', 'dt'], ['đá', 'bo'], ['không?', 'phu']], tron: [3, 5, 0, 4, 1, 2] }
      ],
      goiY: {
        'tt>dt': { vi: '“muốn, thích, cần” đứng trước động từ.', en: '“muốn, thích, cần” come before the verb.' },
        'dt>bo': { vi: 'Động từ đứng trước món.', en: 'The verb comes before the thing.' },
        'tt>bo': { vi: '“muốn, thích, cần” đứng trước động từ.', en: '“muốn, thích, cần” come before the verb.' },
        'chu': { vi: 'Câu bắt đầu bằng người.', en: 'Start with the person.' },
        'phu': { vi: 'Câu hỏi: có … không?', en: 'Question pattern: có … không?' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Em rất', sau: 'ăn xoài. Ngày nào em cũng ăn.', chon: ['muốn', 'thích', 'cần'], dung: 1,
          goiY: [
            { vi: '“Ngày nào cũng ăn”: đó là sở thích.', en: '“Every day”: it is something you enjoy.' }, null,
            { vi: '“Cần” là phải làm. Đây là sở thích.', en: '“Cần” means need to. This is a liking.' }
          ] },
        { truoc: 'Bác sĩ nói: ông', sau: 'uống nhiều nước.', chon: ['thích', 'muốn', 'cần'], dung: 2,
          goiY: [
            { vi: 'Bác sĩ dặn việc phải làm.', en: 'The doctor says what he must do.' },
            { vi: 'Bác sĩ dặn việc phải làm.', en: 'The doctor says what he must do.' }, null
          ] },
        { truoc: '– Anh', sau: 'uống gì ạ? – Cho tôi một ly trà đá.', chon: ['muốn', 'cần', 'thích'], dung: 0,
          goiY: [ null,
            { vi: 'Ở quán, hỏi gọi gì: dùng “muốn”.', en: 'To ask for an order, use “muốn”.' },
            { vi: '“Thích” hỏi sở thích, không phải gọi món.', en: '“Thích” asks about likes, not an order.' }
          ] },
        { truoc: 'Tối nay tôi', sau: 'đi ăn lẩu với bạn bè. Bạn đi cùng không?', chon: ['cần', 'muốn', 'thích'], dung: 1,
          goiY: [
            { vi: 'Đi ăn lẩu không phải việc bắt buộc: dùng “muốn”.', en: 'Going out for hotpot isn’t a must: use “muốn”.' }, null,
            { vi: '“Tối nay”: kế hoạch, mong muốn. Dùng “muốn”.', en: '“Tonight”: a plan, a wish. Use “muốn”.' }
          ] },
        { truoc: 'Hết gạo rồi! Chúng ta', sau: 'mua gạo ngay hôm nay.', chon: ['thích', 'cần', 'muốn'], dung: 1,
          goiY: [
            { vi: 'Hết gạo: đây là việc phải làm.', en: 'Out of rice: it’s something you must do.' }, null,
            { vi: 'Hết gạo nên phải mua: dùng “cần”.', en: 'No rice left, so you have to buy it: use “cần”.' }
          ] },
        { truoc: 'Từ nhỏ, chị ấy đã không', sau: 'ăn cay.', chon: ['cần', 'thích', 'muốn'], dung: 1,
          goiY: [
            { vi: '“Từ nhỏ”: sở thích lâu dài. Dùng “thích”.', en: '“Since childhood”: a lasting taste. Use “thích”.' }, null,
            { vi: '“Từ nhỏ”: sở thích lâu dài, không phải mong muốn lúc này.', en: '“Since childhood”: a lasting taste, not a wish right now.' }
          ] },
        { truoc: '– Anh', sau: 'gì nữa không ạ? – Cho tôi thêm một đĩa rau sống.', chon: ['cần', 'thích', 'đã'], dung: 0,
          goiY: [ null,
            { vi: '“Thích” hỏi sở thích. Hỏi khách gọi thêm: “cần gì nữa”.', en: '“Thích” asks about likes. To offer more: “cần gì nữa”.' },
            { vi: '“Đã” nói việc đã xong.', en: '“Đã” is for something already done.' }
          ] }
      ] }
  ],
  // Đợt C: đoạn nghe (tính vào Nghe) và nhiệm vụ nói (đóng vai, ghi âm chỉ trên máy)
  doanNghe: {
    bieu: '📱', kieu: { vi: 'Tin nhắn thoại', en: 'Voice message' },
    tinhHuong: { vi: 'Chị Lan nhờ bạn mua đồ ăn trưa cho cả nhóm.', en: 'Lan asks you to buy lunch for the group.' },
    cau: [
      'A lô, mình là Lan đây.',
      'Trưa nay cả nhóm làm việc muộn, nên mình nhờ bạn mua đồ ăn trưa nhé.',
      'Mình muốn ăn một bát phở bò, không hành.',
      'Nếu quán phở đông quá thì bạn mua bún chả cho mình cũng được.',
      'Anh Minh không thích phở, anh ấy thích ăn cơm tấm sườn.',
      'Chị Hoa đang ăn kiêng, chị ấy chỉ cần một hộp rau trộn và một chai nước lọc.',
      'Còn đồ uống thì anh Minh muốn uống cà phê sữa đá, mình uống trà đá là được.',
      'Quán cơm ở đầu ngõ, quán phở ở ngay bên cạnh.',
      'Bạn nhớ lấy hoá đơn nhé, chiều nay mình gửi tiền lại cho bạn.',
      'Nếu có gì thay đổi, bạn gọi lại cho mình nhé.',
      'Cảm ơn bạn nhiều!'
    ],
    hoi: [
      { hoi: 'Chị Lan muốn ăn gì?', en: 'What does Lan want to eat?', chon: ['Phở bò', 'Cơm tấm sườn', 'Rau trộn'], dung: 0 },
      { hoi: 'Anh Minh thích ăn gì?', en: 'What does Minh like to eat?', chon: ['Phở bò', 'Cơm tấm sườn', 'Bún chả'], dung: 1 },
      { hoi: 'Chị Hoa cần gì?', en: 'What does Hoa need?', chon: ['Một hộp rau trộn và một chai nước lọc', 'Một ly cà phê sữa đá', 'Một bát phở không hành'], dung: 0 },
      { hoi: 'Ai muốn uống cà phê sữa đá?', en: 'Who wants an iced milk coffee?', chon: ['Chị Lan', 'Anh Minh', 'Chị Hoa'], dung: 1 }
    ]
  },
  nhiemVu: {
    loai: 'noi',
    tinhHuong: { vi: 'Bạn vào quán phở. Bạn gọi món cho mình và một người bạn.', en: 'You walk into a phở shop. Order for yourself and a friend.' },
    y: [
      { vi: 'Chào, gọi món ăn (muốn…).', en: 'Greet and order food (muốn…).' },
      { vi: 'Nói bạn mình thích hoặc không thích gì.', en: 'Say what your friend likes or doesn’t like.' },
      { vi: 'Gọi đồ uống và hỏi giá.', en: 'Order drinks and ask the price.' }
    ],
    cauTruc: { vi: '(không) muốn / thích / cần + động từ + món · có … không?', en: '(không) muốn / thích / cần + verb + item · có … không?' },
    mau: [
      'Chào chị, cho tôi xem thực đơn.',
      'Tôi muốn ăn một bát phở bò tái.',
      'Bạn tôi không thích hành, chị cho bạn ấy một bát phở gà không hành nhé.',
      'Chúng tôi muốn uống hai ly trà đá.',
      'Tất cả bao nhiêu tiền ạ?'
    ]
  },
  // 4. Quà văn hoá: bưu thiếp
  qua: {
    bieu: '🍜', ten: 'Phở',
    dong: [
      { chu: 'Phở là món ăn sáng quen thuộc của người Hà Nội.', en: 'Phở is a breakfast favourite in Hà Nội.' },
      { chu: 'Miền Bắc nói “bát phở”, miền Nam nói “tô phở”.', en: 'In the North people say “bát phở” (bowl); in the South, “tô phở”.' },
      { chu: 'Cho tôi một bát phở bò tái.', en: 'A bowl of rare-beef phở, please.', noi: true }
    ]
  },
  // 5. Bài tiếp: Bậc 2 · Bài 2 "Đi chợ, hỏi giá"
  tiep: { href: '../cv-b2-02/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
