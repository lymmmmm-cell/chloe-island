// job_status.py가 만든 파일. 직접 고치지 마세요.
(window.PIPELINE_JOBS = window.PIPELINE_JOBS || {})["지축역-추어탕-v2"] = {
 "demo": false,
 "topic": "지축역 횡성엄마손추어탕",
 "keyword": "지축역-추어탕-v2",
 "updated": "2026-12-09T17:15:28+09:00",
 "stages": [
  {
   "id": "researcher",
   "state": "idle",
   "message": "",
   "outputs": []
  },
  {
   "id": "writer",
   "state": "idle",
   "message": "",
   "outputs": []
  },
  {
   "id": "image-maker",
   "state": "idle",
   "message": "",
   "outputs": []
  },
  {
   "id": "assembler",
   "state": "done",
   "message": "붙여넣기용 HTML 완성, 사진 12장",
   "outputs": [
    "publish/지축역-추어탕-v2.html",
    "publish/지축역-추어탕-v2-사진"
   ],
   "started": "21:47",
   "finished": "21:47"
  },
  {
   "id": "shorts-maker",
   "state": "done",
   "message": "쇼츠 완성 17초, 13.4MB",
   "outputs": [
    "shorts/횡성엄마손추어탕/final-shorts-v2.mp4"
   ],
   "started": "17:15",
   "finished": "17:15"
  }
 ],
 "log": [
  {
   "time": "21:47",
   "agent": "researcher",
   "text": "새 글 시작: 지축역 횡성엄마손추어탕"
  },
  {
   "time": "21:47",
   "agent": "assembler",
   "text": "붙여넣기용 HTML 완성, 사진 12장"
  },
  {
   "time": "17:15",
   "agent": "shorts-maker",
   "text": "쇼츠 완성 17초, 13.4MB"
  }
 ],
 "tts": {
  "month": "2026-12",
  "used": 180,
  "limit": 1000000,
  "voice": "Chirp3-HD Leda"
 }
};
