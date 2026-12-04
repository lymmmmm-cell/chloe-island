// job_status.py가 만든 파일. 직접 고치지 마세요.
(window.PIPELINE_JOBS = window.PIPELINE_JOBS || {})["푸꾸옥-빈펄사파리"] = {
 "demo": false,
 "topic": "푸꾸옥 가족여행 빈펄 사파리 VIP (할머니 팔순, 숙소 세일링클럽)",
 "keyword": "푸꾸옥-빈펄사파리",
 "updated": "2026-12-04T14:27:31+09:00",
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
   "state": "blocked",
   "message": "사진 폴더가 iCloud에서 맥으로 아직 안 내려와 있어 읽을 수 없음",
   "outputs": [
    "publish/푸꾸옥-빈펄사파리.md",
    "publish/푸꾸옥-빈펄사파리.html",
    "publish/푸꾸옥-빈펄사파리-할일.md",
    "publish/푸꾸옥-빈펄사파리-사진"
   ],
   "started": "15:27",
   "finished": "15:28",
   "question": "블로그 사진/푸꾸옥빈펄 폴더는 찾았는데 iCloud에만 있고 맥에 내려받아지지 않아 사진을 열 수 없어요. 맥 Finder에서 그 폴더를 우클릭 → '지금 다운로드'(또는 '이 Mac에 유지') 한 뒤 같은 지시를 다시 보내주시면 사진 넣어서 -v2로 다시 조합할게요."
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
  },
  {
   "time": "15:28",
   "agent": "assembler",
   "text": "블로그사진/푸꾸옥 폴더 접근 불가로 사진 13자리는 마커로 남김. 숙소명·OO 10곳·추정 문장 8곳은 할일.md 참고"
  },
  {
   "time": "14:27",
   "agent": "assembler",
   "text": "자동 실행에서 폴더 목록 읽기가 iCloud 미다운로드 오류(Errno 11)로 실패. brctl download는 권한 밖이라 실행 못 함. 기존 발행본은 사진 자리 마커만 있어 다시 조합해도 같은 결과라 멈춤"
  }
 ],
 "tts": {
  "month": "2026-12",
  "used": 180,
  "limit": 1000000,
  "voice": "Chirp3-HD Leda"
 }
};
