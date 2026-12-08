// job_status.py가 만든 파일. 직접 고치지 마세요.
(window.PIPELINE_JOBS = window.PIPELINE_JOBS || {})["갯벌의조개-여의도본점"] = {
 "demo": false,
 "topic": "갯벌의 조개 여의도 본점 후기 (조개전골 2인, 토요일 점심)",
 "keyword": "갯벌의조개-여의도본점",
 "updated": "2026-12-08T16:28:35+09:00",
 "stages": [
  {
   "id": "researcher",
   "state": "done",
   "message": "리서치 완료: 극동VIP빌딩 2층, 대왕조개전골 2인 59,000원(현장 태블릿)",
   "outputs": [
    "research/갯벌의조개-여의도본점.md"
   ],
   "started": "10:23",
   "finished": "10:29"
  },
  {
   "id": "writer",
   "state": "done",
   "message": "보강본 v2 완성 약 2,080자, 사진 마커 11개",
   "outputs": [
    "draft/갯벌의조개-여의도본점.md",
    "draft/갯벌의조개-여의도본점-v2.md"
   ],
   "started": "10:34",
   "finished": "10:37"
  },
  {
   "id": "image-maker",
   "state": "skipped",
   "message": "정보 카드 마커 0개라 생략(사진만 사용)",
   "outputs": [],
   "finished": "10:32"
  },
  {
   "id": "assembler",
   "state": "done",
   "message": "v2 발행본 완성 2,076자, 사진 16장 · 할일 확인 필요",
   "outputs": [
    "publish/갯벌의조개-여의도본점-v2.md",
    "publish/갯벌의조개-여의도본점-v2.html",
    "publish/갯벌의조개-여의도본점-v2-할일.md"
   ],
   "started": "10:37",
   "finished": "10:38"
  },
  {
   "id": "shorts-maker",
   "state": "done",
   "message": "저용량본 v2 완성 28초, 14.0MB (화질 같음)",
   "outputs": [
    "shorts/갯벌의조개-여의도본점/final-shorts.mp4",
    "shorts/갯벌의조개-여의도본점/final-shorts-v2.mp4"
   ],
   "finished": "16:28",
   "started": "16:15"
  }
 ],
 "log": [
  {
   "time": "10:22",
   "agent": "researcher",
   "text": "새 글 시작: 갯벌의 조개 여의도 본점 후기 (조개전골 2인, 토요일 점심)"
  },
  {
   "time": "10:22",
   "agent": "shorts-maker",
   "text": "쇼츠 요청 없음"
  },
  {
   "time": "10:22",
   "agent": "researcher",
   "text": "사진 폴더는 iCloud '블로그 사진/갯벌'(사진 32장·영상 6개). 쇼츠 요청 없어 생략."
  },
  {
   "time": "10:23",
   "agent": "researcher",
   "text": "iCloud 사진 30장 중 16장만 변환됨. 14장(IMG_1214·1218·1220·1221·1224·1228·1231·1237·1238·1239·1242·1243·1247·1248)은 기기에 안 내려받아져 자동 실행에서 못 읽음 → 받아진 16장으로 진행, 나머지는 발행 전 블로거가 직접 넣기. 변환 도구 tools/convert_photos.py 추가."
  },
  {
   "time": "10:29",
   "agent": "researcher",
   "text": "여의도에 2곳(본점=국회의사당역 극동VIP빌딩, 여의도역점=아일렉스)이라 인스타·알바몬 '여의도본점' 표기로 극동VIP빌딩 매장으로 판단. 가격은 카카오맵 옛값(49,000원) 대신 현장 사진 가격 사용."
  },
  {
   "time": "10:29",
   "agent": "writer",
   "text": "초안 쓰는 중"
  },
  {
   "time": "10:32",
   "agent": "writer",
   "text": "초안 완성 약 2,100자, 사진 마커 11개(16장)"
  },
  {
   "time": "10:32",
   "agent": "image-maker",
   "text": "정보 카드 마커 0개라 생략(사진만 사용)"
  },
  {
   "time": "10:32",
   "agent": "assembler",
   "text": "발행본 조립 중"
  },
  {
   "time": "10:34",
   "agent": "writer",
   "text": "assembler 1차 발행본 본문이 공백 제외 약 1,610자로 맛집 기준 1,800자 미달 → 사진·리서치 근거로만 보강한 -v2 작성. 1차 파일은 그대로 둠."
  },
  {
   "time": "10:37",
   "agent": "writer",
   "text": "보강본 v2 완성 약 2,080자, 사진 마커 11개"
  },
  {
   "time": "10:37",
   "agent": "assembler",
   "text": "v2 발행본 조립 중"
  },
  {
   "time": "10:38",
   "agent": "assembler",
   "text": "최종본은 -v2. 확인할 것: 극동VIP빌딩 2층 매장이 맞는지, 결제 금액 59,000원, 추정 문장 8개, iCloud에서 내려받지 못해 빠진 사진 14장."
  },
  {
   "time": "16:15",
   "agent": "shorts-maker",
   "text": "쇼츠 완성 28초, 18.6MB"
  },
  {
   "time": "16:28",
   "agent": "shorts-maker",
   "text": "저용량본 v2 완성 28초, 14.0MB (화질 같음)"
  }
 ],
 "tts": {
  "month": "2026-12",
  "used": 180,
  "limit": 1000000,
  "voice": "Chirp3-HD Leda"
 }
};
