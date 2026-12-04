/* Chương trình CVCEC · Bậc 3 · Bài 5 (cv-b3-05) – Đợt G (CVCEC giao 03-12-2026), theo khuôn Bậc 2.
   Chủ điểm: que-huong (đi lại ở Việt Nam). Ngữ pháp vui: nếu … thì … (bài trọng tâm của điểm np-b3-neu-thi).
   Nhiệm vụ: Viết (email ngắn hỏi phòng trống). Đoạn nghe: thông báo ở ga Hà Nội (tên khách sạn, email trong bài là giả: @vidu.vn).
   Mọi câu, trò chơi do CVCEC tự soạn. Song ngữ (nutEn). Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'cv-b3-05', bac: 3, so: 5, chuDiem: 'que-huong', nutEn: true,
  nhan: { vi: 'Chương trình CVCEC · Bậc 3 · Bài 5', en: 'CVCEC Programme · Level 3 · Lesson 5' },
  ten: 'Đi lại ở Việt Nam', tenEn: 'Travelling around Vietnam',
  mucTieu: { chu: 'Hôm nay tôi học: đặt vé, đặt phòng và xử lý tình huống khi đi lại.', en: 'Today’s lesson: booking tickets and rooms and handling situations when travelling.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Nếu', 'lỡ tàu', 'thì', 'anh đổi vé nhé.'],
    congThuc: [
      { chu: 'Nếu', nhan: true },
      { chu: { vi: 'điều kiện', en: 'condition' } },
      { chu: 'thì', nhan: true },
      { chu: { vi: 'kết quả', en: 'result' } }
    ],
    cau: [
      { chu: 'Nếu chị đặt phòng sớm thì giá sẽ rẻ hơn.', en: 'If you book the room early, the price will be cheaper.' },
      { chu: 'Nếu lỡ tàu thì anh đổi sang chuyến sau nhé.', en: 'If you miss the train, change to the next one.' },
      { chu: 'Chị gọi cho tôi nếu cần giúp đỡ.', en: 'Call me if you need help. (result first, then “nếu” + condition – no “thì”)' }
    ],
    tuMoi: [
      { chu: 'khởi hành', nhan: { vi: 'bắt đầu đi', en: 'to depart' } },
      { chu: 'hành lý', nhan: { vi: 'đồ mang theo khi đi xa', en: 'luggage' } },
      { chu: 'toa', nhan: { vi: 'một phần của đoàn tàu', en: 'carriage' } },
      { chu: 'giường nằm', nhan: { vi: 'chỗ nằm trên tàu, xe', en: 'sleeper berth' } },
      { chu: 'lỡ (tàu, xe)', nhan: { vi: 'không đến kịp', en: 'to miss (a train, bus)' } }
    ]
  },
  troChoi: [
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn cách đi.', en: 'Listen, pick how to go.' },
      luot: [
        { chu: 'Nếu muốn ngắm cảnh dọc đường thì anh nên đi tàu hoả.', tu: 'tàu hoả', dung: 0, en: 'If you want to see the scenery along the way, you should take the train.', tranh: [
          { bieu: '🚆', ten: 'tàu hoả' },
          { bieu: '✈️', ten: 'máy bay', loi: 'nghia', goiY: { vi: 'Nghe phần sau “thì”.', en: 'Listen to the part after “thì”.' } },
          { bieu: '🚌', ten: 'xe khách', loi: 'nghia', goiY: { vi: 'Nghe lại: “tàu hoả”.', en: 'Listen again: “tàu hoả” (train).' } }
        ] },
        { chu: 'Nếu cần đến Đà Nẵng thật nhanh thì chị nên đi máy bay.', tu: 'máy bay', dung: 2, en: 'If you need to get to Đà Nẵng really fast, you should fly.', tranh: [
          { bieu: '🚆', ten: 'tàu hoả', loi: 'nghia', goiY: { vi: 'Cần thật nhanh: nghe phần sau “thì”.', en: 'Really fast: listen after “thì”.' } },
          { bieu: '🚌', ten: 'xe khách', loi: 'nghia', goiY: { vi: 'Nghe lại: “máy bay”.', en: 'Listen again: “máy bay” (plane).' } },
          { bieu: '✈️', ten: 'máy bay' }
        ] },
        { chu: 'Nếu đi dạo trong phố cổ thì đi bộ là tiện nhất.', tu: 'đi bộ', dung: 1, en: 'If you are strolling in the Old Quarter, walking is the most convenient.', tranh: [
          { bieu: '🚕', ten: 'taxi', loi: 'nghia', goiY: { vi: 'Nghe lại: “đi bộ”.', en: 'Listen again: “đi bộ” (walk).' } },
          { bieu: '🚶', ten: 'đi bộ' },
          { bieu: '🚌', ten: 'xe buýt', loi: 'nghia', goiY: { vi: 'Nghe lại: “đi bộ là tiện nhất”.', en: 'Listen again: “đi bộ là tiện nhất” (walking is best).' } }
        ] },
        { chu: 'Nếu lỡ chuyến xe buýt cuối thì chúng ta gọi taxi nhé.', tu: 'taxi', dung: 0, en: 'If we miss the last bus, let’s call a taxi.', tranh: [
          { bieu: '🚕', ten: 'taxi' },
          { bieu: '🚌', ten: 'xe buýt', loi: 'nghia', goiY: { vi: 'Lỡ xe buýt rồi. Nghe phần sau “thì”.', en: 'The bus is missed. Listen after “thì”.' } },
          { bieu: '🚲', ten: 'xe đạp', loi: 'nghia', goiY: { vi: 'Nghe lại: “gọi taxi”.', en: 'Listen again: “gọi taxi” (call a taxi).' } }
        ] },
        { chu: 'Nếu ngày mai trời đẹp thì chúng ta thuê thuyền đi vịnh Hạ Long.', tu: 'thuyền', dung: 2, en: 'If the weather is nice tomorrow, we’ll hire a boat around Hạ Long Bay.', tranh: [
          { bieu: '🚠', ten: 'cáp treo', loi: 'nghia', goiY: { vi: 'Nghe lại: “thuê thuyền”.', en: 'Listen again: “thuê thuyền” (hire a boat).' } },
          { bieu: '🚲', ten: 'xe đạp', loi: 'nghia', goiY: { vi: 'Đi vịnh thì đi bằng gì? Nghe lại.', en: 'How do you tour a bay? Listen again.' } },
          { bieu: '⛵', ten: 'thuyền' }
        ] },
        { chu: 'Nếu không còn vé giường nằm thì tôi mua vé ghế mềm.', tu: 'ghế mềm', dung: 1, en: 'If there are no sleeper tickets left, I’ll buy a soft-seat ticket.', tranh: [
          { bieu: '🛏️', ten: 'giường nằm', loi: 'nghia', goiY: { vi: 'Hết vé giường nằm rồi. Nghe phần sau “thì”.', en: 'Sleepers are sold out. Listen after “thì”.' } },
          { bieu: '💺', ten: 'ghế mềm' },
          { bieu: '🧍', ten: 'vé đứng', loi: 'nghia', goiY: { vi: 'Nghe lại: “vé ghế mềm”.', en: 'Listen again: “vé ghế mềm” (soft seat).' } }
        ] },
        { chu: 'Nếu muốn lên đỉnh Phan-xi-păng nhanh thì đi cáp treo.', tu: 'cáp treo', dung: 0, en: 'If you want to get to the top of Fansipan quickly, take the cable car.', tranh: [
          { bieu: '🚠', ten: 'cáp treo' },
          { bieu: '🚶', ten: 'leo bộ', loi: 'nghia', goiY: { vi: 'Leo bộ thì lâu. Nghe lại.', en: 'Hiking takes a long time. Listen again.' } },
          { bieu: '🚲', ten: 'xe đạp', loi: 'nghia', goiY: { vi: 'Nghe lại: “cáp treo”.', en: 'Listen again: “cáp treo” (cable car).' } }
        ] }
      ] },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Ngày mai,', sau: 'trời mưa thì chúng ta đi bảo tàng.', chon: ['nếu', 'vì', 'nên'], dung: 0, en: 'Tomorrow, if it rains, we’ll go to the museum.',
          goiY: [ null,
            { vi: '“vì” nói lý do thật. Mưa chưa xảy ra: dùng “nếu”.', en: '“vì” is for a real reason. The rain hasn’t happened: use “nếu”.' },
            { vi: 'Câu đã có “thì”: vế điều kiện mở đầu bằng “nếu”.', en: 'The sentence has “thì”: the condition starts with “nếu”.' }
          ] },
        { truoc: 'Nếu chị đặt phòng trước một tuần', sau: 'chị được giảm giá mười phần trăm.', chon: ['thì', 'nên', 'mà'], dung: 0, en: 'If you book the room a week ahead, you get ten per cent off.',
          goiY: [ null,
            { vi: 'Sau “Nếu” dùng “thì”, không dùng “nên”.', en: 'After “Nếu” use “thì”, not “nên”.' },
            { vi: 'Sau “Nếu” dùng “thì”.', en: 'After “Nếu” use “thì”.' }
          ] },
        { truoc: 'Nếu anh muốn ngắm cảnh', sau: 'anh nên đi tàu ban ngày.', chon: ['thì', 'vì', 'tuy'], dung: 0, en: 'If you want to see the scenery, you should take a daytime train.',
          goiY: [ null,
            { vi: 'Sau “Nếu” dùng “thì”.', en: 'After “Nếu” use “thì”.' },
            { vi: '“tuy” nói ý trái ngược. Sau “Nếu” dùng “thì”.', en: '“tuy” shows contrast. After “Nếu” use “thì”.' }
          ] },
        { truoc: 'Chị gọi cho tôi', sau: 'chị cần đổi vé nhé.', chon: ['nếu', 'nên', 'thì'], dung: 0, en: 'Call me if you need to change your ticket.',
          goiY: [ null,
            { vi: 'Vế sau là điều kiện: dùng “nếu”.', en: 'The second part is the condition: use “nếu”.' },
            { vi: 'Khi điều kiện đứng sau, mở đầu bằng “nếu”, không có “thì”.', en: 'When the condition comes second, start it with “nếu”, with no “thì”.' }
          ] },
        { truoc: 'Nếu lỡ tàu', sau: 'quý khách có thể đổi sang chuyến sau.', chon: ['thì', 'nhưng', 'vì'], dung: 0, en: 'If you miss the train, you can change to the next one.',
          goiY: [ null,
            { vi: 'Sau “Nếu” dùng “thì”.', en: 'After “Nếu” use “thì”.' },
            { vi: 'Sau “Nếu” dùng “thì”.', en: 'After “Nếu” use “thì”.' }
          ] },
        { truoc: 'Nếu khách sạn còn phòng trống', sau: 'tôi muốn đặt hai đêm.', chon: ['thì', 'nên', 'mà'], dung: 0, en: 'If the hotel has a room free, I’d like to book two nights.',
          goiY: [ null,
            { vi: 'Sau “Nếu” dùng “thì”, không dùng “nên”.', en: 'After “Nếu” use “thì”, not “nên”.' },
            { vi: 'Sau “Nếu” dùng “thì”.', en: 'After “Nếu” use “thì”.' }
          ] },
        { truoc: 'Anh nên mang áo ấm', sau: 'anh lên Sa Pa vào tháng mười hai.', chon: ['nếu', 'nên', 'nhưng'], dung: 0, en: 'You should bring warm clothes if you go up to Sa Pa in December.',
          goiY: [ null,
            { vi: 'Vế sau là điều kiện (khi nào cần áo ấm): dùng “nếu”.', en: 'The second part is the condition: use “nếu”.' },
            { vi: 'Hai ý không trái nhau. Vế sau là điều kiện: dùng “nếu”.', en: 'The ideas don’t contrast. The second part is a condition: use “nếu”.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: neu (nếu), dk (điều kiện), thi (thì), kq (người / vật ở vế kết quả), kq2 (việc ở vế kết quả)
      luot: [
        { manh: [['Nếu', 'neu'], ['trời mưa', 'dk'], ['thì', 'thi'], ['chúng ta ở nhà.', 'kq']], tron: [2, 0, 3, 1], en: 'If it rains, we’ll stay home.' },
        { manh: [['Nếu', 'neu'], ['lỡ tàu', 'dk'], ['thì', 'thi'], ['anh đổi vé nhé.', 'kq']], tron: [3, 1, 2, 0], en: 'If you miss the train, change your ticket.' },
        { manh: [['Nếu', 'neu'], ['còn phòng', 'dk'], ['thì', 'thi'], ['tôi', 'kq'], ['đặt hai đêm.', 'kq2']], tron: [4, 2, 0, 3, 1], en: 'If there’s a room, I’ll book two nights.' },
        { manh: [['Chị', 'kq'], ['gọi cho tôi', 'kq2'], ['nếu', 'neu'], ['cần giúp đỡ.', 'dk']], tron: [2, 3, 1, 0], en: 'Call me if you need help.' },
        { manh: [['Nếu', 'neu'], ['đi Sa Pa', 'dk'], ['thì', 'thi'], ['nhớ mang áo ấm.', 'kq']], tron: [1, 3, 0, 2], en: 'If you go to Sa Pa, remember to bring warm clothes.' },
        { manh: [['Nếu', 'neu'], ['đặt sớm', 'dk'], ['thì', 'thi'], ['vé', 'kq'], ['rẻ hơn.', 'kq2']], tron: [3, 4, 1, 2, 0], en: 'If you book early, tickets are cheaper.' },
        { manh: [['Anh', 'kq'], ['nên đi tàu', 'kq2'], ['nếu', 'neu'], ['muốn ngắm cảnh.', 'dk']], tron: [3, 0, 2, 1], en: 'You should take the train if you want to see the scenery.' }
      ],
      goiY: {
        'neu>dk': { vi: '“Nếu” đứng trước điều kiện.', en: '“Nếu” comes before the condition.' },
        'neu>thi': { vi: 'Điều kiện mở đầu bằng “Nếu”.', en: 'The condition starts with “Nếu”.' },
        'neu>kq': { vi: 'Câu này bắt đầu bằng “Nếu” + điều kiện.', en: 'This sentence starts with “Nếu” + condition.' },
        'neu>kq2': { vi: 'Điều kiện mở đầu bằng “nếu”.', en: 'The condition starts with “nếu”.' },
        'dk>thi': { vi: 'Sau “Nếu” là điều kiện, rồi mới đến “thì”.', en: 'After “Nếu” comes the condition, then “thì”.' },
        'dk>kq': { vi: 'Sau “Nếu” là điều kiện.', en: 'After “Nếu” comes the condition.' },
        'dk>kq2': { vi: 'Sau “nếu” là điều kiện.', en: 'After “nếu” comes the condition.' },
        'thi>kq': { vi: '“thì” đứng trước kết quả.', en: '“thì” comes before the result.' },
        'thi>kq2': { vi: '“thì” đứng trước kết quả.', en: '“thì” comes before the result.' },
        'kq>neu': { vi: 'Ở câu này, kết quả đứng trước; “nếu” + điều kiện đứng sau.', en: 'In this sentence the result comes first; “nếu” + condition comes after.' },
        'kq>dk': { vi: 'Bắt đầu bằng người hoặc vật ở vế kết quả.', en: 'Start with the person or thing in the result.' },
        'kq>kq2': { vi: 'Nói người hoặc vật trước, rồi đến việc.', en: 'Say the person or thing first, then the action.' },
        'kq2>neu': { vi: 'Nói hết việc trước, rồi mới đến “nếu”.', en: 'Finish the action first, then “nếu”.' },
        'kq2>dk': { vi: 'Nói hết việc trước, rồi mới đến “nếu” + điều kiện.', en: 'Finish the action first, then “nếu” + condition.' },
        'khac': { vi: 'Xem lại: Nếu + điều kiện + thì + kết quả.', en: 'Check: Nếu + condition + thì + result.' }
      } }
  ],
  doanNghe: {
    bieu: '🚉', kieu: { vi: 'Thông báo', en: 'Announcement' },
    tinhHuong: { vi: 'Bạn đang ở ga Hà Nội và nghe thông báo trên loa.', en: 'You are at Hà Nội station and hear an announcement over the loudspeaker.' },
    cau: [
      'Kính thưa quý khách, ga Hà Nội xin thông báo.',
      'Tàu SE1 đi Thành phố Hồ Chí Minh sẽ khởi hành lúc mười chín giờ ba mươi phút.',
      'Đoàn tàu đang đón khách ở đường số ba.',
      'Quý khách có vé tàu SE1 xin mời ra sân ga, lên đúng toa ghi trên vé.',
      'Tàu dừng ở các ga Vinh, Huế, Đà Nẵng, Nha Trang trước khi vào ga Sài Gòn.',
      'Nếu quý khách mang theo hành lý lớn thì xin gửi ở toa hành lý cuối tàu.',
      'Tàu SE19 đi Đà Nẵng sẽ khởi hành chậm bốn mươi phút, do thời tiết xấu.',
      'Giờ khởi hành mới là hai mươi giờ mười lăm phút.',
      'Quý khách đi tàu SE19 xin vui lòng chờ ở phòng đợi tầng hai.',
      'Nếu quý khách muốn đổi vé hoặc trả vé thì xin đến quầy số năm.',
      'Quý khách đi tàu đêm xin chú ý giữ gìn tư trang.',
      'Nếu quý khách cần giúp đỡ thì xin liên hệ nhân viên mặc áo xanh ở cửa ra vào.',
      'Ga Hà Nội chúc quý khách một chuyến đi an toàn và vui vẻ.'
    ],
    dich: [
      'Ladies and gentlemen, this is an announcement from Hà Nội station.',
      'Train SE1 to Hồ Chí Minh City will depart at 19:30.',
      'The train is now boarding at track three.',
      'Passengers with tickets for SE1, please go to the platform and board the carriage shown on your ticket.',
      'The train stops at Vinh, Huế, Đà Nẵng and Nha Trang before arriving at Sài Gòn station.',
      'If you have large luggage, please check it in the luggage carriage at the end of the train.',
      'Train SE19 to Đà Nẵng will depart forty minutes late because of bad weather.',
      'The new departure time is 20:15.',
      'Passengers for SE19, please wait in the waiting room on the second floor.',
      'If you wish to change or return a ticket, please go to counter five.',
      'Passengers on night trains, please take care of your personal belongings.',
      'If you need help, please ask a staff member in a blue shirt at the entrance.',
      'Hà Nội station wishes you a safe and pleasant journey.'
    ],
    hoi: [
      { hoi: 'Tàu SE1 khởi hành lúc mấy giờ?', en: 'What time does train SE1 depart?', chon: ['19 giờ 30', '20 giờ 15', '19 giờ 15'], chonEn: ['19:30', '20:15', '19:15'], dung: 0 },
      { hoi: 'Vì sao tàu SE19 khởi hành chậm?', en: 'Why is train SE19 late?', chon: ['Vì đông khách', 'Vì thời tiết xấu', 'Vì tàu hỏng'], chonEn: ['Because it’s crowded', 'Because of bad weather', 'Because the train broke down'], dung: 1 },
      { hoi: 'Nếu muốn đổi vé thì đến đâu?', en: 'Where do you go to change a ticket?', chon: ['Quầy số ba', 'Quầy số năm', 'Phòng đợi tầng hai'], chonEn: ['Counter three', 'Counter five', 'The second-floor waiting room'], dung: 1 },
      { hoi: 'Hành lý lớn gửi ở đâu?', en: 'Where do you check in large luggage?', chon: ['Toa hành lý cuối tàu', 'Phòng đợi tầng hai', 'Cửa ra vào'], chonEn: ['The luggage carriage at the end', 'The second-floor waiting room', 'The entrance'], dung: 0 }
    ]
  },
  // Nhiệm vụ viết: email hỏi phòng; máy chấm hình thức trên máy, không lưu, không gửi
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [5, 8],
    tinhHuong: { vi: 'Bạn định ở Huế ba đêm, từ ngày 12 đến ngày 15 tháng 4. Viết email ngắn cho khách sạn Sông Hương (datphong@vidu.vn) để hỏi phòng trống.', en: 'You plan to stay in Huế for three nights, 12–15 April. Write a short email to the Sông Hương hotel (datphong@vidu.vn) asking about rooms.' },
    y: [
      { vi: 'Chào, giới thiệu ngắn, nói ngày đến, ngày đi, loại phòng.', en: 'Greeting, a short introduction, dates and type of room.' },
      { vi: 'Hỏi còn phòng không, giá bao nhiêu.', en: 'Ask if there is a room and how much it costs.' },
      { vi: 'Một câu “Nếu … thì …”, rồi cảm ơn.', en: 'One “Nếu … thì …” sentence, then thank them.' }
    ],
    canDung: [
      { ten: { vi: 'lời chào: Kính gửi / Xin chào…', en: 'a greeting: Kính gửi / Xin chào…' }, tu: ['kính gửi', 'xin chào', 'chào'] },
      { ten: { vi: 'Nếu … thì …', en: 'Nếu … thì …' }, tu: ['nếu'] },
      { ten: { vi: 'câu hỏi: còn phòng, bao nhiêu…', en: 'a question: còn phòng, bao nhiêu…' }, tu: ['còn phòng', 'phòng trống', 'bao nhiêu'] },
      { ten: { vi: 'cảm ơn', en: 'thanks' }, tu: ['cảm ơn'] }
    ],
    mau: 'Kính gửi khách sạn Sông Hương,\nTôi tên là Anna, tôi muốn đặt một phòng đôi từ ngày 12 đến ngày 15 tháng 4.\nKhách sạn còn phòng trống không ạ?\nGiá phòng một đêm là bao nhiêu, có bữa sáng không?\nNếu khách sạn có xe đón ở ga Huế thì tôi muốn đặt xe luôn.\nNếu còn phòng thì xin anh chị trả lời qua email này.\nXin cảm ơn.\nAnna'
  },
  qua: {
    bieu: '🚆', ten: 'Tàu Thống Nhất',
    dong: [
      { chu: 'Tàu Thống Nhất chạy từ Hà Nội đến Thành phố Hồ Chí Minh, đường dài hơn 1.700 km.', en: 'The Reunification Express runs from Hà Nội to Hồ Chí Minh City, a line of over 1,700 km.' },
      { chu: 'Đi tàu, bạn ngắm được đèo Hải Vân, biển miền Trung và những cánh đồng lúa.', en: 'By train you can see the Hải Vân Pass, the central coast and rice fields.' },
      { chu: 'Nếu có thời gian thì tôi sẽ đi tàu từ Bắc vào Nam.', en: 'If I have time, I’ll take the train from North to South.', noi: true }
    ]
  },
  tiep: { href: '../cv-b3-06/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
