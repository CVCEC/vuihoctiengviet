/* Bảng chuỗi giao diện dùng chung (tiếng Anh) – bộ máy bài học, các dạng bài, trang chủ, khoá bài.
   Chỉ chữ hướng dẫn / giao diện. Câu chữ bài học (từ, câu, bài đọc) không đưa vào đây.
   ⟪…⟫ trong bản tiếng Anh = chữ tiếng Việt giữ nguyên (được gắn lang="vi"). Xem assets/js/song-ngu.js. */
(function () {
  'use strict';
  if (!window.VHNN) return;
  const N = window.VHNN;

  N.them({
    /* ----- trang bài: khung, thẻ, phần ----- */
    'Vui học tiếng Việt ·': '⟪Vui học tiếng Việt⟫ ·',
    'Từ ngữ': 'Words', 'Hội thoại': 'Dialogue', 'Tiếng Việt vui': 'Fun with Vietnamese', 'Học chữ': 'Letters',
    'Ôn tập': 'Review', 'Luyện đọc': 'Reading', 'Luyện viết': 'Writing', 'Ôn tập và học chữ': 'Review and letters',
    'Mở rộng 15+': 'Extension 15+', 'Vòng 1': 'Round 1', 'Vòng 2': 'Round 2',
    'bạn trả lời': 'your partner answers', 'người trả lời': 'the person answering',
    'Gia đình': 'Family', 'Thiên nhiên': 'Nature', 'Trường lớp': 'School', 'Cộng đồng': 'Community',
    'Giúp cha mẹ': 'Helping parents',
    'Xem trang sách': 'See the book page', 'Trang sách': 'Book page', 'Đóng': 'Close',
    'Nghe tên bài': 'Listen to the lesson title', 'Nghe yêu cầu': 'Listen to the instruction', 'Sao hoàn thành': 'Star earned',
    'Danh sách bài': 'Lesson list',
    'Một số câu trong bài tập này được đọc bằng giọng AI (Google Gemini), vì sách không có file thu âm.': 'Some sentences in this activity are read by an AI voice (Google Gemini) because the book has no recording for them.',
    'Phần mở rộng cho người học từ 15 tuổi (Lộ trình theo khung năng lực): nghe hội thoại, viết, chính tả, ngữ pháp. Sao của phần này không tính vào việc mở bài sau.': 'Extra practice for learners aged 15+ (Proficiency Pathway): listening to dialogues, writing, spelling and grammar. Stars in this part do not count towards unlocking the next lesson.',
    'Chưa có file âm thanh cho phần này': 'There is no audio file for this part yet',
    'Bố mẹ / giáo viên mở khoá': 'Parent / teacher unlock', 'Bài này chưa mở': 'This lesson is still locked',
    'Bản tương tác do Trường Tiếng Việt Của Em (CVCEC) thực hiện.': 'Interactive version made by ⟪Trường Tiếng Việt Của Em⟫ (CVCEC).',
    'Bài hát được nhúng từ YouTube và thuộc bản quyền của tác giả, người biểu diễn.': 'Songs are embedded from YouTube; copyright belongs to their authors and performers.',
    'Lưu ý về sử dụng tài liệu · Terms of use': 'Terms of use',

    /* ----- khoá bài (khoa.js) ----- */
    'Dành cho bố mẹ / giáo viên': 'For parents / teachers', 'Kết quả': 'Answer',
    'Mở bài này': 'Unlock this lesson', 'Mở tất cả các bài': 'Unlock all lessons', 'Huỷ': 'Cancel',
    'Chưa đúng, thử phép tính khác nhé.': 'Not quite. Try another sum.',

    /* ----- phản hồi, ghi âm ----- */
    'Đúng rồi!': 'Correct!', 'Thử lại nhé!': 'Try again!', 'Thử lại nhé': 'Try again!',
    'Em hãy nói to theo mẫu nhé.': 'Say it aloud, following the model.',
    'Em nói theo – ghi âm giọng em': 'Repeat and record your voice', 'Em nói theo mẫu – ghi âm giọng em': 'Follow the model and record your voice',
    'Ghi âm': 'Record', 'Nghe giọng em': 'Play my voice', 'Cần cho phép dùng micro để ghi âm': 'Please allow the microphone to record',
    'Ghi lại': 'Record again', 'Giỏi lắm! Nghe lại giọng em nhé': 'Well done! Listen to your voice', 'Dừng': 'Stop', 'Đang ghi âm…': 'Recording…',
    'Ghi âm câu của em': 'Record your sentence', 'Đóng vai cùng bố mẹ, rồi ghi âm': 'Role-play with a family member, then record',
    'Ghi âm em đọc bài': 'Record yourself reading', 'Ghi âm phần em nói': 'Record what you say', 'Ghi âm em hát': 'Record yourself singing',
    'Em đọc các số – ghi âm giọng em': 'Read the numbers and record your voice', 'Em trả lời to – ghi âm giọng em': 'Answer aloud and record your voice',
    'Hỏi đáp cùng bố mẹ, rồi ghi âm': 'Ask and answer with a family member, then record', 'Ghi âm em đọc các câu': 'Record yourself reading the sentences',
    'Ghi âm câu em nói': 'Record your sentence', 'Ghi âm em đọc bài thơ': 'Record yourself reading the poem',

    /* ----- nghe hình, đóng vai, giới thiệu (engine.js) ----- */
    'Nghe và nhắc lại': 'Listen and repeat', 'Trò chơi: Ai đây?': 'Game: Who is this?',
    'Chạm vào từng người để nghe. Nghe xong, em nhắc lại thật to.': 'Tap each person to listen, then repeat aloud.',
    'Nghe cả bài': 'Play all', 'Nghe lại': 'Listen again', 'Nghe và chạm vào người đúng.': 'Listen and tap the right person.',
    'Thử lại nhé! Nghe lại nhé!': 'Try again! Listen again!', 'Chơi lại': 'Play again',
    'Giỏi quá! Em đã tìm đúng cả nhà.': 'Well done! You found the whole family.',
    'Chạm vào từng người, rồi nói câu giới thiệu.': 'Tap each person, then say the introduction.',
    'Chạm vào một người trong tranh…': 'Tap a person in the picture…',
    'Giỏi lắm! Em đã nói với cả nhà.': 'Well done! You talked to the whole family.',
    'Gợi ý: người này là ai?': 'Hint: who is this?', 'Đúng rồi! Em nói to câu này nhé.': 'Correct! Say this sentence aloud.',
    'Bắt đầu đóng vai': 'Start the role-play',
    'Chọn một chữ, rồi chạm vào người trong ảnh để dán. Sau đó hỏi – đáp cùng bố mẹ: “Đây là ai?”': 'Choose a word, then tap a person in the photo to stick it on. Then ask and answer with a family member: “Đây là ai?”',
    'Ảnh trong sách': 'Photo from the book', 'Kỉ lục mới của em!': 'Your new record!', 'Bắt đầu': 'Start',
    'Bạn giới thiệu người thân, em chọn lời chào đúng thật nhanh. Chọn sai bị cộng 2 giây.': 'Your partner introduces a relative; choose the right greeting as fast as you can. A wrong choice adds 2 seconds.',

    'Chọn ảnh nhà em': 'Choose a family photo', 'Ảnh gia đình': 'Family photo', 'Bỏ': 'Remove',
    'Ảnh của em chỉ hiện trên máy này, không được gửi hay lưu lên mạng.': 'Your photo is shown only on this device; it is never sent or saved online.',
    'Giới thiệu gia đình em – ghi âm': 'Introduce your family – record', 'Mở video bài hát': 'Open the song video',
    'Bấm để xem video, nghe và hát theo cùng bố mẹ.': 'Tap to watch the video, listen and sing along with your family.',
    'Chạm vào thẻ chữ để nghe và nhắc lại. Rồi chọn màu và chạm vào chữ to để tô.': 'Tap a letter card to listen and repeat. Then choose a colour and tap the big letter to colour it.',
    'Chạm vào từng thẻ chữ để nghe, rồi nhắc lại thật to. Em có thể chọn màu và chạm vào chữ to để tô cho vui.': 'Tap each letter card to listen, then repeat aloud. You can also choose a colour and tap the big letter to colour it for fun.',
    'Chạm vào lời nói để nghe, rồi nhắc lại thật to.': 'Tap a speech bubble to listen, then repeat aloud.',
    'Bạn nhỏ sẽ nói gì? Chọn câu đúng.': 'What will the child say? Choose the right sentence.',
    'Thử lại nhé! Cộng thêm 2 giây.': 'Try again! 2 seconds added.',
    'Chạm vào một ô để ghép âm chính với âm cuối thành vần. Bấm “Tìm vần” để chơi: chạm vào ô có vần của tiếng.': 'Tap a box to join a main vowel and a final sound into a rhyme. Press “Find the rhyme” to play: tap the box with the syllable’s rhyme.',
    'ngày …': 'day …', 'tháng …': 'month …',

    /* ----- các dạng bài (assets/js/dang) ----- */
    'Chạm vào một ô để ghép âm với vần. Tô màu hồng những tiếng em đã biết.': 'Tap a box to join a consonant and a rhyme. Colour the syllables you already know pink.',
    'Em đã tô hết những tiếng em biết!': 'You coloured all the syllables you know!', 'Gợi ý': 'Hint',
    'Nghe câu hỏi': 'Listen to the question', 'Làm lại': 'Try again', 'Giỏi quá! Em đã trả lời đúng hết.': 'Well done! All your answers are correct.',
    'Bấm “Đánh vần” để xem âm và vần ghép thành tiếng. Chạm vào từng bước để đọc theo.': 'Press “Đánh vần” (spell) to see how the consonant and rhyme form a syllable. Tap each step to read along.',
    'Đánh vần': 'Spell it', 'Nghe từ': 'Listen to the word', 'Chữ cái': 'Letters', 'Dấu thanh': 'Tone marks', 'Xoá': 'Delete', 'Kiểm tra': 'Check',

    'Em chọn chữ hoặc dấu để điền vào chỗ trống.': 'Choose a letter or a tone mark to fill the gap.',
    'Chạm vào từng hình, rồi chọn chữ và dấu thanh để điền vào chỗ trống.': 'Tap each picture, then choose the letter and tone mark to fill the gap.',
    'Chạm vào từng câu để nghe. Bấm “Đọc cả bài” để nghe hết, rồi em đọc to theo.': 'Tap each sentence to listen. Press “Read all” to hear the whole text, then read it aloud.',
    'Em đọc từng câu thật to. Bấm “Câu tiếp theo” sau khi đọc xong mỗi câu.': 'Read each sentence aloud. Press “Next sentence” after each one.',
    'Đọc cả bài': 'Read all', 'Câu tiếp theo': 'Next sentence', 'Trả lời câu hỏi': 'Answer the questions', 'Em đọc hiểu bài rất tốt!': 'You understood the text very well!',
    'Nghe hướng dẫn': 'Listen to the instructions', 'Em đã làm xong': 'I have finished',
    'Giỏi lắm! Em đã hoàn thành hoạt động.': 'Well done! You completed the activity.',
    'Đóng vai': 'Role-play', 'Chạm vào từng lời để nghe, rồi nhắc lại thật to.': 'Tap each line to listen, then repeat it aloud.',
    'Em muốn đóng vai ai? Máy sẽ nói lời của bạn kia, đến lượt em thì em nói to lời của mình.': 'Who do you want to play? The device says the other person’s lines; when it is your turn, say your line aloud.',
    'Em đã nói xong': 'I have said it', 'Nghe mẫu': 'Listen to the model', 'Đến lượt em – nói thật to:': 'Your turn – say it aloud:', 'Đóng vai khác': 'Play another role',
    'Em đã nối đúng hết!': 'You matched them all correctly!',
    'Chạm vào các từ theo đúng thứ tự để xếp thành câu.': 'Tap the words in the right order to build the sentence.',
    'Chạm vào từng câu theo đúng thứ tự. Chạm vào ô đã xếp để bỏ ra.': 'Tap the sentences in the right order. Tap a placed box to take it out.',
    'Đúng rồi! Em đã xếp đúng thứ tự.': 'Correct! You put them in the right order.',
    'Trò chơi: Nghe và chọn hình': 'Game: Listen and choose the picture',
    'Chạm vào từng hình để nghe. Nghe xong, em nhắc lại thật to.': 'Tap each picture to listen, then repeat aloud.',
    'Nghe và chạm vào hình đúng.': 'Listen and tap the right picture.', 'Giỏi quá! Em đã chọn đúng hết.': 'Well done! You chose them all correctly.',
    'Tranh để tô màu. Chạm vào một vùng để tô.': 'Picture to colour. Tap an area to colour it.', 'Đang mở tranh…': 'Opening the picture…',
    'Hoàn tác': 'Undo', 'Chọn màu, rồi chạm vào từng vùng trong tranh để tô.': 'Choose a colour, then tap each area of the picture to colour it.',
    'Chưa mở được tranh.': 'The picture could not be opened.', 'Tranh của em đẹp quá!': 'Your picture is beautiful!',
    'Chọn màu theo thanh, rồi chạm vào quả bóng có tiếng mang thanh đó.': 'Choose the colour for a tone, then tap the balloons whose syllable has that tone.',
    'Bảng màu': 'Colour palette', 'Em đã tô đúng tất cả các quả bóng!': 'You coloured all the balloons correctly!',
    'Vùng vẽ trên tranh': 'Drawing area on the picture', 'Cỡ bút': 'Pen size', 'Bút mảnh': 'Thin pen', 'Bút to': 'Thick pen',
    'Tắt bút để cuộn trang': 'Turn the pen off to scroll', 'Bật bút để vẽ': 'Turn the pen on to draw', 'Xoá hết': 'Clear all', 'Em đã vẽ xong': 'I have finished drawing',
    'Dùng ngón tay hoặc bút để vẽ lên tranh.': 'Use your finger or a stylus to draw on the picture.', 'Em đã tới nơi! Giỏi quá!': 'You made it! Well done!',
    'Em hãy vẽ lên tranh trước nhé!': 'Draw on the picture first!', 'Đường vẽ chưa tới nơi. Em vẽ tiếp nhé!': 'Your line has not reached the end yet. Keep drawing!',
    'Giỏi lắm! Em đã vẽ xong.': 'Well done! You finished the drawing.', 'Giỏi lắm!': 'Well done!',
    'Nghe từ này': 'Listen to this word', 'Ô li để em viết': 'Writing grid', 'Trước': 'Previous', 'Từ tiếp': 'Next word', 'Xong': 'Done',
    'Ẩn chữ mờ': 'Hide the guide letters', 'Hiện chữ mờ': 'Show the guide letters',
    'Em tô theo chữ mờ trên ô li bằng ngón tay hoặc bút. Viết xong bấm “Từ tiếp”.': 'Trace the faint letters on the grid with your finger or a stylus. When you finish, press “Next word”.',
    'Em đã viết đủ các từ. Chữ đẹp lắm!': 'You wrote all the words. Beautiful handwriting!', 'Em đã viết xong cả bài!': 'You finished writing the whole exercise!',
    'Vòng quay': 'Spinning wheel', 'Quay': 'Spin', 'Bấm “Quay”. Vòng quay dừng ở chữ nào, em đọc to chữ đó.': 'Press “Spin”. Read aloud the letter the wheel stops on.',
    'Trò chơi: Nghe và chỉ': 'Game: Listen and point',
    'Nghe và chạm vào người đúng. Có nhiều người cùng tên gọi thì chạm vào một người là được.': 'Listen and tap the right person. If several people share the same name, tapping any one of them is fine.',
    'Giỏi quá! Em đã chỉ đúng cả nhà.': 'Well done! You pointed to the whole family correctly.',
    'Chạm vào từng chỗ trong tranh để nghe. Nghe xong, em nhắc lại thật to.': 'Tap each place in the picture to listen, then repeat aloud.',
    'Nghe và chạm vào đúng chỗ trong tranh.': 'Listen and tap the right place in the picture.', 'Giỏi quá! Em đã tìm đúng hết.': 'Well done! You found them all.',
    'Em chọn một bài hát đã học, bấm để xem video rồi hát cho bố mẹ nghe.': 'Choose a song you have learned, tap to watch the video, then sing it for your family.',
    'Trò chơi: Nghe và chọn số': 'Game: Listen and choose the number',
    'Chạm vào từng hàng để nghe số. Nghe xong, em nhắc lại thật to.': 'Tap each row to hear the number, then repeat aloud.',
    'Nghe số rồi chạm vào hàng đúng.': 'Listen to the number, then tap the right row.',
    'Em chọn ngày và tháng sinh của em.': 'Choose a day and a month for the birthday.', 'Em chọn số tuổi của em.': 'Choose an age.',
    'Ngày': 'Day', 'Tháng': 'Month',
    'Em chọn “Có” hoặc “Không”.': 'Choose “Có” (yes) or “Không” (no).', 'Câu tiếp': 'Next question',
    'Em nói to câu này nhé.': 'Say this sentence aloud.', 'Giỏi lắm! Em đã trả lời hết.': 'Well done! You answered them all.',
    'Chọn màu': 'Choose a colour', 'Tranh để tô màu': 'Picture to colour', 'Tô lại': 'Colour again',
    'Chọn màu, rồi chạm vào từng hình để tô.': 'Choose a colour, then tap each shape to colour it.', 'Giỏi quá! Em đã tô đúng hết.': 'Well done! You coloured them all correctly.',
    'Giỏ của em:': 'Your basket:', 'Hái lại': 'Pick again', 'Giỏi quá! Em đã hái hết quả và đọc các chữ.': 'Well done! You picked all the fruit and read the letters.',
    'Chạm vào từng quả để hái. Nghe và đọc to chữ trên quả.': 'Tap each fruit to pick it. Listen and read aloud the letter on it.',
    'Chỗ trống – chọn màu': 'Gap – choose a colour', 'Giỏi lắm! Bây giờ em đọc to các câu của em nhé.': 'Well done! Now read your sentences aloud.',
    'Chạm vào chỗ trống, rồi chọn màu. Đọc to câu của em.': 'Tap a gap, then choose a colour. Read your sentence aloud.', 'Chọn màu:': 'Choose a colour:',
    'Em nghĩ thế nào? Chọn câu em thích.': 'What do you think? Choose the sentence you like.', 'Hay lắm! Em nói to câu của em nhé.': 'Great! Say your sentence aloud.',
    'Giỏi quá! Em đã hỏi đáp xong.': 'Well done! You finished the questions and answers.',
    'Nghe lại chữ vừa bốc': 'Listen again to the letter drawn', 'Bốc thăm': 'Draw a card', 'Thẻ chưa bốc': 'Card not drawn yet',
    'Bốc lại từ đầu': 'Start drawing again', 'Giỏi quá! Em đã đọc hết các chữ.': 'Well done! You read all the letters.',
    'Bấm “Bốc thăm”. Em bốc được chữ nào thì đọc to chữ đó.': 'Press “Draw a card”. Read aloud the letter you draw.',
    'Chạm vào ô trống, rồi bấm số còn thiếu. Đếm thật nhanh và thật đúng nhé!': 'Tap an empty box, then press the missing number. Count quickly and carefully!',
    'Ô trống': 'Empty box', 'Giỏi quá! Em đã điền đúng hết các số.': 'Well done! You filled in all the numbers correctly.',
    'Thử lại nhé! Đếm lại nhé!': 'Try again! Count again!', 'Bàn phím số': 'Number keypad', 'Không có ô trống': 'No empty box',
    'Chạm vào từng câu thơ để nghe. Bấm “Đọc cả bài” để nghe cả bài thơ, rồi em đọc to theo.': 'Tap each line of the poem to listen. Press “Read all” to hear the whole poem, then read it aloud.',
    'Các từ em ghép được:': 'Words you made:', 'Giỏi quá! Em đã nối và tô màu đúng hết.': 'Well done! You matched and coloured them all correctly.',
    'Chạm vào một tiếng ở A, rồi chạm vào tiếng ở B để ghép thành từ. Hai tiếng nối đúng sẽ được tô cùng màu.': 'Tap a syllable in A, then a syllable in B to make a word. Correctly matched syllables get the same colour.',
    'Tìm vần': 'Find the rhyme', 'Tiếng:': 'Syllable:', '– chạm vào ô có vần của tiếng này': '– tap the box with this syllable’s rhyme',
    'Vòng quay hình': 'Picture wheel', 'Hình vừa quay được': 'The picture you spun',
    'Bấm “Quay”. Vòng quay dừng ở hình nào, em nói to tên hình đó và đặt câu.': 'Press “Spin”. Say aloud the name of the picture the wheel stops on, and make a sentence.',
    'Bấm “Đánh vần” để xem các chữ ghép thành vần. Chạm vào từng bước để đọc theo.': 'Press “Đánh vần” (spell) to see how the letters form a rhyme. Tap each step to read along.',
    'Em đọc to từng dòng thơ. Chạm vào dòng em đang đọc, hoặc bấm “Dòng tiếp theo”.': 'Read each line of the poem aloud. Tap the line you are reading, or press “Next line”.',
    'Dòng tiếp theo': 'Next line', 'Em đọc hiểu bài thơ rất tốt!': 'You understood the poem very well!',

    /* ----- Mở rộng 15+ (assets/js/mo-rong.js) ----- */
    'Nghe': 'Listen', 'Xem chữ': 'Show text', 'Chạm các ô theo đúng thứ tự…': 'Tap the boxes in the right order…', 'Em gõ câu trả lời nhé.': 'Type your answer.',
    'Mục tiêu:': 'Goal:', 'Nghe hội thoại': 'Listen to the dialogue', 'Hiện lời thoại': 'Show the script', 'Ẩn lời thoại': 'Hide the script',
    'Luyện tập': 'Practice', 'Nghe rồi trả lời': 'Listen, then answer', 'Nghe đoạn mẫu': 'Listen to the model paragraph',
    '★ Dễ': '★ Easy', '★★ Vừa': '★★ Medium', '★★★ Khó': '★★★ Hard',
    'Đúng rồi! Em đã viết xong đoạn văn.': 'Correct! You finished the paragraph.', 'Em chọn từ cho mọi chỗ trống nhé.': 'Choose a word for every gap.',
    'Bài viết của em': 'Your writing', 'Viết hoa chữ đầu mỗi câu.': 'Start each sentence with a capital letter.', 'Mỗi câu kết thúc bằng dấu chấm.': 'End each sentence with a full stop.',
    'Sao chép bài viết': 'Copy your writing', 'Đã sao chép. Em dán gửi thầy cô nhé!': 'Copied. Paste it to send to your teacher!',
    'Em chọn chữ rồi sao chép nhé.': 'Select the text, then copy it.', 'Chọn mức của em': 'Choose your level', 'Tự kiểm tra': 'Self-check',
    'Bài viết chỉ lưu trên máy này, không gửi lên mạng.': 'Your writing is saved only on this device and is not sent online.',
    'Điểm ngữ pháp': 'Grammar point', 'Ví dụ trong bài': 'Example from the lesson', 'Giải thích': 'Explanation',
    '(Trích)': '(Excerpt)',
    /* tên trò chơi (sau “Trò chơi: ”) */
    'Ai nhanh tay?': 'Who is quickest?',
    'Ai nhanh? Ai đúng? – a) Chỉ vào hình, hỏi đáp tên người, vật.': 'Who is quick? Who is right? – a) Point to the picture; ask and answer about the names of people and things.',
    'Ai nhanh? Ai đúng? – b) Chỉ vào hình, hỏi đáp hoạt động của người, vật.': 'Who is quick? Who is right? – b) Point to the picture; ask and answer about what people and animals are doing.',
    'Ai đúng? Ai nhanh?': 'Who is right? Who is quick?',
    'Chạy tiếp sức – đếm số': 'Relay race – counting',
    'Chỉ đúng bộ phận': 'Point to the right body part',
    'Chỉ đúng chỗ': 'Point to the right place',
    'Chọn câu hỏi': 'Choose the question',
    'Chọn lời chào': 'Choose the greeting',
    'Chọn tranh đúng': 'Choose the right picture',
    'Làm việc nhà': 'Doing housework',
    'Nghe và chọn số': 'Listen and choose the number',
    'Nghe và chọn số hoa': 'Listen and choose the number of flowers',
    'Nghe và chọn đồng hồ': 'Listen and choose the clock',
    'Người mẫu nhí': 'Little models',
    'Tham quan ngôi nhà': 'Touring the house',
    'Tôi nghỉ hè': 'My summer holidays',
    'Đuổi hình bắt chữ – a) Vòng 1: Tìm tiếng có vần đã học': 'Picture chase – a) Round 1: find syllables with rhymes you have learned',
    'Đuổi hình bắt chữ – b) Vòng 2: Tìm từ ứng với hình': 'Picture chase – b) Round 2: find the word that matches the picture',
    'Đuổi hình bắt chữ – c) Vòng 3: Nghe đọc, viết đúng': 'Picture chase – c) Round 3: listen and write correctly',

    /* ----- trang chủ ----- */
    'Về Trường': 'Back to school',
    'Nguyễn Minh Thuyết, Nguyễn Khánh Hà (đồng chủ biên), Hoàng Hoà Bình, Phùng Thị Thanh Lâm': '⟪Nguyễn Minh Thuyết, Nguyễn Khánh Hà⟫ (co-editors), ⟪Hoàng Hoà Bình, Phùng Thị Thanh Lâm⟫',
    'Sách': 'Book', 'Tác giả': 'Authors', 'Nhà xuất bản': 'Publisher',
    'Nhà xuất bản Đại học Sư phạm TP. Hồ Chí Minh': 'Ho Chi Minh City University of Education Publishing House',
    'Bản tương tác do Trường Tiếng Việt Của Em (CVCEC) thực hiện': 'Interactive version made by ⟪Trường Tiếng Việt Của Em⟫ (CVCEC)',
    'Nghe – nói và làm quen mặt chữ': 'Listening & speaking, first letters',
    'Tổng quan & Mục tiêu khoá học': 'Overview & course goals', 'Bạn đồng hành trong sách': 'Friends in the book',
    'Hướng dẫn cho Cha mẹ & Giáo viên': 'Guide for parents & teachers', 'Vui học tiếng Việt – Trường Tiếng Việt Của Em': 'Vui học tiếng Việt – Trường Tiếng Việt Của Em', 'Chọn quyển': 'Choose a book', 'Danh sách bài học': 'Lesson list',
    'Nghe – nói, làm quen mặt chữ · 20 bài': 'Listening & speaking, first letters · 20 lessons',
    'Luyện nói, bắt đầu đọc – viết · 20 bài': 'Speaking, starting to read & write · 20 lessons',
    'Nâng cao': 'Advanced', 'Vui học nâng cao · Bậc 3–5 · CVCEC biên soạn': 'Advanced · Levels 3–5 · written by CVCEC',
    'Nghe – nói, làm quen mặt chữ': 'Listening & speaking, first letters', 'Luyện nói, bắt đầu đọc – viết': 'Speaking, starting to read & write',
    'Bậc 3–5: nghe, đọc hiểu, viết văn, làm vè': 'Levels 3–5: listening, reading, writing, folk verse',
    'Học thử Bài 1': 'Try Lesson 1', 'Chọn bài học': 'Choose a lesson', 'Đăng nhập để học trọn bộ': 'Sign in to study the full course',
    'Xem thêm': 'Show more', 'Sắp có': 'Coming soon', 'Đang soạn': 'In preparation', 'Bắt đầu học': 'Start learning', 'Học thử': 'Free trial',
    'Đăng nhập để học': 'Sign in to study', 'Đăng nhập để học tiếp': 'Sign in to continue', 'Tạo tài khoản': 'Create an account',
    'Bậc 3 · Trung cấp': 'Level 3 · Intermediate',
    /* Chương trình CVCEC (CVCEC duyệt 30-11-2026): Quyển 1 = Bậc 0, Quyển 2 = Bậc 1, Bậc 2–5 do CVCEC soạn */
    'Quyển 1 · Bậc 0': 'Book 1 · Level 0', 'Quyển 2 · Bậc 1': 'Book 2 · Level 1', 'Chương trình CVCEC · Bậc 2–5': 'CVCEC Programme · Levels 2–5',
    'CVCEC biên soạn · 40 bài': 'Written by CVCEC · 40 lessons', 'Bài do CVCEC biên soạn': 'Lessons written by CVCEC',
    'Bậc 2 · Sơ cấp': 'Level 2 · Elementary', 'Bậc 4 · Trung cấp': 'Level 4 · Intermediate', 'Bậc 5 · Cao cấp': 'Level 5 · Advanced',
    /* Đợt D (03-12-2026): bài xếp bậc, bài mẫu Bậc 0–1 cho người lớn, tuyến Đọc – viết */
    'Làm bài xếp bậc': 'Placement check', 'Chưa biết bắt đầu từ đâu? 18 câu ngắn, khoảng 5–8 phút.': 'Not sure where to start? 18 short questions, about 5–8 minutes.',
    'Bậc 0–1 cho người lớn (bài mẫu)': 'Levels 0–1 for adults (sample lessons)',
    'Đọc – viết cho người đã nói được (bài mẫu)': 'Reading & writing for speakers (sample lesson)',
    'Bài mẫu cho người lớn mới bắt đầu, chờ CVCEC duyệt. Quyển 1 và Quyển 2 vẫn là lựa chọn khác cho Bậc 0–1.': 'Sample lessons for adult beginners, awaiting CVCEC approval. Books 1 and 2 remain another option for Levels 0–1.',
    'Cho người học từ 13 tuổi đã nghe, nói được tiếng Việt ở nhà và muốn học đọc, viết. Bài mẫu, chờ CVCEC duyệt.': 'For learners aged 13+ who already understand and speak Vietnamese at home and want to learn to read and write. Sample lesson, awaiting CVCEC approval.',
    'Xin chào, tôi là…': 'Hello, I’m…', 'Tôi muốn mua…': 'I’d like to buy…', 'Từ tiếng nói đến chữ viết': 'From speaking to writing',
    'Vui học tiếng Việt – Quyển 1, 2': '⟪Vui học tiếng Việt⟫ – Books 1, 2',
    'Tham chiếu Bậc 2–5 của Khung năng lực tiếng Việt dùng cho người nước ngoài (TT 17/2015/TT-BGDĐT). Đây là bài học, không phải chứng chỉ.': 'With reference to Levels 2–5 of the Vietnamese Language Proficiency Framework for Foreigners (Circular 17/2015/TT-BGDĐT). These are lessons, not a certificate.',
    'Vui học nâng cao dành cho người học từ 15 tuổi đã học xong Quyển 1–2: luyện nghe, đọc hiểu, ngữ pháp, viết văn và làm thơ, vè, tham chiếu Bậc 3–5 của Khung năng lực tiếng Việt. Bài do Trường Tiếng Việt Của Em biên soạn.': 'The Advanced course is for learners aged 15+ who have finished Books 1–2: listening, reading comprehension, grammar, writing, and composing poems and folk verse, with reference to Levels 3–5 of the Vietnamese Language Proficiency Framework. Lessons are written by ⟪Trường Tiếng Việt Của Em⟫.'
  });

  const M = (re, f) => N.mau(re, f), MT = (re, f) => N.mauThuoc(re, f);
  const vi = s => '⟪' + s + '⟫';

  /* ----- trang bài ----- */
  M(/^Bài (\d+): (.+) – Vui học tiếng Việt (\d)$/, m => 'Lesson ' + m[1] + ': ' + m[2] + ' – Vui học tiếng Việt ' + m[3]);
  M(/^Quyển (\d) · Bài (\d+)$/, 'Book $1 · Lesson $2');
  M(/^Bài (\d+): (.+) – Chương trình CVCEC \(Bậc (\d)\)$/, m => 'Lesson ' + m[1] + ': ' + m[2] + ' – CVCEC Programme (Level ' + m[3] + ')');
  M(/^Bài (\d+): (.+) – Vui học nâng cao \(Bậc (\d)\)$/, m => 'Lesson ' + m[1] + ': ' + m[2] + ' – Vui học tiếng Việt Advanced (Level ' + m[3] + ')');
  M(/^Quyển (\d)$/, 'Book $1');
  M(/^Chủ đề: (.+?)(?: · Chữ: (.+))?$/, (m, d) => 'Topic: ' + d(m[1]) + (m[2] ? ' · Letters: ' + vi(m[2]) : ''));
  M(/^\(Dạng bài “(.+)” đang được xây dựng\)$/, '(Activity type “$1” is under construction)');
  M(/^Tiếp: (.+)$/, (m, d) => 'Next: ' + d(m[1]));
  M(/^Hoàn thành Bài (\d+)!$/, 'Lesson $1 complete!');
  M(/^Em đã có (\d+)\/(\d+) sao$/, 'You have $1/$2 stars');
  M(/^Đã mở Bài (\d+): (.+)$/, m => 'Lesson ' + m[1] + ' unlocked: ' + vi(m[2]));
  M(/^Em giỏi lắm! Bài (\d+) sắp có\.$/, 'Great job! Lesson $1 is coming soon.');
  M(/^Nhận đủ (\d+) sao để mở Bài (\d+)\.$/, 'Collect all $1 stars to unlock Lesson $2.');
  M(/^Trang (\d+) trong sách$/, 'Page $1 of the book');
  M(/^Em hãy học xong Bài (\d+) – (.+) và nhận đủ sao để mở bài này nhé\.$/, m => 'Finish Lesson ' + m[1] + ' – ' + vi(m[2]) + ' and collect all its stars to unlock this lesson.');
  M(/^Bài (\d+): em đã có (\d+)\/(\d+) sao$/, 'Lesson $1: you have $2/$3 stars');
  M(/^Em chưa học Bài (\d+)\.$/, 'You have not studied Lesson $1 yet.');
  M(/^Học Bài (\d+)$/, 'Study Lesson $1');
  M(/^Trả lời phép tính để mở khoá Bài (\d+)\.$/, 'Solve the sum to unlock Lesson $1.');
  M(/^Giỏi quá! Em đã mở Bài (\d+)\.$/, 'Well done! You have unlocked Lesson $1.');
  M(/^Giỏi quá! Em đã có đủ sao Bài (\d+)\.$/, 'Well done! You have all the stars for Lesson $1.');

  /* ----- phản hồi có tên, số ----- */
  M(/^Đúng rồi! Đây là (.+?)\. Trong tranh có (\d+) người là (.+)\.$/, m => 'Correct! This is ' + vi(m[1]) + '. There are ' + m[2] + ' people called ' + vi(m[3]) + ' in the picture.');
  M(/^Đúng rồi! Đây là (.+)\.$/, m => 'Correct! This is ' + vi(m[1]) + '.');
  M(/^Em là (.+)\. Bạn hỏi, em trả lời\.$/, m => 'You are ' + vi(m[1]) + '. Your partner asks, you answer.');
  M(/^(?:Tuyệt vời|Giỏi lắm)! Em đã đóng vai (.+)\.$/, m => 'Well done! You played ' + vi(m[1]) + '.');
  M(/^Em hoàn thành trong ([\d,]+) giây!$/, 'You finished in $1 seconds!');
  M(/^Kỉ lục của em: ([\d,]+) giây\.$/, 'Your record: $1 seconds.');
  M(/^([\d,]+) giây$/, '$1 s');
  M(/^Đã tìm được (\d+)\/(\d+) (tiếng|chữ)$/, (m) => 'Found ' + m[1] + '/' + m[2] + (m[3] === 'chữ' ? ' letters' : ' syllables'));
  M(/^Có một tiếng em biết bắt đầu bằng “(.+)”\.$/, 'One syllable you know starts with “$1”.');
  M(/^Câu (\d+)\/(\d+)$/, 'Question $1/$2');
  MT(/^Nghe tiếng (.+)$/, m => 'Listen to ' + vi(m[1]));
  MT(/^Từ số (\d+)$/, 'Word $1');
  M(/^Đúng rồi: (.+)$/, m => 'Correct: ' + vi(m[1]));
  MT(/^Dấu (\S+)$/, m => 'Tone mark ' + vi(m[1]));
  M(/^Bố mẹ đánh dấu từng bước khi em làm xong \(còn (\d+) bước\)\.$/, 'A family member ticks each step when you finish it ($1 steps left).');
  M(/^Em đóng vai (.+)\. Lời của em có nền xanh\.$/, m => 'You play ' + vi(m[1]) + '. Your lines have a green background.');
  M(/^Em là ([^.?!]{1,20})$/, m => 'Play ' + vi(m[1]));
  M(/^(.+) đang nói…$/, m => vi(m[1]) + ' is speaking…');
  M(/^Chạm vào một ô ở cột (.+), rồi chạm vào ô phù hợp ở cột (.+) để nối\.$/, (m, d) => 'Tap a box in column ' + d(m[1]) + ', then tap the matching box in column ' + d(m[2]) + ' to connect them.');
  MT(/^Ô thứ (\d+)$/, 'Box $1');
  M(/^Có (\d+) chỗ chưa đúng\. Các ô đỏ sẽ trở về để em xếp lại\.$/, '$1 places are not right yet. The red boxes will go back so you can try again.');
  M(/^Em đã tô (\d+) vùng$/, 'You coloured $1 areas');
  M(/^Đã tô (\d+)\/(\d+) vùng$/, 'Coloured $1/$2 areas');
  M(/^thanh (\S+)$/, m => 'tone ' + vi(m[1]));
  MT(/^Quả bóng (.+)$/, m => 'Balloon ' + vi(m[1]));
  M(/^“(.+)” có thanh (\S+?)(?:, không phải thanh (\S+?))?\.$/, m => '“' + m[1] + '” has the ' + vi(m[2]) + ' tone' + (m[3] ? ', not the ' + vi(m[3]) + ' tone' : '') + '.');
  M(/^Từ (\d+)\/(\d+)$/, 'Word $1/$2');
  M(/^Em viết từ “(.+)” trước nhé!$/, 'Write the word “$1” first!');
  M(/^Đã quay: (\d+)\/(\d+)( – giỏi lắm!)?$/, m => 'Spins: ' + m[1] + '/' + m[2] + (m[3] ? ' – well done!' : ''));
  M(/^(?:(.+) · )?Bài (\d+)$/, m => (m[1] ? vi(m[1]) + ' · ' : '') + 'Lesson ' + m[2]);
  M(/^Em đã nghe (\d+)\/(\d+) số$/, 'You have listened to $1/$2 numbers');
  M(/^Đã tô đúng (\d+)\/(\d+) hình$/, 'Coloured $1/$2 shapes correctly');
  M(/^Đây là (.+?)\. (.+) màu gì nhỉ\? Em chọn lại màu nhé!$/, m => 'This is ' + vi(m[1]) + '. What colour is ' + vi(m[2]) + '? Choose the colour again!');
  M(/^Đã hái (\d+)\/(\d+) quả$/, 'Picked $1/$2 fruits');
  MT(/^Quả có chữ (.+)$/, m => 'Fruit with the letter ' + vi(m[1]));
  MT(/^Nghe chữ (.+)$/, m => 'Listen to the letter ' + vi(m[1]));
  M(/^Em đã chọn màu (.+) rồi\. Chọn màu khác nhé!$/, m => 'You already chose ' + vi(m[1]) + '. Choose another colour!');
  M(/^Đã bốc: (\d+)\/(\d+)$/, 'Drawn: $1/$2');
  MT(/^Chữ (\S{1,3})$/, m => 'Letter ' + vi(m[1]));
  M(/^Đã điền đúng (\d+)\/(\d+) số$/, 'Filled in $1/$2 numbers correctly');
  M(/^“(.+)” chưa phải là từ đúng\. Thử lại nhé!$/, '“$1” is not a correct word. Try again!');
  M(/^“(.+)” cũng là một từ, nhưng tiếng “(.+)” cần để ghép với tiếng khác\. Em thử tiếng khác nhé!$/, '“$1” is also a word, but “$2” is needed to make another word. Try a different syllable!');
  MT(/^(.+) \(không ghép\)$/, m => vi(m[1]) + ' (does not combine)');
  MT(/^vần (.+)$/, m => 'rhyme ' + vi(m[1]));
  M(/^Trò chơi: tìm vần của (\d+) tiếng$/, 'Game: find the rhymes of $1 syllables');
  M(/^Đúng rồi! “(.+)” có vần “(.+)”\.$/, 'Correct! “$1” has the rhyme “$2”.');
  M(/^Giỏi quá! Em đã tìm đúng vần của (\d+) tiếng\.$/, 'Well done! You found the rhymes of $1 syllables.');
  M(/^Ô này là vần “(.+)”\. Thử lại nhé!$/, 'This box is the rhyme “$1”. Try again!');

  M(/^Chạm vào người trong ảnh để dán chữ “(.+)”$/, 'Tap a person in the photo to stick on the word “$1”');
  MT(/^Tô màu chữ (.+)$/, m => 'Colour the letter ' + m[1]);
  MT(/^chữ (.+)$/, m => 'letter ' + m[1]);
  MT(/^Màu (.+)$/, m => 'Colour: ' + m[1]);
  M(/^Em đã tìm hết các chữ (.+)!$/, m => 'You found all the letters ' + vi(m[1]) + '!');
  M(/^“(.+)” không phải chữ (.+)\. Thử lại nhé!$/, m => '“' + m[1] + '” is not ' + vi(m[2]) + '. Try again!');
  M(/^Tìm các chữ (.+) trong câu và chạm để tô màu \(cả chữ có dấu thanh như à, á\)\.$/, m => 'Find the letters ' + vi(m[1]) + ' in the sentences and tap to colour them (including letters with tone marks, such as ⟪à, á⟫).');
  M(/^Chạm vào từng người, rồi chọn từ (.+) tự xưng khi nói với người đó\.$/, m => 'Tap each person, then choose the word ' + vi(m[1]) + ' uses for “I” when talking to that person.');
  M(/^(.+) – (.+)\. Đúng rồi!$/, m => vi(m[1] + ' – ' + m[2]) + '. Correct!');
  M(/^(.+) không xưng “(.+)” với (.+)\. Thử lại nhé!$/, m => vi(m[1]) + ' does not say “' + m[2] + '” to ' + vi(m[3]) + '. Try again!');
  M(/^(.+) xưng là:$/, m => vi(m[1]) + ' says “I” as:');

  M(/^Theo sách (.+)$/, m => 'Adapted from ' + vi(m[1]));

  /* ----- Mở rộng 15+ ----- */
  M(/^Thử lại nhé! Chú ý dấu thanh(, viết hoa)? và dấu câu\.$/, m => 'Try again! Check the tone marks' + (m[1] ? ', capital letters' : '') + ' and punctuation.');
  M(/^Em viết ít nhất (\d+) câu nhé\.$/, 'Write at least $1 sentences.');
  M(/^Đúng rồi! Em đã viết (\d+) câu\. Đọc to bài viết của em nhé\.$/, 'Correct! You wrote $1 sentences. Read your writing aloud.');

  /* ----- câu hỏi bài tập: phần hướng dẫn dịch, phần tiếng Việt giữ nguyên ----- */
  M(/^Chọn dấu thanh đúng: (.+)$/, m => 'Choose the correct tone mark: ' + vi(m[1]));
  M(/^Chọn từ đúng: (.+)$/, m => 'Choose the correct word: ' + vi(m[1]));
  M(/^Đặt câu hỏi cho phần in hoa: (.+)$/, m => 'Ask a question about the part in capitals: ' + vi(m[1]));
  M(/^Viết lại cho đúng: (.+)$/, m => 'Rewrite correctly: ' + vi(m[1]));
  M(/^Chọn từ viết đúng:? ?(.*)$/, m => 'Choose the correctly spelled word' + (m[1] ? ' ' + vi(m[1]) : ''));
  M(/^Chọn câu hỏi đúng cho câu trả lời: (.+)$/, m => 'Choose the right question for the answer: ' + vi(m[1]));
  M(/^Số (\d+): (.+)$/, m => 'Number ' + m[1] + ': ' + vi(m[2]));
  M(/^Nghe và chọn từ đúng:? ?(.*)$/, m => 'Listen and choose the correct word' + (m[1] ? ' ' + vi(m[1]) : ''));
  M(/^Nghe và chọn chữ đúng ?(.*)$/, m => 'Listen and choose the correct letter' + (m[1] ? ' ' + vi(m[1]) : ''));
  M(/^Chọn từ để hỏi: (.+)$/, m => 'Choose the question word: ' + vi(m[1]));
  M(/^Chọn hội thoại đúng với hình:? ?(.*)$/, m => 'Choose the dialogue that matches the picture' + (m[1] ? ': ' + vi(m[1]) : ''));
  M(/^(.+) \(Em trả lời: (.+)\)$/, m => vi(m[1]) + ' (Answer: ' + vi(m[2]) + ')');
  M(/^Bạn (\S+) đánh dấu tranh này\. Em nói thế nào\?$/, m => vi(m[1]) + ' ticked this picture. What do you say?');
  M(/^Điền (“.+”): (.+)$/, m => 'Fill in ' + m[1].replace(/ hoặc /g, ' or ') + ': ' + vi(m[2]));
  M(/^Nghe và viết câu \(chú ý (.+)\)$/, (m, d) => 'Listen and write the sentence (mind the ' + ({ 'dấu chấm hỏi': 'question mark', 'dấu chấm than': 'exclamation mark', 'dấu phẩy': 'comma', 'dấu chấm': 'full stop' }[m[1]] || vi(m[1])) + ')');

  /* ----- lời hướng dẫn lặp lại trong dữ liệu bài ----- */
  M(/^Học hát: (.+?)(?: \((?:Lời tiếng Việt: )?(.+)\))?$/, m => 'Learn the song: ' + vi(m[1]) + (m[2] ? ' (' + vi(m[2]) + ')' : ''));
  M(/^Đủ dấu(?: thanh)?: (.+?)\.?$/, m => 'All marks and tones correct: ' + vi(m[1]) + '.');
  M(/^Tên người viết hoa: (.+?)\.?$/, m => 'Capitalise people’s names: ' + vi(m[1]) + '.');
  M(/^Tên nơi chốn viết hoa: (.+?)\.?$/, m => 'Capitalise place names: ' + vi(m[1]) + '.');
  M(/^Đoạn mẫu \((.+) viết\)$/, m => 'Model paragraph (by ' + vi(m[1]) + ')');
  M(/^Nhìn hình, nghe và nhắc lại – (?:Tranh (\d+): (.+)|Đoạn ([AB])|([AB]))$/, m => 'Look, listen and repeat – ' + (m[1] ? 'Picture ' + m[1] + ': ' + vi(m[2]) : m[3] ? 'Part ' + m[3] : m[4]));
  M(/^Đọc các từ ngữ sau(?: \((\d+)–(\d+)\)| – từ (\d+) đến (\d+))?$/, m => 'Read these words' + (m[1] ? ' (' + m[1] + '–' + m[2] + ')' : m[3] ? ' – words ' + m[3] + ' to ' + m[4] : ''));
  M(/^Đọc bài sau$/, 'Read the text');
  M(/^Đọc bài “(.+)”, rồi nối ô ở cột A với ô ở cột B\.(?: Mẫu: (.+?)\.)?$/, m => 'Read “' + m[1] + '”, then match the boxes in column A with those in column B.' + (m[2] ? ' Example: ' + vi(m[2]) + '.' : ''));
  M(/^Đoạn ([AB]): (.+)$/, (m, d) => 'Part ' + m[1] + ': ' + d(m[2]));
  M(/^một người đóng vai (.+), một người đóng vai (.+)\.$/, m => 'one person plays ' + vi(m[1]) + ', the other plays ' + vi(m[2]) + '.');
  M(/^đóng vai (.+)\.$/, m => 'play the roles of ' + vi(m[1].replace(/ và /g, ', ')) + '.');
  M(/^Trò chơi: (.+)$/, (m, d) => { const x = d(m[1]); return /^⟪/.test(x) && !/\?⟫$/.test(x) ? null : 'Game: ' + x; });

  /* ----- Vui học nâng cao (trung-cap/tc.js) ----- */
  N.them({
    '↻ Làm lại': '↻ Try again', '🔊 Nghe cả bài': '🔊 Play all', 'Hiện lời hội thoại': 'Show the script', 'Ẩn lời hội thoại': 'Hide the script',
    'Nhắm mắt, nhớ lại một ngày Tết (hoặc một ngày lễ) mà bạn biết:': 'Close your eyes and remember a Tết (or another festival) you know:',
    'Từ cần hiểu (đọc, nghe thấy là hiểu)': 'Words to understand (when you read or hear them)', 'Từ cần dùng được (tự nói, tự viết được)': 'Words to use (in your own speaking and writing)',
    'Câu tiếp →': 'Next question →', 'Xem bài viết mẫu trước khi viết': 'See the model text before you write', 'Bài viết của bạn': 'Your writing',
    'Trâu Con đọc bài': 'Trâu Con reads your work', 'Câu vè của bạn': 'Your verse line',
    'Nội dung (đủ ý: mở đầu, kể việc, kết)': 'Content (all parts: opening, events, ending)', 'Chi tiết và trình tự': 'Details and order', 'Diễn đạt (viết hoa, dấu câu)': 'Expression (capitals, punctuation)',
    'Đúng rồi! Bài viết rõ ràng, đủ ý.': 'Correct! Your writing is clear and complete.', 'Thử lại nhé: sửa các tiêu chí chưa đủ 3 điểm rồi bấm lại.': 'Try again: improve the criteria below 3 points, then press again.',
    'Máy chỉ đếm câu, từ nối, chữ hoa và dấu câu; hãy nhờ thầy cô hoặc người thân đọc thêm nội dung.': 'The device only counts sentences, linking words, capitals and punctuation; ask a teacher or relative to read your content too.',
    'Đúng rồi! Câu vè của bạn có nhịp và có vần.': 'Correct! Your line has rhythm and rhyme.', 'Học xong bài này, bạn làm được…': 'After this lesson, you can…', 'Các phần của bài': 'Parts of the lesson'
  });
  MT(/^Nghe: (.+)$/, m => 'Listen: ' + m[1]);
  M(/^Chủ điểm: (.+)$/, (m, d) => 'Theme: ' + d(m[1]));
  M(/^(\d+)\. (.+?)( ⭐)?$/, (m, d) => { const x = d(m[2]); return /^⟪/.test(x) ? null : m[1] + '. ' + x + (m[3] || ''); });
  M(/^Xong! Đúng ngay lần đầu (\d+)\/(\d+) câu · (⭐*)$/, 'Done! Right first time: $1/$2 · $3');
  M(/^Xong! (⭐+)$/, 'Done! $1');
  M(/^(.+?) (⭐+)$/, (m, d) => { const x = d(m[1]); return /^⟪/.test(x) ? null : x + ' ' + m[2]; });
  M(/^Từ nối nên dùng: (.+)$/, m => 'Linking words to use: ' + vi(m[1]));
  M(/^Bạn viết (\d+) câu; nên có (\d+) câu trở lên\.$/, 'You wrote $1 sentences; aim for $2 or more.');
  M(/^Từ chỉ trình tự đã dùng: (.+)\.$/, m => 'Sequence words used: ' + (m[1] === 'chưa có' ? 'none yet' : vi(m[1])) + '.');
  M(/^Câu viết hoa đầu câu: (\d+)\/(\d+); câu có dấu kết thúc: (\d+)\/(\d+)\.$/, 'Sentences starting with a capital: $1/$2; sentences with end punctuation: $3/$4.');
  M(/^(.+): (\d)\/3 – (.+)$/, (m, d) => d(m[1]) + ': ' + m[2] + '/3 – ' + d(m[3]));
  M(/^([✓•]) Câu có (\d+) tiếng \(bạn viết (\d+) tiếng\)\.$/, '$1 The line has $2 syllables (you wrote $3).');
  M(/^([✓•]) Tiếng cuối có vần "(.+?)"(?: \(tiếng cuối của bạn: "(.+?)", vần "(.*?)"\))?\.$/, m => m[1] + ' The last syllable rhymes in ' + vi('“' + m[2] + '”') + (m[3] ? ' (your last syllable: ' + vi('“' + m[3] + '”') + ', rhyme ' + vi('“' + m[4] + '”') + ')' : '') + '.');
  M(/^Thử lại nhé\. Gợi ý: (.+)$/, (m, d) => 'Try again. Hint: ' + d(m[1]));

  /* ----- trang chủ: danh sách bài ----- */
  M(/^(\d+)\/(\d+) sao$/, '$1/$2 stars');
  M(/^(\d+) sao$/, '$1 stars');
  M(/^Cần đủ sao Bài (\d+)$/, 'Needs all stars of Lesson $1');
  M(/^Chữ: (.+)$/, m => 'Letters: ' + vi(m[1]));
  M(/^(.+) · bài mẫu – chờ CVCEC duyệt$/, (m, d) => d(m[1]) + ' · sample lesson – awaiting CVCEC approval');
  M(/^(.+) · bài mẫu$/, (m, d) => d(m[1]) + ' · sample lesson');
  M(/^Quyển (\d) · (.+)$/, (m, d) => 'Book ' + m[1] + ' · ' + d(m[2]));
  // cuối cùng: lời khen kèm giải thích riêng của bài
  M(/^Đúng rồi! (.+)$/, (m, d) => 'Correct! ' + d(m[1]));
})();
