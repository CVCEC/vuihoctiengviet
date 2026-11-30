/* Chương trình CVCEC · Bậc 2 · Bài 6 (cv-b2-06) – theo khung CVCEC duyệt 30-11-2026.
   Chủ điểm: hoi-duong (hỏi đường). Ngữ pháp vui: ở / trong / trên / dưới.
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách). Bộ máy: chuong-trinh/cv.js (khuôn bài mẫu cv-b2-01).
   Chữ { vi, en }: lời hướng dẫn, giải thích (đổi theo VI/EN). Chữ thường: câu chữ bài học, luôn tiếng Việt. */
const BAI_HOC = {
  ma: 'cv-b2-06', bac: 2, so: 6, chuDiem: 'hoi-duong',
  nhan: { vi: 'Chương trình CVCEC · Bậc 2 · Bài 6', en: 'CVCEC Programme · Level 2 · Lesson 6' },
  ten: 'Hỏi đường', tenEn: 'Asking the way',
  mucTieu: { chu: 'Mình hỏi đường và hiểu lời chỉ đường ngắn.', en: 'I can ask the way and understand short directions.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Quầy vé', 'ở trong', 'nhà ga.'],
    congThuc: [
      { chu: { vi: 'nơi, vật', en: 'place, thing' } },
      { chu: 'ở · trong · trên · dưới', nhan: true },
      { chu: { vi: 'chỗ', en: 'location' } }
    ],
    cau: [
      { chu: 'Xin lỗi, cho tôi hỏi bưu điện ở đâu ạ?', en: 'Excuse me, where is the post office, please?' },
      { chu: 'Quầy vé ở trong nhà ga.', en: 'The ticket counter is inside the station.' },
      { chu: 'Bãi gửi xe ở dưới tầng hầm.', en: 'The car park is in the basement.' }
    ]
  },
  troChoi: [
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn tranh đúng.', en: 'Listen, pick the picture.' },
      luot: [
        { chu: 'Chìa khoá ở trong túi.', tu: 'trong túi', dung: 0, tranh: [
          { bieu: '👜', ten: 'trong túi' },
          { bieu: '🛏️', ten: 'dưới gối', loi: 'nghia', goiY: { vi: 'Nghe lại: “trong”, “trên” hay “dưới”?', en: 'Listen again: in, on or under?' } },
          { bieu: '🗄️', ten: 'trên tủ', loi: 'nghia', goiY: { vi: 'Nghe lại: “trong”, “trên” hay “dưới”?', en: 'Listen again: in, on or under?' } }
        ] },
        { chu: 'Nhà hàng ở trên tầng ba.', tu: 'trên tầng ba', dung: 1, tranh: [
          { bieu: '🅿️', ten: 'dưới tầng hầm', loi: 'nghia', goiY: { vi: 'Nghe lại: “trên”, không phải “dưới”.', en: 'Listen again: “trên” (up on), not “dưới” (down).' } },
          { bieu: '🏢', ten: 'trên tầng ba' },
          { bieu: '🌳', ten: 'trong công viên', loi: 'nghia', goiY: { vi: 'Nghe lại chỗ sau “ở”.', en: 'Listen again for the place after “ở”.' } }
        ] },
        { chu: 'Đi thẳng, đến ngã tư thì rẽ trái.', tu: 'đi thẳng rồi rẽ trái', dung: 2, tranh: [
          { bieu: '⬆️➡️', ten: 'đi thẳng rồi rẽ phải', loi: 'nghia', goiY: { vi: 'Nghe lại: trái hay phải?', en: 'Listen again: left or right?' } },
          { bieu: '⬅️⬆️', ten: 'rẽ trái rồi đi thẳng', loi: 'trat-tu', goiY: { vi: 'Nghe lại: việc nào trước?', en: 'Listen again: which comes first?' } },
          { bieu: '⬆️⬅️', ten: 'đi thẳng rồi rẽ trái' }
        ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: xl (Xin lỗi), hoi (cho tôi hỏi), noi (nơi cần tìm), gt (ở…), gt2 (trong/trên/dưới), cho (chỗ)
      luot: [
        { manh: [['Xin lỗi,', 'xl'], ['cho tôi hỏi', 'hoi'], ['bệnh viện', 'noi'], ['ở đâu ạ?', 'gt']], tron: [2, 0, 3, 1] },
        { manh: [['Hiệu thuốc', 'noi'], ['ở', 'gt'], ['trong', 'gt2'], ['chợ.', 'cho']], tron: [3, 1, 0, 2] },
        { manh: [['Cây ATM', 'noi'], ['ở', 'gt'], ['dưới', 'gt2'], ['chân toà nhà.', 'cho']], tron: [2, 3, 0, 1] }
      ],
      goiY: {
        'xl>hoi': { vi: 'Mở đầu lịch sự: “Xin lỗi,”.', en: 'Start politely: “Xin lỗi,”.' },
        'xl>noi': { vi: 'Mở đầu lịch sự: “Xin lỗi,”.', en: 'Start politely: “Xin lỗi,”.' },
        'xl>gt': { vi: 'Mở đầu lịch sự: “Xin lỗi,”.', en: 'Start politely: “Xin lỗi,”.' },
        'hoi>noi': { vi: 'Sau “Xin lỗi,” là “cho tôi hỏi”.', en: 'After “Xin lỗi,” comes “cho tôi hỏi”.' },
        'hoi>gt': { vi: 'Sau “Xin lỗi,” là “cho tôi hỏi”.', en: 'After “Xin lỗi,” comes “cho tôi hỏi”.' },
        'noi>gt': { vi: 'Tên nơi chốn đứng trước “ở”.', en: 'The place name comes before “ở”.' },
        'noi>gt2': { vi: 'Tên nơi chốn đứng trước “ở”.', en: 'The place name comes before “ở”.' },
        'noi>cho': { vi: 'Tên nơi chốn đứng trước “ở”.', en: 'The place name comes before “ở”.' },
        'gt>gt2': { vi: '“ở” đứng trước “trong, trên, dưới”.', en: '“ở” comes before “trong, trên, dưới”.' },
        'gt>cho': { vi: '“ở” đứng trước “trong, trên, dưới”.', en: '“ở” comes before “trong, trên, dưới”.' },
        'gt2>cho': { vi: '“trong, trên, dưới” đứng trước chỗ.', en: '“trong, trên, dưới” come before the location.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Trời mưa, chúng tôi đứng', sau: 'mái hiên cho khỏi ướt.', chon: ['trên', 'dưới', 'trong'], dung: 1,
          goiY: [
            { vi: 'Đứng trên mái thì ướt! Dùng “dưới”.', en: 'On top of the awning you’d get wet! Use “dưới” (under).' }, null,
            { vi: 'Mái hiên che phía trên: đứng “dưới”.', en: 'An awning covers you from above: stand “dưới” it.' }
          ] },
        { truoc: 'Vé tàu ở', sau: 'ví của tôi.', chon: ['dưới', 'trong', 'trên'], dung: 1,
          goiY: [
            { vi: 'Vé để bên trong ví.', en: 'The ticket is kept inside the wallet.' }, null,
            { vi: 'Vé để bên trong ví.', en: 'The ticket is kept inside the wallet.' }
          ] },
        { truoc: '– Xin lỗi, nhà vệ sinh', sau: 'đâu ạ? – Ở cuối hành lang, bên trái.', chon: ['trong', 'ở', 'dưới'], dung: 1,
          goiY: [
            { vi: 'Hỏi chỗ: “… ở đâu?”', en: 'To ask where: “… ở đâu?”' }, null,
            { vi: 'Hỏi chỗ: “… ở đâu?”', en: 'To ask where: “… ở đâu?”' }
          ] }
      ] }
  ],
  qua: {
    bieu: '🏮', ten: 'Phố cổ Hà Nội',
    dong: [
      { chu: 'Nhiều phố ở phố cổ Hà Nội mang tên một nghề: Hàng Bạc, Hàng Đường, Hàng Mã.', en: 'Many streets in Hà Nội’s Old Quarter are named after a trade: silver, sugar, paper offerings.' },
      { chu: 'Người ta hay gọi nơi này là “36 phố phường”.', en: 'People often call it “the 36 streets”.' },
      { chu: 'Xin lỗi, cho tôi hỏi phố Hàng Mã ở đâu ạ?', en: 'Excuse me, where is Hàng Mã Street, please?', noi: true }
    ]
  },
  tiep: { href: '../cv-b2-07/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
