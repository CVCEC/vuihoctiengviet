/* Chương trình CVCEC · Bậc 5 · Bài 6 (cv-b5-06) – theo khung CVCEC duyệt 30-11-2026, soạn Đợt G (03-12-2026).
   Chủ điểm: van-hoc (đọc truyện ngắn Việt Nam). Ngữ pháp vui: văn viết và văn nói (lời kể và lời thoại; chuyển lời thoại thành lời kể).
   Bản quyền: truyện trong đoạn nghe do CVCEC tự viết. Chỉ trích hai câu ngắn của tác phẩm đã hết hạn bản quyền, có ghi nguồn:
     – Thạch Lam (1910–1942), truyện ngắn "Hai đứa trẻ" (tập Nắng trong vườn, 1938): "Chiều, chiều rồi. Một chiều êm ả như ru…"
     – Nam Cao (1915–1951), truyện ngắn "Lão Hạc" (1943): "– Cậu Vàng đi đời rồi, ông giáo ạ!"
   Hai lượt dùng chuyện Lão Hạc bán chó chỉ kể lại ý (không chép nguyên văn).
   Bậc 5: hướng dẫn chỉ bằng tiếng Việt (VN); tiếng Anh chỉ ở nhãn nút, phản hồi và câu mục tiêu. Bộ máy: chuong-trinh/cv.js. */
const VN = s => ({ vi: s, en: s });
const BAI_HOC = {
  ma: 'cv-b5-06', bac: 5, so: 6, chuDiem: 'van-hoc',
  nhan: { vi: 'Chương trình CVCEC · Bậc 5 · Bài 6', en: 'CVCEC Programme · Level 5 · Lesson 6' },
  ten: 'Đọc truyện ngắn Việt Nam', tenEn: 'Reading Vietnamese short stories',
  mucTieu: { chu: 'Hôm nay tôi học: đọc truyện ngắn, phân biệt lời kể với lời thoại và nhận ra hàm ý của chi tiết.', en: 'Today’s lesson: reading a short story, telling narration from dialogue and seeing what details imply.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['“Mẹ ơi,', 'con về rồi!”', '→', 'Anh báo với mẹ rằng anh đã về.'],
    congThuc: [
      { chu: VN('lời thoại (văn nói): “…”') },
      { chu: 'rằng', nhan: true },
      { chu: VN('lời kể (văn viết): đổi ngôi, bỏ từ cảm thán') }
    ],
    noi: '→',
    cau: [
      { chu: '“Mẹ ơi, con về rồi!” – Anh báo với mẹ rằng anh đã về.' },
      { chu: 'Chiều, chiều rồi. Một chiều êm ả như ru… (Thạch Lam, “Hai đứa trẻ”)' },
      { chu: '“Cậu Vàng đi đời rồi, ông giáo ạ!” (Nam Cao, “Lão Hạc”)' }
    ],
    tuMoi: [
      { chu: 'lời kể', nhan: VN('lời của người kể chuyện, thường là văn viết') },
      { chu: 'lời thoại', nhan: VN('lời nhân vật nói, đặt sau gạch đầu dòng hoặc trong ngoặc kép') },
      { chu: 'ngôi kể', nhan: VN('người kể xưng “tôi” (ngôi thứ nhất) hay kể về “anh ấy, cô ấy” (ngôi thứ ba)') },
      { chu: 'hàm ý', nhan: VN('ý không nói thẳng, người đọc tự hiểu') }
    ]
  },
  troChoi: [
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: VN('Nghe, chọn loại lời.'),
      luot: [
        { chu: 'Chiều, chiều rồi. Một chiều êm ả như ru.', tu: 'lời kể', dung: 0,
          ghiChu: { vi: 'Thạch Lam, “Hai đứa trẻ”: người kể tả cảnh chiều.', en: 'Thạch Lam, “Hai đứa trẻ”: the narrator describes the evening.' }, tranh: [
          { bieu: '📖', ten: 'lời kể' },
          { bieu: '💬', ten: 'lời thoại', loi: 'nghia', goiY: { vi: 'Không có ai nói với ai: đây là lời tả cảnh.', en: 'Nobody is speaking to anyone: it is description.' } },
          { bieu: '📄', ten: 'văn bản hành chính', loi: 'nghia', goiY: { vi: 'Câu văn giàu hình ảnh, không phải thông báo.', en: 'The sentence is full of imagery, not a notice.' } }
        ] },
        { chu: 'Cậu Vàng đi đời rồi, ông giáo ạ!', tu: 'lời thoại', dung: 1,
          ghiChu: { vi: 'Nam Cao, “Lão Hạc”: lời nhân vật nói với ông giáo.', en: 'Nam Cao, “Lão Hạc”: a character speaking to the teacher.' }, tranh: [
          { bieu: '📖', ten: 'lời kể', loi: 'nghia', goiY: { vi: 'Có lời gọi “ông giáo ạ”: nhân vật đang nói.', en: '“ông giáo ạ” addresses someone: a character is speaking.' } },
          { bieu: '💬', ten: 'lời thoại' },
          { bieu: '📄', ten: 'văn bản hành chính', loi: 'nghia', goiY: { vi: 'Có lời gọi “ông giáo ạ”: nhân vật đang nói.', en: '“ông giáo ạ” addresses someone: a character is speaking.' } }
        ] },
        { chu: 'Đề nghị các hộ gia đình nộp hồ sơ trước ngày 15 tháng 6.', tu: 'văn bản hành chính', dung: 2, tranh: [
          { bieu: '💬', ten: 'lời thoại', loi: 'nghia', goiY: { vi: '“Đề nghị… nộp hồ sơ”: lời thông báo trang trọng.', en: '“Đề nghị… nộp hồ sơ”: a formal notice.' } },
          { bieu: '📖', ten: 'lời kể', loi: 'nghia', goiY: { vi: '“Đề nghị… nộp hồ sơ”: lời thông báo trang trọng.', en: '“Đề nghị… nộp hồ sơ”: a formal notice.' } },
          { bieu: '📄', ten: 'văn bản hành chính' }
        ] },
        { chu: 'Ơ, con về rồi đấy à? Vào đây uống nước đã!', tu: 'lời thoại', dung: 0, tranh: [
          { bieu: '💬', ten: 'lời thoại' },
          { bieu: '📄', ten: 'văn bản hành chính', loi: 'nghia', goiY: { vi: '“Ơ… đấy à?”: từ cảm thán, câu hỏi của văn nói.', en: '“Ơ… đấy à?”: spoken interjection and question.' } },
          { bieu: '📖', ten: 'lời kể', loi: 'nghia', goiY: { vi: '“Ơ… đấy à?”: từ cảm thán, câu hỏi của văn nói.', en: '“Ơ… đấy à?”: spoken interjection and question.' } }
        ] },
        { chu: 'Gió bấc thổi rì rào qua rặng tre, mang theo cái lạnh đầu đông.', tu: 'lời kể', dung: 2, tranh: [
          { bieu: '📄', ten: 'văn bản hành chính', loi: 'nghia', goiY: { vi: 'Câu tả cảnh của người kể chuyện.', en: 'A scene described by the narrator.' } },
          { bieu: '💬', ten: 'lời thoại', loi: 'nghia', goiY: { vi: 'Câu tả cảnh của người kể chuyện.', en: 'A scene described by the narrator.' } },
          { bieu: '📖', ten: 'lời kể' }
        ] },
        { chu: 'Căn cứ kết quả cuộc họp, Ban giám đốc quyết định khen thưởng ba nhân viên.', tu: 'văn bản hành chính', dung: 1, tranh: [
          { bieu: '📖', ten: 'lời kể', loi: 'nghia', goiY: { vi: '“Căn cứ… quyết định”: lối viết của quyết định, công văn.', en: '“Căn cứ… quyết định”: the style of official decisions.' } },
          { bieu: '📄', ten: 'văn bản hành chính' },
          { bieu: '💬', ten: 'lời thoại', loi: 'nghia', goiY: { vi: '“Căn cứ… quyết định”: lối viết của quyết định, công văn.', en: '“Căn cứ… quyết định”: the style of official decisions.' } }
        ] },
        { chu: 'Thôi, bà cứ về nghỉ đi, để cháu lo cho!', tu: 'lời thoại', dung: 1, tranh: [
          { bieu: '📄', ten: 'văn bản hành chính', loi: 'nghia', goiY: { vi: '“Thôi… để cháu lo cho!”: nhân vật nói với bà.', en: '“Thôi… để cháu lo cho!”: a character talking to grandma.' } },
          { bieu: '💬', ten: 'lời thoại' },
          { bieu: '📖', ten: 'lời kể', loi: 'nghia', goiY: { vi: '“Thôi… để cháu lo cho!”: nhân vật nói với bà.', en: '“Thôi… để cháu lo cho!”: a character talking to grandma.' } }
        ] }
      ] },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: VN('Chọn từ hợp lời kể.'),
      luot: [
        { bieu: '💬', boiCanh: VN('Lời thoại: “Bà ơi, mai con lên thành phố.”'),
          truoc: 'Lời kể: Cô bé thưa với bà rằng hôm sau', sau: 'sẽ lên thành phố.', chon: ['con', 'cô', 'tao'], dung: 1,
          goiY: [
            { vi: 'Trong lời kể, “con” (lời nhân vật) đổi thành ngôi thứ ba: “cô”.', en: 'In narration, “con” (the character’s word) becomes third person: “cô”.' }, null,
            { vi: '“tao” là văn nói suồng sã, sai ngôi.', en: '“tao” is rough speech and the wrong person.' }
          ] },
        { bieu: '💬', boiCanh: VN('Lời thoại: “Ông giáo ơi, tôi bán con chó rồi!”'),
          truoc: 'Lời kể: Lão Hạc báo với ông giáo rằng', sau: 'đã bán con chó.', chon: ['lão', 'tôi', 'mình'], dung: 0,
          goiY: [ null,
            { vi: 'Lời kể ở ngôi thứ ba: “tôi” của nhân vật đổi thành “lão”.', en: 'Third-person narration: the character’s “tôi” becomes “lão”.' },
            { vi: '“mình” là văn nói; lời kể dùng “lão”.', en: '“mình” is spoken; the narration uses “lão”.' }
          ] },
        { truoc: 'Bà cụ', sau: 'nhìn ra ngõ, chờ con về.', chon: ['kiểu như', 'lặng lẽ', 'cứ thế mà'], dung: 1,
          goiY: [
            { vi: '“kiểu như” là văn nói.', en: '“kiểu như” is spoken filler.' }, null,
            { vi: '“cứ thế mà” là văn nói.', en: '“cứ thế mà” is spoken style.' }
          ] },
        { truoc: 'Trời', sau: 'tối, những ngọn đèn dầu lần lượt thắp lên.', chon: ['dần', 'siêu', 'cực kỳ là'], dung: 0,
          goiY: [ null,
            { vi: '“siêu” là tiếng lóng, văn nói.', en: '“siêu” is slang.' },
            { vi: '“cực kỳ là” là văn nói, sai ý (trời tối dần).', en: '“cực kỳ là” is spoken and wrong here.' }
          ] },
        { bieu: '💬', boiCanh: VN('Lời thoại: “Đẹp quá đi mất!”'),
          truoc: 'Lời kể: Cảnh vật', sau: 'đẹp.', chon: ['dã man', 'quá đi mất', 'thật'], dung: 2,
          goiY: [
            { vi: '“dã man” (rất) là tiếng lóng.', en: '“dã man” (super) is slang.' },
            { vi: '“quá đi mất” là lời cảm thán của văn nói.', en: '“quá đi mất” is a spoken exclamation.' }, null
          ] },
        { truoc: 'Vì nhà nghèo,', sau: 'chị phải nghỉ học từ năm mười hai tuổi.', chon: ['cho nên là', 'nên', 'thì mới'], dung: 1,
          goiY: [
            { vi: '“cho nên là” thừa chữ, là văn nói.', en: '“cho nên là” is wordy spoken style.' }, null,
            { vi: '“thì mới” không đi với “vì”.', en: '“thì mới” does not pair with “vì”.' }
          ] },
        { truoc: 'Cô giáo', sau: 'rằng ngày mai lớp sẽ đi thăm bảo tàng.', chon: ['cho biết', 'bảo là', 'ừ'], dung: 0,
          goiY: [ null,
            { vi: '“bảo là” đã có “là”, thêm “rằng” thành thừa.', en: '“bảo là” already has “là”; adding “rằng” is redundant.' },
            { vi: '“ừ” là lời đáp của văn nói.', en: '“ừ” is a spoken reply.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: VN('Xếp thành câu văn kể.'),
      // vai: noi (nơi chốn), chu (chủ ngữ), dt (động từ), ss (so sánh), tt (trạng từ), md, rang (rằng…), chu2, dt2, ng, bo
      luot: [
        { manh: [['Phía tây,', 'noi'], ['mặt trời', 'chu'], ['đỏ rực', 'dt'], ['như hòn lửa.', 'ss']], tron: [2, 0, 3, 1] },
        { manh: [['Bà cụ', 'chu'], ['lặng lẽ', 'tt'], ['ngồi', 'dt'], ['bên bậu cửa,', 'noi'], ['chờ con về.', 'md']], tron: [3, 0, 4, 2, 1] },
        { manh: [['Cô bé', 'chu'], ['thưa với bà', 'dt'], ['rằng', 'rang'], ['cô sẽ', 'chu2'], ['lên thành phố.', 'bo']], tron: [2, 4, 0, 3, 1] },
        { manh: [['Gió bấc', 'chu'], ['thổi', 'dt'], ['rì rào', 'tt'], ['qua rặng tre.', 'noi']], tron: [3, 1, 0, 2] },
        { manh: [['Trời', 'chu'], ['tối dần,', 'dt'], ['đèn dầu', 'chu2'], ['lần lượt', 'tt'], ['thắp lên.', 'dt2']], tron: [4, 2, 0, 3, 1] },
        { manh: [['Lão Hạc', 'chu'], ['báo với', 'dt'], ['ông giáo', 'ng'], ['rằng lão', 'rang'], ['đã bán con chó.', 'bo']], tron: [3, 0, 4, 2, 1] },
        { manh: [['Ngoài đồng,', 'noi'], ['tiếng ếch nhái', 'chu'], ['kêu ran', 'dt'], ['theo gió.', 'bo']], tron: [1, 3, 0, 2] }
      ],
      goiY: {
        'noi>chu': { vi: 'Câu văn kể này mở đầu bằng nơi chốn, có dấu phẩy.', en: 'This narrative sentence opens with a place, plus a comma.' },
        'chu>dt': { vi: 'Chủ ngữ đứng trước động từ.', en: 'The subject comes before the verb.' },
        'chu>tt': { vi: 'Chủ ngữ đứng trước.', en: 'The subject comes first.' },
        'tt>dt': { vi: 'Từ chỉ cách thức (lặng lẽ, lần lượt) đứng trước động từ.', en: 'The manner word (lặng lẽ, lần lượt) comes before the verb.' },
        'dt>tt': { vi: '“rì rào” đứng sau động từ “thổi”.', en: '“rì rào” follows the verb “thổi”.' },
        'dt>rang': { vi: 'Động từ nói (thưa, báo) trước, rồi “rằng”.', en: 'The speech verb (thưa, báo) first, then “rằng”.' },
        'ng>rang': { vi: 'Nói với ai trước, rồi “rằng…”.', en: 'Who is told first, then “rằng…”.' },
        'rang>chu2': { vi: '“rằng” mở đầu lời kể lại.', en: '“rằng” introduces the reported words.' },
        'chu': { vi: 'Câu bắt đầu bằng chủ ngữ.', en: 'Start with the subject.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  doanNghe: {
    bieu: '📖', kieu: VN('Truyện ngắn đọc to'),
    tinhHuong: VN('Nghe truyện ngắn “Chiếc áo len” (CVCEC viết). Chú ý giọng kể, lời thoại và chi tiết cuối truyện.'),
    cau: [
      'Mùa đông năm ấy, tôi nhận được một gói quà từ quê gửi sang Canada.',
      'Trong gói là một chiếc áo len màu nâu, đan tay, hơi rộng so với người tôi.',
      'Kèm theo là mảnh giấy với nét chữ run run của mẹ.',
      '“Con ơi, bên ấy lạnh lắm phải không? Mẹ đan vội, chắc không đẹp bằng áo ngoài cửa hàng.”',
      'Tôi bật cười, vì ở đây áo ấm bán đầy các cửa hàng, giá lại rẻ.',
      'Từ ngày sang đây học rồi đi làm, tôi đã quen với những món đồ mua vội trên mạng, mặc vài lần rồi bỏ.',
      'Tôi gấp chiếc áo cất vào tủ, rồi quên mất nó suốt mấy tuần liền.',
      'Một tối cuối tháng, gió tuyết thổi rít ngoài cửa sổ, lò sưởi trong phòng lại hỏng.',
      'Tôi lục tủ tìm chăn, và bàn tay chạm vào chiếc áo len.',
      'Mặc vào mới thấy áo ấm lạ lùng, ấm hơn mọi chiếc áo tôi từng mua.',
      'Ở cổ áo, mẹ khâu thêm một miếng vải nhỏ, thêu hai chữ: “Bình an”.',
      'Tôi gọi điện về nhà. Mẹ hỏi: “Áo có vừa không con?”',
      'Tôi nói dối: “Vừa lắm mẹ ạ.”',
      'Thật ra, tay áo dài quá cổ tay, vai áo rộng đến mức tôi có thể mặc thêm hai lớp bên trong.',
      'Đầu dây bên kia im lặng một lúc, rồi mẹ cười: “Mẹ đan rộng một chút để con mặc được nhiều năm.”',
      'Tôi chợt nhớ, ngày còn nhỏ, áo nào mẹ may cho tôi cũng rộng như thế.',
      'Đêm ấy, tôi ngồi viết thư tay cho mẹ, lần đầu tiên sau mười năm xa nhà.'
    ],
    hoi: [
      { hoi: 'Truyện được kể theo ngôi nào?', en: "From which point of view is the story told?", chon: ['Ngôi thứ nhất: người con xưng “tôi”', 'Ngôi thứ ba: người kể giấu mình', 'Người mẹ xưng “tôi”'], dung: 0 },
      { hoi: 'Câu nào là lời thoại của nhân vật?', en: "Which sentence is a character's dialogue?", chon: ['“Tôi gấp chiếc áo cất vào tủ.”', '“Áo có vừa không con?”', '“Mùa đông năm ấy, tôi nhận được một gói quà.”'], dung: 1 },
      { hoi: 'Vì sao lúc đầu người con cất áo đi?', en: "Why did the narrator put the sweater away at first?", chon: ['Vì áo bị rách', 'Vì không thích màu nâu', 'Vì nghĩ áo mua ở cửa hàng tốt hơn, rẻ hơn'], dung: 2 },
      { hoi: 'Câu “Mẹ đan rộng một chút để con mặc được nhiều năm” có hàm ý gì?', en: "What does “Mẹ đan rộng một chút để con mặc được nhiều năm” imply?", chon: ['Mẹ không biết đan', 'Mẹ biết con nói dối và mong con khoẻ mạnh lâu dài', 'Mẹ muốn con gửi áo về'], dung: 1 }
    ]
  },
  nhiemVu: {
    loai: 'noi',
    tinhHuong: VN('Ở câu lạc bộ đọc sách, bạn chia sẻ cảm nhận về truyện “Chiếc áo len” vừa nghe. Nói khoảng 1–2 phút.'),
    y: [
      VN('Tóm tắt truyện bằng lời kể (văn viết), không đọc lại lời thoại.'),
      VN('Bàn về một chi tiết hoặc một lời thoại, nói rõ hàm ý của nó.'),
      VN('Nêu cảm nghĩ của bạn về nhân vật người mẹ hoặc người con.')
    ],
    cauTruc: VN('Truyện kể về … · Chi tiết … cho thấy … · Lời người mẹ ngầm nói rằng … · Theo tôi, …'),
    mau: [
      'Truyện kể về một người con sống xa nhà nhận được chiếc áo len do mẹ đan.',
      'Lúc đầu, anh coi thường chiếc áo, vì cho rằng áo ở cửa hàng tốt hơn.',
      'Theo tôi, chi tiết hai chữ “Bình an” thêu ở cổ áo cho thấy tình thương lặng lẽ của người mẹ.',
      'Lời người mẹ “đan rộng một chút” ngầm nói rằng bà đã biết con nói dối, nhưng vẫn bao dung.',
      'Tôi rất xúc động trước nhân vật người mẹ, vì bà yêu con mà không cần nói ra.'
    ]
  },
  qua: {
    bieu: '📚', ten: 'Tủ sách gia đình',
    dong: [
      { chu: 'Thạch Lam (1910–1942) viết nhiều truyện ngắn nhẹ nhàng về phố huyện và người nghèo.' },
      { chu: 'Ông bà ta dạy con cháu giữ gìn sách vở và rèn chữ viết cẩn thận.' },
      { chu: 'Nét chữ nết người.', noi: true }
    ]
  },
  tiep: { href: '../cv-b5-07/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
