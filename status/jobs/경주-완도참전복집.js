// job_status.py가 만든 파일. 직접 고치지 마세요.
(window.PIPELINE_JOBS = window.PIPELINE_JOBS || {})["경주-완도참전복집"] = {
 "demo": false,
 "topic": "경주 완도참전복집 후기",
 "keyword": "경주-완도참전복집",
 "updated": "2026-12-15T10:02:57+09:00",
 "stages": [
  {
   "id": "researcher",
   "state": "done",
   "message": "리서치 완료",
   "outputs": [
    "research/경주-완도참전복집-v2.md"
   ],
   "started": "10:02",
   "finished": "10:02"
  },
  {
   "id": "writer",
   "state": "done",
   "message": "초안 완성",
   "outputs": [
    "draft/경주-완도참전복집-v3.md"
   ],
   "started": "10:02",
   "finished": "10:02"
  },
  {
   "id": "image-maker",
   "state": "done",
   "message": "사진 10장 정리",
   "outputs": [],
   "started": "10:02",
   "finished": "10:02"
  },
  {
   "id": "assembler",
   "state": "done",
   "message": "붙여넣기용 HTML과 사진 10장 완성",
   "outputs": [
    "publish/경주-완도참전복집-v3.html",
    "publish/경주-완도참전복집-v3-사진"
   ],
   "started": "10:02",
   "finished": "10:02"
  },
  {
   "id": "shorts-maker",
   "state": "skipped",
   "message": "쇼츠 요청 없음",
   "outputs": [],
   "finished": "10:02"
  }
 ],
 "log": [
  {
   "time": "10:02",
   "agent": "researcher",
   "text": "새 글 시작: 경주 완도참전복집 후기"
  },
  {
   "time": "10:02",
   "agent": "researcher",
   "text": "리서치 완료"
  },
  {
   "time": "10:02",
   "agent": "writer",
   "text": "초안 완성"
  },
  {
   "time": "10:02",
   "agent": "image-maker",
   "text": "사진 10장 정리"
  },
  {
   "time": "10:02",
   "agent": "shorts-maker",
   "text": "쇼츠 요청 없음"
  },
  {
   "time": "10:02",
   "agent": "assembler",
   "text": "붙여넣기용 HTML과 사진 10장 완성"
  }
 ],
 "tts": {
  "month": "2026-12",
  "used": 180,
  "limit": 1000000,
  "voice": "Chirp3-HD Leda"
 }
};
