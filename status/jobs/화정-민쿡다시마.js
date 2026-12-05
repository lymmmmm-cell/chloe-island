// job_status.py가 만든 파일. 직접 고치지 마세요.
(window.PIPELINE_JOBS = window.PIPELINE_JOBS || {})["화정-민쿡다시마"] = {
 "demo": false,
 "topic": "화정 맛집 민쿡다시마 후기",
 "keyword": "화정-민쿡다시마",
 "updated": "2026-12-05T23:10:02+09:00",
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
   "state": "running",
   "message": "초안 작성 시작",
   "outputs": [],
   "started": "23:10"
  },
  {
   "id": "image-maker",
   "state": "idle",
   "message": "",
   "outputs": []
  },
  {
   "id": "assembler",
   "state": "idle",
   "message": "",
   "outputs": []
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
  }
 ],
 "tts": {
  "month": "2026-12",
  "used": 180,
  "limit": 1000000,
  "voice": "Chirp3-HD Leda"
 }
};
