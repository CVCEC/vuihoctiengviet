/* Tuyến "Đọc – viết cho người đã nói được" · Bài 1 (dv-01) – BÀI MẪU, chờ CVCEC duyệt (Đợt D, 03-12-2026).
   Cho người học từ 13 tuổi đã nghe, nói được tiếng Việt ở nhà (con em người Việt ở nước ngoài) nhưng còn yếu đọc, viết.
   Giọng trung tính về tuổi; người học xưng "tôi" ở lời hướng dẫn, xưng "con/cháu" khi nói với ông bà trong tình huống.
   Trọng tâm: từ tiếng nói đến chữ viết – nghe một từ quen → chọn cách viết đúng; quy tắc c / k / q
   (k đứng trước i, e, ê; q luôn đi với u: qu; c đứng trước các vần còn lại); viết lại câu đã biết nói.
   Cách đọc đưa bằng âm thanh (nút loa); không IPA, không ghi cách đọc dưới chữ (quy tắc 5).
   Tranh có doc: false là chữ viết sai cố ý: không đưa vào danh sách câu cần đọc.
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn. Bộ máy: chuong-trinh/cv.js. */
const BAI_HOC = {
  ma: 'dv-01', bac: 'dv', so: 1, chuDiem: 'chu-viet', tuyen: 'doc-viet', mau_cho_duyet: true, nutEn: true,
  nhan: { vi: 'Đọc – viết cho người đã nói được · Bài 1 (bài mẫu)', en: 'Reading & writing for speakers · Lesson 1 (sample)' },
  ten: 'Từ tiếng nói đến chữ viết', tenEn: 'From speaking to writing',
  mucTieu: { chu: 'Tôi viết được những câu tôi đã biết nói, đúng c, k, q.', en: 'I can write sentences I already know how to say, spelling c, k and q correctly.' },
  kyNang: ['nghe', 'doc', 'viet'],
  mau: {
    hinhDong: ['cá', 'kẹo', 'quà'],
    noi: '·',
    congThuc: [
      { chu: { vi: 'k + i, e, ê → kem, kể', en: 'k + i, e, ê → kem, kể' } },
      { chu: { vi: 'qu → quà, quê', en: 'qu → quà, quê' }, nhan: true },
      { chu: { vi: 'c + vần khác → cá, cô', en: 'c + other vowels → cá, cô' } }
    ],
    cau: [
      { chu: 'Bà cho con kẹo.', en: 'Grandma gives me sweets.' },
      { chu: 'Quê ngoại ở Cần Thơ.', en: 'My mother’s home town is Cần Thơ.' },
      { chu: 'Con thích ăn kem.', en: 'I like eating ice cream.' }
    ],
    tuMoi: [
      { chu: 'k', nhan: { vi: 'trước i, e, ê: kim, kem, kể', en: 'before i, e, ê: kim, kem, kể' } },
      { chu: 'qu', nhan: { vi: 'q luôn đi với u: quà, quê', en: 'q always comes with u: quà, quê' } },
      { chu: 'c', nhan: { vi: 'trước các vần còn lại: cá, cô, cũ', en: 'before all other vowels: cá, cô, cũ' } }
    ]
  },
  troChoi: [
    // Trò 1: nghe một từ quen, chọn cách viết đúng (chữ sai cố ý có doc: false)
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'chinh-ta',
      lenh: { vi: 'Nghe, chọn cách viết đúng.', en: 'Listen, pick the correct spelling.' },
      luot: [
        { chu: 'cá', tu: 'cá', dung: 0, en: 'cá = fish', tranh: [
          { bieu: '🐟', ten: 'cá' },
          { bieu: '🐟', ten: 'ká', doc: false, loi: 'c-k', goiY: { vi: '“a” không phải i, e, ê: viết “c”.', en: '“a” is not i, e or ê: write “c”.' } },
          { bieu: '🐟', ten: 'cà', loi: 'thanh', goiY: { vi: 'Nghe lại thanh: giọng đi lên.', en: 'Listen to the tone again: the voice goes up.' } }
        ] },
        { chu: 'kẹo', tu: 'kẹo', dung: 1, en: 'kẹo = sweets, candy', tranh: [
          { bieu: '🍬', ten: 'cẹo', doc: false, loi: 'c-k', goiY: { vi: 'Trước “e” viết “k”.', en: 'Before “e”, write “k”.' } },
          { bieu: '🍬', ten: 'kẹo' },
          { bieu: '🍬', ten: 'kéo', loi: 'thanh', goiY: { vi: 'Nghe lại thanh: giọng nặng, đi xuống.', en: 'Listen to the tone again: low and heavy.' } }
        ] },
        { chu: 'quà', tu: 'quà', dung: 2, en: 'quà = gift', tranh: [
          { bieu: '🎁', ten: 'qà', doc: false, loi: 'q-u', goiY: { vi: '“q” luôn đi với “u”: qu.', en: '“q” always comes with “u”: qu.' } },
          { bieu: '🎁', ten: 'coà', doc: false, loi: 'c-q', goiY: { vi: 'Âm này viết bằng “qu”.', en: 'This sound is written with “qu”.' } },
          { bieu: '🎁', ten: 'quà' }
        ] },
        { chu: 'kem', tu: 'kem', dung: 0, en: 'kem = ice cream', tranh: [
          { bieu: '🍦', ten: 'kem' },
          { bieu: '🍦', ten: 'cem', doc: false, loi: 'c-k', goiY: { vi: 'Trước “e” viết “k”.', en: 'Before “e”, write “k”.' } },
          { bieu: '🍦', ten: 'kêm', doc: false, loi: 'van', goiY: { vi: 'Nghe lại: “em”, không phải “êm”.', en: 'Listen again: “em”, not “êm”.' } }
        ] },
        { chu: 'cô', tu: 'cô', dung: 1, en: 'cô = aunt; (female) teacher', tranh: [
          { bieu: '👩‍🏫', ten: 'kô', doc: false, loi: 'c-k', goiY: { vi: '“ô” không phải i, e, ê: viết “c”.', en: '“ô” is not i, e or ê: write “c”.' } },
          { bieu: '👩‍🏫', ten: 'cô' },
          { bieu: '👩‍🏫', ten: 'co', loi: 'van', goiY: { vi: 'Nghe lại: “ô” có mũ.', en: 'Listen again: it’s “ô” (with the hat).' } }
        ] },
        { chu: 'quê', tu: 'quê', dung: 0, en: 'quê = home town, countryside', tranh: [
          { bieu: '🏡', ten: 'quê' },
          { bieu: '🏡', ten: 'kuê', doc: false, loi: 'k-q', goiY: { vi: 'Âm “qu” viết bằng “q”, không viết “ku”.', en: 'The “qu” sound is written with “q”, not “ku”.' } },
          { bieu: '🏡', ten: 'quế', loi: 'thanh', goiY: { vi: 'Nghe lại thanh: giọng đều, không dấu.', en: 'Listen to the tone again: level, no mark.' } }
        ] },
        { chu: 'kể chuyện', tu: 'kể chuyện', dung: 2, en: 'kể chuyện = to tell a story', tranh: [
          { bieu: '📖', ten: 'cể chuyện', doc: false, loi: 'c-k', goiY: { vi: 'Trước “ê” viết “k”.', en: 'Before “ê”, write “k”.' } },
          { bieu: '📖', ten: 'kể truyện', doc: false, loi: 'ch-tr', goiY: { vi: '“kể chuyện” viết bằng “ch”.', en: '“kể chuyện” is spelled with “ch”.' } },
          { bieu: '📖', ten: 'kể chuyện' }
        ] }
      ] },
    // Trò 2: điền chữ đầu đúng c / k / qu
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'chinh-ta',
      lenh: { vi: 'Chọn từ viết đúng.', en: 'Choose the correct spelling.' },
      luot: [
        { truoc: 'Bà cho con', sau: 'dừa.', chon: ['kẹo', 'cẹo', 'quẹo'], dung: 0, en: 'Grandma gives me coconut candy.',
          goiY: [ null,
            { vi: 'Trước “e” viết “k”.', en: 'Before “e”, write “k”.' },
            { vi: '“quẹo” là rẽ (miền Nam). Ở đây là “kẹo”.', en: '“quẹo” means to turn (South). Here it’s “kẹo” (candy).' }
          ] },
        { truoc: 'Trời nóng, mình đi ăn', sau: 'nhé!', chon: ['cem', 'kem', 'quem'], dung: 1, en: 'It’s hot – let’s go and get ice cream!',
          goiY: [
            { vi: 'Trước “e” viết “k”.', en: 'Before “e”, write “k”.' }, null,
            { vi: '“qu” không dùng ở từ này.', en: '“qu” isn’t used in this word.' }
          ] },
        { truoc: 'Mẹ nấu canh chua', sau: '.', chon: ['ká', 'quá', 'cá'], dung: 2, en: 'Mum cooks sour fish soup.',
          goiY: [
            { vi: '“a” không phải i, e, ê: viết “c”.', en: '“a” is not i, e or ê: write “c”.' },
            { vi: '“quá” là “very”. Ở đây là con cá.', en: '“quá” means “very”. Here it’s the fish.' }, null
          ] },
        { truoc: 'Hè này cả nhà về', sau: 'thăm ông bà.', chon: ['quê', 'cuê', 'kuê'], dung: 0, en: 'This summer the whole family is going back to the home town to visit our grandparents.',
          goiY: [ null,
            { vi: 'Âm này viết bằng “qu”.', en: 'This sound is written with “qu”.' },
            { vi: 'Âm này viết bằng “qu”, không viết “ku”.', en: 'Written with “qu”, not “ku”.' }
          ] },
        { truoc: 'Ông hay', sau: 'chuyện ngày xưa.', chon: ['cể', 'kể', 'quể'], dung: 1, en: 'Grandpa often tells stories about the old days.',
          goiY: [
            { vi: 'Trước “ê” viết “k”.', en: 'Before “ê”, write “k”.' }, null,
            { vi: '“qu” không dùng ở từ này.', en: '“qu” isn’t used in this word.' }
          ] },
        { truoc: 'Con cảm ơn bà vì món', sau: 'ạ.', chon: ['quà', 'coà', 'kuà'], dung: 0, en: 'Thank you for the gift, Grandma.',
          goiY: [ null,
            { vi: 'Âm này viết bằng “qu”.', en: 'This sound is written with “qu”.' },
            { vi: 'Viết “qu”, không viết “ku”.', en: 'Write “qu”, not “ku”.' }
          ] },
        { truoc: 'Chào', sau: 'ạ! Con là bạn của Lan.', chon: ['kô', 'cô', 'quô'], dung: 1, en: 'Hello (to a woman your parents’ age)! I’m Lan’s friend.',
          goiY: [
            { vi: '“ô” không phải i, e, ê: viết “c”.', en: '“ô” is not i, e or ê: write “c”.' }, null,
            { vi: '“qu” không dùng ở từ này.', en: '“qu” isn’t used in this word.' }
          ] }
      ] },
    // Trò 3: xếp lại câu đã biết nói (lời nói với ông bà, bố mẹ)
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'doc-viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (người nói), dt (động từ), bo (bổ ngữ), a (ạ, nhé), phu (có … không), tg (thời gian)
      luot: [
        { manh: [['Con', 'chu'], ['chào', 'dt'], ['bà', 'bo'], ['ạ.', 'a']], tron: [2, 3, 0, 1], en: 'Hello, Grandma. (polite)' },
        { manh: [['Bà', 'chu'], ['có', 'phu'], ['khoẻ', 'dt'], ['không', 'phu'], ['ạ?', 'a']], tron: [3, 0, 4, 2, 1], en: 'Are you well, Grandma?' },
        { manh: [['Con', 'chu'], ['cảm ơn', 'dt'], ['bà', 'bo'], ['ạ.', 'a']], tron: [3, 1, 2, 0], en: 'Thank you, Grandma.' },
        { manh: [['Con', 'chu'], ['nhớ', 'dt'], ['bà', 'bo'], ['lắm.', 'bo2']], tron: [2, 3, 1, 0], en: 'I miss you so much, Grandma.' },
        { manh: [['Cháu', 'chu'], ['thích', 'dt'], ['ăn', 'dt2'], ['canh chua cá.', 'bo']], tron: [3, 0, 2, 1], en: 'I like sour fish soup.' },
        { manh: [['Hè này', 'tg'], ['con', 'chu'], ['về', 'dt'], ['quê', 'bo'], ['thăm bà.', 'bo2']], tron: [4, 2, 0, 3, 1], en: 'This summer I’ll come back to the home town to visit you, Grandma.' },
        { manh: [['Ông', 'chu'], ['kể', 'dt'], ['chuyện', 'bo'], ['cho con', 'bo2'], ['nghe nhé.', 'a']], tron: [3, 1, 4, 0, 2], en: 'Grandpa, tell me a story, please.' }
      ],
      goiY: {
        '>a': { vi: '“ạ”, “nhé” đứng cuối câu.', en: '“ạ” and “nhé” go at the end.' },
        'dt>bo': { vi: 'Việc làm đứng trước người được nói tới: chào bà.', en: 'The action comes before the person: chào bà.' },
        'phu': { vi: 'Câu hỏi: có … không?', en: 'Question pattern: có … không?' },
        'tg>chu': { vi: 'Thời gian có thể đứng đầu câu: Hè này…', en: 'Time can go first: Hè này… (this summer…)' },
        'chu': { vi: 'Câu bắt đầu bằng người nói.', en: 'Start with the speaker.' },
        'khac': { vi: 'Nói câu này thành tiếng, rồi xếp theo lời nói.', en: 'Say the sentence aloud, then follow what you say.' }
      } }
  ],
  // Đoạn nghe: tin nhắn thoại của bà. Khoảng 100 tiếng, 60–90 giây.
  doanNghe: {
    bieu: '📱', kieu: { vi: 'Tin nhắn thoại', en: 'Voice message' },
    tinhHuong: { vi: 'Bà ở Việt Nam gửi tin nhắn thoại.', en: 'Grandma in Vietnam sends a voice message.' },
    cau: [
      'Con ơi, bà đây.',
      'Hôm nay ở quê trời mát lắm.',
      'Sáng nay ông đi chợ mua được một con cá to.',
      'Bà nấu canh chua cá, món con thích nhất đó.',
      'Cô Kim ở nhà bên cạnh mới cho bà một hộp kẹo dừa.',
      'Bà để dành cho con.',
      'Bà nghe mẹ con nói con đang tập viết chữ Việt.',
      'Bà vui lắm.',
      'Con viết cho bà một tin nhắn ngắn nhé.',
      'Con kể cho bà nghe ở trường có gì vui.',
      'Viết sai cũng không sao, bà đọc được hết.',
      'Bà nhớ con lắm.',
      'Hè này con về quê với bà nhé!'
    ],
    dich: [
      'Hello dear, it’s Grandma.',
      'The weather in the home town is lovely and cool today.',
      'This morning Grandpa went to the market and bought a big fish.',
      'I’m cooking sour fish soup – your favourite.',
      'Kim, the lady next door, just gave me a box of coconut candy.',
      'I’m keeping it for you.',
      'Your mum told me you’re learning to write Vietnamese.',
      'I’m so happy.',
      'Write me a short message, will you?',
      'Tell me what’s fun at school.',
      'It’s fine if you make mistakes – I can read it all.',
      'I miss you so much.',
      'Come back to the home town and see me this summer!'
    ],
    hoi: [
      { hoi: 'Sáng nay ông mua gì?', en: 'What did Grandpa buy this morning?', chon: ['Một con gà', 'Một con cá', 'Một hộp kẹo'], chonEn: ['A chicken', 'A fish', 'A box of candy'], dung: 1 },
      { hoi: 'Bà nấu món gì?', en: 'What is Grandma cooking?', chon: ['Canh chua cá', 'Cá kho', 'Phở'], chonEn: ['Sour fish soup', 'Braised fish', 'Phở'], dung: 0 },
      { hoi: 'Ai cho bà hộp kẹo dừa?', en: 'Who gave Grandma the coconut candy?', chon: ['Mẹ', 'Cô Kim', 'Ông'], chonEn: ['Mum', 'Kim, the neighbour', 'Grandpa'], dung: 1 },
      { hoi: 'Bà muốn con làm gì?', en: 'What does Grandma want you to do?', chon: ['Gọi điện cho bà', 'Đi chợ với ông', 'Viết tin nhắn cho bà'], chonEn: ['Phone her', 'Go to the market with Grandpa', 'Write her a message'], dung: 2 }
    ]
  },
  // Nhiệm vụ viết: tin nhắn trả lời bà (máy chấm hình thức trên máy; bài viết không lưu, không gửi)
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [3, 5],
    tinhHuong: { vi: 'Viết tin nhắn ngắn trả lời bà. Viết những câu bạn vẫn nói với bà.', en: 'Write a short message back to Grandma. Write the sentences you would normally say to her.' },
    y: [
      { vi: 'Chào bà, hỏi thăm sức khoẻ.', en: 'Greet Grandma and ask how she is.' },
      { vi: 'Cảm ơn bà vì hộp kẹo.', en: 'Thank her for the candy.' },
      { vi: 'Kể một việc vui hoặc nói bạn nhớ bà.', en: 'Tell her one fun thing, or say you miss her.' }
    ],
    canDung: [
      { ten: { vi: 'ạ', en: 'ạ (polite)' }, tu: ['ạ'] },
      { ten: { vi: 'khoẻ', en: 'khoẻ (well)' }, tu: ['khoẻ', 'khỏe'] },
      { ten: { vi: 'cảm ơn', en: 'cảm ơn (thank you)' }, tu: ['cảm ơn', 'cám ơn'] }
    ],
    goiYO: 'Con chào bà ạ.',
    mau: 'Con chào bà ạ.\nBà có khoẻ không ạ?\nCon cảm ơn bà vì hộp kẹo dừa.\nCon nhớ bà lắm.'
  },
  qua: {
    bieu: '✉️', ten: 'Lá thư cho ông bà',
    dong: [
      { chu: 'Nhiều gia đình Việt ở nước ngoài gọi điện, nhắn tin cho ông bà mỗi tuần.', en: 'Many Vietnamese families abroad call or message their grandparents every week.' },
      { chu: 'Một tin nhắn ngắn bằng chữ Việt làm ông bà rất vui.', en: 'A short message written in Vietnamese makes grandparents very happy.' },
      { chu: 'Con nhớ bà lắm.', en: 'I miss you so much, Grandma.', noi: true }
    ]
  },
  tiep: { href: '../../#cvcec', nhan: { vi: 'Về danh sách bài', en: 'Back to the lesson list' } }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
