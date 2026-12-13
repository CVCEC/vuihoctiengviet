# Chương trình CVCEC · Bậc 2–5 (khung chương trình) · thêm Bậc 0–1 cho người lớn, tuyến Đọc – viết và bài xếp bậc (Đợt D)

**CVCEC duyệt hướng ngày 30-11-2026; cập nhật 13-12-2026.** Trong Lộ trình cho người học từ 15 tuổi (góc "Tiếng Việt theo bậc – Chương trình CVCEC", id `vuihoc`):

| Phần | Bậc | Nội dung |
|---|---|---|
| **Chương trình CVCEC** · Bậc 0–1 | 0 – Làm quen, 1 – Sơ cấp | Bài CVCEC tự soạn cho người lớn: `cv-b0-01…10`, `cv-b1-01…12` (`chuong-trinh/`) |
| **Chương trình CVCEC** · Bậc 2–5 | 2–5 | **Bài do Trường Tiếng Việt Của Em tự soạn**, đặt ngay trong kho này (`chuong-trinh/`, và bài cũ `trung-cap/bai-01`) |
| Tuyến Đọc – viết | – | `dv-01…10`, cho người từ 13 tuổi đã nói được |

> **13-12-2026 (CVCEC):** sách *Vui học tiếng Việt* Quyển 1–2 (trước dùng cho Bậc 0–1, `quyen-1/`, `quyen-2/`) đã gỡ hẳn khỏi trang vì chỉ được tác giả cho phép bằng lời. Các chỗ nhắc tới Quyển 1–2 bên dưới là lịch sử soạn bài.

- Chương trình **tham chiếu** Khung năng lực tiếng Việt dùng cho người nước ngoài (6 bậc, ban hành kèm Thông tư 17/2015/TT-BGDĐT). Chỉ ghi "tham chiếu"; không ghi "đạt chuẩn", không gọi là chứng chỉ.
- Mỗi bậc **10 chủ điểm (10 bài)**, tổng **40 bài**. Mỗi bài đặt trên một chủ điểm và các câu "Mình làm được…" của `TTV_LO_TRINH` (`mau-chung/v1/ttv-lo-trinh.js`). Cột "đối chiếu" ghi câu gốc theo dạng `B2 · Nói 1` (bậc · kỹ năng · thứ tự câu trong `lam_duoc`).
- Mỗi bài theo **vòng học 5 bước** (CLAUDE.md, "Gamification, ít chữ"): Nghe câu mục tiêu → Xem mẫu (hình động 2 giây) → Chơi 3–5 lượt mỗi trò (Bậc 2 từ Đợt C: 6–8 lượt, thêm đoạn nghe và một nhiệm vụ Nói hoặc Viết) → Sao 1–3 và bưu thiếp văn hoá → "Bài tiếp" hoặc "Ôn lại" khi dưới 80%. Bậc 2 có lời hướng dẫn tiếng Anh đầy đủ; Bậc 3 trở đi giảm dần.
- **Ngữ pháp vui**: 6 điểm mỗi bậc (danh sách đã duyệt), mỗi điểm là trọng tâm của ít nhất một bài; các bài còn lại ôn lại điểm đã học (ghi "ôn"). Mã đề xuất cho tuyến Ngữ pháp vui: `np-b<bậc>-<tên>`.
- **Ví dụ, câu bài, trò chơi, giải thích do CVCEC tự soạn, không chép sách.** Thứ tự kiến thức ngữ pháp tham chiếu: Binh Ngo, *Vietnamese: An Essential Grammar* (Routledge, 2020); Tri C. Tran, *Essential Vietnamese Grammar* (Tuttle).
- **Bài liên quan ở nguphap.cvcec.org**: chỉ ghi khi có; nhãn bậc theo `TTV_LO_TRINH.nhanBai.nguphap`. Bài có nhãn khác bậc được ghi rõ nhãn để đọc thêm (ôn hoặc chuẩn bị). Ngữ pháp tiếng Việt chưa có bài nhãn Bậc 5. Đường dẫn: `https://nguphap.cvcec.org/bai.html#bai-N`.
- Mã bài: `cv-b<bậc>-<NN>`. Riêng Bậc 3 · Bài 1 là bài "Tết ở nhà em" đã có ở `trung-cap/bai-01`: **giữ mã `tc-b01` và đường dẫn cũ**.
- Mục lục cho trang chủ: `chuong-trinh/muc-luc.js` (`CV_MUC_LUC`; Đợt D thêm `CV_MUC_LUC_THEM` cho bài mẫu Bậc 0–1 người lớn và tuyến Đọc – viết, `CV_NGU_PHAP_VUI` cho bảng Ngữ pháp vui). Bộ máy bài: `chuong-trinh/cv.js` + `cv.css` (dựa trên `trung-cap/tc.css`). Bài mẫu: `chuong-trinh/cv-b2-01/`.

**Trạng thái:** CVCEC đã duyệt khung 40 chủ điểm và bài mẫu `cv-b2-01` (30-11-2026). **Bậc 2 đã làm đủ 10 bài** (`cv-b2-01` … `cv-b2-10`, nối nhau bằng nút "Bài tiếp"; `cv-b2-10` nối sang `tc-b01`). Bậc 3–5: soạn mẫu, duyệt rồi mới làm tiếp; các bài chưa làm hiện "Đang soạn" trên trang chủ.

**Kỹ năng trên trang bài (bình duyệt, 01-12-2026):** bước 1 và bước 5 chỉ báo kỹ năng có trò đo thật: Chọn tranh và Đoạn nghe = Nghe; Điền từ và Xếp câu (ghép mảnh có sẵn) = Đọc; nhiệm vụ nói = Nói; nhiệm vụ viết = Viết. Nghe loa, nói theo câu mẫu không tính là Nói; Xếp câu không tính là Viết. `hoatDong` gửi cổng là mã trò (`chon-tranh`, `dien-tu`, `xep-cau`), `nghe` (đoạn nghe), `noi` hoặc `viet` (nhiệm vụ); `soTroChoi` = 5.

**Bậc 2 · Đợt C (bình duyệt N5, CVCEC duyệt 01-12-2026):** trước Đợt C mỗi bài có 3 trò × 3 lượt (khoảng 90 lượt cả bậc), nên ngưỡng 80% trên 3 lượt thực chất là 100%. Nay mỗi bài Bậc 2 có:
- **3 trò × 7 lượt** (giữ 3 lượt cũ, thêm 4 lượt cùng chủ điểm, cùng điểm ngữ pháp).
- **Một đoạn nghe** khoảng 120–150 tiếng (60–90 giây) đúng kiểu khung đã hứa (tin nhắn thoại, lời người bán, bản tin thời tiết, lời chỉ đường, lời dặn của bác sĩ…), có 4 câu hỏi chọn đáp án. Nghe cả bài hoặc từng câu (`TTV.phat`, chưa có tệp giọng thì tạm giọng máy); lời chỉ hiện khi trả lời xong hoặc bấm "Xem lời". Tính vào Nghe.
- **Một nhiệm vụ thật**, xen kẽ: **Nói** ở bài 1, 3, 5, 7, 9 (đóng vai, có 3 ý cần nói, câu mẫu có loa; ghi âm chỉ trên máy bằng MediaRecorder, nghe lại bản của mình và so với bản mẫu, tự đánh dấu 3 tiêu chí; không nhận dạng giọng nói, không gửi, không lưu bản ghi, đóng trang là mất; không có micro thì nói thành tiếng rồi bấm "Tôi đã nói"). **Viết** ở bài 2, 4, 6, 8, 10 (danh sách hoặc 2–6 câu; máy chấm hình thức trên máy: số câu/dòng, từ cần dùng, so chữ đã chuẩn hoá NFC; có bài mẫu để tự so; bài viết không lưu, không gửi).
- Ngưỡng 80% tính trên 25 lượt đo khách quan (21 lượt trò chơi + 4 câu hỏi nghe). Nhiệm vụ Nói (tự đánh giá) và Viết (chấm hình thức) hiện riêng ở bước 5, không chặn "Bài tiếp".
- Câu mục tiêu đầu bài (CVCEC 04-12-2026): "Hôm nay tôi học: …" / EN "Today’s lesson: …" – bỏ "Tôi làm được…" / "I can…" vì dễ hiểu nhầm (học một bài chưa phải đã làm được). Câu "Tôi làm được…" của khung năng lực (`TTV_LO_TRINH`, cột đối chiếu) giữ nguyên.
- Kiểm tra dữ liệu: `node tools/kiem-cv.js` (6–8 lượt mỗi trò, đoạn nghe 120–200 tiếng với 3–4 câu hỏi, đúng một nhiệm vụ, đáp án nằm trong lựa chọn, bài mẫu viết đạt, chữ NFC).

| Bài | Đoạn nghe | Nhiệm vụ |
|---|---|---|
| cv-b2-01 | Tin nhắn thoại: nhờ mua đồ ăn trưa cho cả nhóm | **Nói**: đóng vai gọi món ở quán phở |
| cv-b2-02 | Lời người bán hoa quả nói giá (giọng miền Nam: ký, trái cây) | **Viết**: danh sách đi chợ 5–7 dòng, có số lượng và một ghi chú so sánh |
| cv-b2-03 | Lời kể: một ngày làm việc của anh Tuấn | **Nói**: kể một ngày của mình, có giờ, trước khi / sau khi |
| cv-b2-04 | Tin nhắn thoại hẹn gặp (ngày, giờ, nơi) | **Viết**: tin nhắn hẹn đi ăn tối (ngày, giờ, nơi, đã/đang/sẽ) |
| cv-b2-05 | Bản tin thời tiết trên đài | **Nói**: gọi video kể thời tiết nơi mình sống, so sánh với Hà Nội / TP. Hồ Chí Minh |
| cv-b2-06 | Lời chỉ đường đến bưu điện | **Viết**: lời chỉ đường từ một nơi gần nhà đến nhà mình |
| cv-b2-07 | Tin nhắn thoại của mẹ: việc nào xong rồi, việc nào chưa | **Nói**: chia việc nhà với người cùng nhà (… chưa? → … rồi / chưa …) |
| cv-b2-08 | Lời dặn của bác sĩ khi bị cảm cúm | **Viết**: tin nhắn xin nghỉ làm / nghỉ học vì ốm |
| cv-b2-09 | Lời giới thiệu sở thích ở câu lạc bộ tiếng Việt | **Nói**: giới thiệu sở thích, thích A hơn B, vì… |
| cv-b2-10 | Tin nhắn thoại mời dự sinh nhật (ôn tập) | **Viết**: thiệp chúc mừng sinh nhật hoặc Tết |

Bậc 3 vẫn tạm dừng: chờ CVCEC duyệt bài mẫu rồi mới làm tiếp.

---

## Đợt D (03-12-2026): xếp lại Ngữ pháp vui, Bậc 0–1 cho người lớn, tuyến Đọc – viết, bài xếp bậc

CVCEC duyệt các điểm sửa theo bình duyệt chuyên môn. CVCEC **duyệt 3 bài mẫu Đợt D ngày 03-12-2026** (cv-b0-01, cv-b1-01, dv-01) và giao soạn tiếp các bài còn lại theo khung dưới đây.

### Ngữ pháp vui – thứ tự học mới (6 điểm mỗi bậc)

Nguồn dữ liệu: `CV_NGU_PHAP_VUI` trong `chuong-trinh/muc-luc.js`. Ví dụ, trò chơi, lời giải thích do CVCEC tự soạn.

| Bậc | Điểm ngữ pháp | Bài trọng tâm | Lý do đổi |
|---|---|---|---|
| 0 | **là** (Tôi là… / Tôi tên là… / Đây là…) | cv-b0-01 | Câu đầu tiên người lớn cần khi tự giới thiệu. |
| 0 | **Xưng hô theo quan hệ** (tôi; anh, chị, em, bạn; ông, bà, cô, chú, bác) | cv-b0-01 | Không có đại từ "you" trung tính; phải học ngay từ lời chào. |
| 0 | **ạ** – lễ phép (Chào bà ạ. Dạ, vâng ạ.) | cv-b0-01 | *Thêm mới (bảng cũ chưa có "ạ").* "ạ" xuất hiện ngay trong lời chào đầu tiên; để muộn là học sai phép lịch sự từ đầu. |
| 0 | **Từ hỏi**: gì, ai, đâu, nào | cv-b0-03 | Cần để hỏi tên, quốc tịch, nơi ở. |
| 0 | **không phải (là)** | cv-b0-04 | Phủ định của "là" khác phủ định của động từ ("không"): dễ nhầm, nên học sớm. |
| 0 | **à** – hỏi lại cho chắc (Anh là người Canada à?) | cv-b0-07 | *Chuyển từ Bậc 4.* Câu hỏi lại rất thường gặp trong hội thoại đầu tiên, nghĩa đơn giản. |
| 1 | **có … không?** – hỏi có / không | cv-b1-03 | Giữ (bài mẫu dự kiến `np-b1-co-khong`). |
| 1 | **muốn / thích / cần + động từ** | cv-b1-01 | *Chuyển từ Bậc 2.* Cần để mua bán, gọi món từ những tuần đầu. Bậc 2 (cv-b2-01) chỉ ôn và mở rộng. |
| 1 | **Loại từ cơ bản**: số + cái / con / quả / quyển / chiếc + danh từ | cv-b1-01, cv-b1-08 | *Thêm mới.* Chưa có trong bảng cũ, nhưng không nói được "hai quả cam", "một con mèo" thì không mua bán được. Tuyến loại từ: Bậc 1 cơ bản → Bậc 2 mở rộng → Bậc 3 ôn. |
| 1 | **của; này / kia / đó** | cv-b1-02 | Giới thiệu gia đình, đồ vật. |
| 1 | **mấy / bao nhiêu** | cv-b1-04 | Hỏi giá, hỏi giờ, hỏi tuổi. |
| 1 | **nhé, đi, đừng** – rủ, đề nghị, dặn nhẹ | cv-b1-01, cv-b1-11 | *Chuyển từ Bậc 3 ("hãy/đừng/nhé/đi").* "nhé" có ngay ở lời rủ, lời nhờ hằng ngày; câu ngắn, nghĩa rõ. |
| 2 | **đã / đang / sẽ** (đã, sẽ thường bỏ được khi có từ chỉ thời gian) | cv-b2-04 | Giữ; thêm ghi chú về việc bỏ "đã/sẽ" và sửa lượt chơi (xem dưới). |
| 2 | **chưa / rồi** | cv-b2-07 | Giữ. |
| 2 | **So sánh**: hơn / nhất / bằng | cv-b2-02 | Giữ. |
| 2 | **ở / trong / trên / dưới** | cv-b2-06 | Giữ. |
| 2 | **trước khi / sau khi** | cv-b2-03 | Giữ. |
| 2 | **Loại từ và đơn vị mở rộng**: chiếc, tờ, đôi, bộ, cân, hộp, bó, bát, ly | ôn trong cv-b2-01, cv-b2-02 | *Thay chỗ muốn/thích/cần.* Mua bán, gọi món ở Bậc 2 cần đơn vị (một bát phở, hai cân cam). Trò riêng chờ CVCEC duyệt. |
| 3 | **vì … nên** | cv-b3-04 | Giữ. |
| 3 | **nếu … thì** | cv-b3-05 | Giữ. |
| 3 | **tuy … nhưng** | cv-b3-09 | Giữ. |
| 3 | **bị / được** | cv-b3-03 | Giữ. |
| 3 | **Mệnh đề với "mà"**, kèm **ôn loại từ** (chiếc đèn mà…) | cv-b3-02 | Giữ; thêm điểm ôn của tuyến loại từ. |
| 3 | **nhỉ / chứ / ư** – tình thái thường gặp; ôn đi / đừng / nhé | cv-b3-06 | *Thay "hãy/đừng/nhé/đi" (đã về Bậc 1); chuyển nhỉ/chứ/ư từ Bậc 4.* Các từ này cần khi đã trò chuyện được, nghĩa còn rõ. |
| 4 | **Sắc thái tinh tế cuối câu**: mà, cơ, đấy, thôi, kia | cv-b4-03 | *Thay "à/ư/nhỉ/chứ/mà cuối câu".* Chỉ giữ ở Bậc 4 những sắc thái khó, phụ thuộc ngữ cảnh. |
| 4 | **càng … càng** | cv-b4-01 | Giữ. |
| 4 | **không những … mà còn** | cv-b4-02 | Giữ. |
| 4 | **Từ láy** | cv-b4-07 | Giữ. |
| 4 | **Nói gián tiếp** (bảo, nói rằng, cho biết) | cv-b4-05 | Giữ. |
| 4 | **Liên kết đoạn** (trước hết, ngoài ra, cuối cùng) | cv-b4-06 | Giữ. |
| 5 | Thành ngữ trong câu · bị động trang trọng · văn viết và văn nói · tuy nhiên/do đó/mặt khác · xưng hô trong thư và email · nhấn mạnh (chính, đến cả) | cv-b5-… | Không đổi. |

### Sửa lượt "đã / sẽ" ở Bậc 2

Câu đã có từ chỉ thời gian (hôm qua, tuần trước, ngày mai, tuần sau…, hoặc "rồi") thì "đã"/"sẽ" thường có thể bỏ. Trước đây các lượt điền từ chỉ nhận "đã"/"sẽ", nên người học bỏ trống (vẫn đúng) bị chấm sai.

- Bộ máy (`cv.js`, Đợt D): lượt điền từ có thể có lựa chọn `'∅'` (hiện "(không cần từ)" / "(no word needed)") và `cungDung` (các lựa chọn cũng đúng). Chọn "đã"/"sẽ" hay "(không cần từ)" đều đúng, đều tính điểm, đều đọc đúng câu. Sau khi đúng, trang hiện ghi chú song ngữ: "Khi đã có từ chỉ thời gian, “đã” thường có thể bỏ." / "When the sentence already has a time word, “đã” can usually be left out." (tương tự với "sẽ").
- Lượt đã sửa: cv-b2-04 (Hôm qua tôi…, Chủ nhật tuần sau…, Tuần trước…, Ngày mai tôi…), cv-b2-05 (ngày mai Hà Nội…, Hôm qua trời…), cv-b2-09 (Tuần sau anh ấy…), cv-b2-10 (mình … đến quán rồi). Gợi ý khi chọn sai đổi thành "dùng “đã” hoặc bỏ trống".
- Giữ bắt buộc: "đang" với "bây giờ", "trên đường" (bỏ "đang" làm đổi nghĩa); lượt chưa/rồi mà "đã" chỉ là phương án nhiễu.
- `tools/kiem-cv.js` báo lỗi nếu một lượt có đáp án "đã"/"sẽ" và có từ chỉ thời gian mà không nhận "∅".

### Bậc 0–1 cho người lớn (bài mẫu CVCEC duyệt 03-12-2026)

Cho người học từ 15 tuổi mới bắt đầu: tình huống đời sống, công việc; người học xưng "tôi". Quyển 1–2 từng là lựa chọn khác cho Bậc 0–1 (đã gỡ 13-12-2026) (sách dạy theo chủ đề gia đình, trường học). Mã bài `cv-b0-NN`, `cv-b1-NN`. Bài theo khuôn dày của Bậc 2: 3 trò × 6–8 lượt, một đoạn nghe 60–90 giây (Bậc 0: 80–140 tiếng; Bậc 1: 100–180 tiếng) với 3–4 câu hỏi, một nhiệm vụ Nói hoặc Viết, câu mục tiêu "Tôi làm được…", song ngữ đầy đủ (`nutEn`: nút EN bật nghĩa tiếng Anh của mọi câu, lượt, câu hỏi; ở English luôn hiện). Bậc 0: trò nghe – chọn; cách đọc đưa bằng âm thanh (nút loa) và lời tả giọng (lên, xuống, ngang…), không IPA, không ghi cách đọc dưới chữ. **Ngoại lệ – đánh vần tên (CVCEC 03-12-2026: "theo IPA chuẩn quốc tế")**: tên Việt vẫn đánh vần theo âm (lờ, a, nờ – Lan; quy tắc 5); tên nước ngoài đánh vần bằng tên chữ cái quốc tế như tiếng Anh (T, O, M – Tom), giọng đọc tiếng Anh cho chuỗi chữ cái (cv.js tự tách chuỗi chữ hoa cách nhau bằng dấu phẩy, đọc bằng `TTV.giong.doc(chu, { ngonNgu: 'en' })`). IPA chỉ dùng cho tên chữ cái quốc tế khi đánh vần tên nước ngoài, và chỉ ở phần giải thích (Ghi nhớ `mau.ghiNho`, `ghiChu` sau khi đúng, gợi ý, nghĩa tiếng Anh), ví dụ T /tiː/, O /oʊ/, M /ɛm/; chữ không có trong bảng chữ cái tiếng Việt: F /ɛf/, J /dʒeɪ/, W /ˈdʌbəl.juː/, Z /zɛd/ (Canada, Anh; Mỹ: /ziː/). Các phần khác vẫn không IPA; `tools/kiem-cv.js` báo lỗi nếu IPA lọt vào câu đọc to.

**Bậc 0 (10 chủ điểm)** – **đã làm đủ 10 bài** (Đợt E, 03-12-2026; theo khuôn bài mẫu cv-b0-01; nối nhau bằng nút "Bài tiếp", cv-b0-10 nối sang cv-b1-01). Nhiệm vụ xen kẽ: bài lẻ **Nói**, bài chẵn **Viết**.

| Mã | Chủ điểm | Ngữ pháp vui |
|---|---|---|
| cv-b0-01 | **Xin chào, tôi là…** – **bài mẫu đã làm** (`chuong-trinh/cv-b0-01/`) | là · xưng hô · ạ |
| cv-b0-02 | Sáu thanh và bảng chữ cái (nghe – chọn, đánh vần tên) – **đã làm** | ôn ạ |
| cv-b0-03 | Bạn là người nước nào? – **đã làm** | gì / ai / đâu / nào |
| cv-b0-04 | Tôi không phải là bác sĩ (nghề nghiệp) – **đã làm** | không phải (là) |
| cv-b0-05 | Số 0–100, số điện thoại – **đã làm** | ôn từ hỏi |
| cv-b0-06 | Cảm ơn, xin lỗi, không sao – **đã làm** | ạ, dạ, vâng |
| cv-b0-07 | Anh là người Canada à? – **đã làm** | à – hỏi lại |
| cv-b0-08 | Đánh vần tên, địa chỉ email (dữ liệu giả) – **đã làm** | ôn là |
| cv-b0-09 | Câu dùng trong lớp học (Xin nói chậm lại ạ.) – **đã làm** | ôn ạ, gì |
| cv-b0-10 | Ôn tập: gặp đồng nghiệp mới – **đã làm** | ôn 6 điểm Bậc 0 |

Tóm tắt các bài Bậc 0 đã làm (mỗi bài 3 trò × 6–7 lượt, đoạn nghe 80–100 tiếng với 4 câu hỏi, song ngữ `nutEn`):
- **cv-b0-02** (Viết): nghe – chọn tiếng theo 6 thanh (cà, bố, phở, sữa, mẹ, thư, nghĩ; dấu thanh trên chữ "a" làm tranh); điền chữ khi đánh vần tên Việt theo âm (lờ, a, nờ – Lan; hờ, a, ha, huyền – Hà), tên nước ngoài theo tên chữ cái quốc tế (T, O, M – Tom; IPA ở ghi chú) và tên dấu thanh. Đoạn nghe: cô Hà dạy sáu thanh (ma, mà, má…) và đánh vần tên. Viết: tin nhắn trả lời đồng nghiệp, nói và đánh vần tên.
- **cv-b0-03** (Nói): nghe – chọn tên nước (tranh biểu tượng của nước, không dùng cờ); điền và xếp câu hỏi với gì / ai / đâu / nào. Đoạn nghe: anh Hùng giới thiệu hai bạn mới ở câu lạc bộ tiếng Việt Đà Nẵng (chị Yuki người Nhật sống ở Hội An, anh Ben người Anh). Nói: hỏi tên, quốc tịch, nơi ở của một người mới.
- **cv-b0-04** (Viết): nghe – chọn nghề (bác sĩ, giáo viên, đầu bếp, kỹ sư, nông dân, sinh viên, lái xe / tài xế); điền "không phải là" khác "không", "không là". Đoạn nghe: chị Linh giới thiệu ảnh – "Chị Thu không phải là ca sĩ. Chị Thu là giáo viên âm nhạc." Viết: vài câu giới thiệu mình cho đồng nghiệp, có một câu "không phải là".
- **cv-b0-05** (Nói): nghe – chọn số (15, 21, 34, 90, 75, 68, 100; mười / mươi, mốt, lăm, tư); điền số và ôn từ hỏi; "hai mươi một" cũng được nhận (cungDung). Đoạn nghe: tin nhắn thoại của chị Hạnh, công ty Sao Mai – tầng 15, phòng 21, số văn phòng và số di động (số giả đầu 012). Nói: đọc số điện thoại giả cho đồng nghiệp và hỏi lại số của chị ấy.
- **cv-b0-06** (Viết): nghe – chọn lời (cảm ơn, xin lỗi, không sao, không có gì, dạ vâng, tạm biệt); điền theo tình huống có tranh (đổ cà phê, bà hàng xóm gọi – "Dạ" chứ không "Ừ", sếp dặn – "Vâng"). Đoạn nghe: một buổi sáng ở văn phòng của anh Peter (đến muộn, làm đổ nước, bác bảo vệ đưa thư). Viết: tin nhắn xin lỗi vì đến họp muộn.
- **cv-b0-07** (Nói): nghe – chọn câu có "à" (hỏi lại) / "ạ" (lễ phép) / câu kể; điền "à", trả lời Vâng / Không, "Thế à?" (miền Nam: "Vậy hả?"). Đoạn nghe: chị Lan gặp David ở tiệc công ty – "Anh là người Mỹ à? – Không, tôi không phải là người Mỹ. Tôi là người Canada." Nói: hỏi lại cho chắc quê và nghề của anh Hải.
- **cv-b0-08** (Viết): nghe đánh vần / đọc email rồi chọn cách viết đúng (Lan, Hà, Minh theo âm; Tom, Anna, Ben, Sara theo tên chữ cái quốc tế, IPA ở Ghi nhớ và ghi chú; @ = a còng, . = chấm, _ = gạch dưới; email @vidu.vn); điền là, a còng, chấm, gạch dưới. Đoạn nghe: tin nhắn thoại của trung tâm tiếng Việt Hoa Sen đọc lại tên, email, số điện thoại (dữ liệu giả) của chị Sara. Viết: 3–5 dòng gửi cô giáo, có tên, đánh vần, email giả.
- **cv-b0-09** (Nói): nghe – chọn việc trong lớp (nói chậm lại, nhắc lại, không hiểu, mở sách, nghe, viết, hiểu rồi); điền và xếp câu "Xin cô nói chậm lại ạ.", "… tiếng Anh là gì ạ?", "Chữ này đọc thế nào ạ?". Đoạn nghe: lời cô giáo đầu giờ (mở sách trang 12, viết năm câu, nghỉ mười phút). Nói: trong lớp trực tuyến, xin cô nói chậm lại và hỏi nghĩa từ "hẹn".
- **cv-b0-10** (Viết, ôn tập): nghe – chọn tổng hợp (nghề, số tầng, quốc tịch, à / ạ, không phải là, cảm ơn, email giả); điền và xếp câu ôn đủ 6 điểm. Đoạn nghe: chị Thanh, trưởng phòng, giới thiệu anh Daniel (người Úc, không phải kế toán mà là kỹ sư phần mềm, bàn ở tầng 10). Viết: tin nhắn chào nhóm chat của phòng ngày đầu đi làm (là, ạ, một câu hỏi).

**Bậc 1 (12 chủ điểm)**

| Mã | Chủ điểm | Ngữ pháp vui |
|---|---|---|
| cv-b1-01 | **Tôi muốn mua…** – **bài mẫu đã làm** (`chuong-trinh/cv-b1-01/`) | muốn / thích / cần · loại từ cơ bản · nhé |
| cv-b1-02 | Gia đình tôi – **đã làm** (`chuong-trinh/cv-b1-02/`) | của; này / kia / đó |
| cv-b1-03 | Bạn có… không? – **đã làm** (`chuong-trinh/cv-b1-03/`) | có … không? |
| cv-b1-04 | Bao nhiêu tiền? Mấy giờ? – **đã làm** (`chuong-trinh/cv-b1-04/`) | mấy / bao nhiêu |
| cv-b1-05 | Ở quán cà phê – **đã làm** (`chuong-trinh/cv-b1-05/`) | ôn muốn + loại từ (ly, cốc) |
| cv-b1-06 | Hỏi đường đơn giản – **đã làm** (`chuong-trinh/cv-b1-06/`) | ôn đâu, đi |
| cv-b1-07 | Công việc của tôi – **đã làm** (`chuong-trinh/cv-b1-07/`) | ôn thích, có … không? |
| cv-b1-08 | Nhà tôi – **đã làm** (`chuong-trinh/cv-b1-08/`) | loại từ + này / kia |
| cv-b1-09 | Ngày, tháng, lịch hẹn – **đã làm** (`chuong-trinh/cv-b1-09/`) | ôn mấy |
| cv-b1-10 | Điền phiếu đăng ký (dữ liệu giả, không thu thông tin thật) – **đã làm** (`chuong-trinh/cv-b1-10/`) | ôn là, của |
| cv-b1-11 | Rủ đi chơi, mời, đề nghị – **đã làm** (`chuong-trinh/cv-b1-11/`) | nhé / đi / đừng |
| cv-b1-12 | Ôn tập Bậc 1 – **đã làm** (`chuong-trinh/cv-b1-12/`) | ôn 6 điểm Bậc 1 |

**Bài mẫu cv-b0-01 "Xin chào, tôi là…"**: trò 1 nghe – chọn tiếng (6 thanh qua các từ chào, anh, chị, ạ, là, bạn, khoẻ); trò 2 điền từ có tranh và lời tả ai nói với ai (bà, anh, chị, ạ…); trò 3 xếp câu chào. Đoạn nghe (khoảng 83 tiếng): cô Mai giới thiệu mọi người ở lớp tiếng Việt – "Đây là anh Tom. Anh Tom là người Úc. Anh ấy là kỹ sư. … Chị Sara không phải là người Mỹ." Nhiệm vụ **Nói**: chào và giới thiệu mình với một đồng nghiệp người Việt (Chào chị ạ. / Tôi tên là… / Tôi là người… / Rất vui được gặp chị.).

**Bài mẫu cv-b1-01 "Tôi muốn mua…"**: trò 1 nghe – chọn tranh (số + loại từ + đồ vật); trò 2 điền loại từ, muốn/thích/cần, nhé; trò 3 xếp câu (số → loại từ → đồ vật; "nhé" cuối câu). Đoạn nghe (khoảng 107 tiếng): tin nhắn thoại của chị Hoa nhờ mua đồ ở siêu thị – "Chị cần sáu quả trứng và một chai sữa. … Bé Na thích ăn chuối, em mua cho bé năm quả chuối nhé." Nhiệm vụ **Viết**: tin nhắn nhờ bạn mua đồ ở chợ (3–5 câu, cần muốn/cần, một loại từ, nhé).

**Đợt E – cv-b1-02 … cv-b1-12 (đã làm 03-12-2026, theo khuôn cv-b1-01)**: mỗi bài 3 trò × 7 lượt (chọn tranh, điền từ, xếp câu), một đoạn nghe 107–131 tiếng với 4 câu hỏi, một nhiệm vụ (bài chẵn **Nói**: ghi âm trên máy, tự đánh giá; bài lẻ **Viết**: máy chấm hình thức, có bài viết mẫu). "Bài tiếp" nối liền từ cv-b1-01 đến cv-b1-12, rồi sang cv-b2-01.
- 02 Gia đình tôi (của; này/kia/đó) – nghe: anh Minh cho đồng nghiệp xem ảnh gia đình; Nói: giới thiệu ảnh gia đình (có thể tưởng tượng). · 03 Bạn có… không? – nghe: chủ nhà trả lời câu hỏi về phòng cho thuê; Viết: tin nhắn hỏi chủ nhà. · 04 Bao nhiêu tiền? Mấy giờ? – nghe: bến xe trả lời về xe đi Hạ Long; Nói: gọi điện mua vé. · 05 Ở quán cà phê (ly/cốc) – nghe: nhân viên giới thiệu đồ uống; Viết: danh sách gọi đồ. · 06 Hỏi đường – nghe: chị Hà chỉ đường từ ga đến văn phòng; Nói: hỏi đường đến hiệu thuốc.
- 07 Công việc của tôi – nghe: chị Lan, hướng dẫn viên ở Đà Nẵng; Viết: giới thiệu công việc. · 08 Nhà tôi (loại từ + này/kia) – nghe: chị Mai gọi video giới thiệu căn hộ; Nói: giới thiệu nhà qua gọi video. · 09 Ngày, tháng, lịch hẹn – nghe: phòng khám nha khoa nhắn lịch hẹn; Viết: tin nhắn xin đổi lịch. · 10 Điền phiếu đăng ký – nghe: làm thẻ thư viện (tên, số điện thoại giả); Nói: đóng vai người trên thẻ giả, không có ô nhập, máy không lưu gì. · 11 Rủ đi chơi (nhé/đi/đừng, bài trọng tâm np-b1-nhe-di-dung) – nghe: tin nhắn thoại rủ đi ăn lẩu; Viết: tin nhắn rủ bạn. · 12 Ôn tập Bậc 1 (6 điểm) – nghe: buổi đi chợ sáng Chủ nhật; Nói: hỏi giá, mua, rủ bạn đi ăn.

### Tuyến "Đọc – viết cho người đã nói được" (dv-NN, bài mẫu CVCEC duyệt 03-12-2026)

Cho người học **từ 13 tuổi** đã nghe, nói được tiếng Việt ở nhà (thường là con em người Việt ở nước ngoài) nhưng còn yếu đọc, viết. Giọng trung tính về tuổi; không trẻ con hoá. Mỗi bài đi từ tiếng nói quen thuộc tới chữ viết: nghe một từ quen → chọn cách viết đúng → viết lại câu mình vẫn nói. Bài theo khuôn của Bậc 0–1 người lớn (song ngữ, đoạn nghe 100–200 tiếng, một nhiệm vụ Viết).

| Mã | Chủ điểm | Trọng tâm chữ viết |
|---|---|---|
| dv-01 | **Từ tiếng nói đến chữ viết** – **bài mẫu đã làm** (`chuong-trinh/dv-01/`) | c / k / qu; viết câu đã biết nói |
| dv-02 | **Tên người trong nhà** – đã làm (`chuong-trinh/dv-02/`) | g / gh, ng / ngh. Nghe: chị Ngân kể về ảnh Tết cả nhà (116 tiếng). Viết: giới thiệu 2 người trong nhà (3–5 câu) |
| dv-03 | **Sáu thanh trên chữ** – đã làm (`chuong-trinh/dv-03/`) | dấu thanh; bỏ dấu kiểu mới (hoà, khoẻ, thuỷ), kiểu cũ (hòa, khỏe, thủy) vẫn đúng, được tính đúng ở trò điền từ. Nghe: anh Khoa kể chuyến đi thuỷ cung. Viết: thư trả lời Khoa |
| dv-04 | **Món ăn ở nhà** – đã làm (`chuong-trinh/dv-04/`) | ch / tr, s / x (tuỳ giọng miền; dạy qua nghĩa, từ quen). Nghe: tin nhắn thoại của mẹ về bữa tối. Viết: kể một bữa ăn |
| dv-05 | **Tin nhắn cho ông bà** – đã làm (`chuong-trinh/dv-05/`) | dạ, vâng, ạ; dấu phẩy, chấm, hỏi, than. Nghe: tin nhắn thoại của ông. Viết: tin nhắn mừng sinh nhật bà |
| dv-06 | **Đọc thiệp Tết** – đã làm (`chuong-trinh/dv-06/`) | đọc to, hiểu lời chúc Tết. Nghe: thiệp Tết của dì Lan. Viết: một tấm thiệp Tết ngắn |
| dv-07 | **Kể chuyện cuối tuần** – đã làm (`chuong-trinh/dv-07/`) | d / gi / r (tuỳ giọng miền; dạy qua nghĩa, từ quen). Nghe: Duy kể cuối tuần. Viết: kể cuối tuần (4–6 câu) |
| dv-08 | **Đọc truyện ngắn** – đã làm (`chuong-trinh/dv-08/`) | đọc hiểu truyện “Bánh chuối của bà” (khoảng 110 tiếng). Viết: kể lại câu chuyện |
| dv-09 | **Viết thư cho bạn ở Việt Nam** – đã làm (`chuong-trinh/dv-09/`) | đoạn thư 5–6 câu (mở đầu – thân thư – kết thư). Nghe: thư của Thảo ở Đà Nẵng. Viết: thư trả lời Thảo |
| dv-10 | **Ôn tập: nhật ký một ngày** – đã làm (`chuong-trinh/dv-10/`) | ôn chính tả cả tuyến, tự soát. Nghe: nhật ký thứ Bảy của An. Viết: nhật ký 5–8 câu; bài cuối nối sang cv-b2-01 |

**Bài mẫu dv-01**: trò 1 nghe từ quen (cá, kẹo, quà, kem, cô, quê, kể chuyện) rồi chọn cách viết đúng giữa các cách viết sai cố ý (ká, cẹo, qà… – không đọc thành tiếng); trò 2 điền từ đúng c / k / qu; trò 3 xếp lại câu nói với bà (Con chào bà ạ., Bà có khoẻ không ạ?). Quy tắc: **k** trước i, e, ê; **q** luôn đi với u (qu); **c** trước các vần còn lại. Đoạn nghe (khoảng 104 tiếng): tin nhắn thoại của bà ở quê – "Sáng nay ông đi chợ mua được một con cá to. Bà nấu canh chua cá, món con thích nhất đó. … Con viết cho bà một tin nhắn ngắn nhé." Nhiệm vụ **Viết**: tin nhắn trả lời bà (3–5 câu, có ạ, khoẻ, cảm ơn).

### Bài xếp bậc (`chuong-trinh/xep-bac/`)

- 18 câu ngắn, 5–8 phút, tăng dần từ Bậc 0 đến Bậc 3: Bậc 0 có 5 câu (3 nghe, 2 đọc), Bậc 1 có 5 câu (3 nghe, 2 đọc), Bậc 2 và Bậc 3 mỗi bậc 4 câu (2 nghe, 2 đọc). Tổng 10 câu Nghe và 8 câu Đọc.
- Câu Nghe: nghe một câu (TTV.phat), chọn tranh; chữ tiếng Việt không hiện. Câu Đọc: đọc câu rồi chọn nghĩa (tranh; ở English kèm chữ tiếng Anh), hoặc điền từ. Nút "Tôi chưa biết" tính là sai. Không báo đúng/sai từng câu.
- Chấm (`xep-bac.js`, hàm `XB.cham`): bậc gợi ý = số bậc liên tiếp từ Bậc 0 đạt ngưỡng (Bậc 0 ≥ 4/5, Bậc 1 ≥ 4/5, Bậc 2 ≥ 3/4, Bậc 3 ≥ 3/4). Chưa qua Bậc 0 → Bậc 0; qua Bậc 0 → Bậc 1; qua Bậc 0–1 → Bậc 2; qua Bậc 0–2 → Bậc 3 trở lên.
- Nhánh "nghe tốt, đọc yếu": câu Nghe đúng ≥ 70%, câu Đọc đúng ≤ 50%, chênh ít nhất 30 điểm phần trăm → gợi ý tuyến Đọc – viết (dv-01), kèm đường dẫn theo bậc chung.
- Kết quả: bậc gợi ý, lý do ngắn, đường dẫn (Bậc 0 → cv-b0-01 và danh sách Bậc 0; Bậc 1 → cv-b1-01 và danh sách Bậc 1 – trước 13-12-2026 là Quyển 1, Quyển 2; Bậc 2 → cv-b2-01; Bậc 3 → tc-b01; dv → dv-01), số câu đúng phần Nghe và Đọc, và dòng "Đây chỉ là gợi ý, các bạn có thể chọn bậc khác." / "This is only a suggestion – you can choose a different level."
- Riêng tư: câu trả lời chỉ nằm trong bộ nhớ trang, không lưu, không gửi. Một khoá mới `vuihoc:xep-bac` = `b0` | `b1` | `b2` | `b3` | `dv` (bậc gợi ý gần nhất) để nhắc lại lần sau. Không gọi `TTV.ghiKetQua`.
- Trang chủ: nút "Làm bài xếp bậc" / "Placement check" ngay trên danh sách bài.
- `tools/kiem-cv.js` thử 5 hồ sơ trả lời (chưa biết gì → b0; chỉ đúng Bậc 0 → b1; nghe tốt đọc yếu → dv; khá → b2; giỏi → b3).


## Bậc 2 · Sơ cấp ("Chợ quê")

Ngữ pháp vui Bậc 2 (xếp lại 03-12-2026): đã/đang/sẽ · chưa/rồi · so sánh hơn/nhất/bằng · ở/trong/trên/dưới · trước khi/sau khi · loại từ và đơn vị mở rộng. (muốn/thích/cần chuyển về Bậc 1; ở Bậc 2 chỉ ôn và mở rộng.)

### cv-b2-01 · Tôi muốn gọi món / I'd like to order — chủ điểm `mon-an` · **bài mẫu đã làm, CVCEC duyệt 30-11-2026**
- Hôm nay tôi học: gọi món và nói điều mình muốn, thích, cần. (đối chiếu B2 · Nói 1, B2 · Nói 3) – câu mục tiêu sửa 03-12-2026.
- Nghe: nghe câu gọi món, chọn tranh món ăn, đồ uống đúng (trò Chọn tranh).
- Nói: nghe và nói theo 3 câu mẫu; đọc câu gọi món trên bưu thiếp.
- Đọc: đọc câu có chỗ trống, chọn muốn / thích / cần hợp ngữ cảnh (trò Điền từ).
- Viết: ghép mảnh từ thành câu đúng trật tự (trò Xếp câu).
- Ngữ pháp vui: **ôn và mở rộng muốn / thích / cần + động từ** (điểm chính đã chuyển về Bậc 1: `np-b1-muon-thich-can`); mở rộng: kèm số lượng và đơn vị (một bát, hai ly), phủ định (không muốn), câu hỏi có … không?. Lượt chơi giữ nguyên (03-12-2026: chỉ đổi mô tả, nhãn ngữ pháp, câu mục tiêu).
- Bưu thiếp: Phở – "bát phở" (Bắc), "tô phở" (Nam); "Cho tôi một bát phở bò tái."
- nguphap: Bài 12 "Đại từ và cách xưng hô" (nhãn Bậc 2).
- Đợt C: đoạn nghe tin nhắn thoại nhờ mua đồ ăn trưa; nhiệm vụ **Nói**: đóng vai gọi món ở quán phở.

### cv-b2-02 · Đi chợ, hỏi giá / At the market: asking prices — `mon-an` · **đã làm** (`chuong-trinh/cv-b2-02/`)
- Hôm nay tôi học: hỏi giá, so sánh và mua đồ ở chợ. (B2 · Nói 1, B2 · Nghe 2)
- Nghe: nghe người bán nói giá, chọn số tiền đúng.
- Nói: đóng vai mua bán: "Bao nhiêu tiền một cân?", trả giá nhẹ nhàng.
- Đọc: đọc bảng giá ở sạp hoa quả, tìm món rẻ nhất.
- Viết: viết danh sách đi chợ 5 món kèm số lượng.
- Ngữ pháp vui: **so sánh hơn / nhất / bằng** (đắt hơn, rẻ nhất, to bằng).
- Bưu thiếp: Chợ nổi Cái Răng – mua bán trên ghe, "cây bẹo" treo hàng.
- nguphap: Bài 10 "Tính từ và mức độ", Bài 11 "Số từ, số lượng và thứ tự" (nhãn Bậc 2).
- Đợt C: đoạn nghe lời người bán nói giá (giọng miền Nam); nhiệm vụ **Viết**: danh sách đi chợ có số lượng.

### cv-b2-03 · Một ngày của tôi / My day — `sinh-hoat` · **đã làm** (`chuong-trinh/cv-b2-03/`)
- Hôm nay tôi học: kể một ngày của mình theo thứ tự. (B2 · Nói 2, B2 · Viết 1)
- Nghe: nghe một bạn kể ngày của mình, xếp tranh theo giờ.
- Nói: kể 4–5 việc trong ngày với giờ giấc.
- Đọc: đọc nhật ký ngắn, trả lời "làm gì, lúc mấy giờ".
- Viết: viết đoạn 3–5 câu về một ngày của mình.
- Ngữ pháp vui: **trước khi / sau khi**.
- Bưu thiếp: Cà phê sáng vỉa hè – ghế nhựa thấp, "cà phê sữa đá".
- nguphap: Bài 8 "Danh từ và nhóm danh từ" (nhãn Bậc 2).
- Đợt C: đoạn nghe một người kể ngày làm việc; nhiệm vụ **Nói**: kể một ngày của mình.

### cv-b2-04 · Hẹn gặp: ngày và giờ / Making plans: days and times — `thoi-gian` · **đã làm** (`chuong-trinh/cv-b2-04/`)
- Hôm nay tôi học: hẹn ngày giờ và nói việc đã làm, đang làm, sẽ làm. (B2 · Nghe 2, B2 · Nói 2)
- Nghe: nghe tin nhắn thoại hẹn gặp, ghi ngày và giờ.
- Nói: gọi điện hẹn bạn đi ăn, đổi lịch hẹn.
- Đọc: đọc lịch tuần, tìm buổi còn trống.
- Viết: viết tin nhắn hẹn gặp có ngày, giờ, nơi gặp.
- Ngữ pháp vui: **đã / đang / sẽ**.
- Bưu thiếp: Lịch âm – ngày rằm, mùng một; "Hẹn gặp nhau vào mùng Hai Tết".
- nguphap: Bài 31 "Câu tường thuật và câu nghi vấn" (nhãn Bậc 2).
- Đợt C: đoạn nghe tin nhắn thoại hẹn gặp; nhiệm vụ **Viết**: tin nhắn hẹn gặp có ngày, giờ, nơi.

### cv-b2-05 · Thời tiết bốn mùa / Weather and seasons — `thoi-tiet` · **đã làm** (`chuong-trinh/cv-b2-05/`)
- Hôm nay tôi học: nghe bản tin thời tiết ngắn và nói về thời tiết nơi mình sống. (B2 · Nghe 3, B2 · Đọc 1)
- Nghe: nghe dự báo thời tiết ngắn, chọn biểu tượng nắng, mưa, nhiệt độ.
- Nói: so sánh thời tiết nơi mình sống với Hà Nội, TP. Hồ Chí Minh.
- Đọc: đọc đoạn văn về bốn mùa ở miền Bắc.
- Viết: viết 3–4 câu về mùa mình thích và lý do.
- Ngữ pháp vui: ôn **đã / đang / sẽ** (ngày mai sẽ mưa) và **so sánh hơn** (lạnh hơn).
- Bưu thiếp: Mùa mưa miền Nam – mưa rào buổi chiều, áo mưa bên đường.
- nguphap: Bài 10 "Tính từ và mức độ" (nhãn Bậc 2).
- Đợt C: đoạn nghe bản tin thời tiết; nhiệm vụ **Nói**: kể và so sánh thời tiết nơi mình sống.

### cv-b2-06 · Hỏi đường / Asking the way — `hoi-duong` · **đã làm** (`chuong-trinh/cv-b2-06/`)
- Hôm nay tôi học: hỏi đường và nghe lời chỉ đường ngắn. (B2 · Nghe 1, B2 · Nói 1)
- Nghe: nghe lời chỉ đường, đi theo trên bản đồ phố.
- Nói: hỏi đường lịch sự: "Xin lỗi, cho tôi hỏi… ở đâu ạ?"
- Đọc: đọc biển báo, bảng chỉ dẫn trong ga, bệnh viện.
- Viết: viết lời chỉ đường từ nhà mình tới một nơi gần nhà.
- Ngữ pháp vui: **ở / trong / trên / dưới**.
- Bưu thiếp: Phố cổ Hà Nội – 36 phố phường, tên phố theo nghề.
- nguphap: Bài 31 "Câu tường thuật và câu nghi vấn" (nhãn Bậc 2).
- Đợt C: đoạn nghe lời chỉ đường; nhiệm vụ **Viết**: lời chỉ đường đến nhà mình.

### cv-b2-07 · Việc nhà / Housework — `sinh-hoat` · **đã làm** (`chuong-trinh/cv-b2-07/`)
- Hôm nay tôi học: hỏi và trả lời việc gì đã làm xong, việc gì chưa làm. (B2 · Nói 2, B2 · Đọc 2)
- Nghe: nghe cuộc trò chuyện trong gia đình, đánh dấu việc đã xong.
- Nói: chia việc nhà, hỏi "Con rửa bát chưa?" – "Con rửa rồi."
- Đọc: đọc giấy nhắn việc nhà dán trên tủ lạnh.
- Viết: viết giấy nhắn việc cho người trong nhà.
- Ngữ pháp vui: **chưa / rồi**.
- Bưu thiếp: Mâm cơm gia đình – mời cả nhà trước khi ăn: "Mời bố mẹ ăn cơm."
- nguphap: Bài 33 "Câu phủ định" (nhãn Bậc 2).
- Đợt C: đoạn nghe tin nhắn thoại của mẹ về việc nhà; nhiệm vụ **Nói**: chia việc nhà. Từ mới hai miền: bố, mẹ (Bắc) / ba, má (Nam).

### cv-b2-08 · Đi khám bệnh / Seeing a doctor — `suc-khoe` · **đã làm** (`chuong-trinh/cv-b2-08/`)
- Hôm nay tôi học: nói mình bị đau ở đâu và nghe lời dặn của bác sĩ. (B2 · Nghe 3, B2 · Nói 1)
- Nghe: nghe bác sĩ dặn, chọn việc cần làm, việc không nên làm.
- Nói: kể triệu chứng: "Tôi bị đau đầu từ hôm qua."
- Đọc: đọc nhãn thuốc, đơn thuốc ngắn (sáng, trưa, tối).
- Viết: viết tin nhắn xin nghỉ học, nghỉ làm vì ốm.
- Ngữ pháp vui: ôn **cần + động từ** và **chưa / rồi** (uống thuốc chưa?).
- Bưu thiếp: Cháo hành – món người Việt nấu khi ốm, "ăn cháo cho mau khoẻ".
- nguphap: Bài 32 "Câu mệnh lệnh và câu cảm thán" (nhãn Bậc 2).
- Đợt C: đoạn nghe lời dặn của bác sĩ; nhiệm vụ **Viết**: tin nhắn xin nghỉ vì ốm.

### cv-b2-09 · Sở thích, thể thao / Hobbies and sport — `so-thich` · **đã làm** (`chuong-trinh/cv-b2-09/`)
- Hôm nay tôi học: nói điều mình thích, không thích và lý do ngắn. (B2 · Nói 3)
- Nghe: nghe hai bạn nói về sở thích, nối người với hoạt động.
- Nói: hỏi – đáp về sở thích cuối tuần.
- Đọc: đọc thông báo câu lạc bộ thể thao, tìm giờ tập.
- Viết: viết 3–5 câu giới thiệu sở thích của mình.
- Ngữ pháp vui: ôn **thích + động từ** và **so sánh** (thích bơi hơn chạy).
- Bưu thiếp: Đá cầu – trò chơi đường phố, công viên buổi sáng.
- nguphap: Bài 10 "Tính từ và mức độ" (nhãn Bậc 2).
- Đợt C: đoạn nghe lời giới thiệu sở thích ở câu lạc bộ; nhiệm vụ **Nói**: giới thiệu sở thích.

### cv-b2-10 · Tin nhắn và thiệp chúc mừng / Messages and greeting cards — `thoi-gian` · ôn tập Bậc 2 · **đã làm** (`chuong-trinh/cv-b2-10/`)
- Hôm nay tôi học: viết tin nhắn và thiệp chúc mừng ngắn. (B2 · Viết 2, B2 · Đọc 2)
- Nghe: nghe lời chúc sinh nhật, chúc Tết, chọn dịp đúng.
- Nói: nói lời chúc ngắn hợp người nghe (ông bà, bạn bè).
- Đọc: đọc thiệp, tin nhắn, tìm thông tin ngày giờ, nơi.
- Viết: viết thiệp chúc mừng 3–4 câu.
- Ngữ pháp vui: ôn tổng hợp 6 điểm Bậc 2 (đã/đang/sẽ, chưa/rồi, so sánh, ở/trong/trên/dưới, trước khi/sau khi, loại từ mở rộng) và ôn muốn/thích/cần của Bậc 1.
- Bưu thiếp: Lời chúc Tết – "An khang thịnh vượng", "Vạn sự như ý".
- nguphap: Bài 12 "Đại từ và cách xưng hô" (nhãn Bậc 2).
- Đợt C: đoạn nghe tin nhắn thoại mời dự sinh nhật; nhiệm vụ **Viết**: thiệp chúc mừng.

---

## Bậc 3 · Trung cấp ("Trường làng")

Ngữ pháp vui Bậc 3 (xếp lại 03-12-2026): vì…nên · nếu…thì · tuy…nhưng · bị/được · mệnh đề với "mà" (kèm ôn loại từ) · nhỉ/chứ/ư (kèm ôn đi/đừng/nhé). (nhé/đi/đừng chuyển về Bậc 1.)

**Đã làm đủ 9 bài cv-b3-02 … cv-b3-10** (Đợt G, 03-12-2026; theo khuôn Bậc 2, nối nhau bằng nút "Bài tiếp"; cv-b3-10 nối sang cv-b4-01). tc-b01 giữ nguyên (bài chưa có nút "Bài tiếp"). Nhiệm vụ: bài chẵn **Nói**, bài lẻ **Viết**, riêng cv-b3-10 là **Viết**. Đoạn nghe 180–200 tiếng (trần 200 của tools/kiem-cv.js).

### tc-b01 (vị trí cv-b3-01) · Tết ở nhà em / Tết at home — `le-tet` · **bài đã có** (`trung-cap/bai-01`, giữ mã và đường dẫn)
- Hôm nay tôi học: kể lại việc chuẩn bị Tết theo trình tự. (B3 · Nói 1, B3 · Viết 1)
- Nghe: nghe hội thoại chuẩn bị Tết (ẩn chữ, nghe trước).
- Nói: kể việc nhà mình làm dịp lễ, dùng từ chỉ trình tự.
- Đọc: đọc bài văn kể về Tết, câu hỏi 4 mức.
- Viết: đoạn văn 6–8 câu có mở – thân – kết; làm câu vè 4 tiếng.
- Ngữ pháp: kể theo trình tự (trước tiên, sau đó, tiếp theo, cuối cùng) – nội dung bài giữ nguyên; điểm Ngữ pháp vui của Bậc 3 nằm ở các bài 02–10.
- Bưu thiếp: Bánh chưng ngày Tết (gợi ý, thêm khi CVCEC duyệt bài theo vòng 5 bước).
- nguphap: Bài 1 "Ngữ pháp quanh em" (nhãn Bậc 3).

### cv-b3-02 · Trung thu và Rằm tháng Giêng / Mid-Autumn and the first full moon — `le-tet` · **đã làm** (`chuong-trinh/cv-b3-02/`)
- Hôm nay tôi học: so sánh hai ngày lễ và kể về một đồ vật mình nhớ. (B3 · Đọc 1, B3 · Nói 1)
- Nghe: nghe kể về đêm Trung thu, chọn chi tiết đúng.
- Nói: kể về một đồ vật gắn với ngày lễ ("chiếc đèn mà bà làm cho mình").
- Đọc: đọc hai đoạn về Trung thu và Rằm tháng Giêng, điền bảng giống – khác.
- Viết: viết đoạn so sánh hai ngày lễ.
- Ngữ pháp vui: **mệnh đề với "mà"** (cái đèn mà tôi thích nhất…); **ôn loại từ** (chiếc đèn, con thuyền, cái bánh – điểm ôn của tuyến loại từ, 03-12-2026).
- Bưu thiếp: Đèn ông sao – năm cánh, rước đèn đêm rằm tháng Tám.
- nguphap: Bài 18 "Cụm danh từ" (nhãn Bậc 3).
- Đợt G: đoạn nghe chị Mai kể Trung thu thời nhỏ (chiếc đèn ông sao bà làm) và Rằm tháng Giêng – Ngày thơ Việt Nam; nhiệm vụ **Nói**: kể về một đồ vật gắn với ngày lễ.

### cv-b3-03 · Kể lại một truyện cổ tích / Retelling a folk tale — `truyen-ke` · **đã làm** (`chuong-trinh/cv-b3-03/`)
- Hôm nay tôi học: kể lại một truyện ngắn bằng lời của mình. (B3 · Nói 1, B3 · Nghe 1)
- Nghe: nghe một truyện cổ tích do CVCEC kể lại, xếp tranh theo diễn biến.
- Nói: kể lại truyện, có nhân vật bị hại và được giúp.
- Đọc: đọc truyện, tìm câu cho thấy tính cách nhân vật.
- Viết: viết tóm tắt truyện 5–6 câu.
- Ngữ pháp vui: **bị / được** (bị lừa, được giúp).
- Bưu thiếp: Tranh Đông Hồ – "Đám cưới chuột", giấy điệp.
- nguphap: Bài 23 "Các kiểu vị ngữ và câu bị động" (nhãn Bậc 3).
- Đợt G: đoạn nghe Trâu Con kể lại truyện "Cây khế"; nhiệm vụ **Viết**: tóm tắt một truyện cổ tích 5–8 câu, có bị/được và từ chỉ trình tự.

### cv-b3-04 · Chuyến về quê / A trip to the countryside — `que-huong` · **đã làm** (`chuong-trinh/cv-b3-04/`)
- Hôm nay tôi học: kể về một chuyến đi và giải thích lý do. (B3 · Nói 1, B3 · Nói 2)
- Nghe: nghe bạn kể chuyến về quê, trả lời "vì sao".
- Nói: kể chuyến đi đáng nhớ, nói vì sao nhớ.
- Đọc: đọc bài văn tả làng quê, tìm từ chỉ cảnh vật.
- Viết: viết đoạn kể chuyến đi có nguyên nhân – kết quả.
- Ngữ pháp vui: **vì… nên…**.
- Bưu thiếp: Cánh đồng lúa chín – mùa gặt, trâu trên bờ ruộng.
- nguphap: Bài 14 "Kết từ và quan hệ giữa các ý", Bài 29 "Câu ghép có vế phụ" (nhãn Bậc 3).
- Đợt G: đoạn nghe anh Minh kể chuyến về quê mẹ ở Đồng Tháp (có ghi chú từ miền Nam); nhiệm vụ **Nói**: kể một chuyến đi đáng nhớ có vì…nên.

### cv-b3-05 · Đi lại ở Việt Nam / Travelling around Vietnam — `que-huong` · **đã làm** (`chuong-trinh/cv-b3-05/`)
- Hôm nay tôi học: đặt vé, đặt phòng và xử lý tình huống khi đi lại. (B3 · Nói 3, B3 · Nghe 2)
- Nghe: nghe thông báo ở ga, bến xe, chọn giờ tàu.
- Nói: đặt vé tàu, đặt phòng qua điện thoại; nêu điều kiện.
- Đọc: đọc lịch tàu, xác nhận đặt phòng.
- Viết: viết email ngắn hỏi phòng trống.
- Ngữ pháp vui: **nếu… thì…**.
- Bưu thiếp: Tàu Thống Nhất – Bắc Nam hơn 1.700 km.
- nguphap: Bài 29 "Câu ghép có vế phụ" (nhãn Bậc 3).
- Đợt G: đoạn nghe thông báo ở ga Hà Nội (tàu SE1, tàu SE19 chậm 40 phút); nhiệm vụ **Viết**: email hỏi phòng khách sạn có nếu…thì.

### cv-b3-06 · Đến chơi nhà người Việt / Visiting a Vietnamese home — `dao-duc` · **đã làm** (`chuong-trinh/cv-b3-06/`)
- Hôm nay tôi học: chào hỏi, khen, nhận lời mời và cảm ơn đúng phép lịch sự khi đến chơi nhà. (B3 · Nói 3, B3 · Nghe 2)
- Nghe: nghe cuộc thăm nhà, nhận ra lời mời, lời khuyên.
- Nói: mời, khuyên, nhắc nhẹ: "Bác ngồi đi ạ", "Đừng khách sáo nhé".
- Đọc: đọc mẹo "nhập gia tùy tục" khi đến nhà người Việt.
- Viết: viết lời nhắn cảm ơn sau khi đến chơi.
- Ngữ pháp vui: **nhỉ / chứ / ư** – tình thái thường gặp (Nhà bác đẹp quá nhỉ! Bác khoẻ chứ ạ?); ôn **đi / đừng / nhé** đã học ở Bậc 1 (xếp lại 03-12-2026).
- Bưu thiếp: Mời trà – ấm trà xanh đón khách.
- nguphap: Bài 15 "Tiểu từ, trợ từ và tình thái từ", Bài 37 "Cùng một ý, nói với ai?" (nhãn Bậc 3).
- Đợt G: đoạn nghe Anna đến chơi nhà bố mẹ Lan (quà, lời mời, mời người lớn ăn trước); nhiệm vụ **Nói**: đóng vai khách đến chơi nhà.

### cv-b3-07 · Ca dao, tục ngữ về gia đình / Folk verses and proverbs about family — `ca-dao-tuc-ngu` · **đã làm** (`chuong-trinh/cv-b3-07/`)
- Hôm nay tôi học: nghĩa thường gặp của một số ca dao, tục ngữ quen thuộc về gia đình. (B3 · Đọc 2)
- Nghe: nghe đọc ca dao, chọn hình ảnh được nhắc tới.
- Nói: giải thích một câu tục ngữ bằng lời của mình.
- Đọc: nối câu tục ngữ với tình huống.
- Viết: viết 2–3 câu dùng một câu tục ngữ đã học.
- Ngữ pháp vui: ôn **vì… nên…** (giải thích nghĩa).
- Bưu thiếp: "Công cha như núi Thái Sơn…".
- nguphap: Bài 28 "Câu ghép và các vế ngang hàng" (nhãn Bậc 3).
- Đợt G: đoạn nghe cô giáo giảng "Công cha như núi Thái Sơn", "Anh em như thể tay chân", "Thuận vợ thuận chồng…", "Bán anh em xa…"; nhiệm vụ **Viết**: đoạn 5–8 câu dùng một câu ca dao, tục ngữ và vì…nên.

### cv-b3-08 · Thành ngữ trong đời sống / Idioms in everyday life — `ca-dao-tuc-ngu` · **đã làm** (`chuong-trinh/cv-b3-08/`)
- Hôm nay tôi học: nhận ra và dùng vài thành ngữ quen thuộc trong câu. (B3 · Đọc 2, B3 · Nói 2)
- Nghe: nghe đoạn hội thoại có thành ngữ, chọn nghĩa.
- Nói: kể một tình huống, chèn thành ngữ hợp.
- Đọc: đọc mẩu chuyện, tìm thành ngữ.
- Viết: viết câu dùng thành ngữ cho sẵn.
- Ngữ pháp vui: ôn **mệnh đề với "mà"** (người mà…, việc mà…).
- Bưu thiếp: "Uống nước nhớ nguồn".
- nguphap: Bài 19 "Cụm động từ" (nhãn Bậc 3).
- Đợt G: đoạn nghe hai đồng nghiệp nói chuyện có thành ngữ (thuận buồm xuôi gió, cưỡi ngựa xem hoa, chân ướt chân ráo, đầu voi đuôi chuột, nước đổ đầu vịt); nhiệm vụ **Nói**: kể chuyện có hai thành ngữ và một câu "… mà …".

### cv-b3-09 · Theo bạn thì sao? / What do you think? — `dao-duc` · **đã làm** (`chuong-trinh/cv-b3-09/`)
- Hôm nay tôi học: nêu ý kiến và giải thích lý do. (B3 · Nói 2, B3 · Viết 1)
- Nghe: nghe hai ý kiến trái ngược, chọn lý do của mỗi bên.
- Nói: nêu ý kiến về một tình huống ứng xử, thừa nhận điểm khác.
- Đọc: đọc thư bạn đọc, tìm ý kiến và lý do.
- Viết: viết đoạn nêu ý kiến có "tuy… nhưng…".
- Ngữ pháp vui: **tuy… nhưng…**.
- Bưu thiếp: "Tiên học lễ, hậu học văn".
- nguphap: Bài 28 "Câu ghép và các vế ngang hàng", Bài 14 "Kết từ và quan hệ giữa các ý" (nhãn Bậc 3).
- Đợt G: đoạn nghe chương trình phát thanh "Theo bạn thì sao?" với hai ý kiến trái ngược về việc luôn nhận lời giúp đồng nghiệp; nhiệm vụ **Viết**: đoạn nêu ý kiến có tuy…nhưng.

### cv-b3-10 · Đọc thơ, viết thư / Reading poems, writing letters — `tho-ca` · ôn tập Bậc 3 · **đã làm** (`chuong-trinh/cv-b3-10/`)
- Hôm nay tôi học: viết thư kể lại việc đã xảy ra. (B3 · Viết 2, B3 · Đọc 1)
- Nghe: nghe đọc một bài thơ ngắn do CVCEC viết, chọn cảm xúc.
- Nói: đọc diễn cảm, nói cảm nghĩ.
- Đọc: đọc một lá thư, tìm việc được kể.
- Viết: viết thư cho ông bà kể việc đã qua.
- Ngữ pháp vui: ôn tổng hợp 6 điểm Bậc 3 (vì…nên, nếu…thì, tuy…nhưng, bị/được, "mà", nhỉ/chứ/ư).
- Bưu thiếp: Thể thơ lục bát – câu 6 chữ, câu 8 chữ.
- nguphap: Bài 22 "Câu và nòng cốt chủ – vị", Bài 34 "Ôn tập qua một cuộc gọi" (nhãn Bậc 3).
- Đợt G: đoạn nghe Trâu Con đọc bài thơ lục bát "Thư gửi bà" (CVCEC viết) và nói về vần lục bát; nhiệm vụ **Viết** (ngoại lệ của nhịp chẵn Nói, vì mục tiêu bài là viết thư): thư cho ông bà kể việc đã qua; nút "Bài tiếp" sang cv-b4-01.

---

## Bậc 4 · Trung cấp ("Lên phố")

Ngữ pháp vui Bậc 4 (xếp lại 03-12-2026): sắc thái tinh tế cuối câu mà/cơ/đấy/thôi/kia · càng…càng · không những…mà còn · từ láy · nói gián tiếp (bảo, nói rằng) · liên kết đoạn (trước hết, ngoài ra, cuối cùng).

**Bậc 4 đã làm đủ 10 bài** (Đợt G, 03-12-2026; theo khuôn Bậc 2, nối nhau bằng nút "Bài tiếp", cv-b4-10 nối sang cv-b5-01). Mỗi bài 3 trò × 6 lượt, một đoạn nghe 220–320 tiếng có 4 câu hỏi, một nhiệm vụ Nói (ghi âm trên máy, tự đánh giá) hoặc Viết (máy chỉ chấm hình thức, có bài viết mẫu). Tiếng Anh giảm: nút EN chỉ cho hướng dẫn, gợi ý và từ khó. Nhiệm vụ theo tên bài trong khung thay vì xen kẽ cứng: **Nói** ở bài 01, 03, 05, 06, 08; **Viết** ở bài 02, 04, 07, 09, 10 (vẫn 5 Nói, 5 Viết).

### cv-b4-01 · Môi trường quanh ta / Our environment — `xa-hoi`
- **Đã làm** (`chuong-trinh/cv-b4-01/`, Đợt G 03-12-2026): Nói (nói về thay đổi nơi mình sống, tự ghi âm trên máy, tự đánh giá). Nghe: bản tin phát thanh về buổi dọn rác bãi biển miền Trung. Trò: càng… càng (ôn vì… nên).
- Hôm nay tôi học: nghe bài nói về môi trường và nêu nguyên nhân – hệ quả. (B4 · Nghe 1, B4 · Đọc 1)
- Nghe: nghe phóng sự ngắn về rác nhựa, ghi ý chính.
- Nói: nói về thay đổi ở nơi mình sống.
- Đọc: đọc bài báo ngắn, tìm số liệu và kết luận.
- Viết: viết đoạn nêu nguyên nhân – hệ quả.
- Ngữ pháp vui: **càng… càng…** (thành phố càng đông, rác càng nhiều).
- Bưu thiếp: Ngày Chủ nhật xanh – dọn rác bãi biển.
- nguphap: Bài 25 "Mở rộng nòng cốt câu" (nhãn Bậc 4).

### cv-b4-02 · Công nghệ và mạng xã hội / Technology and social media — `xa-hoi`
- **Đã làm** (`chuong-trinh/cv-b4-02/`, Đợt G 03-12-2026): Viết đoạn 8–12 câu nêu lợi và hại của mạng xã hội. Nghe: phỏng vấn trên đài, chị Mai hài lòng, anh Dũng lo lắng. Bưu thiếp: Chữ Quốc ngữ.
- Hôm nay tôi học: đọc bài báo và nêu lợi, hại của một vấn đề. (B4 · Đọc 1, B4 · Viết 2)
- Nghe: nghe cuộc phỏng vấn, nhận ra thái độ người nói.
- Nói: trao đổi về thói quen dùng điện thoại.
- Đọc: đọc bài báo, phân loại lợi – hại.
- Viết: viết đoạn nêu lợi và hại.
- Ngữ pháp vui: **không những… mà còn…**.
- Bưu thiếp: Chữ Quốc ngữ – từ chữ viết trên giấy tới bàn phím.
- nguphap: Bài 30 "Tách vế và câu ghép nhiều bậc" (nhãn Bậc 4).

### cv-b4-03 · Sống giữa hai nền văn hoá / Living between two cultures — `xa-hoi`
- **Đã làm** (`chuong-trinh/cv-b4-03/`, Đợt G 03-12-2026): Nói (kể chuyện sống giữa hai nền văn hoá – viết cho mọi người sống giữa hai nền văn hoá, không mặc định gốc Việt). Nghe: Sophie (người Pháp ở Hà Nội) và Tuấn (người Việt ở Canada). Trò: mà / cơ / đấy / thôi / kia. Bưu thiếp: Áo dài.
- Hôm nay tôi học: trò chuyện tự nhiên và nhận ra thái độ của người nói. (B4 · Nói 1, B4 · Nghe 2)
- Nghe: nghe hội thoại tự nhiên, đoán thái độ qua từ cuối câu.
- Nói: kể trải nghiệm sống ở hai nền văn hoá.
- Đọc: đọc bài tâm sự, tìm điểm giống – khác.
- Viết: viết đoạn so sánh hai phong tục.
- Ngữ pháp vui: **sắc thái tinh tế cuối câu: mà / cơ / đấy / thôi / kia** (à về Bậc 0, nhé về Bậc 1, nhỉ/chứ/ư về Bậc 3 – xếp lại 03-12-2026).
- Bưu thiếp: Áo dài – trang phục của những ngày quan trọng.
- nguphap: Bài 36 "Người nghe còn hiểu thêm gì?" (nhãn Bậc 4); đọc thêm Bài 15 "Tiểu từ, trợ từ và tình thái từ" (nhãn Bậc 3).

### cv-b4-04 · Chọn cái nào? / Which one to choose? — `lap-luan`
- **Đã làm** (`chuong-trinh/cv-b4-04/`, Đợt G 03-12-2026): Viết đoạn 8–12 câu so sánh hai lựa chọn, nêu ưu – nhược điểm. Nghe: Kevin và Linh bàn thuê căn hộ ở trung tâm hay nhà ở ngoại thành. Bưu thiếp: Xe máy.
- Hôm nay tôi học: so sánh các lựa chọn và nêu ưu, nhược điểm. (B4 · Nói 3, B4 · Viết 2)
- Nghe: nghe hai người bàn chọn nơi ở, ghi ưu – nhược.
- Nói: thuyết phục bạn chọn một phương án.
- Đọc: đọc hai quảng cáo, so sánh.
- Viết: viết đoạn so sánh có kết luận.
- Ngữ pháp vui: ôn **không những… mà còn…** và **càng… càng…**.
- Bưu thiếp: Xe máy – phương tiện của phố phường Việt Nam.
- nguphap: Bài 24 "Câu đơn đặc biệt và câu rút gọn" (nhãn Bậc 4).

### cv-b4-05 · Bản tin ngắn / Short news reports — `xa-hoi`
- **Đã làm** (`chuong-trinh/cv-b4-05/`, Đợt G 03-12-2026): Nói (kể lại bản tin bằng lời gián tiếp). Nghe: bản tin phát thanh buổi sáng (tên phố, nhân vật giả). Trò: bảo / nói rằng / cho biết / hỏi. Bưu thiếp: Loa phường.
- Hôm nay tôi học: nghe bản tin và kể lại lời người khác. (B4 · Nghe 1, B4 · Nói 1)
- Nghe: nghe bản tin, chọn ý đúng.
- Nói: kể lại bản tin bằng lời gián tiếp.
- Đọc: đọc tin vắn, tìm ai – làm gì – ở đâu – khi nào.
- Viết: viết lại một câu nói trực tiếp thành gián tiếp.
- Ngữ pháp vui: **nói gián tiếp** (bảo, nói rằng, cho biết).
- Bưu thiếp: Loa phường – "Thông báo… thông báo…".
- nguphap: Bài 35 "Câu nói trực tiếp điều gì?" (nhãn Bậc 4).

### cv-b4-06 · Thuyết trình ngắn / A short presentation — `lap-luan`
- **Đã làm** (`chuong-trinh/cv-b4-06/`, Đợt G 03-12-2026): Nói (thuyết trình 2 phút có mở – thân – kết; đổi chỗ với cv-b4-09 vì tên bài là "Thuyết trình ngắn"). Nghe: bài thuyết trình của Anna về chợ nổi Cái Răng, cây bẹo. Bưu thiếp: Hội Lim – quan họ.
- Hôm nay tôi học: thuyết trình ngắn và trả lời câu hỏi. (B4 · Nói 2)
- Nghe: nghe một bài thuyết trình mẫu, đánh dấu từ nối.
- Nói: thuyết trình 2 phút có mở – thân – kết.
- Đọc: đọc dàn ý, sắp xếp các ý.
- Viết: viết dàn ý thuyết trình.
- Ngữ pháp vui: **liên kết đoạn** (trước hết, ngoài ra, cuối cùng).
- Bưu thiếp: Hội Lim – hát quan họ đối đáp.
- nguphap: Bài 27 "Câu trong văn bản" (nhãn Bậc 4).

### cv-b4-07 · Phố phường và làng quê / Town and village life — `xa-hoi`
- **Đã làm** (`chuong-trinh/cv-b4-07/`, Đợt G 03-12-2026): Viết đoạn tả cảnh 8–12 câu, máy kiểm có từ láy ánh sáng, âm thanh, cảnh người, mùi/cảm xúc. Nghe: bác Hưng kể phiên chợ quê ngày xưa. Bưu thiếp: Gánh hàng rong.
- Hôm nay tôi học: miêu tả cảnh vật, âm thanh cho sống động. (B4 · Viết 1, B4 · Đọc 1)
- Nghe: nghe đoạn tả phố chợ, chọn từ láy nghe được.
- Nói: tả nơi mình sống bằng từ láy.
- Đọc: đọc đoạn văn miêu tả, tìm từ láy và sắc thái.
- Viết: viết đoạn tả cảnh có ít nhất 4 từ láy.
- Ngữ pháp vui: **từ láy** (lấp lánh, rì rào, tấp nập).
- Bưu thiếp: Gánh hàng rong – tiếng rao trên phố.
- nguphap: Bài 5 "Ranh giới từ và sự biến đổi nghĩa" (nhãn Bậc 4); đọc thêm Bài 4 "Từ láy và sắc thái biểu đạt" (nhãn Bậc 3).

### cv-b4-08 · Từ Hán-Việt quanh ta / Sino-Vietnamese words around us — `xa-hoi`
- **Đã làm** (`chuong-trinh/cv-b4-08/`, Đợt G 03-12-2026): Nói (kể lại lời hướng dẫn viên bằng lời gián tiếp; theo khung "Nói: kể lại lời người khác"). Nghe: hướng dẫn viên ở Bảo tàng Dân tộc học Việt Nam. Trò: chọn từ Hán-Việt / thuần Việt hợp văn cảnh, yếu tố gia / quốc / hải / sơn. Bưu thiếp: Câu đối Tết.
- Hôm nay tôi học: từ Hán-Việt thường gặp và hàm ý đơn giản. (B4 · Đọc 2)
- Nghe: nghe câu có từ Hán-Việt, chọn nghĩa.
- Nói: kể lại lời người khác dùng từ Hán-Việt.
- Đọc: đoán nghĩa từ theo yếu tố (học, gia, quốc…).
- Viết: viết câu dùng cặp từ thuần Việt – Hán-Việt hợp văn cảnh.
- Ngữ pháp vui: ôn **nói gián tiếp** và **từ láy** (so với từ Hán-Việt).
- Bưu thiếp: Câu đối Tết – chữ Hán, chữ Nôm, chữ Quốc ngữ.
- nguphap: Bài 6 "Từ vay mượn và dạng ghép", Bài 16 "Thực từ, hư từ và chuyển di từ loại" (nhãn Bậc 4).

### cv-b4-09 · Viết bài nêu quan điểm / Writing an opinion piece — `lap-luan`
- **Đã làm** (`chuong-trinh/cv-b4-09/`, Đợt G 03-12-2026): Viết bài 3 đoạn nêu quan điểm, 9–14 câu (luận điểm – dẫn chứng – phản bác – kết luận). Nghe: Hùng và Emma tranh luận học trực tuyến hay học ở lớp. Bưu thiếp: Văn Miếu – Quốc Tử Giám.
- Hôm nay tôi học: viết bài rõ ràng, chi tiết, giải thích quan điểm của mình. (B4 · Viết 1)
- Nghe: nghe tranh luận ngắn, ghi luận điểm.
- Nói: trình bày quan điểm có dẫn chứng.
- Đọc: đọc bài nghị luận mẫu, tìm luận điểm – dẫn chứng – kết luận.
- Viết: viết bài 3 đoạn nêu quan điểm.
- Ngữ pháp vui: ôn **liên kết đoạn** và **không những… mà còn…**.
- Bưu thiếp: Văn Miếu – Quốc Tử Giám, bia tiến sĩ.
- nguphap: Bài 21 "Phân tích câu thành cụm từ" (nhãn Bậc 4).

### cv-b4-10 · Tranh luận lịch sự / Polite debate — `lap-luan` · ôn tập Bậc 4
- **Đã làm** (`chuong-trinh/cv-b4-10/`, Đợt G 03-12-2026): Viết đoạn 8–12 câu tổng kết hai ý kiến. Nghe: họp tổ dân phố về khu đất trống (tên giả). Trò: ôn 6 điểm Bậc 4, đồng ý / phản đối lịch sự. Bưu thiếp: ca dao "Một cây làm chẳng nên non". Nút "Bài tiếp" nối sang cv-b5-01.
- Hôm nay tôi học: trao đổi trôi chảy, đồng ý hoặc phản đối một cách lịch sự. (B4 · Nói 1, B4 · Nói 3)
- Nghe: nghe cuộc tranh luận, nhận ra thái độ qua từ cuối câu.
- Nói: tranh luận theo cặp về một chủ đề quen.
- Đọc: đọc biên bản ngắn, tóm tắt ý mỗi bên.
- Viết: viết đoạn tổng kết hai ý kiến.
- Ngữ pháp vui: ôn tổng hợp 6 điểm Bậc 4.
- Bưu thiếp: "Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao".
- nguphap: Bài 26 "Thành phần phụ của từ", Bài 17 "Từ và cụm từ" (nhãn Bậc 4).

---

## Bậc 5 · Cao cấp ("Văn Miếu")

Ngữ pháp vui Bậc 5: thành ngữ trong câu · bị động trang trọng · văn viết và văn nói · tuy nhiên/do đó/mặt khác · xưng hô trong thư và email · nhấn mạnh (chính, đến cả).

**Đã làm đủ 10 bài** (Đợt G, 03-12-2026; nối nhau bằng nút "Bài tiếp", cv-b5-10 về trang chủ). Nhiệm vụ xen kẽ: bài lẻ **Viết**, bài chẵn **Nói**; hướng dẫn trong bài chỉ bằng tiếng Việt, tiếng Anh ở nhãn nút và phản hồi.

Ngữ pháp tiếng Việt (nguphap) chưa có bài nhãn Bậc 5: các bài dưới đây ghi rõ nhãn bậc để đọc thêm.

### cv-b5-01 · Email trang trọng / Formal emails — `cong-viec` · **đã làm** (`chuong-trinh/cv-b5-01/`)
- Hôm nay tôi học: viết email trang trọng: xưng hô đúng vai, mở đầu và kết thư đúng phép. (B5 · Viết 2)
- Nghe: nghe tin nhắn thoại công việc, ghi việc cần làm.
- Nói: gọi điện cho văn phòng, xưng hô đúng vai.
- Đọc: đọc ba email, nhận ra mức trang trọng.
- Viết: viết email xin gặp, mở đầu – kết thư đúng phép.
- Ngữ pháp vui: **xưng hô trong thư và email** (Kính gửi…, Trân trọng…).
- Bưu thiếp: Thư tay ngày xưa – "Kính thư".
- nguphap: đọc thêm Bài 12 "Đại từ và cách xưng hô" (nhãn Bậc 2), Bài 37 "Cùng một ý, nói với ai?" (nhãn Bậc 3).
- Đợt G: nghe tin nhắn thoại của thư ký báo dời lịch họp; nhiệm vụ **Viết**: email trang trọng xác nhận lịch họp gửi bà giám đốc (Kính gửi…, Trân trọng…).

### cv-b5-02 · Phỏng vấn xin việc / Job interviews — `cong-viec` · **đã làm** (`chuong-trinh/cv-b5-02/`)
- Hôm nay tôi học: giới thiệu bản thân khi phỏng vấn, nêu điểm mạnh kèm dẫn chứng. (B5 · Nói 3, B5 · Nói 2)
- Nghe: nghe buổi phỏng vấn mẫu, nhận ra câu hỏi mở.
- Nói: trả lời phỏng vấn, nhấn mạnh điểm mạnh.
- Đọc: đọc tin tuyển dụng, tìm yêu cầu.
- Viết: viết thư xin việc ngắn.
- Ngữ pháp vui: **nhấn mạnh** (chính, đến cả).
- Bưu thiếp: Làng nghề – "Chính bàn tay người thợ làm nên tiếng tăm".
- nguphap: đọc thêm Bài 15 "Tiểu từ, trợ từ và tình thái từ" (nhãn Bậc 3).
- Đợt G: nghe buổi phỏng vấn ứng viên điều phối tour; nhiệm vụ **Nói**: trả lời phỏng vấn, nhấn mạnh bằng “chính”, “đến cả… cũng”.

### cv-b5-03 · Họp bàn: đồng ý và phản bác / Meetings: agreeing and disagreeing — `cong-viec` · **đã làm** (`chuong-trinh/cv-b5-03/`)
- Hôm nay tôi học: đồng ý, phản bác lịch sự và viết bản tóm tắt cuộc họp có lập luận nhiều chiều. (B5 · Nói 2, B5 · Nghe 1)
- Nghe: nghe cuộc họp, nhận ra ý không nói thẳng.
- Nói: đóng vai họp bàn, đưa ý kiến trái chiều lịch sự.
- Đọc: đọc biên bản họp, tìm quyết định.
- Viết: viết đoạn tóm tắt cuộc họp có liên từ lập luận.
- Ngữ pháp vui: **tuy nhiên / do đó / mặt khác**.
- Bưu thiếp: Đình làng – nơi dân làng họp bàn việc chung.
- nguphap: đọc thêm Bài 27 "Câu trong văn bản" (nhãn Bậc 4).
- Đợt G: nghe cuộc họp nhóm tiếp thị chọn cách quảng bá; nhiệm vụ **Viết**: đoạn tóm tắt cuộc họp dùng tuy nhiên / do đó / mặt khác.

### cv-b5-04 · Những mốc lịch sử Việt Nam / Milestones in Vietnamese history — `lich-su` · **đã làm** (`chuong-trinh/cv-b5-04/`)
- Hôm nay tôi học: đọc, tóm tắt bài giới thiệu lịch sử và thuyết minh ngắn về một mốc lịch sử. (B5 · Đọc 1)
- Nghe: nghe bài giới thiệu lịch sử, xếp mốc thời gian.
- Nói: thuyết minh ngắn về một mốc lịch sử.
- Đọc: đọc văn bản dài, tóm tắt từng đoạn.
- Viết: viết đoạn thuyết minh dùng câu bị động.
- Ngữ pháp vui: **bị động trang trọng** (được xây dựng vào…, do… khởi công).
- Bưu thiếp: Đền Hùng – Giỗ Tổ mùng 10 tháng Ba.
- nguphap: đọc thêm Bài 23 "Các kiểu vị ngữ và câu bị động" (nhãn Bậc 3).
- Đợt G: nghe bài giới thiệu Văn Miếu – Quốc Tử Giám (1070, bia tiến sĩ); nhiệm vụ **Nói**: thuyết minh một mốc lịch sử bằng câu bị động.

### cv-b5-05 · Di sản văn hoá / Cultural heritage — `lich-su` · **đã làm** (`chuong-trinh/cv-b5-05/`)
- Hôm nay tôi học: viết bài thuyết minh ba đoạn về một di sản, rõ ràng và đúng văn phong. (B5 · Viết 1, B5 · Viết 2)
- Nghe: nghe hướng dẫn viên, chọn thông tin chính.
- Nói: giới thiệu một di sản như hướng dẫn viên.
- Đọc: đọc bài thuyết minh, tìm từ Hán-Việt chuyên đề.
- Viết: viết bài thuyết minh 3 đoạn.
- Ngữ pháp vui: ôn **bị động trang trọng** và **văn viết**.
- Bưu thiếp: Phố cổ Hội An – đèn lồng, chùa Cầu.
- nguphap: đọc thêm Bài 6 "Từ vay mượn và dạng ghép" (nhãn Bậc 4).
- Đợt G: nghe hướng dẫn viên ở phố cổ Hội An; nhiệm vụ **Viết**: bài thuyết minh 3 đoạn về một di sản.

### cv-b5-06 · Đọc truyện ngắn Việt Nam / Reading Vietnamese short stories — `van-hoc` · **đã làm** (`chuong-trinh/cv-b5-06/`)
- Hôm nay tôi học: đọc truyện ngắn, phân biệt lời kể với lời thoại và nhận ra hàm ý của chi tiết. (B5 · Đọc 1, B5 · Đọc 2)
- Nghe: nghe đọc trích đoạn, nhận ra giọng kể và lời thoại.
- Nói: bàn về nhân vật, chi tiết, hàm ý.
- Đọc: đọc truyện ngắn (CVCEC viết hoặc tác phẩm đã hết hạn bản quyền).
- Viết: chuyển một đoạn lời thoại thành lời kể.
- Ngữ pháp vui: **văn viết và văn nói**.
- Bưu thiếp: Sách và tủ sách gia đình – "Nét chữ nết người".
- nguphap: đọc thêm Bài 24 "Câu đơn đặc biệt và câu rút gọn" (nhãn Bậc 4).
- Đợt G: trích ngắn Thạch Lam "Hai đứa trẻ", Nam Cao "Lão Hạc" (đã hết hạn bản quyền, có ghi nguồn); nghe truyện CVCEC viết "Chiếc áo len"; nhiệm vụ **Nói**: bàn về chi tiết, hàm ý.

### cv-b5-07 · Thơ lục bát / Lục bát poetry — `van-hoc` · **đã làm** (`chuong-trinh/cv-b5-07/`)
- Hôm nay tôi học: nhịp, vần, cảm xúc trong thơ lục bát và viết một cặp lục bát đơn giản. (B5 · Đọc 2)
- Nghe: nghe ngâm thơ, nhận ra nhịp 6 – 8.
- Nói: đọc diễn cảm, bình một hình ảnh.
- Đọc: đọc thơ lục bát (văn học dân gian, tác phẩm hết hạn bản quyền hoặc CVCEC viết).
- Viết: viết 2 câu lục bát đúng luật vần.
- Ngữ pháp vui: ôn **văn viết và văn nói**, **nhấn mạnh**.
- Bưu thiếp: Ngâm thơ – giọng ngâm ngày Tết, ngày hội.
- nguphap: đọc thêm Bài 4 "Từ láy và sắc thái biểu đạt" (nhãn Bậc 3).
- Đợt G: ca dao, hai câu mở đầu Truyện Kiều, hai câu "Thề non nước" (Tản Đà) và hai cặp lục bát CVCEC viết; nghe bài giới thiệu luật lục bát; nhiệm vụ **Viết**: sáng tác cặp lục bát và giải thích vần, hình ảnh.

### cv-b5-08 · Thành ngữ trong văn chương và báo chí / Idioms in literature and the press — `van-hoc` · **đã làm** (`chuong-trinh/cv-b5-08/`)
- Hôm nay tôi học: hiểu và dùng thành ngữ đúng văn cảnh khi bình luận. (B5 · Đọc 2, B5 · Nói 1)
- Nghe: nghe bình luận có thành ngữ, chọn nghĩa.
- Nói: dùng thành ngữ trong lời bình luận.
- Đọc: tìm thành ngữ trong bài báo, giải thích tác dụng.
- Viết: viết đoạn bình luận dùng 2 thành ngữ.
- Ngữ pháp vui: **thành ngữ trong câu** (vị trí, kết hợp từ).
- Bưu thiếp: "Nước chảy đá mòn".
- nguphap: chưa có bài liên quan.
- Đợt G: nghe lời bình luận về làng gốm khôi phục nghề (7 thành ngữ); nhiệm vụ **Nói**: bình luận trên đài, dùng ít nhất hai thành ngữ.

### cv-b5-09 · Báo cáo và bài luận / Reports and essays — `cong-viec` · **đã làm** (`chuong-trinh/cv-b5-09/`)
- Hôm nay tôi học: viết bài luận có mở bài, thân bài, kết bài và lập luận chặt chẽ. (B5 · Viết 1)
- Nghe: nghe bài trình bày số liệu, ghi chú.
- Nói: trình bày một báo cáo ngắn.
- Đọc: đọc bài luận mẫu, tìm cấu trúc lập luận.
- Viết: viết bài luận có mở – thân – kết, liên từ lập luận.
- Ngữ pháp vui: ôn **tuy nhiên / do đó / mặt khác** và **văn viết**.
- Bưu thiếp: Thư viện Quốc gia – "Học, học nữa, học mãi".
- nguphap: đọc thêm Bài 27 "Câu trong văn bản", Bài 30 "Tách vế và câu ghép nhiều bậc" (nhãn Bậc 4).
- Đợt G: nghe trình bày số liệu khảo sát (giả định) của câu lạc bộ đọc sách; nhiệm vụ **Viết**: bài luận "Học trực tuyến: lợi ích và hạn chế" có mở – thân – kết.

### cv-b5-10 · Bàn luận một vấn đề / Discussing an issue — `lich-su` · ôn tập Bậc 5 · **đã làm** (`chuong-trinh/cv-b5-10/`)
- Hôm nay tôi học: bàn luận một vấn đề bằng tiếng Việt, có dẫn chứng và phản biện. (B5 · Nói 2, B5 · Nói 3)
- Nghe: nghe chương trình bàn tròn, tóm tắt các ý.
- Nói: bàn luận theo nhóm về giữ gìn tiếng Việt ở nước ngoài.
- Đọc: đọc bài nghị luận nhiều chiều.
- Viết: viết bài nghị luận ngắn.
- Ngữ pháp vui: ôn tổng hợp 6 điểm Bậc 5.
- Bưu thiếp: "Nhập gia tùy tục".
- nguphap: đọc thêm Bài 36 "Người nghe còn hiểu thêm gì?" (nhãn Bậc 4).
- Đợt G: nghe chương trình bàn tròn về giữ gìn và lan toả tiếng Việt ở nước ngoài; nhiệm vụ **Nói**: phát biểu ở toạ đàm, dùng ít nhất ba điểm ngữ pháp Bậc 5; nút cuối "Hoàn thành Bậc 5 · Về trang chủ" (tham chiếu Khung năng lực, không phải chứng chỉ).

---

## Ghi chú cho người soạn

- Mỗi bài mới: sao chép `chuong-trinh/cv-b2-01/`, sửa `data.js` (const `BAI_HOC`), đặt `href` cho bài trong `chuong-trinh/muc-luc.js`, chạy `node tools/thieu_tieng.js` để thêm câu vào `giong-ai/can-doc.tsv` (robot giọng AI Kore đọc dần), rồi `node tools/thieu_tieng.js --gan` khi đã có tệp.
- Kết quả gửi lên cổng: `TTV.ghiKetQua({ bai: "cv-b2-01", hoatDong: "chon-tranh" | "xep-cau" | "dien-tu" | "nghe" | "noi" | "viet", soTroChoi: 5, … })`. Nhiệm vụ nói/viết không gửi chữ hay âm thanh của người học (không có `cau`). Khi CVCEC duyệt, thêm nhãn `{ ma: "cv-b2-(0[1-9]|10)", bac: 2, … }` vào `TTV_LO_TRINH.nhanBai.vuihoc` (mau-chung) và tên vào `TEN_LUAT` của cổng.
- Bài `cv-…` không tạo khoá localStorage nào. Bản ghi âm (nhiệm vụ Nói) và bài viết (nhiệm vụ Viết) chỉ nằm trong bộ nhớ trang.
- Kiểm tra dữ liệu trước khi đẩy: `node tools/kiem-cv.js` (kiểm cả bài Bậc 0–1 người lớn, tuyến dv và bài xếp bậc).
