/* Chương trình CVCEC · Bậc 5 · Bài 8 (cv-b5-08) – theo khung CVCEC duyệt 30-11-2026, soạn Đợt G (03-12-2026).
   Chủ điểm: van-hoc (thành ngữ trong văn chương và báo chí). Ngữ pháp vui: thành ngữ trong câu (vị trí, kết hợp từ).
   Thành ngữ, tục ngữ là văn học dân gian; ví dụ, bản tin và lời bình luận do CVCEC tự soạn, nhân vật giả định.
   Bậc 5: hướng dẫn chỉ bằng tiếng Việt (VN); tiếng Anh chỉ ở nhãn nút, phản hồi và câu mục tiêu. Bộ máy: chuong-trinh/cv.js. */
const VN = s => ({ vi: s, en: s });
const SAI_VI = 'Tiếng này không có trong thành ngữ quen thuộc.';
const SAI_EN = 'This word is not part of the fixed idiom.';
const sai = (vi, en) => ({ vi: vi || SAI_VI, en: en || SAI_EN });
const BAI_HOC = {
  ma: 'cv-b5-08', bac: 5, so: 8, chuDiem: 'van-hoc',
  nhan: { vi: 'Chương trình CVCEC · Bậc 5 · Bài 8', en: 'CVCEC Programme · Level 5 · Lesson 8' },
  ten: 'Thành ngữ trong văn chương và báo chí', tenEn: 'Idioms in literature and the press',
  mucTieu: { chu: 'Hôm nay tôi học: hiểu và dùng thành ngữ đúng văn cảnh khi bình luận.', en: 'Today’s lesson: understanding idioms and using them in the right context when commenting.' },
  kyNang: ['nghe', 'noi', 'doc', 'viet'],
  mau: {
    hinhDong: ['Nhờ kiên trì,', 'nhóm đã thành công,', 'đúng là', 'nước chảy đá mòn.'],
    congThuc: [
      { chu: VN('sự việc') },
      { chu: VN('đúng là / như người ta nói') },
      { chu: VN('thành ngữ (giữ nguyên)') }
    ],
    noi: '+',
    cau: [
      { chu: 'Nhờ kiên trì mười năm, nhóm nghiên cứu đã thành công, đúng là nước chảy đá mòn.' },
      { chu: 'Chỉ sau vài năm, thị trấn nhỏ đã thay da đổi thịt.' },
      { chu: 'Thay vì nói vòng vo tam quốc, anh ấy nên đi thẳng vào vấn đề.' }
    ],
    tuMoi: [
      { chu: 'thành ngữ', nhan: VN('cụm từ cố định, nghĩa bóng; không thay tiếng, không đảo thứ tự') },
      { chu: 'nghĩa bóng', nhan: VN('nghĩa suy ra, khác nghĩa từng chữ') },
      { chu: 'đúng là…', nhan: VN('cách dẫn thành ngữ vào cuối câu bình luận') },
      { chu: 'văn cảnh', nhan: VN('hoàn cảnh dùng câu: trang trọng hay thân mật, khen hay chê') }
    ],
    ghiNho: VN('Thành ngữ có thể làm vị ngữ (“thị trấn thay da đổi thịt”), làm phụ ngữ (“làm việc một nắng hai sương”) hoặc đứng sau “đúng là” để kết luận.')
  },
  troChoi: [
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: VN('Điền tiếng còn thiếu của thành ngữ.'),
      luot: [
        { boiCanh: VN('Bản tin khoa học'), truoc: 'Sau mười năm thử nghiệm, nhóm đã tạo ra giống lúa mới, đúng là nước chảy đá', sau: '.', chon: ['tan', 'mòn', 'vỡ'], dung: 1,
          ghiChu: { vi: '“Nước chảy đá mòn”: kiên trì thì việc khó cũng thành.', en: '“Dripping water wears away stone”: persistence wins.' },
          goiY: [ sai(), null, sai() ] },
        { boiCanh: VN('Bình luận thể thao'), truoc: 'Hai đội ngang tài ngang sức, đúng là kẻ tám lạng người nửa', sau: '.', chon: ['cân', 'ký', 'tạ'], dung: 0,
          ghiChu: { vi: 'Ngày xưa một cân có mười sáu lạng: “tám lạng” bằng “nửa cân”.', en: 'In the old system one cân had 16 lạng: 8 lạng = half a cân.' },
          goiY: [ null, sai(), sai() ] },
        { boiCanh: VN('Phóng sự nông thôn'), truoc: 'Bà con nơi đây làm lụng một nắng hai', sau: 'để có mùa lúa bội thu.', chon: ['mưa', 'gió', 'sương'], dung: 2,
          ghiChu: { vi: '“Một nắng hai sương”: làm việc vất vả từ sớm đến khuya.', en: '“One sun, two dews”: working hard from dawn till late.' },
          goiY: [ sai(), sai(), null ] },
        { boiCanh: VN('Bản tin đô thị'), truoc: 'Chỉ sau năm năm, khu phố ven sông đã thay da đổi', sau: '.', chon: ['thịt', 'màu', 'mới'], dung: 0,
          ghiChu: { vi: '“Thay da đổi thịt”: đổi khác hẳn, theo hướng tốt hơn.', en: '“Change skin and flesh”: transform completely, for the better.' },
          goiY: [ null, sai(), sai() ] },
        { boiCanh: VN('Góp ý cuộc họp'), truoc: 'Xin anh đi thẳng vào vấn đề, đừng nói vòng vo tam', sau: '.', chon: ['tầng', 'quốc', 'nước'], dung: 1,
          ghiChu: { vi: '“Vòng vo tam quốc”: nói lòng vòng, không vào việc chính.', en: '“Round and round the Three Kingdoms”: beating about the bush.' },
          goiY: [ sai(), null, sai() ] },
        { boiCanh: VN('Bài báo kinh tế'), truoc: 'Năm đầu, công ty khởi nghiệp làm ăn thuận buồm xuôi', sau: ', doanh thu tăng gấp đôi.', chon: ['sóng', 'nước', 'gió'], dung: 2,
          ghiChu: { vi: '“Thuận buồm xuôi gió”: mọi việc trôi chảy, gặp thuận lợi.', en: '“Fair sail, following wind”: everything goes smoothly.' },
          goiY: [ sai(), sai('“Xuôi nước” không phải thành ngữ này.', '“Xuôi nước” is not this idiom.'), null ] },
        { boiCanh: VN('Tản văn du học'), truoc: 'Sống xa nhà, tôi mới thấm câu đi một ngày đàng, học một sàng', sau: '.', chon: ['khôn', 'chữ', 'hay'], dung: 0,
          ghiChu: { vi: 'Đi nhiều nơi thì học được nhiều điều (“sàng”: dụng cụ đan bằng tre).', en: 'Travel teaches a lot (“sàng”: a bamboo sieve).' },
          goiY: [ null, sai(), sai() ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: VN('Xếp câu có thành ngữ.'),
      luot: [
        { manh: [['Nhờ kiên trì,', 'a'], ['chị Mai', 'b'], ['đã thành công,', 'c'], ['đúng là', 'd'], ['nước chảy đá mòn.', 'e']], tron: [3, 0, 4, 1, 2] },
        { manh: [['Sau mười năm,', 'a'], ['thị trấn nhỏ', 'b'], ['đã', 'c'], ['thay da đổi thịt', 'd'], ['hoàn toàn.', 'e']], tron: [2, 4, 0, 3, 1] },
        { manh: [['Hai ứng viên', 'a'], ['ngang tài ngang sức,', 'b'], ['đúng là', 'c'], ['kẻ tám lạng', 'd'], ['người nửa cân.', 'e']], tron: [4, 2, 1, 0, 3] },
        { manh: [['Theo phóng sự,', 'a'], ['nhiều nông dân', 'b'], ['vẫn làm việc', 'c'], ['một nắng hai sương', 'd'], ['trên đồng ruộng.', 'e']], tron: [1, 3, 4, 2, 0] },
        { manh: [['Thay vì', 'a'], ['nói vòng vo tam quốc,', 'b'], ['anh ấy', 'c'], ['nên đi thẳng', 'd'], ['vào vấn đề.', 'e']], tron: [2, 0, 3, 4, 1] },
        { manh: [['Ban đầu,', 'a'], ['dự án', 'b'], ['thuận buồm xuôi gió,', 'c'], ['nhưng sau đó', 'd'], ['gặp nhiều khó khăn.', 'e']], tron: [3, 4, 1, 0, 2] },
        { manh: [['Du học xa nhà', 'a'], ['giúp tôi hiểu', 'b'], ['câu', 'c'], ['đi một ngày đàng,', 'd'], ['học một sàng khôn.', 'e']], tron: [4, 1, 3, 0, 2] }
      ],
      goiY: {
        '>e': { vi: 'Phần có dấu chấm đứng cuối câu.', en: 'The part with the full stop goes last.' },
        'd>e': { vi: 'Thành ngữ giữ nguyên thứ tự, không đảo hai vế.', en: 'Keep the idiom in its fixed order; do not swap its halves.' },
        'khac': { vi: 'Đặt sự việc trước, thành ngữ làm vị ngữ hoặc kết luận ở sau.', en: 'Put the event first; the idiom comes after as predicate or conclusion.' }
      } },
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: VN('Nghe câu, chọn nghĩa của thành ngữ.'),
      luot: [
        { chu: 'Lúc đầu ai cũng chê, nhưng anh vẫn tập mỗi ngày, đúng là nước chảy đá mòn.', tu: 'kiên trì sẽ thành công', dung: 0, tranh: [
          { bieu: '🪨', ten: 'kiên trì sẽ thành công' },
          { bieu: '🙏', ten: 'nhớ ơn người giúp mình', loi: 'nghia', goiY: { vi: 'Nước chảy mãi làm đá mòn: bền bỉ thì thành công.', en: 'Water wears stone: persistence brings success.' } },
          { bieu: '🤝', ten: 'cùng nhau mới làm nên việc', loi: 'nghia', goiY: { vi: 'Nước chảy mãi làm đá mòn: bền bỉ thì thành công.', en: 'Water wears stone: persistence brings success.' } }
        ] },
        { chu: 'Thành công rồi, chị vẫn về thăm thầy cũ, đúng là ăn quả nhớ kẻ trồng cây.', tu: 'nhớ ơn người giúp mình', dung: 2, tranh: [
          { bieu: '⏰', ten: 'việc gấp mới lo', loi: 'nghia', goiY: { vi: 'Ăn quả thì nhớ người trồng: biết ơn.', en: 'Eating the fruit, remember who planted the tree: gratitude.' } },
          { bieu: '🪨', ten: 'kiên trì sẽ thành công', loi: 'nghia', goiY: { vi: 'Ăn quả thì nhớ người trồng: biết ơn.', en: 'Eating the fruit, remember who planted the tree: gratitude.' } },
          { bieu: '🙏', ten: 'nhớ ơn người giúp mình' }
        ] },
        { chu: 'Kế hoạch được công bố rầm rộ, rồi bỏ dở giữa chừng, thật là đầu voi đuôi chuột.', tu: 'đầu to tát, cuối bỏ dở', dung: 1, tranh: [
          { bieu: '🗣️', ten: 'nói một đằng, làm một nẻo', loi: 'nghia', goiY: { vi: 'Đầu như voi, đuôi như chuột: bắt đầu lớn, kết thúc chẳng ra gì.', en: 'Elephant’s head, mouse’s tail: big start, feeble end.' } },
          { bieu: '🐘', ten: 'đầu to tát, cuối bỏ dở' },
          { bieu: '🤝', ten: 'cùng nhau mới làm nên việc', loi: 'nghia', goiY: { vi: 'Đầu như voi, đuôi như chuột: bắt đầu lớn, kết thúc chẳng ra gì.', en: 'Elephant’s head, mouse’s tail: big start, feeble end.' } }
        ] },
        { chu: 'Mai thi rồi, tối nay cậu ấy mới mở sách, đúng là nước đến chân mới nhảy.', tu: 'việc gấp mới lo', dung: 0, tranh: [
          { bieu: '⏰', ten: 'việc gấp mới lo' },
          { bieu: '🐘', ten: 'đầu to tát, cuối bỏ dở', loi: 'nghia', goiY: { vi: 'Nước ngập tới chân mới chạy: để sát hạn mới làm.', en: 'Jumping only when the water reaches your feet: leaving things to the last minute.' } },
          { bieu: '🌾', ten: 'làm lụng vất vả', loi: 'nghia', goiY: { vi: 'Nước ngập tới chân mới chạy: để sát hạn mới làm.', en: 'Jumping only when the water reaches your feet: leaving things to the last minute.' } }
        ] },
        { chu: 'Một mình anh ấy không làm nổi; một cây làm chẳng nên non, cả nhóm phải cùng góp sức.', tu: 'cùng nhau mới làm nên việc', dung: 2, tranh: [
          { bieu: '🙏', ten: 'nhớ ơn người giúp mình', loi: 'nghia', goiY: { vi: 'Một cây không thành núi: phải đoàn kết.', en: 'One tree does not make a mountain: we need to work together.' } },
          { bieu: '⏰', ten: 'việc gấp mới lo', loi: 'nghia', goiY: { vi: 'Một cây không thành núi: phải đoàn kết.', en: 'One tree does not make a mountain: we need to work together.' } },
          { bieu: '🤝', ten: 'cùng nhau mới làm nên việc' }
        ] },
        { chu: 'Hứa giảm giá cho khách rồi lại tăng phí, công ty ấy nói một đằng làm một nẻo.', tu: 'nói một đằng, làm một nẻo', dung: 1, tranh: [
          { bieu: '🪨', ten: 'kiên trì sẽ thành công', loi: 'nghia', goiY: { vi: 'Lời nói và việc làm khác nhau: thiếu tin cậy.', en: 'Words and deeds go different ways: untrustworthy.' } },
          { bieu: '🗣️', ten: 'nói một đằng, làm một nẻo' },
          { bieu: '🐘', ten: 'đầu to tát, cuối bỏ dở', loi: 'nghia', goiY: { vi: 'Lời nói và việc làm khác nhau: thiếu tin cậy.', en: 'Words and deeds go different ways: untrustworthy.' } }
        ] },
        { chu: 'Bố mẹ tôi làm vườn một nắng hai sương để nuôi các con ăn học.', tu: 'làm lụng vất vả', dung: 0, tranh: [
          { bieu: '🌾', ten: 'làm lụng vất vả' },
          { bieu: '🗣️', ten: 'nói một đằng, làm một nẻo', loi: 'nghia', goiY: { vi: 'Dãi nắng dầm sương: làm việc cực nhọc.', en: 'Out in sun and dew: hard, tiring work.' } },
          { bieu: '🙏', ten: 'nhớ ơn người giúp mình', loi: 'nghia', goiY: { vi: 'Dãi nắng dầm sương: làm việc cực nhọc.', en: 'Out in sun and dew: hard, tiring work.' } }
        ] }
      ] }
  ],
  doanNghe: {
    bieu: '📻', kieu: VN('Lời bình luận trên đài'),
    tinhHuong: VN('Một bình luận viên nói về làng gốm sau mười năm khôi phục nghề. Nghe và chú ý các thành ngữ.'),
    cau: [
      'Thưa quý thính giả, hôm nay chúng tôi trở lại làng gốm ven sông, nơi từng tưởng như đã mất nghề.',
      'Mười năm trước, lò gốm cuối cùng tắt lửa, thanh niên rủ nhau lên thành phố tìm việc.',
      'Khi đó, một nhóm nghệ nhân lớn tuổi quyết định mở lớp dạy nghề miễn phí cho con cháu.',
      'Nhiều người cho rằng kế hoạch ấy sẽ đầu voi đuôi chuột, vì lớp học không có kinh phí.',
      'Thế nhưng các nghệ nhân vẫn làm việc một nắng hai sương, bền bỉ năm này qua năm khác.',
      'Đúng là nước chảy đá mòn: đến nay làng đã có hơn ba mươi lò gốm hoạt động trở lại.',
      'Con đường làng thay da đổi thịt, có cả xưởng trưng bày và lớp học cho du khách.',
      'Tuy vậy, không phải mọi việc đều thuận buồm xuôi gió.',
      'Có thời gian, một số cơ sở chạy theo số lượng, làm hàng kém chất lượng để bán nhanh.',
      'Người mua phàn nàn rằng quảng cáo một đằng, sản phẩm một nẻo, làm uy tín của làng bị ảnh hưởng.',
      'Các hộ làm gốm đã ngồi lại với nhau, thống nhất một bộ tiêu chuẩn chung cho sản phẩm của làng.',
      'Như một nghệ nhân nói với chúng tôi: một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao.',
      'Những người trẻ trở về làng nghề cũng không quên công lao của các thầy, ăn quả nhớ kẻ trồng cây.',
      'Câu chuyện làng gốm cho thấy giữ nghề cần sự kiên trì và đồng lòng, chứ không thể nước đến chân mới nhảy.',
      'Xin cảm ơn quý thính giả đã lắng nghe, hẹn gặp lại trong chương trình tuần sau.'
    ],
    hoi: [
      { hoi: 'Vì sao nhiều người nghĩ lớp học nghề sẽ “đầu voi đuôi chuột”?', en: "Why do many people think the craft class will “start big and end small”?", chon: ['Vì lớp học không có kinh phí', 'Vì không có học viên', 'Vì nghệ nhân muốn lên thành phố'], dung: 0 },
      { hoi: 'Thành ngữ “nước chảy đá mòn” được dùng để nói điều gì?', en: "What is the idiom “nước chảy đá mòn” used to say?", chon: ['Con sông làm vỡ lò gốm', 'Sự bền bỉ giúp làng có lại hơn ba mươi lò gốm', 'Du khách đến làng ngày càng ít'], dung: 1 },
      { hoi: 'Câu “quảng cáo một đằng, sản phẩm một nẻo” phản ánh vấn đề gì?', en: "What problem does “quảng cáo một đằng, sản phẩm một nẻo” point to?", chon: ['Gốm của làng quá đắt', 'Đường vào làng quá xa', 'Hàng kém chất lượng, không đúng lời quảng cáo'], dung: 2 },
      { hoi: 'Các hộ làm gốm giải quyết vấn đề bằng cách nào?', en: "How do the pottery households solve the problem?", chon: ['Đóng cửa tất cả các lò', 'Thống nhất một bộ tiêu chuẩn chung', 'Chỉ bán hàng cho du khách nước ngoài'], dung: 1 }
    ]
  },
  nhiemVu: {
    loai: 'noi',
    tinhHuong: VN('Bạn là khách mời của một chương trình phát thanh, bình luận ngắn về một sự việc ở nơi bạn sống (một dự án cộng đồng, một cửa hàng mới, một đội thể thao…). Nói khoảng 1–2 phút.'),
    y: [
      VN('Giới thiệu sự việc: ở đâu, từ bao giờ, ai tham gia.'),
      VN('Dùng ít nhất hai thành ngữ đúng văn cảnh (khen, chê hoặc kết luận).'),
      VN('Kết bằng nhận xét hoặc lời khuyên của bạn.')
    ],
    cauTruc: VN('Thưa quý thính giả, … · Đúng là … · Như người ta vẫn nói, … · Theo tôi, …'),
    mau: [
      'Thưa quý thính giả, khu vườn cộng đồng ở phố tôi được mở cách đây ba năm.',
      'Lúc đầu chỉ có vài gia đình tham gia, nhiều người nghĩ dự án sẽ đầu voi đuôi chuột.',
      'Nhưng các thành viên chăm sóc vườn đều đặn mỗi tuần, đúng là nước chảy đá mòn.',
      'Đến nay, khu đất trống đã thay da đổi thịt, trẻ em và người già đều thích đến chơi.',
      'Theo tôi, muốn giữ được khu vườn, cả phố phải cùng chung tay, vì một cây làm chẳng nên non.'
    ]
  },
  qua: {
    bieu: '🪨', ten: 'Nước chảy đá mòn',
    dong: [
      { chu: 'Thành ngữ, tục ngữ là kho kinh nghiệm sống mà ông bà truyền lại qua nhiều thế hệ.' },
      { chu: 'Báo chí và văn chương Việt Nam dùng thành ngữ để câu văn ngắn gọn mà giàu hình ảnh.' },
      { chu: 'Nước chảy đá mòn.', noi: true }
    ]
  },
  tiep: { href: '../cv-b5-09/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
