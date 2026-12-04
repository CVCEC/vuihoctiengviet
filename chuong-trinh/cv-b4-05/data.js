/* Chương trình CVCEC · Bậc 4 · Bài 5 (cv-b4-05) – theo khung CVCEC duyệt 30-11-2026, soạn Đợt G (03-12-2026).
   Chủ điểm: xa-hoi (bản tin ngắn). Ngữ pháp vui: nói gián tiếp – bảo, nói rằng, cho biết (np-b4-gian-tiep).
   Bản tin, tên người, tên cơ quan trong bài là giả, do CVCEC tự soạn (không chép báo, đài). Bộ máy: chuong-trinh/cv.js.
   Bậc 4: tiếng Anh chỉ cho hướng dẫn, gợi ý và từ khó (nút EN). Nhiệm vụ: Nói (bài lẻ) – kể lại bản tin bằng lời gián tiếp.
   Bài tiếp: cv-b4-06. */
const BAI_HOC = {
  ma: 'cv-b4-05', bac: 4, so: 5, chuDiem: 'xa-hoi', nutEn: true,
  nhan: { vi: 'Chương trình CVCEC · Bậc 4 · Bài 5', en: 'CVCEC Programme · Level 4 · Lesson 5' },
  ten: 'Bản tin ngắn', tenEn: 'Short news reports',
  // đối chiếu B4 · Nghe 1, B4 · Nói 1
  mucTieu: { chu: 'Hôm nay tôi học: nghe bản tin và kể lại lời người khác.', en: 'Today’s lesson: listening to a news report and reporting what other people said.' },
  kyNang: ['nghe', 'noi', 'doc'],
  mau: {
    hinhDong: ['Chị Lan', 'nói rằng', 'chị ấy', 'sẽ đến muộn.'],
    congThuc: [
      { chu: { vi: 'người nói', en: 'speaker' } },
      { chu: 'bảo / nói rằng / cho biết', nhan: true },
      { chu: { vi: 'nội dung (đổi ngôi)', en: 'content (change the person)' } }
    ],
    cau: [
      { chu: 'Chị Lan nói: “Tôi mệt.” Kể lại: Chị Lan nói rằng chị ấy mệt.', en: 'Direct → indirect: “tôi” becomes “chị ấy”.' },
      { chu: 'Bác sĩ bảo tôi nên nghỉ ngơi vài ngày.', en: 'The doctor told me I should rest for a few days.' },
      { chu: 'Ông Nam cho biết công ty sẽ mở thêm chi nhánh.', en: 'Mr Nam said the company would open another branch.' }
    ],
    tuMoi: [
      { chu: 'bản tin', nhan: { vi: 'tin tức đọc trên đài, ti vi', en: 'news report' }, en: 'bản tin = news report · cho biết = said, reported · phát biểu = state, speak publicly · theo = according to · dự báo = forecast' },
      { chu: 'cho biết', nhan: { vi: 'nói ra một thông tin', en: 'said, reported' } },
      { chu: 'phát biểu', nhan: { vi: 'nói ý kiến trước nhiều người', en: 'state, speak publicly' } },
      { chu: 'theo', nhan: { vi: 'tin này của ai, từ đâu', en: 'according to' } },
      { chu: 'dự báo', nhan: { vi: 'nói trước điều sắp xảy ra', en: 'forecast' } }
    ],
    ghiNho: { vi: 'Trực tiếp: Anh Nam nói: “Tôi sẽ đi.” → Gián tiếp: Anh Nam nói (rằng) anh ấy sẽ đi. Đổi “tôi” thành “anh ấy / chị ấy”; kể lại sau đó thì “hôm nay” thành “hôm đó”. “bảo” dùng khi nói với ai: Mẹ bảo tôi…; câu hỏi dùng “hỏi”.', en: 'Direct: Anh Nam nói: “Tôi sẽ đi.” → Indirect: Anh Nam nói (rằng) anh ấy sẽ đi. Change “tôi” to “anh ấy / chị ấy”; reported later, “hôm nay” becomes “hôm đó”. Use “bảo” for telling someone; use “hỏi” for questions.' }
  },
  troChoi: [
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Chị Hoa nói: “Tôi bận.” Kể lại: Chị Hoa nói rằng', sau: 'bận.', chon: ['tôi', 'chị ấy', 'bạn'], dung: 1,
          goiY: [
            { vi: 'Kể lại lời người khác thì đổi “tôi” thành “chị ấy”.', en: 'When reporting, “tôi” becomes “chị ấy”.' }, null,
            { vi: 'Người bận là chị Hoa: “chị ấy”.', en: 'The busy person is Hoa: “chị ấy”.' }
          ] },
        { truoc: 'Mẹ', sau: 'tôi mặc áo ấm vì trời lạnh.', chon: ['bảo', 'cho biết', 'phát biểu'], dung: 0,
          goiY: [ null,
            { vi: '“cho biết” dùng cho thông tin, tin tức; đây là lời dặn với “tôi”: “bảo”.', en: '“cho biết” is for information; this is advice to “tôi”: “bảo”.' },
            { vi: '“phát biểu” là nói trước nhiều người; mẹ dặn con: “bảo”.', en: '“phát biểu” is speaking publicly; a mother telling her child: “bảo”.' }
          ] },
        { truoc: 'Theo bản tin, Sở Giao thông', sau: 'cây cầu sẽ đóng cửa hai ngày để sửa chữa.', chon: ['hỏi', 'bảo', 'cho biết'], dung: 2,
          goiY: [
            { vi: 'Đây không phải câu hỏi: “cho biết”.', en: 'It isn’t a question: “cho biết”.' },
            { vi: 'Thông tin chính thức trong bản tin: “cho biết”.', en: 'Official information in a news report: “cho biết”.' }, null
          ] },
        { bieu: '🗓️', boiCanh: { vi: 'Một tuần sau, bạn kể lại.', en: 'A week later, you report it.' },
          truoc: 'Anh Minh nói: “Hôm nay tôi nghỉ.” Kể lại: Anh Minh nói hôm', sau: 'anh ấy nghỉ.', chon: ['nay', 'đó', 'qua'], dung: 1,
          goiY: [
            { vi: 'Kể lại sau một tuần thì “hôm nay” đổi thành “hôm đó”.', en: 'Reported a week later, “hôm nay” becomes “hôm đó”.' }, null,
            { vi: 'Không phải hôm qua: “hôm nay” → “hôm đó”.', en: 'Not yesterday: “hôm nay” → “hôm đó”.' }
          ] },
        { truoc: 'Cô giáo', sau: 'chúng tôi đã làm bài tập chưa.', chon: ['hỏi', 'bảo', 'cho biết'], dung: 0,
          goiY: [ null,
            { vi: 'Có “… chưa” ở cuối: đây là câu hỏi, dùng “hỏi”.', en: '“… chưa” at the end: it’s a question, use “hỏi”.' },
            { vi: 'Có “… chưa” ở cuối: đây là câu hỏi, dùng “hỏi”.', en: '“… chưa” at the end: it’s a question, use “hỏi”.' }
          ] },
        { truoc: 'Bà giám đốc phát biểu', sau: 'năm nay công ty tuyển thêm năm mươi người.', chon: ['nhưng', 'rằng', 'vì'], dung: 1,
          goiY: [
            { vi: '“rằng” dẫn ra nội dung lời nói.', en: '“rằng” introduces what was said.' }, null,
            { vi: '“rằng” dẫn ra nội dung lời nói, không phải lý do.', en: '“rằng” introduces what was said, not a reason.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: ng (người nói), dt (từ dẫn lời), nn (người nghe), nd (nội dung), nd2 (phần cuối nội dung), th (Theo…), tg (thời gian)
      luot: [
        { manh: [['Chị Lan', 'ng'], ['nói rằng', 'dt'], ['chị ấy', 'nd'], ['sắp chuyển nhà.', 'nd2']], tron: [2, 0, 3, 1] },
        { manh: [['Bác sĩ', 'ng'], ['bảo', 'dt'], ['tôi', 'nn'], ['nên uống nhiều nước.', 'nd2']], tron: [3, 1, 0, 2] },
        { manh: [['Cảnh sát', 'ng'], ['cho biết', 'dt'], ['vụ va chạm', 'nd'], ['không có ai bị thương.', 'nd2']], tron: [1, 3, 2, 0] },
        { manh: [['Anh ấy', 'ng'], ['hỏi', 'dt'], ['tôi', 'nn'], ['có rảnh không.', 'nd2']], tron: [3, 2, 0, 1] },
        { manh: [['Theo bản tin,', 'th'], ['ngày mai', 'tg'], ['trời', 'nd'], ['sẽ mưa to.', 'nd2']], tron: [2, 3, 1, 0] },
        { manh: [['Bà', 'ng'], ['dặn', 'dt'], ['cháu', 'nn'], ['về nhà trước bảy giờ.', 'nd2']], tron: [2, 0, 3, 1] }
      ],
      goiY: {
        'th>tg': { vi: 'Câu bắt đầu bằng nguồn tin: “Theo bản tin,”.', en: 'Start with the source: “Theo bản tin,”.' },
        'th>nd': { vi: 'Câu bắt đầu bằng nguồn tin: “Theo bản tin,”.', en: 'Start with the source: “Theo bản tin,”.' },
        'th>nd2': { vi: 'Câu bắt đầu bằng nguồn tin: “Theo bản tin,”.', en: 'Start with the source: “Theo bản tin,”.' },
        'tg>nd': { vi: 'Nói thời gian “ngày mai” trước.', en: 'Say the time “ngày mai” first.' },
        'tg>nd2': { vi: 'Nói thời gian “ngày mai” trước.', en: 'Say the time “ngày mai” first.' },
        '>dt': { vi: 'Từ dẫn lời (bảo, nói rằng, cho biết, hỏi, dặn) đứng ngay sau người nói.', en: 'The reporting verb comes right after the speaker.' },
        '>nn': { vi: 'Người nghe đứng sau “bảo / hỏi / dặn”.', en: 'The listener comes after “bảo / hỏi / dặn”.' },
        '>nd': { vi: 'Nội dung lời nói đứng sau từ dẫn lời.', en: 'What was said comes after the reporting verb.' },
        '>nd2': { vi: 'Phần cuối của nội dung đứng cuối câu.', en: 'The rest of the content goes at the end.' },
        'khac': { vi: 'Xem lại thứ tự: người nói – từ dẫn lời – nội dung.', en: 'Check the order: speaker – reporting verb – content.' }
      } },
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe tin, chọn chủ đề.', en: 'Listen, pick the topic.' },
      luot: [
        { chu: 'Sáng nay, một trận mưa lớn làm nhiều tuyến phố ngập sâu.', tu: 'thời tiết', dung: 0, tranh: [
          { bieu: '🌧️', ten: 'thời tiết' },
          { bieu: '⚽', ten: 'thể thao', loi: 'nghia', goiY: { vi: 'Nghe lại: “mưa lớn, ngập sâu”.', en: 'Listen again: heavy rain, flooding.' } },
          { bieu: '🚧', ten: 'giao thông', loi: 'nghia', goiY: { vi: 'Nghe lại: “mưa lớn” – tin về thời tiết.', en: 'Listen again: heavy rain – a weather story.' } }
        ] },
        { chu: 'Đội bóng đá nữ của thành phố vừa thắng trận chung kết.', tu: 'thể thao', dung: 1, tranh: [
          { bieu: '🌧️', ten: 'thời tiết', loi: 'nghia', goiY: { vi: 'Nghe lại: “đội bóng đá … thắng”.', en: 'Listen again: a football team won.' } },
          { bieu: '⚽', ten: 'thể thao' },
          { bieu: '🌸', ten: 'lễ hội', loi: 'nghia', goiY: { vi: 'Nghe lại: “đội bóng đá … thắng”.', en: 'Listen again: a football team won.' } }
        ] },
        { chu: 'Từ thứ hai tới, một cây cầu ở trung tâm cấm xe máy để sửa chữa.', tu: 'giao thông', dung: 2, tranh: [
          { bieu: '🛒', ten: 'giá cả', loi: 'nghia', goiY: { vi: 'Nghe lại: “cây cầu … cấm xe máy”.', en: 'Listen again: a bridge closed to motorbikes.' } },
          { bieu: '⚽', ten: 'thể thao', loi: 'nghia', goiY: { vi: 'Nghe lại: “cây cầu … cấm xe máy”.', en: 'Listen again: a bridge closed to motorbikes.' } },
          { bieu: '🚧', ten: 'giao thông' }
        ] },
        { chu: 'Hội hoa xuân sẽ mở cửa miễn phí trong năm ngày trước Tết.', tu: 'lễ hội', dung: 0, tranh: [
          { bieu: '🌸', ten: 'lễ hội' },
          { bieu: '💊', ten: 'sức khoẻ', loi: 'nghia', goiY: { vi: 'Nghe lại: “hội hoa xuân”.', en: 'Listen again: a spring flower fair.' } },
          { bieu: '🛒', ten: 'giá cả', loi: 'nghia', goiY: { vi: 'Nghe lại: “hội hoa xuân … miễn phí”.', en: 'Listen again: a free spring flower fair.' } }
        ] },
        { chu: 'Bệnh viện khuyên người dân tiêm phòng cúm trước mùa đông.', tu: 'sức khoẻ', dung: 1, tranh: [
          { bieu: '🌸', ten: 'lễ hội', loi: 'nghia', goiY: { vi: 'Nghe lại: “bệnh viện … tiêm phòng cúm”.', en: 'Listen again: hospital, flu jab.' } },
          { bieu: '💊', ten: 'sức khoẻ' },
          { bieu: '🌧️', ten: 'thời tiết', loi: 'nghia', goiY: { vi: 'Nghe lại: “bệnh viện … tiêm phòng cúm”.', en: 'Listen again: hospital, flu jab.' } }
        ] },
        { chu: 'Giá rau ở các chợ tăng mạnh sau đợt rét.', tu: 'giá cả', dung: 2, tranh: [
          { bieu: '💊', ten: 'sức khoẻ', loi: 'nghia', goiY: { vi: 'Nghe lại: “giá rau … tăng”.', en: 'Listen again: vegetable prices rose.' } },
          { bieu: '🚧', ten: 'giao thông', loi: 'nghia', goiY: { vi: 'Nghe lại: “giá rau … tăng”.', en: 'Listen again: vegetable prices rose.' } },
          { bieu: '🛒', ten: 'giá cả' }
        ] }
      ] }
  ],
  doanNghe: {
    bieu: '📻', kieu: { vi: 'Bản tin trên đài', en: 'Radio news' },
    tinhHuong: { vi: 'Bản tin buổi sáng của đài phát thanh thành phố (tin, tên người là giả). Nhớ: ai – làm gì – ở đâu – khi nào.', en: 'The city radio’s morning news (stories and names are made up). Note who – what – where – when.' },
    cau: [
      'Kính chào quý vị và các bạn, sau đây là bản tin buổi sáng.',
      'Tin thứ nhất: Sở Giao thông thành phố cho biết, từ ngày mười lăm tháng này, đường Hoa Sữa sẽ trở thành phố đi bộ vào tối thứ bảy và Chủ nhật.',
      'Ông Trần Văn Hùng, phó giám đốc Sở, nói rằng việc này nhằm giảm tắc đường và tạo thêm chỗ vui chơi cho người dân.',
      'Người đi xe máy được khuyên gửi xe ở các bãi gửi xe gần chợ.',
      'Tin thứ hai: Trung tâm dự báo thời tiết cho biết, một đợt không khí lạnh sẽ đến vào cuối tuần.',
      'Nhiệt độ có thể xuống dưới mười hai độ, trời có mưa phùn.',
      'Các bác sĩ khuyên người cao tuổi và trẻ nhỏ nên mặc ấm, hạn chế ra ngoài vào sáng sớm.',
      'Tin thứ ba: Thư viện thành phố vừa mở thêm một phòng đọc dành cho người nước ngoài học tiếng Việt.',
      'Bà Lê Thu Hà, giám đốc thư viện, cho biết phòng đọc có hơn hai nghìn đầu sách, mở cửa miễn phí từ thứ hai đến thứ bảy.',
      'Bà nói rằng thư viện mong có thêm tình nguyện viên đến đọc truyện cùng người học vào chiều thứ bảy.',
      'Người muốn làm tình nguyện viên có thể đăng ký trên trang tin của thư viện.',
      'Bản tin xin tạm dừng ở đây. Chúc quý vị một ngày tốt lành.'
    ],
    hoi: [
      { hoi: 'Theo bản tin, đường Hoa Sữa sẽ thay đổi thế nào?', chon: ['Thành phố đi bộ vào cuối tuần', 'Đóng cửa để sửa chữa', 'Cấm ô tô cả tuần'], dung: 0 },
      { hoi: 'Ông Hùng nói rằng việc này nhằm mục đích gì?', chon: ['Thu thêm tiền gửi xe', 'Giảm tắc đường, có thêm chỗ vui chơi', 'Đón khách du lịch'], dung: 1 },
      { hoi: 'Các bác sĩ khuyên ai nên mặc ấm?', chon: ['Người đi xe máy', 'Học sinh', 'Người cao tuổi và trẻ nhỏ'], dung: 2 },
      { hoi: 'Bà Hà cho biết thư viện mong điều gì?', chon: ['Có thêm tình nguyện viên đọc truyện cùng người học', 'Người học mua thêm sách', 'Có tiền sửa lại thư viện'], dung: 0 }
    ]
  },
  nhiemVu: {
    loai: 'noi',
    tinhHuong: { vi: 'Đồng nghiệp của bạn chưa nghe bản tin sáng nay. Hãy kể lại cho họ ba tin bằng lời gián tiếp.', en: 'Your colleague missed this morning’s news. Tell them the three stories using reported speech.' },
    y: [
      { vi: 'Ai cho biết, ai nói gì (cho biết, nói rằng).', en: 'Who reported what, who said what (cho biết, nói rằng).' },
      { vi: 'Kể lại một lời khuyên (khuyên, bảo).', en: 'Pass on one piece of advice (khuyên, bảo).' },
      { vi: 'Đổi ngôi và thời gian cho đúng.', en: 'Change the person and time words correctly.' }
    ],
    cauTruc: { vi: 'Theo … · … cho biết … · … nói rằng … · … khuyên …', en: 'Theo … · … cho biết … · … nói rằng … · … khuyên …' },
    mau: [
      'Sáng nay tôi nghe đài, có mấy tin đáng chú ý.',
      'Sở Giao thông cho biết đường Hoa Sữa sẽ trở thành phố đi bộ vào cuối tuần.',
      'Ông phó giám đốc Sở nói rằng việc này giúp giảm tắc đường.',
      'Theo dự báo, cuối tuần trời sẽ lạnh, các bác sĩ khuyên người già và trẻ nhỏ mặc ấm.',
      'Ngoài ra, thư viện thành phố cho biết họ vừa mở phòng đọc miễn phí cho người học tiếng Việt.'
    ]
  },
  qua: {
    bieu: '📢', ten: 'Loa phường',
    dong: [
      { chu: 'Ở nhiều khu phố Việt Nam, sáng sớm hay chiều tối từng có loa phường đọc thông báo.', en: 'In many Vietnamese neighbourhoods, a ward loudspeaker used to read announcements early in the morning or in the evening.' },
      { chu: 'Lịch tiêm phòng, dọn vệ sinh, mất điện, mất nước… cả phố đều nghe thấy.', en: 'Vaccination days, clean-ups, power or water cuts… the whole street could hear.' },
      { chu: 'Thông báo, thông báo: sáng Chủ nhật, mời bà con ra dọn vệ sinh ngõ xóm.', en: 'Announcement: on Sunday morning, everyone is invited to help clean up the lane.', noi: true }
    ]
  },
  tiep: { href: '../cv-b4-06/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
