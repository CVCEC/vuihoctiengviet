# Giọng đọc AI

Câu của Chương trình CVCEC (chuong-trinh/) chưa có bản thu đang tạm đọc bằng giọng AI (Google Gemini).

**13-12-2026 (CVCEC):** giọng chuẩn của trường do người thật thu trực tiếp; **không tạo thêm giọng AI**. Robot `giong-ai.yml` đã tắt chạy tự động. Tệp giọng AI đã có giữ tạm cho tới khi có bản thu thay thế; `can-doc.tsv` dùng làm danh sách câu cần thu âm. Sách *Vui học tiếng Việt* (Quyển 1–2) đã gỡ cùng ngày, các tệp giọng chỉ dùng cho sách cũng đã xoá.

- `can-doc.tsv` – mọi câu cần đọc (tạo bằng `node tools/thieu_tieng.js`).
- `../am-ai/<mã>.mp3` – file tiếng; mỗi câu dùng chung cho mọi bài có câu đó.
- `kiem-tra.tsv` – Whisper nghe lại từng câu (điểm giống chữ 0–1).
- `index.html` – trang nghe thử tất cả câu, câu điểm thấp có viền cam.
- `bo.txt` – mã những câu muốn bỏ (đọc sai): mỗi dòng một mã. Xoá file mp3 của mã đó để đọc lại.
- `chay.txt` – cài đặt lần chạy (robot `.github/workflows/giong-ai.yml` chỉ còn chạy tay).
- `trang-thai.md` – kết quả lần chạy gần nhất.

Khoá API để trong GitHub secret `GEMINI_API_KEY`, không bao giờ ghi vào kho mã.
