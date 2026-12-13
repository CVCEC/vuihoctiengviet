#!/usr/bin/env python3
"""Robot giọng VieNeu gọi sau mỗi lần lưu: gắn tệp am-ai/<mã>.mp3 đã có vào chuong-trinh/<bài>/am-ai.js
và viết lại trang nghe thử giong-ai/index.html (node tools/thieu_tieng.js --gan)."""
import pathlib, subprocess
ROOT = pathlib.Path(__file__).resolve().parent.parent
subprocess.run(['node', 'tools/thieu_tieng.js', '--gan'], cwd=ROOT, check=True)
