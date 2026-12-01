// job_status.py가 만든 파일. 직접 고치지 마세요.
(window.PIPELINE_JOBS = window.PIPELINE_JOBS || {})["실업급여-4차-실업인정"] = {
 "demo": false,
 "topic": "실업급여 4차 실업인정 받는 법 (직접 준비한 경험 정리)",
 "keyword": "실업급여-4차-실업인정",
 "updated": "2026-12-01T21:42:05+09:00",
 "stages": [
  {
   "id": "researcher",
   "state": "done",
   "message": "4차 출석·인정 활동·주의점 조사 완료 (4차 필요 횟수는 출처마다 달라 안내문 기준으로)",
   "outputs": [
    "research/실업급여-4차-실업인정.md",
    "research/_실업급여-4차-실업인정-키워드-목록.md"
   ],
   "started": "21:25",
   "finished": "21:34"
  },
  {
   "id": "writer",
   "state": "done",
   "message": "초안 완성 약 2,700자, 이미지 마커 6, 블로거 경험 자리 7",
   "outputs": [
    "draft/실업급여-4차-실업인정.md"
   ],
   "started": "21:35",
   "finished": "21:37"
  },
  {
   "id": "image-maker",
   "state": "done",
   "message": "정보 카드 4장 완성 (사진 자리 2개는 블로거용으로 남김)",
   "outputs": [
    "assets/실업급여-4차-실업인정/01-checklist-summary.png",
    "assets/실업급여-4차-실업인정/02-round-table.png",
    "assets/실업급여-4차-실업인정/03-activity-scope.png",
    "assets/실업급여-4차-실업인정/04-prep-checklist.png"
   ],
   "started": "21:38",
   "finished": "21:40"
  },
  {
   "id": "assembler",
   "state": "done",
   "message": "발행본·HTML·할 일 완성 (경험 7곳·사진 2장 블로거가 채우기)",
   "outputs": [
    "publish/실업급여-4차-실업인정.md",
    "publish/실업급여-4차-실업인정.html",
    "publish/실업급여-4차-실업인정-할일.md",
    "publish/실업급여-4차-실업인정-사진"
   ],
   "started": "21:40",
   "finished": "21:42"
  },
  {
   "id": "shorts-maker",
   "state": "skipped",
   "message": "쇼츠 요청 없음",
   "outputs": [],
   "finished": "21:42"
  }
 ],
 "log": [
  {
   "time": "21:25",
   "agent": "researcher",
   "text": "새 글 시작: 실업급여 4차 실업인정 받는 법 (직접 준비한 경험 정리)"
  },
  {
   "time": "21:25",
   "agent": "researcher",
   "text": "지시의 주제칸은 기존 '도쿄-가와구치코'였지만 본문은 새 주제(실업급여 4차 인정)라서 가와구치코 결과물은 건드리지 않고 새 글로 시작함. 쇼츠 요청 없음."
  },
  {
   "time": "21:34",
   "agent": "researcher",
   "text": "4차 출석·인정 활동·주의점 조사 완료 (4차 필요 횟수는 출처마다 달라 안내문 기준으로)"
  },
  {
   "time": "21:35",
   "agent": "writer",
   "text": "경험 정리형 초안 쓰는 중 (경험 자리는 표시로 남김)"
  },
  {
   "time": "21:37",
   "agent": "writer",
   "text": "4차 구직활동 횟수는 출처마다 달라(1회/2회) 단정하지 않고 '내 안내문 기준'으로 씀. 경험 내용은 지어내지 않고 [블로거 경험] 자리로 남김. 제휴 자리 없음."
  },
  {
   "time": "21:38",
   "agent": "image-maker",
   "text": "정보 카드 4장 만드는 중"
  },
  {
   "time": "21:40",
   "agent": "image-maker",
   "text": "정보 카드 4장 완성 (사진 자리 2개는 블로거용으로 남김)"
  },
  {
   "time": "21:40",
   "agent": "assembler",
   "text": "발행본·할 일 목록 만드는 중"
  },
  {
   "time": "21:42",
   "agent": "assembler",
   "text": "발행본·HTML·할 일 완성 (경험 7곳·사진 2장 블로거가 채우기)"
  },
  {
   "time": "21:42",
   "agent": "shorts-maker",
   "text": "쇼츠 요청 없음"
  }
 ],
 "tts": {
  "month": "2026-12",
  "used": 180,
  "limit": 1000000,
  "voice": "Chirp3-HD Leda"
 }
};
