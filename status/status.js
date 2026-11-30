// 메인이 단계가 바뀔 때마다 이 파일을 통째로 다시 쓴다. 상황판(dashboard.html)이 3초마다 읽는다.
// state: idle(대기) | running(작업 중) | blocked(확인 필요) | done(완료) | error(오류) | skipped(건너뜀)
window.PIPELINE_STATUS = {
  demo: false,
  topic: "규도 마포 본점 (공덕역 규카츠)",
  keyword: "공덕-규도",
  updated: "2026-11-30T16:54:00+09:00",
  stages: [
    { id: "researcher",   state: "running", message: "업체 정보 조사 중", started: "17:05", outputs: ["research/공덕-규도-현장메모.md"] },
    { id: "writer",       state: "idle",    message: "대기", outputs: [] },
    { id: "image-maker",  state: "idle",    message: "대기", outputs: [] },
    { id: "assembler",    state: "idle",    message: "대기", outputs: [] },
    { id: "shorts-maker", state: "done",    message: "음성 자연스럽게 완성 (쇼츠 20.5초, 클립 22초)", started: "16:54", finished: "16:54",
  ],
  log: [
    { time: "17:00", agent: "researcher", text: "사진 55장·영상 17개 정리, 현장 메모 작성" },
    { time: "17:05", agent: "researcher", text: "리서치 시작: 규도 마포 본점" }
  ],
  questions: ["이번 방문이 협찬인지 확인 중 (대가성 고지 여부)"],
  tts: { month: "2026-11", used: 1848, limit: 1000000, voice: "Chirp3-HD Leda" }
};},
    { time: "16:54", agent: "shorts-maker", text: "음성 수정 완료: 쇼츠 20.5초" }
  ],
  tts바뀔 때마다 이 파일을 통째로 다시 쓴다. 상황판(dashboard.html)이 3초마다 읽는다.
// state: idle(대기) | running(작업 중) | blocked(확인 필요) | done(완료) | error(오류) | skipped(건너뜀)
window.PIPELINE_STATUS = {
  demo: false,
  topic: "규도 마포 본점 (공덕역 규카츠)",
  keyword: "공덕-규도",
  updated: "2026-11-30T16:54:00+09:00",
  stages: [
    { id: "researcher",   state: "running", message: "업체 정보 조사 중", started: "17:05", outputs: ["research/공덕-규도-현장메모.md"] },
    { id: "writer",       state: "idle",    message: "대기", outputs: [] },
    { id: "image-maker",  state: "idle",    message: "대기", outputs: [] },
    { id: "assembler",    state: "idle",    message: "대기", outputs: [] },
    { id: "shorts-maker", state: "done",    message: "음성 자연스럽게 완성 (쇼츠 20.5초, 클립 22초)", started: "16:54", finished: "16:54",
  ],
  log: [
    { time: "17:00", agent: "researcher", text: "사진 55장·영상 17개 정리, 현장 메모 작성" },
    { time: "17:05", agent: "researcher", text: "리서치 시작: 규도 마포 본점" }
  ],
  questions: ["이번 방문이 협찬인지 확인 중 (대가성 고지 여부)"],
  tts: { month: "2026-11", used: 1848, limit: 1000000, voice: "Chirp3-HD Leda" }
};
