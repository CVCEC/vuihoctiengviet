/* Chương trình CVCEC · Bậc 4 · Bài 8 (cv-b4-08) – theo khung CVCEC duyệt 30-11-2026, soạn Đợt G (03-12-2026).
   Chủ điểm: xa-hoi (từ Hán-Việt quanh ta). Ngữ pháp vui: ôn nói gián tiếp và từ láy, so với từ Hán-Việt.
   Mọi câu, lời hướng dẫn viên do CVCEC tự soạn. Bộ máy: chuong-trinh/cv.js.
   Bậc 4: tiếng Anh chỉ cho hướng dẫn, gợi ý và từ khó (nút EN).
   Nhiệm vụ: Nói – kể lại lời hướng dẫn viên bằng lời gián tiếp. (Bài chẵn nhưng khung ghi "Nói: kể lại lời người khác";
   Bậc 4 vẫn 5 bài Nói, 5 bài Viết.) Bài tiếp: cv-b4-09. */
const BAI_HOC = {
  ma: 'cv-b4-08', bac: 4, so: 8, chuDiem: 'xa-hoi', nutEn: true,
  nhan: { vi: 'Chương trình CVCEC · Bậc 4 · Bài 8', en: 'CVCEC Programme · Level 4 · Lesson 8' },
  ten: 'Từ Hán-Việt quanh ta', tenEn: 'Sino-Vietnamese words around us',
  // đối chiếu B4 · Đọc 2
  mucTieu: { chu: 'Hôm nay tôi học: từ Hán-Việt thường gặp và hàm ý đơn giản.', en: 'Today’s lesson: common Sino-Vietnamese words and their simple connotations.' },
  kyNang: ['nghe', 'noi', 'doc'],
  mau: {
    hinhDong: ['nhà → gia', 'nước → quốc', 'người → nhân', 'biển → hải'],
    noi: '·',
    congThuc: [
      { chu: { vi: 'yếu tố Hán-Việt', en: 'Sino-Vietnamese element' }, nhan: true },
      { chu: '+' },
      { chu: { vi: 'yếu tố Hán-Việt', en: 'Sino-Vietnamese element' }, nhan: true },
      { chu: '→' },
      { chu: { vi: 'từ ghép trang trọng', en: 'formal compound' } }
    ],
    cau: [
      { chu: 'Gia đình tôi có bốn người.', en: '“gia” = house, family → gia đình (family), quốc gia (nation).' },
      { chu: 'Hải Phòng là một thành phố cảng.', en: '“hải” = sea → hải cảng (seaport), hải sản (seafood).' },
      { chu: 'Hướng dẫn viên cho biết bảo tàng có nhiều hiện vật quý.', en: 'Reported speech with a formal word: hiện vật = exhibit, artefact.' }
    ],
    tuMoi: [
      { chu: 'từ Hán-Việt', nhan: { vi: 'từ gốc Hán, đọc theo âm Việt', en: 'Sino-Vietnamese word' }, en: 'từ Hán-Việt = Sino-Vietnamese word · thuần Việt = native Vietnamese · trang trọng = formal · hiện vật = exhibit · dân tộc = ethnic group · yếu tố = element' },
      { chu: 'thuần Việt', nhan: { vi: 'từ vốn có của tiếng Việt', en: 'native Vietnamese' } },
      { chu: 'trang trọng', nhan: { vi: 'lịch sự, nghiêm túc, hợp nơi công cộng', en: 'formal' } },
      { chu: 'hiện vật', nhan: { vi: 'đồ vật trưng bày ở bảo tàng', en: 'exhibit' } },
      { chu: 'dân tộc', nhan: { vi: 'cộng đồng người có tiếng nói, văn hoá riêng', en: 'ethnic group' } }
    ],
    ghiNho: { vi: 'Nhiều cặp từ cùng nghĩa: nhà – gia, nước – quốc, sông – giang, núi – sơn, biển – hải. Từ Hán-Việt thường trang trọng hơn: “phụ nữ” lịch sự hơn “đàn bà”, “từ trần” trang trọng hơn “chết”. Trong thư từ, bản tin, nghi lễ hãy dùng từ Hán-Việt; nói chuyện hằng ngày dùng từ thuần Việt cho tự nhiên.', en: 'Many pairs share a meaning: nhà – gia, nước – quốc, sông – giang, núi – sơn, biển – hải. Sino-Vietnamese words usually sound more formal: “phụ nữ” is politer than “đàn bà”, “từ trần” more formal than “chết”. Use them in letters, news and ceremonies; use native words in everyday chat.' }
  },
  troChoi: [
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'tu-vung',
      lenh: { vi: 'Chọn từ hợp văn cảnh.', en: 'Choose the word that fits the context.' },
      luot: [
        { truoc: 'Thông báo: Ngày 8 tháng 3, công ty tặng hoa cho toàn thể', sau: '.', chon: ['đàn bà', 'phụ nữ', 'con gái'], dung: 1,
          goiY: [
            { vi: 'Thông báo cần trang trọng: “phụ nữ”, không dùng “đàn bà”.', en: 'An announcement needs a formal word: “phụ nữ”, not “đàn bà”.' }, null,
            { vi: '“con gái” chỉ người trẻ; thông báo dùng “phụ nữ”.', en: '“con gái” means young women; use “phụ nữ”.' }
          ] },
        { truoc: 'Nói với bạn thân: “Cuối tuần này mình về', sau: 'thăm bố mẹ.”', chon: ['nhà', 'gia đình', 'gia'], dung: 0,
          goiY: [ null,
            { vi: 'Nói thân mật, tự nhiên: “về nhà”.', en: 'In casual speech: “về nhà” (go home).' },
            { vi: '“gia” không đứng một mình trong câu nói; dùng “nhà”.', en: '“gia” doesn’t stand alone in speech; say “nhà”.' }
          ] },
        { truoc: 'Cáo phó: Cụ Nguyễn Văn A đã', sau: 'hồi 9 giờ sáng ngày 2 tháng 12.', chon: ['chết', 'từ trần', 'đi'], dung: 1,
          goiY: [
            { vi: 'Cáo phó cần trang trọng, kính trọng: “từ trần”.', en: 'An obituary must be formal and respectful: “từ trần”.' }, null,
            { vi: '“đi” là cách nói nhẹ khi trò chuyện; cáo phó dùng “từ trần”.', en: '“đi” is a soft spoken euphemism; obituaries use “từ trần”.' }
          ] },
        { truoc: 'Tối nay nhà mình ăn', sau: 'nhé: tôm, cua, mực.', chon: ['hải sản', 'đồ biển', 'hải cảng'], dung: 0, cungDung: [1], ghiChu: { vi: '“hải sản” và “đồ biển” đều được; “đồ biển” thân mật hơn.', en: 'Both “hải sản” and “đồ biển” work; “đồ biển” is more casual.' },
          goiY: [ null, null,
            { vi: '“hải cảng” là cảng biển, không ăn được.', en: '“hải cảng” is a seaport, not food.' }
          ] },
        { truoc: 'Biển báo ở sân bay: “Lối ra dành cho hành khách', sau: '.”', chon: ['quốc tế', 'nước ngoài', 'ngoại quốc'], dung: 0,
          goiY: [ null,
            { vi: 'Biển báo sân bay dùng cụm cố định: “quốc tế” (international).', en: 'Airport signs use the fixed term “quốc tế” (international).' },
            { vi: '“ngoại quốc” là cách nói cũ; biển báo dùng “quốc tế”.', en: '“ngoại quốc” is old-fashioned; signs use “quốc tế”.' }
          ] },
        { truoc: 'Thư mời: Trân trọng kính mời ông bà đến dự lễ khai mạc', sau: '.', chon: ['triển lãm', 'cho xem', 'bày đồ'], dung: 0,
          goiY: [ null,
            { vi: 'Thư mời trang trọng: “lễ khai mạc triển lãm”.', en: 'A formal invitation: “lễ khai mạc triển lãm”.' },
            { vi: '“bày đồ” là nói thường ngày; thư mời dùng “triển lãm”.', en: '“bày đồ” is everyday speech; use “triển lãm”.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (người nói), gt (bảo / cho biết / nói rằng), nd (nội dung)
      luot: [
        { manh: [['Hướng dẫn viên', 'chu'], ['cho biết', 'gt'], ['Việt Nam có', 'nd'], ['54 dân tộc.', 'bo']], tron: [2, 0, 3, 1] },
        { manh: [['Cô ấy', 'chu'], ['nói rằng', 'gt'], ['hiện vật này', 'nd'], ['rất quý.', 'bo']], tron: [3, 1, 0, 2] },
        { manh: [['Bác bảo vệ', 'chu'], ['nhắc', 'gt'], ['khách', 'nd'], ['không chụp ảnh có đèn.', 'bo']], tron: [1, 3, 2, 0] },
        { manh: [['Anh ấy', 'chu'], ['hỏi', 'gt'], ['bảo tàng', 'nd'], ['mở cửa lúc mấy giờ.', 'bo']], tron: [3, 2, 0, 1] },
        { manh: [['Thầy giáo', 'chu'], ['giải thích', 'gt'], ['rằng “quốc”', 'nd'], ['nghĩa là nước.', 'bo']], tron: [2, 3, 1, 0] },
        { manh: [['Chị Lan', 'chu'], ['kể', 'gt'], ['chị đã xem', 'nd'], ['múa rối nước.', 'bo']], tron: [2, 0, 3, 1] }
      ],
      goiY: {
        'chu>gt': { vi: 'Người nói đứng đầu câu.', en: 'The speaker comes first.' },
        'chu>nd': { vi: 'Người nói đứng đầu câu.', en: 'The speaker comes first.' },
        'chu>bo': { vi: 'Người nói đứng đầu câu.', en: 'The speaker comes first.' },
        '>gt': { vi: 'Sau người nói là động từ nói: cho biết, nói rằng, bảo, hỏi…', en: 'Next comes the reporting verb: cho biết, nói rằng, bảo, hỏi…' },
        '>nd': { vi: 'Sau động từ nói là nội dung được kể lại.', en: 'The reported content follows the reporting verb.' },
        '>bo': { vi: 'Phần cuối của nội dung đứng cuối câu.', en: 'The end of the content goes last.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } },
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe từ, chọn nghĩa đúng.', en: 'Listen, pick the meaning.' },
      luot: [
        { chu: 'Tàu đã cập hải cảng.', tu: 'hải cảng', dung: 0, tranh: [
          { bieu: '⚓', ten: 'cảng biển' },
          { bieu: '⛰️', ten: 'núi', loi: 'nghia', goiY: { vi: '“hải” = biển: hải cảng là cảng biển.', en: '“hải” = sea: hải cảng is a seaport.' } },
          { bieu: '🏠', ten: 'nhà', loi: 'nghia', goiY: { vi: '“hải” = biển: hải cảng là cảng biển.', en: '“hải” = sea: hải cảng is a seaport.' } }
        ] },
        { chu: 'Xe chạy trên quốc lộ một.', tu: 'quốc lộ', dung: 1, tranh: [
          { bieu: '👪', ten: 'gia đình', loi: 'nghia', goiY: { vi: '“quốc” = nước, “lộ” = đường: quốc lộ là đường lớn của đất nước.', en: '“quốc” = nation, “lộ” = road: national highway.' } },
          { bieu: '🛣️', ten: 'đường lớn của đất nước' },
          { bieu: '📚', ten: 'sách', loi: 'nghia', goiY: { vi: '“quốc” = nước, “lộ” = đường: quốc lộ là đường lớn của đất nước.', en: '“quốc” = nation, “lộ” = road: national highway.' } }
        ] },
        { chu: 'Tôi hay mượn sách ở thư viện.', tu: 'thư viện', dung: 2, tranh: [
          { bieu: '🏥', ten: 'bệnh viện', loi: 'nghia', goiY: { vi: '“thư” = sách, “viện” = nơi: thư viện là nơi có sách.', en: '“thư” = book, “viện” = institution: library.' } },
          { bieu: '✈️', ten: 'sân bay', loi: 'nghia', goiY: { vi: '“thư” = sách, “viện” = nơi: thư viện là nơi có sách.', en: '“thư” = book, “viện” = institution: library.' } },
          { bieu: '📚', ten: 'nơi mượn sách' }
        ] },
        { chu: 'Sơn hà gấm vóc.', tu: 'sơn hà', dung: 0, tranh: [
          { bieu: '🏞️', ten: 'núi sông, đất nước' },
          { bieu: '⚓', ten: 'cảng biển', loi: 'nghia', goiY: { vi: '“sơn” = núi, “hà” = sông: sơn hà là núi sông, đất nước.', en: '“sơn” = mountain, “hà” = river: the land, the country.' } },
          { bieu: '👪', ten: 'gia đình', loi: 'nghia', goiY: { vi: '“sơn” = núi, “hà” = sông: sơn hà là núi sông, đất nước.', en: '“sơn” = mountain, “hà” = river: the land, the country.' } }
        ] },
        { chu: 'Chúc gia đình bạn năm mới an khang.', tu: 'gia đình', dung: 1, tranh: [
          { bieu: '🛣️', ten: 'đường lớn của đất nước', loi: 'nghia', goiY: { vi: '“gia” = nhà: gia đình là những người trong nhà.', en: '“gia” = house: family.' } },
          { bieu: '👪', ten: 'những người trong nhà' },
          { bieu: '🏞️', ten: 'núi sông, đất nước', loi: 'nghia', goiY: { vi: '“gia” = nhà: gia đình là những người trong nhà.', en: '“gia” = house: family.' } }
        ] },
        { chu: 'Ngày Quốc tế Thiếu nhi là ngày 1 tháng 6.', tu: 'thiếu nhi', dung: 2, tranh: [
          { bieu: '👵', ten: 'người già', loi: 'nghia', goiY: { vi: '“thiếu” = trẻ, “nhi” = con trẻ: thiếu nhi là trẻ em.', en: '“thiếu” = young, “nhi” = child: children.' } },
          { bieu: '👩', ten: 'phụ nữ', loi: 'nghia', goiY: { vi: '“thiếu” = trẻ, “nhi” = con trẻ: thiếu nhi là trẻ em.', en: '“thiếu” = young, “nhi” = child: children.' } },
          { bieu: '🧒', ten: 'trẻ em' }
        ] }
      ] }
  ],
  doanNghe: {
    bieu: '🏛️', kieu: { vi: 'Lời hướng dẫn viên', en: 'Museum guide' },
    tinhHuong: { vi: 'Một hướng dẫn viên giới thiệu với đoàn khách ở Bảo tàng Dân tộc học Việt Nam (Hà Nội). Chú ý các từ Hán-Việt.', en: 'A guide welcomes a group at the Vietnam Museum of Ethnology in Hà Nội. Notice the Sino-Vietnamese words.' },
    cau: [
      'Kính chào quý khách. Hôm nay tôi rất vui được hướng dẫn đoàn tham quan Bảo tàng Dân tộc học Việt Nam.',
      'Như quý khách đã biết, Việt Nam có năm mươi tư dân tộc.',
      'Mỗi dân tộc có tiếng nói, trang phục, phong tục và lễ hội riêng.',
      'Trong toà nhà chính, bảo tàng trưng bày hàng nghìn hiện vật: trang phục, nhạc cụ, đồ gốm, công cụ lao động.',
      'Xin quý khách lưu ý không chạm tay vào hiện vật và không chụp ảnh có đèn.',
      'Sau đó, chúng ta sẽ ra khu vườn phía sau, nơi có nhiều ngôi nhà truyền thống được dựng lại như thật.',
      'Quý khách có thể vào trong nhà rông của người Ba Na, nhà dài của người Ê Đê và nhà sàn của người Tày.',
      'Mái nhà rông cao vút, là nơi dân làng tụ họp trong những dịp quan trọng.',
      'Vào cuối tuần, bảo tàng còn có biểu diễn múa rối nước bên một cái ao nhỏ.',
      'Múa rối nước là loại hình nghệ thuật dân gian của người Việt ở đồng bằng Bắc Bộ.',
      'Ở cửa ra, quý khách có thể ghé cửa hàng lưu niệm, nơi bán đồ thủ công do chính đồng bào các dân tộc làm ra.',
      'Chuyến tham quan kéo dài khoảng hai tiếng.',
      'Nếu quý khách có câu hỏi, xin cứ hỏi tôi bất cứ lúc nào. Xin mời quý khách đi theo tôi.'
    ],
    hoi: [
      { hoi: 'Hướng dẫn viên cho biết Việt Nam có bao nhiêu dân tộc?', chon: ['44', '54', '64'], dung: 1 },
      { hoi: 'Hướng dẫn viên nhắc khách điều gì?', chon: ['Không chụp ảnh có đèn, không chạm vào hiện vật', 'Không được nói chuyện', 'Phải mua vé thêm'], dung: 0 },
      { hoi: 'Nhà rông là nơi để làm gì?', chon: ['Bán hàng', 'Dân làng tụ họp trong dịp quan trọng', 'Biểu diễn múa rối nước'], dung: 1 },
      { hoi: 'Vì sao hướng dẫn viên dùng “quý khách”, “kính chào”?', chon: ['Vì đó là cách nói trang trọng với khách', 'Vì khách là trẻ em', 'Vì đó là từ thuần Việt'], dung: 0 }
    ]
  },
  nhiemVu: {
    loai: 'noi',
    tinhHuong: { vi: 'Bạn của bạn không đi tham quan bảo tàng cùng đoàn. Hãy kể lại cho bạn ấy nghe hướng dẫn viên đã nói gì.', en: 'A friend missed the museum visit. Tell them what the guide said.' },
    y: [
      { vi: 'Dùng: hướng dẫn viên cho biết / nói rằng / nhắc / bảo…', en: 'Use: hướng dẫn viên cho biết / nói rằng / nhắc / bảo…' },
      { vi: 'Kể ít nhất 3 điều, có từ Hán-Việt (dân tộc, hiện vật, truyền thống…).', en: 'Report at least 3 things, with Sino-Vietnamese words (dân tộc, hiện vật, truyền thống…).' },
      { vi: 'Nói thêm cảm nghĩ của bạn bằng một từ láy.', en: 'Add how you felt, using a reduplicative word.' }
    ],
    cauTruc: { vi: 'Hướng dẫn viên cho biết… · Cô ấy nói rằng… · Cô ấy nhắc chúng mình không… · Mình thấy… (từ láy)', en: 'Hướng dẫn viên cho biết… · Cô ấy nói rằng… · Cô ấy nhắc chúng mình không… · Mình thấy… (reduplicative word)' },
    mau: [
      'Hôm qua mình đi Bảo tàng Dân tộc học. Hướng dẫn viên cho biết Việt Nam có năm mươi tư dân tộc.',
      'Cô ấy nói rằng mỗi dân tộc có trang phục và phong tục riêng.',
      'Cô ấy nhắc chúng mình không chạm vào hiện vật và không chụp ảnh có đèn.',
      'Cô ấy còn bảo cuối tuần ở bảo tàng có múa rối nước.',
      'Đứng trong nhà rông cao vút, mình thấy rất bồi hồi.'
    ]
  },
  qua: {
    bieu: '🧧', ten: 'Câu đối Tết',
    dong: [
      { chu: 'Ngày Tết, nhiều gia đình treo câu đối đỏ hai bên cửa để chúc năm mới bình an.', en: 'At Tết, many families hang red couplets beside the door to wish for a peaceful new year.' },
      { chu: 'Câu đối có hai vế dài bằng nhau, từng chữ đối nhau về nghĩa và thanh điệu.', en: 'A couplet has two lines of equal length whose words match in meaning and tone.' },
      { chu: 'Ngày xưa, người ta đến xin chữ ông đồ; nay nhiều nơi vẫn có phố ông đồ mỗi dịp Tết.', en: 'People used to ask a calligrapher for characters; many places still have calligraphy streets at Tết.' },
      { chu: 'Thịt mỡ, dưa hành, câu đối đỏ. Cây nêu, tràng pháo, bánh chưng xanh.', en: 'A well-known folk couplet listing the things of an old-time Tết.', noi: true }
    ]
  },
  tiep: { href: '../cv-b4-09/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
