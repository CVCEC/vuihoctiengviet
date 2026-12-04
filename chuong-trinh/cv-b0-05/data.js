/* Chương trình CVCEC · Bậc 0 cho người lớn · Bài 5 (cv-b0-05) – Đợt E, theo khuôn bài mẫu cv-b0-01 (CVCEC duyệt 03-12-2026).
   Chủ điểm: con-so (Số 0–100, số điện thoại). Ngữ pháp vui Bậc 0: ôn từ hỏi (gì, đâu, nào).
   Số: mười / mươi, mốt (21, 31…), lăm (15, 25…), tư (24, 34…); số điện thoại đọc từng số, theo nhóm, 0 đọc là "không".
   Trò 1 nghe – chọn số. Số điện thoại trong bài là số GIẢ (đầu 012, nay không dùng ở Việt Nam); bài không thu số thật.
   Song ngữ đầy đủ (nutEn). Mọi câu do CVCEC tự soạn; tên người, tên công ty là tên giả. Nhiệm vụ: Nói. */
const BAI_HOC = {
  ma: 'cv-b0-05', bac: 0, so: 5, chuDiem: 'con-so', tuyen: 'nguoi-lon', nutEn: true,
  nhan: { vi: 'Bậc 0 cho người lớn · Bài 5', en: 'Level 0 for adults · Lesson 5' },
  ten: 'Số 0–100, số điện thoại', tenEn: 'Numbers 0–100, phone numbers',
  // 1. Nghe câu mục tiêu (đối chiếu B0 · Nghe 2, B0 · Nói 3, B0 · Đọc 1)
  mucTieu: { chu: 'Hôm nay tôi học: đếm từ 0 đến 100 và đọc số điện thoại.', en: 'Today’s lesson: counting from 0 to 100 and saying phone numbers.' },
  kyNang: ['nghe', 'noi', 'doc'],
  // 2. Xem mẫu
  mau: {
    hinhDong: ['hai', 'mươi', 'lăm'],
    congThuc: [
      { chu: 'hai' },
      { chu: 'mươi', nhan: true },
      { chu: 'lăm' }
    ],
    cau: [
      { chu: 'Mười, mười một, mười lăm.', en: 'Ten, eleven, fifteen.' },
      { chu: 'Hai mươi mốt, hai mươi tư, hai mươi lăm.', en: 'Twenty-one, twenty-four, twenty-five.' },
      { chu: 'Số điện thoại là gì ạ?', en: 'What is the phone number? (polite)' }
    ],
    tuMoi: [
      { chu: 'không', nhan: { vi: 'số 0', en: 'zero' } },
      { chu: 'mười / mươi', nhan: { vi: '10 / số chục: hai mươi = 20', en: '10 / tens: hai mươi = 20' } },
      { chu: 'mốt', nhan: { vi: 'số 1 sau “mươi”: 21, 31…', en: '1 after “mươi”: 21, 31…' } },
      { chu: 'lăm', nhan: { vi: 'số 5 sau “mười, mươi”: 15, 25…', en: '5 after “mười / mươi”: 15, 25…' } },
      { chu: 'một trăm', nhan: { vi: '100', en: 'one hundred' } }
    ]
  },
  troChoi: [
    // Trò 1: nghe – chọn số
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn số đúng.', en: 'Listen, pick the number.' },
      luot: [
        { chu: 'mười lăm', tu: 'mười lăm', dung: 0, en: 'fifteen', tranh: [
          { bieu: '15', ten: 'mười lăm' },
          { bieu: '50', ten: 'năm mươi', loi: 'so', goiY: { vi: 'Nghe lại: “mười” đứng trước. 50 là “năm mươi”.', en: 'Listen again: “mười” comes first. 50 is “năm mươi”.' } },
          { bieu: '55', ten: 'năm mươi lăm', loi: 'so', goiY: { vi: 'Nghe lại: chỉ hai tiếng. 55 là “năm mươi lăm”.', en: 'Listen again: only two syllables. 55 is “năm mươi lăm”.' } }
        ] },
        { chu: 'hai mươi mốt', tu: 'hai mươi mốt', dung: 1, en: 'twenty-one', tranh: [
          { bieu: '12', ten: 'mười hai', loi: 'so', goiY: { vi: 'Nghe lại: “hai” đứng trước “mươi”, nên là số chục.', en: 'Listen again: “hai” comes before “mươi”, so it’s twenty-something.' } },
          { bieu: '21', ten: 'hai mươi mốt' },
          { bieu: '20', ten: 'hai mươi', loi: 'so', goiY: { vi: 'Nghe lại: có “mốt” ở cuối (= 1).', en: 'Listen again: there is “mốt” (= 1) at the end.' } }
        ] },
        { chu: 'ba mươi tư', tu: 'ba mươi tư', dung: 2, en: 'thirty-four', tranh: [
          { bieu: '43', ten: 'bốn mươi ba', loi: 'so', goiY: { vi: 'Nghe lại: số chục nói trước: “ba mươi”.', en: 'Listen again: the tens come first: “ba mươi”.' } },
          { bieu: '30', ten: 'ba mươi', loi: 'so', goiY: { vi: 'Nghe lại: có “tư” ở cuối (= 4).', en: 'Listen again: there is “tư” (= 4) at the end.' } },
          { bieu: '34', ten: 'ba mươi tư' }
        ] },
        { chu: 'chín mươi', tu: 'chín mươi', dung: 0, en: 'ninety', tranh: [
          { bieu: '90', ten: 'chín mươi' },
          { bieu: '19', ten: 'mười chín', loi: 'so', goiY: { vi: 'Nghe lại: “chín” đứng trước “mươi”.', en: 'Listen again: “chín” comes before “mươi”.' } },
          { bieu: '99', ten: 'chín mươi chín', loi: 'so', goiY: { vi: 'Nghe lại: sau “mươi” không có số nào.', en: 'Listen again: nothing comes after “mươi”.' } }
        ] },
        { chu: 'bảy mươi lăm', tu: 'bảy mươi lăm', dung: 1, en: 'seventy-five', tranh: [
          { bieu: '57', ten: 'năm mươi bảy', loi: 'so', goiY: { vi: 'Nghe lại: “bảy” đứng trước “mươi”.', en: 'Listen again: “bảy” comes before “mươi”.' } },
          { bieu: '75', ten: 'bảy mươi lăm' },
          { bieu: '70', ten: 'bảy mươi', loi: 'so', goiY: { vi: 'Nghe lại: có “lăm” ở cuối (= 5).', en: 'Listen again: there is “lăm” (= 5) at the end.' } }
        ] },
        { chu: 'sáu mươi tám', tu: 'sáu mươi tám', dung: 2, en: 'sixty-eight', tranh: [
          { bieu: '86', ten: 'tám mươi sáu', loi: 'so', goiY: { vi: 'Nghe lại: “sáu” đứng trước “mươi”.', en: 'Listen again: “sáu” comes before “mươi”.' } },
          { bieu: '60', ten: 'sáu mươi', loi: 'so', goiY: { vi: 'Nghe lại: có “tám” ở cuối (= 8).', en: 'Listen again: there is “tám” (= 8) at the end.' } },
          { bieu: '68', ten: 'sáu mươi tám' }
        ] },
        { chu: 'một trăm', tu: 'một trăm', dung: 0, en: 'one hundred', tranh: [
          { bieu: '100', ten: 'một trăm' },
          { bieu: '10', ten: 'mười', loi: 'so', goiY: { vi: 'Nghe lại: có “trăm” (= 100).', en: 'Listen again: there is “trăm” (= hundred).' } },
          { bieu: '1', ten: 'một', loi: 'so', goiY: { vi: 'Nghe lại: sau “một” còn có “trăm”.', en: 'Listen again: “trăm” comes after “một”.' } }
        ] }
      ] },
    // Trò 2: điền từ – số, ôn từ hỏi
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Mười bốn, mười', sau: ', mười sáu.', chon: ['lăm', 'năm', 'mốt'], dung: 0, en: 'Fourteen, fifteen, sixteen.',
          goiY: [ null,
            { vi: 'Sau “mười”, số 5 đọc là “lăm”: mười lăm.', en: 'After “mười”, 5 is said “lăm”: mười lăm.' },
            { vi: '“mốt” là số 1 sau “mươi”. Ở đây cần số 5.', en: '“mốt” is 1 after “mươi”. Here we need 5.' }
          ] },
        { truoc: 'Hai mươi, hai mươi', sau: ', hai mươi hai.', chon: ['mốt', 'một', 'mười'], dung: 0, cungDung: [1], en: 'Twenty, twenty-one, twenty-two.',
          ghiChu: { vi: 'Nói “hai mươi mốt” hay “hai mươi một” đều được; người Việt hay nói “mốt”.', en: 'Both “hai mươi mốt” and “hai mươi một” are fine; people usually say “mốt”.' },
          goiY: [ null, null,
            { vi: '“mười” là 10. Ở đây cần số 1.', en: '“mười” is 10. Here we need 1.' }
          ] },
        { truoc: 'Ba mươi, bốn', sau: ', năm mươi.', chon: ['mươi', 'mười', 'trăm'], dung: 0, en: 'Thirty, forty, fifty.',
          goiY: [ null,
            { vi: '“mười” là 10. Số chục 20–90 dùng “mươi”.', en: '“mười” is 10. Tens from 20 to 90 use “mươi”.' },
            { vi: '“bốn trăm” là 400. Ở đây là 40.', en: '“bốn trăm” is 400. Here it is 40.' }
          ] },
        { truoc: 'Chín mươi tám, chín mươi chín, một', sau: '.', chon: ['trăm', 'mươi', 'nghìn'], dung: 0, en: 'Ninety-eight, ninety-nine, one hundred.',
          goiY: [ null,
            { vi: 'Sau 99 là 100: một trăm.', en: 'After 99 comes 100: một trăm.' },
            { vi: '“một nghìn” là 1000. Sau 99 là “một trăm”.', en: '“một nghìn” is 1000. After 99 comes “một trăm”.' }
          ] },
        { truoc: '– Anh tên là', sau: '? – Tôi tên là Dũng.', chon: ['gì', 'đâu', 'nào'], dung: 0, en: '– What is your name? – My name is Dũng.',
          goiY: [ null,
            { vi: '“đâu” hỏi nơi chốn. Hỏi tên: “tên là gì?”.', en: '“đâu” asks where. For a name: “tên là gì?”.' },
            { vi: '“nào” cần một danh từ trước. Hỏi tên: “tên là gì?”.', en: '“nào” needs a noun. For a name: “tên là gì?”.' }
          ] },
        { truoc: '– Văn phòng ở', sau: '? – Ở tầng mười hai.', chon: ['gì', 'đâu', 'ai'], dung: 1, en: '– Where is the office? – On the twelfth floor.',
          goiY: [
            { vi: '“gì” hỏi vật, việc. Hỏi nơi chốn: “ở đâu?”.', en: '“gì” asks what. For a place: “ở đâu?”.' }, null,
            { vi: '“ai” hỏi người. Hỏi nơi chốn: “ở đâu?”.', en: '“ai” asks who. For a place: “ở đâu?”.' }
          ] },
        { truoc: '– Số điện thoại là', sau: 'ạ? – Không một hai, ba bốn năm, sáu bảy tám chín.', chon: ['gì', 'ai', 'đâu'], dung: 0, en: '– What is the phone number? – 012 345 6789.',
          goiY: [ null,
            { vi: '“ai” hỏi người. Hỏi số: “là gì?”.', en: '“ai” asks who. For a number: “là gì?”.' },
            { vi: '“đâu” hỏi nơi chốn. Hỏi số: “là gì?”.', en: '“đâu” asks where. For a number: “là gì?”.' }
          ] }
      ] },
    // Trò 3: xếp câu – tuổi, tầng, số điện thoại, câu hỏi
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (người, vật), so (số), dv (đơn vị: tuổi), dt (là, sống ở, ở), hoi (từ hỏi), n1/n2/n3 (nhóm số điện thoại)
      luot: [
        { manh: [['Tôi', 'chu'], ['ba mươi', 'so'], ['tuổi.', 'dv']], tron: [2, 0, 1], en: 'I am thirty years old.' },
        { manh: [['Bà ấy', 'chu'], ['bảy mươi lăm', 'so'], ['tuổi.', 'dv']], tron: [1, 2, 0], en: 'She is seventy-five years old.' },
        { manh: [['Số điện thoại', 'chu'], ['là', 'dt'], ['gì ạ?', 'hoi']], tron: [2, 0, 1], en: 'What is the phone number? (polite)' },
        { manh: [['Văn phòng', 'chu'], ['ở', 'dt'], ['đâu?', 'hoi']], tron: [1, 2, 0], en: 'Where is the office?' },
        { manh: [['Tôi', 'chu'], ['sống ở', 'dt'], ['tầng mười lăm.', 'so']], tron: [2, 0, 1], en: 'I live on the fifteenth floor.' },
        { manh: [['Không một hai,', 'n1'], ['ba năm bảy,', 'n2'], ['hai bốn sáu tám.', 'n3']], tron: [1, 2, 0], en: '012 357 2468.' }
      ],
      goiY: {
        'so>dv': { vi: 'Số đứng trước “tuổi”: ba mươi tuổi.', en: 'The number comes before “tuổi”: ba mươi tuổi.' },
        '>hoi': { vi: 'Từ hỏi đứng cuối câu.', en: 'The question word goes at the end.' },
        'dt>so': { vi: '“sống ở” đứng trước nơi: sống ở tầng…', en: '“sống ở” comes before the place: sống ở tầng…' },
        'n1>n2': { vi: 'Số điện thoại bắt đầu bằng “không”.', en: 'The phone number starts with “không” (0).' },
        'n1>n3': { vi: 'Số điện thoại bắt đầu bằng “không”.', en: 'The phone number starts with “không” (0).' },
        'n2>n3': { vi: 'Đọc nhóm giữa trước nhóm cuối.', en: 'Read the middle group before the last group.' },
        'chu': { vi: 'Câu bắt đầu bằng người hoặc vật: Tôi, Bà ấy, Văn phòng…', en: 'Start with the person or thing: Tôi, Bà ấy, Văn phòng…' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  // Đoạn nghe: tin nhắn thoại của nhân viên công ty (nói chậm). Số điện thoại giả. Khoảng 90 tiếng.
  doanNghe: {
    bieu: '📞', kieu: { vi: 'Tin nhắn thoại', en: 'Voicemail' },
    tinhHuong: { vi: 'Anh Mark nhận một tin nhắn thoại từ công ty Sao Mai.', en: 'Mark gets a voicemail from the Sao Mai company.' },
    cau: [
      'Chào anh Mark ạ.',
      'Tôi là Hạnh.',
      'Tôi là nhân viên công ty Sao Mai.',
      'Công ty ở số hai mươi lăm, phố Hoa Hồng.',
      'Văn phòng công ty ở tầng mười lăm, phòng hai mươi mốt.',
      'Số điện thoại văn phòng là:',
      'Không một hai, bốn năm sáu, ba không tám không.',
      'Tôi nhắc lại:',
      'Không một hai, bốn năm sáu, ba không tám không.',
      'Số di động của tôi là: Không một hai, chín chín tám, bảy bảy năm năm.',
      'Anh gọi lại cho tôi ạ.',
      'Tôi chờ điện thoại của anh.',
      'Cảm ơn anh.'
    ],
    dich: [
      'Hello, Mark.',
      'I am Hạnh.',
      'I work for the Sao Mai company.',
      'The company is at number twenty-five, Hoa Hồng Street.',
      'The company office is on the fifteenth floor, room twenty-one.',
      'The office phone number is:',
      '012 456 3080.',
      'I’ll repeat it:',
      '012 456 3080.',
      'My mobile number is: 012 998 7755.',
      'Please call me back.',
      'I’ll wait for your call.',
      'Thank you.'
    ],
    hoi: [
      { hoi: 'Chị Hạnh làm việc ở đâu?', en: 'Where does Hạnh work?', chon: ['Ở công ty Sao Mai', 'Ở bệnh viện', 'Ở trường học'], chonEn: ['At the Sao Mai company', 'At a hospital', 'At a school'], dung: 0 },
      { hoi: 'Văn phòng ở tầng nào?', en: 'Which floor is the office on?', chon: ['Tầng 5', 'Tầng 50', 'Tầng 15'], chonEn: ['5th floor', '50th floor', '15th floor'], dung: 2 },
      { hoi: 'Phòng nào?', en: 'Which room?', chon: ['Phòng 21', 'Phòng 12', 'Phòng 20'], chonEn: ['Room 21', 'Room 12', 'Room 20'], dung: 0 },
      { hoi: 'Số điện thoại văn phòng là gì?', en: 'What is the office phone number?', chon: ['012 465 3080', '012 456 3080', '012 456 3808'], chonEn: ['012 465 3080', '012 456 3080', '012 456 3808'], dung: 1 }
    ]
  },
  // Nhiệm vụ nói: đọc số điện thoại (giả) cho đồng nghiệp và hỏi số của người kia (ghi âm chỉ trên máy, không gửi, không lưu)
  nhiemVu: {
    loai: 'noi',
    tinhHuong: { vi: 'Một đồng nghiệp nữ, lớn hơn bạn vài tuổi, hỏi số điện thoại của bạn. Đọc số giả này: 012 357 2468. Rồi hỏi số của chị ấy.', en: 'A female colleague a few years older than you asks for your phone number. Read out this made-up number: 012 357 2468. Then ask for hers.' },
    y: [
      { vi: 'Đọc số theo nhóm: không một hai…', en: 'Read the number in groups: không một hai…' },
      { vi: 'Số 0 đọc là “không”.', en: 'Say 0 as “không”.' },
      { vi: 'Hỏi lại: Còn chị, số điện thoại là gì ạ?', en: 'Ask back: Còn chị, số điện thoại là gì ạ? (And yours?)' }
    ],
    cauTruc: { vi: 'Số điện thoại là… · Còn chị, … là gì ạ?', en: 'Số điện thoại là… (the phone number is) · Còn chị, … là gì ạ? (and yours?)' },
    mau: [
      'Dạ, số điện thoại là:',
      'Không một hai, ba năm bảy, hai bốn sáu tám.',
      'Còn chị, số điện thoại là gì ạ?',
      'Cảm ơn chị.'
    ],
    mauEn: [
      'Sure, the phone number is:',
      '012 357 2468.',
      'And you – what is your phone number?',
      'Thank you.'
    ]
  },
  // 4. Quà văn hoá
  qua: {
    bieu: '🔢', ten: 'Đọc số kiểu Việt',
    dong: [
      { chu: 'Số 21 đọc là “hai mươi mốt”, số 25 là “hai mươi lăm”, số 24 có thể đọc là “hai mươi tư”.', en: '21 is “hai mươi mốt”, 25 is “hai mươi lăm”, and 24 can be “hai mươi tư”.' },
      { chu: 'Số điện thoại đọc từng số, theo nhóm; số 0 đọc là “không”.', en: 'Phone numbers are read digit by digit, in groups; 0 is “không”.' },
      { chu: 'Hai mươi mốt, hai mươi tư, hai mươi lăm.', en: 'Twenty-one, twenty-four, twenty-five.', noi: true }
    ]
  },
  // 5. Bài tiếp
  tiep: { href: '../cv-b0-06/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
