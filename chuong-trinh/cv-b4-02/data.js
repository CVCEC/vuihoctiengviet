/* Chương trình CVCEC · Bậc 4 · Bài 2 (cv-b4-02) – theo khung CVCEC duyệt 30-11-2026, soạn Đợt G (03-12-2026).
   Chủ điểm: xa-hoi (công nghệ và mạng xã hội). Ngữ pháp vui: không những … mà còn (np-b4-khong-nhung); ôn bị / được.
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách, không chép báo). Bộ máy: chuong-trinh/cv.js.
   Bậc 4: tiếng Anh chỉ cho hướng dẫn, gợi ý và từ khó (nút EN). Nhiệm vụ: Viết (bài chẵn) – đoạn 8–12 câu nêu lợi và hại.
   Bài tiếp: cv-b4-03. */
const BAI_HOC = {
  ma: 'cv-b4-02', bac: 4, so: 2, chuDiem: 'xa-hoi', nutEn: true,
  nhan: { vi: 'Chương trình CVCEC · Bậc 4 · Bài 2', en: 'CVCEC Programme · Level 4 · Lesson 2' },
  ten: 'Công nghệ và mạng xã hội', tenEn: 'Technology and social media',
  // đối chiếu B4 · Đọc 1, B4 · Viết 2
  mucTieu: { chu: 'Hôm nay tôi học: đọc bài báo và nêu lợi, hại của một vấn đề.', en: 'Today’s lesson: reading an article and explaining the pros and cons of an issue.' },
  kyNang: ['nghe', 'doc', 'viet'],
  mau: {
    hinhDong: ['Điện thoại', 'không những để gọi', 'mà còn', 'để học.'],
    congThuc: [
      { chu: 'không những', nhan: true },
      { chu: { vi: 'điều A', en: 'A' } },
      { chu: 'mà còn', nhan: true },
      { chu: { vi: 'điều B (thêm vào)', en: 'B (in addition)' } }
    ],
    cau: [
      { chu: 'Mạng xã hội không những giúp ta giữ liên lạc mà còn giúp tìm việc.', en: 'Social media not only helps us stay in touch but also helps us find jobs.' },
      { chu: 'Dùng điện thoại quá nhiều không những hại mắt mà còn làm ta ngủ kém.', en: 'Using your phone too much not only harms your eyes but also makes you sleep badly.' },
      { chu: 'Tin giả không chỉ sai sự thật mà còn lan rất nhanh.', en: 'Fake news is not only untrue but also spreads very fast.' }
    ],
    tuMoi: [
      { chu: 'lợi ích', nhan: { vi: 'điều tốt, điều có ích', en: 'benefit' }, en: 'lợi ích = benefit · tác hại = harm · tin giả = fake news · thông tin cá nhân = personal information · nghiện = addicted' },
      { chu: 'tác hại', nhan: { vi: 'điều xấu, điều có hại', en: 'harm' } },
      { chu: 'tin giả', nhan: { vi: 'tin sai sự thật', en: 'fake news' } },
      { chu: 'thông tin cá nhân', nhan: { vi: 'tên, địa chỉ, số điện thoại của mình', en: 'personal information' } },
      { chu: 'nghiện', nhan: { vi: 'không bỏ được', en: 'addicted' } }
    ],
    ghiNho: { vi: '“không những A mà còn B”: B là điều thêm vào, cùng chiều với A (cùng tốt hoặc cùng xấu). Cũng nói: “không chỉ … mà còn …”.', en: '“không những A mà còn B” = not only A but also B; A and B point the same way. Also: “không chỉ … mà còn …”.' }
  },
  troChoi: [
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Ứng dụng này không những miễn phí', sau: 'rất dễ dùng.', chon: ['nhưng', 'mà còn', 'vì'], dung: 1,
          goiY: [
            { vi: '“nhưng” nói ý trái ngược; ở đây hai ý cùng tốt: “mà còn”.', en: '“nhưng” shows contrast; here both points are good: “mà còn”.' }, null,
            { vi: 'Có “không những” ở trước thì vế sau dùng “mà còn”.', en: 'After “không những”, the second part takes “mà còn”.' }
          ] },
        { truoc: 'Học trực tuyến', sau: 'tiết kiệm thời gian mà còn tiết kiệm tiền.', chon: ['không những', 'tuy', 'càng'], dung: 0,
          goiY: [ null,
            { vi: '“tuy” đi với “nhưng”; có “mà còn” thì dùng “không những”.', en: '“tuy” pairs with “nhưng”; with “mà còn”, use “không những”.' },
            { vi: '“càng” đi với “càng”; có “mà còn” thì dùng “không những”.', en: '“càng” pairs with “càng”; with “mà còn”, use “không những”.' }
          ] },
        { truoc: 'Ngồi trước màn hình lâu không những mỏi mắt mà còn dễ', sau: 'đau lưng.', chon: ['được', 'bị', 'đã'], dung: 1,
          goiY: [
            { vi: 'Đau lưng là điều không mong muốn: dùng “bị”.', en: 'Back pain is unwanted: use “bị”.' }, null,
            { vi: 'Sau “dễ”, nói điều không mong muốn: “dễ bị đau lưng”.', en: 'After “dễ”, an unwanted thing: “dễ bị đau lưng”.' }
          ] },
        { truoc: 'Không nên đăng địa chỉ nhà lên mạng, vì đó là thông tin', sau: 'của bạn.', chon: ['miễn phí', 'cá nhân', 'mới nhất'], dung: 1,
          goiY: [
            { vi: 'Địa chỉ nhà là thông tin riêng của mỗi người: “cá nhân”.', en: 'Your home address is private: “cá nhân” (personal).' }, null,
            { vi: 'Địa chỉ nhà là thông tin riêng của mỗi người: “cá nhân”.', en: 'Your home address is private: “cá nhân” (personal).' }
          ] },
        { truoc: 'Mạng xã hội có nhiều lợi ích; tuy nhiên, nó cũng có không ít', sau: '.', chon: ['ứng dụng', 'lợi ích', 'tác hại'], dung: 2,
          goiY: [
            { vi: '“tuy nhiên” báo ý ngược lại: lợi ích → tác hại.', en: '“tuy nhiên” signals the opposite: benefits → harms.' },
            { vi: '“tuy nhiên” báo ý ngược lại: lợi ích → tác hại.', en: '“tuy nhiên” signals the opposite: benefits → harms.' }, null
          ] },
        { truoc: 'Nhiều người dùng điện thoại suốt ngày, đến mức bị', sau: 'mạng xã hội.', chon: ['nghiện', 'thích', 'học'], dung: 0,
          goiY: [ null,
            { vi: 'Dùng suốt ngày, không bỏ được, lại có “bị”: “nghiện”.', en: 'All day, can’t stop, and “bị” before it: “nghiện” (addicted).' },
            { vi: 'Dùng suốt ngày, không bỏ được, lại có “bị”: “nghiện”.', en: 'All day, can’t stop, and “bị” before it: “nghiện” (addicted).' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (chủ ngữ), kn (không những / không chỉ [+ A]), a (điều A), mc (mà còn), b (điều B)
      luot: [
        { manh: [['Mạng xã hội', 'chu'], ['không những giúp kết nối', 'kn'], ['mà còn', 'mc'], ['giúp học tập.', 'b']], tron: [3, 1, 0, 2] },
        { manh: [['Điện thoại thông minh', 'chu'], ['không những để gọi', 'kn'], ['mà còn', 'mc'], ['để chụp ảnh.', 'b']], tron: [2, 0, 3, 1] },
        { manh: [['Tin giả', 'chu'], ['không những sai sự thật', 'kn'], ['mà còn', 'mc'], ['gây hoang mang.', 'b']], tron: [1, 3, 2, 0] },
        { manh: [['Thức khuya lướt mạng', 'chu'], ['không những mệt', 'kn'], ['mà còn', 'mc'], ['hại mắt.', 'b']], tron: [3, 2, 0, 1] },
        { manh: [['Học trực tuyến', 'chu'], ['không những', 'kn'], ['tiện', 'a'], ['mà còn', 'mc'], ['rẻ.', 'b']], tron: [4, 2, 0, 3, 1] },
        { manh: [['Chị ấy', 'chu'], ['không chỉ', 'kn'], ['đọc báo điện tử', 'a'], ['mà còn', 'mc'], ['viết bài trên mạng.', 'b']], tron: [2, 4, 1, 3, 0] }
      ],
      goiY: {
        '>kn': { vi: '“không những / không chỉ” đứng ngay sau chủ ngữ.', en: '“không những / không chỉ” comes right after the subject.' },
        '>a': { vi: 'Điều A đứng ngay sau “không những / không chỉ”.', en: 'A comes right after “không những / không chỉ”.' },
        '>mc': { vi: '“mà còn” đứng sau điều A, trước điều B.', en: '“mà còn” comes after A and before B.' },
        '>b': { vi: 'Điều B (điều thêm vào) đứng cuối câu.', en: 'B (the extra point) goes at the end.' },
        'chu': { vi: 'Câu bắt đầu bằng chủ ngữ (người, vật được nói đến).', en: 'Start with the subject.' },
        'khac': { vi: 'Xem lại thứ tự: chủ ngữ – không những A – mà còn B.', en: 'Check the order: subject – không những A – mà còn B.' }
      } },
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe câu, chọn tranh.', en: 'Listen, pick the picture.' },
      luot: [
        { chu: 'Tối nào tôi cũng gọi video cho bố mẹ ở xa.', tu: 'giữ liên lạc', dung: 0, tranh: [
          { bieu: '📱', ten: 'giữ liên lạc' },
          { bieu: '🛒', ten: 'mua sắm trực tuyến', loi: 'nghia', goiY: { vi: 'Nghe lại: “gọi video cho bố mẹ”.', en: 'Listen again: a video call to parents.' } },
          { bieu: '💻', ten: 'học trực tuyến', loi: 'nghia', goiY: { vi: 'Nghe lại: “gọi video cho bố mẹ”.', en: 'Listen again: a video call to parents.' } }
        ] },
        { chu: 'Tôi đặt mua sách trên mạng, hai ngày sau là có hàng.', tu: 'mua sắm trực tuyến', dung: 1, tranh: [
          { bieu: '📱', ten: 'giữ liên lạc', loi: 'nghia', goiY: { vi: 'Nghe lại: “đặt mua sách trên mạng”.', en: 'Listen again: ordering books online.' } },
          { bieu: '🛒', ten: 'mua sắm trực tuyến' },
          { bieu: '😴', ten: 'mất ngủ', loi: 'nghia', goiY: { vi: 'Nghe lại: “đặt mua sách trên mạng”.', en: 'Listen again: ordering books online.' } }
        ] },
        { chu: 'Lớp tiếng Việt của tôi học qua mạng vào mỗi tối thứ ba.', tu: 'học trực tuyến', dung: 2, tranh: [
          { bieu: '🔒', ten: 'bảo mật', loi: 'nghia', goiY: { vi: 'Nghe lại: “lớp tiếng Việt học qua mạng”.', en: 'Listen again: an online Vietnamese class.' } },
          { bieu: '🛒', ten: 'mua sắm trực tuyến', loi: 'nghia', goiY: { vi: 'Nghe lại: “lớp tiếng Việt học qua mạng”.', en: 'Listen again: an online Vietnamese class.' } },
          { bieu: '💻', ten: 'học trực tuyến' }
        ] },
        { chu: 'Bài đăng này nói sai sự thật nhưng có hàng nghìn lượt chia sẻ.', tu: 'tin giả', dung: 0, tranh: [
          { bieu: '📰', ten: 'tin giả' },
          { bieu: '🔒', ten: 'bảo mật', loi: 'nghia', goiY: { vi: 'Nghe lại: “nói sai sự thật”.', en: 'Listen again: “untrue”.' } },
          { bieu: '😴', ten: 'mất ngủ', loi: 'nghia', goiY: { vi: 'Nghe lại: “nói sai sự thật”.', en: 'Listen again: “untrue”.' } }
        ] },
        { chu: 'Đừng bao giờ đưa mật khẩu cho người lạ.', tu: 'bảo mật', dung: 1, tranh: [
          { bieu: '📰', ten: 'tin giả', loi: 'nghia', goiY: { vi: '“Mật khẩu” liên quan đến bảo mật.', en: '“Mật khẩu” (password) is about security.' } },
          { bieu: '🔒', ten: 'bảo mật' },
          { bieu: '📱', ten: 'giữ liên lạc', loi: 'nghia', goiY: { vi: '“Mật khẩu” liên quan đến bảo mật.', en: '“Mật khẩu” (password) is about security.' } }
        ] },
        { chu: 'Lướt điện thoại đến hai giờ sáng nên hôm sau tôi rất mệt.', tu: 'mất ngủ', dung: 2, tranh: [
          { bieu: '💻', ten: 'học trực tuyến', loi: 'nghia', goiY: { vi: 'Nghe lại: “đến hai giờ sáng … rất mệt”.', en: 'Listen again: until 2 am … very tired.' } },
          { bieu: '📰', ten: 'tin giả', loi: 'nghia', goiY: { vi: 'Nghe lại: “đến hai giờ sáng … rất mệt”.', en: 'Listen again: until 2 am … very tired.' } },
          { bieu: '😴', ten: 'mất ngủ' }
        ] }
      ] }
  ],
  doanNghe: {
    bieu: '🎙️', kieu: { vi: 'Phỏng vấn trên đài', en: 'Radio interview' },
    tinhHuong: { vi: 'Phóng viên hỏi hai người về thói quen dùng mạng xã hội. Chú ý thái độ của mỗi người.', en: 'A reporter asks two people about their social media habits. Notice each speaker’s attitude.' },
    cau: [
      'Phóng viên: Chào chị Mai, mỗi ngày chị dùng mạng xã hội bao lâu?',
      'Chị Mai: Khoảng một tiếng thôi, chủ yếu để làm việc.',
      'Tôi bán quần áo trên mạng, nên mạng xã hội không những giúp tôi tìm khách mà còn tiết kiệm tiền thuê cửa hàng.',
      'Tôi thấy rất hài lòng, công việc thuận lợi hơn trước nhiều.',
      'Buổi tối, tôi còn dành nửa tiếng đọc tin tức và học cách chụp ảnh sản phẩm cho đẹp.',
      'Phóng viên: Còn anh Dũng, anh nghĩ sao?',
      'Anh Dũng: Thật lòng mà nói, tôi hơi lo.',
      'Con trai tôi mười lăm tuổi, cầm điện thoại từ sáng đến tối.',
      'Cháu không những ngủ muộn mà còn ít nói chuyện với gia đình.',
      'Có lần cháu tin một tin giả và chia sẻ cho cả lớp.',
      'Sau đó cô giáo phải giải thích lại cho các bạn, cháu rất xấu hổ.',
      'Phóng viên: Vậy theo anh, có nên cấm trẻ em dùng mạng xã hội không?',
      'Anh Dũng: Không, cấm thì không được.',
      'Gia đình tôi đã thống nhất là không dùng điện thoại trong bữa cơm và sau mười giờ tối.',
      'Chị Mai: Tôi đồng ý với anh Dũng, quan trọng là biết dùng có giới hạn.',
      'Mạng xã hội giống như con dao, dùng đúng thì có ích, dùng sai thì có hại.',
      'Phóng viên: Xin cảm ơn hai anh chị đã chia sẻ.'
    ],
    hoi: [
      { hoi: 'Chị Mai dùng mạng xã hội chủ yếu để làm gì?', chon: ['Để xem phim', 'Để làm việc, bán hàng', 'Để chơi trò chơi'], dung: 1 },
      { hoi: 'Thái độ của chị Mai với mạng xã hội thế nào?', chon: ['Hài lòng', 'Lo lắng', 'Tức giận'], dung: 0 },
      { hoi: 'Anh Dũng lo điều gì?', chon: ['Mạng ở nhà quá chậm', 'Anh không biết bán hàng trên mạng', 'Con anh dùng điện thoại quá nhiều'], dung: 2 },
      { hoi: 'Gia đình anh Dũng đã thống nhất điều gì?', chon: ['Cấm con dùng mạng xã hội', 'Không dùng điện thoại trong bữa cơm và sau mười giờ tối', 'Chỉ dùng điện thoại vào cuối tuần'], dung: 1 }
    ]
  },
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [8, 12],
    tinhHuong: { vi: 'Trang tin của câu lạc bộ tiếng Việt hỏi: “Mạng xã hội: lợi hay hại?” Viết một đoạn 8–12 câu nêu lợi và hại, rồi nói ý kiến của bạn.', en: 'The Vietnamese club’s newsletter asks: “Social media: good or bad?” Write a paragraph of 8–12 sentences on the pros and cons, then give your opinion.' },
    y: [
      { vi: 'Mở đầu: nêu vấn đề.', en: 'Opening: introduce the issue.' },
      { vi: 'Ít nhất hai lợi ích và hai tác hại, có ví dụ.', en: 'At least two benefits and two harms, with examples.' },
      { vi: 'Kết: ý kiến của bạn (theo tôi…).', en: 'Close with your opinion (theo tôi…).' }
    ],
    canDung: [
      { ten: { vi: 'không những … mà còn / không chỉ … mà còn', en: 'không những … mà còn / không chỉ … mà còn' }, tu: ['mà còn'] },
      { ten: { vi: 'nói lợi: lợi ích, có ích, giúp…', en: 'a benefit word: lợi ích, có ích, giúp…' }, tu: ['lợi ích', 'có ích', 'có lợi', 'giúp'] },
      { ten: { vi: 'nói hại: tác hại, có hại, gây…', en: 'a harm word: tác hại, có hại, gây…' }, tu: ['tác hại', 'có hại', 'gây', 'hại'] },
      { ten: { vi: 'nối ý ngược: tuy nhiên / nhưng / mặt khác', en: 'a contrast link: tuy nhiên / nhưng / mặt khác' }, tu: ['tuy nhiên', 'nhưng', 'mặt khác', 'ngược lại'] },
      { ten: { vi: 'nêu ý kiến: theo tôi / tôi cho rằng', en: 'your opinion: theo tôi / tôi cho rằng' }, tu: ['theo tôi', 'tôi cho rằng', 'tôi nghĩ', 'tôi thấy'] }
    ],
    mau: 'Ngày nay, hầu như ai cũng dùng mạng xã hội. Mạng xã hội có nhiều lợi ích. Trước hết, nó không những giúp ta giữ liên lạc với gia đình ở xa mà còn giúp ta kết bạn mới. Nhiều người còn dùng mạng xã hội để học ngoại ngữ, tìm việc làm hoặc bán hàng. Tuy nhiên, mạng xã hội cũng có không ít tác hại. Dùng quá nhiều dễ gây mất ngủ, mỏi mắt và làm ta ít trò chuyện với người bên cạnh. Ngoài ra, tin giả trên mạng lan rất nhanh và có thể làm nhiều người hoang mang. Thông tin cá nhân của chúng ta cũng có thể bị lộ. Theo tôi, mạng xã hội có ích hay có hại là do cách mỗi người sử dụng. Chúng ta nên đặt giới hạn thời gian và kiểm tra thông tin trước khi chia sẻ.'
  },
  qua: {
    bieu: '⌨️', ten: 'Chữ Quốc ngữ',
    dong: [
      { chu: 'Chữ Quốc ngữ viết bằng chữ cái La-tinh, có thêm dấu thanh và các chữ ă, â, đ, ê, ô, ơ, ư.', en: 'Chữ Quốc ngữ uses the Latin alphabet, with tone marks and the letters ă, â, đ, ê, ô, ơ, ư.' },
      { chu: 'Từ trang giấy viết tay, ngày nay chữ Quốc ngữ có mặt trên bàn phím điện thoại và máy tính.', en: 'From handwritten pages, Quốc ngữ is now on every phone and computer keyboard.' },
      { chu: 'Gõ tiếng Việt có dấu không những dễ đọc mà còn lịch sự.', en: 'Typing Vietnamese with tone marks is not only easier to read but also more polite.', noi: true }
    ]
  },
  tiep: { href: '../cv-b4-03/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
