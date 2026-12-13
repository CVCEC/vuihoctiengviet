# Tiếng Việt theo bậc – Chương trình CVCEC

Góc học "Tiếng Việt theo bậc – Chương trình CVCEC" (EN "Vietnamese by level – CVCEC programme"; id góc `vuihoc`) của Lộ trình 15+, thuộc dự án phi lợi nhuận Trường Tiếng Việt Của Em (CVCEC). Toàn bộ bài học do trường tự biên soạn, tham chiếu Khung năng lực tiếng Việt dùng cho người nước ngoài (TT 17/2015/TT-BGDĐT) – tham chiếu, không phải chứng chỉ.

Trang web: https://vuihoctiengviet.cvcec.org (tên miền giữ nguyên; kho mã: github.com/CVCEC/vuihoctiengviet)

## Gỡ sách "Vui học tiếng Việt" (CVCEC quyết định 13-12-2026)
- Hai quyển sách *Vui học tiếng Việt* (Quyển 1 = Bậc 0, Quyển 2 = Bậc 1) đã gỡ hẳn khỏi trang (chỉ được cho phép bằng lời; CVCEC làm hồ sơ bảo hộ sản phẩm). Đã xoá `quyen-1/`, `quyen-2/` (bài, ảnh, âm thanh), `nguon-am-thanh/`, bộ máy bài của sách (`assets/js/engine.js`, `dang/`, `khoa.js`, `mo-rong.js`, `muc-luc.js`), công cụ chỉ dùng cho sách và các tệp `am-ai/` chỉ sách dùng.
- Địa chỉ cũ không gãy: `quyen-1/`, `quyen-1/bai-NN/` chuyển về `/#bac-0`; `quyen-2/…` về `/#bac-1` (trang chuyển hướng nhẹ, cùng tab); đường dẫn khác không còn thì `404.html` đưa về trang góc. Hash cũ của trang chủ: `#quyen-1` → Bậc 0, `#quyen-2` → Bậc 1, `#cvcec` / `#nang-cao` → Bậc 2.
- Khoá localStorage cũ của sách (`vhtv:q1:bNN`, `vhtv:q2:bNN`, `vhtv:mo…`, `vhtv:viet:qN-bNN`, khoá kỉ lục `vhtv:q…`) KHÔNG xoá, không đổi; chỉ không hiện nữa. Mã bài cũ `q1-bNN`, `q2-bNN` trong tài khoản người học vẫn còn nhưng Lộ trình không đếm.
- Bậc 0–1 nay là bài CVCEC: `cv-b0-01…10` (Bậc 0), `cv-b1-01…12` (Bậc 1). Khách học thử: `cv-b0-01`.

## Cấu trúc
```
index.html                 Trang chủ góc: Bậc 0 → Bậc 5, tuyến Đọc – viết, nút bài xếp bậc (#bac-0 … #bac-5, #doc-viet)
chuong-trinh/muc-luc.js    Mục lục (CV_MUC_LUC Bậc 2–5, CV_MUC_LUC_THEM Bậc 0–1 và tuyến dv, CV_NGU_PHAP_VUI)
chuong-trinh/cv.js, cv.css Bộ máy vòng học 5 bước
chuong-trinh/<mã>/         Một bài: index.html, data.js (BAI_HOC), am-ai.js (bảng câu → tệp giọng)
chuong-trinh/xep-bac/      Bài xếp bậc (18 câu, chỉ gợi ý; khoá vuihoc:xep-bac)
trung-cap/bai-01/          Bậc 3 · Bài 1 "Tết ở nhà em" (mã tc-b01, giữ đường dẫn)
quyen-1/, quyen-2/         Chỉ còn trang chuyển hướng (sách đã gỡ)
assets/js/song-ngu*.js     Song ngữ VI / EN
am-ai/, giong-ai/          Tệp giọng VieNeu-TTS tạm (tới khi có bản thu người thật), danh sách câu cần đọc
tools/kiem-cv.js           Kiểm tra dữ liệu mọi bài (chạy trước khi đẩy)
tools/thieu_tieng.js       Liệt kê câu cần thu âm, gắn tệp giọng đã có vào am-ai.js
```

Không cần tài khoản, không thu thập dữ liệu: các bài cv-…, dv-… không tạo khoá localStorage nào; kết quả gửi qua `TTV.ghiKetQua({ bai: "cv-b2-01", hoatDong, soTroChoi, diem, diemToiDa, sao, thoiGianGiay })` của bộ mẫu chung, cổng ghi vào tài khoản (ngoài cổng hoặc học thử thì không gửi gì).

Giọng đọc (CVCEC 13-12-2026): giọng chuẩn của trường do người thật thu trực tiếp. Tới khi có bản thu, tệp `am-ai/<mã>.mp3` là giọng VieNeu-TTS "Ngọc Huyền" (mọi câu ở đây là câu bài; góc không có lời Trâu Con), tạo bằng robot `giong-ai.yml` → `tools/giong_vieneu.py` (gói vieneu 3.8.7, chạy CPU trên GitHub Actions, không cần khoá API); giọng Gemini Kore cũ đã thay hết. Câu chưa có tệp thì `TTV.phat` tạm đọc bằng giọng máy của thiết bị.

## Song ngữ VI / EN (29-11-2026)
- Ngôn ngữ theo bộ mẫu chung (một nguồn sự thật): `TTV.ngonNgu()` và sự kiện `ttv-ngon-ngu` (trong khung của cổng, cổng báo ngôn ngữ cho góc). Không thêm khoá localStorage; trước khi bộ mẫu (defer) chạy xong, trang chỉ đọc khoá `ttv-ngon-ngu` của bộ mẫu.
- `assets/js/song-ngu.js`: khi chọn English, mọi chữ hướng dẫn / giao diện (chữ, `aria-label`, `title`, `placeholder`, `alt`) có trong bảng được đổi sang tiếng Anh, kể cả chữ vẽ sau; đổi lại VI thì trả đúng chữ gốc. Câu chữ bài học (từ, câu, bài đọc) không có trong bảng nên giữ tiếng Việt và được gắn `lang="vi"`; `<html lang>` theo ngôn ngữ đang chọn.
- Bảng chuỗi: `assets/js/song-ngu-chung.js` (giao diện chung, mẫu câu có số / tên). Trong bản tiếng Anh, `⟪…⟫` đánh dấu chữ tiếng Việt giữ nguyên. Bài Chương trình CVCEC tự có bản tiếng Anh trong `data.js` (trường `en`, `nutEn`…).
- Khối giới thiệu dài viết sẵn hai bản: `data-nn="vi"` / `data-nn="en"` (CSS trong `site.css` ẩn bản không dùng).

## Chương trình CVCEC · Bậc 2–5 (CVCEC duyệt 30-11-2026)
- (Lịch sử) Từ 30-11-2026 đến 13-12-2026, Bậc 0–1 dùng sách *Vui học tiếng Việt* Quyển 1–2; Bậc 2–5 là **Chương trình CVCEC**. Từ 13-12-2026 sách đã gỡ, xem mục đầu.
- Khung 40 chủ điểm (10 mỗi bậc), Ngữ pháp vui, bưu thiếp, bài liên quan ở nguphap: `CHUONG-TRINH-CVCEC.md`. Mục lục: `chuong-trinh/muc-luc.js`.
- Bộ máy vòng học 5 bước: `chuong-trinh/cv.js`, `chuong-trinh/cv.css` (dựa trên `trung-cap/tc.css`). Bài mẫu: `chuong-trinh/cv-b2-01/` (`data.js` + `am-ai.js`). Bậc 2 đã đủ 10 bài `chuong-trinh/cv-b2-01` … `cv-b2-10` (cùng khuôn trang, chỉ khác `data.js`; nút "Bài tiếp" ở `tiep.href`). Bài "Tết ở nhà em" (`trung-cap/bai-01`, mã `tc-b01`) xếp vào Bậc 3 của chương trình, giữ mã và đường dẫn.
- Giọng đọc: câu của bài cv nằm trong `giong-ai/can-doc.tsv` (`node tools/thieu_tieng.js`), tệp gắn bằng `--gan` vào `chuong-trinh/<bài>/am-ai.js`; câu chưa có tệp thì `TTV.phat` tạm đọc bằng giọng máy.
- Các khối giới thiệu dài của trang chủ (Tổng quan, Bạn đồng hành, Hướng dẫn cha mẹ & thầy cô) đã chuyển sang Sổ tay học tập của cổng (`https://vietclass.cvcec.org/guide-book/#goc-vuihoc`, nút "Sổ tay hướng dẫn / Guide book").

## Đợt D (03-12-2026): Bậc 0–1 cho người lớn, tuyến Đọc – viết, bài xếp bậc
CVCEC duyệt các điểm sửa theo bình duyệt chuyên môn. Chi tiết: `CHUONG-TRINH-CVCEC.md`, mục "Đợt D".
- **Ngữ pháp vui xếp lại** theo thứ tự học tự nhiên (6 điểm mỗi bậc, Bậc 0–5): ạ, à về Bậc 0; nhé/đi/đừng và muốn/thích/cần về Bậc 1; loại từ (Bậc 1 cơ bản, Bậc 2 mở rộng, Bậc 3 ôn); nhỉ/chứ/ư ở Bậc 3; sắc thái tinh tế ở Bậc 4. Dữ liệu: `CV_NGU_PHAP_VUI` trong `chuong-trinh/muc-luc.js`. `cv-b2-01` giữ nguyên lượt chơi, nay là bài "ôn và mở rộng" muốn/thích/cần.
- **Lượt "đã / sẽ"** của cv-b2-04, 05, 09, 10: câu có từ chỉ thời gian chấp nhận cả có và không có "đã"/"sẽ" (lựa chọn "(không cần từ)", trường `cungDung`, ghi chú song ngữ `ghiChu`).
- **Bài mẫu, chờ CVCEC duyệt** (trang chủ, phần Chương trình CVCEC):
  - `chuong-trinh/cv-b0-01/` "Xin chào, tôi là…" và `chuong-trinh/cv-b1-01/` "Tôi muốn mua…" – nhóm "Bậc 0–1 cho người lớn (bài mẫu)".
  - `chuong-trinh/dv-01/` "Từ tiếng nói đến chữ viết" – tuyến "Đọc – viết cho người đã nói được" (từ 13 tuổi).
  - Bộ máy chung `chuong-trinh/cv.js`; trường mới tuỳ chọn: `nutEn` (nút EN bật nghĩa tiếng Anh), `en` mỗi lượt, `doanNghe.dich`, `chonEn`, `mauEn`, `cungDung`, `ghiChu`, `bieu`/`boiCanh`, `doc: false`, `mau.noi`, `tiep.nhan`.
- **Bài xếp bậc** `chuong-trinh/xep-bac/` (nút "Làm bài xếp bậc" / "Placement check" trên danh sách bài): 18 câu, 5–8 phút, Bậc 0 → Bậc 3; gợi ý Bậc 0 / 1 / 2 / 3 hoặc tuyến Đọc – viết (nghe tốt, đọc yếu). Chấm: `XB.cham` trong `xep-bac.js`.
- **Khoá lưu mới (một khoá duy nhất):** `vuihoc:xep-bac` = `b0` | `b1` | `b2` | `b3` | `dv` – bậc gợi ý gần nhất của bài xếp bậc, chỉ trên máy này, để trang nhắc lại lần sau. Câu trả lời không được lưu hay gửi đi; bài xếp bậc không gọi `TTV.ghiKetQua`. Các bài cv-…, dv-… vẫn không tạo khoá nào.
- Kiểm tra: `node tools/kiem-cv.js` (mọi bài cv-b0…b5, dv, và bài xếp bậc với 5 hồ sơ trả lời). Câu cần đọc: `node tools/thieu_tieng.js` (nay gồm dv-NN và câu nghe của bài xếp bậc).
