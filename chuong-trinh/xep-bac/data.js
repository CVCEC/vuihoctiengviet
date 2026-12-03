/* Bài xếp bậc (gợi ý bậc bắt đầu) – Đợt D, CVCEC duyệt theo bình duyệt chuyên môn 03-12-2026.
   18 câu ngắn, 5–8 phút, tăng dần từ Bậc 0 đến Bậc 3; mỗi bậc có câu NGHE (nghe – chọn tranh) và câu ĐỌC
   (đọc – chọn nghĩa, hoặc điền từ). Chấm: chuong-trinh/xep-bac/xep-bac.js (XB.cham).
   Câu hỏi: { bac, kn: 'nghe' | 'doc', loai: 'nghe-tranh' | 'doc-nghia' | 'dien-tu', ... , dung }
     nghe-tranh: chu (câu đọc thành tiếng, không hiện chữ trước khi trả lời), chon: [{ bieu, en }]
     doc-nghia:  chu (câu hiện để đọc, không có loa), chon: [{ bieu, en }] – ở English hiện thêm chữ tiếng Anh dưới tranh
     dien-tu:    truoc, sau, chon: [từ tiếng Việt]
   Mọi câu do CVCEC tự soạn. Câu nghe đưa vào giong-ai/can-doc.tsv (tools/thieu_tieng.js). */
const XEP_BAC = {
  ma: 'xep-bac',
  nguong: { 0: 4, 1: 4, 2: 3, 3: 3 },  // số câu đúng tối thiểu để "qua" từng bậc (B0 5 câu, B1 5 câu, B2 4 câu, B3 4 câu)
  dv: { ngheToiThieu: 0.7, docToiDa: 0.5, chenhToiThieu: 0.3 }, // nghe tốt mà đọc yếu → gợi ý tuyến Đọc – viết
  cau: [
    // ---------- Bậc 0 ----------
    { bac: 0, kn: 'nghe', loai: 'nghe-tranh', chu: 'Ba.', dung: 1, chon: [
      { bieu: '2️⃣', en: 'two' }, { bieu: '3️⃣', en: 'three' }, { bieu: '7️⃣', en: 'seven' }] },
    { bac: 0, kn: 'nghe', loai: 'nghe-tranh', chu: 'Đây là con mèo.', dung: 2, chon: [
      { bieu: '🐕', en: 'a dog' }, { bieu: '🐟', en: 'a fish' }, { bieu: '🐈', en: 'a cat' }] },
    { bac: 0, kn: 'doc', loai: 'doc-nghia', chu: 'cà phê', dung: 0, chon: [
      { bieu: '☕', en: 'coffee' }, { bieu: '🍵', en: 'tea' }, { bieu: '🥛', en: 'milk' }] },
    { bac: 0, kn: 'nghe', loai: 'nghe-tranh', chu: 'Tôi là bác sĩ.', dung: 0, chon: [
      { bieu: '🧑‍⚕️', en: 'a doctor' }, { bieu: '🧑‍🏫', en: 'a teacher' }, { bieu: '🧑‍🍳', en: 'a cook' }] },
    { bac: 0, kn: 'doc', loai: 'dien-tu', truoc: 'Tôi', sau: 'người Canada.', chon: ['là', 'có', 'ở'], dung: 0 },
    // ---------- Bậc 1 ----------
    { bac: 1, kn: 'nghe', loai: 'nghe-tranh', chu: 'Tôi muốn mua hai quả táo.', dung: 1, chon: [
      { bieu: '🍎🍎🍎', en: 'three apples' }, { bieu: '🍎🍎', en: 'two apples' }, { bieu: '🍊🍊', en: 'two oranges' }] },
    { bac: 1, kn: 'doc', loai: 'doc-nghia', chu: 'Cái áo này bao nhiêu tiền?', dung: 2, chon: [
      { bieu: '👕📏', en: 'What size is this shirt?' }, { bieu: '👕🎨', en: 'What colour is this shirt?' }, { bieu: '👕💰', en: 'How much is this shirt?' }] },
    { bac: 1, kn: 'nghe', loai: 'nghe-tranh', chu: 'Bây giờ là bảy giờ sáng.', dung: 0, chon: [
      { bieu: '🕖 ☀️', en: '7 in the morning' }, { bieu: '🕗 ☀️', en: '8 in the morning' }, { bieu: '🕖 🌙', en: '7 in the evening' }] },
    { bac: 1, kn: 'doc', loai: 'dien-tu', truoc: 'Nhà tôi có hai', sau: 'mèo.', chon: ['cái', 'con', 'quả'], dung: 1 },
    { bac: 1, kn: 'nghe', loai: 'nghe-tranh', chu: 'Chị ấy không thích uống cà phê.', dung: 2, chon: [
      { bieu: '☕ 👍', en: 'She likes coffee.' }, { bieu: '🍵 🚫', en: 'She doesn’t like tea.' }, { bieu: '☕ 🚫', en: 'She doesn’t like coffee.' }] },
    // ---------- Bậc 2 ----------
    { bac: 2, kn: 'nghe', loai: 'nghe-tranh', chu: 'Hôm qua trời mưa to nên tôi ở nhà.', dung: 0, chon: [
      { bieu: '🌧️ 🏠', en: 'Rain – stayed home' }, { bieu: '☀️ 🏖️', en: 'Sun – went to the beach' }, { bieu: '🌧️ 🚗', en: 'Rain – went out by car' }] },
    { bac: 2, kn: 'doc', loai: 'dien-tu', truoc: 'Mùa đông, Hà Nội lạnh', sau: 'Thành phố Hồ Chí Minh.', chon: ['nhất', 'hơn', 'rất'], dung: 1 },
    { bac: 2, kn: 'nghe', loai: 'nghe-tranh', chu: 'Anh đi thẳng, đến ngã tư thì rẽ trái.', dung: 1, chon: [
      { bieu: '⬆️ ➡️', en: 'Straight on, then right' }, { bieu: '⬆️ ⬅️', en: 'Straight on, then left' }, { bieu: '⬅️ ⬆️', en: 'Left, then straight on' }] },
    { bac: 2, kn: 'doc', loai: 'doc-nghia', chu: 'Tôi chưa ăn sáng.', dung: 2, chon: [
      { bieu: '🍳 ✅', en: 'I’ve already had breakfast.' }, { bieu: '🍳 ⏳', en: 'I’m having breakfast now.' }, { bieu: '🍳 ❌', en: 'I haven’t had breakfast yet.' }] },
    // ---------- Bậc 3 ----------
    { bac: 3, kn: 'nghe', loai: 'nghe-tranh', chu: 'Tuy trời rất lạnh nhưng anh ấy vẫn đi bơi.', dung: 0, chon: [
      { bieu: '🥶 🏊', en: 'Cold, but he went swimming' }, { bieu: '🥶 🏠', en: 'Cold, so he stayed home' }, { bieu: '☀️ 🏊', en: 'Hot, so he went swimming' }] },
    { bac: 3, kn: 'doc', loai: 'dien-tu', truoc: 'Vì đường tắc', sau: 'tôi đến muộn.', chon: ['nhưng', 'thì', 'nên'], dung: 2 },
    { bac: 3, kn: 'nghe', loai: 'nghe-tranh', chu: 'Nếu ngày mai trời đẹp thì chúng tôi sẽ đi cắm trại.', dung: 1, chon: [
      { bieu: '🌧️ → ⛺', en: 'If it rains → camping' }, { bieu: '☀️ → ⛺', en: 'If it’s fine → camping' }, { bieu: '☀️ → 🏠', en: 'If it’s fine → stay home' }] },
    { bac: 3, kn: 'doc', loai: 'dien-tu', truoc: 'Bạn ấy học chăm nên', sau: 'cô giáo khen.', chon: ['được', 'bị', 'cho'], dung: 0 }
  ]
};
if (typeof module !== 'undefined' && module.exports) module.exports = XEP_BAC;
