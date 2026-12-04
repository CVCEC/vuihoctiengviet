/* Chương trình CVCEC · Bậc 2 · Bài 8 (cv-b2-08) – theo khung CVCEC duyệt 30-11-2026.
   Chủ điểm: suc-khoe (đi khám bệnh). Ngữ pháp vui: ôn cần + động từ và chưa / rồi.
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách). Bộ máy: chuong-trinh/cv.js (khuôn bài mẫu cv-b2-01).
   Chữ { vi, en }: lời hướng dẫn, giải thích (đổi theo VI/EN). Chữ thường: câu chữ bài học, luôn tiếng Việt. */
const BAI_HOC = {
  ma: 'cv-b2-08', bac: 2, so: 8, chuDiem: 'suc-khoe',
  nhan: { vi: 'Chương trình CVCEC · Bậc 2 · Bài 8', en: 'CVCEC Programme · Level 2 · Lesson 8' },
  ten: 'Đi khám bệnh', tenEn: 'Seeing a doctor',
  mucTieu: { chu: 'Hôm nay tôi học: nói mình bị đau ở đâu và nghe lời dặn của bác sĩ.', en: 'Today’s lesson: saying where it hurts and following the doctor’s advice.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Anh', 'cần', 'uống thuốc', 'sau khi ăn.'],
    congThuc: [
      { chu: { vi: 'người', en: 'person' } },
      { chu: 'cần · chưa', nhan: true },
      { chu: { vi: 'động từ', en: 'verb' } }
    ],
    cau: [
      { chu: 'Tôi bị đau đầu từ hôm qua.', en: 'I’ve had a headache since yesterday.' },
      { chu: 'Chị cần nghỉ ngơi và uống nhiều nước.', en: 'You need to rest and drink plenty of water.' },
      { chu: 'Anh uống thuốc chưa?', en: 'Have you taken your medicine yet?' }
    ]
  },
  troChoi: [
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Bác sĩ dặn: chị', sau: 'uống thuốc ngày ba lần.', chon: ['thích', 'cần', 'muốn'], dung: 1,
          goiY: [
            { vi: 'Lời dặn của bác sĩ: việc phải làm.', en: 'The doctor’s advice: something you must do.' }, null,
            { vi: 'Lời dặn của bác sĩ: việc phải làm.', en: 'The doctor’s advice: something you must do.' }
          ] },
        { truoc: '– Em uống thuốc chưa? – Em uống', sau: 'ạ, sau bữa trưa.', chon: ['rồi', 'chưa', 'cần'], dung: 0,
          goiY: [ null,
            { vi: '“Sau bữa trưa”: đã uống xong.', en: '“After lunch”: already taken.' },
            { vi: 'Trả lời câu hỏi “chưa?”: rồi / chưa.', en: 'To answer “chưa?”: rồi / chưa.' }
          ] },
        { truoc: 'Tôi', sau: 'khỏi ho, nên hôm nay vẫn nghỉ làm.', chon: ['rồi', 'chưa', 'đã'], dung: 1,
          goiY: [
            { vi: 'Vẫn nghỉ làm: nghĩa là chưa khỏi.', en: 'Still off work: not better yet.' }, null,
            { vi: '“đã khỏi” là khỏi rồi. Ở đây chưa khỏi.', en: '“đã khỏi” means recovered. Here: not yet.' }
          ] },
        { truoc: 'Anh bị sốt cao. Anh', sau: 'đi khám ngay.', chon: ['thích', 'cần', 'muốn'], dung: 1,
          goiY: [
            { vi: 'Sốt cao: việc phải làm, dùng “cần”.', en: 'A high fever: something you must do, use “cần”.' }, null,
            { vi: 'Sốt cao: việc phải làm, dùng “cần”.', en: 'A high fever: something you must do, use “cần”.' }
          ] },
        { truoc: '– Chị đã đi khám chưa? – Chị đi khám', sau: 'em ạ. Bác sĩ bảo chị bị cảm.', chon: ['chưa', 'rồi', 'cần'], dung: 1,
          goiY: [
            { vi: '“Bác sĩ bảo…”: đã đi khám xong.', en: '“The doctor said…”: the visit is done.' }, null,
            { vi: 'Trả lời câu hỏi “chưa?”: rồi / chưa.', en: 'To answer “chưa?”: rồi / chưa.' }
          ] },
        { truoc: 'Thuốc này', sau: 'uống sau khi ăn, không uống lúc đói.', chon: ['cần', 'thích', 'chưa'], dung: 0,
          goiY: [ null,
            { vi: 'Lời dặn uống thuốc: việc phải làm, dùng “cần”.', en: 'Instructions for medicine: a must, use “cần”.' },
            { vi: 'Lời dặn uống thuốc: việc phải làm, dùng “cần”.', en: 'Instructions for medicine: a must, use “cần”.' }
          ] },
        { truoc: 'Con', sau: 'uống thuốc à? Uống ngay đi, rồi đi ngủ.', chon: ['rồi', 'chưa', 'cần'], dung: 1,
          goiY: [
            { vi: '“Uống ngay đi”: việc chưa làm.', en: '“Take it now”: not done yet.' }, null,
            { vi: '“… à?” hỏi lại việc chưa làm: dùng “chưa”.', en: '“… à?” checks something not done yet: use “chưa”.' }
          ] }
      ] },
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn tranh đúng.', en: 'Listen, pick the picture.' },
      luot: [
        { chu: 'Tôi bị đau họng.', tu: 'đau họng', dung: 1, tranh: [
          { bieu: '🤕', ten: 'đau đầu', loi: 'nghia', goiY: { vi: 'Nghe lại từ sau “đau”.', en: 'Listen again for the word after “đau”.' } },
          { bieu: '😷', ten: 'đau họng' },
          { bieu: '🦷', ten: 'đau răng', loi: 'nghia', goiY: { vi: 'Nghe lại từ sau “đau”.', en: 'Listen again for the word after “đau”.' } }
        ] },
        { chu: 'Tôi bị đau bụng từ tối qua.', tu: 'đau bụng', dung: 2, tranh: [
          { bieu: '🤕', ten: 'đau đầu', loi: 'nghia', goiY: { vi: 'Nghe lại từ sau “đau”.', en: 'Listen again for the word after “đau”.' } },
          { bieu: '🦶', ten: 'đau chân', loi: 'nghia', goiY: { vi: 'Nghe lại từ sau “đau”.', en: 'Listen again for the word after “đau”.' } },
          { bieu: '🤢', ten: 'đau bụng' }
        ] },
        { chu: 'Bác sĩ dặn: anh không nên ăn đồ lạnh.', tu: 'không ăn đồ lạnh', dung: 0, tranh: [
          { bieu: '🍦', ten: 'không ăn đồ lạnh' },
          { bieu: '🍵', ten: 'uống nước ấm', loi: 'nghia', goiY: { vi: 'Nghe lại: bác sĩ nói “không nên” làm gì?', en: 'Listen again: what should he not do?' } },
          { bieu: '🛌', ten: 'nghỉ ngơi', loi: 'nghia', goiY: { vi: 'Nghe lại: bác sĩ nói “không nên” làm gì?', en: 'Listen again: what should he not do?' } }
        ] },
        { chu: 'Tôi bị sốt từ sáng nay.', tu: 'sốt', dung: 2, tranh: [
          { bieu: '🤧', ten: 'hắt hơi', loi: 'nghia', goiY: { vi: 'Nghe lại từ sau “bị”.', en: 'Listen again for the word after “bị”.' } },
          { bieu: '🦷', ten: 'đau răng', loi: 'nghia', goiY: { vi: 'Nghe lại từ sau “bị”.', en: 'Listen again for the word after “bị”.' } },
          { bieu: '🤒', ten: 'sốt' }
        ] },
        { chu: 'Bác sĩ dặn: chị nên uống nhiều nước ấm.', tu: 'uống nước ấm', dung: 0, tranh: [
          { bieu: '🍵', ten: 'uống nước ấm' },
          { bieu: '🍦', ten: 'ăn kem', loi: 'nghia', goiY: { vi: 'Nghe lại: bác sĩ dặn “nên” làm gì?', en: 'Listen again: what should she do?' } },
          { bieu: '☕', ten: 'uống cà phê', loi: 'nghia', goiY: { vi: 'Nghe lại: bác sĩ dặn “nên” làm gì?', en: 'Listen again: what should she do?' } }
        ] },
        { chu: 'Mỗi ngày uống thuốc hai lần, sáng và tối.', tu: 'sáng và tối', dung: 1, tranh: [
          { bieu: '🌅🌞', ten: 'sáng và trưa', loi: 'nghia', goiY: { vi: 'Nghe lại: lần thứ hai là lúc nào?', en: 'Listen again: when is the second time?' } },
          { bieu: '🌅🌙', ten: 'sáng và tối' },
          { bieu: '🌞🌙', ten: 'trưa và tối', loi: 'nghia', goiY: { vi: 'Nghe lại: lần đầu là lúc nào?', en: 'Listen again: when is the first time?' } }
        ] },
        { chu: 'Anh ấy bị đau lưng vì ngồi nhiều.', tu: 'đau lưng', dung: 0, tranh: [
          { bieu: '🪑', ten: 'đau lưng' },
          { bieu: '🤕', ten: 'đau đầu', loi: 'nghia', goiY: { vi: 'Nghe lại từ sau “đau”.', en: 'Listen again for the word after “đau”.' } },
          { bieu: '🦶', ten: 'đau chân', loi: 'nghia', goiY: { vi: 'Nghe lại từ sau “đau”.', en: 'Listen again for the word after “đau”.' } }
        ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (người), bi (bị), can (cần), da (đã), dt (bệnh / việc), bo (thời gian), cr (chưa?)
      luot: [
        { manh: [['Em', 'chu'], ['bị', 'bi'], ['ho', 'dt'], ['ba ngày rồi.', 'bo']], tron: [2, 3, 0, 1] },
        { manh: [['Anh', 'chu'], ['cần', 'can'], ['nằm nghỉ', 'dt'], ['hai ngày.', 'bo']], tron: [3, 0, 2, 1] },
        { manh: [['Chị', 'chu'], ['đã', 'da'], ['đi khám', 'dt'], ['chưa?', 'cr']], tron: [2, 3, 1, 0] },
        { manh: [['Tôi', 'chu'], ['bị', 'bi'], ['sốt', 'dt'], ['từ tối qua.', 'bo']], tron: [2, 0, 3, 1] },
        { manh: [['Chị', 'chu'], ['cần', 'can'], ['uống thuốc', 'dt'], ['sau khi ăn.', 'bo']], tron: [3, 2, 0, 1] },
        { manh: [['Anh', 'chu'], ['đã', 'da'], ['uống thuốc', 'dt'], ['chưa?', 'cr']], tron: [3, 0, 2, 1] },
        { manh: [['Con', 'chu'], ['bị', 'bi'], ['đau bụng', 'dt'], ['từ hôm qua.', 'bo']], tron: [1, 3, 0, 2] }
      ],
      goiY: {
        'bi>dt': { vi: '“bị” đứng trước bệnh: bị ho, bị sốt.', en: '“bị” comes before the illness: bị ho, bị sốt.' },
        'bi>bo': { vi: '“bị” đứng trước bệnh: bị ho, bị sốt.', en: '“bị” comes before the illness: bị ho, bị sốt.' },
        'can>dt': { vi: '“cần” đứng trước động từ.', en: '“cần” comes before the verb.' },
        'can>bo': { vi: '“cần” đứng trước động từ.', en: '“cần” comes before the verb.' },
        'da>dt': { vi: '“đã” đứng trước động từ.', en: '“đã” comes before the verb.' },
        'da>cr': { vi: '“chưa?” đứng cuối câu hỏi.', en: '“chưa?” goes at the end of the question.' },
        'dt>cr': { vi: '“chưa?” đứng cuối câu hỏi.', en: '“chưa?” goes at the end of the question.' },
        'dt>bo': { vi: 'Thời gian để cuối câu.', en: 'Put the time at the end.' },
        'chu': { vi: 'Câu bắt đầu bằng người.', en: 'Start with the person.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } }
  ],
  // Đợt C: đoạn nghe (tính vào Nghe) và nhiệm vụ viết (tin nhắn xin nghỉ, máy chấm hình thức)
  doanNghe: {
    bieu: '🩺', kieu: { vi: 'Lời dặn của bác sĩ', en: 'Doctor’s advice' },
    tinhHuong: { vi: 'Bác sĩ dặn một bệnh nhân bị cảm cúm.', en: 'A doctor gives advice to a patient with flu.' },
    cau: [
      'Chị bị cảm cúm, không có gì nặng, chị đừng lo.',
      'Tôi kê cho chị hai loại thuốc.',
      'Thuốc hạ sốt màu trắng, chị chỉ uống khi sốt trên ba mươi tám độ rưỡi.',
      'Thuốc ho màu vàng, ngày uống ba lần, sáng, trưa, tối, mỗi lần một viên, sau khi ăn.',
      'Chị cần nghỉ ngơi ở nhà hai, ba ngày và uống nhiều nước ấm.',
      'Chị nên ăn cháo, súp cho dễ tiêu.',
      'Chị không nên ăn đồ lạnh, không uống nước đá, và đừng tắm nước lạnh.',
      'Nếu sau ba ngày chị vẫn chưa hết sốt, hoặc bị khó thở, chị cần quay lại khám ngay.',
      'Mỗi tối chị nên đo nhiệt độ một lần và ghi lại.',
      'Chị đã có giấy xin nghỉ làm chưa? Tôi viết cho chị luôn nhé.'
    ],
    hoi: [
      { hoi: 'Thuốc ho uống mấy lần một ngày?', en: 'How many times a day is the cough medicine taken?', chon: ['Hai lần', 'Ba lần', 'Một lần'], dung: 1 },
      { hoi: 'Khi nào chị uống thuốc màu trắng?', en: 'When does she take the white medicine?', chon: ['Sau mỗi bữa ăn', 'Khi sốt trên ba mươi tám độ rưỡi', 'Trước khi đi ngủ'], dung: 1 },
      { hoi: 'Bác sĩ dặn chị không nên làm gì?', en: 'What does the doctor say she should not do?', chon: ['Ăn cháo', 'Uống nước ấm', 'Uống nước đá'], dung: 2 },
      { hoi: 'Khi nào chị cần quay lại khám?', en: 'When should she come back?', chon: ['Sau một ngày', 'Khi vẫn sốt sau ba ngày hoặc khó thở', 'Khi hết thuốc ho'], dung: 1 }
    ]
  },
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [3, 5],
    tinhHuong: { vi: 'Bạn bị ốm, không đi làm (hoặc đi học) được. Viết tin nhắn xin nghỉ gửi người quản lý hoặc thầy cô.', en: 'You are ill and can’t go to work (or class). Write a message asking your manager or teacher for leave.' },
    y: [
      { vi: 'Chào, nói bạn bị bệnh gì (bị…).', en: 'Greet and say what is wrong (bị…).' },
      { vi: 'Xin nghỉ: nghỉ mấy ngày.', en: 'Ask for leave: how many days.' },
      { vi: 'Nói việc đã / sẽ làm (đi khám, nghỉ ngơi…) và cảm ơn.', en: 'Say what you have done / will do (see a doctor, rest…) and thank them.' }
    ],
    canDung: [
      { ten: { vi: 'bị + bệnh', en: 'bị + illness' }, tu: ['bị'] },
      { ten: { vi: 'xin nghỉ / xin phép', en: 'xin nghỉ / xin phép (ask for leave)' }, tu: ['xin nghỉ', 'xin phép', 'cho em nghỉ', 'cho tôi nghỉ', 'cho phép'] },
      { ten: { vi: 'cần / đã / rồi / chưa', en: 'cần / đã / rồi / chưa' }, tu: ['cần', 'đã', 'rồi', 'chưa'] }
    ],
    mau: 'Chào chị Hằng, em là Mai.\nTừ tối qua em bị sốt và đau họng.\nSáng nay em đã đi khám, bác sĩ nói em cần nghỉ hai ngày.\nEm xin nghỉ làm hôm nay và ngày mai ạ.\nEm cảm ơn chị.'
  },
  qua: {
    bieu: '🥣', ten: 'Cháo hành',
    dong: [
      { chu: 'Khi trong nhà có người ốm, người Việt hay nấu cháo hành.', en: 'When someone at home is ill, Vietnamese families often cook rice porridge with spring onions.' },
      { chu: 'Cháo nóng thêm hành, tiêu, vừa ấm người vừa dễ ăn.', en: 'A hot bowl with spring onion and pepper is warming and easy to eat.' },
      { chu: 'Ăn cháo cho mau khoẻ nhé!', en: 'Have some porridge and get well soon!', noi: true }
    ]
  },
  tiep: { href: '../cv-b2-09/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
