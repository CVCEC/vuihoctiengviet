/* Chương trình CVCEC · Bậc 5 · Bài 1 (cv-b5-01) – theo khung CVCEC duyệt 30-11-2026, soạn Đợt G (03-12-2026).
   Chủ điểm: cong-viec (email trang trọng). Ngữ pháp vui: xưng hô trong thư và email (Kính gửi…, Trân trọng…).
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách). Tên người, công ty, email, số điện thoại trong bài đều là giả.
   Bậc 5 (CLAUDE.md: tiếng Anh giảm dần): hướng dẫn chỉ bằng tiếng Việt (VN(…) giữ nguyên chữ Việt ở cả hai chế độ);
   tiếng Anh chỉ còn ở nhãn nút, phản hồi (goiY, ghiChu) và câu mục tiêu. Bộ máy: chuong-trinh/cv.js. */
const VN = s => ({ vi: s, en: s });
const BAI_HOC = {
  ma: 'cv-b5-01', bac: 5, so: 1, chuDiem: 'cong-viec',
  nhan: { vi: 'Chương trình CVCEC · Bậc 5 · Bài 1', en: 'CVCEC Programme · Level 5 · Lesson 1' },
  ten: 'Email trang trọng', tenEn: 'Formal emails',
  mucTieu: { chu: 'Hôm nay tôi học: viết email trang trọng: xưng hô đúng vai, mở đầu và kết thư đúng phép.', en: 'Today’s lesson: writing a formal email with the right forms of address, opening and closing.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Kính gửi', 'Bà', 'Trưởng phòng', 'Nhân sự,'],
    congThuc: [
      { chu: 'Kính gửi', nhan: true },
      { chu: VN('Ông / Bà / Quý + chức danh') },
      { chu: VN('nội dung') },
      { chu: 'Trân trọng', nhan: true }
    ],
    cau: [
      { chu: 'Kính gửi Bà Nguyễn Thu Hà, Trưởng phòng Nhân sự,' },
      { chu: 'Tôi viết thư này để xin một cuộc hẹn vào tuần tới.' },
      { chu: 'Rất mong sớm nhận được phản hồi của Bà. Trân trọng.' }
    ],
    tuMoi: [
      { chu: 'Kính gửi', nhan: VN('mở đầu thư trang trọng') },
      { chu: 'Trân trọng', nhan: VN('kết thư trang trọng') },
      { chu: 'Thân mến', nhan: VN('kết thư thân mật') },
      { chu: 'Quý', nhan: VN('đặt trước danh từ chỉ người nhận để tỏ lòng tôn trọng: Quý khách, Quý công ty') }
    ]
  },
  troChoi: [
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: VN('Chọn cách xưng hô đúng.'),
      luot: [
        { bieu: '👔', boiCanh: VN('Email gửi giám đốc một công ty đối tác.'),
          truoc: 'Mở đầu thư:', sau: 'Ông Trần Văn Nam,', chon: ['Kính gửi', 'Hi', 'Thân gửi'], dung: 0,
          goiY: [ null,
            { vi: 'Thư trang trọng bằng tiếng Việt không mở đầu bằng “Hi”.', en: 'A formal Vietnamese letter does not open with “Hi”.' },
            { vi: '“Thân gửi” dùng cho bạn bè, người thân.', en: '“Thân gửi” is for friends and family.' }
          ] },
        { bieu: '👔', boiCanh: VN('Cuối thư gửi một giám đốc lớn tuổi.'),
          truoc: 'Rất mong sớm nhận được phản hồi của', sau: '.', chon: ['Ông', 'bạn', 'cậu'], dung: 0,
          goiY: [ null,
            { vi: 'Với giám đốc lớn tuổi, gọi “Ông” (viết hoa trong thư).', en: 'For an older director, use “Ông” (capitalised in letters).' },
            { vi: '“cậu” rất thân mật, chỉ dùng với bạn bè.', en: '“cậu” is very casual, only for friends.' }
          ] },
        { truoc: 'Xin chân thành cảm ơn Bà.', sau: ', Lê Minh Anh', chon: ['Trân trọng', 'Thân mến', 'Chúc vui'], dung: 0,
          goiY: [ null,
            { vi: '“Thân mến” hợp với thư thân mật.', en: '“Thân mến” suits a friendly letter.' },
            { vi: 'Thư công việc kết bằng “Trân trọng”.', en: 'A work letter closes with “Trân trọng”.' }
          ] },
        { bieu: '👩‍🏫', boiCanh: VN('Học viên viết email cho cô giáo.'),
          truoc: 'Kính gửi cô Hằng,', sau: 'là Mai, học viên lớp Bậc 5, xin phép cô cho em nghỉ buổi học thứ Năm ạ.', chon: ['em', 'tôi', 'mình'], dung: 0,
          goiY: [ null,
            { vi: 'Học viên viết cho cô giáo thường xưng “em”.', en: 'A student writing to a teacher usually says “em”.' },
            { vi: '“mình” thân mật, dùng với bạn bè.', en: '“mình” is casual, used with friends.' }
          ] },
        { bieu: '🎤', boiCanh: VN('Thư mời gửi nhiều khách mời của hội thảo.'),
          truoc: 'Kính gửi', sau: 'đại biểu,', chon: ['Quý', 'mấy', 'hết'], dung: 0,
          goiY: [ null,
            { vi: '“mấy” là văn nói, không hợp thư mời.', en: '“mấy” is spoken style, not for invitations.' },
            { vi: 'Dùng “Quý” trước người nhận để tỏ lòng tôn trọng.', en: 'Use “Quý” before the addressee to show respect.' }
          ] },
        { truoc: 'Công ty chúng tôi xin', sau: 'thông báo: hồ sơ của Ông đã được tiếp nhận.', chon: ['trân trọng', 'tranh thủ', 'tiện thể'], dung: 0,
          goiY: [ null,
            { vi: '“tranh thủ” là văn nói thân mật.', en: '“tranh thủ” is casual spoken style.' },
            { vi: '“tiện thể” (by the way) không hợp thông báo trang trọng.', en: '“tiện thể” (by the way) does not suit a formal notice.' }
          ] },
        { truoc: 'Thay mặt công ty,', sau: 'xin gửi lời cảm ơn chân thành đến Quý khách.', chon: ['chúng tôi', 'tụi mình', 'bọn tớ'], dung: 0,
          goiY: [ null,
            { vi: '“tụi mình” là văn nói thân mật (miền Nam).', en: '“tụi mình” is casual speech (Southern).' },
            { vi: '“bọn tớ” chỉ dùng giữa bạn bè.', en: '“bọn tớ” is only used between friends.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: VN('Xếp thành câu trong thư.'),
      // vai: kg (Kính gửi), ng (Ông/Bà/Quý), cd (chức danh), bp (bộ phận), chu (người viết), dt (động từ), md (mục đích), bo (bổ ngữ), tg (thời gian), xin, tt, mong, a
      luot: [
        { manh: [['Kính gửi', 'kg'], ['Bà', 'ng'], ['Trưởng phòng', 'cd'], ['Nhân sự,', 'bp']], tron: [2, 0, 3, 1] },
        { manh: [['Tôi', 'chu'], ['viết thư này', 'dt'], ['để xin', 'md'], ['một cuộc hẹn', 'bo'], ['vào tuần tới.', 'tg']], tron: [3, 0, 4, 1, 2] },
        { manh: [['Rất mong', 'mong'], ['sớm nhận được', 'dt'], ['phản hồi', 'bo'], ['của Ông.', 'ng']], tron: [2, 3, 0, 1] },
        { manh: [['Xin', 'xin'], ['chân thành', 'tt'], ['cảm ơn', 'dt'], ['Quý công ty.', 'ng']], tron: [3, 1, 0, 2] },
        { manh: [['Kính gửi', 'kg'], ['Quý', 'ng'], ['khách hàng', 'cd'], ['thân thiết,', 'bp']], tron: [1, 3, 0, 2] },
        { manh: [['Tôi', 'chu'], ['xin gửi kèm', 'dt'], ['bản kế hoạch', 'bo'], ['để Bà', 'ng'], ['tham khảo.', 'md']], tron: [2, 4, 0, 3, 1] },
        { manh: [['Em', 'chu'], ['xin', 'xin'], ['cảm ơn', 'dt'], ['cô', 'ng'], ['ạ.', 'a']], tron: [3, 0, 4, 2, 1] }
      ],
      goiY: {
        'kg>ng': { vi: 'Thư trang trọng mở đầu bằng “Kính gửi”.', en: 'A formal letter opens with “Kính gửi”.' },
        'kg>cd': { vi: 'Thư trang trọng mở đầu bằng “Kính gửi”.', en: 'A formal letter opens with “Kính gửi”.' },
        'kg>bp': { vi: 'Thư trang trọng mở đầu bằng “Kính gửi”.', en: 'A formal letter opens with “Kính gửi”.' },
        'ng>cd': { vi: 'Xưng hô (Ông, Bà, Quý) đứng trước chức danh.', en: 'The title (Ông, Bà, Quý) comes before the position.' },
        'ng>bp': { vi: 'Xưng hô (Ông, Bà, Quý) đứng trước chức danh.', en: 'The title (Ông, Bà, Quý) comes before the position.' },
        'cd>bp': { vi: 'Chức danh trước, rồi đến bộ phận.', en: 'Position first, then the department.' },
        'mong>dt': { vi: 'Câu kết thư bắt đầu bằng “Rất mong”.', en: 'The closing line starts with “Rất mong”.' },
        'xin>tt': { vi: '“Xin” đứng đầu lời cảm ơn trang trọng.', en: '“Xin” starts a formal thank-you.' },
        'tt>dt': { vi: '“chân thành” đứng trước “cảm ơn”.', en: '“chân thành” comes before “cảm ơn”.' },
        'dt>bo': { vi: 'Động từ trước, rồi đến điều được nói tới.', en: 'Verb first, then its object.' },
        '>a': { vi: '“ạ” đứng cuối câu.', en: '“ạ” goes at the end.' },
        'chu': { vi: 'Câu bắt đầu bằng người viết.', en: 'Start with the writer.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } },
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: VN('Nghe câu, chọn người nhận.'),
      luot: [
        { chu: 'Kính gửi Ông Giám đốc, tôi xin trân trọng mời Ông dự lễ khai trương văn phòng mới.', tu: 'giám đốc', dung: 0, tranh: [
          { bieu: '👔', ten: 'giám đốc' },
          { bieu: '🧑', ten: 'bạn thân', loi: 'nghia', goiY: { vi: '“Kính gửi Ông Giám đốc” là thư trang trọng.', en: '“Kính gửi Ông Giám đốc” is a formal letter.' } },
          { bieu: '👵', ten: 'bà nội', loi: 'nghia', goiY: { vi: 'Nghe lại chức danh sau “Kính gửi”.', en: 'Listen again for the title after “Kính gửi”.' } }
        ] },
        { chu: 'Hà ơi, tối nay đi ăn bún chả không? Nhắn mình nhé!', tu: 'bạn thân', dung: 2, tranh: [
          { bieu: '👔', ten: 'giám đốc', loi: 'nghia', goiY: { vi: '“Hà ơi… nhắn mình nhé” là lời thân mật.', en: '“Hà ơi… nhắn mình nhé” is casual.' } },
          { bieu: '🏢', ten: 'khách hàng', loi: 'nghia', goiY: { vi: '“Hà ơi… nhắn mình nhé” là lời thân mật.', en: '“Hà ơi… nhắn mình nhé” is casual.' } },
          { bieu: '🧑', ten: 'bạn thân' }
        ] },
        { chu: 'Em kính chào cô ạ. Em xin phép nộp bài luận muộn một ngày, mong cô thông cảm.', tu: 'cô giáo', dung: 1, tranh: [
          { bieu: '🧑', ten: 'bạn thân', loi: 'nghia', goiY: { vi: 'Người viết xưng “em”, gọi “cô”.', en: 'The writer says “em” and calls the reader “cô”.' } },
          { bieu: '👩‍🏫', ten: 'cô giáo' },
          { bieu: '🏢', ten: 'khách hàng', loi: 'nghia', goiY: { vi: '“nộp bài luận” là việc ở lớp học.', en: '“nộp bài luận” (hand in an essay) is a class matter.' } }
        ] },
        { chu: 'Kính gửi Quý khách, công ty xin thông báo lịch nghỉ Tết từ ngày 25 tháng Chạp.', tu: 'khách hàng', dung: 0, tranh: [
          { bieu: '🏢', ten: 'khách hàng' },
          { bieu: '👩‍🏫', ten: 'cô giáo', loi: 'nghia', goiY: { vi: '“Quý khách” là khách hàng.', en: '“Quý khách” means customers.' } },
          { bieu: '👵', ten: 'bà nội', loi: 'nghia', goiY: { vi: '“Quý khách” là khách hàng.', en: '“Quý khách” means customers.' } }
        ] },
        { chu: 'Cháu chào bà ạ! Cuối tuần này cháu về thăm bà, bà giữ gìn sức khoẻ nhé.', tu: 'bà nội', dung: 2, tranh: [
          { bieu: '👔', ten: 'giám đốc', loi: 'nghia', goiY: { vi: 'Người viết xưng “cháu”, gọi “bà”.', en: 'The writer says “cháu” and calls the reader “bà”.' } },
          { bieu: '🤝', ten: 'đồng nghiệp', loi: 'nghia', goiY: { vi: 'Người viết xưng “cháu”, gọi “bà”.', en: 'The writer says “cháu” and calls the reader “bà”.' } },
          { bieu: '👵', ten: 'bà nội' }
        ] },
        { chu: 'Kính gửi Ban tổ chức, tôi xin xác nhận sẽ tham dự hội thảo ngày 12 tháng 3.', tu: 'ban tổ chức', dung: 1, tranh: [
          { bieu: '🧑', ten: 'bạn thân', loi: 'nghia', goiY: { vi: 'Nghe lại người nhận sau “Kính gửi”.', en: 'Listen again for the addressee after “Kính gửi”.' } },
          { bieu: '🎤', ten: 'ban tổ chức' },
          { bieu: '👵', ten: 'bà nội', loi: 'nghia', goiY: { vi: '“tham dự hội thảo” là việc công.', en: '“tham dự hội thảo” (attend a conference) is work.' } }
        ] },
        { chu: 'Anh Tuấn thân mến, cảm ơn anh đã giúp em sửa bản báo cáo hôm qua.', tu: 'đồng nghiệp', dung: 0, tranh: [
          { bieu: '🤝', ten: 'đồng nghiệp' },
          { bieu: '🏢', ten: 'khách hàng', loi: 'nghia', goiY: { vi: '“Anh… thân mến”, “sửa báo cáo”: người cùng làm việc.', en: '“Anh… thân mến”, “sửa báo cáo”: a co-worker.' } },
          { bieu: '👩‍🏫', ten: 'cô giáo', loi: 'nghia', goiY: { vi: 'Người nhận là “anh Tuấn”.', en: 'The reader is “anh Tuấn”.' } }
        ] }
      ] }
  ],
  doanNghe: {
    bieu: '📞', kieu: VN('Tin nhắn thoại công việc'),
    tinhHuong: VN('Chị Phương, thư ký của bà Giám đốc, để lại tin nhắn thoại cho bạn. Nghe và ghi lại việc cần làm.'),
    cau: [
      'Chào anh Daniel, tôi là Phương, thư ký của bà Lê Thanh Hương, Giám đốc Công ty Sen Việt.',
      'Tôi gọi để trao đổi về cuộc họp với Quý công ty mà anh đề nghị trong email hôm thứ Hai.',
      'Bà Giám đốc đã đọc email của anh và rất quan tâm đến kế hoạch hợp tác mà anh trình bày.',
      'Tuy nhiên, thứ Năm tuần này bà phải đi công tác ở Đà Nẵng, nên không thể gặp anh như dự kiến.',
      'Bà đề nghị dời cuộc họp sang chín giờ sáng thứ Ba tuần sau, tại phòng họp tầng năm của công ty.',
      'Nếu anh đồng ý, anh vui lòng gửi email xác nhận cho tôi trước năm giờ chiều thứ Sáu.',
      'Nếu giờ đó không tiện, xin anh đề xuất hai khung giờ khác để bà Giám đốc chọn.',
      'Trong email, anh nhớ ghi rõ họ tên và chức danh của những người sẽ cùng anh đến dự.',
      'Bà Giám đốc cũng nhờ tôi xin anh gửi trước bản kế hoạch chi tiết, để bà đọc kỹ trước buổi họp.',
      'Anh có thể gửi bản kế hoạch dưới dạng tệp đính kèm ngay trong email xác nhận.',
      'Anh cứ trả lời vào email mà tôi đã gửi anh sáng nay, địa chỉ có ghi ở cuối thư.',
      'Khi viết cho bà Giám đốc, anh nên mở đầu bằng “Kính gửi Bà Lê Thanh Hương”.',
      'Cuối thư, anh chỉ cần ghi “Trân trọng” và họ tên của anh là được.',
      'Nếu có gì chưa rõ, anh cứ gọi lại cho tôi theo số máy lẻ hai trăm mười hai.',
      'Cảm ơn anh, chúc anh một ngày làm việc tốt đẹp.'
    ],
    hoi: [
      { hoi: 'Vì sao cuộc họp phải dời lại?', en: "Why does the meeting have to be postponed?", chon: ['Bà Giám đốc chưa đọc email', 'Bà Giám đốc đi công tác ở Đà Nẵng', 'Phòng họp đang sửa chữa'], dung: 1 },
      { hoi: 'Cuộc họp mới diễn ra khi nào?', en: "When will the new meeting take place?", chon: ['Chín giờ sáng thứ Ba tuần sau', 'Năm giờ chiều thứ Sáu', 'Chín giờ sáng thứ Năm tuần này'], dung: 0 },
      { hoi: 'Daniel cần làm gì trước năm giờ chiều thứ Sáu?', en: "What does Daniel need to do before 5 p.m. on Friday?", chon: ['Gọi lại cho chị Phương', 'Đến công ty Sen Việt', 'Gửi email xác nhận'], dung: 2 },
      { hoi: 'Theo chị Phương, Daniel nên kết thư thế nào?', en: "According to Ms Phương, how should Daniel end the email?", chon: ['“Thân mến” và tên riêng', '“Trân trọng” và họ tên', '“Chúc vui” và chữ ký'], dung: 1 }
    ]
  },
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [8, 16],
    tinhHuong: VN('Bạn là Daniel. Viết email trả lời chị Phương để gửi bà Giám đốc Lê Thanh Hương: xác nhận lịch họp mới, ghi người cùng dự, gửi kèm kế hoạch. Khoảng 150–250 chữ, có mở đầu, thân thư và kết thư.'),
    y: [
      VN('Mở đầu: “Kính gửi Bà…”, giới thiệu ngắn mình là ai.'),
      VN('Thân thư: xác nhận thời gian, nơi họp; người cùng dự (họ tên, chức danh); tệp đính kèm.'),
      VN('Kết thư: lời cảm ơn, lời mong, “Trân trọng”, họ tên và chức danh.')
    ],
    canDung: [
      { ten: VN('Kính gửi …'), tu: ['kính gửi'] },
      { ten: VN('Trân trọng'), tu: ['trân trọng'] },
      { ten: VN('xưng hô trang trọng: Bà / Ông / Quý'), tu: ['bà', 'ông', 'quý'] },
      { ten: VN('lời lịch sự: xin, rất mong, vui lòng'), tu: ['xin', 'rất mong', 'vui lòng'] }
    ],
    mau: 'Kính gửi Bà Lê Thanh Hương, Giám đốc Công ty Sen Việt,\nTôi là Daniel Brown, Trưởng nhóm Dự án của Công ty Maple Green.\nTrước hết, tôi xin cảm ơn Bà đã dành thời gian đọc đề nghị hợp tác của chúng tôi.\nTheo lời nhắn của chị Phương, tôi xin xác nhận sẽ đến dự cuộc họp lúc chín giờ sáng thứ Ba tuần sau, tại phòng họp tầng năm của Quý công ty.\nCùng đến với tôi có bà Sarah Lee, Giám đốc Tài chính, và ông Trần Quốc Bảo, chuyên viên Kế hoạch.\nTôi xin gửi kèm bản kế hoạch hợp tác chi tiết để Bà tiện tham khảo trước buổi họp.\nTrong bản kế hoạch, chúng tôi đã trình bày mục tiêu, lịch thực hiện và dự toán kinh phí của năm đầu tiên.\nNếu Bà cần thêm thông tin, xin Bà vui lòng cho tôi biết qua email này hoặc số điện thoại 090-000-1234.\nRất mong được gặp Bà và trao đổi kỹ hơn về kế hoạch.\nTrân trọng,\nDaniel Brown\nTrưởng nhóm Dự án, Công ty Maple Green'
  },
  qua: {
    bieu: '✉️', ten: 'Thư tay ngày xưa',
    dong: [
      { chu: 'Ngày xưa, người Việt viết thư tay bằng lời lẽ rất trân trọng.' },
      { chu: 'Thư gửi ông bà, thầy cô thường mở đầu bằng “Kính thưa” và kết bằng “Kính thư”.' },
      { chu: 'Kính thư.', noi: true }
    ]
  },
  tiep: { href: '../cv-b5-02/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
