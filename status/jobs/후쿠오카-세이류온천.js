// job_status.py가 만든 파일. 직접 고치지 마세요.
(window.PIPELINE_JOBS = window.PIPELINE_JOBS || {})["후쿠오카-세이류온천"] = {
 "demo": false,
 "topic": "나카가와 세이류 온천 후기",
 "keyword": "후쿠오카-세이류온천",
 "updated": "2026-12-01T08:56:00+00:00",
 "stages": [
  {
   "id": "researcher",
   "state": "done",
   "message": "리서치 완료: 셔틀은 지금 오하시역 출발, 요금 2022 대비 +200엔",
   "outputs": [
    "research/후쿠오카-세이류온천.md",
    "research/후쿠오카-세이류온천-현장메모.md"
   ],
   "started": "13:05",
   "finished": "13:11"
  },
  {
   "id": "writer",
   "state": "done",
   "message": "초안 완료, 본문 약 2,530자, 사진 18장·정보 카드 3개, 제휴링크 3개",
   "outputs": [
    "draft/후쿠오카-세이류온천.md"
   ],
   "started": "13:12",
   "finished": "13:18"
  },
  {
   "id": "image-maker",
   "state": "done",
   "message": "정보 카드 3장 완료 (가는 법, 셔틀 시간표, 요금 비교)",
   "outputs": [
    "assets/후쿠오카-세이류온천/01-route-summary.png",
    "assets/후쿠오카-세이류온천/02-shuttle-timetable.png",
    "assets/후쿠오카-세이류온천/03-price-compare.png"
   ],
   "started": "13:18",
   "finished": "13:21"
  },
  {
   "id": "assembler",
   "state": "done",
   "message": "발행본·붙여넣기 HTML·업로드용 사진 폴더(21장) 완성",
   "outputs": [
    "publish/후쿠오카-세이류온천.md",
    "publish/후쿠오카-세이류온천.html",
    "publish/후쿠오카-세이류온천-할일.md",
    "publish/후쿠오카-세이류온천-사진"
   ],
   "started": "13:21",
   "finished": "08:56"
  },
  {
   "id": "shorts-maker",
   "state": "skipped",
   "message": "쇼츠 요청 없음",
   "outputs": [],
   "finished": "13:05"
  }
 ],
 "log": [
  {
   "time": "13:05",
   "agent": "researcher",
   "text": "새 글 시작: 나카가와 세이류 온천 후기"
  },
  {
   "time": "13:05",
   "agent": "researcher",
   "text": "가는 법·셔틀·요금·영업시간 검색 중"
  },
  {
   "time": "13:05",
   "agent": "shorts-maker",
   "text": "쇼츠 요청 없음"
  },
  {
   "time": "13:11",
   "agent": "researcher",
   "text": "리서치 완료: 셔틀은 지금 오하시역 출발, 요금 2022 대비 +200엔"
  },
  {
   "time": "13:12",
   "agent": "writer",
   "text": "경험형 초안 쓰는 중"
  },
  {
   "time": "13:18",
   "agent": "writer",
   "text": "초안 완료, 본문 약 2,530자, 사진 18장·정보 카드 3개, 제휴링크 3개"
  },
  {
   "time": "13:18",
   "agent": "image-maker",
   "text": "정보 카드 3장 만드는 중"
  },
  {
   "time": "13:21",
   "agent": "image-maker",
   "text": "정보 카드 3장 완료 (가는 법, 셔틀 시간표, 요금 비교)"
  },
  {
   "time": "13:21",
   "agent": "assembler",
   "text": "발행본 MD·HTML 조립 중"
  },
  {
   "time": "13:27",
   "agent": "assembler",
   "text": "발행본 완성: 본문 2,536자, 사진 18장+카드 3장, 제휴링크 3개, 메모 9곳 채우기 남음"
  },
  {
   "time": "08:56",
   "agent": "assembler",
   "text": "업로드용 사진 폴더 만듦: 번호 순서대로 21장"
  }
 ],
 "tts": {
  "month": "2026-12",
  "used": 180,
  "limit": 1000000,
  "voice": "Chirp3-HD Leda"
 }
};
