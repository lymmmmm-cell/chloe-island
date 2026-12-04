// job_status.py가 만든 파일. 직접 고치지 마세요.
(window.PIPELINE_JOBS = window.PIPELINE_JOBS || {})["산내숯불갈비-박달점"] = {
 "demo": false,
 "topic": "산내숯불갈비 박달점 맛집 후기",
 "keyword": "산내숯불갈비-박달점",
 "updated": "2026-12-04T14:17:28+09:00",
 "stages": [
  {
   "id": "researcher",
   "state": "done",
   "message": "리서치 완료: 안양 만안구 박달동, 메뉴·가격·영업시간 확인(단일 출처)",
   "outputs": [
    "research/산내숯불갈비-박달점.md"
   ],
   "started": "09:45",
   "finished": "09:48"
  },
  {
   "id": "writer",
   "state": "done",
   "message": "초안 완료: 약 1,900자, 사진 마커 13개",
   "outputs": [
    "draft/산내숯불갈비-박달점.md"
   ],
   "started": "09:48",
   "finished": "09:52"
  },
  {
   "id": "image-maker",
   "state": "done",
   "message": "정보 카드 마커 없음 → 이미지 생성 없음, 사진 마커 12·지도 1 유지",
   "outputs": [],
   "started": "09:52",
   "finished": "09:52"
  },
  {
   "id": "assembler",
   "state": "done",
   "message": "발행본 완료: 약 1,930자, 사진 12곳·지도 1곳 비어 있음(사진 폴더 접근 불가), 확인 항목 할일.md 참고",
   "outputs": [
    "publish/산내숯불갈비-박달점.md",
    "publish/산내숯불갈비-박달점.html",
    "publish/산내숯불갈비-박달점-할일.md"
   ],
   "started": "09:52",
   "finished": "14:17"
  },
  {
   "id": "shorts-maker",
   "state": "skipped",
   "message": "쇼츠 요청 없음",
   "outputs": [],
   "finished": "09:45"
  }
 ],
 "log": [
  {
   "time": "09:45",
   "agent": "researcher",
   "text": "새 글 시작: 산내숯불갈비 박달점 맛집 후기"
  },
  {
   "time": "09:45",
   "agent": "researcher",
   "text": "블로그사진/산내숯불갈비 폴더 접근 불가(자동 실행 환경) → 사진 자리 마커로 진행. 쇼츠 요청 없음 → skipped"
  },
  {
   "time": "09:45",
   "agent": "shorts-maker",
   "text": "쇼츠 요청 없음"
  },
  {
   "time": "09:48",
   "agent": "researcher",
   "text": "리서치 완료: 안양 만안구 박달동, 메뉴·가격·영업시간 확인(단일 출처)"
  },
  {
   "time": "09:48",
   "agent": "writer",
   "text": "초안 작성 시작"
  },
  {
   "time": "09:52",
   "agent": "writer",
   "text": "초안 완료: 약 1,900자, 사진 마커 13개"
  },
  {
   "time": "09:52",
   "agent": "image-maker",
   "text": "정보 카드 이미지 작업 시작"
  },
  {
   "time": "09:52",
   "agent": "image-maker",
   "text": "정보 카드 마커 없음 → 이미지 생성 없음, 사진 마커 12·지도 1 유지"
  },
  {
   "time": "09:52",
   "agent": "assembler",
   "text": "발행본 조립 시작"
  },
  {
   "time": "09:53",
   "agent": "assembler",
   "text": "사진 폴더(블로그사진/산내숯불갈비)를 자동 실행에서 읽지 못해 사진 자리는 마커로 남김. 영업시간·가격·전화는 단일 출처라 할일.md에서 확인 필요"
  },
  {
   "time": "14:17",
   "agent": "assembler",
   "text": "상황판 결과물 목록에 html·할일.md 추가(파일은 09:52에 이미 만들어져 있었음)"
  },
  {
   "time": "14:17",
   "agent": "assembler",
   "text": "💬 HTML은 publish/산내숯불갈비-박달점.html 로 09:52에 이미 만들어져 있었어요. 상황판 결과물 목록에 .md만 적혀 있어서 안 보였던 거라, 지금 html과 할일.md도 목록에 추가했어요."
  }
 ],
 "tts": {
  "month": "2026-12",
  "used": 180,
  "limit": 1000000,
  "voice": "Chirp3-HD Leda"
 }
};
