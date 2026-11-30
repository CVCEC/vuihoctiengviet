/* Mục lục "Chương trình CVCEC" (Bậc 2–5) – Lộ trình 15+ của Vui học tiếng Việt (CVCEC duyệt 30-11-2026).
   Quyển 1 = Bậc 0, Quyển 2 = Bậc 1; từ Bậc 2 đến Bậc 5 là bài do CVCEC tự soạn. Khung chi tiết: CHUONG-TRINH-CVCEC.md.
   Mỗi bài: { ma, bac, so, chuDiem, vi, en, href? (bài đã có), mau? (bài mẫu) }.
   Bậc 3 · Bài 1 là bài "Tết ở nhà em" đã có ở trung-cap/bai-01 (giữ mã tc-b01 và đường dẫn cũ). */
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
      { chuDiem: 'le-tet', vi: 'Trung thu và Rằm tháng Giêng', en: 'Mid-Autumn and the first full moon' },
      { chuDiem: 'truyen-ke', vi: 'Kể lại một truyện cổ tích', en: 'Retelling a folk tale' },
      { chuDiem: 'que-huong', vi: 'Chuyến về quê', en: 'A trip to the countryside' },
      { chuDiem: 'que-huong', vi: 'Đi lại ở Việt Nam', en: 'Travelling around Vietnam' },
      { chuDiem: 'dao-duc', vi: 'Đến chơi nhà người Việt', en: 'Visiting a Vietnamese home' },
      { chuDiem: 'ca-dao-tuc-ngu', vi: 'Ca dao, tục ngữ về gia đình', en: 'Folk verses and proverbs about family' },
      { chuDiem: 'ca-dao-tuc-ngu', vi: 'Thành ngữ trong đời sống', en: 'Idioms in everyday life' },
      { chuDiem: 'dao-duc', vi: 'Theo bạn thì sao?', en: 'What do you think?' },
      { chuDiem: 'tho-ca', vi: 'Đọc thơ, viết thư', en: 'Reading poems, writing letters' }
    ]) },
    { bac: 4, vi: 'Bậc 4 · Trung cấp', en: 'Level 4 · Intermediate', bai: B(4, [
      { chuDiem: 'xa-hoi', vi: 'Môi trường quanh ta', en: 'Our environment' },
      { chuDiem: 'xa-hoi', vi: 'Công nghệ và mạng xã hội', en: 'Technology and social media' },
      { chuDiem: 'xa-hoi', vi: 'Sống giữa hai nền văn hoá', en: 'Living between two cultures' },
      { chuDiem: 'lap-luan', vi: 'Chọn cái nào?', en: 'Which one to choose?' },
      { chuDiem: 'xa-hoi', vi: 'Bản tin ngắn', en: 'Short news reports' },
      { chuDiem: 'lap-luan', vi: 'Thuyết trình ngắn', en: 'A short presentation' },
      { chuDiem: 'xa-hoi', vi: 'Phố phường và làng quê', en: 'Town and village life' },
      { chuDiem: 'xa-hoi', vi: 'Từ Hán-Việt quanh ta', en: 'Sino-Vietnamese words around us' },
      { chuDiem: 'lap-luan', vi: 'Viết bài nêu quan điểm', en: 'Writing an opinion piece' },
      { chuDiem: 'lap-luan', vi: 'Tranh luận lịch sự', en: 'Polite debate' }
    ]) },
    { bac: 5, vi: 'Bậc 5 · Cao cấp', en: 'Level 5 · Advanced', bai: B(5, [
      { chuDiem: 'cong-viec', vi: 'Email trang trọng', en: 'Formal emails' },
      { chuDiem: 'cong-viec', vi: 'Phỏng vấn xin việc', en: 'Job interviews' },
      { chuDiem: 'cong-viec', vi: 'Họp bàn: đồng ý và phản bác', en: 'Meetings: agreeing and disagreeing' },
      { chuDiem: 'lich-su', vi: 'Những mốc lịch sử Việt Nam', en: 'Milestones in Vietnamese history' },
      { chuDiem: 'lich-su', vi: 'Di sản văn hoá', en: 'Cultural heritage' },
      { chuDiem: 'van-hoc', vi: 'Đọc truyện ngắn Việt Nam', en: 'Reading Vietnamese short stories' },
      { chuDiem: 'van-hoc', vi: 'Thơ lục bát', en: 'Lục bát poetry' },
      { chuDiem: 'van-hoc', vi: 'Thành ngữ trong văn chương và báo chí', en: 'Idioms in literature and the press' },
      { chuDiem: 'cong-viec', vi: 'Báo cáo và bài luận', en: 'Reports and essays' },
      { chuDiem: 'lich-su', vi: 'Bàn luận một vấn đề', en: 'Discussing an issue' }
    ]) }
  ];
  root.CV_MUC_LUC = CV_MUC_LUC;
  if (typeof module !== 'undefined' && module.exports) module.exports = CV_MUC_LUC;
})(typeof window !== 'undefined' ? window : globalThis);
