/* Chương trình CVCEC · Bậc 5 · Bài 4 (cv-b5-04) – theo khung CVCEC duyệt 30-11-2026, soạn Đợt G (03-12-2026).
   Chủ điểm: lich-su (những mốc lịch sử Việt Nam). Ngữ pháp vui: bị động trang trọng (được xây dựng vào…, do… khởi công).
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách). Chỉ dùng mốc được công nhận rộng rãi, thời trung đại
   và di sản; tránh nội dung chính trị gây tranh cãi.
   Bậc 5: hướng dẫn chỉ bằng tiếng Việt (VN); tiếng Anh chỉ ở nhãn nút, phản hồi và câu mục tiêu. Bộ máy: chuong-trinh/cv.js. */
const VN = s => ({ vi: s, en: s });
const BAI_HOC = {
  ma: 'cv-b5-04', bac: 5, so: 4, chuDiem: 'lich-su',
  nhan: { vi: 'Chương trình CVCEC · Bậc 5 · Bài 4', en: 'CVCEC Programme · Level 5 · Lesson 4' },
  ten: 'Những mốc lịch sử Việt Nam', tenEn: 'Milestones in Vietnamese history',
  mucTieu: { chu: 'Hôm nay tôi học: đọc, tóm tắt bài giới thiệu lịch sử và thuyết minh ngắn về một mốc lịch sử.', en: 'Today’s lesson: reading and summarising a history text, and giving a short talk about a historical milestone.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Văn Miếu', 'được xây dựng', 'vào', 'năm 1070.'],
    congThuc: [
      { chu: VN('công trình, sự kiện') },
      { chu: 'được / do … + động từ', nhan: true },
      { chu: 'vào năm', nhan: true },
      { chu: VN('mốc thời gian') }
    ],
    cau: [
      { chu: 'Văn Miếu được xây dựng vào năm 1070, dưới triều Lý.' },
      { chu: 'Kinh thành Huế do vua Gia Long cho khởi công năm 1805.' },
      { chu: 'Năm 2010, Hoàng thành Thăng Long được UNESCO công nhận là Di sản Văn hoá Thế giới.' }
    ],
    tuMoi: [
      { chu: 'triều', nhan: VN('thời gian một dòng vua trị vì: triều Lý, triều Nguyễn') },
      { chu: 'khởi công', nhan: VN('bắt đầu xây dựng') },
      { chu: 'kinh đô', nhan: VN('thành phố nơi vua đóng đô') },
      { chu: 'được … công nhận', nhan: VN('bị động trang trọng, dùng trong văn bản') }
    ]
  },
  troChoi: [
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: VN('Nghe, chọn năm đúng.'),
      luot: [
        { chu: 'Lý Thái Tổ ban Chiếu dời đô, chuyển kinh đô từ Hoa Lư về Thăng Long.', tu: 'năm 1010', dung: 0, tranh: [
          { bieu: '🏯', ten: 'năm 1010' },
          { bieu: '🌊', ten: 'năm 938', loi: 'nghia', goiY: { vi: 'Chiếu dời đô gắn với tên Thăng Long, năm 1010.', en: 'The edict moving the capital to Thăng Long dates from 1010.' } },
          { bieu: '👑', ten: 'năm 1802', loi: 'nghia', goiY: { vi: 'Năm 1802 là năm vua Gia Long lên ngôi.', en: '1802 is when Emperor Gia Long took the throne.' } }
        ] },
        { chu: 'Ngô Quyền đánh thắng quân Nam Hán trên sông Bạch Đằng.', tu: 'năm 938', dung: 2, tranh: [
          { bieu: '🏯', ten: 'năm 1010', loi: 'nghia', goiY: { vi: 'Trận Bạch Đằng của Ngô Quyền diễn ra năm 938.', en: 'Ngô Quyền’s Bạch Đằng battle was in 938.' } },
          { bieu: '📜', ten: 'năm 1428', loi: 'nghia', goiY: { vi: 'Trận Bạch Đằng của Ngô Quyền diễn ra năm 938.', en: 'Ngô Quyền’s Bạch Đằng battle was in 938.' } },
          { bieu: '🌊', ten: 'năm 938' }
        ] },
        { chu: 'Văn Miếu được xây dựng ở kinh thành Thăng Long, dưới triều vua Lý Thánh Tông.', tu: 'năm 1070', dung: 1, tranh: [
          { bieu: '🌉', ten: 'năm 1902', loi: 'nghia', goiY: { vi: 'Văn Miếu ra đời dưới triều Lý, thế kỷ 11.', en: 'The Temple of Literature dates from the Lý dynasty, 11th century.' } },
          { bieu: '📚', ten: 'năm 1070' },
          { bieu: '🐘', ten: 'năm 40', loi: 'nghia', goiY: { vi: 'Văn Miếu ra đời dưới triều Lý, thế kỷ 11.', en: 'The Temple of Literature dates from the Lý dynasty, 11th century.' } }
        ] },
        { chu: 'Hai Bà Trưng đứng lên khởi nghĩa, được nhân dân khắp nơi hưởng ứng.', tu: 'năm 40', dung: 0, tranh: [
          { bieu: '🐘', ten: 'năm 40' },
          { bieu: '📚', ten: 'năm 1070', loi: 'nghia', goiY: { vi: 'Khởi nghĩa Hai Bà Trưng là mốc rất xa xưa: năm 40.', en: 'The Trưng Sisters’ uprising is very early: the year 40.' } },
          { bieu: '👑', ten: 'năm 1802', loi: 'nghia', goiY: { vi: 'Khởi nghĩa Hai Bà Trưng là mốc rất xa xưa: năm 40.', en: 'The Trưng Sisters’ uprising is very early: the year 40.' } }
        ] },
        { chu: 'Lê Lợi lên ngôi, Nguyễn Trãi viết “Bình Ngô đại cáo”.', tu: 'năm 1428', dung: 2, tranh: [
          { bieu: '🌊', ten: 'năm 938', loi: 'nghia', goiY: { vi: '“Bình Ngô đại cáo” ra đời năm 1428.', en: '“Bình Ngô đại cáo” was written in 1428.' } },
          { bieu: '🏯', ten: 'năm 1010', loi: 'nghia', goiY: { vi: '“Bình Ngô đại cáo” ra đời năm 1428.', en: '“Bình Ngô đại cáo” was written in 1428.' } },
          { bieu: '📜', ten: 'năm 1428' }
        ] },
        { chu: 'Vua Gia Long lên ngôi, đóng đô ở Phú Xuân, tức Huế ngày nay.', tu: 'năm 1802', dung: 1, tranh: [
          { bieu: '📜', ten: 'năm 1428', loi: 'nghia', goiY: { vi: 'Triều Nguyễn bắt đầu năm 1802.', en: 'The Nguyễn dynasty began in 1802.' } },
          { bieu: '👑', ten: 'năm 1802' },
          { bieu: '🌉', ten: 'năm 1902', loi: 'nghia', goiY: { vi: 'Triều Nguyễn bắt đầu năm 1802.', en: 'The Nguyễn dynasty began in 1802.' } }
        ] },
        { chu: 'Cầu Long Biên được hoàn thành, bắc qua sông Hồng ở Hà Nội.', tu: 'năm 1902', dung: 0, tranh: [
          { bieu: '🌉', ten: 'năm 1902' },
          { bieu: '👑', ten: 'năm 1802', loi: 'nghia', goiY: { vi: 'Cầu Long Biên khởi công năm 1898, hoàn thành năm 1902.', en: 'Long Biên Bridge was begun in 1898 and finished in 1902.' } },
          { bieu: '📚', ten: 'năm 1070', loi: 'nghia', goiY: { vi: 'Cầu Long Biên khởi công năm 1898, hoàn thành năm 1902.', en: 'Long Biên Bridge was begun in 1898 and finished in 1902.' } }
        ] }
      ] },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: VN('Chọn từ bị động đúng.'),
      luot: [
        { truoc: 'Văn Miếu', sau: 'xây dựng vào năm 1070.', chon: ['được', 'bị', 'do'], dung: 0,
          goiY: [ null,
            { vi: '“bị” dùng cho việc không mong muốn.', en: '“bị” is for unwanted events.' },
            { vi: '“do” đứng trước người làm: “do vua… xây dựng”.', en: '“do” comes before the doer: “do vua… xây dựng”.' }
          ] },
        { truoc: 'Kinh thành Huế', sau: 'vua Gia Long cho khởi công năm 1805.', chon: ['bị', 'do', 'được'], dung: 1, cungDung: [2],
          ghiChu: { vi: 'Cả “do” và “được” đều dùng được; “do” nhấn vào người làm.', en: 'Both “do” and “được” work; “do” stresses who did it.' },
          goiY: [
            { vi: '“bị” dùng cho việc không mong muốn.', en: '“bị” is for unwanted events.' }, null, null
          ] },
        { truoc: 'Năm 1010, kinh đô', sau: 'dời từ Hoa Lư về Thăng Long.', chon: ['bị', 'được', 'do'], dung: 1,
          goiY: [
            { vi: 'Dời đô là việc có chủ ý, mang ý tích cực: dùng “được”.', en: 'Moving the capital was intended and positive: use “được”.' }, null,
            { vi: 'Sau “do” phải có người làm.', en: '“do” must be followed by the doer.' }
          ] },
        { truoc: 'Nhiều bản khắc gỗ quý đã', sau: 'hư hại vì chiến tranh và thời tiết.', chon: ['bị', 'được', 'do'], dung: 0,
          goiY: [ null,
            { vi: 'Hư hại là việc không mong muốn: dùng “bị”.', en: 'Damage is unwanted: use “bị”.' },
            { vi: 'Hư hại là việc không mong muốn: dùng “bị”.', en: 'Damage is unwanted: use “bị”.' }
          ] },
        { truoc: 'Cầu Long Biên', sau: 'khởi công năm 1898 và hoàn thành năm 1902.', chon: ['đến cả', 'bị', 'được'], dung: 2,
          goiY: [
            { vi: '“đến cả” dùng để nhấn mạnh, không phải bị động.', en: '“đến cả” is for emphasis, not the passive.' },
            { vi: 'Xây cầu không phải việc xấu: dùng “được”.', en: 'Building a bridge is not bad: use “được”.' }, null
          ] },
        { truoc: '82 tấm bia tiến sĩ ở Văn Miếu', sau: 'UNESCO ghi danh là Di sản tư liệu thế giới.', chon: ['được', 'do', 'bị'], dung: 0,
          goiY: [ null,
            { vi: 'Được ghi danh là việc vinh dự: “được UNESCO ghi danh”.', en: 'Being inscribed is an honour: “được UNESCO ghi danh”.' },
            { vi: 'Được ghi danh là việc vinh dự, không dùng “bị”.', en: 'Being inscribed is an honour; do not use “bị”.' }
          ] },
        { truoc: 'Bài “Bình Ngô đại cáo”', sau: 'Nguyễn Trãi viết năm 1428.', chon: ['bị', 'đã', 'do'], dung: 2,
          goiY: [
            { vi: 'Viết một áng văn không phải việc xấu.', en: 'Writing a great text is not something bad.' },
            { vi: 'Cần từ đứng trước người viết: “do Nguyễn Trãi viết”.', en: 'You need a word before the author: “do Nguyễn Trãi viết”.' }, null
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: VN('Xếp thành câu thuyết minh.'),
      // vai: chu (công trình, sự kiện), bd (được/bị + động từ), tg (thời gian), so (năm), do (do), ng (người làm), dt, bo, noi (nơi chốn), trieu
      luot: [
        { manh: [['Văn Miếu', 'chu'], ['được xây dựng', 'bd'], ['vào năm', 'tg'], ['1070.', 'so']], tron: [2, 0, 3, 1] },
        { manh: [['Kinh thành Huế', 'chu'], ['do', 'do'], ['vua Gia Long', 'ng'], ['cho khởi công', 'dt'], ['năm 1805.', 'tg']], tron: [3, 0, 4, 2, 1] },
        { manh: [['Năm 1010,', 'tg'], ['kinh đô', 'chu'], ['được dời', 'bd'], ['về Thăng Long.', 'noi']], tron: [2, 3, 1, 0] },
        { manh: [['Khoa thi đầu tiên', 'chu'], ['được tổ chức', 'bd'], ['vào năm', 'tg'], ['1075.', 'so']], tron: [3, 1, 0, 2] },
        { manh: [['Hoàng thành Thăng Long', 'chu'], ['được UNESCO', 'bd'], ['công nhận', 'dt'], ['là di sản thế giới', 'bo'], ['năm 2010.', 'tg']], tron: [2, 4, 0, 3, 1] },
        { manh: [['Năm 938,', 'tg'], ['quân Nam Hán', 'chu'], ['bị đánh bại', 'bd'], ['trên sông Bạch Đằng.', 'noi']], tron: [3, 2, 0, 1] },
        { manh: [['Bia tiến sĩ', 'chu'], ['được dựng', 'bd'], ['từ năm 1484,', 'tg'], ['dưới triều Lê.', 'trieu']], tron: [3, 1, 2, 0] }
      ],
      goiY: {
        'chu>bd': { vi: 'Câu bắt đầu bằng công trình, sự kiện (chủ ngữ).', en: 'Start with the building or event (the subject).' },
        'bd>tg': { vi: '“được / bị + động từ” đứng ngay sau chủ ngữ.', en: '“được / bị + verb” comes right after the subject.' },
        'bd>noi': { vi: '“được / bị + động từ” đứng ngay sau chủ ngữ.', en: '“được / bị + verb” comes right after the subject.' },
        'tg>so': { vi: '“vào năm” đứng ngay trước con số.', en: '“vào năm” comes right before the number.' },
        'do>ng': { vi: '“do” đứng ngay trước người làm.', en: '“do” comes right before the doer.' },
        'ng>dt': { vi: 'Người làm trước, rồi đến việc làm.', en: 'The doer first, then the action.' },
        'tg>chu': { vi: 'Câu này mở đầu bằng thời gian, có dấu phẩy.', en: 'This sentence opens with the time, plus a comma.' },
        'dt>bo': { vi: '“công nhận” trước, rồi “là di sản…”.', en: '“công nhận” first, then “là di sản…”.' },
        'chu': { vi: 'Câu bắt đầu bằng chủ ngữ.', en: 'Start with the subject.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  doanNghe: {
    bieu: '📚', kieu: VN('Bài giới thiệu lịch sử'),
    tinhHuong: VN('Hướng dẫn viên giới thiệu Văn Miếu – Quốc Tử Giám ở Hà Nội. Nghe và chú ý các mốc thời gian.'),
    cau: [
      'Kính chào quý khách, hôm nay chúng ta đến thăm Văn Miếu – Quốc Tử Giám, một di tích nổi tiếng giữa lòng Hà Nội.',
      'Văn Miếu được xây dựng vào năm 1070, dưới triều vua Lý Thánh Tông.',
      'Sáu năm sau, tức năm 1076, Quốc Tử Giám được thành lập ngay bên cạnh.',
      'Quốc Tử Giám được xem là trường đại học đầu tiên của Việt Nam.',
      'Nơi đây gắn liền với truyền thống hiếu học, tôn sư trọng đạo của người Việt từ bao đời nay.',
      'Lúc đầu, trường chỉ dành cho con em nhà vua và các quan, sau đó mở rộng cho cả những người học giỏi trong dân gian.',
      'Trước đó một năm, vào năm 1075, khoa thi đầu tiên để chọn người tài đã được tổ chức.',
      'Quý khách hãy nhìn sang hai bên: đây là những tấm bia đá đặt trên lưng rùa.',
      'Trên mỗi tấm bia có khắc tên những người đỗ tiến sĩ trong một khoa thi.',
      'Những tấm bia đầu tiên được dựng từ năm 1484, dưới triều vua Lê Thánh Tông.',
      'Hiện nay còn tám mươi hai tấm bia, ghi lại các khoa thi trong hơn ba trăm năm.',
      'Những tấm bia này đã được UNESCO ghi danh là Di sản tư liệu thế giới.',
      'Ngày nay, Văn Miếu là nơi học sinh, sinh viên thường đến thăm trước mỗi kỳ thi quan trọng.',
      'Xin quý khách lưu ý: để bảo vệ di tích, du khách được đề nghị không chạm tay vào bia và không leo lên lưng rùa.',
      'Bây giờ, mời quý khách đi tiếp vào khu Khuê Văn Các, biểu tượng của Thủ đô Hà Nội.'
    ],
    hoi: [
      { hoi: 'Văn Miếu được xây dựng vào năm nào?', en: "In what year was the Temple of Literature built?", chon: ['Năm 1070', 'Năm 1076', 'Năm 1484'], dung: 0 },
      { hoi: 'Quốc Tử Giám được xem là gì?', en: "What is the Imperial Academy regarded as?", chon: ['Thư viện lớn nhất', 'Trường đại học đầu tiên của Việt Nam', 'Cung điện của nhà vua'], dung: 1 },
      { hoi: 'Trên các tấm bia đá có khắc gì?', en: "What is carved on the stone steles?", chon: ['Lời dạy của nhà vua', 'Bản đồ kinh thành', 'Tên những người đỗ tiến sĩ'], dung: 2 },
      { hoi: 'Du khách được đề nghị điều gì?', en: "What are visitors asked to do?", chon: ['Không chạm vào bia, không leo lên lưng rùa', 'Không chụp ảnh trong di tích', 'Đi theo nhóm nhỏ'], dung: 0 }
    ]
  },
  nhiemVu: {
    loai: 'noi',
    tinhHuong: VN('Bạn làm hướng dẫn viên tình nguyện. Thuyết minh khoảng 1–2 phút về một mốc lịch sử hoặc một công trình trong bài (Văn Miếu, Kinh thành Huế, cầu Long Biên…).'),
    y: [
      VN('Mốc gì, xảy ra hoặc được xây dựng khi nào, ở đâu.'),
      VN('Ai làm, ai cho xây dựng (dùng “do …”).'),
      VN('Ý nghĩa ngày nay; một lời dặn cho du khách.')
    ],
    cauTruc: VN('được + động từ + vào năm … · do … + động từ · được … công nhận là …'),
    mau: [
      'Kính chào quý khách, hôm nay tôi xin giới thiệu Kinh thành Huế.',
      'Kinh thành do vua Gia Long cho khởi công vào năm 1805 và được hoàn thành dưới triều vua Minh Mạng.',
      'Đây từng là trung tâm của triều Nguyễn trong hơn một trăm năm.',
      'Năm 1993, Quần thể di tích Cố đô Huế được UNESCO công nhận là Di sản Văn hoá Thế giới.',
      'Khi tham quan, quý khách được đề nghị giữ gìn vệ sinh và không viết, vẽ lên tường.'
    ]
  },
  qua: {
    bieu: '🏞️', ten: 'Đền Hùng – Giỗ Tổ Hùng Vương',
    dong: [
      { chu: 'Giỗ Tổ Hùng Vương được tổ chức vào ngày mùng 10 tháng Ba âm lịch ở Phú Thọ.' },
      { chu: 'Đây là dịp người Việt ở khắp nơi nhớ về cội nguồn dân tộc.' },
      { chu: 'Dù ai đi ngược về xuôi, nhớ ngày Giỗ Tổ mùng mười tháng Ba.', noi: true }
    ]
  },
  tiep: { href: '../cv-b5-05/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
