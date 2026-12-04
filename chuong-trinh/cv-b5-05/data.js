/* Chương trình CVCEC · Bậc 5 · Bài 5 (cv-b5-05) – theo khung CVCEC duyệt 30-11-2026, soạn Đợt G (03-12-2026).
   Chủ điểm: lich-su (di sản văn hoá). Ngữ pháp vui: ôn bị động trang trọng và văn viết (từ ngữ thuyết minh trang trọng).
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách).
   Bậc 5: hướng dẫn chỉ bằng tiếng Việt (VN); tiếng Anh chỉ ở nhãn nút, phản hồi và câu mục tiêu. Bộ máy: chuong-trinh/cv.js. */
const VN = s => ({ vi: s, en: s });
const BAI_HOC = {
  ma: 'cv-b5-05', bac: 5, so: 5, chuDiem: 'lich-su',
  nhan: { vi: 'Chương trình CVCEC · Bậc 5 · Bài 5', en: 'CVCEC Programme · Level 5 · Lesson 5' },
  ten: 'Di sản văn hoá', tenEn: 'Cultural heritage',
  mucTieu: { chu: 'Hôm nay tôi học: viết bài thuyết minh ba đoạn về một di sản, rõ ràng và đúng văn phong.', en: 'Today’s lesson: writing a clear three-paragraph description of a heritage site in the right register.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Hội An', 'được công nhận', 'là di sản', 'năm 1999.'],
    congThuc: [
      { chu: 'ai cũng biết' },
      { chu: 'được nhiều người biết đến', nhan: true }
    ],
    noi: '→',
    cau: [
      { chu: 'Phố cổ Hội An được UNESCO công nhận là Di sản Văn hoá Thế giới năm 1999.' },
      { chu: 'Chùa Cầu được xem là biểu tượng của Hội An.' },
      { chu: 'Vào đêm 14 âm lịch hằng tháng, nhiều con phố tắt đèn điện và thắp đèn lồng.' }
    ],
    tuMoi: [
      { chu: 'di sản', nhan: VN('giá trị quý báu của người xưa để lại') },
      { chu: 'bảo tồn', nhan: VN('giữ gìn cho khỏi mất, khỏi hư hỏng') },
      { chu: 'giao thoa', nhan: VN('gặp gỡ, hoà quyện giữa nhiều nền văn hoá') },
      { chu: 'du khách', nhan: VN('khách du lịch (văn viết)') }
    ]
  },
  troChoi: [
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: VN('Chọn từ hợp văn thuyết minh.'),
      luot: [
        { truoc: 'Hằng năm, phố cổ đón', sau: 'du khách trong và ngoài nước.', chon: ['cả đống', 'hàng triệu', 'khối'], dung: 1,
          goiY: [
            { vi: '“cả đống” là văn nói suồng sã.', en: '“cả đống” is very casual speech.' }, null,
            { vi: '“khối” (rất nhiều) là văn nói.', en: '“khối” (loads) is spoken style.' }
          ] },
        { truoc: 'Vịnh Hạ Long', sau: 'UNESCO công nhận là Di sản Thiên nhiên Thế giới năm 1994.', chon: ['được', 'bị', 'thì'], dung: 0,
          goiY: [ null,
            { vi: 'Được công nhận là vinh dự: dùng “được”.', en: 'Recognition is an honour: use “được”.' },
            { vi: 'Câu cần dạng bị động: “được UNESCO công nhận”.', en: 'The sentence needs the passive: “được UNESCO công nhận”.' }
          ] },
        { truoc: 'Nhã nhạc cung đình Huế', sau: 'UNESCO ghi danh năm 2003.', chon: ['bị', 'do', 'được'], dung: 2,
          goiY: [
            { vi: 'Được ghi danh là vinh dự: dùng “được”.', en: 'Being inscribed is an honour: use “được”.' },
            { vi: '“do UNESCO ghi danh” thiếu “được”; ở đây dùng “được UNESCO ghi danh”.', en: 'Here say “được UNESCO ghi danh”.' }, null
          ] },
        { truoc: 'Nhiều ngôi nhà cổ vẫn', sau: 'bảo tồn gần như nguyên vẹn.', chon: ['được', 'bị', 'đã bị'], dung: 0,
          goiY: [ null,
            { vi: 'Bảo tồn là việc tốt: dùng “được”.', en: 'Preservation is good: use “được”.' },
            { vi: 'Bảo tồn là việc tốt: dùng “được”.', en: 'Preservation is good: use “được”.' }
          ] },
        { truoc: 'Kiến trúc nơi đây', sau: 'sự giao thoa giữa văn hoá Việt, Hoa và Nhật Bản.', chon: ['nhìn giống', 'kiểu như là', 'thể hiện'], dung: 2,
          goiY: [
            { vi: '“nhìn giống” là văn nói, chưa đúng ý.', en: '“nhìn giống” is spoken and not precise.' },
            { vi: '“kiểu như là” là văn nói.', en: '“kiểu như là” is spoken filler.' }, null
          ] },
        { bieu: '🪧', boiCanh: VN('Biển thông báo ở cổng khu di tích.'),
          truoc: 'Du khách', sau: 'không chạm tay vào hiện vật.', chon: ['tha hồ', 'được đề nghị', 'bị ép'], dung: 1,
          goiY: [
            { vi: '“tha hồ” nghĩa là thoải mái, trái ý câu.', en: '“tha hồ” means freely — the opposite.' }, null,
            { vi: '“bị ép” nặng nề, không lịch sự.', en: '“bị ép” (be forced) is harsh, not polite.' }
          ] },
        { truoc: 'Nhiều lễ hội truyền thống đang', sau: 'phục dựng.', chon: ['được', 'do', 'bị'], dung: 0,
          goiY: [ null,
            { vi: 'Sau “do” phải có người làm.', en: '“do” must be followed by the doer.' },
            { vi: 'Phục dựng lễ hội là việc tốt: dùng “được”.', en: 'Reviving festivals is good: use “được”.' }
          ] }
      ] },
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: VN('Nghe hướng dẫn viên, chọn di sản.'),
      luot: [
        { chu: 'Nơi đây có gần hai nghìn hòn đảo đá vôi nổi lên giữa mặt nước xanh.', tu: 'Vịnh Hạ Long', dung: 1, tranh: [
          { bieu: '🏮', ten: 'Hội An', loi: 'nghia', goiY: { vi: '“hòn đảo đá vôi… mặt nước”: đó là vịnh biển.', en: '“limestone islands… water”: it is a bay.' } },
          { bieu: '⛰️', ten: 'Vịnh Hạ Long' },
          { bieu: '🏯', ten: 'Cố đô Huế', loi: 'nghia', goiY: { vi: '“hòn đảo đá vôi… mặt nước”: đó là vịnh biển.', en: '“limestone islands… water”: it is a bay.' } }
        ] },
        { chu: 'Phố cổ này nổi tiếng với những chiếc đèn lồng và ngôi Chùa Cầu.', tu: 'Hội An', dung: 0, tranh: [
          { bieu: '🏮', ten: 'Hội An' },
          { bieu: '🚣', ten: 'Tràng An', loi: 'nghia', goiY: { vi: 'Chùa Cầu và đèn lồng ở phố cổ Hội An.', en: 'The Bridge Pagoda and lanterns are in Hội An.' } },
          { bieu: '🏰', ten: 'Hoàng thành Thăng Long', loi: 'nghia', goiY: { vi: 'Chùa Cầu và đèn lồng ở phố cổ Hội An.', en: 'The Bridge Pagoda and lanterns are in Hội An.' } }
        ] },
        { chu: 'Đây từng là kinh đô của triều Nguyễn, có kinh thành bên bờ sông Hương.', tu: 'Cố đô Huế', dung: 2, tranh: [
          { bieu: '🏰', ten: 'Hoàng thành Thăng Long', loi: 'nghia', goiY: { vi: 'Sông Hương chảy qua Huế.', en: 'The Perfume River flows through Huế.' } },
          { bieu: '🏮', ten: 'Hội An', loi: 'nghia', goiY: { vi: 'Sông Hương chảy qua Huế.', en: 'The Perfume River flows through Huế.' } },
          { bieu: '🏯', ten: 'Cố đô Huế' }
        ] },
        { chu: 'Vườn quốc gia này có hệ thống hang động lớn, trong đó có hang Sơn Đoòng.', tu: 'Phong Nha – Kẻ Bàng', dung: 1, tranh: [
          { bieu: '⛰️', ten: 'Vịnh Hạ Long', loi: 'nghia', goiY: { vi: 'Hang Sơn Đoòng ở Phong Nha – Kẻ Bàng.', en: 'Sơn Đoòng Cave is in Phong Nha – Kẻ Bàng.' } },
          { bieu: '🦇', ten: 'Phong Nha – Kẻ Bàng' },
          { bieu: '🛕', ten: 'Mỹ Sơn', loi: 'nghia', goiY: { vi: 'Hang Sơn Đoòng ở Phong Nha – Kẻ Bàng.', en: 'Sơn Đoòng Cave is in Phong Nha – Kẻ Bàng.' } }
        ] },
        { chu: 'Khu đền tháp gạch của người Chăm nằm trong một thung lũng không xa Hội An.', tu: 'Mỹ Sơn', dung: 0, tranh: [
          { bieu: '🛕', ten: 'Mỹ Sơn' },
          { bieu: '🦇', ten: 'Phong Nha – Kẻ Bàng', loi: 'nghia', goiY: { vi: '“đền tháp gạch của người Chăm”: khu Mỹ Sơn.', en: '“Cham brick towers”: Mỹ Sơn.' } },
          { bieu: '🏯', ten: 'Cố đô Huế', loi: 'nghia', goiY: { vi: '“đền tháp gạch của người Chăm”: khu Mỹ Sơn.', en: '“Cham brick towers”: Mỹ Sơn.' } }
        ] },
        { chu: 'Du khách ngồi thuyền đi qua những hang động và cánh đồng lúa ở Ninh Bình.', tu: 'Tràng An', dung: 2, tranh: [
          { bieu: '⛰️', ten: 'Vịnh Hạ Long', loi: 'nghia', goiY: { vi: 'Ninh Bình: quần thể Tràng An.', en: 'Ninh Bình: the Tràng An complex.' } },
          { bieu: '🏮', ten: 'Hội An', loi: 'nghia', goiY: { vi: 'Ninh Bình: quần thể Tràng An.', en: 'Ninh Bình: the Tràng An complex.' } },
          { bieu: '🚣', ten: 'Tràng An' }
        ] },
        { chu: 'Khu di tích ở trung tâm Hà Nội, từng là nơi làm việc của nhiều triều vua.', tu: 'Hoàng thành Thăng Long', dung: 1, tranh: [
          { bieu: '🏯', ten: 'Cố đô Huế', loi: 'nghia', goiY: { vi: '“trung tâm Hà Nội”: Hoàng thành Thăng Long.', en: '“central Hà Nội”: the Thăng Long Citadel.' } },
          { bieu: '🏰', ten: 'Hoàng thành Thăng Long' },
          { bieu: '🛕', ten: 'Mỹ Sơn', loi: 'nghia', goiY: { vi: '“trung tâm Hà Nội”: Hoàng thành Thăng Long.', en: '“central Hà Nội”: the Thăng Long Citadel.' } }
        ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: VN('Xếp thành câu thuyết minh.'),
      // vai: chu (chủ ngữ), bd (được + động từ), dt (động từ), bo/bo2 (bổ ngữ), tg (thời gian), thuoc (của…), la (là), md (mục đích)
      luot: [
        { manh: [['Phố cổ Hội An', 'chu'], ['được UNESCO', 'bd'], ['công nhận', 'dt'], ['năm 1999.', 'tg']], tron: [2, 0, 3, 1] },
        { manh: [['Chùa Cầu', 'chu'], ['được xem là', 'bd'], ['biểu tượng', 'bo'], ['của Hội An.', 'thuoc']], tron: [3, 1, 0, 2] },
        { manh: [['Vịnh Hạ Long', 'chu'], ['nổi tiếng', 'dt'], ['với hàng nghìn', 'bo'], ['đảo đá vôi.', 'bo2']], tron: [3, 0, 2, 1] },
        { manh: [['Các di sản', 'chu'], ['cần được', 'bd'], ['bảo tồn', 'dt'], ['cho thế hệ sau.', 'md']], tron: [3, 0, 2, 1] },
        { manh: [['Nhã nhạc', 'chu'], ['là', 'la'], ['âm nhạc', 'bo'], ['cung đình', 'bo2'], ['triều Nguyễn.', 'thuoc']], tron: [4, 2, 0, 3, 1] },
        { manh: [['Khu di tích', 'chu'], ['được', 'bd'], ['mở cửa', 'dt'], ['từ tám giờ sáng.', 'tg']], tron: [2, 3, 0, 1] },
        { manh: [['Du khách', 'chu'], ['được đề nghị', 'bd'], ['giữ gìn', 'dt'], ['vệ sinh chung.', 'bo']], tron: [1, 3, 0, 2] }
      ],
      goiY: {
        'chu>bd': { vi: 'Câu bắt đầu bằng di sản (chủ ngữ).', en: 'Start with the heritage site (the subject).' },
        'bd>dt': { vi: '“được” đứng ngay trước động từ.', en: '“được” comes right before the verb.' },
        'bd>bo': { vi: '“được xem là” đứng ngay sau chủ ngữ.', en: '“được xem là” comes right after the subject.' },
        'dt>tg': { vi: 'Động từ trước, thời gian ở cuối câu.', en: 'Verb first, time at the end.' },
        'bo>thuoc': { vi: '“của…” đứng sau danh từ nó bổ nghĩa.', en: '“của…” follows the noun it describes.' },
        'bo>bo2': { vi: 'Danh từ chính trước, từ bổ nghĩa sau.', en: 'Main noun first, describing word after.' },
        'la>bo': { vi: '“là” đứng ngay sau chủ ngữ.', en: '“là” comes right after the subject.' },
        'chu': { vi: 'Câu bắt đầu bằng chủ ngữ.', en: 'Start with the subject.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  doanNghe: {
    bieu: '🏮', kieu: VN('Lời hướng dẫn viên'),
    tinhHuong: VN('Một hướng dẫn viên giới thiệu phố cổ Hội An với đoàn khách. Nghe và chọn thông tin chính.'),
    cau: [
      'Xin chào quý khách, chào mừng quý khách đến với phố cổ Hội An ở miền Trung Việt Nam.',
      'Từ thế kỷ mười sáu đến thế kỷ mười bảy, Hội An là một thương cảng sầm uất bên bờ sông Thu Bồn.',
      'Thương nhân Nhật Bản, Trung Hoa và nhiều nước phương Tây đã đến đây buôn bán, có người ở lại lập nghiệp.',
      'Chính vì vậy, kiến trúc của phố cổ thể hiện sự giao thoa giữa văn hoá Việt, Hoa và Nhật Bản.',
      'Năm 1999, phố cổ Hội An được UNESCO công nhận là Di sản Văn hoá Thế giới.',
      'Hiện nay, hơn một nghìn công trình cổ như nhà ở, hội quán, giếng nước vẫn được bảo tồn khá nguyên vẹn.',
      'Trước mặt chúng ta là Chùa Cầu, tương truyền do thương nhân Nhật Bản xây dựng vào thế kỷ mười bảy.',
      'Hình ảnh Chùa Cầu được in trên tờ tiền polime hai mươi nghìn đồng của Việt Nam.',
      'Vào đêm 14 âm lịch hằng tháng, nhiều con phố tắt đèn điện, chỉ thắp đèn lồng nhiều màu.',
      'Du khách có thể thả đèn hoa đăng trên sông và thưởng thức các món đặc sản như cao lầu, bánh mì.',
      'Để bảo vệ di sản, xe máy và ô tô không được đi vào khu phố cổ vào một số giờ trong ngày.',
      'Du khách được đề nghị ăn mặc lịch sự khi vào thăm hội quán và nhà cổ.',
      'Vé tham quan được bán tại các quầy ở đầu phố; tiền vé được dùng để trùng tu di tích.',
      'Bây giờ, mời quý khách theo tôi đến thăm một ngôi nhà cổ hơn hai trăm năm tuổi.'
    ],
    hoi: [
      { hoi: 'Vì sao kiến trúc Hội An có sự giao thoa nhiều nền văn hoá?', en: "Why does Hội An's architecture blend many cultures?", chon: ['Vì thương nhân nhiều nước từng đến buôn bán, sinh sống', 'Vì Hội An nằm gần biên giới', 'Vì UNESCO cho xây dựng lại'], dung: 0 },
      { hoi: 'Hội An được UNESCO công nhận là di sản vào năm nào?', en: "In what year did UNESCO recognise Hội An as a heritage site?", chon: ['Năm 1993', 'Năm 1999', 'Năm 2010'], dung: 1 },
      { hoi: 'Tiền vé tham quan được dùng để làm gì?', en: "What is the ticket money used for?", chon: ['Xây khách sạn mới', 'Tổ chức lễ hội', 'Trùng tu di tích'], dung: 2 },
      { hoi: 'Hướng dẫn viên đề nghị du khách điều gì khi vào hội quán, nhà cổ?', en: "What does the guide ask visitors to do in the assembly halls and old houses?", chon: ['Đi xe máy cho nhanh', 'Ăn mặc lịch sự', 'Mua đèn lồng'], dung: 1 }
    ]
  },
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [8, 16],
    tinhHuong: VN('Viết bài thuyết minh ba đoạn (khoảng 150–250 chữ) giới thiệu một di sản văn hoá hoặc thiên nhiên của Việt Nam, hoặc của nơi bạn sống, cho trang thông tin của câu lạc bộ tiếng Việt.'),
    y: [
      VN('Đoạn 1: giới thiệu di sản – ở đâu, có từ khi nào, được công nhận ra sao.'),
      VN('Đoạn 2: nét đặc sắc (kiến trúc, cảnh quan, giá trị văn hoá).'),
      VN('Đoạn 3: ý nghĩa của việc bảo tồn và lời khuyên cho du khách.')
    ],
    canDung: [
      { ten: VN('bị động: được + động từ'), tu: ['được'] },
      { ten: VN('từ ngữ thuyết minh'), tu: ['di sản', 'bảo tồn', 'du khách', 'giá trị', 'biểu tượng'] },
      { ten: VN('từ nối giữa các đoạn'), tu: ['trước hết', 'bên cạnh đó', 'ngoài ra', 'cuối cùng'] }
    ],
    mau: 'Quần thể di tích Cố đô Huế nằm bên bờ sông Hương, ở thành phố Huế.\nTừ năm 1802 đến năm 1945, Huế là kinh đô của triều Nguyễn.\nNăm 1993, quần thể di tích này được UNESCO công nhận là Di sản Văn hoá Thế giới đầu tiên của Việt Nam.\n\nTrước hết, Huế nổi tiếng với Kinh thành do vua Gia Long cho khởi công năm 1805.\nBên trong là Hoàng thành và Tử Cấm Thành, nơi vua và hoàng gia sinh sống, làm việc.\nNgoài ra, các lăng tẩm như lăng Minh Mạng, lăng Tự Đức được xây dựng hài hoà với núi đồi, sông nước.\nNhã nhạc cung đình Huế cũng được UNESCO ghi danh năm 2003.\n\nCuối cùng, việc bảo tồn di sản Huế có ý nghĩa rất lớn đối với văn hoá dân tộc.\nNhiều công trình bị hư hại theo thời gian đang được trùng tu cẩn thận.\nDu khách được đề nghị giữ gìn vệ sinh, không viết, vẽ lên tường và tôn trọng quy định của khu di tích.'
  },
  qua: {
    bieu: '🏮', ten: 'Phố cổ Hội An',
    dong: [
      { chu: 'Đèn lồng Hội An được làm bằng khung tre, bọc vải lụa nhiều màu.' },
      { chu: 'Chùa Cầu là cây cầu có mái che, nối hai bờ một con lạch nhỏ trong phố cổ.' },
      { chu: 'Đêm phố cổ, Hội An lung linh ánh đèn lồng.', noi: true }
    ]
  },
  tiep: { href: '../cv-b5-06/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
