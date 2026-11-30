/* Chương trình CVCEC · Bậc 2 · Bài 9 (cv-b2-09) – theo khung CVCEC duyệt 30-11-2026.
   Chủ điểm: so-thich (sở thích, thể thao). Ngữ pháp vui: ôn thích + động từ và so sánh (thích A hơn B).
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách). Bộ máy: chuong-trinh/cv.js (khuôn bài mẫu cv-b2-01).
   Chữ { vi, en }: lời hướng dẫn, giải thích (đổi theo VI/EN). Chữ thường: câu chữ bài học, luôn tiếng Việt. */
const BAI_HOC = {
  ma: 'cv-b2-09', bac: 2, so: 9, chuDiem: 'so-thich',
  nhan: { vi: 'Chương trình CVCEC · Bậc 2 · Bài 9', en: 'CVCEC Programme · Level 2 · Lesson 9' },
  ten: 'Sở thích, thể thao', tenEn: 'Hobbies and sport',
  mucTieu: { chu: 'Mình nói được điều mình thích và không thích, kèm lý do ngắn.', en: 'I can say what I like and don’t like, with a short reason.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Tôi', 'thích', 'bơi', 'hơn chạy.'],
    congThuc: [
      { chu: { vi: 'người', en: 'person' } },
      { chu: 'thích', nhan: true },
      { chu: { vi: 'việc A', en: 'activity A' } },
      { chu: 'hơn', nhan: true },
      { chu: { vi: 'việc B', en: 'activity B' } }
    ],
    cau: [
      { chu: 'Tôi thích chơi cầu lông vì vui và khoẻ người.', en: 'I like playing badminton because it’s fun and keeps me fit.' },
      { chu: 'Chị ấy không thích chạy bộ.', en: 'She doesn’t like running.' },
      { chu: 'Anh ấy thích bơi hơn chạy.', en: 'He prefers swimming to running.' }
    ]
  },
  troChoi: [
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (người), kh (không), tt (thích), dt (việc thích), ss (hơn), bo (việc kia, thời gian)
      luot: [
        { manh: [['Tôi', 'chu'], ['thích', 'tt'], ['đọc sách', 'dt'], ['vào cuối tuần.', 'bo']], tron: [2, 3, 0, 1] },
        { manh: [['Em', 'chu'], ['không', 'kh'], ['thích', 'tt'], ['chơi điện tử.', 'dt']], tron: [2, 3, 1, 0] },
        { manh: [['Anh ấy', 'chu'], ['thích', 'tt'], ['đạp xe', 'dt'], ['hơn', 'ss'], ['đi bộ.', 'bo']], tron: [4, 1, 3, 0, 2] }
      ],
      goiY: {
        'tt>dt': { vi: '“thích” đứng trước việc mình thích.', en: '“thích” comes before the activity.' },
        'tt>ss': { vi: '“thích” đứng trước việc mình thích.', en: '“thích” comes before the activity.' },
        'tt>bo': { vi: '“thích” đứng trước việc mình thích.', en: '“thích” comes before the activity.' },
        'kh>tt': { vi: '“không” đứng trước “thích”.', en: '“không” comes before “thích”.' },
        'kh>dt': { vi: '“không” đứng trước “thích”.', en: '“không” comes before “thích”.' },
        'dt>ss': { vi: 'Việc mình thích đứng ngay sau “thích”.', en: 'The activity comes right after “thích”.' },
        'dt>bo': { vi: 'Việc mình thích đứng ngay sau “thích”.', en: 'The activity comes right after “thích”.' },
        'ss>bo': { vi: '“hơn” đứng giữa hai việc.', en: '“hơn” goes between the two activities.' },
        'chu': { vi: 'Câu bắt đầu bằng người.', en: 'Start with the person.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } },
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe, chọn việc người đó thích.', en: 'Listen, pick what they like.' },
      luot: [
        { chu: 'Cuối tuần, Hoa thích đi bơi.', tu: 'bơi', dung: 0, tranh: [
          { bieu: '🏊', ten: 'bơi' },
          { bieu: '🚴', ten: 'đạp xe', loi: 'nghia', goiY: { vi: 'Nghe lại việc sau “thích”.', en: 'Listen again for the activity after “thích”.' } },
          { bieu: '📚', ten: 'đọc sách', loi: 'nghia', goiY: { vi: 'Nghe lại việc sau “thích”.', en: 'Listen again for the activity after “thích”.' } }
        ] },
        { chu: 'Anh Minh thích đá cầu hơn đá bóng.', tu: 'đá cầu', dung: 1, tranh: [
          { bieu: '⚽', ten: 'đá bóng', loi: 'ngu-phap', goiY: { vi: '“thích A hơn B”: A là việc thích hơn.', en: '“thích A hơn B”: A is the one he prefers.' } },
          { bieu: '🪶', ten: 'đá cầu' },
          { bieu: '🏓', ten: 'bóng bàn', loi: 'nghia', goiY: { vi: 'Nghe lại việc sau “thích”.', en: 'Listen again for the activity after “thích”.' } }
        ] },
        { chu: 'Chị Lan không thích chạy bộ, chị thích tập yoga.', tu: 'tập yoga', dung: 2, tranh: [
          { bieu: '🏃', ten: 'chạy bộ', loi: 'ngu-phap', goiY: { vi: '“không thích chạy bộ”: nghe tiếp phần sau.', en: '“không thích chạy bộ” (doesn’t like running): listen to the end.' } },
          { bieu: '🎤', ten: 'hát karaoke', loi: 'nghia', goiY: { vi: 'Câu không nói việc này.', en: 'This activity is not mentioned.' } },
          { bieu: '🧘', ten: 'tập yoga' }
        ] }
      ] },
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Tôi thích bơi', sau: 'chạy, vì bơi mát hơn.', chon: ['hơn', 'nhất', 'bằng'], dung: 0,
          goiY: [ null,
            { vi: 'So hai việc: “thích A hơn B”.', en: 'Two activities: “thích A hơn B”.' },
            { vi: 'So hai việc: “thích A hơn B”.', en: 'Two activities: “thích A hơn B”.' }
          ] },
        { truoc: 'Tôi thích bóng rổ', sau: 'trong các môn thể thao.', chon: ['hơn', 'bằng', 'nhất'], dung: 2,
          goiY: [
            { vi: '“Trong các môn”: so với tất cả.', en: '“Of all sports”: compared with all of them.' },
            { vi: '“Trong các môn”: so với tất cả.', en: '“Of all sports”: compared with all of them.' }, null
          ] },
        { truoc: 'Anh ấy rất', sau: 'chơi cờ tướng. Tối nào cũng chơi.', chon: ['cần', 'thích', 'muốn'], dung: 1,
          goiY: [
            { vi: '“Tối nào cũng chơi”: đó là sở thích.', en: '“Plays every evening”: it’s a hobby.' }, null,
            { vi: '“muốn” là mong làm. Đây là sở thích.', en: '“muốn” is a wish; this is a hobby.' }
          ] }
      ] }
  ],
  qua: {
    bieu: '🪶', ten: 'Đá cầu',
    dong: [
      { chu: 'Đá cầu là trò chơi quen thuộc ở công viên, sân trường, vỉa hè.', en: 'Đá cầu (shuttlecock kicking) is a familiar game in parks, schoolyards and on pavements.' },
      { chu: 'Người chơi dùng chân giữ quả cầu bay trên không, không để rơi.', en: 'Players use their feet to keep the shuttlecock in the air.' },
      { chu: 'Sáng mai mình đi đá cầu nhé!', en: 'Let’s go and play đá cầu tomorrow morning!', noi: true }
    ]
  },
  tiep: { href: '../cv-b2-10/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
