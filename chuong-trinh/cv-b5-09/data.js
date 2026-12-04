/* Chương trình CVCEC · Bậc 5 · Bài 9 (cv-b5-09) – theo khung CVCEC duyệt 30-11-2026, soạn Đợt G (03-12-2026).
   Chủ điểm: cong-viec (báo cáo và bài luận). Ngữ pháp vui: ôn tuy nhiên / do đó / mặt khác và văn viết.
   Số liệu trong bài là của một khảo sát giả định do CVCEC soạn để luyện tập, không phải số liệu thật.
   Bậc 5: hướng dẫn chỉ bằng tiếng Việt (VN); tiếng Anh chỉ ở nhãn nút, phản hồi và câu mục tiêu. Bộ máy: chuong-trinh/cv.js. */
const VN = s => ({ vi: s, en: s });
const BAI_HOC = {
  ma: 'cv-b5-09', bac: 5, so: 9, chuDiem: 'cong-viec',
  nhan: { vi: 'Chương trình CVCEC · Bậc 5 · Bài 9', en: 'CVCEC Programme · Level 5 · Lesson 9' },
  ten: 'Báo cáo và bài luận', tenEn: 'Reports and essays',
  mucTieu: { chu: 'Hôm nay tôi học: viết bài luận có mở bài, thân bài, kết bài và lập luận chặt chẽ.', en: 'Today’s lesson: writing an essay with an introduction, body and conclusion and a tight argument.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Trước hết,', 'Tuy nhiên,', 'Do đó,', 'Tóm lại,'],
    congThuc: [
      { chu: VN('mở bài: nêu vấn đề') },
      { chu: VN('thân bài: luận điểm + dẫn chứng') },
      { chu: VN('kết bài: tóm lại, đề xuất') }
    ],
    noi: '→',
    cau: [
      { chu: 'Trước hết, bài viết trình bày thực trạng đọc sách của thanh niên hiện nay.' },
      { chu: 'Số người học trực tuyến tăng mạnh. Tuy nhiên, tỉ lệ hoàn thành khoá học vẫn còn thấp.' },
      { chu: 'Tóm lại, đọc sách vẫn là thói quen cần được khuyến khích ở mọi lứa tuổi.' }
    ],
    tuMoi: [
      { chu: 'luận điểm', nhan: VN('ý chính cần chứng minh trong một đoạn') },
      { chu: 'dẫn chứng', nhan: VN('số liệu, ví dụ làm rõ luận điểm') },
      { chu: 'khảo sát', nhan: VN('hỏi nhiều người để thu thập số liệu') },
      { chu: 'đề xuất', nhan: VN('đưa ra giải pháp, ý kiến để người khác xem xét') }
    ]
  },
  troChoi: [
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: VN('Chọn từ nối hoặc từ văn viết.'),
      luot: [
        { truoc: 'Số người học trực tuyến tăng mạnh.', sau: ', tỉ lệ hoàn thành khoá học vẫn còn thấp.', chon: ['Do đó', 'Tuy nhiên', 'Trước hết'], dung: 1,
          goiY: [
            { vi: '“Do đó” nêu kết quả; ở đây hai ý trái ngược nhau.', en: '“Do đó” gives a result; here the two ideas contrast.' }, null,
            { vi: '“Trước hết” mở đầu một chuỗi ý, không nối hai ý trái ngược.', en: '“Trước hết” opens a list, it does not contrast.' }
          ] },
        { truoc: 'Thư viện mở cửa đến 21 giờ.', sau: ', số sinh viên đến đọc sách buổi tối tăng gấp đôi.', chon: ['Do đó', 'Mặt khác', 'Tuy nhiên'], dung: 0,
          goiY: [ null,
            { vi: '“Mặt khác” thêm một ý mới; ở đây câu sau là kết quả.', en: '“Mặt khác” adds a new point; here the second sentence is a result.' },
            { vi: 'Hai ý không trái ngược: câu sau là kết quả của câu trước.', en: 'No contrast: the second sentence is a result of the first.' }
          ] },
        { truoc: 'Làm việc từ xa giúp tiết kiệm thời gian đi lại.', sau: ', nhân viên còn chủ động sắp xếp công việc hơn.', chon: ['Tuy nhiên', 'Tóm lại', 'Mặt khác'], dung: 2,
          goiY: [
            { vi: 'Câu sau bổ sung một lợi ích nữa, không trái ngược.', en: 'The second sentence adds another benefit; no contrast.' },
            { vi: '“Tóm lại” dùng ở kết bài.', en: '“Tóm lại” belongs in the conclusion.' }, null
          ] },
        { truoc: 'Mở bài.', sau: ', bài viết trình bày thực trạng đọc sách của thanh niên hiện nay.', chon: ['Trước hết', 'Tuy nhiên', 'Do đó'], dung: 0,
          goiY: [ null,
            { vi: 'Câu mở đầu chưa có ý nào để phản bác.', en: 'An opening sentence has nothing to contrast with yet.' },
            { vi: 'Câu mở đầu chưa có nguyên nhân để nêu kết quả.', en: 'An opening sentence has no cause to follow from.' }
          ] },
        { truoc: 'Kết quả khảo sát', sau: 'phần lớn người tham gia hài lòng với dịch vụ.', chon: ['nói là', 'cho thấy', 'bảo'], dung: 1,
          goiY: [
            { vi: '“Nói là” thuộc văn nói; báo cáo dùng “cho thấy”.', en: '“Nói là” is spoken style; reports use “cho thấy”.' }, null,
            { vi: '“Bảo” thuộc văn nói; báo cáo dùng “cho thấy”.', en: '“Bảo” is spoken style; reports use “cho thấy”.' }
          ] },
        { truoc: 'Theo khảo sát của nhóm,', sau: '60% hộ gia đình có ít nhất một tủ sách.', chon: ['cỡ', 'tầm tầm', 'khoảng'], dung: 2,
          goiY: [
            { vi: '“Cỡ” thuộc văn nói; văn viết dùng “khoảng”.', en: '“Cỡ” is spoken style; written style uses “khoảng”.' },
            { vi: '“Tầm tầm” thuộc văn nói; văn viết dùng “khoảng”.', en: '“Tầm tầm” is spoken style; written style uses “khoảng”.' }, null
          ] },
        { truoc: 'Đọc sách giúp mở mang hiểu biết và rèn sự tập trung.', sau: ', đọc sách vẫn là thói quen cần được khuyến khích ở mọi lứa tuổi.', chon: ['Tóm lại', 'Mặt khác', 'Trước hết'], dung: 0,
          goiY: [ null,
            { vi: 'Đây là câu kết luận, không thêm ý mới.', en: 'This is a concluding sentence, not a new point.' },
            { vi: 'Đây là câu kết luận, không phải câu mở đầu.', en: 'This is a concluding sentence, not an opening one.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: VN('Xếp câu văn viết.'),
      luot: [
        { manh: [['Trước hết,', 'a'], ['bài viết', 'b'], ['trình bày', 'c'], ['kết quả', 'd'], ['khảo sát năm nay.', 'e']], tron: [2, 4, 0, 3, 1] },
        { manh: [['Kết quả', 'a'], ['khảo sát', 'b'], ['cho thấy', 'c'], ['phần lớn học viên', 'd'], ['học vào buổi tối.', 'e']], tron: [3, 0, 4, 1, 2] },
        { manh: [['Tuy nhiên,', 'a'], ['tỉ lệ', 'b'], ['hoàn thành khoá học', 'c'], ['vẫn còn', 'd'], ['khá thấp.', 'e']], tron: [4, 2, 0, 3, 1] },
        { manh: [['Do đó,', 'a'], ['nhóm', 'b'], ['đề xuất', 'c'], ['mở thêm', 'd'], ['lớp cuối tuần.', 'e']], tron: [1, 3, 4, 0, 2] },
        { manh: [['Mặt khác,', 'a'], ['học trực tuyến', 'b'], ['giúp người học', 'c'], ['tiết kiệm', 'd'], ['thời gian đi lại.', 'e']], tron: [3, 4, 1, 2, 0] },
        { manh: [['Theo số liệu', 'a'], ['của nhóm,', 'b'], ['khoảng 60%', 'c'], ['người tham gia', 'd'], ['đọc sách mỗi tuần.', 'e']], tron: [2, 0, 4, 1, 3] },
        { manh: [['Tóm lại,', 'a'], ['việc đọc sách', 'b'], ['cần được', 'c'], ['khuyến khích', 'd'], ['ở mọi lứa tuổi.', 'e']], tron: [4, 1, 3, 0, 2] }
      ],
      goiY: {
        '>a': { vi: 'Từ nối có dấu phẩy đứng đầu câu.', en: 'The linking word with a comma starts the sentence.' },
        '>e': { vi: 'Phần có dấu chấm đứng cuối câu.', en: 'The part with the full stop goes last.' },
        'khac': { vi: 'Từ nối → chủ ngữ → động từ → bổ ngữ.', en: 'Linker → subject → verb → complement.' }
      } },
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: VN('Nghe câu, chọn vai trò trong bài luận.'),
      luot: [
        { chu: 'Ngày nay, học trực tuyến đã trở thành lựa chọn của nhiều người đi làm. Bài viết này bàn về lợi ích và hạn chế của hình thức học ấy.', tu: 'mở bài', dung: 0, tranh: [
          { bieu: '🚪', ten: 'mở bài' },
          { bieu: '📊', ten: 'dẫn chứng', loi: 'nghia', goiY: { vi: 'Câu giới thiệu vấn đề và nói bài sẽ bàn gì: mở bài.', en: 'It introduces the issue and what the essay will discuss: introduction.' } },
          { bieu: '🏁', ten: 'kết bài', loi: 'nghia', goiY: { vi: 'Câu giới thiệu vấn đề và nói bài sẽ bàn gì: mở bài.', en: 'It introduces the issue and what the essay will discuss: introduction.' } }
        ] },
        { chu: 'Theo khảo sát của nhóm, 72% học viên cho biết họ học vào buổi tối sau giờ làm.', tu: 'dẫn chứng', dung: 2, tranh: [
          { bieu: '💡', ten: 'luận điểm', loi: 'nghia', goiY: { vi: 'Có số liệu cụ thể: đây là dẫn chứng.', en: 'It gives specific figures: evidence.' } },
          { bieu: '🚪', ten: 'mở bài', loi: 'nghia', goiY: { vi: 'Có số liệu cụ thể: đây là dẫn chứng.', en: 'It gives specific figures: evidence.' } },
          { bieu: '📊', ten: 'dẫn chứng' }
        ] },
        { chu: 'Lợi ích lớn nhất của học trực tuyến là giúp người học chủ động về thời gian.', tu: 'luận điểm', dung: 1, tranh: [
          { bieu: '⚖️', ten: 'ý phản biện', loi: 'nghia', goiY: { vi: 'Câu nêu ý chính của một đoạn: luận điểm.', en: 'It states the main idea of a paragraph: a key point.' } },
          { bieu: '💡', ten: 'luận điểm' },
          { bieu: '📊', ten: 'dẫn chứng', loi: 'nghia', goiY: { vi: 'Câu nêu ý chính của một đoạn: luận điểm.', en: 'It states the main idea of a paragraph: a key point.' } }
        ] },
        { chu: 'Tuy nhiên, có ý kiến cho rằng học trực tuyến làm người học thiếu sự gắn kết với thầy cô và bạn bè.', tu: 'ý phản biện', dung: 0, tranh: [
          { bieu: '⚖️', ten: 'ý phản biện' },
          { bieu: '🏁', ten: 'kết bài', loi: 'nghia', goiY: { vi: '“Tuy nhiên, có ý kiến cho rằng…”: nêu ý trái chiều.', en: '“However, some argue…”: an opposing view.' } },
          { bieu: '🚪', ten: 'mở bài', loi: 'nghia', goiY: { vi: '“Tuy nhiên, có ý kiến cho rằng…”: nêu ý trái chiều.', en: '“However, some argue…”: an opposing view.' } }
        ] },
        { chu: 'Do đó, nhóm đề xuất kết hợp học trực tuyến với một buổi gặp mặt mỗi tháng.', tu: 'đề xuất', dung: 2, tranh: [
          { bieu: '📊', ten: 'dẫn chứng', loi: 'nghia', goiY: { vi: '“Nhóm đề xuất…”: đưa ra giải pháp.', en: '“The group proposes…”: a solution.' } },
          { bieu: '⚖️', ten: 'ý phản biện', loi: 'nghia', goiY: { vi: '“Nhóm đề xuất…”: đưa ra giải pháp.', en: '“The group proposes…”: a solution.' } },
          { bieu: '📝', ten: 'đề xuất' }
        ] },
        { chu: 'Tóm lại, học trực tuyến có nhiều ưu điểm nhưng cần được tổ chức hợp lý để đạt hiệu quả.', tu: 'kết bài', dung: 1, tranh: [
          { bieu: '💡', ten: 'luận điểm', loi: 'nghia', goiY: { vi: '“Tóm lại…”: câu kết bài.', en: '“In short…”: the conclusion.' } },
          { bieu: '🏁', ten: 'kết bài' },
          { bieu: '🚪', ten: 'mở bài', loi: 'nghia', goiY: { vi: '“Tóm lại…”: câu kết bài.', en: '“In short…”: the conclusion.' } }
        ] },
        { chu: 'Chẳng hạn, một học viên ở Toronto vừa đi làm vừa hoàn thành khoá học tiếng Việt trong sáu tháng.', tu: 'dẫn chứng', dung: 0, tranh: [
          { bieu: '📊', ten: 'dẫn chứng' },
          { bieu: '📝', ten: 'đề xuất', loi: 'nghia', goiY: { vi: '“Chẳng hạn…”: nêu ví dụ cụ thể làm dẫn chứng.', en: '“For example…”: a concrete example as evidence.' } },
          { bieu: '🏁', ten: 'kết bài', loi: 'nghia', goiY: { vi: '“Chẳng hạn…”: nêu ví dụ cụ thể làm dẫn chứng.', en: '“For example…”: a concrete example as evidence.' } }
        ] }
      ] }
  ],
  doanNghe: {
    bieu: '📊', kieu: VN('Bài trình bày số liệu'),
    tinhHuong: VN('Chị Ngọc trình bày kết quả khảo sát (giả định) của câu lạc bộ đọc sách. Nghe và ghi chú các con số.'),
    cau: [
      'Kính thưa các anh chị, sau đây tôi xin trình bày kết quả khảo sát về thói quen đọc sách của hội viên câu lạc bộ.',
      'Khảo sát được thực hiện trong tháng Mười, với tổng cộng hai trăm người tham gia.',
      'Trước hết, về thời gian đọc, khoảng 60% người tham gia đọc sách ít nhất một lần mỗi tuần.',
      'Tuy nhiên, chỉ 15% đọc mỗi ngày, phần lớn trong số này là người đã nghỉ hưu.',
      'Về hình thức, sách giấy vẫn được ưa chuộng nhất, chiếm gần một nửa số câu trả lời.',
      'Sách điện tử đứng thứ hai, còn sách nói đang tăng nhanh, nhất là ở nhóm người đi làm.',
      'Nhiều người cho biết họ nghe sách nói trên đường đi làm hoặc khi nấu ăn.',
      'Về khó khăn, lý do được nhắc đến nhiều nhất là không có thời gian.',
      'Mặt khác, gần 30% cho rằng họ không biết chọn sách nào phù hợp.',
      'Đây là con số đáng chú ý, vì câu lạc bộ có thể giúp giải quyết vấn đề này.',
      'Do đó, ban điều hành đề xuất hai việc.',
      'Thứ nhất, mỗi tháng câu lạc bộ sẽ giới thiệu ba cuốn sách, kèm một bài tóm tắt ngắn.',
      'Thứ hai, câu lạc bộ sẽ tổ chức buổi trao đổi trực tuyến vào tối thứ Năm cuối tháng, để người bận rộn cũng tham gia được.',
      'Tóm lại, hội viên vẫn yêu sách, nhưng cần được hỗ trợ để biến việc đọc thành thói quen hằng ngày.',
      'Xin cảm ơn các anh chị đã lắng nghe, tôi rất mong nhận được ý kiến góp ý.'
    ],
    hoi: [
      { hoi: 'Có bao nhiêu người tham gia khảo sát?', en: "How many people took part in the survey?", chon: ['Sáu mươi người', 'Hai trăm người', 'Ba trăm người'], dung: 1 },
      { hoi: 'Bao nhiêu phần trăm người tham gia đọc sách mỗi ngày?', en: "What percentage of participants read every day?", chon: ['15%', '30%', '60%'], dung: 0 },
      { hoi: 'Hình thức đọc nào đang tăng nhanh ở nhóm người đi làm?', en: "Which way of reading is growing fast among working people?", chon: ['Sách giấy', 'Báo in', 'Sách nói'], dung: 2 },
      { hoi: 'Vì sao câu lạc bộ đề xuất giới thiệu ba cuốn sách mỗi tháng?', en: "Why does the club suggest introducing three books a month?", chon: ['Vì hội viên không thích sách giấy', 'Vì gần 30% không biết chọn sách phù hợp', 'Vì thư viện sắp đóng cửa'], dung: 1 }
    ]
  },
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [8, 16],
    tinhHuong: VN('Viết một bài luận ngắn (khoảng 150–250 chữ) về đề tài: “Học trực tuyến: lợi ích và hạn chế”. Bài có ba phần: mở bài, thân bài, kết bài.'),
    y: [
      VN('Mở bài: nêu vấn đề và điều bài viết sẽ bàn.'),
      VN('Thân bài: ít nhất hai luận điểm, có dẫn chứng, có một ý phản biện.'),
      VN('Kết bài: tóm lại và đưa ra đề xuất.')
    ],
    canDung: [
      { ten: VN('nêu ý trái chiều: tuy nhiên'), tu: ['tuy nhiên'] },
      { ten: VN('nêu kết quả: do đó'), tu: ['do đó'] },
      { ten: VN('thêm ý: mặt khác'), tu: ['mặt khác'] },
      { ten: VN('kết bài: tóm lại'), tu: ['tóm lại'] }
    ],
    mau: 'Ngày nay, học trực tuyến đã trở thành lựa chọn quen thuộc của nhiều người đi làm. Bài viết này bàn về lợi ích và hạn chế của hình thức học ấy.\nTrước hết, học trực tuyến giúp người học chủ động về thời gian và địa điểm. Chẳng hạn, một nhân viên văn phòng có thể học vào buổi tối sau giờ làm mà không cần đi lại. Mặt khác, chi phí của các khoá học trực tuyến thường thấp hơn lớp học truyền thống.\nTuy nhiên, hình thức này cũng có những hạn chế nhất định. Người học dễ mất tập trung khi ngồi trước màn hình một mình. Ngoài ra, họ ít có cơ hội trao đổi trực tiếp với giáo viên và bạn học, do đó kỹ năng nói thường tiến bộ chậm hơn.\nTóm lại, học trực tuyến mang lại nhiều lợi ích nhưng không thể thay thế hoàn toàn lớp học trực tiếp. Theo tôi, người học nên kết hợp cả hai hình thức, chẳng hạn học trực tuyến hằng ngày và tham gia một buổi gặp mặt mỗi tháng.'
  },
  qua: {
    bieu: '🏛️', ten: 'Thư viện Quốc gia Việt Nam',
    dong: [
      { chu: 'Thư viện Quốc gia Việt Nam ở Hà Nội được thành lập năm 1917, là một trong những thư viện lâu đời nhất cả nước.' },
      { chu: 'Mỗi năm, nhiều sinh viên và nhà nghiên cứu đến đây đọc sách, tra cứu tài liệu.' },
      { chu: 'Học, học nữa, học mãi.', noi: true }
    ]
  },
  tiep: { href: '../cv-b5-10/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
