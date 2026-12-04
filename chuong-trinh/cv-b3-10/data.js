/* Chương trình CVCEC · Bậc 3 · Bài 10 (cv-b3-10) – Đợt G (CVCEC giao 03-12-2026), theo khuôn Bậc 2. Ôn tập Bậc 3.
   Chủ điểm: tho-ca (đọc thơ, viết thư). Ngữ pháp vui: ôn 6 điểm Bậc 3 (vì…nên, nếu…thì, tuy…nhưng, bị/được, "mà", nhỉ/chứ/ư).
   Nhiệm vụ: Viết (thư cho ông bà kể việc đã qua) – ngoại lệ của nhịp chẵn Nói / lẻ Viết vì mục tiêu bài là viết thư.
   Bài thơ lục bát "Thư gửi bà" do CVCEC viết; lời dẫn, ví dụ, trò chơi do CVCEC tự soạn.
   Song ngữ (nutEn). Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'cv-b3-10', bac: 3, so: 10, chuDiem: 'tho-ca', nutEn: true,
  nhan: { vi: 'Chương trình CVCEC · Bậc 3 · Bài 10 · Ôn tập', en: 'CVCEC Programme · Level 3 · Lesson 10 · Review' },
  ten: 'Đọc thơ, viết thư', tenEn: 'Reading poems, writing letters',
  mucTieu: { chu: 'Hôm nay tôi học: viết thư kể lại việc đã xảy ra.', en: 'Today’s lesson: writing a letter about something that happened.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Vì', 'nhớ bà', 'nên', 'con viết thư.'],
    noi: '·',
    congThuc: [
      { chu: 'vì … nên', nhan: true },
      { chu: 'nếu … thì', nhan: true },
      { chu: 'tuy … nhưng', nhan: true },
      { chu: 'bị / được', nhan: true },
      { chu: 'mà', nhan: true },
      { chu: 'nhỉ / chứ / ư', nhan: true }
    ],
    cau: [
      { chu: 'Vì nhớ bà nên tối nay con viết thư.', en: 'Because I miss you, Grandma, I’m writing to you tonight.' },
      { chu: 'Tuần trước con được sếp khen, vì dự án mà con làm xong sớm.', en: 'Last week my boss praised me, because the project I worked on finished early.' },
      { chu: 'Tuy ở xa nhưng con vẫn nhớ mâm cơm của bà.', en: 'Although I live far away, I still remember your meals, Grandma.' },
      { chu: 'Nếu được nghỉ Tết thì con sẽ về thăm ông bà.', en: 'If I get the Tết holiday off, I’ll come home to visit you.' }
    ],
    tuMoi: [
      { chu: 'lục bát', nhan: { vi: 'thể thơ câu 6 chữ, câu 8 chữ', en: 'six-eight verse form' } },
      { chu: 'vần', nhan: { vi: 'tiếng có phần cuối giống nhau', en: 'rhyme' } },
      { chu: 'thân yêu', nhan: { vi: 'rất yêu quý', en: 'dear, beloved' } },
      { chu: 'sum vầy', nhan: { vi: 'cả nhà ở bên nhau', en: 'together as a family' } },
      { chu: 'quê nhà', nhan: { vi: 'nơi mình sinh ra', en: 'home town, homeland' } }
    ]
  },
  troChoi: [
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn việc đã xảy ra.', en: 'Listen, pick what happened.' },
      luot: [
        { chu: 'Vì trời mưa to nên chuyến bay của chú bị hoãn.', tu: 'chuyến bay bị hoãn', dung: 0, en: 'Because it rained heavily, my uncle’s flight was delayed.', tranh: [
          { bieu: '🛫', ten: 'chuyến bay bị hoãn' },
          { bieu: '☀️', ten: 'trời nắng', loi: 'nghe', goiY: { vi: 'Nghe lại phần sau “vì”: trời thế nào?', en: 'Listen again after “vì”: what was the weather?' } },
          { bieu: '🚆', ten: 'tàu đến sớm', loi: 'nghe', goiY: { vi: 'Nghe lại phần sau “nên”.', en: 'Listen again after “nên”.' } }
        ] },
        { chu: 'Hôm qua em được cô giáo tặng một quyển sách.', tu: 'được tặng sách', dung: 2, en: 'Yesterday the teacher gave me a book.', tranh: [
          { bieu: '📉', ten: 'bị điểm kém', loi: 'bi', goiY: { vi: '“được” là việc tốt; “bị” là việc không vui.', en: '“được” is for good things; “bị” for unpleasant ones.' } },
          { bieu: '✏️', ten: 'mua bút', loi: 'nghe', goiY: { vi: 'Nghe lại: em được tặng gì?', en: 'Listen again: what was given?' } },
          { bieu: '📚', ten: 'được tặng sách' }
        ] },
        { chu: 'Tuy mệt nhưng bố vẫn đưa cả nhà đi xem pháo hoa.', tu: 'xem pháo hoa', dung: 1, en: 'Although he was tired, Dad still took the family to see the fireworks.', tranh: [
          { bieu: '😴', ten: 'đi ngủ sớm', loi: 'tuy', goiY: { vi: '“mệt” là phần sau “tuy”. Nghe phần sau “nhưng … vẫn”.', en: '“Tired” is the “tuy” part. Listen after “nhưng … vẫn”.' } },
          { bieu: '🎆', ten: 'xem pháo hoa' },
          { bieu: '🏠', ten: 'ở nhà', loi: 'tuy', goiY: { vi: 'Nghe phần sau “nhưng … vẫn”.', en: 'Listen after “nhưng … vẫn”.' } }
        ] },
        { chu: 'Chị ấy bị mất ví trên xe buýt, nhưng có người trả lại.', tu: 'mất ví', dung: 0, en: 'She lost her wallet on the bus, but someone returned it.', tranh: [
          { bieu: '👛', ten: 'mất ví' },
          { bieu: '📱', ten: 'mất điện thoại', loi: 'nghe', goiY: { vi: 'Nghe lại: chị ấy bị mất gì?', en: 'Listen again: what did she lose?' } },
          { bieu: '🎁', ten: 'được quà', loi: 'bi', goiY: { vi: '“bị” nói việc không vui.', en: '“bị” is for unpleasant things.' } }
        ] },
        { chu: 'Món phở mà mẹ nấu hôm Chủ nhật ngon nhất.', tu: 'mẹ nấu phở', dung: 2, en: 'The phở Mum cooked on Sunday was the best.', tranh: [
          { bieu: '🍚', ten: 'mẹ nấu cơm', loi: 'nghe', goiY: { vi: 'Nghe lại: món gì mà mẹ nấu?', en: 'Listen again: which dish did Mum cook?' } },
          { bieu: '🥖', ten: 'mua bánh mì', loi: 'nghe', goiY: { vi: 'Nghe lại phần trước “mà”.', en: 'Listen again before “mà”.' } },
          { bieu: '🍜', ten: 'mẹ nấu phở' }
        ] },
        { chu: 'Nếu tuần sau trời đẹp thì chúng tôi sẽ đi leo núi.', tu: 'đi leo núi', dung: 1, en: 'If the weather is nice next week, we’ll go hiking.', tranh: [
          { bieu: '🏊', ten: 'đi bơi', loi: 'nghe', goiY: { vi: 'Nghe lại phần sau “thì”.', en: 'Listen again after “thì”.' } },
          { bieu: '⛰️', ten: 'đi leo núi' },
          { bieu: '🌧️', ten: 'trời mưa', loi: 'nghe', goiY: { vi: 'Nghe lại phần sau “nếu”: trời đẹp hay mưa?', en: 'Listen again after “nếu”: nice weather or rain?' } }
        ] },
        { chu: 'Chiều qua ông trồng thêm hai cây cam ngoài vườn, đẹp nhỉ!', tu: 'trồng cây cam', dung: 0, en: 'Yesterday afternoon Grandpa planted two more orange trees in the garden – lovely, isn’t it!', tranh: [
          { bieu: '🌳', ten: 'trồng cây cam' },
          { bieu: '🍊', ten: 'mua cam', loi: 'nghe', goiY: { vi: 'Nghe lại: ông làm gì với cây cam?', en: 'Listen again: what did Grandpa do with the orange trees?' } },
          { bieu: '🐓', ten: 'nuôi gà', loi: 'nghe', goiY: { vi: 'Nghe lại câu.', en: 'Listen to the sentence again.' } }
        ] }
      ] },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Vì nhớ bà', sau: 'con viết thư này.', chon: ['nên', 'nhưng', 'thì'], dung: 0, en: 'Because I miss you, Grandma, I’m writing this letter.',
          goiY: [ null,
            { vi: '“nhưng” nói ý trái ngược. Đi với “vì” là “nên”.', en: '“nhưng” shows contrast. “vì” goes with “nên”.' },
            { vi: '“thì” đi với “nếu”. Đi với “vì” là “nên”.', en: '“thì” goes with “nếu”. “vì” goes with “nên”.' }
          ] },
        { truoc: 'Nếu ông bà khoẻ', sau: 'Tết này cả nhà đi Huế nhé.', chon: ['thì', 'nên', 'nhưng'], dung: 0, en: 'If you are both well, the whole family will go to Huế this Tết.',
          goiY: [ null,
            { vi: '“nên” đi với “vì”. Đi với “nếu” là “thì”.', en: '“nên” goes with “vì”. “nếu” goes with “thì”.' },
            { vi: '“nhưng” đi với “tuy”. Đi với “nếu” là “thì”.', en: '“nhưng” goes with “tuy”. “nếu” goes with “thì”.' }
          ] },
        { truoc: 'Tuy công việc bận', sau: 'con vẫn ăn uống đầy đủ.', chon: ['nhưng', 'nên', 'thì'], dung: 0, en: 'Although work is busy, I still eat properly.',
          goiY: [ null,
            { vi: '“nên” nói kết quả. Đi với “tuy” là “nhưng”.', en: '“nên” gives a result. “tuy” goes with “nhưng”.' },
            { vi: '“thì” đi với “nếu”. Đi với “tuy” là “nhưng”.', en: '“thì” goes with “nếu”. “tuy” goes with “nhưng”.' }
          ] },
        { truoc: 'Tháng trước con', sau: 'cảm hai ngày, bây giờ khỏi rồi.', chon: ['bị', 'được', 'mà'], dung: 0, en: 'Last month I had a cold for two days; I’m better now.',
          goiY: [ null,
            { vi: 'Bị cảm là việc không vui: dùng “bị”.', en: 'A cold is unpleasant: use “bị”.' },
            { vi: '“mà” nối danh từ với ai làm gì. Ở đây cần “bị”.', en: '“mà” links a noun to a clause. Here we need “bị”.' }
          ] },
        { truoc: 'Chiếc áo', sau: 'bà đan cho con, con mặc suốt mùa đông.', chon: ['mà', 'nên', 'thì'], dung: 0, en: 'The sweater you knitted for me, I wear all winter.',
          goiY: [ null,
            { vi: 'Cần nói rõ chiếc áo nào: “Chiếc áo mà…”.', en: 'We need to say which sweater: “Chiếc áo mà…”.' },
            { vi: 'Cần nói rõ chiếc áo nào: “mà”.', en: 'We need to say which sweater: “mà”.' }
          ] },
        { truoc: 'Ông vẫn đi bộ mỗi sáng', sau: 'ạ?', chon: ['chứ', 'nên', 'tuy'], dung: 0, en: 'You still walk every morning, don’t you, Grandpa?',
          goiY: [ null,
            { vi: 'Hỏi để mong câu trả lời “có”: dùng “chứ”.', en: 'Asking and expecting “yes”: use “chứ”.' },
            { vi: '“tuy” đứng đầu vế câu. Cuối câu hỏi: “chứ”.', en: '“tuy” starts a clause. At the end of the question: “chứ”.' }
          ] },
        { truoc: 'Năm nay hoa đào ở quê nở sớm', sau: '!', chon: ['nhỉ', 'nên', 'mà còn'], dung: 0, en: 'The peach blossoms back home bloomed early this year, didn’t they!',
          goiY: [ null,
            { vi: 'Câu cảm thán, mời người nghe đồng ý: “nhỉ”.', en: 'An exclamation inviting agreement: “nhỉ”.' },
            { vi: '“mà còn” đi với “không những”. Ở đây: “nhỉ”.', en: '“mà còn” goes with “không những”. Here: “nhỉ”.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: dau (vì / nếu / tuy), v1 (vế 1), giua (nên / thì / nhưng), v2 (vế 2), chu (chủ ngữ), bd (bị / được), vn (việc), dt (danh từ), ma (mà), md (ai làm gì)
      luot: [
        { manh: [['Vì', 'dau'], ['nhớ bà', 'v1'], ['nên', 'giua'], ['con viết thư.', 'v2']], tron: [2, 0, 3, 1], en: 'Because I miss you, Grandma, I’m writing a letter.' },
        { manh: [['Nếu', 'dau'], ['được nghỉ', 'v1'], ['thì', 'giua'], ['con sẽ về quê.', 'v2']], tron: [3, 1, 0, 2], en: 'If I get time off, I’ll come home.' },
        { manh: [['Tuy', 'dau'], ['ở xa', 'v1'], ['nhưng', 'giua'], ['con luôn nhớ nhà.', 'v2']], tron: [1, 3, 2, 0], en: 'Although I live far away, I always miss home.' },
        { manh: [['Con', 'chu'], ['được', 'bd'], ['sếp khen', 'vn'], ['tuần trước.', 'tg']], tron: [2, 3, 0, 1], en: 'My boss praised me last week.' },
        { manh: [['Bức ảnh', 'dt'], ['mà', 'ma'], ['ông gửi', 'md'], ['rất đẹp.', 'v2']], tron: [3, 0, 1, 2], en: 'The photo you sent, Grandpa, is beautiful.' },
        { manh: [['Em', 'chu'], ['bị', 'bd'], ['lạc đường', 'vn'], ['hôm qua.', 'tg']], tron: [3, 2, 0, 1], en: 'I got lost yesterday.' },
        { manh: [['Vì', 'dau'], ['Tết sắp đến', 'v1'], ['nên', 'giua'], ['cả nhà dọn dẹp.', 'v2']], tron: [2, 3, 1, 0], en: 'Because Tết is coming, the whole family is cleaning up.' }
      ],
      goiY: {
        '>dau': { vi: 'Câu bắt đầu bằng “Vì / Nếu / Tuy”.', en: 'Start with “Vì / Nếu / Tuy”.' },
        'dau>v1': { vi: 'Sau “Vì / Nếu / Tuy” là vế thứ nhất.', en: 'After “Vì / Nếu / Tuy” comes the first clause.' },
        'v1>giua': { vi: '“nên / thì / nhưng” đứng giữa hai vế.', en: '“nên / thì / nhưng” goes between the clauses.' },
        'giua>v2': { vi: 'Vế thứ hai đứng sau “nên / thì / nhưng”.', en: 'The second clause comes after “nên / thì / nhưng”.' },
        'chu': { vi: 'Câu bắt đầu bằng người: “Con…”, “Em…”.', en: 'Start with the person: “Con…”, “Em…”.' },
        'chu>bd': { vi: '“bị / được” đứng ngay sau người.', en: '“bị / được” comes right after the person.' },
        'bd>vn': { vi: 'Sau “bị / được” là việc xảy ra.', en: 'After “bị / được” comes what happened.' },
        '>tg': { vi: 'Thời gian để cuối câu.', en: 'The time goes at the end.' },
        'dt>ma': { vi: '“mà” đứng sau danh từ được nói tới.', en: '“mà” comes after the noun it describes.' },
        'ma>md': { vi: 'Sau “mà” là ai làm gì.', en: 'After “mà” comes who did what.' },
        'md>v2': { vi: 'Nhận xét để cuối câu.', en: 'The comment goes at the end.' },
        '>dt': { vi: 'Bắt đầu bằng danh từ được nói tới.', en: 'Start with the noun talked about.' },
        'khac': { vi: 'Xem lại thứ tự các vế trong câu.', en: 'Check the order of the parts.' }
      } }
  ],
  doanNghe: {
    bieu: '📜', kieu: { vi: 'Đọc thơ', en: 'Poetry reading' },
    tinhHuong: { vi: 'Trâu Con đọc bài thơ lục bát “Thư gửi bà” (CVCEC viết) rồi nói vài lời về bài thơ.', en: 'Trâu Con reads the six-eight poem “A letter to Grandma” (written by CVCEC), then says a few words about it.' },
    cau: [
      'Hôm nay mình đọc cho các bạn nghe một bài thơ lục bát do CVCEC viết.',
      'Bài thơ tên là “Thư gửi bà”, kể về một người con sống xa quê.',
      'Đêm đông gió lạnh qua thềm,',
      'Ngọn đèn con thắp, viết thêm thư bà.',
      'Nhớ hàng cau, nhớ giàn hoa,',
      'Ao sen gió thoảng, la đà khói rơm.',
      'Bếp hồng nồi cá kho thơm,',
      'Cả nhà vui vẻ mâm cơm sum vầy.',
      'Xa quê con ở nơi đây,',
      'Nhìn mây lại nhớ bóng cây sân nhà.',
      'Hẹn bà Tết đến không xa,',
      'Con về ôm lấy ông bà mẹ cha.',
      'Các bạn có nhận ra không?',
      'Câu sáu chữ và câu tám chữ cứ thế nối tiếp nhau, như lời ru của bà.',
      'Chữ cuối câu sáu vần với chữ thứ sáu của câu tám, ví dụ “thềm” và “thêm”.',
      'Người viết nhớ bếp lửa, mâm cơm và những người thân ở quê.',
      'Tuy ở xa nhưng lúc nào người con cũng hướng về gia đình.',
      'Bài thơ vừa buồn vì nhớ, vừa vui vì Tết sắp về.',
      'Các bạn thử đọc to lại từng câu nhé.'
    ],
    dich: [
      'Today I’ll read you a six-eight poem written by CVCEC.',
      'It is called “A letter to Grandma” and is about someone living far from home.',
      'On a winter night the cold wind blows across the porch,',
      'I light the lamp and write another letter to Grandma.',
      'I miss the row of areca palms, I miss the flower trellis,',
      'The lotus pond in the breeze, the straw smoke drifting low.',
      'The glowing stove, the pot of fragrant braised fish,',
      'The whole family happily gathered around the meal.',
      'Far from home, I live here now,',
      'Looking at the clouds, I miss the shade of the trees in our yard.',
      'I promise you, Grandma, Tết is not far away,',
      'I’ll come home and hug my grandparents, my mother and father.',
      'Did you notice?',
      'Six-word lines and eight-word lines follow one another, like Grandma’s lullaby.',
      'The last word of the six-word line rhymes with the sixth word of the eight-word line, for example “thềm” and “thêm”.',
      'The writer misses the kitchen fire, the family meals and the relatives back home.',
      'Although far away, the child always turns their heart towards the family.',
      'The poem is both sad, because of missing home, and happy, because Tết is coming.',
      'Try reading each line aloud again.'
    ],
    hoi: [
      { hoi: 'Người viết thư đang ở đâu?', en: 'Where is the letter writer?', chon: ['Ở xa quê', 'Ở nhà bà', 'Ở chợ Tết'], chonEn: ['Far from home', 'At Grandma’s house', 'At the Tết market'], dung: 0 },
      { hoi: 'Người viết nhớ những gì?', en: 'What does the writer miss?', chon: ['Trường học và bạn bè', 'Bếp lửa, mâm cơm và người thân', 'Văn phòng và đồng nghiệp'], chonEn: ['School and friends', 'The kitchen fire, the meals and relatives', 'The office and colleagues'], dung: 1 },
      { hoi: 'Bài thơ có cảm xúc gì?', en: 'What feeling does the poem have?', chon: ['Tức giận', 'Sợ hãi', 'Nhớ thương và vui vì Tết sắp về'], chonEn: ['Anger', 'Fear', 'Longing, and joy that Tết is coming'], dung: 2 },
      { hoi: 'Trong thơ lục bát, chữ cuối câu sáu vần với chữ nào?', en: 'In six-eight verse, the last word of the six-word line rhymes with which word?', chon: ['Chữ thứ sáu của câu tám', 'Chữ đầu của câu tám', 'Chữ thứ hai của câu sáu'], chonEn: ['The sixth word of the eight-word line', 'The first word of the eight-word line', 'The second word of the six-word line'], dung: 0 }
    ]
  },
  // Nhiệm vụ viết: chấm hình thức trên máy, không gửi đi
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [6, 8],
    tinhHuong: { vi: 'Bạn viết thư cho ông bà (hoặc một người lớn tuổi mà bạn quý) để kể những việc đã xảy ra trong tháng vừa qua.', en: 'Write a letter to your grandparents (or an older person you care about) telling what happened over the past month.' },
    y: [
      { vi: 'Mở đầu: lời chào, hỏi thăm sức khoẻ.', en: 'Opening: a greeting and asking about their health.' },
      { vi: 'Kể hai hoặc ba việc đã xảy ra (đã, hôm…, tuần trước…), dùng ít nhất hai điểm ngữ pháp của Bậc 3.', en: 'Tell two or three things that happened (đã, hôm…, tuần trước…), using at least two Level 3 grammar points.' },
      { vi: 'Kết thư: lời hẹn, lời chúc.', en: 'Closing: a promise to visit and good wishes.' }
    ],
    canDung: [
      { ten: { vi: 'lời chào: kính yêu…', en: 'greeting: kính yêu…' }, tu: ['kính gửi', 'thân yêu', 'kính yêu', 'thân mến'] },
      { ten: { vi: 'việc đã qua: đã / hôm…', en: 'the past: đã / hôm…' }, tu: ['đã', 'tuần trước', 'tháng trước', 'hôm qua', 'hôm'] },
      { ten: { vi: 'từ nối: vì / nếu / tuy…', en: 'linking: vì / nếu / tuy…' }, tu: ['vì', 'nếu', 'tuy'] },
      { ten: { vi: 'bị / được hoặc “mà”', en: 'bị / được or “mà”' }, tu: ['bị', 'được', 'mà'] },
      { ten: { vi: 'lời chúc: chúc / mong…', en: 'good wishes: chúc / mong…' }, tu: ['chúc', 'mong'] }
    ],
    mau: 'Ông bà kính yêu, dạo này ông bà có khoẻ không ạ?\nTháng này con đã chuyển sang làm ở văn phòng mới, gần nhà hơn.\nTuần trước con được sếp khen, vì dự án mà con làm xong sớm.\nHôm thứ bảy, con bị cảm nhẹ, nhưng bây giờ khỏi rồi ạ.\nTuy công việc bận nhưng con vẫn nấu món cá kho mà bà dạy.\nNếu được nghỉ Tết thì con sẽ về thăm ông bà ngay.\nCon chúc ông bà luôn mạnh khoẻ, sống lâu bên con cháu.'
  },
  qua: {
    bieu: '🖋️', ten: 'Thể thơ lục bát',
    dong: [
      { chu: 'Lục bát: một câu sáu chữ, một câu tám chữ, nối tiếp nhau.', en: 'Six-eight verse: a six-word line followed by an eight-word line, alternating.' },
      { chu: 'Nhiều câu ca dao và Truyện Kiều của Nguyễn Du đều viết bằng thể thơ này.', en: 'Many folk verses, and Nguyễn Du’s Tale of Kiều, are written in this form.' },
      { chu: 'Công cha như núi Thái Sơn, nghĩa mẹ như nước trong nguồn chảy ra.', en: 'A father’s merit is like Mount Tai, a mother’s love like water flowing from the source.', noi: true }
    ]
  },
  tiep: { href: '../cv-b4-01/', nhan: { vi: 'Sang Bậc 4 →', en: 'On to Level 4 →' } }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
