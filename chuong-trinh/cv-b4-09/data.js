/* Chương trình CVCEC · Bậc 4 · Bài 9 (cv-b4-09) – theo khung CVCEC duyệt 30-11-2026, soạn Đợt G (03-12-2026).
   Chủ điểm: lap-luan (viết bài nêu quan điểm). Ngữ pháp vui: ôn liên kết đoạn và không những… mà còn….
   Mọi câu, bài viết mẫu do CVCEC tự soạn. Bộ máy: chuong-trinh/cv.js.
   Bậc 4: tiếng Anh chỉ cho hướng dẫn, gợi ý và từ khó (nút EN).
   Nhiệm vụ: Viết – bài 3 đoạn (mở – thân – kết) nêu quan điểm, 9–14 câu. Bài tiếp: cv-b4-10. */
const BAI_HOC = {
  ma: 'cv-b4-09', bac: 4, so: 9, chuDiem: 'lap-luan', nutEn: true,
  nhan: { vi: 'Chương trình CVCEC · Bậc 4 · Bài 9', en: 'CVCEC Programme · Level 4 · Lesson 9' },
  ten: 'Viết bài nêu quan điểm', tenEn: 'Writing an opinion piece',
  // đối chiếu B4 · Viết 1
  mucTieu: { chu: 'Hôm nay tôi học: viết bài rõ ràng, chi tiết, giải thích quan điểm của mình.', en: 'Today’s lesson: writing a clear, detailed piece explaining your point of view.' },
  kyNang: ['nghe', 'viet', 'doc'],
  mau: {
    hinhDong: ['Theo tôi…', 'Thứ nhất…', 'Chẳng hạn…', 'Vì vậy…'],
    noi: '→',
    congThuc: [
      { chu: { vi: 'luận điểm', en: 'claim' }, nhan: true },
      { chu: '+' },
      { chu: { vi: 'lí do', en: 'reason' } },
      { chu: '+' },
      { chu: { vi: 'dẫn chứng', en: 'evidence' }, nhan: true },
      { chu: '→' },
      { chu: { vi: 'kết luận', en: 'conclusion' } }
    ],
    cau: [
      { chu: 'Theo tôi, mỗi người nên đọc sách ít nhất hai mươi phút mỗi ngày.', en: 'Claim: “Theo tôi…” states your opinion.' },
      { chu: 'Chẳng hạn, một người đọc mỗi ngày có thể đọc hết hơn mười cuốn sách một năm.', en: 'Evidence: “Chẳng hạn…” gives an example.' },
      { chu: 'Có người cho rằng đọc sách tốn thời gian. Tuy nhiên, hai mươi phút không phải là nhiều.', en: 'Counter-argument: mention the other view, then answer it with “Tuy nhiên”.' }
    ],
    tuMoi: [
      { chu: 'quan điểm', nhan: { vi: 'cách nhìn, ý kiến của mình', en: 'point of view' }, en: 'quan điểm = point of view · luận điểm = claim · dẫn chứng = evidence · phản bác = rebut · thuyết phục = persuade' },
      { chu: 'luận điểm', nhan: { vi: 'ý chính mình muốn chứng minh', en: 'claim' } },
      { chu: 'dẫn chứng', nhan: { vi: 'ví dụ, số liệu để chứng minh', en: 'evidence' } },
      { chu: 'phản bác', nhan: { vi: 'nói lại ý kiến khác bằng lí lẽ', en: 'rebut' } },
      { chu: 'thuyết phục', nhan: { vi: 'làm người khác đồng ý', en: 'persuade' } }
    ],
    ghiNho: { vi: 'Bài 3 đoạn: Mở bài – nêu vấn đề và quan điểm (Theo tôi… / Tôi cho rằng…). Thân bài – 2 lí do có dẫn chứng (Thứ nhất… Thứ hai… / Hơn nữa… Chẳng hạn…), thêm một ý kiến khác và phản bác (Có người cho rằng… Tuy nhiên…). Kết bài – khẳng định lại (Vì vậy… / Tóm lại…).', en: 'Three paragraphs: Introduction – the issue and your view (Theo tôi… / Tôi cho rằng…). Body – two reasons with evidence (Thứ nhất… Thứ hai… / Hơn nữa… Chẳng hạn…), plus an opposing view and your answer (Có người cho rằng… Tuy nhiên…). Conclusion – restate your view (Vì vậy… / Tóm lại…).' }
  },
  troChoi: [
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ nối hợp lập luận.', en: 'Choose the right argument word.' },
      luot: [
        { truoc: 'Đường phố ngày càng đông xe.', sau: ', thành phố nên có thêm làn đường cho xe đạp.', chon: ['Chẳng hạn', 'Theo tôi', 'Tuy nhiên'], dung: 1,
          goiY: [
            { vi: 'Câu đầu nêu ý kiến của mình: “Theo tôi”.', en: 'The first sentence states your view: “Theo tôi”.' }, null,
            { vi: 'Chưa có ý nào để nói ngược; nêu ý kiến: “Theo tôi”.', en: 'There’s nothing to contrast yet; state your view: “Theo tôi”.' }
          ] },
        { truoc: 'Đi xe đạp tốt cho sức khoẻ.', sau: ', đạp xe ba mươi phút mỗi ngày giúp tim khoẻ hơn.', chon: ['Chẳng hạn', 'Tóm lại', 'Tuy nhiên'], dung: 0,
          goiY: [ null,
            { vi: 'Câu sau là một ví dụ cụ thể: “Chẳng hạn”.', en: 'The next sentence is a specific example: “Chẳng hạn”.' },
            { vi: 'Câu sau cùng chiều, là ví dụ: “Chẳng hạn”.', en: 'The next sentence agrees, it’s an example: “Chẳng hạn”.' }
          ] },
        { truoc: 'Xe đạp không những rẻ', sau: 'không làm ô nhiễm không khí.', chon: ['nhưng', 'mà còn', 'vì vậy'], dung: 1,
          goiY: [
            { vi: 'Đi với “không những” là “mà còn”.', en: '“không những” pairs with “mà còn”.' }, null,
            { vi: 'Đi với “không những” là “mà còn”.', en: '“không những” pairs with “mà còn”.' }
          ] },
        { truoc: 'Có người cho rằng đi xe đạp vào mùa hè rất nóng.', sau: ', nếu trồng thêm cây hai bên đường thì vấn đề này sẽ giảm.', chon: ['Hơn nữa', 'Tuy nhiên', 'Thứ nhất'], dung: 1,
          goiY: [
            { vi: '“Hơn nữa” thêm ý cùng chiều; ở đây phản bác: “Tuy nhiên”.', en: '“Hơn nữa” adds a similar point; here you rebut: “Tuy nhiên”.' }, null,
            { vi: 'Đây là câu phản bác ý kiến trước: “Tuy nhiên”.', en: 'This rebuts the previous view: “Tuy nhiên”.' }
          ] },
        { truoc: 'Thứ nhất, xe đạp tốt cho sức khoẻ.', sau: ', xe đạp giúp giảm tắc đường.', chon: ['Thứ hai', 'Chẳng hạn', 'Có người cho rằng'], dung: 0,
          goiY: [ null,
            { vi: 'Sau “Thứ nhất” là lí do tiếp theo: “Thứ hai”.', en: 'After “Thứ nhất” comes the next reason: “Thứ hai”.' },
            { vi: 'Đây là lí do của mình, không phải ý kiến người khác: “Thứ hai”.', en: 'This is your own reason, not someone else’s: “Thứ hai”.' }
          ] },
        { truoc: 'Xe đạp có nhiều lợi ích cho người dân và thành phố.', sau: ', chính quyền nên đầu tư cho làn xe đạp.', chon: ['Chẳng hạn', 'Vì vậy', 'Tuy nhiên'], dung: 1,
          goiY: [
            { vi: 'Đây là kết luận rút ra từ ý trước: “Vì vậy”.', en: 'This is a conclusion from the previous point: “Vì vậy”.' }, null,
            { vi: 'Câu sau cùng chiều, là kết luận: “Vì vậy”.', en: 'The next sentence agrees, it concludes: “Vì vậy”.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: lk (từ mở đầu lập luận), chu, v, bo
      luot: [
        { manh: [['Theo tôi,', 'lk'], ['học trực tuyến', 'chu'], ['rất', 'v'], ['tiện lợi.', 'bo']], tron: [2, 0, 3, 1] },
        { manh: [['Thứ nhất,', 'lk'], ['người học', 'chu'], ['tiết kiệm được', 'v'], ['thời gian đi lại.', 'bo']], tron: [3, 1, 0, 2] },
        { manh: [['Hơn nữa,', 'lk'], ['học viên', 'chu'], ['có thể xem lại', 'v'], ['bài giảng.', 'bo']], tron: [1, 3, 2, 0] },
        { manh: [['Có người cho rằng', 'lk'], ['học trực tuyến', 'chu'], ['thiếu', 'v'], ['sự gắn kết.', 'bo']], tron: [3, 2, 0, 1] },
        { manh: [['Tuy nhiên,', 'lk'], ['lớp nhỏ', 'chu'], ['vẫn có thể', 'v'], ['thảo luận sôi nổi.', 'bo']], tron: [2, 3, 1, 0] },
        { manh: [['Vì vậy,', 'lk'], ['tôi', 'chu'], ['ủng hộ', 'v'], ['việc học kết hợp.', 'bo']], tron: [2, 0, 3, 1] }
      ],
      goiY: {
        'lk>chu': { vi: 'Từ nối lập luận đứng đầu câu.', en: 'The argument word goes first.' },
        'lk>v': { vi: 'Từ nối lập luận đứng đầu câu.', en: 'The argument word goes first.' },
        'lk>bo': { vi: 'Từ nối lập luận đứng đầu câu.', en: 'The argument word goes first.' },
        '>chu': { vi: 'Sau từ nối là chủ ngữ.', en: 'The subject follows the linking word.' },
        '>v': { vi: 'Động từ đứng sau chủ ngữ.', en: 'The verb follows the subject.' },
        '>bo': { vi: 'Phần bổ sung đứng cuối câu.', en: 'The rest goes at the end.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } },
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe câu, chọn vai trò.', en: 'Listen, pick the sentence’s role.' },
      luot: [
        { chu: 'Tôi cho rằng mỗi trường học nên có vườn rau.', tu: 'luận điểm', dung: 0, tranh: [
          { bieu: '📌', ten: 'luận điểm' },
          { bieu: '📊', ten: 'dẫn chứng', loi: 'nghia', goiY: { vi: '“Tôi cho rằng…” nêu ý kiến chính: luận điểm.', en: '“Tôi cho rằng…” states the main view: a claim.' } },
          { bieu: '🏁', ten: 'kết luận', loi: 'nghia', goiY: { vi: '“Tôi cho rằng…” nêu ý kiến chính: luận điểm.', en: '“Tôi cho rằng…” states the main view: a claim.' } }
        ] },
        { chu: 'Chẳng hạn, ở trường của chị Mai, học sinh tự trồng rau cho bữa trưa.', tu: 'dẫn chứng', dung: 1, tranh: [
          { bieu: '📌', ten: 'luận điểm', loi: 'nghia', goiY: { vi: '“Chẳng hạn…” đưa ví dụ: dẫn chứng.', en: '“Chẳng hạn…” gives an example: evidence.' } },
          { bieu: '📊', ten: 'dẫn chứng' },
          { bieu: '↩️', ten: 'phản bác', loi: 'nghia', goiY: { vi: '“Chẳng hạn…” đưa ví dụ: dẫn chứng.', en: '“Chẳng hạn…” gives an example: evidence.' } }
        ] },
        { chu: 'Có người nói vườn rau tốn công. Tuy nhiên, học sinh học được nhiều điều.', tu: 'phản bác', dung: 2, tranh: [
          { bieu: '🏁', ten: 'kết luận', loi: 'nghia', goiY: { vi: '“Có người nói… Tuy nhiên…”: phản bác ý kiến khác.', en: '“Some say… However…”: a rebuttal.' } },
          { bieu: '📊', ten: 'dẫn chứng', loi: 'nghia', goiY: { vi: '“Có người nói… Tuy nhiên…”: phản bác ý kiến khác.', en: '“Some say… However…”: a rebuttal.' } },
          { bieu: '↩️', ten: 'phản bác' }
        ] },
        { chu: 'Tóm lại, vườn rau trường học mang lại nhiều lợi ích.', tu: 'kết luận', dung: 0, tranh: [
          { bieu: '🏁', ten: 'kết luận' },
          { bieu: '📌', ten: 'luận điểm', loi: 'nghia', goiY: { vi: '“Tóm lại…” khép bài: kết luận.', en: '“Tóm lại…” closes the piece: conclusion.' } },
          { bieu: '↩️', ten: 'phản bác', loi: 'nghia', goiY: { vi: '“Tóm lại…” khép bài: kết luận.', en: '“Tóm lại…” closes the piece: conclusion.' } }
        ] },
        { chu: 'Theo một khảo sát nhỏ, tám mươi phần trăm phụ huynh đồng ý.', tu: 'dẫn chứng', dung: 1, tranh: [
          { bieu: '↩️', ten: 'phản bác', loi: 'nghia', goiY: { vi: 'Số liệu khảo sát là dẫn chứng.', en: 'Survey figures are evidence.' } },
          { bieu: '📊', ten: 'dẫn chứng' },
          { bieu: '🏁', ten: 'kết luận', loi: 'nghia', goiY: { vi: 'Số liệu khảo sát là dẫn chứng.', en: 'Survey figures are evidence.' } }
        ] },
        { chu: 'Theo tôi, ai cũng nên biết bơi.', tu: 'luận điểm', dung: 2, tranh: [
          { bieu: '📊', ten: 'dẫn chứng', loi: 'nghia', goiY: { vi: '“Theo tôi…” nêu ý kiến chính: luận điểm.', en: '“Theo tôi…” states the main view: a claim.' } },
          { bieu: '↩️', ten: 'phản bác', loi: 'nghia', goiY: { vi: '“Theo tôi…” nêu ý kiến chính: luận điểm.', en: '“Theo tôi…” states the main view: a claim.' } },
          { bieu: '📌', ten: 'luận điểm' }
        ] }
      ] }
  ],
  doanNghe: {
    bieu: '🗣️', kieu: { vi: 'Tranh luận ngắn', en: 'Short debate' },
    tinhHuong: { vi: 'Trong câu lạc bộ tiếng Việt, anh Hùng và chị Emma tranh luận: học trực tuyến hay học ở lớp tốt hơn? Ghi lại luận điểm của mỗi người.', en: 'At a Vietnamese club, Hùng and Emma debate: is online or classroom learning better? Note each person’s claims.' },
    cau: [
      'Người dẫn: Hôm nay chúng ta bàn về chủ đề: học trực tuyến hay học ở lớp tốt hơn? Mời anh Hùng.',
      'Hùng: Theo tôi, học trực tuyến tốt hơn. Thứ nhất, người học không mất thời gian đi lại.',
      'Ở thành phố lớn, nhiều người mất cả tiếng đồng hồ mỗi ngày vì tắc đường.',
      'Thứ hai, học trực tuyến không những rẻ hơn mà còn cho phép xem lại bài giảng nhiều lần.',
      'Chẳng hạn, tôi vừa đi làm vừa học, tối nào rảnh thì tôi học.',
      'Người dẫn: Cảm ơn anh Hùng. Còn chị Emma thì sao?',
      'Emma: Tôi hiểu ý anh Hùng. Tuy nhiên, tôi cho rằng học ở lớp vẫn hiệu quả hơn, nhất là khi học ngoại ngữ.',
      'Trước hết, ở lớp, chúng ta được nói chuyện trực tiếp với thầy cô và bạn bè.',
      'Khi tôi phát âm sai, cô giáo sửa ngay, nhìn khẩu hình là tôi hiểu.',
      'Giờ ra chơi, chúng tôi còn trò chuyện bằng tiếng Việt với nhau, rất vui và tự nhiên.',
      'Ngoài ra, đến lớp giúp tôi giữ kỷ luật. Ở nhà, tôi dễ bị điện thoại làm mất tập trung.',
      'Có người nói đến lớp tốn thời gian. Nhưng với tôi, thời gian đi lại là lúc tôi nghe lại bài.',
      'Người dẫn: Hai ý kiến đều có lí. Có lẽ học kết hợp, vừa trực tuyến vừa ở lớp, là cách hay nhất.'
    ],
    hoi: [
      { hoi: 'Lí do thứ nhất anh Hùng đưa ra là gì?', chon: ['Không mất thời gian đi lại', 'Học trực tuyến vui hơn', 'Thầy cô giỏi hơn'], dung: 0 },
      { hoi: 'Chị Emma dùng dẫn chứng nào?', chon: ['Học phí rẻ hơn', 'Cô giáo sửa phát âm ngay khi chị nói sai', 'Chị học vào buổi tối'], dung: 1 },
      { hoi: 'Chị Emma phản bác ý “đến lớp tốn thời gian” thế nào?', chon: ['Chị có xe riêng', 'Chị dùng thời gian đi lại để nghe lại bài', 'Chị ở gần lớp'], dung: 1 },
      { hoi: 'Người dẫn kết luận ra sao?', chon: ['Học trực tuyến tốt hơn', 'Học ở lớp tốt hơn', 'Học kết hợp có lẽ là hay nhất'], dung: 2 }
    ]
  },
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [9, 14],
    tinhHuong: { vi: 'Diễn đàn khu phố hỏi ý kiến về một đề xuất (ví dụ: cấm xe máy ở phố cổ vào cuối tuần; trồng thêm cây thay bãi đỗ xe). Viết bài 3 đoạn, 9–14 câu, nêu quan điểm của bạn.', en: 'A neighbourhood forum asks for opinions on a proposal (e.g. banning motorbikes in the old quarter at weekends; trees instead of a car park). Write a 3-paragraph piece, 9–14 sentences, giving your view.' },
    y: [
      { vi: 'Đoạn 1: nêu vấn đề và quan điểm.', en: 'Paragraph 1: the issue and your view.' },
      { vi: 'Đoạn 2: 2 lí do có dẫn chứng, một ý kiến khác và phản bác.', en: 'Paragraph 2: two reasons with evidence, an opposing view and your rebuttal.' },
      { vi: 'Đoạn 3: kết luận. Xuống dòng giữa các đoạn.', en: 'Paragraph 3: conclusion. Start a new line for each paragraph.' }
    ],
    canDung: [
      { ten: { vi: 'quan điểm: theo tôi / tôi cho rằng', en: 'your view: theo tôi / tôi cho rằng' }, tu: ['theo tôi', 'tôi cho rằng', 'tôi nghĩ', 'tôi tin rằng', 'tôi ủng hộ', 'tôi phản đối'] },
      { ten: { vi: 'liên kết: thứ nhất / hơn nữa…', en: 'linking: thứ nhất / hơn nữa…' }, tu: ['thứ nhất', 'thứ hai', 'trước hết', 'ngoài ra', 'hơn nữa', 'tiếp theo'] },
      { ten: { vi: 'dẫn chứng: chẳng hạn / ví dụ', en: 'evidence: chẳng hạn / ví dụ' }, tu: ['chẳng hạn', 'ví dụ'] },
      { ten: { vi: 'phản bác: tuy nhiên / nhưng', en: 'rebuttal: tuy nhiên / nhưng' }, tu: ['tuy nhiên', 'nhưng'] },
      { ten: { vi: 'không những … mà còn', en: 'không những … mà còn' }, tu: ['mà còn'] },
      { ten: { vi: 'kết luận: vì vậy / tóm lại', en: 'conclusion: vì vậy / tóm lại' }, tu: ['vì vậy', 'tóm lại', 'do đó', 'vì thế', 'nói tóm lại'] }
    ],
    mau: 'Gần đây, khu phố cổ đề xuất cấm xe máy vào tối thứ Bảy và Chủ nhật. Nhiều người dân đồng ý, nhưng cũng có người lo lắng. Theo tôi, đây là một đề xuất đúng đắn.\nThứ nhất, cấm xe máy không những giúp phố bớt ồn mà còn làm không khí trong lành hơn. Chẳng hạn, ở phố đi bộ quanh hồ, người dân có thể đi dạo thoải mái và trẻ em được chơi an toàn. Thứ hai, du khách sẽ thích đi bộ ngắm nhà cổ, vì vậy các cửa hàng nhỏ cũng bán được nhiều hơn. Có người cho rằng cấm xe sẽ làm người dân trong phố khó đi lại. Tuy nhiên, khu phố có thể làm thẻ riêng cho người sống ở đó và mở thêm bãi gửi xe gần phố.\nTóm lại, tôi ủng hộ đề xuất này. Chính quyền nên thử trong ba tháng rồi hỏi lại ý kiến người dân. Tôi hy vọng phố cổ sẽ trở thành nơi dễ chịu hơn cho cả người dân và du khách.'
  },
  qua: {
    bieu: '🏛️', ten: 'Văn Miếu – Quốc Tử Giám',
    dong: [
      { chu: 'Văn Miếu ở Hà Nội được xây năm 1070; năm 1076, Quốc Tử Giám được lập, được xem là trường đại học đầu tiên của Việt Nam.', en: 'The Temple of Literature in Hà Nội was built in 1070; in 1076 the Imperial Academy, often called Vietnam’s first university, was founded there.' },
      { chu: 'Trong Văn Miếu có 82 tấm bia khắc tên những người đỗ tiến sĩ ngày xưa, đặt trên lưng rùa đá.', en: 'It holds 82 stone steles carved with the names of doctoral laureates, each on a stone tortoise.' },
      { chu: 'Mùa thi, nhiều học sinh đến đây cầu may và tìm cảm hứng học tập.', en: 'In exam season, many students visit for luck and inspiration.' },
      { chu: 'Hiền tài là nguyên khí của quốc gia.', en: '“Talented people are the vital energy of the nation” – carved on a stele here.', noi: true }
    ]
  },
  tiep: { href: '../cv-b4-10/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
