/* Chương trình CVCEC · Bậc 2 · Bài 6 (cv-b2-06) – theo khung CVCEC duyệt 30-11-2026.
   Chủ điểm: hoi-duong (hỏi đường). Ngữ pháp vui: ở / trong / trên / dưới.
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép sách). Bộ máy: chuong-trinh/cv.js (khuôn bài mẫu cv-b2-01).
   Chữ { vi, en }: lời hướng dẫn, giải thích (đổi theo VI/EN). Chữ thường: câu chữ bài học, luôn tiếng Việt. */
const BAI_HOC = {
  ma: 'cv-b2-06', bac: 2, so: 6, chuDiem: 'hoi-duong',
  nhan: { vi: 'Chương trình CVCEC · Bậc 2 · Bài 6', en: 'CVCEC Programme · Level 2 · Lesson 6' },
  ten: 'Hỏi đường', tenEn: 'Asking the way',
  mucTieu: { chu: 'Hôm nay tôi học: hỏi đường và nghe lời chỉ đường ngắn.', en: 'Today’s lesson: asking the way and following short directions.' },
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
        ] },
        { chu: 'Con mèo đang ngủ dưới gầm bàn.', tu: 'dưới bàn', dung: 2, tranh: [
          { bieu: '📦', ten: 'trong hộp', loi: 'nghia', goiY: { vi: 'Nghe lại: “trong”, “trên” hay “dưới”?', en: 'Listen again: in, on or under?' } },
          { bieu: '🪑', ten: 'trên ghế', loi: 'nghia', goiY: { vi: 'Nghe lại: “trong”, “trên” hay “dưới”?', en: 'Listen again: in, on or under?' } },
          { bieu: '🐈', ten: 'dưới gầm bàn' }
        ] },
        { chu: 'Bưu điện ở bên phải ngân hàng.', tu: 'bên phải', dung: 0, tranh: [
          { bieu: '➡️', ten: 'bên phải ngân hàng' },
          { bieu: '⬅️', ten: 'bên trái ngân hàng', loi: 'nghia', goiY: { vi: 'Nghe lại: trái hay phải?', en: 'Listen again: left or right?' } },
          { bieu: '↕️', ten: 'đối diện ngân hàng', loi: 'nghia', goiY: { vi: 'Nghe lại từ sau “ở”.', en: 'Listen again for the words after “ở”.' } }
        ] },
        { chu: 'Đi qua cầu, rồi rẽ phải.', tu: 'qua cầu rồi rẽ phải', dung: 1, tranh: [
          { bieu: '🌉⬅️', ten: 'qua cầu rồi rẽ trái', loi: 'nghia', goiY: { vi: 'Nghe lại: trái hay phải?', en: 'Listen again: left or right?' } },
          { bieu: '🌉➡️', ten: 'qua cầu rồi rẽ phải' },
          { bieu: '➡️🌉', ten: 'rẽ phải rồi qua cầu', loi: 'trat-tu', goiY: { vi: 'Nghe lại: việc nào trước?', en: 'Listen again: which comes first?' } }
        ] },
        { chu: 'Quầy thuốc ở trong siêu thị, tầng một.', tu: 'trong siêu thị', dung: 0, tranh: [
          { bieu: '🏬', ten: 'trong siêu thị' },
          { bieu: '🏥', ten: 'trong bệnh viện', loi: 'nghia', goiY: { vi: 'Nghe lại chỗ sau “trong”.', en: 'Listen again for the place after “trong”.' } },
          { bieu: '🅿️', ten: 'dưới tầng hầm', loi: 'nghia', goiY: { vi: 'Nghe lại: “trong”, không phải “dưới”.', en: 'Listen again: “trong” (in), not “dưới” (under).' } }
        ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'ngu-phap',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: xl (Xin lỗi), hoi (cho tôi hỏi), noi (nơi cần tìm), gt (ở…), gt2 (trong/trên/dưới), cho (chỗ)
      luot: [
        { manh: [['Xin lỗi,', 'xl'], ['cho tôi hỏi', 'hoi'], ['bệnh viện', 'noi'], ['ở đâu ạ?', 'gt']], tron: [2, 0, 3, 1] },
        { manh: [['Hiệu thuốc', 'noi'], ['ở', 'gt'], ['trong', 'gt2'], ['chợ.', 'cho']], tron: [3, 1, 0, 2] },
        { manh: [['Cây ATM', 'noi'], ['ở', 'gt'], ['dưới', 'gt2'], ['chân toà nhà.', 'cho']], tron: [2, 3, 0, 1] },
        { manh: [['Xin lỗi,', 'xl'], ['cho tôi hỏi', 'hoi'], ['ga tàu', 'noi'], ['ở đâu ạ?', 'gt']], tron: [3, 2, 0, 1] },
        { manh: [['Nhà vệ sinh', 'noi'], ['ở', 'gt'], ['trên', 'gt2'], ['tầng hai.', 'cho']], tron: [2, 0, 3, 1] },
        { manh: [['Quán phở', 'noi'], ['ở', 'gt'], ['trong', 'gt2'], ['ngõ nhỏ này.', 'cho']], tron: [3, 2, 1, 0] },
        { manh: [['Trạm xe buýt', 'noi'], ['ở', 'gt'], ['dưới', 'gt2'], ['chân cầu.', 'cho']], tron: [1, 3, 0, 2] }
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
          ] },
        { truoc: 'Sách của anh ở', sau: 'bàn, cạnh cái máy tính.', chon: ['dưới', 'trong', 'trên'], dung: 2,
          goiY: [
            { vi: 'Máy tính để trên bàn, sách nằm cạnh nó.', en: 'The computer is on the desk; the book is next to it.' },
            { vi: 'Máy tính để trên bàn, sách nằm cạnh nó.', en: 'The computer is on the desk; the book is next to it.' }, null
          ] },
        { truoc: 'Trời lạnh, bọn trẻ chơi', sau: 'nhà, không ra ngoài.', chon: ['trên', 'trong', 'dưới'], dung: 1,
          goiY: [
            { vi: '“Không ra ngoài”: chơi bên trong.', en: '“Not going out”: they play inside.' }, null,
            { vi: '“Không ra ngoài”: chơi bên trong.', en: '“Not going out”: they play inside.' }
          ] },
        { truoc: 'Nhà hàng ở', sau: 'tầng năm, chị đi thang máy lên nhé.', chon: ['dưới', 'trên', 'trong'], dung: 1,
          goiY: [
            { vi: '“Đi thang máy lên”: ở phía trên.', en: '“Take the lift up”: it’s upstairs.' }, null,
            { vi: 'Nói tầng nhà: dùng “trên tầng…”.', en: 'For a floor, say “trên tầng…”.' }
          ] },
        { truoc: '– Cho tôi hỏi, quầy đổi tiền', sau: 'tầng mấy ạ? – Ở tầng một, gần cửa ra.', chon: ['trong', 'ở', 'dưới'], dung: 1,
          goiY: [
            { vi: 'Hỏi chỗ: “… ở tầng mấy?”', en: 'To ask where: “… ở tầng mấy?”' }, null,
            { vi: 'Hỏi chỗ: “… ở tầng mấy?”', en: 'To ask where: “… ở tầng mấy?”' }
          ] }
      ] }
  ],
  // Đợt C: đoạn nghe (tính vào Nghe) và nhiệm vụ viết (lời chỉ đường, máy chấm hình thức)
  doanNghe: {
    bieu: '🧭', kieu: { vi: 'Lời chỉ đường', en: 'Directions' },
    tinhHuong: { vi: 'Bạn hỏi đường đến bưu điện. Một cô bán hàng chỉ đường cho bạn.', en: 'You ask the way to the post office. A shopkeeper gives you directions.' },
    cau: [
      'Bưu điện à? Cũng gần đây thôi, cháu đi bộ khoảng mười phút.',
      'Cháu đi thẳng đường này, qua hai ngã tư.',
      'Đến ngã tư thứ ba, có một ngân hàng lớn ở góc đường, cháu rẽ phải.',
      'Đi thêm khoảng một trăm mét, cháu sẽ thấy một cái chợ ở bên trái.',
      'Bưu điện ở ngay đối diện chợ, bên tay phải, cạnh hiệu thuốc.',
      'Quầy gửi thư ở trong toà nhà, tầng một.',
      'Nếu cháu muốn gửi hàng to thì lên trên tầng hai.',
      'Xe máy thì để ở dưới tầng hầm, vào bằng cửa sau.',
      'Bây giờ là giờ nghỉ trưa, mười lăm phút nữa bưu điện mới mở cửa.',
      'Nếu cháu đi xe buýt thì xuống ở bến trước cửa chợ.',
      'Không có gì, cháu đi cẩn thận nhé!'
    ],
    hoi: [
      { hoi: 'Đến ngã tư thứ ba thì đi thế nào?', en: 'What do you do at the third crossroads?', chon: ['Rẽ trái', 'Rẽ phải', 'Đi thẳng'], dung: 1 },
      { hoi: 'Bưu điện ở đâu?', en: 'Where is the post office?', chon: ['Đối diện chợ, cạnh hiệu thuốc', 'Trong chợ', 'Cạnh ngân hàng'], dung: 0 },
      { hoi: 'Muốn gửi hàng to thì đi đâu?', en: 'Where do you go to send a large parcel?', chon: ['Tầng một', 'Tầng hai', 'Tầng hầm'], dung: 1 },
      { hoi: 'Xe máy để ở đâu?', en: 'Where do you leave a motorbike?', chon: ['Trước cửa chính', 'Dưới tầng hầm', 'Trong chợ'], dung: 1 }
    ]
  },
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [3, 5],
    tinhHuong: { vi: 'Một người bạn sắp đến nhà bạn lần đầu. Viết lời chỉ đường từ một nơi gần nhà (ga, chợ, trường…) đến nhà bạn.', en: 'A friend is visiting your home for the first time. Write directions from a nearby place (station, market, school…) to your home.' },
    y: [
      { vi: 'Bắt đầu từ đâu.', en: 'Where to start.' },
      { vi: 'Đi thẳng, rẽ trái / rẽ phải.', en: 'Go straight, turn left / right.' },
      { vi: 'Nhà bạn ở đâu: ở / trong / trên / dưới, tầng mấy.', en: 'Where your home is: ở / trong / trên / dưới, which floor.' }
    ],
    canDung: [
      { ten: { vi: 'đi thẳng / rẽ (miền Nam: quẹo)', en: 'đi thẳng / rẽ (South: quẹo)' }, tu: ['đi thẳng', 'rẽ', 'quẹo'] },
      { ten: { vi: 'trái / phải', en: 'trái / phải (left / right)' }, tu: ['trái', 'phải'] },
      { ten: { vi: 'ở / trong / trên / dưới', en: 'ở / trong / trên / dưới' }, tu: ['ở', 'trong', 'trên', 'dưới'] }
    ],
    mau: 'Từ ga tàu, bạn đi thẳng khoảng năm phút.\nĐến ngã tư có quán cà phê thì rẽ trái.\nNhà mình ở trong ngõ số 12, bên tay phải.\nMình ở trên tầng ba, căn hộ 302.'
  },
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
