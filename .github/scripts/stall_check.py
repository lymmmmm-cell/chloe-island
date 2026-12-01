"""상황판 멈춤 감지: 작업 중인 단계가 30분 넘게 소식이 없으면 ntfy로 한 번 알린다.
GitHub Actions가 15분마다 예약하지만 실제로는 보통 1시간 안팎 간격으로 돈다. 채널 이름은 저장소 Secret NTFY_TOPIC."""
import os, glob, json, datetime, urllib.request

topic = os.environ.get("NTFY_TOPIC", "").strip()
now = datetime.datetime.now(datetime.timezone.utc)
NICK = {"researcher": "부엉", "writer": "토토", "image-maker": "곰곰", "assembler": "다람", "shorts-maker": "냥냥"}
alerts = []
for f in glob.glob("status/jobs/*.js"):
    s = open(f, encoding="utf-8").read()
    try:
        d = json.loads(s[s.index("] = ") + 4:s.rindex(";")])
        up = datetime.datetime.fromisoformat(d["updated"])
    except Exception:
        continue
    mins = (now - up).total_seconds() / 60
    run = [x for x in d.get("stages", []) if x.get("state") == "running"]
    if run and 30 <= mins < 90:  # GitHub 예약 실행은 보통 1시간 간격이라 넉넉하게
        alerts.append("%s · %s %d분째 소식 없음" % (d.get("topic", ""), NICK.get(run[0]["id"], run[0]["id"]), mins))
print(alerts or "멈춘 작업 없음")
if alerts and topic:
    body = json.dumps({"topic": topic, "title": "⚠️ 작업이 멈춘 것 같아요",
                       "message": "\n".join(alerts) + "\nMac이 잠들었거나 작업이 끊겼는지 확인해 주세요.",
                       "tags": ["warning"], "click": "https://lymmmmm-cell.github.io/chloe-island/"}, ensure_ascii=False).encode()
    urllib.request.urlopen(urllib.request.Request("https://ntfy.sh/", data=body, headers={"Content-Type": "application/json"}), timeout=20)
