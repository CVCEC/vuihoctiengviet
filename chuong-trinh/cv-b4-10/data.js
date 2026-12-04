/* Chương trình CVCEC · Bậc 4 · Bài 10 (cv-b4-10) – theo khung CVCEC duyệt 30-11-2026, soạn Đợt G (03-12-2026).
   Chủ điểm: lap-luan (tranh luận lịch sự) · ôn tập Bậc 4. Ngữ pháp vui: ôn tổng hợp 6 điểm Bậc 4
   (tình thái cuối câu, càng… càng, không những… mà còn, từ láy, nói gián tiếp, liên kết đoạn).
   Mọi câu, buổi họp tổ dân phố (tên giả) do CVCEC tự soạn. Bộ máy: chuong-trinh/cv.js.
   Bậc 4: tiếng Anh chỉ cho hướng dẫn, gợi ý và từ khó (nút EN).
   Nhiệm vụ: Viết – đoạn tổng kết hai ý kiến, 8–12 câu. Bài tiếp: cv-b5-01. */
const BAI_HOC = {
  ma: 'cv-b4-10', bac: 4, so: 10, chuDiem: 'lap-luan', nutEn: true,
  nhan: { vi: 'Chương trình CVCEC · Bậc 4 · Bài 10 · Ôn tập', en: 'CVCEC Programme · Level 4 · Lesson 10 · Review' },
  ten: 'Tranh luận lịch sự', tenEn: 'Polite debate',
  // đối chiếu B4 · Nói 1, B4 · Nói 3
  mucTieu: { chu: 'Hôm nay tôi học: trao đổi trôi chảy, đồng ý hoặc phản đối một cách lịch sự.', en: 'Today’s lesson: discussing fluently and agreeing or disagreeing politely.' },
  kyNang: ['nghe', 'doc', 'viet'],
  mau: {
    hinhDong: ['Tôi đồng ý…', 'Tôi hiểu, nhưng…', 'Hay là…', 'Như vậy…'],
    noi: '→',
    congThuc: [
      { chu: { vi: 'ghi nhận ý người khác', en: 'acknowledge' } },
      { chu: '+' },
      { chu: 'nhưng / tuy nhiên', nhan: true },
      { chu: '+' },
      { chu: { vi: 'ý của mình + lí do', en: 'your view + reason' } }
    ],
    cau: [
      { chu: 'Tôi hoàn toàn đồng ý với chị Hằng.', en: 'Agreeing: “I completely agree with Hằng.”' },
      { chu: 'Tôi hiểu ý anh, nhưng tôi e là bãi đỗ xe sẽ làm khu phố ồn hơn.', en: 'Disagreeing politely: acknowledge first, then “nhưng tôi e là…” (but I’m afraid…).' },
      { chu: 'Hay là chúng ta chia đôi khu đất, được không ạ?', en: 'Proposing a compromise: “Hay là…, được không ạ?”' }
    ],
    tuMoi: [
      { chu: 'tranh luận', nhan: { vi: 'trao đổi các ý kiến khác nhau', en: 'debate' }, en: 'tranh luận = debate · ý kiến = opinion · phản đối = object · thoả thuận = agreement · biên bản = minutes (of a meeting) · tổng kết = sum up' },
      { chu: 'phản đối', nhan: { vi: 'không đồng ý', en: 'object, disagree' } },
      { chu: 'thoả thuận', nhan: { vi: 'cùng đồng ý một cách làm', en: 'agreement' } },
      { chu: 'biên bản', nhan: { vi: 'bản ghi lại nội dung cuộc họp', en: 'minutes' } },
      { chu: 'tổng kết', nhan: { vi: 'nói lại các ý chính khi kết thúc', en: 'sum up' } }
    ],
    ghiNho: { vi: 'Đồng ý: Tôi hoàn toàn đồng ý… / Ý anh rất hay. Phản đối lịch sự: Tôi hiểu ý chị, nhưng… / Tôi e là… / Tôi nghĩ hơi khác một chút. Đề xuất: Hay là…? / Sao chúng ta không…? Tóm ý người khác: Anh Quân cho rằng… còn chị Hằng thì muốn… Tránh “Anh sai rồi!”, “Không đúng!”.', en: 'Agree: Tôi hoàn toàn đồng ý… / Ý anh rất hay. Disagree politely: Tôi hiểu ý chị, nhưng… / Tôi e là… / Tôi nghĩ hơi khác một chút. Propose: Hay là…? / Sao chúng ta không…? Report others: Anh Quân cho rằng… còn chị Hằng thì muốn… Avoid “Anh sai rồi!”, “Không đúng!”.' }
  },
  troChoi: [
    { ma: 'dien-tu', loai: 'dien-tu', soTay: 'dien-tu', mang: 'ngu-phap',
      lenh: { vi: 'Chọn cách nói phù hợp.', en: 'Choose the best expression.' },
      luot: [
        { truoc: 'Tôi hiểu ý anh,', sau: 'tôi e là bãi đỗ xe sẽ làm khu phố ồn hơn.', chon: ['nhưng', 'vì vậy', 'chẳng hạn'], dung: 0,
          goiY: [ null,
            { vi: 'Ghi nhận rồi nói ý khác: “nhưng”.', en: 'Acknowledge, then disagree: “nhưng”.' },
            { vi: 'Ghi nhận rồi nói ý khác: “nhưng”.', en: 'Acknowledge, then disagree: “nhưng”.' }
          ] },
        { truoc: 'Khu phố', sau: 'đông người, chỗ đỗ xe càng thiếu.', chon: ['không những', 'càng', 'tuy'], dung: 1,
          goiY: [
            { vi: 'Cuối câu có “càng thiếu”, nên đầu là “càng”.', en: 'The second half has “càng thiếu”, so use “càng”.' }, null,
            { vi: 'Cặp đi với nhau: “càng… càng…”.', en: 'The pair is “càng… càng…”.' }
          ] },
        { truoc: 'Vườn hoa không những đẹp', sau: 'là chỗ cho trẻ em chơi.', chon: ['mà còn', 'nhưng', 'càng'], dung: 0,
          goiY: [ null,
            { vi: 'Đi với “không những” là “mà còn”.', en: '“không những” pairs with “mà còn”.' },
            { vi: 'Đi với “không những” là “mà còn”.', en: '“không những” pairs with “mà còn”.' }
          ] },
        { truoc: 'Trong cuộc họp, anh Quân', sau: 'khu phố cần thêm chỗ đỗ xe.', chon: ['cho rằng', 'hỏi', 'tóm lại'], dung: 0,
          goiY: [ null,
            { vi: 'Đây là ý kiến, không phải câu hỏi: “cho rằng”.', en: 'This is an opinion, not a question: “cho rằng”.' },
            { vi: '“tóm lại” không đi sau chủ ngữ; kể lại ý kiến: “cho rằng”.', en: '“tóm lại” doesn’t follow a subject; report the view: “cho rằng”.' }
          ] },
        { truoc: 'Bác đã nói rồi', sau: ', khu đất này để trống lâu quá rồi.', chon: ['mà', 'à', 'nhé'], dung: 0,
          goiY: [ null,
            { vi: '“mà” cuối câu: nhấn mạnh điều mình đã nói, người nghe nên biết.', en: 'Final “mà” stresses something already said or obvious.' },
            { vi: '“nhé” là rủ rê, dặn dò; ở đây nhấn mạnh: “mà”.', en: '“nhé” is for suggestions; here it stresses: “mà”.' }
          ] },
        { truoc: 'Tôi đã trình bày ý của mình.', sau: ', tôi xin cảm ơn mọi người đã lắng nghe.', chon: ['Cuối cùng', 'Trước hết', 'Chẳng hạn'], dung: 0,
          goiY: [ null,
            { vi: 'Đây là câu khép lại: “Cuối cùng”.', en: 'This closes your turn: “Cuối cùng”.' },
            { vi: 'Đây là câu khép lại, không phải ví dụ: “Cuối cùng”.', en: 'This closes your turn, it isn’t an example: “Cuối cùng”.' }
          ] }
      ] },
    { ma: 'xep-cau', loai: 'xep-cau', soTay: 'xep-cau', mang: 'viet',
      lenh: { vi: 'Chạm từ theo đúng thứ tự.', en: 'Tap the words in order.' },
      // vai: gn (ghi nhận), nn (nhưng / tuy nhiên), y (ý của mình), bo
      luot: [
        { manh: [['Tôi hiểu ý chị,', 'gn'], ['nhưng', 'nn'], ['tôi nghĩ', 'y'], ['hơi khác một chút.', 'bo']], tron: [2, 0, 3, 1] },
        { manh: [['Ý anh rất hay,', 'gn'], ['tuy nhiên', 'nn'], ['chúng ta', 'y'], ['cần tính chi phí.', 'bo']], tron: [3, 1, 0, 2] },
        { manh: [['Hay là', 'gn'], ['chúng ta', 'y'], ['chia đôi khu đất,', 'bo'], ['được không ạ?', 'cuoi']], tron: [1, 3, 2, 0] },
        { manh: [['Anh Quân', 'gn'], ['cho rằng', 'nn'], ['khu phố', 'y'], ['cần chỗ đỗ xe.', 'bo']], tron: [3, 2, 0, 1] },
        { manh: [['Tôi', 'gn'], ['hoàn toàn', 'nn'], ['đồng ý', 'y'], ['với bác Tư.', 'bo']], tron: [2, 3, 1, 0] },
        { manh: [['Như vậy,', 'gn'], ['cả hai bên', 'nn'], ['đều có', 'y'], ['lí do hợp lí.', 'bo']], tron: [2, 0, 3, 1] }
      ],
      goiY: {
        'gn>nn': { vi: 'Câu bắt đầu bằng phần ghi nhận hoặc chủ ngữ.', en: 'Start with the acknowledgement or the subject.' },
        'gn>y': { vi: 'Câu bắt đầu bằng phần ghi nhận hoặc chủ ngữ.', en: 'Start with the acknowledgement or the subject.' },
        'gn>bo': { vi: 'Câu bắt đầu bằng phần ghi nhận hoặc chủ ngữ.', en: 'Start with the acknowledgement or the subject.' },
        '>nn': { vi: 'Xem lại: từ nối hoặc động từ đứng ở giữa câu.', en: 'Check: the linking word or verb goes in the middle.' },
        '>y': { vi: 'Tiếp theo là ý của người nói.', en: 'Next comes the speaker’s point.' },
        '>bo': { vi: 'Phần bổ sung đứng cuối câu.', en: 'The rest goes at the end.' },
        '>cuoi': { vi: '“được không ạ?” đứng cuối câu đề xuất.', en: '“được không ạ?” ends the proposal.' },
        'khac': { vi: 'Xem lại thứ tự từ.', en: 'Check the word order.' }
      } },
    { ma: 'chon-tranh', loai: 'chon-tranh', soTay: 'cham-tranh', mang: 'nghe-hieu',
      lenh: { vi: 'Nghe câu, chọn thái độ.', en: 'Listen, pick the attitude.' },
      luot: [
        { chu: 'Tôi hoàn toàn đồng ý với ý kiến của chị.', tu: 'đồng ý', dung: 0, tranh: [
          { bieu: '👍', ten: 'đồng ý' },
          { bieu: '🙏', ten: 'phản đối lịch sự', loi: 'nghia', goiY: { vi: '“hoàn toàn đồng ý”: đồng ý.', en: '“completely agree”: agreeing.' } },
          { bieu: '💡', ten: 'đề xuất', loi: 'nghia', goiY: { vi: '“hoàn toàn đồng ý”: đồng ý.', en: '“completely agree”: agreeing.' } }
        ] },
        { chu: 'Tôi hiểu ý anh, nhưng tôi e là cách này hơi tốn kém.', tu: 'phản đối lịch sự', dung: 1, tranh: [
          { bieu: '👍', ten: 'đồng ý', loi: 'nghia', goiY: { vi: '“Tôi hiểu… nhưng tôi e là…”: phản đối nhẹ nhàng.', en: '“I understand… but I’m afraid…”: polite disagreement.' } },
          { bieu: '🙏', ten: 'phản đối lịch sự' },
          { bieu: '📝', ten: 'tóm ý', loi: 'nghia', goiY: { vi: '“Tôi hiểu… nhưng tôi e là…”: phản đối nhẹ nhàng.', en: '“I understand… but I’m afraid…”: polite disagreement.' } }
        ] },
        { chu: 'Hay là mình làm thử ba tháng rồi họp lại?', tu: 'đề xuất', dung: 2, tranh: [
          { bieu: '🙏', ten: 'phản đối lịch sự', loi: 'nghia', goiY: { vi: '“Hay là…?”: đưa ra đề xuất.', en: '“How about…?”: a proposal.' } },
          { bieu: '😠', ten: 'phản đối gay gắt', loi: 'nghia', goiY: { vi: '“Hay là…?”: đưa ra đề xuất.', en: '“How about…?”: a proposal.' } },
          { bieu: '💡', ten: 'đề xuất' }
        ] },
        { chu: 'Như vậy, anh Quân muốn bãi đỗ xe, còn chị Hằng muốn vườn hoa.', tu: 'tóm ý', dung: 0, tranh: [
          { bieu: '📝', ten: 'tóm ý' },
          { bieu: '👍', ten: 'đồng ý', loi: 'nghia', goiY: { vi: '“Như vậy, A muốn…, còn B muốn…”: tóm ý hai bên.', en: '“So, A wants…, while B wants…”: summing up.' } },
          { bieu: '💡', ten: 'đề xuất', loi: 'nghia', goiY: { vi: '“Như vậy, A muốn…, còn B muốn…”: tóm ý hai bên.', en: '“So, A wants…, while B wants…”: summing up.' } }
        ] },
        { chu: 'Không đúng! Anh nói sai hoàn toàn!', tu: 'phản đối gay gắt', dung: 1, tranh: [
          { bieu: '🙏', ten: 'phản đối lịch sự', loi: 'nghia', goiY: { vi: '“Không đúng! Anh nói sai!”: gay gắt, không lịch sự.', en: '“Wrong! You’re totally wrong!”: harsh, not polite.' } },
          { bieu: '😠', ten: 'phản đối gay gắt' },
          { bieu: '📝', ten: 'tóm ý', loi: 'nghia', goiY: { vi: '“Không đúng! Anh nói sai!”: gay gắt, không lịch sự.', en: '“Wrong! You’re totally wrong!”: harsh, not polite.' } }
        ] },
        { chu: 'Tôi nghĩ hơi khác một chút, nếu mọi người cho phép.', tu: 'phản đối lịch sự', dung: 2, tranh: [
          { bieu: '😠', ten: 'phản đối gay gắt', loi: 'nghia', goiY: { vi: '“Tôi nghĩ hơi khác một chút”: phản đối rất nhẹ nhàng.', en: '“I see it a little differently”: very polite disagreement.' } },
          { bieu: '👍', ten: 'đồng ý', loi: 'nghia', goiY: { vi: '“Tôi nghĩ hơi khác một chút”: phản đối rất nhẹ nhàng.', en: '“I see it a little differently”: very polite disagreement.' } },
          { bieu: '🙏', ten: 'phản đối lịch sự' }
        ] }
      ] }
  ],
  doanNghe: {
    bieu: '🏘️', kieu: { vi: 'Cuộc họp tổ dân phố', en: 'Residents’ meeting' },
    tinhHuong: { vi: 'Tổ dân phố họp bàn nên dùng khu đất trống đầu ngõ để làm gì. Chú ý cách mọi người đồng ý, phản đối và từ cuối câu.', en: 'The residents’ group meets to decide what to do with the empty lot at the end of the lane. Notice how people agree, disagree, and the sentence-final words.' },
    cau: [
      'Tổ trưởng: Kính thưa bà con, hôm nay chúng ta bàn xem nên dùng khu đất trống đầu ngõ vào việc gì. Mời anh Quân.',
      'Anh Quân: Theo tôi, nên làm bãi đỗ xe. Ngõ mình càng ngày càng nhiều ô tô, tối nào cũng đỗ kín hai bên đường.',
      'Xe cứu thương, xe cứu hoả mà cần vào thì rất khó đấy.',
      'Chị Hằng: Tôi hiểu ý anh Quân, nhưng tôi nghĩ hơi khác một chút.',
      'Khu phố mình không có một chỗ nào cho trẻ con chơi cả.',
      'Một vườn hoa nhỏ không những làm ngõ xanh hơn mà còn là nơi các cụ tập thể dục buổi sáng.',
      'Anh Quân: Vườn hoa thì đẹp thật, tuy nhiên ai sẽ trông nom, tưới cây hằng ngày?',
      'Chị Hằng: Các gia đình có thể thay nhau chăm sóc mà. Tôi xin đăng ký đầu tiên.',
      'Bác Tư: Bác nghe hai cháu nói đều có lí cả. Khu đất cũng khá rộng cơ.',
      'Hay là chia đôi: một nửa làm chỗ đỗ xe, một nửa trồng cây và đặt vài chiếc ghế đá, được không?',
      'Anh Quân: Ý bác rất hay. Tôi đồng ý thử như vậy.',
      'Chị Hằng: Tôi cũng đồng ý. Nhưng nhớ để lối đi an toàn cho trẻ con nhé.',
      'Tổ trưởng: Như vậy, chúng ta thống nhất chia đôi khu đất. Tôi sẽ ghi vào biên bản và báo lên phường.'
    ],
    hoi: [
      { hoi: 'Anh Quân muốn dùng khu đất để làm gì?', chon: ['Làm bãi đỗ xe', 'Làm vườn hoa', 'Xây nhà văn hoá'], dung: 0 },
      { hoi: 'Chị Hằng phản đối anh Quân bằng câu nào?', chon: ['Anh nói sai rồi!', 'Tôi hiểu ý anh Quân, nhưng tôi nghĩ hơi khác một chút.', 'Tôi không đồng ý đâu.'], dung: 1 },
      { hoi: 'Bác Tư đề xuất gì?', chon: ['Bỏ trống khu đất', 'Bán khu đất', 'Chia đôi: nửa đỗ xe, nửa trồng cây'], dung: 2 },
      { hoi: 'Trong câu “Các gia đình có thể thay nhau chăm sóc mà”, từ “mà” cho thấy chị Hằng thế nào?', chon: ['Chị nhấn mạnh điều chị thấy rõ ràng', 'Chị đang hỏi lại', 'Chị đang tức giận'], dung: 0 }
    ]
  },
  nhiemVu: {
    loai: 'viet', kieu: 'cau', soCau: [8, 12],
    tinhHuong: { vi: 'Bạn là thư ký cuộc họp. Viết đoạn 8–12 câu tổng kết ý kiến hai bên (có thể dùng cuộc họp vừa nghe hoặc một cuộc tranh luận bạn biết) và kết quả cuối cùng.', en: 'You are taking notes at the meeting. Write 8–12 sentences summing up both sides (the meeting you heard or a debate you know) and the final outcome.' },
    y: [
      { vi: 'Vấn đề được bàn.', en: 'The issue discussed.' },
      { vi: 'Ý kiến thứ nhất và lí do; ý kiến thứ hai và lí do (lời gián tiếp).', en: 'The first view and its reasons; the second view and its reasons (reported speech).' },
      { vi: 'Kết quả hoặc nhận xét của bạn.', en: 'The outcome, or your comment.' }
    ],
    canDung: [
      { ten: { vi: 'gián tiếp: cho rằng / cho biết…', en: 'reported: cho rằng / cho biết…' }, tu: ['cho rằng', 'nói rằng', 'cho biết', 'đề xuất', 'đề nghị', 'bảo'] },
      { ten: { vi: 'hai bên: còn / trong khi…', en: 'two sides: còn / trong khi…' }, tu: ['còn', 'trong khi', 'ngược lại', 'tuy nhiên', 'nhưng'] },
      { ten: { vi: 'không những … mà còn hoặc càng … càng', en: 'không những … mà còn or càng … càng' }, tu: ['mà còn', 'càng'] },
      { ten: { vi: 'kết luận: như vậy / cuối cùng / tóm lại', en: 'conclusion: như vậy / cuối cùng / tóm lại' }, tu: ['như vậy', 'cuối cùng', 'tóm lại', 'vì vậy', 'thống nhất'] }
    ],
    mau: 'Tối thứ Sáu, tổ dân phố họp bàn về khu đất trống đầu ngõ. Có hai ý kiến chính. Anh Quân cho rằng nên làm bãi đỗ xe. Anh nói ngõ càng ngày càng nhiều ô tô, xe cứu thương khó đi vào. Trong khi đó, chị Hằng muốn làm vườn hoa. Chị cho biết khu phố chưa có chỗ cho trẻ em chơi. Theo chị, vườn hoa không những làm ngõ xanh hơn mà còn là nơi người già tập thể dục. Anh Quân lo không có ai chăm sóc cây, nhưng chị Hằng đề xuất các gia đình thay nhau tưới cây. Cuối cùng, bác Tư đề nghị chia đôi khu đất. Như vậy, cuộc họp thống nhất làm nửa bãi đỗ xe, nửa vườn hoa. Tôi thấy mọi người đã tranh luận rất lịch sự.'
  },
  qua: {
    bieu: '🌳', ten: 'Một cây làm chẳng nên non',
    dong: [
      { chu: 'Ca dao Việt Nam có nhiều câu khuyên mọi người đoàn kết, cùng nhau làm việc lớn.', en: 'Many Vietnamese folk verses urge people to unite and work together.' },
      { chu: 'Một cây thì không làm thành núi, nhưng ba cây chụm lại thì thành hòn núi cao.', en: 'One tree can’t make a mountain, but three trees together make a high one.' },
      { chu: 'Trong tranh luận cũng vậy: lắng nghe nhau thì sẽ tìm ra cách hay nhất.', en: 'In a debate, too: listening to each other leads to the best solution.' },
      { chu: 'Một cây làm chẳng nên non. Ba cây chụm lại nên hòn núi cao.', en: 'Folk verse: “One tree alone can’t make a hill; three trees together make a high mountain.”', noi: true }
    ]
  },
  tiep: { href: '../cv-b5-01/' }
};
if (typeof module !== 'undefined' && module.exports) module.exports = BAI_HOC;
