// job_status.py가 만든 파일. 직접 고치지 마세요.
(window.PIPELINE_JOBS = window.PIPELINE_JOBS || {})["화정-민쿡다시마"] = {
 "demo": false,
 "topic": "화정 맛집 민쿡다시마 후기",
 "keyword": "화정-민쿡다시마",
 "updated": "2026-12-05T23:16:43+09:00",
 "stages": [
  {
   "id": "researcher",
   "state": "done",
   "message": "리서치 완료: 상호 민쿡다시마 확인, 화정역 1번 출구 도보권, 12피스 메뉴 2종(특모둠/모둠스페셜)이라 사진 확인 필요",
   "outputs": [
    "research/화정-민쿡다시마.md"
   ],
   "started": "23:08",
   "finished": "23:09"
  },
  {
   "id": "writer",
   "state": "done",
   "message": "초안 완료: 약 2,100자, 사진 마커 17개, 12피스는 영수증 기준 특모둠초밥 21,000원",
   "outputs": [
    "draft/화정-민쿡다시마.md"
   ],
   "started": "23:10",
   "finished": "23:13"
  },
  {
   "id": "image-maker",
   "state": "done",
   "message": "정보 카드 마커 없음 → 이미지 생성 없음, 사진 마커 16개 유지",
   "outputs": [],
   "started": "23:13",
   "finished": "23:13"
  },
  {
   "id": "assembler",
   "state": "done",
   "message": "발행본 완성: 사진 25장 배치, 약 1,700자(맛 감상 한두 줄 추가 권장), 09번 사진 영수증 가리기 필요",
   "outputs": [
    "publish/화정-민쿡다시마.md",
    "publish/화정-민쿡다시마.html",
    "publish/화정-민쿡다시마-할일.md",
    "publish/화정-민쿡다시마-사진/"
   ],
   "started": "23:14",
   "finished": "23:16"
  },
  {
   "id": "shorts-maker",
   "state": "skipped",
   "message": "쇼츠 요청 없음",
   "outputs": [],
   "finished": "23:06"
  }
 ],
 "log": [
  {
   "time": "23:06",
   "agent": "researcher",
   "text": "새 글 시작: 화정 맛집 민쿡다시마 후기"
  },
  {
   "time": "23:06",
   "agent": "shorts-maker",
   "text": "쇼츠 요청 없음"
  },
  {
   "time": "23:06",
   "agent": "researcher",
   "text": "지시의 '민국 다시마'는 사진 폴더명 기준 '민쿡다시마'로 보고 진행(리서치에서 상호 확인). 주차: 이마트 주차장 1시간 지원, 10분당 1,000원(블로거 제공). 메뉴: 초밥 정식 + 초밥 12피스, 리뷰 이벤트 새우튀김"
  },
  {
   "time": "23:08",
   "agent": "researcher",
   "text": "블로그 사진/민쿡다시마 사진 27장 JPEG 변환 → assets/화정-민쿡다시마/photos/ (영상 2개는 쇼츠 없어 제외, iCloud 원본 그대로)"
  },
  {
   "time": "23:09",
   "agent": "researcher",
   "text": "리서치 완료: 상호 민쿡다시마 확인, 화정역 1번 출구 도보권, 12피스 메뉴 2종(특모둠/모둠스페셜)이라 사진 확인 필요"
  },
  {
   "time": "23:10",
   "agent": "writer",
   "text": "초안 작성 시작"
  },
  {
   "time": "23:13",
   "agent": "writer",
   "text": "12피스=특모둠초밥(12p) 21,000원(영수증 IMG_1179·주문화면 IMG_1175 근거), 초밥정식 27,000원(영수증 19:43 저녁). 영업시간·휴무는 출처마다 달라 '방문 전 전화 확인'으로"
  },
  {
   "time": "23:13",
   "agent": "image-maker",
   "text": "정보 카드 이미지 작업 시작"
  },
  {
   "time": "23:13",
   "agent": "image-maker",
   "text": "정보 카드 마커 없음 → 이미지 생성 없음, 사진 마커 16개 유지"
  },
  {
   "time": "23:14",
   "agent": "assembler",
   "text": "발행본 조립 시작"
  },
  {
   "time": "23:16",
   "agent": "assembler",
   "text": "주차 문구 블로거 표현 그대로 2곳, 리뷰 이벤트 새우튀김 포함. 확인 필요: 12피스 옵션(3,500/24,500 흔적), 우동·죽 정식 포함 여부, 추정 문장 6곳"
  }
 ],
 "tts": {
  "month": "2026-12",
  "used": 180,
  "limit": 1000000,
  "voice": "Chirp3-HD Leda"
 }
};
