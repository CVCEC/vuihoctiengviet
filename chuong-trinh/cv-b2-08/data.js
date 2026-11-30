/* Chương trình CVCEC · Bậc 2 · Bài 8 (cv-b2-08) – theo khung CVCEC duyệt 30-11-2026.
   Chủ điểm: suc-khoe (đi khám bệnh). Ngữ pháp vui: ôn cần + động từ và chưa / rồi.
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách). Bộ máy: chuong-trinh/cv.js (khuôn bài mẫu cv-b2-01).
   Chữ { vi, en }: lời hướng dẫn, giải thích (đổi theo VI/EN). Chữ thường: câu chữ bài học, luôn tiếng Việt. */
const BAI_HOC = {
  ma: 'cv-b2-08', bac: 2, so: 8, chuDiem: 'suc-khoe',
  nhan: { vi: 'Chương trình CVCEC · Bậc 2 · Bài 8', en: 'CVCEC Programme · Level 2 · Lesson 8' },
  ten: 'Đi khám bệnh', tenEn: 'Seeing a doctor',
  mucTieu: { chu: 'Mình nói được mình bị đau ở đâu và hiểu lời dặn của bác sĩ.', en: 'I can say where it hurts and understand the doctor’s advice.' },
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
        ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (người), bi (bị), can (cần), da (đã), dt (bệnh / việc), bo (thời gian), cr (chưa?)
      luot: [
        { manh: [['Em', 'chu'], ['bị', 'bi'], ['ho', 'dt'], ['ba ngày rồi.', 'bo']], tron: [2, 3, 0, 1] },
        { manh: [['Anh', 'chu'], ['cần', 'can'], ['nằm nghỉ', 'dt'], ['hai ngày.', 'bo']], tron: [3, 0, 2, 1] },
        { manh: [['Chị', 'chu'], ['đã', 'da'], ['đi khám', 'dt'], ['chưa?', 'cr']], tron: [2, 3, 1, 0] }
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
