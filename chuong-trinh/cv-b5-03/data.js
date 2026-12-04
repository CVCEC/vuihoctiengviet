/* Chương trình CVCEC · Bậc 5 · Bài 3 (cv-b5-03) – theo khung CVCEC duyệt 30-11-2026, soạn Đợt G (03-12-2026).
   Chủ điểm: cong-viec (họp bàn: đồng ý và phản bác). Ngữ pháp vui: tuy nhiên / do đó / mặt khác.
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách). Tên người, công ty trong bài đều là giả.
   Bậc 5: hướng dẫn chỉ bằng tiếng Việt (VN); tiếng Anh chỉ ở nhãn nút, phản hồi và câu mục tiêu. Bộ máy: chuong-trinh/cv.js. */
const VN = s => ({ vi: s, en: s });
const BAI_HOC = {
  ma: 'cv-b5-03', bac: 5, so: 3, chuDiem: 'cong-viec',
  nhan: { vi: 'Chương trình CVCEC · Bậc 5 · Bài 3', en: 'CVCEC Programme · Level 5 · Lesson 3' },
  ten: 'Họp bàn: đồng ý và phản bác', tenEn: 'Meetings: agreeing and disagreeing',
  mucTieu: { chu: 'Hôm nay tôi học: đồng ý, phản bác lịch sự và viết bản tóm tắt cuộc họp có lập luận nhiều chiều.', en: 'Today’s lesson: agreeing and disagreeing politely and writing a meeting summary that weighs several sides.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Ý tưởng hay.', 'Tuy nhiên,', 'chi phí', 'còn cao.'],
    congThuc: [
      { chu: VN('ý thứ nhất') },
      { chu: 'tuy nhiên · mặt khác · do đó', nhan: true },
      { chu: VN('ý tiếp theo') }
    ],
    noi: '→',
    cau: [
      { chu: 'Tôi đồng ý về mục tiêu. Tuy nhiên, thời hạn ba tuần hơi gấp.' },
      { chu: 'Quảng cáo trên mạng rẻ; mặt khác, nó giúp tiếp cận khách hàng trẻ.' },
      { chu: 'Ngân sách có hạn, do đó chúng ta nên làm từng bước.' }
    ],
    tuMoi: [
      { chu: 'tuy nhiên', nhan: VN('nêu ý ngược lại với ý trước') },
      { chu: 'mặt khác', nhan: VN('thêm một khía cạnh khác của vấn đề') },
      { chu: 'do đó', nhan: VN('nêu kết quả, kết luận') },
      { chu: 'biên bản', nhan: VN('văn bản ghi lại nội dung cuộc họp') }
    ]
  },
  troChoi: [
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: VN('Chọn từ nối đúng.'),
      luot: [
        { truoc: 'Kế hoạch của chị rất chi tiết.', sau: ', tôi lo rằng thời hạn hai tuần là quá ngắn.', chon: ['Tuy nhiên', 'Do đó', 'Chẳng hạn'], dung: 0,
          goiY: [ null,
            { vi: 'Ý sau trái với ý trước, không phải kết quả.', en: 'The second idea contrasts with the first; it is not a result.' },
            { vi: '“Chẳng hạn” dùng để nêu ví dụ.', en: '“Chẳng hạn” introduces an example.' }
          ] },
        { truoc: 'Ngân sách năm nay giảm mười phần trăm.', sau: ', chúng ta phải bớt một hội chợ.', chon: ['Tuy nhiên', 'Chẳng hạn', 'Do đó'], dung: 2,
          goiY: [
            { vi: 'Bớt hội chợ là kết quả của việc giảm ngân sách.', en: 'Dropping a fair is the result of the cut.' },
            { vi: '“Chẳng hạn” dùng để nêu ví dụ.', en: '“Chẳng hạn” introduces an example.' }, null
          ] },
        { truoc: 'Mở chi nhánh mới giúp tiếp cận khách hàng ở miền Trung.', sau: ', đây cũng là cơ hội tuyển thêm nhân viên địa phương.', chon: ['Mặt khác', 'Tuy nhiên', 'Do đó'], dung: 0,
          goiY: [ null,
            { vi: 'Ý sau không trái ý trước; “cũng” cho thấy ý được thêm vào.', en: 'No contrast here; “cũng” shows an added point.' },
            { vi: '“cũng” cho thấy ý thêm vào, không phải kết quả.', en: '“cũng” shows an added point, not a result.' }
          ] },
        { truoc: 'Phần lớn thành viên đồng ý với phương án A.', sau: ', phương án này sẽ được trình lên giám đốc vào thứ Hai.', chon: ['Mặt khác', 'Do đó', 'Tuy nhiên'], dung: 1,
          goiY: [
            { vi: 'Trình lên giám đốc là kết quả của việc mọi người đồng ý.', en: 'Sending it up is the result of the agreement.' }, null,
            { vi: 'Ý sau không trái ý trước.', en: 'The second idea does not contrast.' }
          ] },
        { truoc: 'Làm việc từ xa giúp tiết kiệm thời gian đi lại.', sau: ', nhiều người lại thấy khó trao đổi với đồng nghiệp.', chon: ['Tuy nhiên', 'Mặt khác', 'Do đó'], dung: 0, cungDung: [1],
          ghiChu: { vi: 'Cả “Tuy nhiên” và “Mặt khác” đều được: ý sau nêu mặt trái của vấn đề.', en: 'Both “Tuy nhiên” and “Mặt khác” work: the second idea shows the other side.' },
          goiY: [ null, null,
            { vi: 'Ý sau trái với ý trước, không phải kết quả.', en: 'The second idea contrasts; it is not a result.' }
          ] },
        { bieu: '🙋', boiCanh: VN('Phản bác lịch sự trong cuộc họp.'),
          truoc: 'Tôi hiểu ý anh,', sau: 'tôi nghĩ chúng ta nên thử ở một cửa hàng trước.', chon: ['đến cả', 'do đó', 'nhưng'], dung: 2,
          goiY: [
            { vi: '“đến cả” dùng để nhấn mạnh, cần “cũng”.', en: '“đến cả” is for emphasis and needs “cũng”.' },
            { vi: 'Ý sau là ý khác, không phải kết quả.', en: 'The second idea differs; it is not a result.' }, null
          ] },
        { truoc: 'Khách hàng phàn nàn nhiều về thời gian giao hàng.', sau: ', từ tháng sau công ty sẽ hợp tác với một đơn vị vận chuyển mới.', chon: ['Do đó', 'Tuy nhiên', 'Mặt khác'], dung: 0,
          goiY: [ null,
            { vi: 'Đổi đơn vị vận chuyển là kết quả của lời phàn nàn.', en: 'Changing the carrier is the result of the complaints.' },
            { vi: 'Đổi đơn vị vận chuyển là kết quả của lời phàn nàn.', en: 'Changing the carrier is the result of the complaints.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: VN('Xếp thành câu nói trong cuộc họp.'),
      // vai: nt (từ nối), chu (chủ ngữ), dt (động từ), bo (bổ ngữ), vn (vế nguyên nhân), tt (trạng từ, thái độ), mo (mở lời), cuoi (được không?), muc (mức độ), ng, kq, dt2
      luot: [
        { manh: [['Tôi', 'chu'], ['hoàn toàn', 'tt'], ['đồng ý', 'dt'], ['với ý kiến', 'bo'], ['của chị.', 'ng']], tron: [2, 4, 0, 3, 1] },
        { manh: [['Tuy nhiên,', 'nt'], ['chúng ta', 'chu'], ['cần xem lại', 'dt'], ['chi phí.', 'bo']], tron: [2, 3, 1, 0] },
        { manh: [['Ngân sách', 'chu'], ['có hạn,', 'vn'], ['do đó', 'nt'], ['ta nên', 'dt'], ['làm từng bước.', 'bo']], tron: [3, 0, 4, 2, 1] },
        { manh: [['Mặt khác,', 'nt'], ['phương án này', 'chu'], ['còn giúp', 'dt'], ['tiết kiệm', 'bo'], ['thời gian.', 'kq']], tron: [2, 4, 0, 3, 1] },
        { manh: [['Xin lỗi,', 'mo'], ['cho tôi', 'chu'], ['nói thêm', 'dt'], ['một ý', 'bo'], ['được không?', 'cuoi']], tron: [3, 4, 0, 2, 1] },
        { manh: [['Tôi', 'chu'], ['e rằng', 'tt'], ['kế hoạch này', 'bo'], ['hơi', 'muc'], ['tốn kém.', 'kq']], tron: [4, 0, 3, 1, 2] },
        { manh: [['Cuộc họp', 'chu'], ['đã thống nhất', 'dt'], ['chọn', 'dt2'], ['phương án B.', 'bo']], tron: [3, 1, 0, 2] }
      ],
      goiY: {
        'nt>chu': { vi: 'Từ nối đứng đầu câu, có dấu phẩy ở sau.', en: 'The linking word opens the sentence, followed by a comma.' },
        'nt>dt': { vi: 'Từ nối đứng đầu câu, có dấu phẩy ở sau.', en: 'The linking word opens the sentence, followed by a comma.' },
        'nt>bo': { vi: 'Từ nối đứng đầu câu, có dấu phẩy ở sau.', en: 'The linking word opens the sentence, followed by a comma.' },
        'vn>nt': { vi: 'Nêu nguyên nhân trước, rồi mới đến “do đó”.', en: 'State the cause first, then “do đó”.' },
        'nt>dt2': { vi: '“do đó” đứng giữa nguyên nhân và kết quả.', en: '“do đó” sits between cause and result.' },
        'mo>chu': { vi: 'Mở lời lịch sự bằng “Xin lỗi”.', en: 'Open politely with “Xin lỗi”.' },
        '>cuoi': { vi: '“được không?” đứng cuối câu hỏi.', en: '“được không?” goes at the end of the question.' },
        'tt>dt': { vi: 'Từ chỉ thái độ (hoàn toàn) đứng trước động từ.', en: 'The attitude word (hoàn toàn) comes before the verb.' },
        'muc>kq': { vi: '“hơi” đứng ngay trước tính từ.', en: '“hơi” comes right before the adjective.' },
        'chu': { vi: 'Câu bắt đầu bằng chủ ngữ.', en: 'Start with the subject.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } },
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: VN('Nghe, đoán thái độ người nói.'),
      luot: [
        { chu: 'Tôi hoàn toàn ủng hộ đề xuất này, ta nên bắt đầu ngay.', tu: 'đồng ý', dung: 0, tranh: [
          { bieu: '👍', ten: 'đồng ý' },
          { bieu: '✋', ten: 'phản bác', loi: 'nghia', goiY: { vi: '“hoàn toàn ủng hộ” là đồng ý.', en: '“hoàn toàn ủng hộ” means fully support.' } },
          { bieu: '🤔', ten: 'phân vân', loi: 'nghia', goiY: { vi: '“nên bắt đầu ngay”: người nói đã quyết.', en: '“let’s start now”: the speaker has decided.' } }
        ] },
        { chu: 'Ý tưởng thì hay, nhưng tôi e rằng chúng ta chưa đủ người để làm.', tu: 'phản bác', dung: 1, tranh: [
          { bieu: '👍', ten: 'đồng ý', loi: 'nghia', goiY: { vi: '“…thì hay, nhưng tôi e rằng…” là cách phản bác lịch sự.', en: '“…is good, but I’m afraid…” is a polite way to disagree.' } },
          { bieu: '✋', ten: 'phản bác' },
          { bieu: '🤔', ten: 'phân vân', loi: 'nghia', goiY: { vi: '“…thì hay, nhưng tôi e rằng…” là cách phản bác lịch sự.', en: '“…is good, but I’m afraid…” is a polite way to disagree.' } }
        ] },
        { chu: 'Để tôi suy nghĩ thêm, tôi chưa chắc phương án nào tốt hơn.', tu: 'phân vân', dung: 2, tranh: [
          { bieu: '👍', ten: 'đồng ý', loi: 'nghia', goiY: { vi: '“chưa chắc” là còn phân vân.', en: '“chưa chắc” (not sure yet) means undecided.' } },
          { bieu: '✋', ten: 'phản bác', loi: 'nghia', goiY: { vi: '“chưa chắc” là còn phân vân.', en: '“chưa chắc” (not sure yet) means undecided.' } },
          { bieu: '🤔', ten: 'phân vân' }
        ] },
        { chu: 'Tôi rất hiểu mong muốn của nhóm. Tuy nhiên, thời điểm này có lẽ chưa thích hợp.', tu: 'phản bác', dung: 0, tranh: [
          { bieu: '✋', ten: 'phản bác' },
          { bieu: '👍', ten: 'đồng ý', loi: 'nghia', goiY: { vi: 'Sau “Tuy nhiên” là ý không đồng ý, nói tránh.', en: 'After “Tuy nhiên” comes a softened disagreement.' } },
          { bieu: '🤔', ten: 'phân vân', loi: 'nghia', goiY: { vi: 'Sau “Tuy nhiên” là ý không đồng ý, nói tránh.', en: 'After “Tuy nhiên” comes a softened disagreement.' } }
        ] },
        { chu: 'Chị nói rất đúng, đây chính là điều tôi cũng muốn đề xuất.', tu: 'đồng ý', dung: 2, tranh: [
          { bieu: '🤔', ten: 'phân vân', loi: 'nghia', goiY: { vi: '“rất đúng… cũng muốn đề xuất” là đồng ý.', en: '“quite right… I wanted to suggest it too” means agreeing.' } },
          { bieu: '✋', ten: 'phản bác', loi: 'nghia', goiY: { vi: '“rất đúng… cũng muốn đề xuất” là đồng ý.', en: '“quite right… I wanted to suggest it too” means agreeing.' } },
          { bieu: '👍', ten: 'đồng ý' }
        ] },
        { chu: 'Phương án nào cũng có cái lợi riêng, tôi cần xem thêm số liệu rồi mới quyết.', tu: 'phân vân', dung: 1, tranh: [
          { bieu: '👍', ten: 'đồng ý', loi: 'nghia', goiY: { vi: '“cần xem thêm… rồi mới quyết”: chưa quyết.', en: '“need more data before deciding”: undecided.' } },
          { bieu: '🤔', ten: 'phân vân' },
          { bieu: '✋', ten: 'phản bác', loi: 'nghia', goiY: { vi: '“cần xem thêm… rồi mới quyết”: chưa quyết.', en: '“need more data before deciding”: undecided.' } }
        ] },
        { chu: 'Về nguyên tắc thì được, nhưng chúng ta có nên xem lại ngân sách không?', tu: 'phản bác', dung: 1, tranh: [
          { bieu: '👍', ten: 'đồng ý', loi: 'nghia', goiY: { vi: 'Câu hỏi “có nên xem lại… không?” là phản bác không nói thẳng.', en: 'The question “shouldn’t we review…?” is an indirect objection.' } },
          { bieu: '✋', ten: 'phản bác' },
          { bieu: '🤔', ten: 'phân vân', loi: 'nghia', goiY: { vi: 'Câu hỏi “có nên xem lại… không?” là phản bác không nói thẳng.', en: 'The question “shouldn’t we review…?” is an indirect objection.' } }
        ] }
      ] }
  ],
  doanNghe: {
    bieu: '🗂️', kieu: VN('Cuộc họp nhóm'),
    tinhHuong: VN('Nhóm tiếp thị của Công ty Gạo Ngon họp bàn cách giới thiệu sản phẩm mới. Chú ý ý kiến không nói thẳng.'),
    cau: [
      'Chị Lan: Chào cả nhóm. Hôm nay chúng ta bàn cách giới thiệu dòng gạo hữu cơ mới trong quý tới.',
      'Tôi đề xuất mở một gian hàng lớn ở hội chợ nông sản tại Thành phố Hồ Chí Minh vào tháng Ba.',
      'Năm ngoái, nhiều công ty cùng ngành có gian hàng ở hội chợ này và đón rất đông khách tham quan.',
      'Anh Minh: Ý tưởng này rất hay, khách đến hội chợ đều là người quan tâm đến thực phẩm sạch.',
      'Tuy nhiên, tôi e rằng chi phí thuê gian hàng năm nay đã tăng gần gấp đôi.',
      'Nếu dồn hết ngân sách vào hội chợ, chúng ta sẽ không còn tiền để quảng cáo trên mạng.',
      'Chị Hoa: Tôi đồng ý với anh Minh về chi phí. Mặt khác, khách hàng trẻ bây giờ chủ yếu mua sắm qua điện thoại.',
      'Hay là chúng ta thử làm một loạt video ngắn về cánh đồng và người nông dân trồng lúa?',
      'Chị Lan: Video thì gần gũi thật, nhưng liệu khách lớn tuổi có xem không nhỉ?',
      'Anh Minh: Vì vậy tôi nghĩ nên kết hợp: thuê một gian hàng nhỏ ở hội chợ và dành một phần ngân sách cho video.',
      'Chị Hoa: Như thế vừa gặp được khách quen, vừa tiếp cận được khách trẻ.',
      'Chị Lan: Được, tôi thấy đây là phương án hợp lý nhất. Do đó, chúng ta thống nhất chọn cách kết hợp.',
      'Anh Minh sẽ liên hệ ban tổ chức hội chợ, chị Hoa lên kịch bản ba video đầu tiên.',
      'Thứ Sáu tuần sau, mỗi người gửi kế hoạch chi tiết cho tôi để trình giám đốc.'
    ],
    hoi: [
      { hoi: 'Anh Minh phản bác ý của chị Lan bằng cách nào?', en: "How does Mr Minh argue against Ms Lan's idea?", chon: ['Nói thẳng là ý kiến sai', 'Khen ý tưởng rồi nêu lo ngại về chi phí', 'Im lặng, không nói gì'], dung: 1 },
      { hoi: 'Câu “liệu khách lớn tuổi có xem không nhỉ?” cho thấy chị Lan…', en: "The question “would older customers even watch it?” shows that Ms Lan…", chon: ['còn băn khoăn về ý quay video', 'rất thích ý quay video', 'muốn bỏ hội chợ'], dung: 0 },
      { hoi: 'Cuộc họp quyết định điều gì?', en: "What does the meeting decide?", chon: ['Chỉ quảng cáo trên mạng', 'Thuê gian hàng lớn ở hội chợ', 'Kết hợp gian hàng nhỏ và video'], dung: 2 },
      { hoi: 'Ai lên kịch bản video?', en: "Who writes the video script?", chon: ['Chị Lan', 'Chị Hoa', 'Anh Minh'], dung: 1 }
    ]
  },
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [8, 16],
    tinhHuong: VN('Bạn là thư ký cuộc họp vừa nghe. Viết bản tóm tắt cuộc họp gửi giám đốc, khoảng 150–250 chữ: nêu các ý kiến, lý do, quyết định và việc cần làm.'),
    y: [
      VN('Mở đầu: thời gian, thành phần, nội dung cuộc họp.'),
      VN('Các ý kiến trái chiều và lý do, nối bằng “tuy nhiên”, “mặt khác”.'),
      VN('Quyết định (“do đó…”), người phụ trách và thời hạn.')
    ],
    canDung: [
      { ten: VN('tuy nhiên'), tu: ['tuy nhiên'] },
      { ten: VN('mặt khác'), tu: ['mặt khác'] },
      { ten: VN('do đó / vì vậy'), tu: ['do đó', 'vì vậy'] },
      { ten: VN('từ ngữ cuộc họp'), tu: ['thống nhất', 'quyết định', 'đề xuất'] }
    ],
    mau: 'Tóm tắt cuộc họp nhóm tiếp thị\nSáng thứ Hai, nhóm tiếp thị gồm chị Lan, anh Minh và chị Hoa đã họp bàn cách giới thiệu dòng gạo hữu cơ mới.\nChị Lan đề xuất thuê một gian hàng lớn ở hội chợ nông sản vào tháng Ba.\nAnh Minh đánh giá cao ý tưởng này vì khách đến hội chợ quan tâm đến thực phẩm sạch.\nTuy nhiên, anh lo rằng chi phí thuê gian hàng đã tăng gần gấp đôi so với năm ngoái.\nChị Hoa đồng ý với anh Minh về chi phí.\nMặt khác, chị cho rằng khách hàng trẻ chủ yếu mua sắm qua điện thoại, nên đề xuất làm một loạt video ngắn.\nSau khi trao đổi, nhóm nhận thấy mỗi cách đều có ưu điểm riêng.\nDo đó, cuộc họp thống nhất kết hợp hai cách: thuê gian hàng nhỏ ở hội chợ và dành một phần ngân sách cho video.\nAnh Minh phụ trách liên hệ ban tổ chức hội chợ, chị Hoa viết kịch bản ba video đầu tiên.\nKế hoạch chi tiết sẽ được gửi chị Lan trước thứ Sáu tuần sau để trình giám đốc.'
  },
  qua: {
    bieu: '🏛️', ten: 'Đình làng',
    dong: [
      { chu: 'Đình là ngôi nhà chung của làng quê Bắc Bộ.' },
      { chu: 'Xưa kia, dân làng họp ở sân đình để bàn việc chung: đắp đê, sửa đường, mở hội làng.' },
      { chu: 'Việc chung của làng, cả làng cùng bàn.', noi: true }
    ]
  },
  tiep: { href: '../cv-b5-04/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
