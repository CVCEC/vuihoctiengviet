/* Chương trình CVCEC · Bậc 5 · Bài 7 (cv-b5-07) – theo khung CVCEC duyệt 30-11-2026, soạn Đợt G (03-12-2026).
   Chủ điểm: van-hoc (thơ lục bát). Ngữ pháp vui: ôn văn viết và văn nói, nhấn mạnh (chính).
   Bản quyền: chỉ dùng ca dao (văn học dân gian), hai câu mở đầu "Truyện Kiều" của Nguyễn Du (1766–1820) và hai câu
   "Thề non nước" của Tản Đà (1889–1939) – đều đã hết hạn bản quyền, có ghi nguồn; các cặp lục bát khác do CVCEC tự viết
   ("Xa quê nhớ khói lam chiều…", "Mùa xuân hoa nở ngát hương…").
   Bậc 5: hướng dẫn chỉ bằng tiếng Việt (VN); tiếng Anh chỉ ở nhãn nút, phản hồi và câu mục tiêu. Bộ máy: chuong-trinh/cv.js. */
const VN = s => ({ vi: s, en: s });
const BAI_HOC = {
  ma: 'cv-b5-07', bac: 5, so: 7, chuDiem: 'van-hoc',
  nhan: { vi: 'Chương trình CVCEC · Bậc 5 · Bài 7', en: 'CVCEC Programme · Level 5 · Lesson 7' },
  ten: 'Thơ lục bát', tenEn: 'Lục bát poetry',
  mucTieu: { chu: 'Tôi nhận ra nhịp, vần và cảm xúc trong thơ lục bát, và viết được một cặp lục bát đơn giản.', en: 'I can recognise the rhythm, rhyme and feeling of lục bát poetry and write a simple lục bát couplet.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Xa quê nhớ khói lam', 'chiều,', 'Nhớ lời mẹ hát, nhớ', 'diều trên đê.'],
    congThuc: [
      { chu: VN('câu lục: 6 tiếng') },
      { chu: VN('tiếng 6 vần với tiếng 6') },
      { chu: VN('câu bát: 8 tiếng') }
    ],
    noi: '·',
    cau: [
      { chu: 'Xa quê nhớ khói lam chiều, Nhớ lời mẹ hát, nhớ diều trên đê. (CVCEC)' },
      { chu: 'Công cha như núi Thái Sơn, Nghĩa mẹ như nước trong nguồn chảy ra. (Ca dao)' },
      { chu: 'Trăm năm trong cõi người ta, Chữ tài chữ mệnh khéo là ghét nhau. (Nguyễn Du, Truyện Kiều)' }
    ],
    tuMoi: [
      { chu: 'câu lục', nhan: VN('câu sáu tiếng') },
      { chu: 'câu bát', nhan: VN('câu tám tiếng') },
      { chu: 'vần', nhan: VN('hai tiếng có phần vần giống hoặc gần giống: chiều – diều') },
      { chu: 'ngâm thơ', nhan: VN('đọc thơ ngân nga, kéo dài theo làn điệu') }
    ]
  },
  troChoi: [
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: VN('Chọn tiếng hiệp vần.'),
      luot: [
        { truoc: 'Công cha như núi Thái Sơn, Nghĩa mẹ như nước trong', sau: 'chảy ra.', chon: ['sông', 'nguồn', 'suối'], dung: 1,
          ghiChu: { vi: 'Ca dao. “Sơn” – “nguồn”: vần gần (ơn – uôn).', en: 'Folk verse. “Sơn” – “nguồn”: near rhyme (ơn – uôn).' },
          goiY: [
            { vi: 'Tiếng thứ sáu câu bát phải vần với “Sơn”.', en: 'The 6th syllable of the 8-line must rhyme with “Sơn”.' }, null,
            { vi: 'Tiếng thứ sáu câu bát phải vần với “Sơn”.', en: 'The 6th syllable of the 8-line must rhyme with “Sơn”.' }
          ] },
        { truoc: 'Bầu ơi thương lấy bí', sau: ', Tuy rằng khác giống nhưng chung một giàn.', chon: ['cùng', 'với', 'nhau'], dung: 0,
          ghiChu: { vi: 'Ca dao. Tiếng cuối câu lục “cùng” vần với tiếng thứ sáu câu bát “chung”.', en: 'Folk verse. “cùng” rhymes with “chung”, the 6th syllable of the next line.' },
          goiY: [ null,
            { vi: 'Tiếng cuối câu lục phải vần với “chung”.', en: 'The last syllable must rhyme with “chung”.' },
            { vi: 'Đúng ý nhưng không vần với “chung”.', en: 'Right meaning, but it does not rhyme with “chung”.' }
          ] },
        { truoc: 'Trong đầm gì đẹp bằng', sau: ', Lá xanh bông trắng lại chen nhị vàng.', chon: ['hoa', 'súng', 'sen'], dung: 2,
          ghiChu: { vi: 'Ca dao. “sen” – “chen”.', en: 'Folk verse. “sen” – “chen”.' },
          goiY: [
            { vi: 'Tiếng cuối câu lục phải vần với “chen”.', en: 'The last syllable must rhyme with “chen”.' },
            { vi: 'Tiếng cuối câu lục phải vần với “chen”.', en: 'The last syllable must rhyme with “chen”.' }, null
          ] },
        { truoc: 'Ai ơi bưng bát cơm', sau: ', Dẻo thơm một hạt đắng cay muôn phần.', chon: ['đầy', 'no', 'vơi'], dung: 0,
          ghiChu: { vi: 'Ca dao. “đầy” – “cay”.', en: 'Folk verse. “đầy” – “cay”.' },
          goiY: [ null,
            { vi: 'Tiếng cuối câu lục phải vần với “cay”.', en: 'The last syllable must rhyme with “cay”.' },
            { vi: 'Tiếng cuối câu lục phải vần với “cay”, lại trái nghĩa “bát cơm đầy”.', en: 'It must rhyme with “cay”, and “vơi” means the opposite.' }
          ] },
        { truoc: 'Nhiễu điều phủ lấy giá', sau: ', Người trong một nước phải thương nhau cùng.', chon: ['đèn', 'gương', 'vàng'], dung: 1,
          ghiChu: { vi: 'Ca dao. “gương” – “thương”.', en: 'Folk verse. “gương” – “thương”.' },
          goiY: [
            { vi: 'Tiếng cuối câu lục phải vần với “thương”.', en: 'The last syllable must rhyme with “thương”.' }, null,
            { vi: 'Tiếng cuối câu lục phải vần với “thương”.', en: 'The last syllable must rhyme with “thương”.' }
          ] },
        { truoc: 'Trăm năm trong cõi người', sau: ', Chữ tài chữ mệnh khéo là ghét nhau.', chon: ['đời', 'mình', 'ta'], dung: 2,
          ghiChu: { vi: 'Nguyễn Du, Truyện Kiều. “ta” – “là”.', en: 'Nguyễn Du, The Tale of Kiều. “ta” – “là”.' },
          goiY: [
            { vi: 'Tiếng cuối câu lục phải vần với “là”.', en: 'The last syllable must rhyme with “là”.' },
            { vi: 'Tiếng cuối câu lục phải vần với “là”.', en: 'The last syllable must rhyme with “là”.' }, null
          ] },
        { truoc: 'Nước non nặng một lời', sau: ', Nước đi đi mãi không về cùng non.', chon: ['thề', 'hứa', 'nguyền'], dung: 0,
          ghiChu: { vi: 'Tản Đà, Thề non nước. “thề” – “về”.', en: 'Tản Đà, “Thề non nước”. “thề” – “về”.' },
          goiY: [ null,
            { vi: 'Tiếng cuối câu lục phải vần với “về”.', en: 'The last syllable must rhyme with “về”.' },
            { vi: 'Tiếng cuối câu lục phải vần với “về”.', en: 'The last syllable must rhyme with “về”.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: VN('Xếp lại cặp lục bát.'),
      // vai a → f: các nhịp 2 tiếng của câu lục (a, b, c) rồi câu bát (d, e, f)
      luot: [
        { manh: [['Công cha', 'a'], ['như núi', 'b'], ['Thái Sơn,', 'c'], ['nghĩa mẹ', 'd'], ['như nước', 'e'], ['trong nguồn chảy ra.', 'f']], tron: [3, 0, 5, 1, 4, 2] },
        { manh: [['Bầu ơi', 'a'], ['thương lấy', 'b'], ['bí cùng,', 'c'], ['tuy rằng', 'd'], ['khác giống', 'e'], ['nhưng chung một giàn.', 'f']], tron: [2, 5, 0, 4, 1, 3] },
        { manh: [['Trăm năm', 'a'], ['trong cõi', 'b'], ['người ta,', 'c'], ['chữ tài', 'd'], ['chữ mệnh', 'e'], ['khéo là ghét nhau.', 'f']], tron: [4, 2, 0, 5, 3, 1] },
        { manh: [['Nước non', 'a'], ['nặng một', 'b'], ['lời thề,', 'c'], ['nước đi', 'd'], ['đi mãi', 'e'], ['không về cùng non.', 'f']], tron: [5, 3, 1, 0, 4, 2] },
        { manh: [['Ai ơi', 'a'], ['bưng bát', 'b'], ['cơm đầy,', 'c'], ['dẻo thơm', 'd'], ['một hạt', 'e'], ['đắng cay muôn phần.', 'f']], tron: [2, 4, 0, 5, 1, 3] },
        { manh: [['Xa quê', 'a'], ['nhớ khói', 'b'], ['lam chiều,', 'c'], ['nhớ lời', 'd'], ['mẹ hát,', 'e'], ['nhớ diều trên đê.', 'f']], tron: [1, 5, 3, 0, 2, 4] },
        { manh: [['Mùa xuân', 'a'], ['hoa nở', 'b'], ['ngát hương,', 'c'], ['ông bà', 'd'], ['chúc Tết', 'e'], ['lời thương gửi về.', 'f']], tron: [4, 1, 5, 2, 0, 3] }
      ],
      goiY: {
        'a>b': { vi: 'Câu lục mở đầu bằng nhịp đầu tiên; nhớ nhịp đọc 2 – 2 – 2.', en: 'The 6-line starts with the first beat; read in 2 – 2 – 2.' },
        'c>d': { vi: 'Câu lục (6 tiếng) đứng trước, câu bát (8 tiếng) theo sau.', en: 'The 6-syllable line comes first, then the 8-syllable line.' },
        'c>e': { vi: 'Câu lục (6 tiếng) đứng trước, câu bát (8 tiếng) theo sau.', en: 'The 6-syllable line comes first, then the 8-syllable line.' },
        'c>f': { vi: 'Câu lục (6 tiếng) đứng trước, câu bát (8 tiếng) theo sau.', en: 'The 6-syllable line comes first, then the 8-syllable line.' },
        'f': { vi: 'Câu bát kết thúc bằng nhịp có dấu chấm.', en: 'The 8-line ends with the beat that has the full stop.' },
        'khac': { vi: 'Đọc thầm theo nhịp 6 – 8, tìm tiếng hiệp vần.', en: 'Read it to yourself in 6 – 8 and find the rhyme.' }
      } },
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: VN('Nghe thơ, chọn cảm xúc chính.'),
      luot: [
        { chu: 'Công cha như núi Thái Sơn, nghĩa mẹ như nước trong nguồn chảy ra.', tu: 'biết ơn cha mẹ', dung: 0, tranh: [
          { bieu: '💗', ten: 'biết ơn cha mẹ' },
          { bieu: '🏡', ten: 'nhớ quê', loi: 'nghia', goiY: { vi: '“Công cha… nghĩa mẹ”: nói về công ơn cha mẹ.', en: '“Công cha… nghĩa mẹ”: the debt to one’s parents.' } },
          { bieu: '🤝', ten: 'đoàn kết', loi: 'nghia', goiY: { vi: '“Công cha… nghĩa mẹ”: nói về công ơn cha mẹ.', en: '“Công cha… nghĩa mẹ”: the debt to one’s parents.' } }
        ] },
        { chu: 'Bầu ơi thương lấy bí cùng, tuy rằng khác giống nhưng chung một giàn.', tu: 'đoàn kết', dung: 2, tranh: [
          { bieu: '🌾', ten: 'quý hạt gạo', loi: 'nghia', goiY: { vi: 'Bầu, bí “chung một giàn”: người chung một nơi phải thương nhau.', en: 'Gourds “on one trellis”: people sharing a place should care for each other.' } },
          { bieu: '💔', ten: 'xót xa số phận', loi: 'nghia', goiY: { vi: 'Bầu, bí “chung một giàn”: người chung một nơi phải thương nhau.', en: 'Gourds “on one trellis”: people sharing a place should care for each other.' } },
          { bieu: '🤝', ten: 'đoàn kết' }
        ] },
        { chu: 'Ai ơi bưng bát cơm đầy, dẻo thơm một hạt đắng cay muôn phần.', tu: 'quý hạt gạo', dung: 1, tranh: [
          { bieu: '🌸', ten: 'ngợi ca vẻ đẹp', loi: 'nghia', goiY: { vi: '“đắng cay muôn phần”: nhớ công sức người làm ra hạt gạo.', en: '“countless hardships”: remember the work behind each grain.' } },
          { bieu: '🌾', ten: 'quý hạt gạo' },
          { bieu: '💗', ten: 'biết ơn cha mẹ', loi: 'nghia', goiY: { vi: '“đắng cay muôn phần”: nhớ công sức người làm ra hạt gạo.', en: '“countless hardships”: remember the work behind each grain.' } }
        ] },
        { chu: 'Xa quê nhớ khói lam chiều, nhớ lời mẹ hát, nhớ diều trên đê.', tu: 'nhớ quê', dung: 0, tranh: [
          { bieu: '🏡', ten: 'nhớ quê' },
          { bieu: '🤝', ten: 'đoàn kết', loi: 'nghia', goiY: { vi: '“Xa quê… nhớ”: nỗi nhớ quê hương.', en: '“Far from home… miss”: homesickness.' } },
          { bieu: '🌾', ten: 'quý hạt gạo', loi: 'nghia', goiY: { vi: '“Xa quê… nhớ”: nỗi nhớ quê hương.', en: '“Far from home… miss”: homesickness.' } }
        ] },
        { chu: 'Trong đầm gì đẹp bằng sen, lá xanh bông trắng lại chen nhị vàng.', tu: 'ngợi ca vẻ đẹp', dung: 2, tranh: [
          { bieu: '💔', ten: 'xót xa số phận', loi: 'nghia', goiY: { vi: '“gì đẹp bằng sen”: lời khen vẻ đẹp.', en: '“nothing as lovely as the lotus”: praise of beauty.' } },
          { bieu: '🏡', ten: 'nhớ quê', loi: 'nghia', goiY: { vi: '“gì đẹp bằng sen”: lời khen vẻ đẹp.', en: '“nothing as lovely as the lotus”: praise of beauty.' } },
          { bieu: '🌸', ten: 'ngợi ca vẻ đẹp' }
        ] },
        { chu: 'Trăm năm trong cõi người ta, chữ tài chữ mệnh khéo là ghét nhau.', tu: 'xót xa số phận', dung: 1, tranh: [
          { bieu: '🌸', ten: 'ngợi ca vẻ đẹp', loi: 'nghia', goiY: { vi: 'Tài và mệnh “ghét nhau”: người tài thường gặp số phận buồn.', en: 'Talent and fate “hate each other”: the gifted often meet a sad fate.' } },
          { bieu: '💔', ten: 'xót xa số phận' },
          { bieu: '💗', ten: 'biết ơn cha mẹ', loi: 'nghia', goiY: { vi: 'Tài và mệnh “ghét nhau”: người tài thường gặp số phận buồn.', en: 'Talent and fate “hate each other”: the gifted often meet a sad fate.' } }
        ] },
        { chu: 'Nước non nặng một lời thề, nước đi đi mãi không về cùng non.', tu: 'thương nhớ, chờ đợi', dung: 1, tranh: [
          { bieu: '🤝', ten: 'đoàn kết', loi: 'nghia', goiY: { vi: 'Nước đi mãi không về, non ở lại: nỗi nhớ thương, chờ đợi.', en: 'The water leaves and never returns to the mountain: longing and waiting.' } },
          { bieu: '⏳', ten: 'thương nhớ, chờ đợi' },
          { bieu: '🌾', ten: 'quý hạt gạo', loi: 'nghia', goiY: { vi: 'Nước đi mãi không về, non ở lại: nỗi nhớ thương, chờ đợi.', en: 'The water leaves and never returns to the mountain: longing and waiting.' } }
        ] }
      ] }
  ],
  doanNghe: {
    bieu: '🎙️', kieu: VN('Bài giới thiệu thơ'),
    tinhHuong: VN('Một nghệ sĩ giới thiệu thơ lục bát trong chương trình “Câu thơ quê hương”. Nghe và chú ý luật thơ.'),
    cau: [
      'Kính chào quý thính giả. Hôm nay chúng ta cùng tìm hiểu thể thơ lục bát, thể thơ gần gũi nhất với người Việt.',
      'Lục bát nghĩa là sáu và tám: câu trên có sáu tiếng, gọi là câu lục; câu dưới có tám tiếng, gọi là câu bát.',
      'Hai câu lục và bát nối tiếp nhau, cứ thế bài thơ có thể dài bao nhiêu cũng được.',
      'Điều làm nên nhạc điệu của lục bát chính là cách gieo vần.',
      'Tiếng thứ sáu của câu lục vần với tiếng thứ sáu của câu bát.',
      'Rồi tiếng thứ tám của câu bát lại vần với tiếng cuối của câu lục tiếp theo.',
      'Hãy nghe câu ca dao: “Trong đầm gì đẹp bằng sen, lá xanh bông trắng lại chen nhị vàng.”',
      'Các bạn thấy không, tiếng “sen” vần với tiếng “chen”, đọc lên nghe rất êm tai.',
      'Nhịp phổ biến của lục bát là nhịp chẵn, hai tiếng một, đọc chậm rãi như lời ru.',
      'Phần lớn ca dao, hát ru của người Việt được viết bằng thể thơ này, nên rất dễ thuộc, dễ nhớ.',
      'Đỉnh cao của thơ lục bát là Truyện Kiều của đại thi hào Nguyễn Du, dài 3254 câu.',
      'Đến cả những người không biết chữ ngày xưa cũng thuộc lòng nhiều đoạn Truyện Kiều.',
      'Trong các dịp lễ Tết, hội làng, người ta còn ngâm thơ lục bát, giọng ngâm ngân dài, tha thiết.',
      'Cuối chương trình, mời các bạn tự sáng tác một cặp lục bát về quê hương của mình và gửi về cho chúng tôi.'
    ],
    hoi: [
      { hoi: 'Câu lục và câu bát có bao nhiêu tiếng?', en: "How many syllables are there in a lục line and in a bát line?", chon: ['Năm tiếng và bảy tiếng', 'Sáu tiếng và tám tiếng', 'Bảy tiếng và tám tiếng'], dung: 1 },
      { hoi: 'Tiếng thứ sáu của câu lục vần với tiếng nào?', en: "Which syllable does the sixth syllable of the lục line rhyme with?", chon: ['Tiếng thứ sáu của câu bát', 'Tiếng đầu tiên của câu bát', 'Tiếng thứ tư của câu bát'], dung: 0 },
      { hoi: 'Vì sao ca dao, hát ru dễ thuộc, dễ nhớ?', en: "Why are folk verses and lullabies easy to learn by heart?", chon: ['Vì rất ngắn, chỉ có một câu', 'Vì không có vần', 'Vì phần lớn viết bằng thể lục bát có vần, có nhịp'], dung: 2 },
      { hoi: 'Truyện Kiều của Nguyễn Du dài bao nhiêu câu?', en: "How many lines long is Nguyễn Du's Tale of Kiều?", chon: ['1010 câu', '3254 câu', '2026 câu'], dung: 1 }
    ]
  },
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [4, 10],
    tinhHuong: VN('Sáng tác một hoặc hai cặp lục bát về quê hương, gia đình hoặc nơi bạn sống (mỗi câu một dòng), rồi viết 2–4 câu giải thích hình ảnh và vần bạn đã chọn. Máy không kiểm tra được luật thơ: bạn tự đếm tiếng (6 – 8) và xem tiếng thứ sáu câu lục có vần với tiếng thứ sáu câu bát không.'),
    y: [
      VN('Câu lục 6 tiếng, câu bát 8 tiếng, mỗi câu một dòng.'),
      VN('Tiếng thứ sáu câu lục vần với tiếng thứ sáu câu bát.'),
      VN('Vài câu văn xuôi: hình ảnh, cảm xúc và cặp vần bạn chọn; dùng “chính” để nhấn mạnh.')
    ],
    canDung: [
      { ten: VN('nói về vần: “vần”'), tu: ['vần'] },
      { ten: VN('nói về hình ảnh hoặc cảm xúc'), tu: ['hình ảnh', 'cảm xúc'] },
      { ten: VN('nhấn mạnh: chính'), tu: ['chính'] }
    ],
    mau: 'Xa quê nhớ khói lam chiều,\nNhớ lời mẹ hát, nhớ diều trên đê.\nMùa xuân hoa nở ngát hương,\nÔng bà chúc Tết lời thương gửi về.\nTrong cặp thứ nhất, tôi chọn vần “chiều” – “diều”, đọc lên nghe nhẹ như lời ru.\nHình ảnh khói lam chiều và cánh diều trên đê chính là điều tôi nhớ nhất về tuổi thơ.\nCặp thứ hai dùng vần “hương” – “thương” để nói cảm xúc ấm áp ngày Tết.'
  },
  qua: {
    bieu: '🎶', ten: 'Ngâm thơ',
    dong: [
      { chu: 'Ngâm thơ là đọc thơ ngân nga, kéo dài theo làn điệu, thường nghe trong ngày Tết, ngày hội.' },
      { chu: 'Truyện Kiều của Nguyễn Du có 3254 câu, phần lớn người Việt thuộc ít nhất vài câu.' },
      { chu: 'Trăm năm trong cõi người ta, chữ tài chữ mệnh khéo là ghét nhau.', noi: true }
    ]
  },
  tiep: { href: '../cv-b5-08/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
