// job_status.py가 만든 파일. 직접 고치지 마세요.
(window.PIPELINE_JOBS = window.PIPELINE_JOBS || {})["난임시술비-연말정산"] = {
 "demo": false,
 "topic": "난임시술비 연말정산",
 "keyword": "난임시술비-연말정산",
 "updated": "2026-12-18T10:41:40+09:00",
 "stages": [
  {
   "id": "researcher",
   "state": "done",
   "message": "리서치 완료",
   "outputs": [
    "research/난임시술비-연말정산.md"
   ],
   "started": "10:41",
   "finished": "10:41"
  },
  {
   "id": "writer",
   "state": "done",
   "message": "초안 완성 2011자",
   "outputs": [
    "draft/난임시술비-연말정산-v3.md"
   ],
   "started": "10:41",
   "finished": "10:41"
  },
  {
   "id": "image-maker",
   "state": "done",
   "message": "정보 카드 5장",
   "outputs": [],
   "started": "10:41",
   "finished": "10:41"
  },
  {
   "id": "assembler",
   "state": "done",
   "message": "붙여넣기용 HTML과 카드 5장 완성",
   "outputs": [
    "publish/난임시술비-연말정산-v3.html",
    "publish/난임시술비-연말정산-v3-사진"
   ],
   "started": "10:41",
   "finished": "10:41"
  },
  {
   "id": "shorts-maker",
   "state": "skipped",
   "message": "쇼츠 요청 없음",
   "outputs": [],
   "finished": "10:41"
  }
 ],
 "log": [
  {
   "time": "10:41",
   "agent": "researcher",
   "text": "새 글 시작: 난임시술비 연말정산"
  },
  {
   "time": "10:41",
   "agent": "researcher",
   "text": "리서치 완료"
  },
  {
   "time": "10:41",
   "agent": "writer",
   "text": "초안 완성 2011자"
  },
  {
   "time": "10:41",
   "agent": "image-maker",
   "text": "정보 카드 5장"
  },
  {
   "time": "10:41",
   "agent": "shorts-maker",
   "text": "쇼츠 요청 없음"
  },
  {
   "time": "10:41",
   "agent": "assembler",
   "text": "붙여넣기용 HTML과 카드 5장 완성"
  }
 ],
 "tts": {
  "month": "2026-12",
  "used": 180,
  "limit": 1000000,
  "voice": "Chirp3-HD Leda"
 }
};
