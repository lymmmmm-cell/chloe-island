// job_status.py가 만든 파일. 직접 고치지 마세요.
(window.PIPELINE_JOBS = window.PIPELINE_JOBS || {})["포항-한재촌"] = {
 "demo": false,
 "topic": "포항 한재촌 후기",
 "keyword": "포항-한재촌",
 "updated": "2026-12-15T10:10:01+09:00",
 "stages": [
  {
   "id": "researcher",
   "state": "done",
   "message": "리서치 완료",
   "outputs": [
    "research/포항-한재촌.md"
   ],
   "started": "10:05",
   "finished": "10:05"
  },
  {
   "id": "writer",
   "state": "done",
   "message": "초안 완성",
   "outputs": [
    "draft/포항-한재촌-v3.md"
   ],
   "started": "10:05",
   "finished": "10:05"
  },
  {
   "id": "image-maker",
   "state": "done",
   "message": "사진 12장 정리",
   "outputs": [],
   "started": "10:05",
   "finished": "10:05"
  },
  {
   "id": "assembler",
   "state": "done",
   "message": "두호점으로 고친 HTML 완성(v4-v2)",
   "outputs": [
    "publish/포항-한재촌-v3.html",
    "publish/포항-한재촌-v3-사진",
    "publish/포항-한재촌-v4-v2.html",
    "publish/포항-한재촌-v4-v2-사진"
   ],
   "started": "10:05",
   "finished": "10:10"
  },
  {
   "id": "shorts-maker",
   "state": "skipped",
   "message": "쇼츠 요청 없음",
   "outputs": [],
   "finished": "10:05"
  }
 ],
 "log": [
  {
   "time": "10:05",
   "agent": "researcher",
   "text": "새 글 시작: 포항 한재촌 후기"
  },
  {
   "time": "10:05",
   "agent": "researcher",
   "text": "리서치 완료"
  },
  {
   "time": "10:05",
   "agent": "writer",
   "text": "초안 완성"
  },
  {
   "time": "10:05",
   "agent": "image-maker",
   "text": "사진 12장 정리"
  },
  {
   "time": "10:05",
   "agent": "shorts-maker",
   "text": "쇼츠 요청 없음"
  },
  {
   "time": "10:05",
   "agent": "assembler",
   "text": "붙여넣기용 HTML과 사진 12장 완성"
  },
  {
   "time": "10:10",
   "agent": "assembler",
   "text": "두호점으로 고친 HTML 완성(v4-v2)"
  }
 ],
 "tts": {
  "month": "2026-12",
  "used": 180,
  "limit": 1000000,
  "voice": "Chirp3-HD Leda"
 }
};
