// job_status.py가 만든 파일. 직접 고치지 마세요.
(window.PIPELINE_JOBS = window.PIPELINE_JOBS || {})["실업급여-면접-불참-부정수급"] = {
 "demo": false,
 "topic": "실업급여 면접 불참, 부정수급일까",
 "keyword": "실업급여-면접-불참-부정수급",
 "updated": "2026-12-09T11:11:10+09:00",
 "stages": [
  {
   "id": "researcher",
   "state": "done",
   "message": "리서치 완료",
   "outputs": [
    "research/실업급여-면접-불참-부정수급.md"
   ],
   "started": "11:10",
   "finished": "11:10"
  },
  {
   "id": "writer",
   "state": "done",
   "message": "초안 완성",
   "outputs": [
    "draft/실업급여-면접-불참-부정수급-v2.md"
   ],
   "started": "11:10",
   "finished": "11:10"
  },
  {
   "id": "image-maker",
   "state": "done",
   "message": "정보 카드 2장 완료",
   "outputs": [],
   "started": "11:11",
   "finished": "11:11"
  },
  {
   "id": "assembler",
   "state": "done",
   "message": "HTML 완성. 발행 전 2주 정지 조건을 1350에 확인",
   "outputs": [
    "publish/실업급여-면접-불참-부정수급-v2.html",
    "publish/실업급여-면접-불참-부정수급-v2-사진"
   ],
   "started": "11:11",
   "finished": "11:11"
  },
  {
   "id": "shorts-maker",
   "state": "skipped",
   "message": "쇼츠 요청 없음",
   "outputs": [],
   "finished": "11:11"
  }
 ],
 "log": [
  {
   "time": "11:10",
   "agent": "researcher",
   "text": "새 글 시작: 실업급여 면접 불참, 부정수급일까"
  },
  {
   "time": "11:10",
   "agent": "researcher",
   "text": "리서치 완료"
  },
  {
   "time": "11:10",
   "agent": "writer",
   "text": "초안 완성"
  },
  {
   "time": "11:11",
   "agent": "image-maker",
   "text": "정보 카드 2장 완료"
  },
  {
   "time": "11:11",
   "agent": "shorts-maker",
   "text": "쇼츠 요청 없음"
  },
  {
   "time": "11:11",
   "agent": "assembler",
   "text": "HTML 완성. 발행 전 2주 정지 조건을 1350에 확인"
  }
 ],
 "tts": {
  "month": "2026-12",
  "used": 180,
  "limit": 1000000,
  "voice": "Chirp3-HD Leda"
 }
};
