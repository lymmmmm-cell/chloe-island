// job_status.py가 만든 파일. 직접 고치지 마세요.
(window.PIPELINE_JOBS = window.PIPELINE_JOBS || {})["실업급여-조기재취업수당"] = {
 "demo": false,
 "topic": "실업급여 조기재취업수당 조건·신청 방법 (정보성)",
 "keyword": "실업급여-조기재취업수당",
 "updated": "2026-12-04T14:30:02+09:00",
 "stages": [
  {
   "id": "researcher",
   "state": "done",
   "message": "리서치 완료, 2026-11 300만원 개편 반영, 질문형 소제목 9개",
   "outputs": [
    "research/실업급여-조기재취업수당.md"
   ],
   "started": "14:12",
   "finished": "14:22"
  },
  {
   "id": "writer",
   "state": "done",
   "message": "초안 완성 약 2,900자, 정보 카드 마커 7개",
   "outputs": [
    "draft/실업급여-조기재취업수당.md"
   ],
   "started": "14:22",
   "finished": "14:25"
  },
  {
   "id": "image-maker",
   "state": "done",
   "message": "정보 카드 7장 완성, 마커 치환",
   "outputs": [
    "assets/실업급여-조기재취업수당/"
   ],
   "started": "14:25",
   "finished": "14:28"
  },
  {
   "id": "assembler",
   "state": "done",
   "message": "발행본 완성, 공백 제외 3,074자, 카드 7장, 4차 글과 내부링크 연결만 남음",
   "outputs": [
    "publish/실업급여-조기재취업수당.md",
    "publish/실업급여-조기재취업수당.html",
    "publish/실업급여-조기재취업수당-할일.md",
    "publish/실업급여-조기재취업수당-사진"
   ],
   "started": "14:28",
   "finished": "14:30"
  },
  {
   "id": "shorts-maker",
   "state": "skipped",
   "message": "쇼츠 요청 없음",
   "outputs": [],
   "finished": "14:29"
  }
 ],
 "log": [
  {
   "time": "14:12",
   "agent": "researcher",
   "text": "새 글 시작: 실업급여 조기재취업수당 조건·신청 방법 (정보성)"
  },
  {
   "time": "14:12",
   "agent": "researcher",
   "text": "주제 판단: 지난 글(4차 실업인정) 후속으로 수급 중인 사람이 다음에 많이 찾는 '조기재취업수당'을 골랐어요. 사진 언급이 없어 정보성(해요체) 글로 진행, 쇼츠 요청 없음"
  },
  {
   "time": "14:22",
   "agent": "researcher",
   "text": "리서치 완료, 2026-11 300만원 개편 반영, 질문형 소제목 9개"
  },
  {
   "time": "14:22",
   "agent": "writer",
   "text": "초안 쓰는 중"
  },
  {
   "time": "14:25",
   "agent": "writer",
   "text": "초안 완성 약 2,900자, 정보 카드 마커 7개"
  },
  {
   "time": "14:25",
   "agent": "image-maker",
   "text": "정보 카드 7장 만드는 중"
  },
  {
   "time": "14:28",
   "agent": "image-maker",
   "text": "정보 카드 7장 완성, 마커 치환"
  },
  {
   "time": "14:28",
   "agent": "assembler",
   "text": "발행본 조립 중"
  },
  {
   "time": "14:29",
   "agent": "shorts-maker",
   "text": "쇼츠 요청 없음"
  },
  {
   "time": "14:30",
   "agent": "assembler",
   "text": "발행본 완성, 공백 제외 3,074자, 카드 7장, 4차 글과 내부링크 연결만 남음"
  }
 ],
 "tts": {
  "month": "2026-12",
  "used": 180,
  "limit": 1000000,
  "voice": "Chirp3-HD Leda"
 }
};
