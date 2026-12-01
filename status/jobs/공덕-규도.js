// job_status.py가 만든 파일. 직접 고치지 마세요.
(window.PIPELINE_JOBS = window.PIPELINE_JOBS || {})["공덕-규도"] = {
 "demo": false,
 "topic": "규도 마포공덕 본점 (공덕 규카츠)",
 "keyword": "공덕-규도",
 "updated": "2026-12-01T16:45:23+09:00",
 "stages": [
  {
   "id": "researcher",
   "state": "done",
   "message": "업체 정보 조사 완료",
   "started": "17:05",
   "finished": "17:11",
   "outputs": [
    "research/공덕-규도.md",
    "research/공덕-규도-현장메모.md"
   ]
  },
  {
   "id": "writer",
   "state": "done",
   "message": "블로그 초안 완성 (사진 마커 24, 정보 카드 1)",
   "started": "17:12",
   "finished": "17:20",
   "outputs": [
    "draft/공덕-규도.md"
   ]
  },
  {
   "id": "image-maker",
   "state": "done",
   "message": "정보 카드 1장, 사진 24장 연결",
   "started": "17:25",
   "finished": "17:35",
   "outputs": [
    "assets/공덕-규도/02-info-card.png"
   ]
  },
  {
   "id": "assembler",
   "state": "done",
   "message": "네이버 붙여넣기용 HTML 발행본 완성",
   "started": "17:36",
   "finished": "17:50",
   "outputs": [
    "publish/공덕-규도.html",
    "publish/공덕-규도.md",
    "publish/공덕-규도-할일.md"
   ]
  },
  {
   "id": "shorts-maker",
   "state": "done",
   "message": "쇼츠 완성: final-shorts 22.7초, final-clip 24.2초, 영상 14개 사용, 컷 37개",
   "outputs": [
    "shorts/공덕-규도/final-shorts.mp4",
    "shorts/공덕-규도/final-clip.mp4",
    "shorts/공덕-규도/caption.md"
   ],
   "started": "16:42",
   "finished": "16:45"
  }
 ],
 "log": [
  {
   "time": "17:00",
   "agent": "researcher",
   "text": "규도: 사진 55장·영상 17개 정리, 현장 메모 작성"
  },
  {
   "time": "17:11",
   "agent": "researcher",
   "text": "리서치 완료, 협찬(할인) 확인됨"
  },
  {
   "time": "17:20",
   "agent": "writer",
   "text": "초안 저장: draft/공덕-규도.md"
  },
  {
   "time": "17:25",
   "agent": "image-maker",
   "text": "정보 카드 작업 시작"
  },
  {
   "time": "17:35",
   "agent": "image-maker",
   "text": "정보 카드 저장, 마커 25개 치환"
  },
  {
   "time": "17:36",
   "agent": "assembler",
   "text": "발행본 조립 시작"
  },
  {
   "time": "17:50",
   "agent": "assembler",
   "text": "발행본·할 일 목록·HTML 저장 (고지는 본문 문장으로)"
  },
  {
   "time": "13:58",
   "agent": "shorts-maker",
   "text": "쇼츠 영상 소재 확인 중"
  },
  {
   "time": "13:58",
   "agent": "shorts-maker",
   "text": "쇼츠 시작: 영상 17개 회전·내용 확인 중"
  },
  {
   "time": "16:42",
   "agent": "shorts-maker",
   "text": "영상 17개 변환·회전 확인 완료, TTS 8문장 합성, 자막·컷 합성 중"
  },
  {
   "time": "16:45",
   "agent": "shorts-maker",
   "text": "쇼츠 완성: final-shorts 22.7초, final-clip 24.2초, 영상 14개 사용, 컷 37개"
  }
 ],
 "tts": {
  "month": "2026-12",
  "used": 180,
  "limit": 1000000,
  "voice": "Chirp3-HD Leda"
 }
};
