/* Chương trình CVCEC · Bậc 4 · Bài 4 (cv-b4-04) – theo khung CVCEC duyệt 30-11-2026, soạn Đợt G (03-12-2026).
   Chủ điểm: lap-luan (chọn cái nào?). Ngữ pháp vui: ôn không những … mà còn và càng … càng; thêm ưu điểm / nhược điểm, tuy nhiên.
   Mọi câu, ví dụ, trò chơi do CVCEC tự soạn (không chép quảng cáo, không chép sách). Bộ máy: chuong-trinh/cv.js.
   Bậc 4: tiếng Anh chỉ cho hướng dẫn, gợi ý và từ khó (nút EN). Nhiệm vụ: Viết (bài chẵn) – đoạn so sánh 8–12 câu có kết luận.
   Bài tiếp: cv-b4-05. */
const BAI_HOC = {
  ma: 'cv-b4-04', bac: 4, so: 4, chuDiem: 'lap-luan', nutEn: true,
  nhan: { vi: 'Chương trình CVCEC · Bậc 4 · Bài 4', en: 'CVCEC Programme · Level 4 · Lesson 4' },
  ten: 'Chọn cái nào?', tenEn: 'Which one to choose?',
  // đối chiếu B4 · Nói 3, B4 · Viết 2
  mucTieu: { chu: 'Hôm nay tôi học: so sánh các lựa chọn và nêu ưu, nhược điểm.', en: 'Today’s lesson: comparing options and stating their advantages and disadvantages.' },
  kyNang: ['nghe', 'doc', 'viet'],
  mau: {
    hinhDong: ['Căn hộ này', 'không những rẻ', 'mà còn', 'gần chợ.'],
    congThuc: [
      { chu: { vi: 'ưu điểm', en: 'advantage' } },
      { chu: 'nhưng / tuy nhiên', nhan: true },
      { chu: { vi: 'nhược điểm', en: 'disadvantage' } }
    ],
    cau: [
      { chu: 'Căn hộ này không những rẻ mà còn gần chỗ làm.', en: 'This flat is not only cheap but also close to work.' },
      { chu: 'Nhà ở ngoại ô rộng hơn; tuy nhiên, đi làm xa hơn.', en: 'A house in the suburbs is bigger; however, the commute is longer.' },
      { chu: 'Càng ở gần trung tâm, tiền thuê càng đắt.', en: 'The closer to the centre you live, the higher the rent.' }
    ],
    tuMoi: [
      { chu: 'ưu điểm', nhan: { vi: 'điểm tốt', en: 'advantage' }, en: 'ưu điểm = advantage · nhược điểm = disadvantage · tiền thuê = rent · phương án = option · cân nhắc = weigh up' },
      { chu: 'nhược điểm', nhan: { vi: 'điểm chưa tốt', en: 'disadvantage' } },
      { chu: 'tiền thuê', nhan: { vi: 'tiền trả hằng tháng để ở nhà người khác', en: 'rent' } },
      { chu: 'phương án', nhan: { vi: 'một cách lựa chọn', en: 'option' } },
      { chu: 'cân nhắc', nhan: { vi: 'suy nghĩ kỹ trước khi chọn', en: 'weigh up' } }
    ],
    ghiNho: { vi: 'Ôn: “không những A mà còn B” (thêm ưu điểm cùng chiều) · “càng A càng B” (A tăng thì B tăng theo). Nối ưu điểm với nhược điểm bằng “nhưng”, “tuy nhiên”.', en: 'Review: “không những A mà còn B” (an extra point, same direction) · “càng A càng B” (the more A, the more B). Link pros and cons with “nhưng”, “tuy nhiên”.' }
  },
  troChoi: [
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn từ đúng.', en: 'Choose the right word.' },
      luot: [
        { truoc: 'Phòng trọ này không những rộng', sau: 'có cửa sổ lớn.', chon: ['mà còn', 'nhưng', 'càng'], dung: 0,
          goiY: [ null,
            { vi: 'Hai ý cùng tốt, có “không những” ở trước: “mà còn”.', en: 'Two good points after “không những”: use “mà còn”.' },
            { vi: '“càng” đi với “càng”; sau “không những” là “mà còn”.', en: '“càng” pairs with “càng”; after “không những” comes “mà còn”.' }
          ] },
        { truoc: 'Căn hộ đẹp, gần công viên;', sau: ', tiền thuê lại quá đắt.', chon: ['ngoài ra', 'tuy nhiên', 'vì vậy'], dung: 1,
          goiY: [
            { vi: '“ngoài ra” thêm ý cùng chiều; ở đây là ý ngược (nhược điểm): “tuy nhiên”.', en: '“ngoài ra” adds a similar point; here it’s the opposite (a drawback): “tuy nhiên”.' }, null,
            { vi: '“vì vậy” nói kết quả; ở đây là ý ngược: “tuy nhiên”.', en: '“vì vậy” gives a result; here it’s a contrast: “tuy nhiên”.' }
          ] },
        { truoc: 'Nhà càng xa trung tâm, tiền thuê', sau: 'rẻ.', chon: ['rất', 'cũng', 'càng'], dung: 2,
          goiY: [
            { vi: 'Vế trước có “càng”: vế sau cũng cần “càng”.', en: 'The first part has “càng”: the second needs “càng” too.' },
            { vi: 'Vế trước có “càng”: vế sau cũng cần “càng”.', en: 'The first part has “càng”: the second needs “càng” too.' }, null
          ] },
        { truoc: 'Đi xe buýt chậm hơn đi xe máy, nhưng', sau: 'điểm là an toàn và rẻ.', chon: ['nhược', 'ưu', 'khuyết'], dung: 1,
          goiY: [
            { vi: 'Sau “nhưng” là điều tốt của xe buýt: ưu điểm.', en: 'After “nhưng” comes the good side of the bus: an advantage.' }, null,
            { vi: '“khuyết điểm” là điều xấu; an toàn và rẻ là ưu điểm.', en: '“khuyết điểm” is a flaw; safe and cheap are advantages.' }
          ] },
        { truoc: 'Nhược điểm lớn nhất của căn nhà này là', sau: 'chợ và trường học.', chon: ['gần', 'xa', 'cạnh'], dung: 1,
          goiY: [
            { vi: 'Gần chợ là điều tốt; nhược điểm phải là điều chưa tốt.', en: 'Being near the market is good; a drawback must be something bad.' }, null,
            { vi: 'Cạnh chợ là điều tốt; nhược điểm phải là điều chưa tốt.', en: 'Next to the market is good; a drawback must be something bad.' }
          ] },
        { truoc: 'Cân nhắc cả hai phương án, cuối cùng tôi', sau: 'thuê căn hộ gần chỗ làm.', chon: ['bàn bạc', 'quyết định', 'phân vân'], dung: 1,
          goiY: [
            { vi: 'Có “cuối cùng”: đã chọn xong, nên dùng “quyết định”.', en: 'With “cuối cùng”, the choice is made: “quyết định”.' }, null,
            { vi: '“phân vân” là chưa chọn được; câu này đã chọn xong: “quyết định”.', en: '“phân vân” means undecided; here the choice is made: “quyết định”.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: chu, kn (không những + A), mc (mà còn), b (B / phần cuối), a (ý thứ nhất), chu2, b2 (càng + B), ng (nhưng), kl (Vì vậy,), v (động từ)
      luot: [
        { manh: [['Xe đạp', 'chu'], ['không những rẻ', 'kn'], ['mà còn', 'mc'], ['tốt cho sức khoẻ.', 'b']], tron: [2, 0, 3, 1] },
        { manh: [['Nhà', 'chu'], ['càng gần trung tâm,', 'a'], ['giá thuê', 'chu2'], ['càng cao.', 'b2']], tron: [3, 1, 0, 2] },
        { manh: [['Căn hộ A', 'chu'], ['rộng hơn,', 'a'], ['nhưng', 'ng'], ['xa chỗ làm.', 'b']], tron: [1, 3, 2, 0] },
        { manh: [['Tàu hoả', 'chu'], ['không những an toàn', 'kn'], ['mà còn', 'mc'], ['cho ngắm cảnh đẹp.', 'b']], tron: [3, 2, 0, 1] },
        { manh: [['Vé máy bay', 'chu'], ['càng đặt sớm,', 'a'], ['giá', 'chu2'], ['càng rẻ.', 'b2']], tron: [2, 3, 1, 0] },
        { manh: [['Vì vậy,', 'kl'], ['tôi', 'chu'], ['chọn', 'v'], ['căn hộ gần chỗ làm.', 'b']], tron: [3, 1, 0, 2] }
      ],
      goiY: {
        'kl>chu': { vi: 'Câu kết luận mở đầu bằng “Vì vậy,”.', en: 'The conclusion starts with “Vì vậy,”.' },
        'kl>v': { vi: 'Câu kết luận mở đầu bằng “Vì vậy,”.', en: 'The conclusion starts with “Vì vậy,”.' },
        'kl>b': { vi: 'Câu kết luận mở đầu bằng “Vì vậy,”.', en: 'The conclusion starts with “Vì vậy,”.' },
        '>kn': { vi: '“không những + ưu điểm 1” đứng ngay sau chủ ngữ.', en: '“không những + point 1” comes right after the subject.' },
        '>mc': { vi: '“mà còn” đứng trước ưu điểm thứ hai.', en: '“mà còn” comes before the second point.' },
        '>a': { vi: 'Ý thứ nhất đứng ngay sau chủ ngữ.', en: 'The first point comes right after the subject.' },
        '>chu2': { vi: 'Vế thứ hai bắt đầu bằng điều thay đổi theo.', en: 'The second part starts with what changes as a result.' },
        '>b2': { vi: '“càng + B” đứng cuối câu.', en: '“càng + B” goes at the end.' },
        '>ng': { vi: '“nhưng” đứng giữa ưu điểm và nhược điểm.', en: '“nhưng” sits between the advantage and the drawback.' },
        '>v': { vi: 'Động từ “chọn” đứng ngay sau “tôi”.', en: 'The verb “chọn” comes right after “tôi”.' },
        '>b': { vi: 'Phần cuối (điều thêm vào, nhược điểm, thứ được chọn) đứng cuối câu.', en: 'The final part goes at the end.' },
        'chu': { vi: 'Câu bắt đầu bằng thứ được nói đến.', en: 'Start with the thing being discussed.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } },
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe nhu cầu, chọn phương án.', en: 'Listen to the need, pick the option.' },
      luot: [
        { chu: 'Tôi muốn nhà có sân vườn, yên tĩnh, xa một chút cũng được.', tu: 'nhà ngoại ô', dung: 0, tranh: [
          { bieu: '🏡', ten: 'nhà ngoại ô' },
          { bieu: '🏢', ten: 'căn hộ trung tâm', loi: 'nghia', goiY: { vi: 'Nghe lại: “sân vườn, yên tĩnh, xa một chút”.', en: 'Listen again: a garden, quiet, a bit far.' } },
          { bieu: '🛏️', ten: 'phòng trọ', loi: 'nghia', goiY: { vi: 'Nghe lại: “sân vườn, yên tĩnh, xa một chút”.', en: 'Listen again: a garden, quiet, a bit far.' } }
        ] },
        { chu: 'Tôi đi bộ đi làm, nên cần ở ngay khu trung tâm.', tu: 'căn hộ trung tâm', dung: 1, tranh: [
          { bieu: '🏡', ten: 'nhà ngoại ô', loi: 'nghia', goiY: { vi: 'Nghe lại: “ở ngay khu trung tâm”.', en: 'Listen again: right in the centre.' } },
          { bieu: '🏢', ten: 'căn hộ trung tâm' },
          { bieu: '🛏️', ten: 'phòng trọ', loi: 'nghia', goiY: { vi: 'Nghe lại: “ở ngay khu trung tâm”.', en: 'Listen again: right in the centre.' } }
        ] },
        { chu: 'Tôi là sinh viên, chỉ cần chỗ ngủ rẻ, gần trường.', tu: 'phòng trọ', dung: 2, tranh: [
          { bieu: '🏢', ten: 'căn hộ trung tâm', loi: 'nghia', goiY: { vi: 'Nghe lại: “sinh viên, chỗ ngủ rẻ”.', en: 'Listen again: a student, a cheap place to sleep.' } },
          { bieu: '🏡', ten: 'nhà ngoại ô', loi: 'nghia', goiY: { vi: 'Nghe lại: “sinh viên, chỗ ngủ rẻ”.', en: 'Listen again: a student, a cheap place to sleep.' } },
          { bieu: '🛏️', ten: 'phòng trọ' }
        ] },
        { chu: 'Tôi muốn đi nhanh, luồn được vào phố nhỏ, gửi xe dễ.', tu: 'xe máy', dung: 0, tranh: [
          { bieu: '🛵', ten: 'xe máy' },
          { bieu: '🚌', ten: 'xe buýt', loi: 'nghia', goiY: { vi: 'Nghe lại: “luồn vào phố nhỏ, gửi xe”.', en: 'Listen again: weaving into small streets, parking.' } },
          { bieu: '🚗', ten: 'ô tô', loi: 'nghia', goiY: { vi: 'Nghe lại: “luồn vào phố nhỏ, gửi xe dễ”.', en: 'Listen again: weaving into small streets, easy parking.' } }
        ] },
        { chu: 'Rẻ, an toàn, không phải tìm chỗ gửi xe, chỉ hơi chậm thôi.', tu: 'xe buýt', dung: 1, tranh: [
          { bieu: '🛵', ten: 'xe máy', loi: 'nghia', goiY: { vi: 'Nghe lại: “không phải tìm chỗ gửi xe, hơi chậm”.', en: 'Listen again: no parking needed, a bit slow.' } },
          { bieu: '🚌', ten: 'xe buýt' },
          { bieu: '🚗', ten: 'ô tô', loi: 'nghia', goiY: { vi: 'Nghe lại: “không phải tìm chỗ gửi xe, hơi chậm”.', en: 'Listen again: no parking needed, a bit slow.' } }
        ] },
        { chu: 'Nhà tôi năm người, hay về quê, cần chỗ để nhiều đồ.', tu: 'ô tô', dung: 2, tranh: [
          { bieu: '🛵', ten: 'xe máy', loi: 'nghia', goiY: { vi: 'Nghe lại: “năm người, nhiều đồ”.', en: 'Listen again: five people, lots of luggage.' } },
          { bieu: '🚌', ten: 'xe buýt', loi: 'nghia', goiY: { vi: 'Nghe lại: “năm người, nhiều đồ, về quê”.', en: 'Listen again: five people, luggage, trips home.' } },
          { bieu: '🚗', ten: 'ô tô' }
        ] }
      ] }
  ],
  doanNghe: {
    bieu: '🏠', kieu: { vi: 'Hai người bàn bạc', en: 'Two people talking it over' },
    tinhHuong: { vi: 'Kevin và Linh (đồng nghiệp) bàn chọn chỗ thuê nhà. Nghe, ghi ưu – nhược của mỗi chỗ.', en: 'Kevin and Linh (colleagues) discuss where Kevin should rent. Note the pros and cons of each place.' },
    cau: [
      'Kevin: Linh ơi, mình đang phân vân giữa hai chỗ thuê, bạn cho mình ý kiến với.',
      'Linh: Ừ, hai chỗ thế nào?',
      'Kevin: Chỗ thứ nhất là căn hộ nhỏ ở quận Hoàn Kiếm, giá bảy triệu một tháng.',
      'Căn hộ không những gần công ty mà còn gần hồ, sáng nào cũng đi bộ được.',
      'Nhược điểm là phòng hơi chật và phố rất ồn.',
      'Tối thứ bảy, phố đi bộ đông người, ồn đến mười một giờ đêm.',
      'Chỗ thứ hai là nhà riêng ở ngoại thành, rộng gấp đôi, có cả sân nhỏ, mà chỉ năm triệu.',
      'Linh: Nghe hấp dẫn đấy. Nhưng từ đó đến công ty mất bao lâu?',
      'Kevin: Khoảng bốn mươi lăm phút đi xe máy, giờ cao điểm thì hơn một tiếng.',
      'Đường đến đó lại phải qua hai cây cầu hay tắc.',
      'Linh: Thế thì mệt lắm. Đi càng xa càng tốn xăng, lại dễ bị tắc đường.',
      'Mỗi tháng tiết kiệm được hai triệu tiền nhà, nhưng tiền xăng và thời gian cũng không ít đâu.',
      'Kevin: Bạn nói đúng. Nhưng mình thích trồng rau, nuôi mèo.',
      'Linh: Vậy bạn hỏi xem căn hộ có ban công không. Có ban công thì vẫn trồng được vài chậu rau.',
      'Kevin: Ý hay đấy. Cuối tuần này mình sẽ đi xem lại cả hai chỗ rồi mới quyết định.',
      'Linh: Ừ, chọn chỗ ở là chuyện lớn, cứ cân nhắc kỹ, không phải vội đâu.'
    ],
    hoi: [
      { hoi: 'Ưu điểm của căn hộ ở Hoàn Kiếm là gì?', chon: ['Rộng, có sân', 'Gần công ty và gần hồ', 'Rẻ nhất'], dung: 1 },
      { hoi: 'Nhà ở ngoại thành giá bao nhiêu một tháng?', chon: ['Năm triệu', 'Bảy triệu', 'Hai triệu'], dung: 0 },
      { hoi: 'Theo Linh, nhược điểm lớn của nhà ngoại thành là gì?', chon: ['Phòng chật', 'Phố ồn', 'Đi làm xa, tốn xăng, dễ tắc đường'], dung: 2 },
      { hoi: 'Cuối cùng Kevin định làm gì?', chon: ['Thuê căn hộ ngay', 'Đi xem lại cả hai chỗ rồi mới quyết định', 'Thuê nhà ngoại thành'], dung: 1 }
    ]
  },
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [8, 12],
    tinhHuong: { vi: 'Bạn đang chọn giữa hai phương án (ví dụ: thuê nhà ở trung tâm hay ngoại ô; đi làm bằng xe máy hay xe buýt). Viết đoạn 8–12 câu so sánh và kết luận bạn chọn gì.', en: 'You are choosing between two options (e.g. renting in the centre or the suburbs; commuting by motorbike or bus). Write 8–12 sentences comparing them and concluding with your choice.' },
    y: [
      { vi: 'Giới thiệu hai phương án.', en: 'Introduce the two options.' },
      { vi: 'Ưu điểm, nhược điểm của từng phương án.', en: 'The pros and cons of each.' },
      { vi: 'Kết luận: bạn chọn gì, vì sao.', en: 'Conclusion: what you choose and why.' }
    ],
    canDung: [
      { ten: { vi: 'ưu điểm / nhược điểm', en: 'ưu điểm / nhược điểm' }, tu: ['ưu điểm', 'nhược điểm'] },
      { ten: { vi: 'không những … mà còn hoặc càng … càng', en: 'không những … mà còn or càng … càng' }, tu: ['mà còn', 'càng'] },
      { ten: { vi: 'so sánh: hơn / bằng / nhất', en: 'a comparison: hơn / bằng / nhất' }, tu: ['hơn', 'bằng', 'nhất'] },
      { ten: { vi: 'ý ngược: nhưng / tuy nhiên', en: 'a contrast: nhưng / tuy nhiên' }, tu: ['nhưng', 'tuy nhiên'] },
      { ten: { vi: 'kết luận: vì vậy / cuối cùng / tóm lại', en: 'a conclusion: vì vậy / cuối cùng / tóm lại' }, tu: ['vì vậy', 'cuối cùng', 'tóm lại', 'vì thế', 'do đó'] }
    ],
    mau: 'Tôi đang phân vân nên đi làm bằng xe máy hay xe buýt. Xe máy có nhiều ưu điểm. Nó không những nhanh mà còn đi được vào những con phố nhỏ. Tôi có thể đi bất cứ lúc nào, không phải chờ. Tuy nhiên, nhược điểm của xe máy là nguy hiểm hơn, nhất là khi trời mưa. Tiền xăng và tiền gửi xe mỗi tháng cũng khá nhiều. Xe buýt thì chậm hơn và đôi khi rất đông. Nhưng đi xe buýt rẻ, an toàn và tốt cho môi trường. Trên xe, tôi còn có thể đọc sách hoặc nghe bài tiếng Việt. Đường càng tắc, đi xe máy càng mệt. Vì vậy, cuối cùng tôi chọn đi xe buýt vào những ngày thường.'
  },
  qua: {
    bieu: '🛵', ten: 'Xe máy',
    dong: [
      { chu: 'Xe máy là phương tiện quen thuộc nhất của phố phường Việt Nam.', en: 'The motorbike is the most familiar vehicle on Vietnamese streets.' },
      { chu: 'Ngày Tết, xe máy chở cây đào, cây quất len lỏi qua phố nhỏ, du khách nào cũng ngạc nhiên.', en: 'At Tết, motorbikes carry peach-blossom and kumquat trees through narrow streets – every visitor is amazed.' },
      { chu: 'Xe máy không những nhanh mà còn tiện, nhưng nhớ đội mũ bảo hiểm nhé!', en: 'Motorbikes are not only fast but also handy – but remember your helmet!', noi: true }
    ]
  },
  tiep: { href: '../cv-b4-05/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
