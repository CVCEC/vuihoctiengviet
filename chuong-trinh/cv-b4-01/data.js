/* Chương trình CVCEC · Bậc 4 · Bài 1 (cv-b4-01) – theo khung CVCEC duyệt 30-11-2026, soạn Đợt G (03-12-2026).
   Chủ điểm: xa-hoi (môi trường quanh ta). Ngữ pháp vui: càng … càng (np-b4-cang-cang); ôn vì … nên.
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách, không chép báo). Bộ máy: chuong-trinh/cv.js (khuôn bài cv-b2-01).
   Bậc 4: tiếng Anh giảm dần – chữ { vi, en } chỉ cho hướng dẫn, gợi ý; nút EN hiện nghĩa câu mục tiêu, câu mẫu, từ khó, bưu thiếp;
   lượt chơi, đoạn nghe, câu hỏi chỉ tiếng Việt. Nhiệm vụ: Nói (bài lẻ). Bài tiếp: cv-b4-02. */
const BAI_HOC = {
  ma: 'cv-b4-01', bac: 4, so: 1, chuDiem: 'xa-hoi', nutEn: true,
  nhan: { vi: 'Chương trình CVCEC · Bậc 4 · Bài 1', en: 'CVCEC Programme · Level 4 · Lesson 1' },
  ten: 'Môi trường quanh ta', tenEn: 'Our environment',
  // đối chiếu B4 · Nghe 1, B4 · Đọc 1
  mucTieu: { chu: 'Hôm nay tôi học: nghe bài nói về môi trường và nêu nguyên nhân – hệ quả.', en: 'Today’s lesson: listening to a talk about the environment and explaining causes and effects.' },
  kyNang: ['nghe', 'noi', 'doc'],
  mau: {
    hinhDong: ['Thành phố', 'càng đông,', 'rác thải', 'càng nhiều.'],
    congThuc: [
      { chu: 'càng', nhan: true },
      { chu: { vi: 'điều A', en: 'A' } },
      { chu: 'càng', nhan: true },
      { chu: { vi: 'điều B', en: 'B' } }
    ],
    cau: [
      { chu: 'Thành phố càng đông, rác thải càng nhiều.', en: 'The more crowded the city, the more waste there is.' },
      { chu: 'Càng nhiều xe máy, không khí càng ô nhiễm.', en: 'The more motorbikes there are, the more polluted the air is.' },
      { chu: 'Vì rừng bị chặt nên lũ lụt xảy ra thường xuyên hơn.', en: 'Because forests are cut down, floods happen more often.' }
    ],
    tuMoi: [
      { chu: 'ô nhiễm', nhan: { vi: 'bẩn, có hại cho sức khoẻ', en: 'polluted' }, en: 'ô nhiễm = polluted · rác thải nhựa = plastic waste · tái chế = recycle · phân huỷ = decompose · nguyên nhân – hệ quả = cause – effect' },
      { chu: 'rác thải nhựa', nhan: { vi: 'rác làm bằng nhựa', en: 'plastic waste' } },
      { chu: 'tái chế', nhan: { vi: 'làm lại thành đồ mới', en: 'recycle' } },
      { chu: 'phân huỷ', nhan: { vi: 'tự mục, tan đi theo thời gian', en: 'decompose' } },
      { chu: 'nguyên nhân – hệ quả', nhan: { vi: 'vì sao – kết quả ra sao', en: 'cause – effect' } }
    ],
    ghiNho: { vi: '“càng A càng B”: A tăng thì B cũng tăng (hoặc giảm) theo. Có thể nói “Càng A thì càng B”.', en: '“càng A càng B” = the more A, the more (or less) B. You can also say “Càng A thì càng B”.' }
  },
  troChoi: [
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Dùng túi ni-lông', sau: 'nhiều, rác thải nhựa càng tăng.', chon: ['càng', 'rất', 'hơn'], dung: 0,
          goiY: [ null,
            { vi: 'Vế sau có “càng”, vế trước cũng cần “càng”.', en: 'The second part has “càng”, so the first part needs “càng” too.' },
            { vi: 'Vế sau có “càng”, vế trước cũng cần “càng”.', en: 'The second part has “càng”, so the first part needs “càng” too.' }
          ] },
        { truoc: 'Trời càng nóng, người ta', sau: 'bật điều hoà nhiều.', chon: ['cũng', 'càng', 'đã'], dung: 1,
          goiY: [
            { vi: 'Vế trước có “càng”: vế sau dùng “càng” để nói B tăng theo A.', en: 'The first part has “càng”: use “càng” again to show B grows with A.' }, null,
            { vi: 'Vế trước có “càng”: vế sau dùng “càng” để nói B tăng theo A.', en: 'The first part has “càng”: use “càng” again to show B grows with A.' }
          ] },
        { truoc: 'Vì nhà máy xả nước thải ra sông', sau: 'cá chết rất nhiều.', chon: ['nhưng', 'mà', 'nên'], dung: 2,
          goiY: [
            { vi: 'Vế trước là nguyên nhân, vế sau là kết quả: vì … nên …', en: 'Cause, then result: vì … nên …' },
            { vi: 'Vế trước là nguyên nhân, vế sau là kết quả: vì … nên …', en: 'Cause, then result: vì … nên …' }, null
          ] },
        { truoc: 'Khói bụi của xe cộ là một', sau: 'chính gây ô nhiễm không khí.', chon: ['nguyên nhân', 'hệ quả', 'kết luận'], dung: 0,
          goiY: [ null,
            { vi: 'Khói bụi gây ra ô nhiễm: đó là điều có trước, tức nguyên nhân.', en: 'Fumes cause the pollution: they come first, so they are the cause.' },
            { vi: 'Khói bụi gây ra ô nhiễm: đó là điều có trước, tức nguyên nhân.', en: 'Fumes cause the pollution: they come first, so they are the cause.' }
          ] },
        { truoc: 'Ô nhiễm không khí kéo dài', sau: 'nhiều người bị bệnh về phổi.', chon: ['do', 'dẫn đến', 'vì'], dung: 1,
          goiY: [
            { vi: '“do”, “vì” đứng trước nguyên nhân; ở đây vế sau là kết quả.', en: '“do” and “vì” come before a cause; here the second part is a result.' }, null,
            { vi: '“do”, “vì” đứng trước nguyên nhân; ở đây vế sau là kết quả.', en: '“do” and “vì” come before a cause; here the second part is a result.' }
          ] },
        { truoc: 'Càng ít dùng đồ nhựa một lần, biển', sau: 'sạch.', chon: ['rất', 'sẽ', 'càng'], dung: 2,
          goiY: [
            { vi: 'Câu mở đầu bằng “Càng”: vế sau cũng cần “càng”.', en: 'The sentence starts with “Càng”: the second part needs “càng” too.' },
            { vi: 'Câu mở đầu bằng “Càng”: vế sau cũng cần “càng”.', en: 'The sentence starts with “Càng”: the second part needs “càng” too.' }, null
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu (điều thứ nhất), a (càng + A), chu2 (điều thay đổi theo), b (càng + B); c (Càng mở đầu), c2 (càng thứ hai)
      luot: [
        { manh: [['Thành phố', 'chu'], ['càng đông,', 'a'], ['rác thải', 'chu2'], ['càng nhiều.', 'b']], tron: [2, 0, 3, 1] },
        { manh: [['Xe máy', 'chu'], ['càng nhiều,', 'a'], ['không khí', 'chu2'], ['càng bẩn.', 'b']], tron: [3, 1, 0, 2] },
        { manh: [['Cây xanh', 'chu'], ['càng ít,', 'a'], ['mùa hè', 'chu2'], ['càng nóng.', 'b']], tron: [1, 3, 2, 0] },
        { manh: [['Chúng ta', 'chu'], ['càng tái chế,', 'a'], ['bãi rác', 'chu2'], ['càng nhỏ.', 'b']], tron: [2, 3, 0, 1] },
        { manh: [['Nước biển', 'chu'], ['càng ấm,', 'a'], ['bão', 'chu2'], ['càng mạnh.', 'b']], tron: [3, 0, 1, 2] },
        { manh: [['Càng', 'c'], ['dùng ít nhựa,', 'a'], ['biển', 'chu2'], ['càng', 'c2'], ['sạch.', 'b']], tron: [3, 1, 4, 0, 2] }
      ],
      goiY: {
        'c>a': { vi: 'Câu này mở đầu bằng “Càng”.', en: 'This sentence starts with “Càng”.' },
        'c>chu2': { vi: 'Câu này mở đầu bằng “Càng”.', en: 'This sentence starts with “Càng”.' },
        'c>c2': { vi: 'Câu này mở đầu bằng “Càng”.', en: 'This sentence starts with “Càng”.' },
        'c>b': { vi: 'Câu này mở đầu bằng “Càng”.', en: 'This sentence starts with “Càng”.' },
        '>a': { vi: '“càng + A” đứng ngay sau điều thứ nhất.', en: '“càng + A” comes right after the first thing.' },
        '>chu2': { vi: 'Vế thứ hai bắt đầu bằng điều thay đổi theo.', en: 'The second part starts with what changes as a result.' },
        '>c2': { vi: '“càng” thứ hai đứng ngay trước điều B.', en: 'The second “càng” comes right before B.' },
        '>b': { vi: 'Điều B (kết quả) đứng cuối câu.', en: 'B (the result) goes at the end.' },
        'chu': { vi: 'Câu bắt đầu bằng điều thay đổi trước.', en: 'Start with the thing that changes first.' },
        'khac': { vi: 'Xem lại thứ tự: càng A, … càng B.', en: 'Check the order: càng A, … càng B.' }
      } },
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe câu, chọn tranh.', en: 'Listen, pick the picture.' },
      luot: [
        { chu: 'Bãi biển đầy chai nhựa và túi ni-lông.', tu: 'rác nhựa', dung: 0, tranh: [
          { bieu: '🧴', ten: 'rác nhựa' },
          { bieu: '🏭', ten: 'khói nhà máy', loi: 'nghia', goiY: { vi: 'Nghe lại: “chai nhựa, túi ni-lông”.', en: 'Listen again: plastic bottles and bags.' } },
          { bieu: '🌳', ten: 'trồng cây', loi: 'nghia', goiY: { vi: 'Nghe lại: “chai nhựa, túi ni-lông”.', en: 'Listen again: plastic bottles and bags.' } }
        ] },
        { chu: 'Ống khói nhà máy nhả khói đen suốt ngày đêm.', tu: 'khói nhà máy', dung: 1, tranh: [
          { bieu: '🧴', ten: 'rác nhựa', loi: 'nghia', goiY: { vi: 'Nghe lại: “ống khói nhà máy”.', en: 'Listen again: a factory chimney.' } },
          { bieu: '🏭', ten: 'khói nhà máy' },
          { bieu: '🌊', ten: 'ngập lụt', loi: 'nghia', goiY: { vi: 'Nghe lại: “ống khói nhà máy”.', en: 'Listen again: a factory chimney.' } }
        ] },
        { chu: 'Cả khu phố cùng trồng cây xanh dọc hai bên đường.', tu: 'trồng cây', dung: 2, tranh: [
          { bieu: '🚮', ten: 'vứt rác', loi: 'nghia', goiY: { vi: 'Nghe lại: “trồng cây xanh”.', en: 'Listen again: planting trees.' } },
          { bieu: '🏭', ten: 'khói nhà máy', loi: 'nghia', goiY: { vi: 'Nghe lại: “trồng cây xanh”.', en: 'Listen again: planting trees.' } },
          { bieu: '🌳', ten: 'trồng cây' }
        ] },
        { chu: 'Chị Lan mang vỏ chai đến điểm thu gom để tái chế.', tu: 'tái chế', dung: 0, tranh: [
          { bieu: '♻️', ten: 'tái chế' },
          { bieu: '🔥', ten: 'đốt rác', loi: 'nghia', goiY: { vi: '“Tái chế” là làm lại thành đồ mới, không phải đốt.', en: '“Tái chế” means recycling, not burning.' } },
          { bieu: '🚮', ten: 'vứt rác', loi: 'nghia', goiY: { vi: '“Tái chế” là làm lại thành đồ mới.', en: '“Tái chế” means recycling.' } }
        ] },
        { chu: 'Mưa lớn ba ngày liền, nhiều con đường ngập sâu.', tu: 'ngập lụt', dung: 1, tranh: [
          { bieu: '☀️', ten: 'nắng nóng', loi: 'nghia', goiY: { vi: 'Nghe lại: “mưa lớn, ngập sâu”.', en: 'Listen again: heavy rain, deep water.' } },
          { bieu: '🌊', ten: 'ngập lụt' },
          { bieu: '🌫️', ten: 'khói bụi', loi: 'nghia', goiY: { vi: 'Nghe lại: “mưa lớn, ngập sâu”.', en: 'Listen again: heavy rain, deep water.' } }
        ] },
        { chu: 'Bầu trời mờ đục, ra đường ai cũng phải đeo khẩu trang.', tu: 'khói bụi', dung: 2, tranh: [
          { bieu: '🌊', ten: 'ngập lụt', loi: 'nghia', goiY: { vi: 'Nghe lại: “trời mờ đục, đeo khẩu trang”.', en: 'Listen again: hazy sky, wearing masks.' } },
          { bieu: '☀️', ten: 'nắng nóng', loi: 'nghia', goiY: { vi: 'Nghe lại: “trời mờ đục, đeo khẩu trang”.', en: 'Listen again: hazy sky, wearing masks.' } },
          { bieu: '🌫️', ten: 'khói bụi' }
        ] }
      ] }
  ],
  doanNghe: {
    bieu: '📻', kieu: { vi: 'Phóng sự ngắn trên đài', en: 'Short radio report' },
    tinhHuong: { vi: 'Phóng sự về một buổi nhặt rác ở bãi biển miền Trung. Nghe, ghi ý chính.', en: 'A report on a beach clean-up in central Vietnam. Listen for the main points.' },
    cau: [
      'Chào các bạn, đây là chương trình Sống xanh mỗi tuần.',
      'Sáng Chủ nhật vừa rồi, chúng tôi có mặt ở một bãi biển nhỏ tại miền Trung.',
      'Từ sáu giờ sáng, gần hai trăm người dân và sinh viên đã đến nhặt rác.',
      'Chỉ trong ba tiếng, họ thu được hơn một tấn rác, phần lớn là chai nhựa, túi ni-lông và lưới đánh cá cũ.',
      'Anh Minh, một người làm nghề đánh cá, cho biết mười năm trước bãi biển này sạch hơn nhiều.',
      'Theo anh, khách du lịch càng đông, rác trên bãi càng nhiều.',
      'Ngoài ra, sau mỗi trận mưa lớn, rác từ sông cũng trôi ra biển.',
      'Rác nhựa không phân huỷ được, mà vỡ thành những mảnh rất nhỏ.',
      'Cá ăn phải những mảnh nhựa này, rồi con người lại ăn cá.',
      'Như vậy, rác nhựa không chỉ nằm trên bãi cát mà còn đi vào bữa cơm của chúng ta.',
      'Sau buổi nhặt rác, ban tổ chức đặt thêm thùng rác phân loại và bảng nhắc khách mang rác về.',
      'Một số quán ăn gần biển cũng đã thay ống hút nhựa bằng ống hút tre.',
      'Chị Hoa, chủ một quán nước, nói lúc đầu khách thấy lạ, nhưng bây giờ ai cũng thích.',
      'Mỗi người bớt đi một chiếc túi ni-lông, biển sẽ sạch hơn một chút.'
    ],
    hoi: [
      { hoi: 'Theo anh Minh, vì sao bây giờ trên bãi biển có nhiều rác hơn trước?', chon: ['Vì khách du lịch đông hơn', 'Vì người dân không đi nhặt rác', 'Vì bãi biển rộng hơn'], dung: 0 },
      { hoi: 'Người dân thu được bao nhiêu rác trong ba tiếng?', chon: ['Gần hai trăm cân', 'Hơn một tấn', 'Khoảng ba tấn'], dung: 1 },
      { hoi: 'Rác nhựa ảnh hưởng đến con người như thế nào?', chon: ['Làm bãi cát nóng hơn', 'Đi vào thức ăn qua con cá', 'Làm nước biển mặn hơn'], dung: 1 },
      { hoi: 'Các quán ăn gần biển đã thay đổi gì?', chon: ['Đóng cửa vào Chủ nhật', 'Dùng ống hút tre thay ống hút nhựa', 'Bán túi ni-lông rẻ hơn'], dung: 1 }
    ]
  },
  nhiemVu: {
    loai: 'noi',
    tinhHuong: { vi: 'Nhóm bạn Việt Nam hỏi về nơi bạn sống. Hãy nói 1–2 phút về một thay đổi môi trường ở đó.', en: 'Vietnamese friends ask about where you live. Speak for 1–2 minutes about one environmental change there.' },
    y: [
      { vi: 'Thay đổi gì (tốt hay xấu) ở nơi bạn sống?', en: 'What has changed (for better or worse) where you live?' },
      { vi: 'Nguyên nhân và hệ quả của thay đổi đó (vì… nên…, dẫn đến…).', en: 'Its cause and effect (vì… nên…, dẫn đến…).' },
      { vi: 'Một câu “càng… càng…” và một việc mọi người nên làm.', en: 'One “càng… càng…” sentence and one thing people should do.' }
    ],
    cauTruc: { vi: 'vì … nên … · … dẫn đến … · càng … càng …', en: 'vì … nên … · … dẫn đến … · càng … càng …' },
    mau: [
      'Khu tôi sống mấy năm nay có thêm nhiều chung cư mới.',
      'Vì dân số tăng nhanh nên đường phố lúc nào cũng tắc, không khí cũng bẩn hơn.',
      'Xe cộ càng nhiều, tiếng ồn càng lớn.',
      'Điều đó dẫn đến việc trẻ em ít có chỗ chơi ngoài trời.',
      'Theo tôi, mọi người nên đi xe buýt nhiều hơn và trồng thêm cây xanh.'
    ]
  },
  qua: {
    bieu: '🏖️', ten: 'Ngày Chủ nhật xanh',
    dong: [
      { chu: 'Ở nhiều thành phố Việt Nam, người dân hẹn nhau dọn rác, trồng cây vào sáng Chủ nhật.', en: 'In many Vietnamese cities, people meet on Sunday mornings to pick up litter and plant trees.' },
      { chu: 'Ở các bãi biển, sinh viên và người dân cùng nhặt rác từ sáng sớm.', en: 'On beaches, students and local people pick up rubbish together from early morning.' },
      { chu: 'Càng nhiều người cùng làm, biển càng sạch!', en: 'The more people join in, the cleaner the beach!', noi: true }
    ]
  },
  tiep: { href: '../cv-b4-02/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
