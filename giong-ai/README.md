# Giọng đọc VieNeu-TTS (tạm, tới khi có giọng người thu)

**CVCEC 13-12-2026:** giọng chuẩn của trường do người thật thu trực tiếp. Tới khi có bản thu, câu của Chương trình CVCEC (chuong-trinh/) đọc bằng giọng **VieNeu-TTS v3 Turbo** (gói `vieneu` 3.8.7, Apache-2.0), giọng nữ **"Ngọc Huyền"**. Góc này không có lời Trâu Con nên không dùng giọng nam "Hải Đăng". Giọng Gemini (Kore) cũ đã thay hết; tên tệp giữ nguyên (mã = sha1("Kore|câu"), CV.GIONG vẫn là "Kore" để không đổi tên tệp).

- `can-doc.tsv` – mọi câu cần đọc (tạo bằng `node tools/thieu_tieng.js`); cũng là danh sách câu cần thu âm.
- `../am-ai/<mã>.mp3` – tệp tiếng (mono 64 kb/s); mỗi câu dùng chung cho mọi bài có câu đó.
- `chay.txt` – cài đặt cho robot (`.github/workflows/giong-ai.yml` → `tools/giong_vieneu.py`). Robot chạy khi sửa chay.txt / can-doc.tsv / bo.txt, hoặc bấm tay; danh sách dài thì tự gọi lượt sau.
- `vieneu.tsv` – sổ tệp robot đã tạo (giọng, độ dài, ngày). `vieneu-kiem-tra.tsv` – tệp robot thấy cần nghe lại (câm, quá ngắn, quá dài).
- Sau mỗi lần lưu, robot chạy `tools/gan_giong.py` → `node tools/thieu_tieng.js --gan` để gắn tệp vào `chuong-trinh/<bài>/am-ai.js` và viết `index.html`.
- `index.html` – trang nghe thử tất cả câu.
- `bo.txt` – mã những câu không tạo, không ghi đè (mỗi dòng một mã).
- `trang-thai.md`, `nhat-ky.txt` – kết quả lần chạy gần nhất.

Không cần khoá API.
