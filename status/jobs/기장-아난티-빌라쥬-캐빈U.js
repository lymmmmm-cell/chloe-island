// job_status.py가 만든 파일. 직접 고치지 마세요.
(window.PIPELINE_JOBS = window.PIPELINE_JOBS || {})["기장-아난티-빌라쥬-캐빈U"] = {
 "demo": false,
 "topic": "기장 아난티 빌라쥬 캐빈 U 후기",
 "keyword": "기장-아난티-빌라쥬-캐빈U",
 "updated": "2026-12-16T16:36:58+09:00",
 "stages": [
  {
   "id": "researcher",
   "state": "done",
   "message": "리서치 완료",
   "outputs": [
    "research/기장-아난티-빌라쥬-캐빈U.md"
   ],
   "started": "10:15",
   "finished": "10:15"
  },
  {
   "id": "writer",
   "state": "done",
   "message": "사진 전부 넣어 다시 씀, 공백 제외 약 4,000자",
   "outputs": [
    "draft/기장-아난티-빌라쥬-캐빈U-v2.md",
    "draft/기장-아난티-빌라쥬-캐빈U-v3.md"
   ],
   "started": "10:15",
   "finished": "16:34"
  },
  {
   "id": "image-maker",
   "state": "done",
   "message": "사진 51장 + gif 1개",
   "outputs": [],
   "started": "10:15",
   "finished": "16:35"
  },
  {
   "id": "assembler",
   "state": "done",
   "message": "엄마 환갑 여행 내용 반영 v4, 사진 51장",
   "outputs": [
    "publish/기장-아난티-빌라쥬-캐빈U-v2.html",
    "publish/기장-아난티-빌라쥬-캐빈U-v2-사진",
    "publish/기장-아난티-빌라쥬-캐빈U-v3.html",
    "publish/기장-아난티-빌라쥬-캐빈U-v3-사진",
    "publish/기장-아난티-빌라쥬-캐빈U-v4.html",
    "publish/기장-아난티-빌라쥬-캐빈U-v4-사진"
   ],
   "started": "10:15",
   "finished": "16:36"
  },
  {
   "id": "shorts-maker",
   "state": "skipped",
   "message": "쇼츠 요청 없음",
   "outputs": [],
   "finished": "10:15"
  }
 ],
 "log": [
  {
   "time": "10:15",
   "agent": "researcher",
   "text": "새 글 시작: 기장 아난티 빌라쥬 캐빈 U 후기"
  },
  {
   "time": "10:15",
   "agent": "researcher",
   "text": "리서치 완료"
  },
  {
   "time": "10:15",
   "agent": "writer",
   "text": "초안 완성"
  },
  {
   "time": "10:15",
   "agent": "image-maker",
   "text": "사진 7장 정리"
  },
  {
   "time": "10:15",
   "agent": "shorts-maker",
   "text": "쇼츠 요청 없음"
  },
  {
   "time": "10:15",
   "agent": "assembler",
   "text": "붙여넣기용 HTML과 사진 7장 완성"
  },
  {
   "time": "16:34",
   "agent": "writer",
   "text": "사진 전부 넣어 다시 씀, 공백 제외 약 4,000자"
  },
  {
   "time": "16:35",
   "agent": "image-maker",
   "text": "사진 51장 + gif 1개"
  },
  {
   "time": "16:35",
   "agent": "assembler",
   "text": "붙여넣기용 HTML v3, 사진 51장 전부 사용"
  },
  {
   "time": "16:36",
   "agent": "assembler",
   "text": "엄마 환갑 여행 내용 반영 v4, 사진 51장"
  }
 ],
 "tts": {
  "month": "2026-12",
  "used": 180,
  "limit": 1000000,
  "voice": "Chirp3-HD Leda"
 }
};
