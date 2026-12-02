// job_status.py가 만든 파일. 직접 고치지 마세요.
(window.PIPELINE_JOBS = window.PIPELINE_JOBS || {})["미닉스-프로"] = {
 "demo": false,
 "topic": "미닉스 프로 2년 사용 후기 (쿠팡 파트너스)",
 "keyword": "미닉스-프로",
 "updated": "2026-12-02T20:34:39+09:00",
 "stages": [
  {
   "id": "researcher",
   "state": "done",
   "message": "리서치 완료: 미닉스 미니건조기 PRO(3kg) 기준",
   "outputs": [
    "research/미닉스-프로.md"
   ],
   "started": "20:20",
   "finished": "20:28"
  },
  {
   "id": "writer",
   "state": "done",
   "message": "초안 완성 2,976자, 이미지 마커 9개, 쿠팡 링크 3개",
   "outputs": [
    "draft/미닉스-프로.md"
   ],
   "started": "20:28",
   "finished": "20:30"
  },
  {
   "id": "image-maker",
   "state": "done",
   "message": "정보 카드 3장 완료, 사진 자리 6개는 블로거 사진",
   "outputs": [
    "assets/미닉스-프로/"
   ],
   "started": "20:31",
   "finished": "20:33"
  },
  {
   "id": "assembler",
   "state": "done",
   "message": "발행본 완성: 라벨 모델명 확인·쿠팡 링크 3개·사진 6장 넣어주세요",
   "outputs": [
    "publish/미닉스-프로.md",
    "publish/미닉스-프로.html",
    "publish/미닉스-프로-할일.md"
   ],
   "started": "20:33",
   "finished": "20:34"
  },
  {
   "id": "shorts-maker",
   "state": "skipped",
   "message": "쇼츠 요청 없음",
   "outputs": [],
   "finished": "20:20"
  }
 ],
 "log": [
  {
   "time": "20:20",
   "agent": "researcher",
   "text": "새 글 시작: 미닉스 프로 2년 사용 후기 (쿠팡 파트너스)"
  },
  {
   "time": "20:20",
   "agent": "researcher",
   "text": "블로거 지시: 쿠팡 파트너스 글, 2년 사용 고장 없음. 사진 폴더 언급 없음 → 사진 자리 마커로 진행. 쇼츠 요청 없음."
  },
  {
   "time": "20:20",
   "agent": "shorts-maker",
   "text": "쇼츠 요청 없음"
  },
  {
   "time": "20:28",
   "agent": "researcher",
   "text": "판단: '미닉스 프로'=미니건조기 PRO(MNMD-110G, 2022.05 출시)로 진행. PRO+(3.5kg, 2024.05)도 후보라 라벨 모델명 확인 필요(110G=PRO, 120G=PRO+). PRO는 단종/품절 신호라 쿠팡 링크는 후속 PRO+일 수 있음 → 할일.md에 적음."
  },
  {
   "time": "20:28",
   "agent": "writer",
   "text": "초안 쓰는 중"
  },
  {
   "time": "20:30",
   "agent": "writer",
   "text": "제휴링크 본체는 현행 PRO+로(구형 PRO 단종 신호). 추정 문장 7곳은 할일.md로."
  },
  {
   "time": "20:31",
   "agent": "image-maker",
   "text": "정보 카드 3장 만드는 중"
  },
  {
   "time": "20:33",
   "agent": "image-maker",
   "text": "정보 카드 3장 완료, 사진 자리 6개는 블로거 사진"
  },
  {
   "time": "20:33",
   "agent": "assembler",
   "text": "발행본 조립 중"
  },
  {
   "time": "20:34",
   "agent": "assembler",
   "text": "본문 순수 약 1,860자(기준 2,000자에 약 140자 부족) → 구매 시기·가격·사용 빈도 2~3문장 넣으면 채워짐. '미닉스 미니건조기' 10회로 반복 기준 경계. 지어낸 '파워 J' 문장은 발행본에서 뺌."
  }
 ],
 "tts": {
  "month": "2026-12",
  "used": 180,
  "limit": 1000000,
  "voice": "Chirp3-HD Leda"
 }
};
