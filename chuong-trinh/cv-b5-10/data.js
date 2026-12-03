/* Chương trình CVCEC · Bậc 5 · Bài 10 (cv-b5-10) – theo khung CVCEC duyệt 30-11-2026, soạn Đợt G (03-12-2026).
   Chủ điểm: lich-su (bàn luận một vấn đề) · ôn tập Bậc 5. Ngữ pháp vui: ôn tổng hợp 6 điểm Bậc 5
   (thành ngữ trong câu · bị động trang trọng · văn viết và văn nói · tuy nhiên/do đó/mặt khác · xưng hô trang trọng · nhấn mạnh).
   Bài cuối Bậc 5: nút cuối về trang chủ (../../#cvcec). Bậc 5 tham chiếu Khung năng lực tiếng Việt, không phải chứng chỉ.
   Bậc 5: hướng dẫn chỉ bằng tiếng Việt (VN); tiếng Anh chỉ ở nhãn nút, phản hồi, câu mục tiêu và lời chúc cuối. Bộ máy: chuong-trinh/cv.js. */
const VN = s => ({ vi: s, en: s });
const BAI_HOC = {
  ma: 'cv-b5-10', bac: 5, so: 10, chuDiem: 'lich-su',
  nhan: { vi: 'Chương trình CVCEC · Bậc 5 · Bài 10 · Ôn tập', en: 'CVCEC Programme · Level 5 · Lesson 10 · Review' },
  ten: 'Bàn luận một vấn đề', tenEn: 'Discussing an issue',
  mucTieu: { chu: 'Tôi dùng tiếng Việt linh hoạt để bàn luận một vấn đề, có dẫn chứng và phản biện.', en: 'I can use Vietnamese flexibly to discuss an issue, with evidence and counter-arguments.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Kính thưa quý vị,', 'chính gia đình', 'là nơi giữ tiếng Việt.', 'Tuy nhiên, …'],
    congThuc: [
      { chu: VN('quan điểm') },
      { chu: VN('dẫn chứng') },
      { chu: VN('phản biện') },
      { chu: VN('đề xuất') }
    ],
    noi: '→',
    cau: [
      { chu: 'Kính thưa quý vị, theo tôi, chính gia đình là nơi đầu tiên giữ gìn tiếng Việt.' },
      { chu: 'Tuy nhiên, có ý kiến cho rằng nhà trường và cộng đồng cũng đóng vai trò quan trọng.' },
      { chu: 'Giữ tiếng cần thời gian và kiên nhẫn, đúng là mưa dầm thấm lâu.' }
    ],
    tuMoi: [
      { chu: 'quan điểm', nhan: VN('cách nhìn, ý kiến riêng về một vấn đề') },
      { chu: 'phản biện', nhan: VN('nêu ý trái chiều và trả lời ý đó') },
      { chu: 'lan toả', nhan: VN('làm cho nhiều người khác cùng biết, cùng yêu') },
      { chu: 'cộng đồng', nhan: VN('những người cùng sống, cùng sinh hoạt ở một nơi') }
    ]
  },
  troChoi: [
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: VN('Ôn tập: chọn từ đúng.'),
      luot: [
        { boiCanh: VN('Xưng hô trang trọng'), truoc: 'Mở đầu buổi toạ đàm:', sau: 'quý vị đại biểu, tôi xin phát biểu ý kiến.', chon: ['Này', 'Kính thưa', 'Chào cả nhà'], dung: 1,
          goiY: [
            { vi: '“Này” quá suồng sã trước quý vị đại biểu.', en: '“Này” is far too casual for honoured guests.' }, null,
            { vi: '“Chào cả nhà” dùng khi thân mật, không hợp buổi toạ đàm.', en: '“Chào cả nhà” is casual, not for a formal forum.' }
          ] },
        { boiCanh: VN('Bị động trang trọng'), truoc: 'Lớp tiếng Việt đầu tiên của hội', sau: 'mở vào năm 1985.', chon: ['bị', 'do', 'được'], dung: 2,
          goiY: [
            { vi: '“Bị” dùng cho việc không mong muốn.', en: '“Bị” is for unwanted events.' },
            { vi: '“Do” cần người làm theo sau: “do hội mở”.', en: '“Do” needs the doer after it: “do hội mở”.' }, null
          ] },
        { boiCanh: VN('Nhấn mạnh'), truoc: 'Theo cô Thu,', sau: 'gia đình là nơi đầu tiên dạy trẻ nói tiếng Việt.', chon: ['chính', 'tuy nhiên', 'do đó'], dung: 0,
          goiY: [ null,
            { vi: 'Câu này không nối với ý trái ngược nào; cần từ nhấn mạnh.', en: 'Nothing to contrast here; you need an emphasis word.' },
            { vi: 'Câu này không nêu kết quả; cần từ nhấn mạnh.', en: 'This is not a result; you need an emphasis word.' }
          ] },
        { boiCanh: VN('Nhấn mạnh'), truoc: 'Bài hát dễ thuộc:', sau: 'người mới học vài tháng cũng hát được bài dân ca này.', chon: ['chính', 'đến cả', 'mặt khác'], dung: 1,
          goiY: [
            { vi: 'Có “cũng” ở sau: dùng cặp “đến cả … cũng”.', en: 'There is “cũng” later: use the pair “đến cả … cũng”.' }, null,
            { vi: 'Có “cũng” ở sau: dùng cặp “đến cả … cũng”.', en: 'There is “cũng” later: use the pair “đến cả … cũng”.' }
          ] },
        { boiCanh: VN('Từ nối lập luận'), truoc: 'Nhiều bạn trẻ nghe hiểu tiếng Việt khá tốt.', sau: ', không ít bạn vẫn ngại nói.', chon: ['Do đó', 'Mặt khác', 'Tuy nhiên'], dung: 2,
          goiY: [
            { vi: 'Hai ý trái ngược nhau, không phải nguyên nhân – kết quả.', en: 'The ideas contrast; it is not cause and effect.' },
            { vi: '“Mặt khác” thêm ý cùng chiều; ở đây hai ý trái ngược.', en: '“Mặt khác” adds a similar point; these ideas contrast.' }, null
          ] },
        { boiCanh: VN('Thành ngữ trong câu'), truoc: 'Giữ tiếng cần thời gian và sự kiên nhẫn, đúng là mưa dầm thấm', sau: '.', chon: ['lâu', 'sâu', 'đất'], dung: 0,
          ghiChu: { vi: '“Mưa dầm thấm lâu”: làm đều đặn, lâu dần sẽ thấm.', en: '“Steady rain soaks in over time”: slow, regular effort pays off.' },
          goiY: [ null,
            { vi: 'Thành ngữ cố định là “mưa dầm thấm lâu”.', en: 'The fixed idiom is “mưa dầm thấm lâu”.' },
            { vi: 'Thành ngữ cố định là “mưa dầm thấm lâu”.', en: 'The fixed idiom is “mưa dầm thấm lâu”.' }
          ] },
        { boiCanh: VN('Văn viết và văn nói'), truoc: 'Có', sau: 'cho rằng học tiếng qua phim ảnh hiệu quả hơn học trên lớp.', chon: ['ý kiến', 'đứa bảo', 'người nói là'], dung: 0,
          goiY: [ null,
            { vi: '“Đứa bảo” suồng sã; bàn luận trang trọng dùng “có ý kiến cho rằng”.', en: '“Đứa bảo” is very casual; formal style uses “có ý kiến cho rằng”.' },
            { vi: '“Nói là” thuộc văn nói; dùng “có ý kiến cho rằng”.', en: '“Nói là” is spoken style; use “có ý kiến cho rằng”.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: VN('Xếp câu bàn luận.'),
      luot: [
        { manh: [['Kính thưa quý vị,', 'a'], ['hôm nay', 'b'], ['chúng ta', 'c'], ['cùng bàn về', 'd'], ['việc giữ gìn tiếng Việt.', 'e']], tron: [3, 0, 4, 2, 1] },
        { manh: [['Theo tôi,', 'a'], ['chính', 'b'], ['gia đình', 'c'], ['là nơi đầu tiên', 'd'], ['dạy tiếng mẹ đẻ.', 'e']], tron: [2, 4, 1, 0, 3] },
        { manh: [['Tuy nhiên,', 'a'], ['có ý kiến', 'b'], ['cho rằng', 'c'], ['cộng đồng', 'd'], ['cũng rất quan trọng.', 'e']], tron: [4, 0, 3, 1, 2] },
        { manh: [['Lớp học cuối tuần', 'a'], ['được', 'b'], ['hội người Việt', 'c'], ['tổ chức', 'd'], ['từ năm 1985.', 'e']], tron: [1, 3, 0, 4, 2] },
        { manh: [['Đến cả', 'a'], ['những người mới học', 'b'], ['cũng', 'c'], ['tham gia', 'd'], ['buổi đọc thơ.', 'e']], tron: [3, 4, 0, 2, 1] },
        { manh: [['Do đó,', 'a'], ['tôi', 'b'], ['đề xuất', 'c'], ['mở thêm', 'd'], ['câu lạc bộ đọc sách.', 'e']], tron: [2, 0, 4, 1, 3] },
        { manh: [['Giữ tiếng', 'a'], ['cần kiên nhẫn,', 'b'], ['đúng là', 'c'], ['mưa dầm', 'd'], ['thấm lâu.', 'e']], tron: [4, 2, 0, 3, 1] }
      ],
      goiY: {
        '>a': { vi: 'Lời xưng hô hoặc từ nối có dấu phẩy đứng đầu câu.', en: 'The address or linking word with a comma starts the sentence.' },
        '>e': { vi: 'Phần có dấu chấm đứng cuối câu.', en: 'The part with the full stop goes last.' },
        'khac': { vi: 'Nhớ các cặp: được … tổ chức, đến cả … cũng, chính … là.', en: 'Remember the pairs: được … tổ chức, đến cả … cũng, chính … là.' }
      } },
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: VN('Nghe câu, chọn điểm ngữ pháp.'),
      luot: [
        { chu: 'Kính gửi Ban điều hành, tôi trân trọng đề nghị mở thêm một lớp tiếng Việt buổi tối.', tu: 'xưng hô trang trọng', dung: 0, tranh: [
          { bieu: '✉️', ten: 'xưng hô trang trọng' },
          { bieu: '🧩', ten: 'thành ngữ', loi: 'nghia', goiY: { vi: '“Kính gửi… trân trọng”: cách xưng hô trong thư.', en: '“Kính gửi… trân trọng”: formal letter address.' } },
          { bieu: '🔗', ten: 'từ nối lập luận', loi: 'nghia', goiY: { vi: '“Kính gửi… trân trọng”: cách xưng hô trong thư.', en: '“Kính gửi… trân trọng”: formal letter address.' } }
        ] },
        { chu: 'Ngôi trường được xây dựng vào năm 1908 và do người dân trong làng góp tiền.', tu: 'bị động trang trọng', dung: 2, tranh: [
          { bieu: '❗', ten: 'nhấn mạnh', loi: 'nghia', goiY: { vi: '“được xây dựng… do người dân…”: câu bị động.', en: '“được xây dựng… do…”: a passive sentence.' } },
          { bieu: '✉️', ten: 'xưng hô trang trọng', loi: 'nghia', goiY: { vi: '“được xây dựng… do người dân…”: câu bị động.', en: '“được xây dựng… do…”: a passive sentence.' } },
          { bieu: '🏛️', ten: 'bị động trang trọng' }
        ] },
        { chu: 'Chính những buổi kể chuyện trước giờ ngủ đã giúp tôi yêu tiếng Việt.', tu: 'nhấn mạnh', dung: 1, tranh: [
          { bieu: '📝', ten: 'văn viết', loi: 'nghia', goiY: { vi: '“Chính…”: nhấn mạnh điều quan trọng nhất.', en: '“Chính…”: emphasises the key element.' } },
          { bieu: '❗', ten: 'nhấn mạnh' },
          { bieu: '🏛️', ten: 'bị động trang trọng', loi: 'nghia', goiY: { vi: '“Chính…”: nhấn mạnh điều quan trọng nhất.', en: '“Chính…”: emphasises the key element.' } }
        ] },
        { chu: 'Học trực tuyến tiết kiệm thời gian. Mặt khác, người học có thể nghe lại bài nhiều lần.', tu: 'từ nối lập luận', dung: 0, tranh: [
          { bieu: '🔗', ten: 'từ nối lập luận' },
          { bieu: '🧩', ten: 'thành ngữ', loi: 'nghia', goiY: { vi: '“Mặt khác” nối hai luận điểm.', en: '“Mặt khác” links two points.' } },
          { bieu: '❗', ten: 'nhấn mạnh', loi: 'nghia', goiY: { vi: '“Mặt khác” nối hai luận điểm.', en: '“Mặt khác” links two points.' } }
        ] },
        { chu: 'Sau mười năm, câu lạc bộ đã thay da đổi thịt, từ năm hội viên lên hơn hai trăm.', tu: 'thành ngữ', dung: 2, tranh: [
          { bieu: '📝', ten: 'văn viết', loi: 'nghia', goiY: { vi: '“Thay da đổi thịt” là một thành ngữ.', en: '“Thay da đổi thịt” is an idiom.' } },
          { bieu: '🔗', ten: 'từ nối lập luận', loi: 'nghia', goiY: { vi: '“Thay da đổi thịt” là một thành ngữ.', en: '“Thay da đổi thịt” is an idiom.' } },
          { bieu: '🧩', ten: 'thành ngữ' }
        ] },
        { chu: 'Kết quả khảo sát cho thấy khoảng 70% phụ huynh mong muốn con em được học tiếng Việt.', tu: 'văn viết', dung: 1, tranh: [
          { bieu: '✉️', ten: 'xưng hô trang trọng', loi: 'nghia', goiY: { vi: '“Kết quả khảo sát cho thấy… khoảng…”: văn viết của báo cáo.', en: '“Kết quả khảo sát cho thấy… khoảng…”: report-style writing.' } },
          { bieu: '📝', ten: 'văn viết' },
          { bieu: '🧩', ten: 'thành ngữ', loi: 'nghia', goiY: { vi: '“Kết quả khảo sát cho thấy… khoảng…”: văn viết của báo cáo.', en: '“Kết quả khảo sát cho thấy… khoảng…”: report-style writing.' } }
        ] },
        { chu: 'Đến cả ông bà tôi, ở tuổi tám mươi, cũng học cách gọi video để nói chuyện với các cháu.', tu: 'nhấn mạnh', dung: 0, tranh: [
          { bieu: '❗', ten: 'nhấn mạnh' },
          { bieu: '🏛️', ten: 'bị động trang trọng', loi: 'nghia', goiY: { vi: '“Đến cả… cũng…”: nhấn mạnh điều bất ngờ.', en: '“Đến cả… cũng…”: emphasises something surprising.' } },
          { bieu: '🔗', ten: 'từ nối lập luận', loi: 'nghia', goiY: { vi: '“Đến cả… cũng…”: nhấn mạnh điều bất ngờ.', en: '“Đến cả… cũng…”: emphasises something surprising.' } }
        ] }
      ] }
  ],
  doanNghe: {
    bieu: '🎙️', kieu: VN('Chương trình bàn tròn'),
    tinhHuong: VN('Chương trình phát thanh “Tiếng Việt quanh ta” bàn về việc giữ gìn và lan toả tiếng Việt ở nước ngoài. Nghe và tóm tắt ý của từng khách mời.'),
    cau: [
      'Kính thưa quý thính giả, chào mừng quý vị đến với chương trình bàn tròn hôm nay.',
      'Chủ đề của chúng ta là làm thế nào để giữ gìn và lan toả tiếng Việt ở nước ngoài.',
      'Khách mời thứ nhất là cô Thu, giáo viên dạy tiếng Việt cuối tuần đã hai mươi năm.',
      'Theo cô Thu, chính gia đình là nơi quan trọng nhất, vì trẻ học nói từ những câu chuyện hằng ngày.',
      'Cô nói rằng mỗi tối chỉ cần mười lăm phút đọc sách cùng con, đúng là mưa dầm thấm lâu.',
      'Khách mời thứ hai là anh David, một kỹ sư người Canada đã học tiếng Việt được bốn năm.',
      'Anh David cho rằng tiếng Việt không chỉ dành cho người gốc Việt, mà cho bất kỳ ai yêu văn hoá Việt Nam.',
      'Anh kể rằng đến cả những đồng nghiệp chưa từng đến Việt Nam cũng xin anh dạy vài câu chào hỏi.',
      'Tuy nhiên, anh cũng nhận xét rằng người mới học thường ngại nói vì sợ sai dấu thanh.',
      'Do đó, anh đề xuất các câu lạc bộ trò chuyện, nơi mọi người được nói thoải mái mà không bị chê cười.',
      'Khách mời thứ ba là chị Hạnh, một phụ huynh có hai con đang học tiểu học.',
      'Chị Hạnh thừa nhận rằng con chị thích xem phim bằng tiếng Anh hơn, nên giữ tiếng không hề dễ.',
      'Mặt khác, chị thấy các con rất hào hứng khi được nấu món Việt và hát bài hát Việt cùng bạn bè.',
      'Cả ba khách mời đều đồng ý rằng tiếng Việt cần được học qua niềm vui và văn hoá, chứ không chỉ qua sách vở.',
      'Xin cảm ơn ba vị khách mời và cảm ơn quý thính giả đã đồng hành cùng chương trình.'
    ],
    hoi: [
      { hoi: 'Theo cô Thu, nơi quan trọng nhất để giữ gìn tiếng Việt là đâu?', en: "According to Ms Thu, where is the most important place to keep Vietnamese alive?", chon: ['Trường đại học', 'Gia đình', 'Câu lạc bộ thể thao'], dung: 1 },
      { hoi: 'Anh David nghĩ tiếng Việt dành cho ai?', en: "Who does Mr David think Vietnamese is for?", chon: ['Chỉ người gốc Việt', 'Chỉ người sống ở Việt Nam', 'Bất kỳ ai yêu văn hoá Việt Nam'], dung: 2 },
      { hoi: 'Vì sao anh David đề xuất các câu lạc bộ trò chuyện?', en: "Why does Mr David suggest conversation clubs?", chon: ['Vì người mới học ngại nói, sợ sai dấu thanh', 'Vì lớp học quá đắt', 'Vì không có sách tiếng Việt'], dung: 0 },
      { hoi: 'Cả ba khách mời đồng ý điều gì?', en: "What do all three guests agree on?", chon: ['Chỉ nên học tiếng Việt qua sách vở', 'Nên học tiếng Việt qua niềm vui và văn hoá', 'Trẻ em không cần học tiếng Việt'], dung: 1 }
    ]
  },
  nhiemVu: {
    loai: 'noi',
    tinhHuong: VN('Bạn tham gia buổi toạ đàm “Giữ gìn và lan toả tiếng Việt ở nước ngoài”. Trình bày quan điểm của bạn trong khoảng 2 phút.'),
    y: [
      VN('Mở đầu bằng lời xưng hô trang trọng và nêu quan điểm.'),
      VN('Đưa ít nhất một dẫn chứng (trải nghiệm, số liệu, ví dụ) và trả lời một ý trái chiều.'),
      VN('Kết bằng đề xuất; dùng ít nhất ba điểm ngữ pháp của Bậc 5.')
    ],
    cauTruc: VN('Kính thưa quý vị, … · Theo tôi, chính … · Chẳng hạn, … · Tuy nhiên, có ý kiến cho rằng … · Do đó, tôi đề xuất …'),
    mau: [
      'Kính thưa quý vị, theo tôi, chính niềm vui là chìa khoá để giữ gìn và lan toả tiếng Việt.',
      'Chẳng hạn, ở câu lạc bộ của tôi, đến cả những người chưa từng đến Việt Nam cũng thích hát dân ca Việt.',
      'Tuy nhiên, có ý kiến cho rằng học qua bài hát không giúp người học viết đúng chính tả.',
      'Tôi đồng ý một phần, vì vậy các buổi sinh hoạt nên kết hợp hát, đọc và viết.',
      'Do đó, tôi đề xuất mỗi tháng tổ chức một buổi văn hoá Việt, đúng là mưa dầm thấm lâu.'
    ]
  },
  qua: {
    bieu: '🏆', ten: 'Nhập gia tuỳ tục',
    dong: [
      { chu: 'Học một ngôn ngữ là học cách hiểu và tôn trọng con người, phong tục của nơi ấy.' },
      { chu: 'Nhập gia tuỳ tục.', noi: true },
      { chu: 'Chúc mừng các bạn đã hoàn thành Bậc 5 của Chương trình CVCEC – tham chiếu Khung năng lực tiếng Việt, không phải chứng chỉ.',
        en: 'Congratulations on completing Level 5 of the CVCEC Programme – referenced to the Vietnamese proficiency framework, not a certificate.' }
    ]
  },
  tiep: { href: '../../#cvcec', nhan: { vi: 'Hoàn thành Bậc 5 · Về trang chủ →', en: 'Level 5 complete · Back to home →' } }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
