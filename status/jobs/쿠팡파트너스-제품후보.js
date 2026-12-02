// job_status.py가 만든 파일. 직접 고치지 마세요.
(window.PIPELINE_JOBS = window.PIPELINE_JOBS || {})["쿠팡파트너스-제품후보"] = {
 "demo": false,
 "topic": "쿠팡 파트너스 제휴링크용 제품 리뷰 글감 리서치 (블로거 사용 제품 중)",
 "keyword": "쿠팡파트너스-제품후보",
 "updated": "2026-12-02T17:21:34+09:00",
 "stages": [
  {
   "id": "researcher",
   "state": "done",
   "message": "후보 9개 정리, 추천 1순위 무자기 그릇 · 2순위 일본 eSIM · 3순위 온천 준비물",
   "outputs": [
    "research/쿠팡파트너스-제품후보.md"
   ],
   "started": "17:14",
   "finished": "17:21"
  },
  {
   "id": "writer",
   "state": "blocked",
   "message": "리서치만 요청하셔서 여기서 멈춤",
   "outputs": [],
   "question": "후보 중 어떤 제품으로 쓸까요? 일본 여행 때 데이터는 eSIM·유심·로밍 중 무엇을 썼는지, 무자기 그릇을 아직 쓰는지, 폴더에 없는 평소 잘 쓰는 제품이 있는지도 알려주세요."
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
   "state": "idle",
   "message": "",
   "outputs": []
  }
 ],
 "log": [
  {
   "time": "17:14",
   "agent": "researcher",
   "text": "새 글 시작: 쿠팡 파트너스 제휴링크용 제품 리뷰 글감 리서치 (블로거 사용 제품 중)"
  },
  {
   "time": "17:14",
   "agent": "researcher",
   "text": "지시가 '리서치만, 부엉만'이라 researcher만 실행하고 writer~shorts는 하지 않음. 사진 폴더 언급이 없어 기존 글·스타일가이드에서 블로거 사용 제품을 찾아 후보로 삼음."
  },
  {
   "time": "17:21",
   "agent": "researcher",
   "text": "기존 글에서 산 게 확인된 제품은 무자기 그릇 하나뿐. 쿠팡·네이버 접속이 막혀 쿠팡 판매 여부와 검색량은 확인 못 함(파일 8장 확인 필요 목록 참고)."
  },
  {
   "time": "17:21",
   "agent": "writer",
   "text": "리서치만 요청하셔서 여기서 멈춤"
  }
 ],
 "tts": {
  "month": "2026-12",
  "used": 180,
  "limit": 1000000,
  "voice": "Chirp3-HD Leda"
 }
};
