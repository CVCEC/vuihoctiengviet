/* Chương trình CVCEC · Bậc 5 · Bài 2 (cv-b5-02) – theo khung CVCEC duyệt 30-11-2026, soạn Đợt G (03-12-2026).
   Chủ điểm: cong-viec (phỏng vấn xin việc). Ngữ pháp vui: nhấn mạnh (chính, đến cả … cũng).
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách). Tên người, công ty trong bài đều là giả.
   Bậc 5: hướng dẫn chỉ bằng tiếng Việt (VN); tiếng Anh chỉ ở nhãn nút, phản hồi và câu mục tiêu. Bộ máy: chuong-trinh/cv.js. */
const VN = s => ({ vi: s, en: s });
const BAI_HOC = {
  ma: 'cv-b5-02', bac: 5, so: 2, chuDiem: 'cong-viec',
  nhan: { vi: 'Chương trình CVCEC · Bậc 5 · Bài 2', en: 'CVCEC Programme · Level 5 · Lesson 2' },
  ten: 'Phỏng vấn xin việc', tenEn: 'Job interviews',
  mucTieu: { chu: 'Hôm nay tôi học: giới thiệu bản thân khi phỏng vấn, nêu điểm mạnh kèm dẫn chứng.', en: 'Today’s lesson: presenting yourself in an interview, stressing your strengths with evidence.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Đây', 'chính là', 'điểm mạnh', 'của tôi.'],
    congThuc: [
      { chu: 'chính', nhan: true },
      { chu: VN('điều muốn nhấn mạnh') },
      { chu: 'đến cả … cũng', nhan: true },
      { chu: VN('điều bất ngờ') }
    ],
    noi: '·',
    cau: [
      { chu: 'Chính kinh nghiệm bán hàng đã dạy tôi cách lắng nghe khách.' },
      { chu: 'Đây chính là lý do tôi nộp đơn vào vị trí này.' },
      { chu: 'Đến cả những khách hàng khó tính nhất cũng hài lòng với nhóm tôi.' }
    ],
    tuMoi: [
      { chu: 'chính', nhan: VN('nhấn mạnh đúng người, đúng việc ấy, không phải ai khác') },
      { chu: 'đến cả … cũng', nhan: VN('nhấn mạnh điều bất ngờ, giống “ngay cả”') },
      { chu: 'thế mạnh', nhan: VN('điểm mạnh') },
      { chu: 'ứng viên', nhan: VN('người dự tuyển') }
    ]
  },
  troChoi: [
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: VN('Chọn từ nhấn mạnh đúng.'),
      luot: [
        { truoc: 'Tôi tin rằng', sau: 'ba năm làm ở khách sạn đã giúp tôi bình tĩnh trước áp lực.', chon: ['chính', 'đến cả', 'tuy'], dung: 0,
          goiY: [ null,
            { vi: '“đến cả” cần “cũng” ở sau.', en: '“đến cả” needs “cũng” later in the sentence.' },
            { vi: '“tuy” đi với “nhưng”, không dùng để nhấn mạnh.', en: '“tuy” pairs with “nhưng”; it does not add emphasis.' }
          ] },
        { truoc: 'Dự án rất gấp,', sau: 'trưởng phòng cũng phải làm thêm giờ.', chon: ['chính', 'vì', 'đến cả'], dung: 2,
          goiY: [
            { vi: 'Có “cũng” ở sau và một điều bất ngờ: dùng “đến cả”.', en: 'There is “cũng” and a surprise: use “đến cả”.' },
            { vi: '“vì” chỉ nguyên nhân, không nhấn mạnh.', en: '“vì” gives a reason; it does not emphasise.' }, null
          ] },
        { truoc: 'Đây', sau: 'lý do tôi muốn làm việc ở công ty này.', chon: ['đến cả', 'chính là', 'vẫn'], dung: 1,
          goiY: [
            { vi: '“đến cả” cần “cũng” ở sau.', en: '“đến cả” needs “cũng” later.' }, null,
            { vi: '“Đây vẫn lý do” không thành câu; cần “là”.', en: '“Đây vẫn lý do” is not a sentence; it needs “là”.' }
          ] },
        { truoc: 'Tôi học tiếng Việt rất chăm,', sau: 'khi đi du lịch tôi cũng mang theo sách ngữ pháp.', chon: ['nên', 'đến cả', 'chính'], dung: 1,
          goiY: [
            { vi: '“nên” chỉ kết quả; câu có “cũng” để nhấn mạnh: dùng “đến cả”.', en: '“nên” shows a result; with “cũng”, use “đến cả”.' }, null,
            { vi: 'Có “cũng” ở sau: dùng “đến cả”.', en: 'There is “cũng” later: use “đến cả”.' }
          ] },
        { bieu: '💼', boiCanh: VN('Người phỏng vấn hỏi: “Điểm mạnh của anh là gì?”'),
          truoc: 'Tôi nghĩ', sau: 'khả năng làm việc nhóm là thế mạnh lớn nhất của tôi.', chon: ['chính', 'dù', 'đến cả'], dung: 0,
          goiY: [ null,
            { vi: '“dù” đi với “vẫn”, nói điều trái ngược.', en: '“dù” pairs with “vẫn” for a contrast.' },
            { vi: 'Câu không có “cũng”: dùng “chính”.', en: 'No “cũng” here: use “chính”.' }
          ] },
        { truoc: 'Tôi muốn được gặp', sau: 'người phụ trách tuyển dụng để hỏi thêm.', chon: ['hơn', 'đến cả', 'chính'], dung: 2,
          goiY: [
            { vi: '“hơn” dùng để so sánh.', en: '“hơn” is for comparing.' },
            { vi: 'Câu không có “cũng”: dùng “chính” (đúng người ấy).', en: 'No “cũng”: use “chính” (that very person).' }, null
          ] },
        { truoc: 'Phần mềm này rất dễ dùng:', sau: 'ông bà tôi cũng tự cài đặt được.', chon: ['đến cả', 'chính', 'tuy'], dung: 0,
          goiY: [ null,
            { vi: 'Ông bà tự cài đặt là điều bất ngờ, có “cũng”: dùng “đến cả”.', en: 'Grandparents installing it is a surprise, with “cũng”: use “đến cả”.' },
            { vi: '“tuy” đi với “nhưng”.', en: '“tuy” pairs with “nhưng”.' }
          ] }
      ] },
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: VN('Nghe, chọn điểm mạnh được nói tới.'),
      luot: [
        { chu: 'Chính nhờ biết lắng nghe mà tôi giải quyết được nhiều bất đồng trong nhóm.', tu: 'làm việc nhóm', dung: 0, tranh: [
          { bieu: '🤝', ten: 'làm việc nhóm' },
          { bieu: '⏰', ten: 'đúng giờ', loi: 'nghia', goiY: { vi: '“bất đồng trong nhóm”: nói về làm việc cùng người khác.', en: '“disagreements in the team”: it is about working with others.' } },
          { bieu: '🌏', ten: 'ngoại ngữ', loi: 'nghia', goiY: { vi: '“bất đồng trong nhóm”: nói về làm việc cùng người khác.', en: '“disagreements in the team”: it is about working with others.' } }
        ] },
        { chu: 'Đến cả khi khách hàng nổi nóng, tôi vẫn giữ được bình tĩnh và mỉm cười.', tu: 'bình tĩnh', dung: 2, tranh: [
          { bieu: '💡', ten: 'sáng tạo', loi: 'nghia', goiY: { vi: 'Nghe lại: “vẫn giữ được bình tĩnh”.', en: 'Listen again: “vẫn giữ được bình tĩnh” (stay calm).' } },
          { bieu: '📊', ten: 'phân tích số liệu', loi: 'nghia', goiY: { vi: 'Nghe lại: “vẫn giữ được bình tĩnh”.', en: 'Listen again: “vẫn giữ được bình tĩnh” (stay calm).' } },
          { bieu: '🧘', ten: 'bình tĩnh' }
        ] },
        { chu: 'Tôi nói được tiếng Anh, tiếng Pháp và đang học tiếng Việt ở Bậc 5.', tu: 'ngoại ngữ', dung: 1, tranh: [
          { bieu: '🤝', ten: 'làm việc nhóm', loi: 'nghia', goiY: { vi: 'Câu nói về các thứ tiếng.', en: 'The sentence is about languages.' } },
          { bieu: '🌏', ten: 'ngoại ngữ' },
          { bieu: '⏰', ten: 'đúng giờ', loi: 'nghia', goiY: { vi: 'Câu nói về các thứ tiếng.', en: 'The sentence is about languages.' } }
        ] },
        { chu: 'Chính tôi là người đề xuất cách trưng bày mới, giúp doanh số tăng hai mươi phần trăm.', tu: 'sáng tạo', dung: 0, tranh: [
          { bieu: '💡', ten: 'sáng tạo' },
          { bieu: '🧘', ten: 'bình tĩnh', loi: 'nghia', goiY: { vi: '“đề xuất cách trưng bày mới”: một ý tưởng mới.', en: '“proposed a new display”: a new idea.' } },
          { bieu: '🌏', ten: 'ngoại ngữ', loi: 'nghia', goiY: { vi: '“đề xuất cách trưng bày mới”: một ý tưởng mới.', en: '“proposed a new display”: a new idea.' } }
        ] },
        { chu: 'Ba năm qua, tôi chưa đi làm muộn buổi nào, đến cả những ngày mưa bão.', tu: 'đúng giờ', dung: 2, tranh: [
          { bieu: '📊', ten: 'phân tích số liệu', loi: 'nghia', goiY: { vi: '“chưa đi làm muộn buổi nào”: nói về giờ giấc.', en: '“never late once”: it is about punctuality.' } },
          { bieu: '🤝', ten: 'làm việc nhóm', loi: 'nghia', goiY: { vi: '“chưa đi làm muộn buổi nào”: nói về giờ giấc.', en: '“never late once”: it is about punctuality.' } },
          { bieu: '⏰', ten: 'đúng giờ' }
        ] },
        { chu: 'Hằng tuần, tôi đọc bảng doanh thu và tìm ra nguyên nhân khi doanh thu giảm.', tu: 'phân tích số liệu', dung: 1, tranh: [
          { bieu: '🗣️', ten: 'giao tiếp', loi: 'nghia', goiY: { vi: '“đọc bảng doanh thu, tìm nguyên nhân”: làm việc với con số.', en: '“read the sales table, find causes”: working with numbers.' } },
          { bieu: '📊', ten: 'phân tích số liệu' },
          { bieu: '💡', ten: 'sáng tạo', loi: 'nghia', goiY: { vi: '“đọc bảng doanh thu, tìm nguyên nhân”: làm việc với con số.', en: '“read the sales table, find causes”: working with numbers.' } }
        ] },
        { chu: 'Tôi dễ bắt chuyện với người lạ, nên khách hàng mới thường tìm đến tôi.', tu: 'giao tiếp', dung: 0, tranh: [
          { bieu: '🗣️', ten: 'giao tiếp' },
          { bieu: '📊', ten: 'phân tích số liệu', loi: 'nghia', goiY: { vi: '“dễ bắt chuyện với người lạ”: nói về giao tiếp.', en: '“easy to chat with strangers”: it is about communication.' } },
          { bieu: '⏰', ten: 'đúng giờ', loi: 'nghia', goiY: { vi: '“dễ bắt chuyện với người lạ”: nói về giao tiếp.', en: '“easy to chat with strangers”: it is about communication.' } }
        ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: VN('Xếp thành câu trả lời phỏng vấn.'),
      // vai: nm (chính / đến cả), chu (chủ ngữ), dt (động từ), bo (điều được nhấn mạnh, bổ ngữ), kq (kết quả), cung (cũng), tg, la, tt
      luot: [
        { manh: [['Chính', 'nm'], ['kinh nghiệm này', 'bo'], ['đã giúp tôi', 'dt'], ['tự tin hơn.', 'kq']], tron: [2, 0, 3, 1] },
        { manh: [['Đây', 'chu'], ['chính là', 'nm'], ['lý do', 'bo'], ['tôi nộp đơn.', 'kq']], tron: [3, 1, 0, 2] },
        { manh: [['Đến cả', 'nm'], ['khách khó tính', 'bo'], ['cũng', 'cung'], ['hài lòng', 'dt'], ['với chúng tôi.', 'kq']], tron: [3, 0, 4, 2, 1] },
        { manh: [['Tôi', 'chu'], ['đã từng', 'tg'], ['quản lý', 'dt'], ['một nhóm', 'bo'], ['mười người.', 'kq']], tron: [4, 2, 0, 3, 1] },
        { manh: [['Thế mạnh', 'chu'], ['của tôi', 'bo2'], ['chính là', 'nm'], ['sự kiên nhẫn.', 'bo']], tron: [2, 3, 1, 0] },
        { manh: [['Đến cả', 'nm'], ['ngày nghỉ,', 'bo'], ['anh ấy', 'chu'], ['cũng', 'cung'], ['đọc tài liệu.', 'dt']], tron: [4, 2, 0, 3, 1] },
        { manh: [['Tôi', 'chu'], ['muốn', 'tt'], ['học hỏi', 'dt'], ['chính từ', 'nm'], ['những đồng nghiệp giỏi.', 'bo']], tron: [3, 4, 1, 0, 2] }
      ],
      goiY: {
        'nm>bo': { vi: '“Chính / Đến cả” đứng ngay trước điều được nhấn mạnh.', en: '“Chính / Đến cả” comes right before what is stressed.' },
        'nm>dt': { vi: '“Chính / Đến cả” đứng ngay trước điều được nhấn mạnh.', en: '“Chính / Đến cả” comes right before what is stressed.' },
        'nm>chu': { vi: '“Đến cả” mở đầu câu, trước điều bất ngờ.', en: '“Đến cả” opens the sentence, before the surprise.' },
        '>cung': { vi: '“cũng” đứng sau chủ ngữ, ngay trước động từ.', en: '“cũng” comes after the subject, right before the verb.' },
        'cung>dt': { vi: '“cũng” đứng ngay trước động từ.', en: '“cũng” comes right before the verb.' },
        'bo2>nm': { vi: '“của tôi” đi liền với “Thế mạnh”.', en: '“của tôi” goes right after “Thế mạnh”.' },
        'chu': { vi: 'Câu bắt đầu bằng chủ ngữ.', en: 'Start with the subject.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  doanNghe: {
    bieu: '💼', kieu: VN('Buổi phỏng vấn mẫu'),
    tinhHuong: VN('Chị Emma phỏng vấn vào vị trí điều phối viên ở một công ty du lịch. Nghe và chú ý câu hỏi mở.'),
    cau: [
      '– Chào chị Emma, mời chị ngồi. Trước hết, chị hãy giới thiệu đôi nét về bản thân.',
      '– Dạ, tôi tên là Emma, người Canada, đã sống và làm việc ở Đà Nẵng bốn năm.',
      'Tôi từng làm hướng dẫn viên cho một công ty lữ hành nhỏ, chuyên đón khách nói tiếng Anh và tiếng Pháp.',
      'Trước đó, tôi học ngành Quản trị du lịch ở Montréal và từng làm thêm ở một khách sạn.',
      '– Vì sao chị muốn chuyển sang vị trí điều phối viên ở công ty chúng tôi?',
      '– Chính những chuyến đi dài ngày đã giúp tôi hiểu rằng tôi thích lên kế hoạch hơn là đứng trước đoàn khách.',
      'Hơn nữa, công ty mình có nhiều tour về làng nghề, đây chính là mảng tôi say mê nhất.',
      '– Chị hãy kể về một lần chị gặp khó khăn trong công việc và cách chị giải quyết.',
      '– Năm ngoái, một cơn bão làm đường đèo bị sạt lở, đoàn khách hai mươi người bị kẹt ở Hội An.',
      'Tôi liên hệ ngay với khách sạn, đổi lịch tham quan và tổ chức một buổi học làm đèn lồng cho đoàn.',
      'Đến cả những vị khách khó tính nhất cũng viết thư cảm ơn công ty sau chuyến đi.',
      '– Theo chị, điểm nào chị cần cải thiện?',
      '– Tôi viết email tiếng Việt còn chậm, nên hiện tôi đang học một khoá viết thư trang trọng.',
      '– Chị có câu hỏi nào cho chúng tôi không?',
      '– Dạ có, tôi muốn biết nhân viên mới sẽ được đào tạo những gì trong tháng đầu tiên.',
      '– Cảm ơn chị. Chúng tôi sẽ liên hệ lại với chị trong vòng một tuần.'
    ],
    hoi: [
      { hoi: 'Câu nào là câu hỏi mở về kinh nghiệm?', en: "Which one is an open question about experience?", chon: ['Chị là người Canada phải không?', 'Chị hãy kể về một lần chị gặp khó khăn…', 'Chị sống ở Đà Nẵng mấy năm?'], dung: 1 },
      { hoi: 'Vì sao Emma muốn làm điều phối viên?', en: "Why does Emma want to be a coordinator?", chon: ['Vì lương cao hơn', 'Vì chị thích lên kế hoạch hơn là dẫn đoàn', 'Vì chị không thích đi xa'], dung: 1 },
      { hoi: 'Emma đã làm gì khi đoàn khách bị kẹt ở Hội An?', en: "What did Emma do when the tour group got stuck in Hội An?", chon: ['Đổi lịch và tổ chức buổi học làm đèn lồng', 'Đưa khách về Đà Nẵng ngay', 'Huỷ chuyến đi và hoàn tiền'], dung: 0 },
      { hoi: 'Emma nói chị cần cải thiện điều gì?', en: "What does Emma say she needs to improve?", chon: ['Nói tiếng Pháp', 'Lên kế hoạch tour', 'Viết email tiếng Việt'], dung: 2 }
    ]
  },
  nhiemVu: {
    loai: 'noi',
    tinhHuong: VN('Bạn đang phỏng vấn cho một công việc bạn muốn làm. Trả lời câu hỏi: “Anh / chị hãy giới thiệu về bản thân và cho biết vì sao chúng tôi nên chọn anh / chị.” Nói khoảng 1–2 phút.'),
    y: [
      VN('Giới thiệu ngắn: bạn là ai, đã làm gì, ở đâu.'),
      VN('Hai điểm mạnh, mỗi điểm có một dẫn chứng cụ thể (việc đã làm, con số).'),
      VN('Nhấn mạnh bằng “chính” và “đến cả … cũng”, rồi kết bằng mong muốn của bạn.')
    ],
    cauTruc: VN('chính + điều muốn nhấn mạnh · đến cả … cũng … · dẫn chứng: việc cụ thể, con số'),
    mau: [
      'Tôi tên là Daniel, đã làm kế toán ba năm ở một công ty xuất khẩu cà phê.',
      'Chính công việc này đã giúp tôi cẩn thận với từng con số.',
      'Năm ngoái, tôi phát hiện một lỗi trong báo cáo, giúp công ty tiết kiệm gần năm mươi triệu đồng.',
      'Đến cả những ngày cuối năm bận rộn nhất, tôi cũng chưa nộp báo cáo muộn lần nào.',
      'Tôi tin rằng sự cẩn thận và đúng hạn chính là điều vị trí này cần.'
    ]
  },
  qua: {
    bieu: '🏺', ten: 'Làng nghề',
    dong: [
      { chu: 'Việt Nam có nhiều làng nghề trăm năm tuổi: gốm Bát Tràng, lụa Vạn Phúc, nón lá Huế.' },
      { chu: 'Mỗi sản phẩm mang dấu ấn riêng của người thợ.' },
      { chu: 'Chính bàn tay người thợ làm nên tiếng tăm của làng nghề.', noi: true }
    ]
  },
  tiep: { href: '../cv-b5-03/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
