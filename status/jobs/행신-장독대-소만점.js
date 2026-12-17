// job_status.py가 만든 파일. 직접 고치지 마세요.
(window.PIPELINE_JOBS = window.PIPELINE_JOBS || {})["행신-장독대-소만점"] = {
 "demo": false,
 "topic": "행신 장독대 소만점 반찬가게",
 "keyword": "행신-장독대-소만점",
 "updated": "2026-12-17T21:34:21+09:00",
 "stages": [
  {
   "id": "researcher",
   "state": "done",
   "message": "리서치 완료",
   "outputs": [
    "research/행신-장독대-소만점.md"
   ],
   "started": "12:41",
   "finished": "12:41"
  },
  {
   "id": "writer",
   "state": "done",
   "message": "v3 초안 2,143자",
   "outputs": [
    "draft/행신-장독대-소만점-v2.md",
    "draft/행신-장독대-소만점-v3.md"
   ],
   "started": "12:41",
   "finished": "21:34"
  },
  {
   "id": "image-maker",
   "state": "done",
   "message": "사진 15장, gif 1개 정리",
   "outputs": [],
   "started": "12:41",
   "finished": "12:41"
  },
  {
   "id": "assembler",
   "state": "done",
   "message": "붙여넣기용 HTML v3 (2,143자, 사진 21장+gif)",
   "outputs": [
    "publish/행신-장독대-소만점-v2.html",
    "publish/행신-장독대-소만점-v2-사진",
    "publish/행신-장독대-소만점-v3.html",
    "publish/행신-장독대-소만점-v3-사진"
   ],
   "started": "12:41",
   "finished": "21:34"
  },
  {
   "id": "shorts-maker",
   "state": "skipped",
   "message": "쇼츠 요청 없음",
   "outputs": [],
   "finished": "12:41"
  }
 ],
 "log": [
  {
   "time": "12:41",
   "agent": "researcher",
   "text": "새 글 시작: 행신 장독대 소만점 반찬가게"
  },
  {
   "time": "12:41",
   "agent": "researcher",
   "text": "리서치 완료"
  },
  {
   "time": "12:41",
   "agent": "writer",
   "text": "초안 완성"
  },
  {
   "time": "12:41",
   "agent": "image-maker",
   "text": "사진 15장, gif 1개 정리"
  },
  {
   "time": "12:41",
   "agent": "shorts-maker",
   "text": "쇼츠 요청 없음"
  },
  {
   "time": "12:41",
   "agent": "assembler",
   "text": "붙여넣기용 HTML과 사진 16장 완성"
  },
  {
   "time": "21:34",
   "agent": "writer",
   "text": "v3 초안 2,143자"
  },
  {
   "time": "21:34",
   "agent": "assembler",
   "text": "붙여넣기용 HTML v3 (2,143자, 사진 21장+gif)"
  }
 ],
 "tts": {
  "month": "2026-12",
  "used": 180,
  "limit": 1000000,
  "voice": "Chirp3-HD Leda"
 }
};
