// job_status.py가 만든 파일. 직접 고치지 마세요.
(window.PIPELINE_JOBS = window.PIPELINE_JOBS || {})["실업급여-4차-실업인정-방문후기"] = {
 "demo": false,
 "topic": "실업급여 4차 실업인정 방문 후기",
 "keyword": "실업급여-4차-실업인정-방문후기",
 "updated": "2026-12-15T14:46:09+09:00",
 "stages": [
  {
   "id": "researcher",
   "state": "done",
   "message": "리서치 완료",
   "outputs": [
    "research/실업급여-4차-실업인정-방문후기.md"
   ],
   "started": "13:52",
   "finished": "13:52"
  },
  {
   "id": "writer",
   "state": "done",
   "message": "초안 완성",
   "outputs": [
    "draft/실업급여-4차-실업인정-방문후기-v2.md"
   ],
   "started": "13:52",
   "finished": "13:52"
  },
  {
   "id": "image-maker",
   "state": "done",
   "message": "카드 3장 추가(대표, 입사지원, 심리검사)",
   "outputs": [],
   "started": "13:52",
   "finished": "14:46"
  },
  {
   "id": "assembler",
   "state": "done",
   "message": "v4 HTML 완성, 카드 5장",
   "outputs": [
    "publish/실업급여-4차-실업인정-방문후기-v2.html",
    "publish/실업급여-4차-실업인정-방문후기-v3.html",
    "publish/실업급여-4차-실업인정-방문후기-v3-사진",
    "publish/실업급여-4차-실업인정-방문후기-v4.html",
    "publish/실업급여-4차-실업인정-방문후기-v4-사진"
   ],
   "started": "13:52",
   "finished": "14:46"
  },
  {
   "id": "shorts-maker",
   "state": "skipped",
   "message": "쇼츠 요청 없음",
   "outputs": [],
   "finished": "13:52"
  }
 ],
 "log": [
  {
   "time": "13:52",
   "agent": "researcher",
   "text": "새 글 시작: 실업급여 4차 실업인정 방문 후기"
  },
  {
   "time": "13:52",
   "agent": "researcher",
   "text": "리서치 완료"
  },
  {
   "time": "13:52",
   "agent": "writer",
   "text": "초안 완성"
  },
  {
   "time": "13:52",
   "agent": "image-maker",
   "text": "사진은 블로거가 직접 넣음"
  },
  {
   "time": "13:52",
   "agent": "shorts-maker",
   "text": "쇼츠 요청 없음"
  },
  {
   "time": "13:52",
   "agent": "assembler",
   "text": "붙여넣기용 HTML 완성, 사진 자리 4곳"
  },
  {
   "time": "13:54",
   "agent": "assembler",
   "text": "v3 HTML 완성(카드 2장). 사진 자리 5곳 남음"
  },
  {
   "time": "14:46",
   "agent": "image-maker",
   "text": "카드 3장 추가(대표, 입사지원, 심리검사)"
  },
  {
   "time": "14:46",
   "agent": "assembler",
   "text": "v4 HTML 완성, 카드 5장"
  }
 ],
 "tts": {
  "month": "2026-12",
  "used": 180,
  "limit": 1000000,
  "voice": "Chirp3-HD Leda"
 }
};
