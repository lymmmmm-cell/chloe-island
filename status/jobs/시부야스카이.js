// job_status.py가 만든 파일. 직접 고치지 마세요.
(window.PIPELINE_JOBS = window.PIPELINE_JOBS || {})["시부야스카이"] = {
 "demo": false,
 "topic": "시부야스카이 가는 법·입장권 가격·방문 후기 (12월 후지산 뷰)",
 "keyword": "시부야스카이",
 "updated": "2026-12-02T13:22:47+09:00",
 "stages": [
  {
   "id": "researcher",
   "state": "done",
   "message": "가는 법·2026 가격·12월 후지산·제휴 후보 조사 완료 (사진 17장 정리)",
   "outputs": [
    "research/시부야스카이.md"
   ],
   "started": "12:54",
   "finished": "13:04"
  },
  {
   "id": "writer",
   "state": "done",
   "message": "초안 완료: 이미지 마커 18개(정보 카드 3), 제휴 자리 4(상품 3)",
   "outputs": [
    "draft/시부야스카이.md"
   ],
   "started": "13:13",
   "finished": "13:17"
  },
  {
   "id": "image-maker",
   "state": "done",
   "message": "정보 카드 3장 완료 (가격·12월 일몰·반입 금지)",
   "outputs": [
    "assets/시부야스카이/01-ticket-price.png",
    "assets/시부야스카이/02-december-sunset.png",
    "assets/시부야스카이/03-rooftop-rules.png"
   ],
   "started": "13:17",
   "finished": "13:19"
  },
  {
   "id": "assembler",
   "state": "done",
   "message": "발행본·HTML(마루부리 13)·사진 18장 완료, 공백 제외 2,490자, 제휴 자리 4",
   "outputs": [
    "publish/시부야스카이.md",
    "publish/시부야스카이.html",
    "publish/시부야스카이-사진",
    "publish/시부야스카이-할일.md"
   ],
   "started": "13:19",
   "finished": "13:22"
  },
  {
   "id": "shorts-maker",
   "state": "skipped",
   "message": "이번엔 쇼츠 요청 없음",
   "outputs": [],
   "finished": "12:54"
  }
 ],
 "log": [
  {
   "time": "12:53",
   "agent": "researcher",
   "text": "새 글 시작: 시부야스카이 가는 법·입장권 가격·방문 후기 (12월 후지산 뷰)"
  },
  {
   "time": "12:54",
   "agent": "researcher",
   "text": "판단: 지시 주제란은 기존 '도쿄-가와구치코'였지만 내용이 시부야스카이 글이라 새 글(시부야스카이)로 시작. 사진은 '블로그 사진/시부야스카이' 19개(동영상 2) 복사, 쇼츠 요청 없음"
  },
  {
   "time": "12:54",
   "agent": "shorts-maker",
   "text": "이번엔 쇼츠 요청 없음"
  },
  {
   "time": "13:04",
   "agent": "researcher",
   "text": "판단: 지시가 부엉(researcher) 앞이라 리서치까지만 진행, writer는 블로거 지시 후 시작. 방문일은 사진 속 2023-12-29로 추정, 본문 가격은 2026년 현재 기준(웹 2,700/3,400엔). 제휴 1순위 입장권(클룩·KKday 공인), 마이리얼트립 입장권은 공인 판매처 아님 → 보류. 블로거 확인: 실제 낸 가격·예약처, 동영상 2개 내용"
  },
  {
   "time": "13:13",
   "agent": "writer",
   "text": "판단: 리서치는 오늘 13:04 완료본(2026-12 요금·11/19 여권 규정 반영)이 최신이라 재사용, writer부터 이어서 진행"
  },
  {
   "time": "13:17",
   "agent": "writer",
   "text": "초안 완료: 이미지 마커 18개(정보 카드 3), 제휴 자리 4(상품 3)"
  },
  {
   "time": "13:17",
   "agent": "image-maker",
   "text": "정보 카드 3장 제작 중"
  },
  {
   "time": "13:19",
   "agent": "image-maker",
   "text": "정보 카드 3장 완료 (가격·12월 일몰·반입 금지)"
  },
  {
   "time": "13:19",
   "agent": "assembler",
   "text": "발행본·HTML·사진 폴더 조립 중"
  },
  {
   "time": "13:22",
   "agent": "assembler",
   "text": "발행본·HTML(마루부리 13)·사진 18장 완료, 공백 제외 2,490자, 제휴 자리 4"
  }
 ],
 "tts": {
  "month": "2026-12",
  "used": 180,
  "limit": 1000000,
  "voice": "Chirp3-HD Leda"
 }
};
