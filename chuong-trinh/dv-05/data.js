/* Tuyến "Đọc – viết cho người đã nói được" · Bài 5 (dv-05) – Đợt E, theo khuôn bài mẫu dv-01 (CVCEC duyệt 03-12-2026).
   Trọng tâm: câu lễ phép khi viết cho ông bà – dạ, vâng, ạ – và dấu câu: phẩy sau lời gọi ("Bà ơi,") và sau "Dạ,", "Vâng,";
   chấm cuối câu kể, chấm hỏi cuối câu hỏi, chấm than cuối lời chúc; viết hoa đầu câu.
   "Vâng" (hay gặp ở miền Bắc) và "dạ" (hay gặp ở miền Nam, cũng dùng khắp nơi) đều lễ phép.
   Trò 1: nghe một câu, chọn câu viết đúng; câu sai dấu hoặc thiếu hoa có doc: false (không đọc thành tiếng).
   Trò 2: một số lượt chọn dấu câu (, . ? !) – bộ máy tự bỏ khoảng trắng trước dấu khi ghép câu.
   Mọi câu do CVCEC tự soạn. Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'dv-05', bac: 'dv', so: 5, chuDiem: 'gia-dinh', tuyen: 'doc-viet', nutEn: true,
  nhan: { vi: 'Đọc – viết cho người đã nói được · Bài 5', en: 'Reading & writing for speakers · Lesson 5' },
  ten: 'Tin nhắn cho ông bà', tenEn: 'Messages to grandparents',
  mucTieu: { chu: 'Hôm nay tôi học: viết tin nhắn lễ phép cho ông bà, có dạ, ạ và dấu câu đúng.', en: 'Today’s lesson: writing a polite message to your grandparents, with dạ, ạ and correct punctuation.' },
  kyNang: ['nghe', 'doc', 'viet'],
  mau: {
    hinhDong: ['Dạ,', 'con ăn rồi', 'ạ.'],
    noi: '·',
    congThuc: [
      { chu: { vi: 'Dạ, … ạ.', en: 'Dạ, … ạ. (polite answer)' } },
      { chu: { vi: '… không ạ?', en: '… không ạ? (polite question)' }, nhan: true },
      { chu: { vi: 'Chúc …!', en: 'Chúc …! (a wish)' } }
    ],
    cau: [
      { chu: 'Dạ, con ăn cơm rồi ạ.', en: 'Yes, I’ve eaten already. (polite)' },
      { chu: 'Ông bà ngủ chưa ạ?', en: 'Have you gone to bed yet, Grandma and Grandpa?' },
      { chu: 'Con chúc bà ngủ ngon!', en: 'Good night, Grandma!' }
    ],
    tuMoi: [
      { chu: 'dạ · vâng', nhan: { vi: 'đáp lời người lớn: Dạ, con nghe ạ.', en: 'answering an older person: Dạ, con nghe ạ. (Yes, I’m listening.)' } },
      { chu: 'ạ', nhan: { vi: 'cuối câu, khi nói với người lớn', en: 'at the end of a sentence, when talking to older people' } },
      { chu: ', . ? !', nhan: { vi: 'phẩy sau lời gọi · chấm: câu kể · hỏi: câu hỏi · than: lời chúc', en: 'comma after a name call · full stop: statement · question mark: question · exclamation: wish' } }
    ]
  },
  troChoi: [
    // Trò 1: nghe một câu, chọn câu viết đúng (dấu câu, viết hoa, lời lễ phép)
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'chinh-ta',
      lenh: { vi: 'Nghe, chọn câu viết đúng.', en: 'Listen, pick the correct sentence.' },
      luot: [
        { chu: 'Dạ, con ăn rồi ạ.', tu: 'Dạ, con ăn rồi ạ.', dung: 0, en: 'Yes, I’ve eaten. (polite)', tranh: [
          { bieu: '🍚', ten: 'Dạ, con ăn rồi ạ.' },
          { bieu: '🍚', ten: 'Dạ con ăn rồi ạ?', doc: false, loi: 'dau-cau', goiY: { vi: 'Câu kể, không phải câu hỏi: phẩy sau “Dạ”, chấm cuối câu.', en: 'A statement, not a question: comma after “Dạ”, full stop at the end.' } },
          { bieu: '🍚', ten: 'Con ăn rồi.', loi: 'le-phep', goiY: { vi: 'Nói với người lớn: thêm “Dạ” và “ạ”.', en: 'Talking to an older person: add “Dạ” and “ạ”.' } }
        ] },
        { chu: 'Ông có khoẻ không ạ?', tu: 'Ông có khoẻ không ạ?', dung: 1, en: 'Grandpa, are you well?', tranh: [
          { bieu: '👴', ten: 'Ông có khoẻ không ạ.', doc: false, loi: 'dau-cau', goiY: { vi: 'Câu hỏi: dấu chấm hỏi (?) cuối câu.', en: 'A question: question mark (?) at the end.' } },
          { bieu: '👴', ten: 'Ông có khoẻ không ạ?' },
          { bieu: '👴', ten: 'Ông có khoẻ không?', loi: 'le-phep', goiY: { vi: 'Hỏi người lớn: thêm “ạ” trước dấu hỏi.', en: 'Asking an older person: add “ạ” before the question mark.' } }
        ] },
        { chu: 'Con chúc bà ngủ ngon!', tu: 'Con chúc bà ngủ ngon!', dung: 2, en: 'Good night, Grandma!', tranh: [
          { bieu: '🌙', ten: 'Con chúc bà ngủ ngon?', doc: false, loi: 'dau-cau', goiY: { vi: 'Lời chúc không phải câu hỏi: dùng dấu chấm than (!).', en: 'A wish is not a question: use an exclamation mark (!).' } },
          { bieu: '🌙', ten: 'con chúc bà ngủ ngon!', doc: false, loi: 'viet-hoa', goiY: { vi: 'Đầu câu viết hoa: “Con”.', en: 'Start the sentence with a capital: “Con”.' } },
          { bieu: '🌙', ten: 'Con chúc bà ngủ ngon!' }
        ] },
        { chu: 'Vâng, con nhớ rồi ạ.', tu: 'Vâng, con nhớ rồi ạ.', dung: 0, en: 'Yes, I’ve remembered. (polite)', tranh: [
          { bieu: '📝', ten: 'Vâng, con nhớ rồi ạ.' },
          { bieu: '📝', ten: 'Vâng con nhớ rồi ạ', doc: false, loi: 'dau-cau', goiY: { vi: 'Thiếu dấu: phẩy sau “Vâng”, chấm cuối câu.', en: 'Punctuation missing: comma after “Vâng”, full stop at the end.' } },
          { bieu: '📝', ten: 'Ừ, con nhớ rồi.', loi: 'le-phep', goiY: { vi: '“Ừ” dùng với bạn bè. Với người lớn: “Vâng” hoặc “Dạ”.', en: '“Ừ” is for friends. With older people: “Vâng” or “Dạ”.' } }
        ] },
        { chu: 'Bà ơi, con nhớ bà lắm!', tu: 'Bà ơi, con nhớ bà lắm!', dung: 1, en: 'Grandma, I miss you so much!', tranh: [
          { bieu: '💛', ten: 'Bà ơi con nhớ bà lắm!', doc: false, loi: 'dau-cau', goiY: { vi: 'Sau lời gọi “Bà ơi” có dấu phẩy.', en: 'Put a comma after the call “Bà ơi”.' } },
          { bieu: '💛', ten: 'Bà ơi, con nhớ bà lắm!' },
          { bieu: '💛', ten: 'bà ơi, con nhớ bà lắm!', doc: false, loi: 'viet-hoa', goiY: { vi: 'Đầu câu viết hoa: “Bà”.', en: 'Start the sentence with a capital: “Bà”.' } }
        ] },
        { chu: 'Dạ, con cảm ơn ông ạ.', tu: 'Dạ, con cảm ơn ông ạ.', dung: 2, en: 'Thank you, Grandpa. (polite)', tranh: [
          { bieu: '🎁', ten: 'Dạ con cảm ơn ông ạ', doc: false, loi: 'dau-cau', goiY: { vi: 'Phẩy sau “Dạ”, chấm cuối câu.', en: 'Comma after “Dạ”, full stop at the end.' } },
          { bieu: '🎁', ten: 'Cảm ơn ông.', loi: 'le-phep', goiY: { vi: 'Với ông bà: “Con cảm ơn ông ạ.”', en: 'With grandparents: “Con cảm ơn ông ạ.”' } },
          { bieu: '🎁', ten: 'Dạ, con cảm ơn ông ạ.' }
        ] },
        { chu: 'Mấy giờ ông bà ngủ ạ?', tu: 'Mấy giờ ông bà ngủ ạ?', dung: 0, en: 'What time do you go to bed, Grandma and Grandpa?', tranh: [
          { bieu: '⏰', ten: 'Mấy giờ ông bà ngủ ạ?' },
          { bieu: '⏰', ten: 'Mấy giờ ông bà ngủ ạ.', doc: false, loi: 'dau-cau', goiY: { vi: 'Câu có “mấy giờ” là câu hỏi: dấu chấm hỏi.', en: 'A sentence with “mấy giờ” is a question: question mark.' } },
          { bieu: '⏰', ten: 'mấy giờ ông bà ngủ ạ?', doc: false, loi: 'viet-hoa', goiY: { vi: 'Đầu câu viết hoa: “Mấy”.', en: 'Start the sentence with a capital: “Mấy”.' } }
        ] }
      ] },
    // Trò 2: chọn lời đáp lễ phép hoặc dấu câu đúng
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'chinh-ta',
      lenh: { vi: 'Chọn từ hoặc dấu đúng.', en: 'Choose the right word or mark.' },
      luot: [
        { bieu: '👵', boiCanh: { vi: 'Bà hỏi: “Con ăn cơm chưa?”', en: 'Grandma asks: “Have you eaten?”' },
          truoc: '–', sau: 'con ăn rồi ạ.', chon: ['Dạ,', 'Ừ,', 'Ê,'], dung: 0, en: 'Yes, I’ve eaten. (polite)',
          goiY: [ null,
            { vi: '“Ừ” dùng với bạn bè. Với bà: “Dạ”.', en: '“Ừ” is for friends. With Grandma: “Dạ”.' },
            { vi: '“Ê” là gọi bạn, không lễ phép với người lớn.', en: '“Ê” is how you call a friend – not polite with older people.' }
          ] },
        { bieu: '👴', boiCanh: { vi: 'Ông nhắn: “Cuối tuần con có ghé không?”', en: 'Grandpa texts: “Will you drop by at the weekend?”' },
          truoc: '–', sau: 'con ghé ạ.', chon: ['Ờ,', 'Vâng,', 'Ừ,'], dung: 1, en: 'Yes, I’ll drop by. (polite)',
          goiY: [
            { vi: '“Ờ” chỉ dùng với bạn bè, người nhỏ tuổi hơn.', en: '“Ờ” is only for friends or younger people.' }, null,
            { vi: '“Ừ” dùng với bạn bè. Với ông: “Vâng” hoặc “Dạ”.', en: '“Ừ” is for friends. With Grandpa: “Vâng” or “Dạ”.' }
          ] },
        { truoc: 'Bà có khoẻ', sau: '?', chon: ['không', 'à', 'không ạ'], dung: 2, en: 'Grandma, are you well?',
          goiY: [
            { vi: 'Hỏi người lớn: thêm “ạ”.', en: 'Asking an older person: add “ạ”.' },
            { vi: '“à” là hỏi lại cho chắc. Hỏi thăm sức khoẻ: “không ạ”.', en: '“à” checks something you think is true. To ask about health: “không ạ”.' }, null
          ] },
        { truoc: 'Ông ơi', sau: 'con nhớ ông lắm!', chon: [',', '.', '?'], dung: 0, en: 'Grandpa, I miss you so much!',
          goiY: [ null,
            { vi: 'Câu chưa hết: sau lời gọi “Ông ơi” dùng dấu phẩy.', en: 'The sentence isn’t finished: use a comma after the call “Ông ơi”.' },
            { vi: '“Ông ơi” là lời gọi, không phải câu hỏi: dùng dấu phẩy.', en: '“Ông ơi” is a call, not a question: use a comma.' }
          ] },
        { truoc: 'Bà ăn tối chưa ạ', sau: 'Con vừa ăn xong.', chon: ['.', '?', '!'], dung: 1, en: 'Have you had dinner, Grandma? I’ve just finished eating.',
          goiY: [
            { vi: '“… chưa ạ” là câu hỏi: dấu chấm hỏi.', en: '“… chưa ạ” is a question: question mark.' }, null,
            { vi: 'Đây là câu hỏi, không phải lời chúc hay lời gọi.', en: 'This is a question, not a wish or a call.' }
          ] },
        { truoc: 'Con chúc bà ngủ ngon', sau: 'Mai con gọi cho bà ạ.', chon: [',', '?', '!'], dung: 2, en: 'Good night, Grandma! I’ll call you tomorrow.',
          goiY: [
            { vi: 'Câu đã hết ý: dùng dấu chấm than (hoặc chấm).', en: 'The sentence is complete: use an exclamation mark (or a full stop).' },
            { vi: 'Lời chúc không phải câu hỏi.', en: 'A wish is not a question.' }, null
          ] },
        { bieu: '🍳', boiCanh: { vi: 'Bà gọi bạn từ trong bếp.', en: 'Grandma calls you from the kitchen.' },
          truoc: '–', sau: 'con ra ngay ạ!', chon: ['Dạ,', 'Gì,', 'Hả,'], dung: 0, en: 'Yes, I’m coming right away!',
          goiY: [ null,
            { vi: '“Gì?” nghe cộc với người lớn. Đáp: “Dạ”.', en: '“Gì?” (what?) sounds abrupt to older people. Answer: “Dạ”.' },
            { vi: '“Hả?” nghe cộc. Đáp người lớn: “Dạ”.', en: '“Hả?” sounds abrupt. Answer an older person with “Dạ”.' }
          ] }
      ] },
    // Trò 3: xếp lại câu trong tin nhắn cho ông bà
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'doc-viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: da (Dạ, / Vâng,), goi (Bà ơi,), tg (thời gian), chu (người nói), dt (việc làm), bo (người, vật), a (… ạ)
      luot: [
        { manh: [['Dạ,', 'da'], ['con', 'chu'], ['ăn cơm', 'dt'], ['rồi ạ.', 'a']], tron: [2, 0, 3, 1], en: 'Yes, I’ve eaten. (polite)' },
        { manh: [['Ông bà', 'chu'], ['ăn', 'dt'], ['tối', 'bo'], ['chưa ạ?', 'a']], tron: [3, 1, 0, 2], en: 'Have you had dinner, Grandma and Grandpa?' },
        { manh: [['Con', 'chu'], ['chúc', 'dt'], ['bà', 'bo'], ['ngủ ngon!', 'bo2']], tron: [2, 3, 1, 0], en: 'Good night, Grandma!' },
        { manh: [['Bà ơi,', 'goi'], ['con', 'chu'], ['nhớ bà', 'dt'], ['lắm!', 'bo2']], tron: [3, 1, 0, 2], en: 'Grandma, I miss you so much!' },
        { manh: [['Vâng,', 'da'], ['con', 'chu'], ['nhớ', 'dt'], ['rồi ạ.', 'a']], tron: [1, 3, 0, 2], en: 'Yes, I’ve remembered. (polite)' },
        { manh: [['Cuối tuần', 'tg'], ['con', 'chu'], ['gọi video', 'dt'], ['cho ông bà ạ.', 'bo']], tron: [2, 0, 3, 1], en: 'I’ll video-call you at the weekend, Grandma and Grandpa.' },
        { manh: [['Dạ,', 'da'], ['con', 'chu'], ['cảm ơn bà', 'dt'], ['nhiều ạ.', 'a']], tron: [3, 2, 1, 0], en: 'Thank you so much, Grandma. (polite)' }
      ],
      goiY: {
        'da>chu': { vi: 'Đáp lời người lớn: bắt đầu bằng “Dạ,” hoặc “Vâng,”.', en: 'Answering an older person: start with “Dạ,” or “Vâng,”.' },
        'da>dt': { vi: 'Đáp lời người lớn: bắt đầu bằng “Dạ,” hoặc “Vâng,”.', en: 'Answering an older person: start with “Dạ,” or “Vâng,”.' },
        'da>a': { vi: 'Đáp lời người lớn: bắt đầu bằng “Dạ,” hoặc “Vâng,”.', en: 'Answering an older person: start with “Dạ,” or “Vâng,”.' },
        'goi>chu': { vi: 'Lời gọi “Bà ơi,” đứng đầu câu, sau đó là dấu phẩy.', en: 'The call “Bà ơi,” comes first, followed by a comma.' },
        'goi>dt': { vi: 'Lời gọi “Bà ơi,” đứng đầu câu, sau đó là dấu phẩy.', en: 'The call “Bà ơi,” comes first, followed by a comma.' },
        'goi>bo2': { vi: 'Lời gọi “Bà ơi,” đứng đầu câu, sau đó là dấu phẩy.', en: 'The call “Bà ơi,” comes first, followed by a comma.' },
        '>a': { vi: '“ạ” đứng cuối câu, ngay trước dấu câu.', en: '“ạ” goes at the very end, just before the punctuation mark.' },
        'tg>chu': { vi: 'Thời gian có thể đứng đầu câu: Cuối tuần…', en: 'Time can go first: Cuối tuần… (at the weekend…)' },
        'dt>bo': { vi: 'Việc làm đứng trước người được nói tới: chúc bà.', en: 'The action comes before the person: chúc bà.' },
        'chu': { vi: 'Tiếp theo là người nói: “con”.', en: 'Next comes the speaker: “con”.' },
        'khac': { vi: 'Nói câu này thành tiếng, rồi xếp theo lời nói.', en: 'Say the sentence aloud, then follow what you say.' }
      } }
  ],
  // Đoạn nghe: tin nhắn thoại của ông. Khoảng 105 tiếng.
  doanNghe: {
    bieu: '📱', kieu: { vi: 'Tin nhắn thoại', en: 'Voice message' },
    tinhHuong: { vi: 'Ông gửi tin nhắn thoại sau khi đọc tin nhắn của bạn.', en: 'Grandpa sends a voice message after reading your text.' },
    cau: [
      'A lô, ông đây.',
      'Hôm qua ông nhận được tin nhắn của con rồi.',
      'Bà đọc to cho cả nhà nghe, ai cũng khen con viết giỏi.',
      'Con viết có “ạ” đầy đủ, bà thích lắm.',
      'Chỉ có một chỗ con quên dấu chấm hỏi, nên bà tưởng con kể chứ không phải con hỏi.',
      'Con hỏi ông bà ăn cơm chưa, ông trả lời luôn: ông bà ăn rồi.',
      'Tối nay trời mưa to, ông bà ở nhà xem ti vi.',
      'Tuần sau là sinh nhật bà.',
      'Con nhớ nhắn tin chúc mừng bà nhé.',
      'Ông chúc con học giỏi, ngủ ngon!'
    ],
    dich: [
      'Hello, it’s Grandpa.',
      'I got your message yesterday.',
      'Grandma read it aloud to everyone, and they all said you write well.',
      'You put in all the “ạ”s – Grandma loved that.',
      'There was just one place where you forgot the question mark, so Grandma thought you were telling us something, not asking.',
      'You asked whether we’d eaten – here’s my answer: yes, we have.',
      'It’s raining hard tonight, so we’re staying in watching TV.',
      'Next week is Grandma’s birthday.',
      'Remember to send her a birthday message.',
      'I wish you well with your studies – sleep well!'
    ],
    hoi: [
      { hoi: 'Ai đọc to tin nhắn của con?', en: 'Who read your message aloud?', chon: ['Ông', 'Bà', 'Mẹ'], chonEn: ['Grandpa', 'Grandma', 'Mum'], dung: 1 },
      { hoi: 'Con quên dấu gì?', en: 'Which punctuation mark did you forget?', chon: ['Dấu phẩy', 'Dấu chấm hỏi', 'Dấu chấm than'], chonEn: ['A comma', 'A question mark', 'An exclamation mark'], dung: 1 },
      { hoi: 'Tối nay ông bà làm gì?', en: 'What are the grandparents doing tonight?', chon: ['Đi chợ', 'Ở nhà xem ti vi', 'Đi thăm bạn'], chonEn: ['Going to the market', 'Staying home watching TV', 'Visiting friends'], dung: 1 },
      { hoi: 'Tuần sau là ngày gì?', en: 'What is happening next week?', chon: ['Sinh nhật bà', 'Tết', 'Sinh nhật ông'], chonEn: ['Grandma’s birthday', 'Tết', 'Grandpa’s birthday'], dung: 0 }
    ]
  },
  // Nhiệm vụ viết: tin nhắn chúc mừng sinh nhật bà (máy chấm hình thức trên máy; bài viết không lưu, không gửi)
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [3, 5],
    tinhHuong: { vi: 'Viết tin nhắn chúc mừng sinh nhật bà (3–5 câu). Viết như lời bạn vẫn nói với bà.', en: 'Write a birthday message to Grandma (3–5 sentences), the way you would say it to her.' },
    y: [
      { vi: 'Gọi bà và chào: “Bà ơi, …” hoặc “Con chào bà ạ.”', en: 'Call and greet her: “Bà ơi, …” or “Con chào bà ạ.”' },
      { vi: 'Chúc bà một điều tốt.', en: 'Wish her something good.' },
      { vi: 'Hỏi bà một câu, kết thúc bằng “ạ?”.', en: 'Ask her one question, ending with “ạ?”.' }
    ],
    canDung: [
      { ten: { vi: 'ạ', en: 'ạ (polite)' }, tu: ['ạ'] },
      { ten: { vi: 'chúc', en: 'chúc (to wish)' }, tu: ['chúc'] },
      { ten: { vi: 'sinh nhật', en: 'sinh nhật (birthday)' }, tu: ['sinh nhật'] }
    ],
    goiYO: 'Bà ơi, con chúc mừng sinh nhật bà!',
    mau: 'Bà ơi, con chúc mừng sinh nhật bà!\nCon chúc bà luôn khoẻ và vui.\nSinh nhật bà định làm bánh gì ạ?\nCon nhớ bà nhiều lắm.'
  },
  qua: {
    bieu: '💌', ten: 'Dạ và vâng',
    dong: [
      { chu: 'Miền Bắc hay nói “vâng”, miền Nam hay nói “dạ”. Cả hai đều lễ phép.', en: 'People in the North often say “vâng”, in the South “dạ”. Both are polite.' },
      { chu: 'Người Việt thêm “ạ” cuối câu khi nói với người lớn tuổi hơn mình.', en: 'Vietnamese speakers add “ạ” at the end of a sentence when talking to someone older.' },
      { chu: 'Dạ, con nghe rồi ạ.', en: 'Yes, I hear you. (polite)', noi: true }
    ]
  },
  tiep: { href: '../dv-06/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
