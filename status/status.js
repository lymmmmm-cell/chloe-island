// 메인이 단계가 바뀔 때마다 이 파일을 통째로 다시 쓴다. 상황판(dashboard.html)이 3초마다 읽는다.
// state: idle(대기) | running(작업 중) | blocked(확인 필요) | done(완료) | error(오류) | skipped(건너뜀)
window.PIPELINE_STATUS = {
  "demo": false,
  "topic": "도쿄에서 가와구치코 가는 법 (후지산 뷰, 정보성)",
  "keyword": "도쿄-가와구치코",
  "updated": "2026-11-30T21:10:00+09:00",
  "stages": [
    {
      "id": "researcher",
      "state": "running",
      "message": "교통편·요금·예약·현지 이동 최신 정보 조사 중",
      "started": "21:10",
      "outputs": []
    },
    {
      "id": "writer",
      "state": "idle",
      "message": "대기",
      "outputs": []
    },
    {
      "id": "image-maker",
      "state": "idle",
      "message": "대기",
      "outputs": []
    },
    {
      "id": "assembler",
      "state": "idle",
      "message": "대기",
      "outputs": []
    },
    {
      "id": "shorts-maker",
      "state": "skipped",
      "message": "이번엔 쇼츠 요청 없음",
      "outputs": []
    }
  ],
  "log": [
    {
      "time": "21:10",
      "agent": "researcher",
      "text": "도쿄→가와구치코 리서치 시작"
    }
  ],
  "tts": {
    "month": "2026-11",
    "used": 1848,
    "limit": 1000000,
    "voice": "Chirp3-HD Leda"
  }
};
