// 메인이 단계가 바뀔 때마다 이 파일을 통째로 다시 쓴다. 상황판(dashboard.html)이 3초마다 읽는다.
// state: idle(대기) | running(작업 중) | blocked(확인 필요) | done(완료) | error(오류) | skipped(건너뜀)
window.PIPELINE_STATUS = {
  demo: false,
  topic: "규도 마포공덕 본점 (공덕 규카츠)",
  keyword: "공덕-규도",
  updated: "2026-11-30T17:12:00+09:00",
  stages: [
    { id: "researcher",   state: "done",    message: "업체 정보 조사 완료", started: "17:05", finished: "17:11", outputs: ["research/공덕-규도.md", "research/공덕-규도-현장메모.md"] },
    { id: "writer",       state: "running", message: "블로그 초안 작성 중", started: "17:12", outputs: [] },
    { id: "image-maker",  state: "idle",    message: "대기", outputs: [] },
    { id: "assembler",    state: "idle",    message: "대기", outputs: [] },
    { id: "shorts-maker", state: "idle",    message: "대기", outputs: [] }
  ],
  log: [
    { time: "16:54", agent: "shorts-maker", text: "(해논미역) 음성 수정 완료: 쇼츠 20.5초, 클립 22초" },
    { time: "17:00", agent: "researcher", text: "규도: 사진 55장·영상 17개 정리, 현장 메모 작성" },
    { time: "17:05", agent: "researcher", text: "리서치 시작: 규도 마포공덕 본점" },
    { time: "17:11", agent: "researcher", text: "리서치 완료, 협찬(할인) 확인됨" },
    { time: "17:12", agent: "writer", text: "초안 작성 시작" }
  ],
  tts: { month: "2026-11", used: 1848, limit: 1000000, voice: "Chirp3-HD Leda" }
};
