/* Chương trình CVCEC · Bậc 4 · Bài 3 (cv-b4-03) – theo khung CVCEC duyệt 30-11-2026, soạn Đợt G (03-12-2026).
   Chủ điểm: xa-hoi (sống giữa hai nền văn hoá). Ngữ pháp vui: sắc thái tinh tế cuối câu mà / cơ / đấy / thôi / kia (np-b4-tinh-thai).
   Viết cho MỌI người học đang sống giữa hai nền văn hoá (người nước ngoài ở Việt Nam, người Việt ở nước ngoài, gia đình đa văn hoá);
   không mặc định người học là người gốc Việt. Mọi câu do CVCEC tự soạn. Bộ máy: chuong-trinh/cv.js.
   Bậc 4: tiếng Anh chỉ cho hướng dẫn, gợi ý và từ khó (nút EN). Nhiệm vụ: Nói (bài lẻ). Bài tiếp: cv-b4-04. */
const BAI_HOC = {
  ma: 'cv-b4-03', bac: 4, so: 3, chuDiem: 'xa-hoi', nutEn: true,
  nhan: { vi: 'Chương trình CVCEC · Bậc 4 · Bài 3', en: 'CVCEC Programme · Level 4 · Lesson 3' },
  ten: 'Sống giữa hai nền văn hoá', tenEn: 'Living between two cultures',
  // đối chiếu B4 · Nói 1, B4 · Nghe 2
  mucTieu: { chu: 'Hôm nay tôi học: trò chuyện tự nhiên và nhận ra thái độ của người nói.', en: 'Today’s lesson: chatting naturally and recognising the speaker’s attitude.' },
  kyNang: ['nghe', 'noi', 'doc'],
  mau: {
    hinhDong: ['Tôi', 'muốn', 'cái màu xanh', 'cơ!'],
    noi: '+',
    congThuc: [
      { chu: { vi: 'câu', en: 'sentence' } },
      { chu: 'mà / cơ / đấy / thôi / kia', nhan: true }
    ],
    cau: [
      { chu: 'Tôi đã nói rồi mà!', en: '“mà”: insisting – I told you already!' },
      { chu: 'Ăn thử đi, ngon lắm đấy!', en: '“đấy”: drawing attention – try it, it’s really good!' },
      { chu: 'Tôi chỉ ở đây một năm thôi.', en: '“thôi”: only – I’m only here for one year.' }
    ],
    tuMoi: [
      { chu: 'phong tục', nhan: { vi: 'thói quen lâu đời của một nơi', en: 'custom' }, en: 'phong tục = custom · sốc văn hoá = culture shock · hội nhập = fit in, integrate · đa văn hoá = multicultural · thái độ = attitude' },
      { chu: 'sốc văn hoá', nhan: { vi: 'bỡ ngỡ khi gặp văn hoá khác', en: 'culture shock' } },
      { chu: 'hội nhập', nhan: { vi: 'hoà vào cuộc sống nơi mới', en: 'fit in, integrate' } },
      { chu: 'đa văn hoá', nhan: { vi: 'có nhiều nền văn hoá', en: 'multicultural' } },
      { chu: 'thái độ', nhan: { vi: 'cách nghĩ, cảm xúc khi nói', en: 'attitude' } }
    ],
    ghiNho: { vi: 'mà: khẳng định, phân trần · cơ: nhấn mạnh điều mình muốn, khác ý người kia · đấy: lưu ý người nghe · thôi: chỉ thế, không hơn · kia: nhiều hơn, khác với điều người nghe nghĩ.', en: 'mà: insisting · cơ: “this one, not that” · đấy: “mind you, you know” · thôi: “only, just” · kia: “more than / other than you think”.' }
  },
  troChoi: [
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ cuối câu.', en: 'Choose the end word.' },
      luot: [
        { bieu: '🍲', boiCanh: { vi: 'Bạn mời khách ăn món mới.', en: 'You offer a guest a new dish.' },
          truoc: 'Chị ăn thử đi, ngon lắm', sau: '!', chon: ['đấy', 'thôi', 'kia'], dung: 0,
          goiY: [ null,
            { vi: '“thôi” là chỉ thế; ở đây là lời mời, lưu ý người nghe: “đấy”.', en: '“thôi” means “only”; this is an invitation that draws attention: “đấy”.' },
            { vi: '“kia” nói điều hơn mong đợi; ở đây là lời mời: “đấy”.', en: '“kia” means “more than expected”; this is an invitation: “đấy”.' }
          ] },
        { bieu: '👕', boiCanh: { vi: 'Người bán đưa áo đỏ, nhưng bạn muốn áo xanh.', en: 'The seller hands you a red shirt, but you want the blue one.' },
          truoc: 'Không ạ, tôi muốn cái áo màu xanh', sau: '!', chon: ['thôi', 'cơ', 'đấy'], dung: 1,
          goiY: [
            { vi: '“thôi” là chỉ; ở đây bạn sửa lại ý người bán: “cơ”.', en: '“thôi” means “only”; here you correct the seller: “cơ”.' }, null,
            { vi: '“đấy” là lưu ý; ở đây bạn nói điều mình muốn, khác ý người kia: “cơ”.', en: '“đấy” draws attention; here you say what you want, unlike what they thought: “cơ”.' }
          ] },
        { bieu: '🍚', boiCanh: { vi: 'Bạn được mời ăn thêm nhưng đã no.', en: 'You are offered more food but are full.' },
          truoc: 'Cảm ơn chị, cho em một ít', sau: 'ạ.', chon: ['thôi', 'mà', 'kia'], dung: 0,
          goiY: [ null,
            { vi: '“mà” để phân trần; ở đây bạn muốn nói “chỉ một ít”: “thôi”.', en: '“mà” is for insisting; here you mean “just a little”: “thôi”.' },
            { vi: '“kia” là hơn mong đợi; ở đây là ít: “thôi”.', en: '“kia” means “more than expected”; here it is a little: “thôi”.' }
          ] },
        { bieu: '🎁', boiCanh: { vi: 'Bạn bị nhắc là quên mua quà, nhưng bạn đã mua.', en: 'You are told you forgot the gift, but you bought it.' },
          truoc: 'Em mua quà rồi', sau: '!', chon: ['thôi', 'mà', 'à'], dung: 1,
          goiY: [
            { vi: '“thôi” là chỉ thế; ở đây bạn phân trần, khẳng định: “mà”.', en: '“thôi” means “only”; here you insist: “mà”.' }, null,
            { vi: '“à” dùng để hỏi lại; ở đây bạn khẳng định: “mà”.', en: '“à” checks a fact; here you insist: “mà”.' }
          ] },
        { bieu: '✈️', boiCanh: { vi: 'Bạn của bạn tưởng bay từ Canada về Việt Nam mất năm tiếng.', en: 'Your friend thinks the flight from Canada to Vietnam takes five hours.' },
          truoc: 'Không phải năm tiếng đâu, bay mất hai mươi tiếng', sau: '!', chon: ['kia', 'thôi', 'cơ'], dung: 0, cungDung: [2],
          ghiChu: { vi: '“kia” và “cơ” ở đây gần nghĩa: nhấn mạnh điều nhiều hơn, khác với điều người nghe nghĩ.', en: '“kia” and “cơ” are close here: both stress something more than the listener thought.' },
          goiY: [ null,
            { vi: '“thôi” làm số giờ nghe ít; ở đây là nhiều hơn người kia nghĩ.', en: '“thôi” makes it sound short; here it is longer than they thought.' }, null
          ] },
        { bieu: '🛵', boiCanh: { vi: 'Bạn của bạn sắp đi xe máy lần đầu ở Hà Nội.', en: 'Your friend is about to ride a motorbike in Hà Nội for the first time.' },
          truoc: 'Đường đông lắm, đi cẩn thận', sau: '!', chon: ['đấy', 'thôi', 'kia'], dung: 0,
          goiY: [ null,
            { vi: 'Đây là lời nhắc nhở, lưu ý người nghe: “đấy”.', en: 'This is a warning that draws attention: “đấy”.' },
            { vi: 'Đây là lời nhắc nhở, lưu ý người nghe: “đấy”.', en: 'This is a warning that draws attention: “đấy”.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (chủ ngữ), vn (hành động / ý chính), bo (phần bổ sung), tt (từ tình thái cuối câu), tg (nơi chốn mở đầu)
      luot: [
        { manh: [['Tôi', 'chu'], ['đã nói', 'vn'], ['rồi', 'bo'], ['mà!', 'tt']], tron: [3, 1, 0, 2] },
        { manh: [['Em', 'chu'], ['chỉ ở', 'vn'], ['Hà Nội một năm', 'bo'], ['thôi.', 'tt']], tron: [2, 3, 1, 0] },
        { manh: [['Món này', 'chu'], ['cay', 'vn'], ['lắm', 'bo'], ['đấy!', 'tt']], tron: [1, 3, 0, 2] },
        { manh: [['Mình', 'chu'], ['thích', 'vn'], ['áo dài màu đỏ', 'bo'], ['cơ!', 'tt']], tron: [3, 0, 2, 1] },
        { manh: [['Chúng tôi', 'chu'], ['quen nhau', 'vn'], ['từ mười năm trước', 'bo'], ['kia.', 'tt']], tron: [2, 0, 3, 1] },
        { manh: [['Ở Việt Nam,', 'tg'], ['hỏi tuổi', 'chu'], ['là chuyện bình thường', 'vn'], ['thôi.', 'tt']], tron: [3, 1, 0, 2] }
      ],
      goiY: {
        'tg>chu': { vi: 'Câu bắt đầu bằng nơi chốn “Ở Việt Nam,”.', en: 'Start with the place: “Ở Việt Nam,”.' },
        'tg>vn': { vi: 'Câu bắt đầu bằng nơi chốn “Ở Việt Nam,”.', en: 'Start with the place: “Ở Việt Nam,”.' },
        'tg>tt': { vi: 'Câu bắt đầu bằng nơi chốn “Ở Việt Nam,”.', en: 'Start with the place: “Ở Việt Nam,”.' },
        '>vn': { vi: 'Hành động, ý chính đứng ngay sau chủ ngữ.', en: 'The action or main idea comes right after the subject.' },
        '>bo': { vi: 'Phần bổ sung đứng sau hành động.', en: 'The extra information comes after the action.' },
        '>tt': { vi: 'Từ tình thái (mà, cơ, đấy, thôi, kia) đứng cuối câu.', en: 'The attitude word (mà, cơ, đấy, thôi, kia) goes at the end.' },
        'chu': { vi: 'Câu bắt đầu bằng người hoặc vật được nói đến.', en: 'Start with who or what the sentence is about.' },
        'khac': { vi: 'Xem lại thứ tự: chủ ngữ – hành động – bổ sung – từ cuối câu.', en: 'Check the order: subject – action – extra – end word.' }
      } },
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe câu, chọn thái độ.', en: 'Listen, pick the attitude.' },
      luot: [
        { chu: 'Tôi đã dặn anh mang ô rồi mà!', tu: 'hơi trách', dung: 0, tranh: [
          { bieu: '😤', ten: 'hơi trách' },
          { bieu: '😊', ten: 'khen', loi: 'nghia', goiY: { vi: '“… rồi mà!”: người nói phân trần, hơi trách.', en: '“… rồi mà!”: the speaker insists, a little reproachful.' } },
          { bieu: '🤏', ten: 'chỉ một chút', loi: 'nghia', goiY: { vi: '“… rồi mà!”: người nói phân trần, hơi trách.', en: '“… rồi mà!”: the speaker insists, a little reproachful.' } }
        ] },
        { chu: 'Bánh chị làm ngon quá đấy!', tu: 'khen', dung: 1, tranh: [
          { bieu: '😤', ten: 'hơi trách', loi: 'nghia', goiY: { vi: '“ngon quá đấy!”: lời khen.', en: '“ngon quá đấy!”: a compliment.' } },
          { bieu: '😊', ten: 'khen' },
          { bieu: '🤏', ten: 'chỉ một chút', loi: 'nghia', goiY: { vi: '“ngon quá đấy!”: lời khen.', en: '“ngon quá đấy!”: a compliment.' } }
        ] },
        { chu: 'Em chỉ biết nói vài câu tiếng Việt thôi.', tu: 'chỉ một chút', dung: 2, tranh: [
          { bieu: '😊', ten: 'khen', loi: 'nghia', goiY: { vi: '“chỉ … thôi”: chỉ một chút, khiêm tốn.', en: '“chỉ … thôi”: just a little, modest.' } },
          { bieu: '👉', ten: 'muốn cái khác', loi: 'nghia', goiY: { vi: '“chỉ … thôi”: chỉ một chút, khiêm tốn.', en: '“chỉ … thôi”: just a little, modest.' } },
          { bieu: '🤏', ten: 'chỉ một chút' }
        ] },
        { chu: 'Không phải cái này, em muốn cái màu xanh cơ.', tu: 'muốn cái khác', dung: 0, tranh: [
          { bieu: '👉', ten: 'muốn cái khác' },
          { bieu: '😊', ten: 'khen', loi: 'nghia', goiY: { vi: '“… cơ”: nhấn mạnh điều mình muốn, khác ý người kia.', en: '“… cơ”: stresses what you want, not what they offered.' } },
          { bieu: '🤏', ten: 'chỉ một chút', loi: 'nghia', goiY: { vi: '“… cơ”: nhấn mạnh điều mình muốn, khác ý người kia.', en: '“… cơ”: stresses what you want, not what they offered.' } }
        ] },
        { chu: 'Trời ơi, đợi xe buýt mất hai tiếng kia!', tu: 'nhiều hơn mong đợi', dung: 1, tranh: [
          { bieu: '🤏', ten: 'chỉ một chút', loi: 'nghia', goiY: { vi: '“… kia!”: nhiều hơn mong đợi.', en: '“… kia!”: more than expected.' } },
          { bieu: '😮', ten: 'nhiều hơn mong đợi' },
          { bieu: '😊', ten: 'khen', loi: 'nghia', goiY: { vi: '“… kia!”: nhiều hơn mong đợi.', en: '“… kia!”: more than expected.' } }
        ] },
        { chu: 'Mai thi rồi, nhớ ôn bài đấy!', tu: 'nhắc nhở', dung: 2, tranh: [
          { bieu: '😊', ten: 'khen', loi: 'nghia', goiY: { vi: '“nhớ … đấy!”: lời nhắc nhở.', en: '“nhớ … đấy!”: a reminder.' } },
          { bieu: '🤏', ten: 'chỉ một chút', loi: 'nghia', goiY: { vi: '“nhớ … đấy!”: lời nhắc nhở.', en: '“nhớ … đấy!”: a reminder.' } },
          { bieu: '☝️', ten: 'nhắc nhở' }
        ] }
      ] }
  ],
  doanNghe: {
    bieu: '☕', kieu: { vi: 'Hội thoại tự nhiên', en: 'Natural conversation' },
    tinhHuong: { vi: 'Sophie (người Pháp, sống ở Hà Nội) và Tuấn (người Việt, sống ở Canada, về thăm nhà) gặp nhau ở quán cà phê. Đoán thái độ qua từ cuối câu.', en: 'Sophie (French, living in Hà Nội) and Tuấn (Vietnamese, living in Canada, home for a visit) meet at a café. Guess their attitude from the end words.' },
    cau: [
      'Tuấn: Sophie này, bạn sống ở Hà Nội lâu chưa?',
      'Sophie: Năm năm rồi đấy! Lúc mới sang, tôi bị sốc văn hoá lắm.',
      'Tuấn: Sốc chuyện gì? Kể mình nghe với.',
      'Sophie: Lần đầu gặp, ai cũng hỏi tôi bao nhiêu tuổi, có chồng chưa, lương bao nhiêu.',
      'Ở Pháp, hỏi như thế là bất lịch sự.',
      'Lúc ấy tôi chỉ cười thôi, chẳng biết trả lời thế nào.',
      'Tuấn: Ở đây hỏi thế là để biết cách xưng hô thôi, không có ý gì đâu.',
      'Sophie: Bây giờ thì tôi hiểu rồi, tôi còn hỏi lại người ta nữa cơ!',
      'Còn bạn, sống ở Canada mười năm, về Việt Nam có thấy lạ không?',
      'Tuấn: Có chứ! Ở Canada mình quen xếp hàng, về đây mua vé tàu, mình đứng đợi mãi, mất cả tiếng kia.',
      'Mẹ mình còn bảo mình nói chuyện với người lớn thẳng quá, thiếu chữ “dạ”, chữ “ạ”.',
      'Sophie: Thế mà tôi cứ tưởng người Canada lịch sự lắm cơ.',
      'Tuấn: Lịch sự theo kiểu khác mà. Mỗi nơi có một phong tục riêng.',
      'Vợ mình là người Canada, con mình nói cả hai thứ tiếng, nên cả nhà học nhau từng chút một.',
      'Sống giữa hai nền văn hoá đôi khi mệt, nhưng mình học được cách nhìn từ hai phía.',
      'Sophie: Đúng thế. Tết vừa rồi, tôi còn được hàng xóm mời gói bánh chưng nữa đấy.',
      'Nhập gia tuỳ tục, nhưng mình vẫn là mình.'
    ],
    hoi: [
      { hoi: 'Lúc mới sang Hà Nội, điều gì làm Sophie bị sốc?', chon: ['Người ta không xếp hàng', 'Người ta hỏi tuổi, hỏi lương ngay lần đầu gặp', 'Đồ ăn quá cay'], dung: 1 },
      { hoi: 'Theo Tuấn, người Việt hỏi tuổi để làm gì?', chon: ['Để biết ai giàu hơn', 'Để làm quen bạn mới', 'Để biết cách xưng hô'], dung: 2 },
      { hoi: 'Khi nói “Năm năm rồi đấy!”, Sophie muốn nhấn mạnh điều gì?', chon: ['Thời gian đã khá dài', 'Cô sắp về nước', 'Cô không thích Hà Nội'], dung: 0 },
      { hoi: 'Mẹ Tuấn nhận xét gì về anh?', chon: ['Anh quên tiếng Việt', 'Anh nói với người lớn thiếu “dạ”, “ạ”', 'Anh không thích xếp hàng'], dung: 1 }
    ]
  },
  nhiemVu: {
    loai: 'noi',
    tinhHuong: { vi: 'Một người bạn hỏi: “Sống giữa hai nền văn hoá, bạn thấy thế nào?” Hãy kể 1–2 phút về trải nghiệm của bạn (hoặc của một người bạn quen).', en: 'A friend asks: “What is it like living between two cultures?” Talk for 1–2 minutes about your experience (or that of someone you know).' },
    y: [
      { vi: 'Một phong tục khác nhau giữa hai nơi.', en: 'One custom that differs between the two places.' },
      { vi: 'Lúc đầu bạn cảm thấy thế nào, bây giờ ra sao.', en: 'How you felt at first, and how you feel now.' },
      { vi: 'Dùng ít nhất hai từ cuối câu: mà, cơ, đấy, thôi, kia.', en: 'Use at least two end words: mà, cơ, đấy, thôi, kia.' }
    ],
    cauTruc: { vi: '… mà! · … cơ! · … đấy! · … thôi. · … kia!', en: '… mà! · … cơ! · … đấy! · … thôi. · … kia!' },
    mau: [
      'Tôi sống ở Việt Nam ba năm rồi đấy.',
      'Ở nước tôi, người ta ăn tối lúc tám giờ, còn ở đây sáu giờ là cả nhà ăn cơm rồi.',
      'Lúc đầu tôi thấy hơi lạ, vì tôi quen ăn muộn kia.',
      'Bây giờ tôi lại thích ăn sớm cùng gia đình hàng xóm cơ.',
      'Khác nhau một chút thôi, quan trọng là mình hiểu nhau mà.'
    ]
  },
  qua: {
    bieu: '👘', ten: 'Áo dài',
    dong: [
      { chu: 'Áo dài là trang phục truyền thống, thường mặc vào những ngày quan trọng: Tết, đám cưới, lễ tốt nghiệp.', en: 'The áo dài is traditional dress, often worn on important days: Tết, weddings, graduations.' },
      { chu: 'Nhiều người nước ngoài sống ở Việt Nam cũng may áo dài để mặc dịp Tết.', en: 'Many foreigners living in Vietnam also have an áo dài made to wear at Tết.' },
      { chu: 'Chị mặc áo dài đẹp lắm đấy!', en: 'You look lovely in your áo dài!', noi: true }
    ]
  },
  tiep: { href: '../cv-b4-04/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
