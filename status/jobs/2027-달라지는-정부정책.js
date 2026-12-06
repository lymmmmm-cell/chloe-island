// job_status.py가 만든 파일. 직접 고치지 마세요.
(window.PIPELINE_JOBS = window.PIPELINE_JOBS || {})["2027-달라지는-정부정책"] = {
 "demo": false,
 "topic": "2027년 달라지는 정부 정책 (조회수 키워드)",
 "keyword": "2027-달라지는-정부정책",
 "updated": "2026-12-06T22:11:35+09:00",
 "stages": [
  {
   "id": "researcher",
   "state": "done",
   "message": "메인 키워드 '2027년 달라지는 지원금', 정책 18개+참고 4개",
   "outputs": [
    "research/2027-달라지는-정부정책.md"
   ],
   "started": "21:58",
   "finished": "22:03"
  },
  {
   "id": "writer",
   "state": "done",
   "message": "초안 완성 약 2,600자, 정보 카드 마커 5개, 비교표 4개",
   "outputs": [
    "draft/2027-달라지는-정부정책.md"
   ],
   "started": "22:03",
   "finished": "22:07"
  },
  {
   "id": "image-maker",
   "state": "done",
   "message": "정보 카드 5장 완성, 마커 치환",
   "outputs": [
    "assets/2027-달라지는-정부정책"
   ],
   "started": "22:07",
   "finished": "22:10"
  },
  {
   "id": "assembler",
   "state": "done",
   "message": "발행본 완성 약 2,780자, 카드 5장 — 발행 직전 미확정 4건 재확인",
   "outputs": [
    "publish/2027-달라지는-정부정책.md",
    "publish/2027-달라지는-정부정책.html",
    "publish/2027-달라지는-정부정책-할일.md"
   ],
   "started": "22:10",
   "finished": "22:11"
  },
  {
   "id": "shorts-maker",
   "state": "skipped",
   "message": "쇼츠 요청 없음",
   "outputs": [],
   "finished": "22:11"
  }
 ],
 "log": [
  {
   "time": "21:58",
   "agent": "researcher",
   "text": "새 글 시작: 2027년 달라지는 정부 정책 (조회수 키워드)"
  },
  {
   "time": "21:58",
   "agent": "researcher",
   "text": "글감 번호 없는 새 글. 키워드는 파일명용 임시로 '2027-달라지는-정부정책'으로 정하고 실제 메인 키워드는 researcher가 검색 수요 기준으로 고름. 사진·경험 없는 정보성 글(해요체). 쇼츠 요청 없음."
  },
  {
   "time": "22:03",
   "agent": "researcher",
   "text": "넓은 '2027 달라지는 것'은 정부·언론이 상위라 서브로, 최저임금은 답이 한 줄이라 제외. 12/2 국회 통과 반영본으로 차별화. 아동기본수당·기초연금 등은 법 개정 전이라 '예정'으로 표시."
  },
  {
   "time": "22:03",
   "agent": "writer",
   "text": "정보성 초안 쓰는 중"
  },
  {
   "time": "22:07",
   "agent": "writer",
   "text": "정책 글이라 제휴링크 없음. 미확정 4건(아동수당법·근로장려금 최종액·월세공제 시행시기·기초연금법)은 '확정 예정'으로 표시, 발행 직전 재확인 필요."
  },
  {
   "time": "22:07",
   "agent": "image-maker",
   "text": "정보 카드 5장 만드는 중"
  },
  {
   "time": "22:10",
   "agent": "image-maker",
   "text": "정보 카드 5장 완성, 마커 치환"
  },
  {
   "time": "22:10",
   "agent": "assembler",
   "text": "발행본 조립 중"
  },
  {
   "time": "22:11",
   "agent": "shorts-maker",
   "text": "쇼츠 요청 없음"
  },
  {
   "time": "22:11",
   "agent": "assembler",
   "text": "발행본 완성 약 2,780자, 카드 5장 — 발행 직전 미확정 4건 재확인"
  }
 ],
 "tts": {
  "month": "2026-12",
  "used": 180,
  "limit": 1000000,
  "voice": "Chirp3-HD Leda"
 }
};
