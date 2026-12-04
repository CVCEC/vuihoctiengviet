/* Chương trình CVCEC · Bậc 3 · Bài 9 (cv-b3-09) – Đợt G (CVCEC giao 03-12-2026), theo khuôn Bậc 2.
   Chủ điểm: dao-duc (nêu ý kiến về một tình huống ứng xử). Ngữ pháp vui: tuy … nhưng ….
   Nhiệm vụ: Viết (đoạn nêu ý kiến có "tuy … nhưng …"). Chương trình phát thanh, ví dụ, trò chơi do CVCEC tự soạn.
   Song ngữ (nutEn). Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'cv-b3-09', bac: 3, so: 9, chuDiem: 'dao-duc', nutEn: true,
  nhan: { vi: 'Chương trình CVCEC · Bậc 3 · Bài 9', en: 'CVCEC Programme · Level 3 · Lesson 9' },
  ten: 'Theo bạn thì sao?', tenEn: 'What do you think?',
  mucTieu: { chu: 'Hôm nay tôi học: nêu ý kiến và giải thích lý do.', en: 'Today’s lesson: giving your opinion and explaining why.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Tuy', 'bận', 'nhưng', 'tôi vẫn giúp.'],
    congThuc: [
      { chu: 'Tuy', nhan: true },
      { chu: { vi: 'điều này', en: 'this' } },
      { chu: 'nhưng', nhan: true },
      { chu: { vi: 'điều ngược lại', en: 'the opposite' } }
    ],
    cau: [
      { chu: 'Tuy tôi rất bận nhưng tôi vẫn giúp đồng nghiệp.', en: 'Although I was very busy, I still helped my colleague.' },
      { chu: 'Tuy anh ấy nói có lý nhưng tôi nghĩ khác.', en: 'Although he makes a fair point, I think differently.' },
      { chu: 'Theo tôi, tuy giúp nhau là tốt nhưng cũng nên biết từ chối.', en: 'In my opinion, although helping each other is good, we should also know how to say no.' }
    ],
    tuMoi: [
      { chu: 'ý kiến', nhan: { vi: 'điều mình nghĩ', en: 'opinion' } },
      { chu: 'lý do', nhan: { vi: 'vì sao', en: 'reason' } },
      { chu: 'đồng ý', nhan: { vi: 'nghĩ giống', en: 'to agree' } },
      { chu: 'từ chối', nhan: { vi: 'nói không', en: 'to refuse, to say no' } },
      { chu: 'có lý', nhan: { vi: 'nghe đúng, hợp lý', en: 'reasonable, a fair point' } }
    ]
  },
  troChoi: [
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn điều người nói vẫn làm.', en: 'Listen, pick what the speaker still does.' },
      luot: [
        { chu: 'Tuy trời mưa to nhưng chị Lan vẫn đi làm đúng giờ.', tu: 'đi làm đúng giờ', dung: 0, en: 'Although it rained heavily, Lan still got to work on time.', tranh: [
          { bieu: '⏰', ten: 'đi làm đúng giờ' },
          { bieu: '🏠', ten: 'ở nhà', loi: 'tuy', goiY: { vi: 'Sau “nhưng … vẫn” là điều vẫn xảy ra.', en: 'After “nhưng … vẫn” comes what still happens.' } },
          { bieu: '🌧️', ten: 'trời mưa', loi: 'tuy', goiY: { vi: 'Mưa là điều sau “tuy”. Nghe phần sau “nhưng”.', en: 'Rain is the “tuy” part. Listen after “nhưng”.' } }
        ] },
        { chu: 'Tuy anh Nam mệt nhưng anh vẫn nấu cơm cho cả nhà.', tu: 'nấu cơm', dung: 2, en: 'Although Nam was tired, he still cooked for the whole family.', tranh: [
          { bieu: '😴', ten: 'đi ngủ', loi: 'tuy', goiY: { vi: '“Mệt” là phần sau “tuy”. Nghe phần sau “nhưng”.', en: '“Tired” is the “tuy” part. Listen after “nhưng”.' } },
          { bieu: '📺', ten: 'xem ti vi', loi: 'nghe', goiY: { vi: 'Nghe lại phần sau “nhưng”.', en: 'Listen again after “nhưng”.' } },
          { bieu: '🍲', ten: 'nấu cơm' }
        ] },
        { chu: 'Tuy giá hơi đắt nhưng tôi vẫn mua vé tàu, vì đi tàu an toàn.', tu: 'mua vé tàu', dung: 1, en: 'Although it was a bit expensive, I still bought a train ticket, because trains are safe.', tranh: [
          { bieu: '🚌', ten: 'đi xe khách', loi: 'nghe', goiY: { vi: 'Nghe lại phần sau “nhưng”.', en: 'Listen again after “nhưng”.' } },
          { bieu: '🎫', ten: 'mua vé tàu' },
          { bieu: '💸', ten: 'giá đắt', loi: 'tuy', goiY: { vi: '“Giá đắt” là phần sau “tuy”. Nghe phần sau “nhưng”.', en: '“Expensive” is the “tuy” part. Listen after “nhưng”.' } }
        ] },
        { chu: 'Tuy chưa quen ai nhưng bạn ấy vẫn chào hỏi mọi người.', tu: 'chào hỏi', dung: 0, en: 'Although she didn’t know anyone yet, she still greeted everyone.', tranh: [
          { bieu: '👋', ten: 'chào hỏi' },
          { bieu: '🤐', ten: 'im lặng', loi: 'tuy', goiY: { vi: 'Sau “nhưng … vẫn” là điều bạn ấy làm.', en: 'After “nhưng … vẫn” comes what she did.' } },
          { bieu: '🚪', ten: 'đi về', loi: 'nghe', goiY: { vi: 'Nghe lại phần sau “nhưng”.', en: 'Listen again after “nhưng”.' } }
        ] },
        { chu: 'Tuy con muốn chơi thêm nhưng con vẫn tắt máy đúng giờ.', tu: 'tắt máy', dung: 2, en: 'Although the child wanted to play more, they still switched off on time.', tranh: [
          { bieu: '🎮', ten: 'chơi thêm', loi: 'tuy', goiY: { vi: '“Muốn chơi thêm” là phần sau “tuy”. Nghe phần sau “nhưng”.', en: '“Wanted to play more” is the “tuy” part. Listen after “nhưng”.' } },
          { bieu: '😢', ten: 'khóc', loi: 'nghe', goiY: { vi: 'Nghe lại phần sau “nhưng”.', en: 'Listen again after “nhưng”.' } },
          { bieu: '📴', ten: 'tắt máy' }
        ] },
        { chu: 'Tuy không đồng ý nhưng chị ấy vẫn lắng nghe ý kiến của tôi.', tu: 'lắng nghe', dung: 1, en: 'Although she didn’t agree, she still listened to my opinion.', tranh: [
          { bieu: '😠', ten: 'cãi nhau', loi: 'nghe', goiY: { vi: 'Nghe lại phần sau “nhưng”.', en: 'Listen again after “nhưng”.' } },
          { bieu: '👂', ten: 'lắng nghe' },
          { bieu: '🙅', ten: 'không đồng ý', loi: 'tuy', goiY: { vi: '“Không đồng ý” là phần sau “tuy”. Nghe phần sau “nhưng”.', en: '“Didn’t agree” is the “tuy” part. Listen after “nhưng”.' } }
        ] },
        { chu: 'Tuy đã bảy mươi tuổi nhưng bà tôi vẫn đi bộ mỗi sáng.', tu: 'đi bộ', dung: 0, en: 'Although she is seventy, my grandmother still walks every morning.', tranh: [
          { bieu: '🚶', ten: 'đi bộ' },
          { bieu: '🛋️', ten: 'nghỉ ngơi', loi: 'tuy', goiY: { vi: 'Sau “nhưng … vẫn” là điều bà vẫn làm.', en: 'After “nhưng … vẫn” comes what she still does.' } },
          { bieu: '🎂', ten: 'sinh nhật', loi: 'nghe', goiY: { vi: 'Nghe lại phần sau “nhưng”.', en: 'Listen again after “nhưng”.' } }
        ] }
      ] },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Tuy tôi rất bận', sau: 'tôi vẫn giúp chị ấy.', chon: ['nhưng', 'nên', 'thì'], dung: 0, en: 'Although I was very busy, I still helped her.',
          goiY: [ null,
            { vi: '“nên” nói kết quả. Hai ý trái ngược: “tuy … nhưng”.', en: '“nên” gives a result. Two opposite ideas: “tuy … nhưng”.' },
            { vi: '“thì” đi với “nếu”. Đi với “tuy” là “nhưng”.', en: '“thì” goes with “nếu”. “tuy” goes with “nhưng”.' }
          ] },
        { truoc: 'Hôm qua,', sau: 'trời lạnh nhưng chúng tôi vẫn đi chợ Tết.', chon: ['tuy', 'vì', 'nếu'], dung: 0, en: 'Yesterday, although it was cold, we still went to the Tết market.',
          goiY: [ null,
            { vi: '“Vì … nên” nói lý do. Ở đây hai ý trái ngược: “tuy”.', en: '“Vì … nên” gives a reason. Here the ideas contrast: “Tuy”.' },
            { vi: '“Nếu … thì” là giả định. Ở đây hai ý trái ngược: “tuy”.', en: '“Nếu … thì” is a condition. Here the ideas contrast: “Tuy”.' }
          ] },
        { truoc: 'Tuy món này hơi cay nhưng tôi', sau: 'ăn hết.', chon: ['vẫn', 'đã', 'sẽ'], dung: 0, en: 'Although this dish is a bit spicy, I still ate it all.',
          goiY: [ null,
            { vi: 'Sau “nhưng” hay có “vẫn”: điều vẫn xảy ra dù có khó khăn.', en: 'After “nhưng” we often use “vẫn” (still): it happens despite the difficulty.' },
            { vi: 'Sau “nhưng” hay có “vẫn”: điều vẫn xảy ra.', en: 'After “nhưng” we often use “vẫn” (still).' }
          ] },
        { truoc: 'Theo', sau: ', chúng ta nên đến đúng giờ.', chon: ['tôi', 'tuy', 'nhưng'], dung: 0, en: 'In my opinion, we should arrive on time.',
          goiY: [ null,
            { vi: 'Nêu ý kiến: “Theo tôi, …”.', en: 'To give an opinion: “Theo tôi, …” (In my opinion).' },
            { vi: 'Nêu ý kiến: “Theo tôi, …”.', en: 'To give an opinion: “Theo tôi, …” (In my opinion).' }
          ] },
        { truoc: 'Tuy bạn ấy còn trẻ', sau: 'bạn ấy làm việc rất cẩn thận.', chon: ['nhưng', 'vì', 'mà còn'], dung: 0, en: 'Although she is young, she works very carefully.',
          goiY: [ null,
            { vi: '“vì” nêu lý do. Đi với “tuy” là “nhưng”.', en: '“vì” gives a reason. “tuy” goes with “nhưng”.' },
            { vi: '“mà còn” đi với “không những”. Đi với “tuy” là “nhưng”.', en: '“mà còn” goes with “không những”. “tuy” goes with “nhưng”.' }
          ] },
        { truoc: 'Tôi đồng ý với anh, nhưng tôi', sau: 'có một ý khác.', chon: ['cũng', 'tuy', 'nếu'], dung: 0, en: 'I agree with you, but I also have another idea.',
          goiY: [ null,
            { vi: '“tuy” đứng đầu vế đầu, không đứng sau “tôi”.', en: '“tuy” starts the first clause; it doesn’t follow “tôi”.' },
            { vi: '“nếu” cần “thì”. Ở đây: “tôi cũng có…”.', en: '“nếu” needs “thì”. Here: “tôi cũng có…” (I also have).' }
          ] },
        { truoc: 'Tuy đi xe máy nhanh hơn', sau: 'đi xe buýt an toàn và rẻ hơn.', chon: ['nhưng', 'nên', 'thì'], dung: 0, en: 'Although a motorbike is faster, the bus is safer and cheaper.',
          goiY: [ null,
            { vi: '“nên” nói kết quả. Hai ý trái ngược: “nhưng”.', en: '“nên” gives a result. Two contrasting ideas: “nhưng”.' },
            { vi: '“thì” đi với “nếu”. Đi với “tuy” là “nhưng”.', en: '“thì” goes with “nếu”. “tuy” goes with “nhưng”.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: tuy (Tuy), v1 (vế 1), nhung (nhưng), v2 (vế 2), theo (Theo tôi,)
      luot: [
        { manh: [['Tuy', 'tuy'], ['tôi rất bận', 'v1'], ['nhưng', 'nhung'], ['tôi vẫn giúp bạn.', 'v2']], tron: [2, 0, 3, 1], en: 'Although I was very busy, I still helped my friend.' },
        { manh: [['Tuy', 'tuy'], ['trời mưa', 'v1'], ['nhưng', 'nhung'], ['chúng tôi vẫn đi.', 'v2']], tron: [3, 1, 0, 2], en: 'Although it rained, we still went.' },
        { manh: [['Tuy', 'tuy'], ['anh ấy nói có lý', 'v1'], ['nhưng', 'nhung'], ['tôi nghĩ khác.', 'v2']], tron: [1, 3, 2, 0], en: 'Although he makes a fair point, I think differently.' },
        { manh: [['Theo tôi,', 'theo'], ['tuy', 'tuy'], ['giúp nhau là tốt', 'v1'], ['nhưng', 'nhung'], ['cũng nên biết từ chối.', 'v2']], tron: [2, 4, 0, 3, 1], en: 'In my opinion, although helping each other is good, we should also know how to say no.' },
        { manh: [['Tuy', 'tuy'], ['bà đã già', 'v1'], ['nhưng', 'nhung'], ['bà vẫn rất khoẻ.', 'v2']], tron: [2, 3, 0, 1], en: 'Although Grandma is old, she is still very healthy.' },
        { manh: [['Tuy', 'tuy'], ['nhà xa', 'v1'], ['nhưng', 'nhung'], ['chị ấy chưa bao giờ đi muộn.', 'v2']], tron: [3, 0, 1, 2], en: 'Although she lives far away, she has never been late.' },
        { manh: [['Theo tôi,', 'theo'], ['tuy', 'tuy'], ['điện thoại tiện', 'v1'], ['nhưng', 'nhung'], ['trẻ em nên dùng ít.', 'v2']], tron: [4, 2, 1, 0, 3], en: 'In my opinion, although phones are handy, children should use them less.' }
      ],
      goiY: {
        'theo>tuy': { vi: '“Theo tôi,” đứng đầu câu, rồi mới đến “tuy”.', en: '“Theo tôi,” comes first, then “tuy”.' },
        '>theo': { vi: '“Theo tôi,” đứng đầu câu.', en: '“Theo tôi,” (In my opinion) starts the sentence.' },
        'tuy>v1': { vi: 'Sau “tuy” là điều thứ nhất.', en: 'After “tuy” comes the first idea.' },
        'v1>nhung': { vi: '“nhưng” đứng giữa hai vế.', en: '“nhưng” goes between the two clauses.' },
        'nhung>v2': { vi: 'Điều ngược lại đứng sau “nhưng”.', en: 'The contrasting idea comes after “nhưng”.' },
        '>v2': { vi: 'Điều ngược lại đứng sau “nhưng”, ở cuối câu.', en: 'The contrasting idea comes after “nhưng”, at the end.' },
        'khac': { vi: 'Nhớ thứ tự: Tuy … nhưng … .', en: 'Remember the order: Tuy … nhưng … .' }
      } }
  ],
  doanNghe: {
    bieu: '📻', kieu: { vi: 'Chương trình phát thanh', en: 'Radio programme' },
    tinhHuong: { vi: 'Chương trình “Theo bạn thì sao?” hỏi hai thính giả: có nên luôn nhận lời khi đồng nghiệp nhờ giúp không?', en: 'The programme “What do you think?” asks two listeners: should you always say yes when a colleague asks for help?' },
    cau: [
      'Xin chào quý vị, đây là chương trình “Theo bạn thì sao?”.',
      'Câu hỏi hôm nay là: có nên luôn nhận lời khi đồng nghiệp nhờ giúp không?',
      'Thính giả thứ nhất là chị Hương, nhân viên ngân hàng.',
      '“Theo tôi, nên giúp. Tuy tôi thường rất bận nhưng tôi vẫn cố gắng giúp đồng nghiệp.',
      'Vì khi tôi gặp khó khăn, mọi người cũng giúp lại tôi.',
      'Ở công ty, giúp nhau làm cho không khí vui vẻ và mọi người gần nhau hơn.”',
      'Thính giả thứ hai là anh Quân, kỹ sư phần mềm.',
      '“Tôi nghĩ khác một chút. Tuy giúp nhau là tốt nhưng không nên lúc nào cũng nhận lời.',
      'Nếu nhận quá nhiều việc của người khác thì việc của mình sẽ bị chậm.',
      'Có lần tôi làm thêm đến mười giờ tối chỉ vì không dám từ chối.',
      'Bây giờ, khi bận, tôi nói thật và hẹn giúp vào lúc khác.”',
      'Cảm ơn hai thính giả. Có lẽ cả hai ý kiến đều có lý.',
      'Còn theo quý vị thì sao? Xin gửi ý kiến cho chương trình qua email theobanthisao@vidu.vn.'
    ],
    dich: [
      'Hello everyone, this is the programme “What do you think?”.',
      'Today’s question is: should you always say yes when a colleague asks for help?',
      'Our first listener is Hương, a bank employee.',
      '“In my opinion, we should help. Although I’m often very busy, I still try to help my colleagues.',
      'Because when I have problems, people help me in return.',
      'At work, helping each other makes the atmosphere cheerful and brings people closer.”',
      'Our second listener is Quân, a software engineer.',
      '“I think a little differently. Although helping each other is good, you shouldn’t always say yes.',
      'If you take on too much of other people’s work, your own work will fall behind.',
      'Once I worked until ten at night just because I didn’t dare say no.',
      'Now, when I’m busy, I say so honestly and offer to help another time.”',
      'Thank you to our two listeners. Perhaps both opinions make sense.',
      'And what do you think? Please send your views to the programme at theobanthisao@vidu.vn.'
    ],
    hoi: [
      { hoi: 'Chị Hương nghĩ thế nào?', en: 'What does Hương think?', chon: ['Nên giúp đồng nghiệp', 'Không nên giúp ai', 'Chỉ giúp bạn thân'], chonEn: ['You should help colleagues', 'You shouldn’t help anyone', 'Only help close friends'], dung: 0 },
      { hoi: 'Lý do của chị Hương là gì?', en: 'What is Hương’s reason?', chon: ['Chị không bận', 'Khi chị gặp khó khăn, mọi người cũng giúp lại', 'Sếp bắt chị giúp'], chonEn: ['She isn’t busy', 'When she has problems, people help her in return', 'Her boss makes her help'], dung: 1 },
      { hoi: 'Vì sao anh Quân không muốn lúc nào cũng nhận lời?', en: 'Why doesn’t Quân want to always say yes?', chon: ['Vì việc của mình sẽ bị chậm', 'Vì anh không thích đồng nghiệp', 'Vì anh sắp nghỉ việc'], chonEn: ['Because his own work will fall behind', 'Because he doesn’t like his colleagues', 'Because he is about to quit'], dung: 0 },
      { hoi: 'Bây giờ, khi bận, anh Quân làm gì?', en: 'What does Quân do now when he is busy?', chon: ['Vẫn làm thêm đến khuya', 'Nói thật và hẹn giúp lúc khác', 'Không trả lời'], chonEn: ['Still works late', 'Says so honestly and offers to help another time', 'Doesn’t answer'], dung: 1 }
    ]
  },
  // Nhiệm vụ viết: chấm hình thức trên máy, không gửi đi
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [5, 8],
    tinhHuong: { vi: 'Chương trình “Theo bạn thì sao?” mời thính giả gửi ý kiến. Viết một đoạn ngắn: có nên luôn nhận lời khi đồng nghiệp hoặc bạn bè nhờ giúp không?', en: 'The programme “What do you think?” invites listeners to send in their views. Write a short paragraph: should you always say yes when a colleague or friend asks for help?' },
    y: [
      { vi: 'Nêu ý kiến của bạn: “Theo tôi, …”.', en: 'Give your opinion: “Theo tôi, …”.' },
      { vi: 'Đưa một hoặc hai lý do, có thể kể một ví dụ.', en: 'Give one or two reasons; you can add an example.' },
      { vi: 'Thừa nhận ý khác bằng một câu “Tuy … nhưng …”.', en: 'Acknowledge the other view with one “Tuy … nhưng …” sentence.' }
    ],
    canDung: [
      { ten: { vi: 'nêu ý kiến: Theo tôi / Tôi nghĩ…', en: 'an opinion: Theo tôi / Tôi nghĩ…' }, tu: ['theo tôi', 'tôi nghĩ', 'tôi thấy'] },
      { ten: { vi: 'Tuy … nhưng …', en: 'Tuy … nhưng …' }, tu: ['tuy'] },
      { ten: { vi: 'lý do: vì / bởi vì…', en: 'a reason: vì / bởi vì…' }, tu: ['vì', 'bởi vì'] },
      { ten: { vi: 'ví dụ: có lần / ví dụ…', en: 'an example: có lần / ví dụ…' }, tu: ['có lần', 'ví dụ', 'chẳng hạn'] }
    ],
    mau: 'Theo tôi, chúng ta nên giúp đồng nghiệp, nhưng không phải lúc nào cũng nhận lời.\nTôi nghĩ vậy vì giúp nhau làm cho công việc nhẹ nhàng hơn.\nCó lần tôi bị ốm, chị Mai đã làm thay phần việc của tôi.\nTuy vậy, tôi cũng có nhiều việc phải xong đúng hạn.\nTuy anh Quân nói có lý nhưng tôi không muốn từ chối quá nhiều.\nKhi bận, tôi sẽ nói thật và hẹn giúp vào buổi chiều.\nNhư thế, tôi vừa giúp được bạn, vừa làm xong việc của mình.'
  },
  qua: {
    bieu: '📖', ten: 'Tiên học lễ, hậu học văn',
    dong: [
      { chu: 'Tiên học lễ, hậu học văn: trước học cách cư xử, sau học chữ.', en: 'First learn manners, then learn letters: good conduct comes before book learning.' },
      { chu: 'Câu này thường được viết trên tường lớp học ở Việt Nam.', en: 'These words are often written on classroom walls in Vietnam.' },
      { chu: 'Tiên học lễ, hậu học văn.', en: 'First learn manners, then learn letters.', noi: true }
    ]
  },
  tiep: { href: '../cv-b3-10/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
