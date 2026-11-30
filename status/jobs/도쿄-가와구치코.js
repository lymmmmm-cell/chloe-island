// job_status.py가 만든 파일. 직접 고치지 마세요.
(window.PIPELINE_JOBS = window.PIPELINE_JOBS || {})["도쿄-가와구치코"] = {
 "demo": false,
 "topic": "도쿄에서 가와구치코 가는 법 (후지산 뷰, 정보성)",
 "keyword": "도쿄-가와구치코",
 "updated": "2026-11-30T21:44:55+09:00",
 "stages": [
  {
   "id": "researcher",
   "state": "done",
   "message": "교통편·현지 이동·뷰 포인트 조사 완료",
   "outputs": [
    "research/도쿄-가와구치코.md"
   ],
   "started": "21:35",
   "finished": "21:35"
  },
  {
   "id": "writer",
   "state": "done",
   "message": "새 기준으로 줄인 v2 완성 (2,945자, 제휴 자리 3)",
   "outputs": [
    "draft/도쿄-가와구치코.md",
    "draft/도쿄-가와구치코-v2.md"
   ],
   "started": "21:41",
   "finished": "21:43"
  },
  {
   "id": "image-maker",
   "state": "done",
   "message": "정보 카드 4장 완성",
   "outputs": [
    "assets/도쿄-가와구치코/01-transport-compare.png",
    "assets/도쿄-가와구치코/02-route-map.png",
    "assets/도쿄-가와구치코/03-local-viewpoints.png",
    "assets/도쿄-가와구치코/04-booking-checklist.png"
   ],
   "started": "21:36",
   "finished": "21:36"
  },
  {
   "id": "assembler",
   "state": "done",
   "message": "v2 발행본·HTML 완성 (제휴 자리 3)",
   "outputs": [
    "publish/도쿄-가와구치코.html",
    "publish/도쿄-가와구치코.md",
    "publish/도쿄-가와구치코-할일.md",
    "publish/도쿄-가와구치코-v2.html",
    "publish/도쿄-가와구치코-v2.md",
    "publish/도쿄-가와구치코-v2-할일.md"
   ],
   "started": "21:43",
   "finished": "21:44"
  },
  {
   "id": "shorts-maker",
   "state": "skipped",
   "message": "이번엔 쇼츠 요청 없음",
   "outputs": [],
   "finished": "21:36"
  }
 ],
 "log": [
  {
   "time": "21:35",
   "agent": "researcher",
   "text": "새 글 시작: 도쿄에서 가와구치코 가는 법 (후지산 뷰, 정보성)"
  },
  {
   "time": "21:35",
   "agent": "researcher",
   "text": "교통편·현지 이동·뷰 포인트 조사 완료"
  },
  {
   "time": "21:35",
   "agent": "writer",
   "text": "초안 완성 (약 5,200자, 사진 자리 6, 정보 카드 4, 제휴 자리 8)"
  },
  {
   "time": "21:36",
   "agent": "image-maker",
   "text": "정보 카드 4장 완성"
  },
  {
   "time": "21:36",
   "agent": "shorts-maker",
   "text": "이번엔 쇼츠 요청 없음"
  },
  {
   "time": "21:36",
   "agent": "assembler",
   "text": "네이버 붙여넣기용 HTML 발행본 완성"
  },
  {
   "time": "21:41",
   "agent": "writer",
   "text": "블로거 새 기준(2~3천자, 제휴 3개)으로 줄이는 중"
  },
  {
   "time": "21:41",
   "agent": "assembler",
   "text": "줄인 글 기다리는 중"
  },
  {
   "time": "21:43",
   "agent": "writer",
   "text": "새 기준으로 줄인 v2 완성 (2,945자, 제휴 자리 3)"
  },
  {
   "time": "21:43",
   "agent": "assembler",
   "text": "v2 발행본·HTML 조립 중"
  },
  {
   "time": "21:44",
   "agent": "assembler",
   "text": "v2 발행본·HTML 완성 (제휴 자리 3)"
  }
 ],
 "tts": {
  "month": "2026-11",
  "used": 2386,
  "limit": 1000000,
  "voice": "Chirp3-HD Leda"
 }
};
