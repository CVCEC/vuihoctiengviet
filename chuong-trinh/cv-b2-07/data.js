/* Chương trình CVCEC · Bậc 2 · Bài 7 (cv-b2-07) – theo khung CVCEC duyệt 30-11-2026.
   Chủ điểm: sinh-hoat (việc nhà). Ngữ pháp vui: chưa / rồi.
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách). Bộ máy: chuong-trinh/cv.js (khuôn bài mẫu cv-b2-01).
   Chữ { vi, en }: lời hướng dẫn, giải thích (đổi theo VI/EN). Chữ thường: câu chữ bài học, luôn tiếng Việt. */
const BAI_HOC = {
  ma: 'cv-b2-07', bac: 2, so: 7, chuDiem: 'sinh-hoat',
  nhan: { vi: 'Chương trình CVCEC · Bậc 2 · Bài 7', en: 'CVCEC Programme · Level 2 · Lesson 7' },
  ten: 'Việc nhà', tenEn: 'Housework',
  mucTieu: { chu: 'Mình hỏi và trả lời được việc gì đã làm xong, việc gì chưa làm.', en: 'I can ask and answer about which jobs are done and which are not done yet.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Con rửa bát', 'chưa?'],
    congThuc: [
      { chu: { vi: 'người + việc', en: 'person + action' } },
      { chu: 'chưa?', nhan: true },
      { chu: { vi: '→ rồi / chưa', en: '→ rồi (done) / chưa (not yet)' } }
    ],
    cau: [
      { chu: 'Con rửa bát chưa?', en: 'Have you washed the dishes yet?' },
      { chu: 'Con rửa rồi ạ.', en: 'Yes, I have.' },
      { chu: 'Em chưa quét nhà.', en: 'I haven’t swept the floor yet.' }
    ]
  },
  troChoi: [
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (người), da (đã), dt (việc), cr (chưa? / rồi cuối câu), a (ạ), cr0 (chưa trước động từ), bo (đồ vật)
      luot: [
        { manh: [['Anh', 'chu'], ['đã', 'da'], ['phơi quần áo', 'dt'], ['chưa?', 'cr']], tron: [3, 2, 0, 1] },
        { manh: [['Em', 'chu'], ['lau nhà', 'dt'], ['rồi', 'cr'], ['ạ.', 'a']], tron: [2, 3, 1, 0] },
        { manh: [['Bố', 'chu'], ['chưa', 'cr0'], ['đổ', 'dt'], ['rác.', 'bo']], tron: [3, 0, 2, 1] }
      ],
      goiY: {
        'da>dt': { vi: '“đã” đứng trước việc.', en: '“đã” comes before the action.' },
        'da>cr': { vi: '“chưa?” đứng cuối câu hỏi.', en: '“chưa?” goes at the end of the question.' },
        'dt>cr': { vi: 'Nói việc trước, rồi “chưa / rồi”.', en: 'Say the action first, then “chưa / rồi”.' },
        'dt>a': { vi: 'Nói việc trước, rồi “rồi ạ”.', en: 'Say the action first, then “rồi ạ”.' },
        'cr>a': { vi: '“rồi” đứng trước “ạ”.', en: '“rồi” comes before “ạ”.' },
        'cr0>dt': { vi: '“chưa” đứng trước việc chưa làm.', en: '“chưa” (not yet) comes before the action.' },
        'cr0>bo': { vi: '“chưa” đứng trước việc chưa làm.', en: '“chưa” (not yet) comes before the action.' },
        'dt>bo': { vi: 'Động từ trước, đồ vật sau.', en: 'Verb first, then the object.' },
        'chu': { vi: 'Câu bắt đầu bằng người.', en: 'Start with the person.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: '– Con tưới cây chưa? – Con tưới', sau: 'ạ. Con tưới lúc sáng.', chon: ['rồi', 'chưa', 'đã'], dung: 0,
          goiY: [ null,
            { vi: '“Tưới lúc sáng”: việc đã xong.', en: '“Watered this morning”: it is done.' },
            { vi: '“đã” đứng trước động từ; cuối câu dùng “rồi”.', en: '“đã” goes before the verb; at the end use “rồi”.' }
          ] },
        { truoc: 'Mẹ ơi, con', sau: 'nấu cơm. Con đang học bài.', chon: ['rồi', 'đã', 'chưa'], dung: 2,
          goiY: [
            { vi: 'Con đang học, nên chưa nấu.', en: 'Still studying, so not cooked yet.' },
            { vi: '“đã” là làm xong. Con chưa nấu.', en: '“đã” means done. Cooking isn’t done yet.' }, null
          ] },
        { truoc: '– Anh đã giặt quần áo chưa? – Anh', sau: 'giặt. Tối nay anh giặt.', chon: ['chưa', 'rồi', 'đang'], dung: 0,
          goiY: [ null,
            { vi: '“Tối nay anh giặt”: việc chưa làm.', en: '“I’ll do it tonight”: not done yet.' },
            { vi: 'Việc chưa bắt đầu: dùng “chưa”.', en: 'It hasn’t started: use “chưa”.' }
          ] }
      ] },
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn việc đã xong.', en: 'Listen, pick the job that is done.' },
      luot: [
        { chu: 'Em quét nhà rồi, nhưng chưa rửa bát.', tu: 'quét nhà', dung: 0, tranh: [
          { bieu: '🧹', ten: 'quét nhà' },
          { bieu: '🍽️', ten: 'rửa bát', loi: 'ngu-phap', goiY: { vi: '“chưa rửa bát”: việc này chưa xong.', en: '“chưa rửa bát”: this job is not done yet.' } },
          { bieu: '🧺', ten: 'giặt quần áo', loi: 'nghia', goiY: { vi: 'Câu không nói việc này.', en: 'This job is not mentioned.' } }
        ] },
        { chu: 'Anh chưa đổ rác, nhưng tưới cây rồi.', tu: 'tưới cây', dung: 2, tranh: [
          { bieu: '🗑️', ten: 'đổ rác', loi: 'ngu-phap', goiY: { vi: '“chưa đổ rác”: việc này chưa xong.', en: '“chưa đổ rác”: this job is not done yet.' } },
          { bieu: '🛏️', ten: 'dọn giường', loi: 'nghia', goiY: { vi: 'Câu không nói việc này.', en: 'This job is not mentioned.' } },
          { bieu: '🪴', ten: 'tưới cây' }
        ] },
        { chu: 'Con nấu cơm rồi, mẹ ạ.', tu: 'nấu cơm', dung: 1, tranh: [
          { bieu: '🧽', ten: 'lau nhà', loi: 'nghia', goiY: { vi: 'Nghe lại việc trước “rồi”.', en: 'Listen again for the job before “rồi”.' } },
          { bieu: '🍚', ten: 'nấu cơm' },
          { bieu: '👕', ten: 'phơi quần áo', loi: 'nghia', goiY: { vi: 'Nghe lại việc trước “rồi”.', en: 'Listen again for the job before “rồi”.' } }
        ] }
      ] }
  ],
  qua: {
    bieu: '🍚', ten: 'Mâm cơm gia đình',
    dong: [
      { chu: 'Nhiều gia đình Việt ăn cơm cùng nhau quanh một mâm cơm.', en: 'Many Vietnamese families eat together around one shared tray of food.' },
      { chu: 'Trước khi ăn, người nhỏ tuổi mời người lớn.', en: 'Before eating, the younger people invite the elders to start.' },
      { chu: 'Mời bố mẹ ăn cơm.', en: 'Please start eating, Mum and Dad.', noi: true }
    ]
  },
  tiep: { href: '../cv-b2-08/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
