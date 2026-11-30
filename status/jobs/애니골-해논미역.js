// job_status.py가 만든 파일. 직접 고치지 마세요.
(window.PIPELINE_JOBS = window.PIPELINE_JOBS || {})["애니골-해논미역"] = {
 "demo": false,
 "topic": "해논미역 일산직영점",
 "keyword": "애니골-해논미역",
 "updated": "2026-11-30T16:54:00+09:00",
 "stages": [
  {
   "id": "researcher",
   "state": "done",
   "message": "업체 정보, 현장 메모 정리",
   "started": "14:24",
   "finished": "14:30",
   "outputs": [
    "research/애니골-해논미역.md",
    "research/애니골-해논미역-현장메모.md"
   ]
  },
  {
   "id": "writer",
   "state": "done",
   "message": "블로그 초안 완성",
   "started": "14:30",
   "finished": "14:43",
   "outputs": [
    "draft/애니골-해논미역.md"
   ]
  },
  {
   "id": "image-maker",
   "state": "done",
   "message": "정보 카드 2장 완성",
   "started": "14:43",
   "finished": "15:02",
   "outputs": [
    "assets/애니골-해논미역/07-hours-guide.png",
    "assets/애니골-해논미역/17-selfbar-tips.png"
   ]
  },
  {
   "id": "assembler",
   "state": "done",
   "message": "네이버 붙여넣기용 HTML 발행본 완성",
   "started": "15:50",
   "finished": "16:07",
   "outputs": [
    "publish/애니골-해논미역.html",
    "publish/애니골-해논미역.md",
    "publish/애니골-해논미역-할일.md"
   ]
  },
  {
   "id": "shorts-maker",
   "state": "done",
   "message": "음성 자연스럽게 완성 (쇼츠 20.5초, 클립 22초)",
   "started": "16:14",
   "finished": "16:54",
   "outputs": [
    "shorts/애니골-해논미역/final-shorts.mp4",
    "shorts/애니골-해논미역/final-clip.mp4",
    "shorts/애니골-해논미역/caption.md"
   ]
  }
 ],
 "log": [
  {
   "time": "14:24",
   "agent": "researcher",
   "text": "리서치 시작: 해논미역 일산직영점"
  },
  {
   "time": "14:30",
   "agent": "researcher",
   "text": "자료 파일 저장"
  },
  {
   "time": "14:43",
   "agent": "writer",
   "text": "블로그 초안 저장"
  },
  {
   "time": "15:02",
   "agent": "image-maker",
   "text": "정보 카드 2장 저장"
  },
  {
   "time": "15:02",
   "agent": "assembler",
   "text": "발행본과 할 일 목록 저장"
  },
  {
   "time": "15:06",
   "agent": "shorts-maker",
   "text": "영상 파일 생성, 마무리 작업 중"
  },
  {
   "time": "15:20",
   "agent": "shorts-maker",
   "text": "쇼츠 완성: final.mp4 47초"
  },
  {
   "time": "15:50",
   "agent": "assembler",
   "text": "수정 시작: HTML 발행본"
  },
  {
   "time": "15:50",
   "agent": "shorts-maker",
   "text": "수정 시작: 쇼츠 다시 만들기"
  },
  {
   "time": "16:07",
   "agent": "assembler",
   "text": "HTML 발행본 저장"
  },
  {
   "time": "16:07",
   "agent": "shorts-maker",
   "text": "쇼츠 새로 완성: final.mp4 23.5초"
  },
  {
   "time": "16:14",
   "agent": "shorts-maker",
   "text": "수정 시작: 예시 영상 스타일로 재제작"
  },
  {
   "time": "16:25",
   "agent": "shorts-maker",
   "text": "재제작 완료: 쇼츠 22.7초, 캡션 caption.md"
  },
  {
   "time": "16:54",
   "agent": "shorts-maker",
   "text": "음성 수정 완료: 쇼츠 20.5초"
  }
 ],
 "tts": {
  "month": "2026-11",
  "used": 1848,
  "limit": 1000000,
  "voice": "Chirp3-HD Leda"
 }
};
