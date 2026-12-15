// job_status.py가 만든 파일. 직접 고치지 마세요.
(window.PIPELINE_JOBS = window.PIPELINE_JOBS || {})["코스트코-탈모샴푸"] = {
 "demo": false,
 "topic": "코스트코 트리셀 탈모샴푸 후기",
 "keyword": "코스트코-탈모샴푸",
 "updated": "2026-12-15T13:52:10+09:00",
 "stages": [
  {
   "id": "researcher",
   "state": "done",
   "message": "리서치 완료",
   "outputs": [
    "research/코스트코-탈모샴푸.md"
   ],
   "started": "10:19",
   "finished": "10:24"
  },
  {
   "id": "writer",
   "state": "done",
   "message": "초안 완성",
   "outputs": [
    "draft/코스트코-탈모샴푸-v2.md"
   ],
   "started": "10:24",
   "finished": "10:24"
  },
  {
   "id": "image-maker",
   "state": "done",
   "message": "사진·영수증 정리 완료",
   "outputs": [],
   "started": "10:24",
   "finished": "10:24"
  },
  {
   "id": "assembler",
   "state": "done",
   "message": "검은 사진 고쳐서 v3 HTML 완성",
   "outputs": [
    "publish/코스트코-탈모샴푸-v2.html",
    "publish/코스트코-탈모샴푸-v2-사진",
    "publish/코스트코-탈모샴푸-v3.html",
    "publish/코스트코-탈모샴푸-v3-사진"
   ],
   "started": "10:24",
   "finished": "13:52"
  },
  {
   "id": "shorts-maker",
   "state": "skipped",
   "message": "쇼츠 요청 없음",
   "outputs": [],
   "finished": "10:24"
  }
 ],
 "log": [
  {
   "time": "10:19",
   "agent": "researcher",
   "text": "새 글 시작: 코스트코 트리셀 탈모샴푸 후기"
  },
  {
   "time": "10:19",
   "agent": "researcher",
   "text": "상자·가격표·영수증 사진에서 정보 정리 중"
  },
  {
   "time": "10:24",
   "agent": "researcher",
   "text": "리서치 완료"
  },
  {
   "time": "10:24",
   "agent": "writer",
   "text": "초안 완성"
  },
  {
   "time": "10:24",
   "agent": "image-maker",
   "text": "사진·영수증 정리 완료"
  },
  {
   "time": "10:24",
   "agent": "shorts-maker",
   "text": "쇼츠 요청 없음"
  },
  {
   "time": "10:24",
   "agent": "assembler",
   "text": "붙여넣기용 HTML과 사진 16장 완성"
  },
  {
   "time": "13:52",
   "agent": "assembler",
   "text": "검은 사진 고쳐서 v3 HTML 완성"
  }
 ],
 "tts": {
  "month": "2026-12",
  "used": 180,
  "limit": 1000000,
  "voice": "Chirp3-HD Leda"
 }
};
