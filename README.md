# Vui học tiếng Việt – bản tương tác

Phiên bản số hoá tương tác của bộ sách **Vui học tiếng Việt** (Quyển 1, 2), do CVCEC – Trường Tiếng Việt Của Em thực hiện với sự đồng ý của Nhà xuất bản Đại học Sư phạm TP. Hồ Chí Minh, thuộc dự án phi lợi nhuận Trường Tiếng Việt Của Em.

Trang web: https://vuihoctiengviet.cvcec.org (kho mã: github.com/CVCEC/vuihoctiengviet)

## Nguồn nội dung
- Sách: *Vui học tiếng Việt* – Nguyễn Minh Thuyết, Nguyễn Khánh Hà và cộng sự, NXB Đại học Sư phạm TP. Hồ Chí Minh; Vietnamese Network – Hội Người Việt Nam tại Fukuoka tổ chức bản thảo.
- File thu âm: thư mục Google Drive của NXB (mã QR trong sách), lưu bản sao trong `nguon-am-thanh/`.
- Bài hát: nhúng video YouTube từ mã QR trong sách; bản quyền thuộc tác giả, người biểu diễn.

## Cấu trúc
```
index.html                 Trang chủ: chọn quyển, danh sách 20 bài
assets/css/site.css        Giao diện chung
assets/js/engine.js        Bộ máy bài học – các dạng bài tập
assets/js/muc-luc.js       Mục lục 2 quyển (san: true = bài đã có)
quyen-1/bai-01/            Một bài học
  index.html               Khung trang (giống nhau giữa các bài)
  data.js                  Toàn bộ nội dung bài: const BAI_HOC = {...}
  img/                     Hình cắt từ sách, trang sách (trang-5.jpg…)
  audio/                   Đoạn âm thanh đã cắt theo từng từ, từng câu
nguon-am-thanh/            File thu âm gốc + danh-sach.tsv
.github/workflows/         Tự tải file thu âm từ Google Drive
```

## Các dạng bài tập (`loai` trong data.js)
| loai | Bài tập trong sách |
|---|---|
| `nghe-hinh` | Nhìn hình, nghe và nhắc lại (+ trò chơi “Ai đây?”) |
| `gioi-thieu` | Đóng vai, giới thiệu (Đây là … tôi.) |
| `hoi-dap` | Đóng vai, hỏi – đáp có chọn câu trả lời |
| `dan-nhan` | Hỏi đáp về ảnh gia đình (dán nhãn, ảnh của em không rời khỏi máy) |
| `hoc-hat` | Học hát (YouTube, chỉ tải khi bấm) |
| `the-chu` | Nghe, nhắc lại tên chữ và tô màu |
| `tim-chu` | Tìm và tô màu các chữ vừa học |

## Thêm một bài mới
1. Sao chép thư mục `quyen-1/bai-01` thành `quyen-1/bai-02`, sửa `data.js`.
2. Thêm file thu âm vào `nguon-am-thanh/danh-sach.tsv`.
3. Đặt `san: true` cho bài đó trong `assets/js/muc-luc.js`.

Không cần tài khoản, không thu thập dữ liệu: tiến độ học lưu trong trình duyệt của từng máy; ghi âm và ảnh chỉ nằm trên máy người dùng.

Ghi kết quả học: làm xong một bài tập (nhận sao), `assets/js/engine.js` gọi `TTV.ghiKetQua({ bai: "q1-b01", hoatDong: <id bài tập, ví dụ "tn1">, soTroChoi: <tổng số bài tập của bài>, diem, diemToiDa, sao, thoiGianGiay })` của bộ mẫu chung; cổng ghi vào tài khoản người học (ngoài cổng hoặc học thử thì không gửi gì). Điểm tính theo số lần chọn đúng / sai trong bài tập (lời nhắc kiểu "Em hãy vẽ trước nhé" không tính là sai).

## Song ngữ VI / EN (29-11-2026)
- Ngôn ngữ theo bộ mẫu chung (một nguồn sự thật): `TTV.ngonNgu()` và sự kiện `ttv-ngon-ngu` (trong khung của cổng, cổng báo ngôn ngữ cho góc). Không thêm khoá localStorage; trước khi bộ mẫu (defer) chạy xong, trang chỉ đọc khoá `ttv-ngon-ngu` của bộ mẫu.
- `assets/js/song-ngu.js`: khi chọn English, mọi chữ hướng dẫn / giao diện (chữ, `aria-label`, `title`, `placeholder`, `alt`) có trong bảng được đổi sang tiếng Anh, kể cả chữ vẽ sau; đổi lại VI thì trả đúng chữ gốc. Câu chữ bài học (từ, câu, bài đọc) không có trong bảng nên giữ tiếng Việt và được gắn `lang="vi"`; `<html lang>` theo ngôn ngữ đang chọn.
- Bảng chuỗi: `assets/js/song-ngu-chung.js` (giao diện chung, mẫu câu có số / tên) và `quyen-N/bai-NN/en.js` (lời hướng dẫn của từng bài, TỰ TẠO). Sửa bản tiếng Anh của lời hướng dẫn trong `tools/song-ngu/dich-bai.tsv` rồi chạy `node tools/tao_song_ngu.js` (`--thieu` liệt kê chữ còn thiếu). Trong bản tiếng Anh, `⟪…⟫` đánh dấu chữ tiếng Việt giữ nguyên.
- Khối giới thiệu dài viết sẵn hai bản: `data-nn="vi"` / `data-nn="en"` (CSS trong `site.css` ẩn bản không dùng). Phần Mở rộng 15+: ở EN, các câu tiếng Anh có sẵn (`en`, `mucEn`, giải thích ngữ pháp) thành dòng chính.
- Thêm bài mới: thêm lời hướng dẫn vào `dich-bai.tsv`, chạy `node tools/tao_song_ngu.js`, rồi `python3 tools/tao_trang.py` (khung trang đã gắn `song-ngu.js` và `en.js`).

## Chương trình CVCEC · Bậc 2–5 (CVCEC duyệt 30-11-2026)
- Lộ trình 15+: **Quyển 1 = Bậc 0, Quyển 2 = Bậc 1**; từ Bậc 2 đến Bậc 5 là **Chương trình CVCEC** do trường tự soạn, đặt trong kho này. Trang chủ chia 3 phần: "Quyển 1 · Bậc 0", "Quyển 2 · Bậc 1", "Chương trình CVCEC · Bậc 2–5" (`#quyen-1`, `#quyen-2`, `#cvcec`; liên kết cũ `#nang-cao` vẫn mở phần này).
- Khung 40 chủ điểm (10 mỗi bậc), Ngữ pháp vui, bưu thiếp, bài liên quan ở nguphap: `CHUONG-TRINH-CVCEC.md`. Mục lục: `chuong-trinh/muc-luc.js`.
- Bộ máy vòng học 5 bước: `chuong-trinh/cv.js`, `chuong-trinh/cv.css` (dựa trên `trung-cap/tc.css`). Bài mẫu: `chuong-trinh/cv-b2-01/` (`data.js` + `am-ai.js`). Bậc 2 đã đủ 10 bài `chuong-trinh/cv-b2-01` … `cv-b2-10` (cùng khuôn trang, chỉ khác `data.js`; nút "Bài tiếp" ở `tiep.href`). Bài "Tết ở nhà em" (`trung-cap/bai-01`, mã `tc-b01`) xếp vào Bậc 3 của chương trình, giữ mã và đường dẫn.
- Giọng đọc: câu của bài cv nằm trong `giong-ai/can-doc.tsv` (`node tools/thieu_tieng.js`), tệp gắn bằng `--gan` vào `chuong-trinh/<bài>/am-ai.js`; câu chưa có tệp thì `TTV.phat` tạm đọc bằng giọng máy.
- Các khối giới thiệu dài của trang chủ (Tổng quan, Bạn đồng hành, Hướng dẫn cha mẹ & thầy cô) đã chuyển sang Sổ tay học tập của cổng (`https://vietclass.cvcec.org/guide-book/#goc-vuihoc`, nút "Sổ tay hướng dẫn / Guide book").
