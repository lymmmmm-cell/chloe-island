// 메인이 단계가 바뀔 때마다 이 파일을 통째로 다시 쓴다. 상황판(dashboard.html)이 3초마다 읽는다.
// state: idle(대기) | running(작업 중) | blocked(확인 필요) | done(완료) | error(오류) | skipped(건너뜀)
window.PIPELINE_STATUS = {
  "demo": false,
  "topic": "도쿄에서 가와구치코 가는 법 (후지산 뷰, 정보성)",
  "keyword": "도쿄-가와구치코",
  "updated": "2026-11-30T21:31:00+09:00",
  "stages": [
    {
      "id": "researcher",
      "state": "done",
      "message": "교통편 8종·현지 이동·뷰 포인트 조사 완료",
      "started": "21:10",
      "outputs": [
        "research/도쿄-가와구치코.md"
      ],
      "finished": "21:21"
    },
    {
      "id": "writer",
      "state": "done",
      "message": "초안 완성 (약 5,200자, 사진 자리 6, 정보 카드 4, 제휴 자리 8)",
      "outputs": [
        "draft/도쿄-가와구치코.md"
      ],
      "started": "21:21",
      "finished": "21:25"
    },
    {
      "id": "image-maker",
      "state": "done",
      "message": "정보 카드 4장 완성 (사진 자리 6개는 블로거용으로 유지)",
      "outputs": [
        "assets/도쿄-가와구치코/01-transport-compare.png",
        "assets/도쿄-가와구치코/02-route-map.png",
        "assets/도쿄-가와구치코/03-local-viewpoints.png",
        "assets/도쿄-가와구치코/04-booking-checklist.png"
      ],
      "started": "21:25",
      "finished": "21:29"
    },
    {
      "id": "assembler",
      "state": "done",
      "message": "네이버 붙여넣기용 HTML 발행본 완성 (제휴 자리 8, 사진 자리 6)",
      "outputs": [
        "publish/도쿄-가와구치코.html",
        "publish/도쿄-가와구치코.md",
        "publish/도쿄-가와구치코-할일.md"
      ],
      "started": "21:29",
      "finished": "21:31"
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
    },
    {
      "time": "21:21",
      "agent": "researcher",
      "text": "리서치 완료: 2026-10 고속버스 예약 사이트 분리 등 최신 변경 확인"
    },
    {
      "time": "21:21",
      "agent": "writer",
      "text": "초안 작성 시작"
    },
    {
      "time": "21:25",
      "agent": "writer",
      "text": "초안 저장: draft/도쿄-가와구치코.md"
    },
    {
      "time": "21:25",
      "agent": "image-maker",
      "text": "정보 카드 작업 시작"
    },
    {
      "time": "21:29",
      "agent": "image-maker",
      "text": "정보 카드 4장 저장, 마커 4개 치환"
    },
    {
      "time": "21:29",
      "agent": "assembler",
      "text": "발행본 조립 시작"
    },
    {
      "time": "21:31",
      "agent": "assembler",
      "text": "발행본·할 일 목록·HTML 저장"
    }
  ],
  "tts": {
    "month": "2026-11",
    "used": 1848,
    "limit": 1000000,
    "voice": "Chirp3-HD Leda"
  }
};
