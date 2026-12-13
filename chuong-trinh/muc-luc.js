/* Mục lục "Chương trình CVCEC" – góc "Tiếng Việt theo bậc" (id vuihoc) của Lộ trình 15+ (CVCEC duyệt 30-11-2026).
   13-12-2026 (CVCEC): sách "Vui học tiếng Việt" Quyển 1–2 đã gỡ; Bậc 0–5 đều là bài CVCEC tự soạn. Khung chi tiết: CHUONG-TRINH-CVCEC.md.
   CV_MUC_LUC: Bậc 2–5; Bậc 0–1 nằm ở CV_MUC_LUC_THEM (nhóm nguoi-lon).
   Mỗi bài: { ma, bac, so, chuDiem, vi, en, href? (bài đã có), mau? (bài mẫu) }.
   Bậc 3 · Bài 1 là bài "Tết ở nhà em" đã có ở trung-cap/bai-01 (giữ mã tc-b01 và đường dẫn cũ).
   Đợt D (03-12-2026, CVCEC duyệt theo bình duyệt chuyên môn):
     – CV_MUC_LUC_THEM: hai nhóm bài (bài mẫu CVCEC duyệt 03-12-2026) – "Bậc 0–1 cho người lớn" (cv-b0-NN, cv-b1-NN; từ 13-12-2026 là
       bài duy nhất của Bậc 0–1) và tuyến "Đọc – viết cho người đã nói được" (dv-NN, từ 13 tuổi). Mỗi bài thêm
       trangThai ('mau-cho-duyet' | 'dang-soan') và nhanSo (nhãn ô số trên trang chủ). Chỉ bài mẫu đã có href.
     – CV_NGU_PHAP_VUI: tuyến "Ngữ pháp vui" xếp lại theo thứ tự học tự nhiên, 6 điểm mỗi bậc (bảng đầy đủ và lý do đổi:
       CHUONG-TRINH-CVCEC.md). bai = bài đang luyện điểm đó (nếu có). */
(function (root) {
  'use strict';
  const B = (bac, ds) => ds.map((x, i) => Object.assign({ ma: 'cv-b' + bac + '-' + String(i + 1).padStart(2, '0'), bac, so: i + 1 }, x));
  const CV_MUC_LUC = [
    { bac: 2, vi: 'Bậc 2 · Sơ cấp', en: 'Level 2 · Elementary', bai: B(2, [
      { chuDiem: 'mon-an', vi: 'Tôi muốn gọi món', en: 'I’d like to order', href: 'chuong-trinh/cv-b2-01/', mau: true },
      { chuDiem: 'mon-an', vi: 'Đi chợ, hỏi giá', en: 'At the market: asking prices', href: 'chuong-trinh/cv-b2-02/' },
      { chuDiem: 'sinh-hoat', vi: 'Một ngày của tôi', en: 'My day', href: 'chuong-trinh/cv-b2-03/' },
      { chuDiem: 'thoi-gian', vi: 'Hẹn gặp: ngày và giờ', en: 'Making plans: days and times', href: 'chuong-trinh/cv-b2-04/' },
      { chuDiem: 'thoi-tiet', vi: 'Thời tiết bốn mùa', en: 'Weather and seasons', href: 'chuong-trinh/cv-b2-05/' },
      { chuDiem: 'hoi-duong', vi: 'Hỏi đường', en: 'Asking the way', href: 'chuong-trinh/cv-b2-06/' },
      { chuDiem: 'sinh-hoat', vi: 'Việc nhà', en: 'Housework', href: 'chuong-trinh/cv-b2-07/' },
      { chuDiem: 'suc-khoe', vi: 'Đi khám bệnh', en: 'Seeing a doctor', href: 'chuong-trinh/cv-b2-08/' },
      { chuDiem: 'so-thich', vi: 'Sở thích, thể thao', en: 'Hobbies and sport', href: 'chuong-trinh/cv-b2-09/' },
      { chuDiem: 'thoi-gian', vi: 'Tin nhắn và thiệp chúc mừng', en: 'Messages and greeting cards', href: 'chuong-trinh/cv-b2-10/' }
    ]) },
    { bac: 3, vi: 'Bậc 3 · Trung cấp', en: 'Level 3 · Intermediate', bai: B(3, [
      { ma: 'tc-b01', chuDiem: 'le-tet', vi: 'Tết ở nhà em', en: 'Tết at home', href: 'trung-cap/bai-01/', mau: true, nguon: 'tc' },
      { chuDiem: 'le-tet', vi: 'Trung thu và Rằm tháng Giêng', en: 'Mid-Autumn and the first full moon', href: 'chuong-trinh/cv-b3-02/' },
      { chuDiem: 'truyen-ke', vi: 'Kể lại một truyện cổ tích', en: 'Retelling a folk tale', href: 'chuong-trinh/cv-b3-03/' },
      { chuDiem: 'que-huong', vi: 'Chuyến về quê', en: 'A trip to the countryside', href: 'chuong-trinh/cv-b3-04/' },
      { chuDiem: 'que-huong', vi: 'Đi lại ở Việt Nam', en: 'Travelling around Vietnam', href: 'chuong-trinh/cv-b3-05/' },
      { chuDiem: 'dao-duc', vi: 'Đến chơi nhà người Việt', en: 'Visiting a Vietnamese home', href: 'chuong-trinh/cv-b3-06/' },
      { chuDiem: 'ca-dao-tuc-ngu', vi: 'Ca dao, tục ngữ về gia đình', en: 'Folk verses and proverbs about family', href: 'chuong-trinh/cv-b3-07/' },
      { chuDiem: 'ca-dao-tuc-ngu', vi: 'Thành ngữ trong đời sống', en: 'Idioms in everyday life', href: 'chuong-trinh/cv-b3-08/' },
      { chuDiem: 'dao-duc', vi: 'Theo bạn thì sao?', en: 'What do you think?', href: 'chuong-trinh/cv-b3-09/' },
      { chuDiem: 'tho-ca', vi: 'Đọc thơ, viết thư', en: 'Reading poems, writing letters', href: 'chuong-trinh/cv-b3-10/' }
    ]) },
    { bac: 4, vi: 'Bậc 4 · Trung cấp', en: 'Level 4 · Intermediate', bai: B(4, [
      { chuDiem: 'xa-hoi', vi: 'Môi trường quanh ta', en: 'Our environment', href: 'chuong-trinh/cv-b4-01/' },
      { chuDiem: 'xa-hoi', vi: 'Công nghệ và mạng xã hội', en: 'Technology and social media', href: 'chuong-trinh/cv-b4-02/' },
      { chuDiem: 'xa-hoi', vi: 'Sống giữa hai nền văn hoá', en: 'Living between two cultures', href: 'chuong-trinh/cv-b4-03/' },
      { chuDiem: 'lap-luan', vi: 'Chọn cái nào?', en: 'Which one to choose?', href: 'chuong-trinh/cv-b4-04/' },
      { chuDiem: 'xa-hoi', vi: 'Bản tin ngắn', en: 'Short news reports', href: 'chuong-trinh/cv-b4-05/' },
      { chuDiem: 'lap-luan', vi: 'Thuyết trình ngắn', en: 'A short presentation', href: 'chuong-trinh/cv-b4-06/' },
      { chuDiem: 'xa-hoi', vi: 'Phố phường và làng quê', en: 'Town and village life', href: 'chuong-trinh/cv-b4-07/' },
      { chuDiem: 'xa-hoi', vi: 'Từ Hán-Việt quanh ta', en: 'Sino-Vietnamese words around us', href: 'chuong-trinh/cv-b4-08/' },
      { chuDiem: 'lap-luan', vi: 'Viết bài nêu quan điểm', en: 'Writing an opinion piece', href: 'chuong-trinh/cv-b4-09/' },
      { chuDiem: 'lap-luan', vi: 'Tranh luận lịch sự', en: 'Polite debate', href: 'chuong-trinh/cv-b4-10/' }
    ]) },
    { bac: 5, vi: 'Bậc 5 · Cao cấp', en: 'Level 5 · Advanced', bai: B(5, [
      { chuDiem: 'cong-viec', vi: 'Email trang trọng', en: 'Formal emails', href: 'chuong-trinh/cv-b5-01/' },
      { chuDiem: 'cong-viec', vi: 'Phỏng vấn xin việc', en: 'Job interviews', href: 'chuong-trinh/cv-b5-02/' },
      { chuDiem: 'cong-viec', vi: 'Họp bàn: đồng ý và phản bác', en: 'Meetings: agreeing and disagreeing', href: 'chuong-trinh/cv-b5-03/' },
      { chuDiem: 'lich-su', vi: 'Những mốc lịch sử Việt Nam', en: 'Milestones in Vietnamese history', href: 'chuong-trinh/cv-b5-04/' },
      { chuDiem: 'lich-su', vi: 'Di sản văn hoá', en: 'Cultural heritage', href: 'chuong-trinh/cv-b5-05/' },
      { chuDiem: 'van-hoc', vi: 'Đọc truyện ngắn Việt Nam', en: 'Reading Vietnamese short stories', href: 'chuong-trinh/cv-b5-06/' },
      { chuDiem: 'van-hoc', vi: 'Thơ lục bát', en: 'Lục bát poetry', href: 'chuong-trinh/cv-b5-07/' },
      { chuDiem: 'van-hoc', vi: 'Thành ngữ trong văn chương và báo chí', en: 'Idioms in literature and the press', href: 'chuong-trinh/cv-b5-08/' },
      { chuDiem: 'cong-viec', vi: 'Báo cáo và bài luận', en: 'Reports and essays', href: 'chuong-trinh/cv-b5-09/' },
      { chuDiem: 'lich-su', vi: 'Bàn luận một vấn đề', en: 'Discussing an issue', href: 'chuong-trinh/cv-b5-10/' }
    ]) }
  ];

  // Đợt D: bài mẫu Bậc 0–1 cho người lớn và tuyến Đọc – viết (CVCEC duyệt bài mẫu 03-12-2026, đang soạn tiếp). Khung đủ chủ điểm: CHUONG-TRINH-CVCEC.md.
  const NL = (bac, ds) => ds.map((x, i) => Object.assign({ ma: 'cv-b' + bac + '-' + String(i + 1).padStart(2, '0'), bac, so: i + 1, nhanSo: 'B' + bac + '·' + (i + 1), trangThai: x.href ? 'san-sang' : 'dang-soan' }, x));
  const DV = ds => ds.map((x, i) => Object.assign({ ma: 'dv-' + String(i + 1).padStart(2, '0'), bac: 'dv', so: i + 1, trangThai: x.href ? 'san-sang' : 'dang-soan' }, x));
  const CV_MUC_LUC_THEM = [
    { nhom: 'nguoi-lon', vi: 'Bậc 0–1 cho người lớn', en: 'Levels 0–1 for adults', bai: [].concat(
      NL(0, [
        { chuDiem: 'chao-hoi', vi: 'Xin chào, tôi là…', en: 'Hello, I’m…', href: 'chuong-trinh/cv-b0-01/' },
        { chuDiem: 'chu-cai', vi: 'Sáu thanh và bảng chữ cái', en: 'Six tones and the alphabet', href: 'chuong-trinh/cv-b0-02/' },
        { chuDiem: 'quoc-tich', vi: 'Bạn là người nước nào?', en: 'Where are you from?', href: 'chuong-trinh/cv-b0-03/' },
        { chuDiem: 'nghe-nghiep', vi: 'Tôi không phải là bác sĩ', en: 'I’m not a doctor', href: 'chuong-trinh/cv-b0-04/' },
        { chuDiem: 'con-so', vi: 'Số 0–100, số điện thoại', en: 'Numbers 0–100, phone numbers', href: 'chuong-trinh/cv-b0-05/' },
        { chuDiem: 'le-phep', vi: 'Cảm ơn, xin lỗi, không sao', en: 'Thank you, sorry, no problem', href: 'chuong-trinh/cv-b0-06/' },
        { chuDiem: 'quoc-tich', vi: 'Anh là người Canada à?', en: 'You’re Canadian, right?', href: 'chuong-trinh/cv-b0-07/' },
        { chuDiem: 'thong-tin', vi: 'Đánh vần tên, địa chỉ email', en: 'Spelling names and email addresses', href: 'chuong-trinh/cv-b0-08/' },
        { chuDiem: 'lop-hoc', vi: 'Câu dùng trong lớp học', en: 'Classroom phrases', href: 'chuong-trinh/cv-b0-09/' },
        { chuDiem: 'cong-viec', vi: 'Ôn tập: gặp đồng nghiệp mới', en: 'Review: meeting a new colleague', href: 'chuong-trinh/cv-b0-10/' }
      ]),
      NL(1, [
        { chuDiem: 'mua-ban', vi: 'Tôi muốn mua…', en: 'I’d like to buy…', href: 'chuong-trinh/cv-b1-01/' },
        { chuDiem: 'gia-dinh', vi: 'Gia đình tôi', en: 'My family', href: 'chuong-trinh/cv-b1-02/' },
        { chuDiem: 'nha-o', vi: 'Bạn có… không?', en: 'Do you have…?', href: 'chuong-trinh/cv-b1-03/' },
        { chuDiem: 'di-lai', vi: 'Bao nhiêu tiền? Mấy giờ?', en: 'How much? What time?', href: 'chuong-trinh/cv-b1-04/' },
        { chuDiem: 'an-uong', vi: 'Ở quán cà phê', en: 'At the café', href: 'chuong-trinh/cv-b1-05/' },
        { chuDiem: 'hoi-duong', vi: 'Hỏi đường đơn giản', en: 'Asking the way: the basics', href: 'chuong-trinh/cv-b1-06/' },
        { chuDiem: 'cong-viec', vi: 'Công việc của tôi', en: 'My job', href: 'chuong-trinh/cv-b1-07/' },
        { chuDiem: 'nha-o', vi: 'Nhà tôi', en: 'My home', href: 'chuong-trinh/cv-b1-08/' },
        { chuDiem: 'thoi-gian', vi: 'Ngày, tháng, lịch hẹn', en: 'Dates and appointments', href: 'chuong-trinh/cv-b1-09/' },
        { chuDiem: 'giay-to', vi: 'Điền phiếu đăng ký', en: 'Filling in a form', href: 'chuong-trinh/cv-b1-10/' },
        { chuDiem: 'ru-moi', vi: 'Rủ đi chơi, mời, đề nghị', en: 'Invitations and suggestions', href: 'chuong-trinh/cv-b1-11/' },
        { chuDiem: 'on-tap', vi: 'Ôn tập Bậc 1', en: 'Level 1 review', href: 'chuong-trinh/cv-b1-12/' }
      ])
    ) },
    { nhom: 'doc-viet', vi: 'Đọc – viết cho người đã nói được', en: 'Reading & writing for speakers', bai: DV([
      { chuDiem: 'chu-viet', vi: 'Từ tiếng nói đến chữ viết', en: 'From speaking to writing', href: 'chuong-trinh/dv-01/' },
      { chuDiem: 'gia-dinh', vi: 'Tên người trong nhà', en: 'Family names', href: 'chuong-trinh/dv-02/' },
      { chuDiem: 'chu-viet', vi: 'Sáu thanh trên chữ', en: 'Six tones on the page', href: 'chuong-trinh/dv-03/' },
      { chuDiem: 'mon-an', vi: 'Món ăn ở nhà', en: 'Food at home', href: 'chuong-trinh/dv-04/' },
      { chuDiem: 'gia-dinh', vi: 'Tin nhắn cho ông bà', en: 'A message to grandparents', href: 'chuong-trinh/dv-05/' },
      { chuDiem: 'le-tet', vi: 'Đọc thiệp Tết', en: 'Reading a Tết card', href: 'chuong-trinh/dv-06/' },
      { chuDiem: 'sinh-hoat', vi: 'Kể chuyện cuối tuần', en: 'Telling about the weekend', href: 'chuong-trinh/dv-07/' },
      { chuDiem: 'truyen-ke', vi: 'Đọc truyện ngắn', en: 'Reading a short story', href: 'chuong-trinh/dv-08/' },
      { chuDiem: 'viet-thu', vi: 'Viết thư cho bạn ở Việt Nam', en: 'Writing to a friend in Vietnam', href: 'chuong-trinh/dv-09/' },
      { chuDiem: 'nhat-ky', vi: 'Ôn tập: nhật ký một ngày', en: 'Review: a diary entry', href: 'chuong-trinh/dv-10/' }
    ]) }
  ];
  // Ngữ pháp vui – xếp lại 03-12-2026 (6 điểm mỗi bậc, Bậc 0–5)
  const CV_NGU_PHAP_VUI = [
    { bac: 0, diem: [
      { ma: 'np-b0-la', vi: 'là: Tôi là… / Tôi tên là… / Đây là…', bai: 'cv-b0-01' },
      { ma: 'np-b0-xung-ho', vi: 'Xưng hô theo quan hệ: tôi; anh, chị, em, bạn; ông, bà, cô, chú, bác', bai: 'cv-b0-01' },
      { ma: 'np-b0-a', vi: 'ạ – lễ phép (Chào bà ạ. Dạ, vâng ạ.)', bai: 'cv-b0-01' },
      { ma: 'np-b0-tu-hoi', vi: 'Từ hỏi: gì, ai, đâu, nào', bai: 'cv-b0-03' },
      { ma: 'np-b0-khong-phai', vi: 'không phải (là)', bai: 'cv-b0-04' },
      { ma: 'np-b0-a-hoi-lai', vi: 'à – hỏi lại cho chắc (Anh là người Canada à?)', bai: 'cv-b0-07' }
    ] },
    { bac: 1, diem: [
      { ma: 'np-b1-co-khong', vi: 'có … không? – hỏi có / không', bai: 'cv-b1-03' },
      { ma: 'np-b1-muon-thich-can', vi: 'muốn / thích / cần + động từ', bai: 'cv-b1-01' },
      { ma: 'np-b1-loai-tu', vi: 'Loại từ cơ bản: số + cái / con / quả / quyển / chiếc + danh từ', bai: 'cv-b1-01' },
      { ma: 'np-b1-cua-nay-kia', vi: 'của; này / kia / đó', bai: 'cv-b1-02' },
      { ma: 'np-b1-may-bao-nhieu', vi: 'mấy / bao nhiêu', bai: 'cv-b1-04' },
      { ma: 'np-b1-nhe-di-dung', vi: 'nhé, đi, đừng – rủ, đề nghị, dặn nhẹ', bai: 'cv-b1-11' }
    ] },
    { bac: 2, diem: [
      { ma: 'np-b2-da-dang-se', vi: 'đã / đang / sẽ (đã, sẽ có thể bỏ khi có từ chỉ thời gian)', bai: 'cv-b2-04' },
      { ma: 'np-b2-chua-roi', vi: 'chưa / rồi', bai: 'cv-b2-07' },
      { ma: 'np-b2-so-sanh', vi: 'So sánh: hơn / nhất / bằng', bai: 'cv-b2-02' },
      { ma: 'np-b2-vi-tri', vi: 'ở / trong / trên / dưới', bai: 'cv-b2-06' },
      { ma: 'np-b2-truoc-sau-khi', vi: 'trước khi / sau khi', bai: 'cv-b2-03' },
      { ma: 'np-b2-loai-tu-mo-rong', vi: 'Loại từ và đơn vị mở rộng: chiếc, tờ, đôi, bộ, cân, hộp, bó, bát, ly', on: ['cv-b2-01', 'cv-b2-02'] } // trò riêng chờ CVCEC duyệt
    ] },
    { bac: 3, diem: [
      { ma: 'np-b3-vi-nen', vi: 'vì … nên', bai: 'cv-b3-04' },
      { ma: 'np-b3-neu-thi', vi: 'nếu … thì', bai: 'cv-b3-05' },
      { ma: 'np-b3-tuy-nhung', vi: 'tuy … nhưng', bai: 'cv-b3-09' },
      { ma: 'np-b3-bi-duoc', vi: 'bị / được', bai: 'cv-b3-03' },
      { ma: 'np-b3-ma-loai-tu', vi: 'Mệnh đề với “mà”; ôn loại từ (chiếc đèn mà…)', bai: 'cv-b3-02' },
      { ma: 'np-b3-nhi-chu-u', vi: 'nhỉ, chứ, ư – tình thái thường gặp; ôn đi / đừng / nhé', bai: 'cv-b3-06' }
    ] },
    { bac: 4, diem: [
      { ma: 'np-b4-tinh-thai', vi: 'Tình thái tinh tế cuối câu: mà, cơ, đấy, thôi, kia', bai: 'cv-b4-03' },
      { ma: 'np-b4-cang-cang', vi: 'càng … càng', bai: 'cv-b4-01' },
      { ma: 'np-b4-khong-nhung', vi: 'không những … mà còn', bai: 'cv-b4-02' },
      { ma: 'np-b4-tu-lay', vi: 'Từ láy', bai: 'cv-b4-07' },
      { ma: 'np-b4-gian-tiep', vi: 'Nói gián tiếp (bảo, nói rằng, cho biết)', bai: 'cv-b4-05' },
      { ma: 'np-b4-lien-ket', vi: 'Liên kết đoạn (trước hết, ngoài ra, cuối cùng)', bai: 'cv-b4-06' }
    ] },
    { bac: 5, diem: [
      { ma: 'np-b5-thanh-ngu', vi: 'Thành ngữ trong câu', bai: 'cv-b5-08' },
      { ma: 'np-b5-bi-dong', vi: 'Bị động trang trọng (được xây dựng vào…, do… khởi công)', bai: 'cv-b5-04' },
      { ma: 'np-b5-van-viet', vi: 'Văn viết và văn nói', bai: 'cv-b5-06' },
      { ma: 'np-b5-tu-noi', vi: 'tuy nhiên / do đó / mặt khác', bai: 'cv-b5-03' },
      { ma: 'np-b5-xung-ho-thu', vi: 'Xưng hô trong thư và email', bai: 'cv-b5-01' },
      { ma: 'np-b5-nhan-manh', vi: 'Nhấn mạnh (chính, đến cả)', bai: 'cv-b5-02' }
    ] }
  ];
  root.CV_MUC_LUC = CV_MUC_LUC;
  root.CV_MUC_LUC_THEM = CV_MUC_LUC_THEM;
  root.CV_NGU_PHAP_VUI = CV_NGU_PHAP_VUI;
  if (typeof module !== 'undefined' && module.exports) { module.exports = CV_MUC_LUC; module.exports.THEM = CV_MUC_LUC_THEM; module.exports.NGU_PHAP_VUI = CV_NGU_PHAP_VUI; }
})(typeof window !== 'undefined' ? window : globalThis);
