/* Chương trình CVCEC · Bậc 4 · Bài 7 (cv-b4-07) – theo khung CVCEC duyệt 30-11-2026, soạn Đợt G (03-12-2026).
   Chủ điểm: xa-hoi (phố phường và làng quê). Ngữ pháp vui: từ láy (np-b4-tu-lay).
   Mọi câu, đoạn tả mẫu do CVCEC tự soạn. Bộ máy: chuong-trinh/cv.js.
   Bậc 4: tiếng Anh chỉ cho hướng dẫn, gợi ý và từ khó (nút EN).
   Nhiệm vụ: Viết – đoạn tả cảnh 8–12 câu, ít nhất 4 từ láy. Bài tiếp: cv-b4-08. */
const BAI_HOC = {
  ma: 'cv-b4-07', bac: 4, so: 7, chuDiem: 'xa-hoi', nutEn: true,
  nhan: { vi: 'Chương trình CVCEC · Bậc 4 · Bài 7', en: 'CVCEC Programme · Level 4 · Lesson 7' },
  ten: 'Phố phường và làng quê', tenEn: 'Town and village life',
  // đối chiếu B4 · Viết 1, B4 · Đọc 1
  mucTieu: { chu: 'Hôm nay tôi học: miêu tả cảnh vật, âm thanh cho sống động.', en: 'Today’s lesson: describing scenes and sounds vividly.' },
  kyNang: ['nghe', 'viet', 'doc'],
  mau: {
    hinhDong: ['lấp lánh', 'rì rào', 'tấp nập', 'lung linh'],
    noi: '·',
    congThuc: [
      { chu: { vi: 'tiếng gốc', en: 'base syllable' } },
      { chu: '+', nhan: false },
      { chu: { vi: 'tiếng láy (lặp âm / vần)', en: 'echo syllable (repeats a sound / rhyme)' }, nhan: true }
    ],
    cau: [
      { chu: 'Mặt hồ lấp lánh dưới nắng sớm.', en: '“lấp lánh” = sparkling (light).' },
      { chu: 'Gió thổi rì rào qua rặng tre.', en: '“rì rào” = rustling, murmuring (sound).' },
      { chu: 'Chợ Tết đông vui, người mua kẻ bán tấp nập.', en: '“tấp nập” = bustling (movement).' }
    ],
    tuMoi: [
      { chu: 'từ láy', nhan: { vi: 'từ có các tiếng lặp lại âm hoặc vần', en: 'reduplicative word' }, en: 'từ láy = reduplicative word · lấp lánh = sparkling · rì rào = rustling · tấp nập = bustling · thoang thoảng = faintly fragrant · râm ran = a chorus of buzzing' },
      { chu: 'lấp lánh', nhan: { vi: 'ánh sáng lúc tỏ lúc mờ', en: 'sparkling' } },
      { chu: 'rì rào', nhan: { vi: 'tiếng gió, tiếng sóng nhẹ, đều', en: 'rustling' } },
      { chu: 'tấp nập', nhan: { vi: 'nhiều người qua lại liên tục', en: 'bustling' } },
      { chu: 'thoang thoảng', nhan: { vi: 'mùi thơm nhẹ, lúc có lúc không', en: 'faintly fragrant' } },
      { chu: 'râm ran', nhan: { vi: 'nhiều tiếng nhỏ vang lên cùng lúc', en: 'a buzzing chorus' } }
    ],
    ghiNho: { vi: 'Từ láy làm câu tả sống động hơn: ánh sáng (lấp lánh, lung linh), âm thanh (rì rào, róc rách, râm ran), hoạt động (tấp nập, nhộn nhịp), mùi (thoang thoảng), cảm xúc (bồi hồi, nao nao). Nhiều từ láy chỉ dùng cho một loại sự vật: “róc rách” cho nước, “lấp lánh” cho ánh sáng.', en: 'Reduplicative words make descriptions vivid: light (lấp lánh, lung linh), sound (rì rào, róc rách, râm ran), movement (tấp nập, nhộn nhịp), smell (thoang thoảng), feeling (bồi hồi, nao nao). Many fit only one kind of thing: “róc rách” for water, “lấp lánh” for light.' }
  },
  troChoi: [
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'tu-vung',
      lenh: { vi: 'Chọn từ láy hợp câu.', en: 'Choose the fitting reduplicative word.' },
      luot: [
        { truoc: 'Dòng suối chảy', sau: 'qua khe đá.', chon: ['róc rách', 'lấp lánh', 'tấp nập'], dung: 0, bieu: '🏞️',
          goiY: [ null,
            { vi: '“lấp lánh” tả ánh sáng; tiếng nước chảy là “róc rách”.', en: '“lấp lánh” is for light; flowing water is “róc rách”.' },
            { vi: '“tấp nập” tả người qua lại; tiếng nước chảy là “róc rách”.', en: '“tấp nập” is for crowds; flowing water is “róc rách”.' }
          ] },
        { truoc: 'Đêm Trung thu, đèn lồng', sau: 'khắp phố cổ.', chon: ['rì rào', 'lung linh', 'thoang thoảng'], dung: 1, bieu: '🏮',
          goiY: [
            { vi: '“rì rào” là âm thanh; đèn sáng lúc tỏ lúc mờ là “lung linh”.', en: '“rì rào” is a sound; flickering lights are “lung linh”.' }, null,
            { vi: '“thoang thoảng” tả mùi; đèn sáng là “lung linh”.', en: '“thoang thoảng” is for smells; lights are “lung linh”.' }
          ] },
        { truoc: 'Mùa hè, ve kêu', sau: 'trên những hàng cây.', chon: ['râm ran', 'lấp lánh', 'nhộn nhịp'], dung: 0, bieu: '🌳',
          goiY: [ null,
            { vi: '“lấp lánh” là ánh sáng; tiếng ve kêu cùng lúc là “râm ran”.', en: '“lấp lánh” is light; a chorus of cicadas is “râm ran”.' },
            { vi: '“nhộn nhịp” tả cảnh đông vui; tiếng ve là “râm ran”.', en: '“nhộn nhịp” is a lively scene; cicadas are “râm ran”.' }
          ] },
        { truoc: 'Gần trưa, mùi cơm mới', sau: 'bay ra từ căn bếp nhỏ.', chon: ['róc rách', 'thoang thoảng', 'lung linh'], dung: 1, bieu: '🍚',
          goiY: [
            { vi: '“róc rách” là tiếng nước; mùi thơm nhẹ là “thoang thoảng”.', en: '“róc rách” is water; a light smell is “thoang thoảng”.' }, null,
            { vi: '“lung linh” là ánh sáng; mùi thơm nhẹ là “thoang thoảng”.', en: '“lung linh” is light; a light smell is “thoang thoảng”.' }
          ] },
        { truoc: 'Sáng sớm, chợ đã', sau: 'người mua kẻ bán.', chon: ['tấp nập', 'rì rào', 'thoang thoảng'], dung: 0, bieu: '🧺',
          goiY: [ null,
            { vi: '“rì rào” là tiếng gió; người qua lại đông là “tấp nập”.', en: '“rì rào” is the wind; crowds coming and going are “tấp nập”.' },
            { vi: '“thoang thoảng” tả mùi; người đông là “tấp nập”.', en: '“thoang thoảng” is a smell; crowds are “tấp nập”.' }
          ] },
        { truoc: 'Về thăm làng cũ, lòng tôi', sau: 'khó tả.', chon: ['bồi hồi', 'róc rách', 'lấp lánh'], dung: 0, bieu: '🏡',
          goiY: [ null,
            { vi: '“róc rách” là tiếng nước; cảm xúc xao động là “bồi hồi”.', en: '“róc rách” is water; a stirring feeling is “bồi hồi”.' },
            { vi: '“lấp lánh” là ánh sáng; cảm xúc xao động là “bồi hồi”.', en: '“lấp lánh” is light; a stirring feeling is “bồi hồi”.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: tg (thời gian, nơi chốn), chu, v (động từ), lay (từ láy), bo
      luot: [
        { manh: [['Buổi tối,', 'tg'], ['phố cổ', 'chu'], ['lung linh', 'lay'], ['ánh đèn lồng.', 'bo']], tron: [2, 0, 3, 1] },
        { manh: [['Trên cánh đồng,', 'tg'], ['lúa', 'chu'], ['rì rào', 'lay'], ['trong gió.', 'bo']], tron: [3, 1, 0, 2] },
        { manh: [['Ngoài ngõ,', 'tg'], ['trẻ con', 'chu'], ['nô đùa', 'v'], ['ríu rít.', 'lay']], tron: [1, 3, 2, 0] },
        { manh: [['Dưới nắng,', 'tg'], ['mặt sông', 'chu'], ['lấp lánh', 'lay'], ['như dát bạc.', 'bo']], tron: [3, 2, 0, 1] },
        { manh: [['Cuối tuần,', 'tg'], ['phố đi bộ', 'chu'], ['đông vui,', 'v'], ['nhộn nhịp.', 'lay']], tron: [2, 3, 1, 0] },
        { manh: [['Từ trong bếp,', 'tg'], ['mùi bánh', 'chu'], ['bay ra', 'v'], ['thoang thoảng.', 'lay']], tron: [2, 0, 3, 1] }
      ],
      goiY: {
        'tg>chu': { vi: 'Thời gian, nơi chốn đứng đầu câu.', en: 'Time or place goes first.' },
        'tg>v': { vi: 'Thời gian, nơi chốn đứng đầu câu.', en: 'Time or place goes first.' },
        'tg>lay': { vi: 'Thời gian, nơi chốn đứng đầu câu.', en: 'Time or place goes first.' },
        'tg>bo': { vi: 'Thời gian, nơi chốn đứng đầu câu.', en: 'Time or place goes first.' },
        '>chu': { vi: 'Sau thời gian, nơi chốn là sự vật được tả.', en: 'Next comes the thing being described.' },
        '>v': { vi: 'Động từ đứng sau chủ ngữ.', en: 'The verb follows the subject.' },
        '>lay': { vi: 'Từ láy đứng sau sự vật hoặc hoạt động nó tả.', en: 'The reduplicative word follows what it describes.' },
        '>bo': { vi: 'Phần bổ sung đứng cuối câu.', en: 'The rest goes at the end.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } },
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe câu, chọn cảnh đúng.', en: 'Listen, pick the right scene.' },
      luot: [
        { chu: 'Nước chảy róc rách bên chân cầu tre.', tu: 'róc rách', dung: 0, tranh: [
          { bieu: '🏞️', ten: 'suối, nước chảy' },
          { bieu: '🏮', ten: 'đèn lồng', loi: 'nghia', goiY: { vi: '“róc rách” là tiếng nước chảy.', en: '“róc rách” is the sound of flowing water.' } },
          { bieu: '🧺', ten: 'phiên chợ', loi: 'nghia', goiY: { vi: '“róc rách” là tiếng nước chảy.', en: '“róc rách” is the sound of flowing water.' } }
        ] },
        { chu: 'Đèn lồng lung linh dọc hai bờ sông Hoài.', tu: 'lung linh', dung: 1, tranh: [
          { bieu: '🌾', ten: 'cánh đồng lúa', loi: 'nghia', goiY: { vi: '“lung linh” tả ánh đèn.', en: '“lung linh” describes lights.' } },
          { bieu: '🏮', ten: 'đèn lồng' },
          { bieu: '🌳', ten: 'hàng cây có ve', loi: 'nghia', goiY: { vi: '“lung linh” tả ánh đèn.', en: '“lung linh” describes lights.' } }
        ] },
        { chu: 'Phiên chợ quê tấp nập từ lúc tinh mơ.', tu: 'tấp nập', dung: 2, tranh: [
          { bieu: '🏞️', ten: 'suối, nước chảy', loi: 'nghia', goiY: { vi: '“tấp nập” tả nhiều người qua lại: phiên chợ.', en: '“tấp nập” means bustling crowds: the market.' } },
          { bieu: '🏡', ten: 'ngôi nhà vắng', loi: 'nghia', goiY: { vi: '“tấp nập” tả nhiều người qua lại: phiên chợ.', en: '“tấp nập” means bustling crowds: the market.' } },
          { bieu: '🧺', ten: 'phiên chợ' }
        ] },
        { chu: 'Ve kêu râm ran suốt buổi trưa hè.', tu: 'râm ran', dung: 0, tranh: [
          { bieu: '🌳', ten: 'hàng cây có ve' },
          { bieu: '🏮', ten: 'đèn lồng', loi: 'nghia', goiY: { vi: '“râm ran” là tiếng ve kêu cùng lúc.', en: '“râm ran” is cicadas buzzing together.' } },
          { bieu: '🍚', ten: 'nồi cơm', loi: 'nghia', goiY: { vi: '“râm ran” là tiếng ve kêu cùng lúc.', en: '“râm ran” is cicadas buzzing together.' } }
        ] },
        { chu: 'Gió thổi rì rào trên cánh đồng lúa chín.', tu: 'rì rào', dung: 1, tranh: [
          { bieu: '🏮', ten: 'đèn lồng', loi: 'nghia', goiY: { vi: '“rì rào” là tiếng gió qua lúa.', en: '“rì rào” is wind through the rice.' } },
          { bieu: '🌾', ten: 'cánh đồng lúa' },
          { bieu: '🧺', ten: 'phiên chợ', loi: 'nghia', goiY: { vi: '“rì rào” là tiếng gió qua lúa.', en: '“rì rào” is wind through the rice.' } }
        ] },
        { chu: 'Mùi cơm mới thoang thoảng trong gian bếp.', tu: 'thoang thoảng', dung: 2, tranh: [
          { bieu: '🌳', ten: 'hàng cây có ve', loi: 'nghia', goiY: { vi: '“thoang thoảng” tả mùi thơm nhẹ: nồi cơm.', en: '“thoang thoảng” is a light smell: the rice pot.' } },
          { bieu: '🏞️', ten: 'suối, nước chảy', loi: 'nghia', goiY: { vi: '“thoang thoảng” tả mùi thơm nhẹ: nồi cơm.', en: '“thoang thoảng” is a light smell: the rice pot.' } },
          { bieu: '🍚', ten: 'nồi cơm' }
        ] }
      ] }
  ],
  doanNghe: {
    bieu: '🧺', kieu: { vi: 'Lời kể', en: 'Recollection' },
    tinhHuong: { vi: 'Bác Hưng kể cho cháu nghe về phiên chợ quê ngày xưa. Chú ý các từ láy.', en: 'Uncle Hưng tells a young relative about the village market of the old days. Notice the reduplicative words.' },
    cau: [
      'Hồi bác còn nhỏ, làng mình cứ năm ngày lại có một phiên chợ.',
      'Từ lúc trời còn tờ mờ, người các làng bên đã lũ lượt kéo về.',
      'Tiếng gánh hàng kẽo kẹt, tiếng chào mời ríu rít, tiếng gà vịt quang quác.',
      'Chợ họp dưới gốc đa to đầu làng, cạnh một cái ao nhỏ.',
      'Nắng lên, mặt ao lấp lánh, gió thổi rì rào trong tán lá đa.',
      'Hàng rau xanh mơn mởn, hàng cá còn nhảy lách tách trong thúng, hàng vải đủ màu sặc sỡ.',
      'Người ta mặc cả với nhau nhỏ nhẹ, quen thì cho thêm mớ rau, nắm hành.',
      'Bà bán xôi ngồi ngay cổng chợ, mùi xôi nếp thoang thoảng bay khắp nơi.',
      'Bọn trẻ con chúng bác chỉ mong được mẹ mua cho một cái bánh đúc, một cái kẹo kéo.',
      'Mẹ bác thường bán mấy rổ trứng gà, rồi mua cân thịt, ít mắm muối mang về.',
      'Gần trưa, chợ vãn dần, người về lác đác trên con đường đất.',
      'Bây giờ làng có siêu thị nhỏ, có cửa hàng tiện lợi, mua gì cũng tiện.',
      'Chợ quê vẫn còn, nhưng không còn đông vui, nhộn nhịp như ngày xưa nữa.',
      'Thỉnh thoảng đi qua gốc đa, bác lại thấy lòng bồi hồi, nhớ những phiên chợ năm nào.',
      'Lần sau về quê, bác sẽ dẫn cháu đi chợ sớm một lần cho biết.'
    ],
    hoi: [
      { hoi: 'Ngày xưa, chợ làng họp bao lâu một lần?', chon: ['Mỗi ngày', 'Năm ngày một lần', 'Mỗi tuần một lần'], dung: 1 },
      { hoi: 'Từ láy nào tả tiếng gánh hàng?', chon: ['kẽo kẹt', 'lấp lánh', 'lác đác'], dung: 0 },
      { hoi: '“Người về lác đác” nghĩa là gì?', chon: ['Rất đông người về', 'Chỉ còn ít người, thưa thớt', 'Không ai về'], dung: 1 },
      { hoi: 'Bây giờ bác Hưng cảm thấy thế nào khi đi qua gốc đa?', chon: ['Bồi hồi, nhớ chợ xưa', 'Vui vì có siêu thị', 'Không cảm thấy gì'], dung: 0 }
    ]
  },
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [8, 12],
    tinhHuong: { vi: 'Viết đoạn 8–12 câu tả một khu phố, một phiên chợ hoặc một làng quê bạn biết. Dùng ít nhất 4 từ láy.', en: 'Write 8–12 sentences describing a street, a market or a village you know. Use at least 4 reduplicative words.' },
    y: [
      { vi: 'Nơi nào, lúc nào (sáng, tối, mùa nào).', en: 'Where and when (morning, evening, which season).' },
      { vi: 'Ánh sáng, âm thanh, mùi, con người.', en: 'Light, sounds, smells, people.' },
      { vi: 'Cảm xúc của bạn.', en: 'How you feel.' }
    ],
    canDung: [
      { ten: { vi: 'ánh sáng: lấp lánh / lung linh…', en: 'light: lấp lánh / lung linh…' }, tu: ['lấp lánh', 'lung linh', 'rực rỡ', 'long lanh', 'le lói', 'nhấp nháy'] },
      { ten: { vi: 'âm thanh: rì rào / róc rách / ríu rít…', en: 'sound: rì rào / róc rách / ríu rít…' }, tu: ['rì rào', 'róc rách', 'râm ran', 'ríu rít', 'xôn xao', 'kẽo kẹt', 'lao xao', 'ầm ầm', 'lách cách'] },
      { ten: { vi: 'cảnh người: tấp nập / nhộn nhịp…', en: 'people: tấp nập / nhộn nhịp…' }, tu: ['tấp nập', 'nhộn nhịp', 'lác đác', 'vắng vẻ', 'đông đúc', 'lũ lượt', 'thưa thớt', 'náo nhiệt'] },
      { ten: { vi: 'mùi, cảm xúc: thoang thoảng / bồi hồi…', en: 'smell, feeling: thoang thoảng / bồi hồi…' }, tu: ['thoang thoảng', 'ngào ngạt', 'bồi hồi', 'nao nao', 'thân thương', 'xao xuyến', 'bâng khuâng', 'êm đềm', 'yên ả'] }
    ],
    mau: 'Tôi rất thích phố cổ Hội An vào buổi tối. Khi trời vừa tối, hàng trăm chiếc đèn lồng được thắp lên. Ánh đèn lung linh soi xuống mặt sông Hoài. Mặt nước lấp lánh như có ai rắc kim tuyến. Trên phố, du khách đi lại tấp nập. Tiếng nói cười, tiếng chào mời xôn xao khắp các con hẻm. Bên bờ sông, các cụ bà bán hoa đăng cho khách thả xuống nước. Mùi bánh mì và cao lầu thoang thoảng từ những quán nhỏ. Càng về khuya, phố càng yên ả hơn. Những ngôi nhà cổ màu vàng trông thật thân thương. Mỗi lần đi dạo ở đây, lòng tôi lại thấy bồi hồi khó tả.'
  },
  qua: {
    bieu: '🧺', ten: 'Gánh hàng rong',
    dong: [
      { chu: 'Trên phố Việt Nam, người bán hàng rong gánh đôi quang gánh hoặc đẩy xe đi khắp ngõ.', en: 'On Vietnamese streets, hawkers carry shoulder poles or push carts through the alleys.' },
      { chu: 'Mỗi món có một tiếng rao riêng, nghe là biết: “Ai xôi nóng đây!”, “Bánh mì nóng giòn đây!”.', en: 'Each food has its own street cry, recognisable at once.' },
      { chu: 'Tiếng rao lanh lảnh trong đêm đã đi vào ký ức của nhiều thế hệ người Việt.', en: 'Those ringing night-time calls are part of many generations’ memories.' },
      { chu: 'Ai xôi nóng đây!', en: '“Hot sticky rice here!” – a classic street cry.', noi: true }
    ]
  },
  tiep: { href: '../cv-b4-08/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
