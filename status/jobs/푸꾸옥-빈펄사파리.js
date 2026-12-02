// job_status.py가 만든 파일. 직접 고치지 마세요.
(window.PIPELINE_JOBS = window.PIPELINE_JOBS || {})["푸꾸옥-빈펄사파리"] = {
 "demo": false,
 "topic": "푸꾸옥 가족여행 빈펄 사파리 VIP (할머니 팔순, 숙소 세일링클럽)",
 "keyword": "푸꾸옥-빈펄사파리",
 "updated": "2026-12-02T15:27:00+09:00",
 "stages": [
  {
   "id": "researcher",
   "state": "done",
   "message": "메인 키워드 '푸꾸옥 빈펄사파리 VIP', 제휴 후보 3",
   "outputs": [
    "research/푸꾸옥-빈펄사파리.md"
   ],
   "started": "15:13",
   "finished": "15:20"
  },
  {
   "id": "writer",
   "state": "done",
   "message": "초안 완성 (약 2,700자, 사진 자리 13, 정보 카드 3, 제휴 자리 4)",
   "outputs": [
    "draft/푸꾸옥-빈펄사파리.md"
   ],
   "started": "15:20",
   "finished": "15:24"
  },
  {
   "id": "image-maker",
   "state": "done",
   "message": "정보 카드 4장 완성 (비교표 2장 분할)",
   "outputs": [
    "assets/푸꾸옥-빈펄사파리/03-vip-compare-a.png",
    "assets/푸꾸옥-빈펄사파리/03-vip-compare-b.png",
    "assets/푸꾸옥-빈펄사파리/10-vip-cost.png",
    "assets/푸꾸옥-빈펄사파리/11-senior-checklist.png"
   ],
   "started": "15:24",
   "finished": "15:26"
  },
  {
   "id": "assembler",
   "state": "running",
   "message": "발행본·HTML 조립 중",
   "outputs": [],
   "started": "15:27"
  },
  {
   "id": "shorts-maker",
   "state": "skipped",
   "message": "이번엔 쇼츠 요청 없음",
   "outputs": [],
   "finished": "15:20"
  }
 ],
 "log": [
  {
   "time": "15:13",
   "agent": "researcher",
   "text": "새 글 시작: 푸꾸옥 가족여행 빈펄 사파리 VIP (할머니 팔순, 숙소 세일링클럽)"
  },
  {
   "time": "15:13",
   "agent": "researcher",
   "text": "지시가 '도쿄 가와구치코' 주제 칸으로 왔지만 내용이 푸꾸옥 후기라 새 글로 판단. 블로그사진/푸꾸옥 폴더를 찾을 수 없어 사진 자리 표시로 진행. 쇼츠 요청 없음"
  },
  {
   "time": "15:20",
   "agent": "researcher",
   "text": "숙소는 Sailing Club Signature Resort Phu Quoc로 보고 조사(다르면 숙소 부분 재조사 필요)"
  },
  {
   "time": "15:20",
   "agent": "writer",
   "text": "경험형 초안 작성 중"
  },
  {
   "time": "15:20",
   "agent": "shorts-maker",
   "text": "이번엔 쇼츠 요청 없음"
  },
  {
   "time": "15:24",
   "agent": "writer",
   "text": "초안 완성 (약 2,700자, 사진 자리 13, 정보 카드 3, 제휴 자리 4)"
  },
  {
   "time": "15:24",
   "agent": "image-maker",
   "text": "정보 카드 3장 만드는 중"
  },
  {
   "time": "15:26",
   "agent": "image-maker",
   "text": "정보 카드 4장 완성 (비교표 2장 분할)"
  },
  {
   "time": "15:27",
   "agent": "assembler",
   "text": "발행본·HTML 조립 중"
  }
 ],
 "tts": {
  "month": "2026-12",
  "used": 180,
  "limit": 1000000,
  "voice": "Chirp3-HD Leda"
 }
};
