// Atelier AX · AX 준비도 점검 — 순수 로직(브라우저·Node 공용). 화면은 check.js.
// 응답은 브라우저 안에서만 계산한다. 업종 평균 같은 비교 데이터는 없으므로 만들지 않는다.

export const AXES = ["map", "data", "gate", "run"];

export const T = {
  ko: {
    axes: { map: "업무 지도", data: "자료와 최신본", gate: "확인과 멈춤", run: "기록과 교체" },
    ctx: [
      { id: "ind", q: "어떤 일을 하는 조직인가요?", opts: [["law", "법률"], ["re", "부동산"], ["fin", "금융·전문서비스"], ["pub", "공공·기관"], ["biz", "일반 기업"], ["etc", "기타"]] },
      { id: "size", q: "함께 일하는 사람은 몇 명인가요?", opts: [["s1", "1–9명"], ["s2", "10–49명"], ["s3", "50–299명"], ["s4", "300명 이상"]] },
    ],
    qs: [
      { axis: "map", q: "가장 자주 반복되는 업무 하나를, 누가 언제 무엇을 하는지 한 장으로 설명할 수 있다." },
      { axis: "map", q: "그 업무의 예외(급한 건, 빠진 서류, 담당자 부재)가 사람 머릿속이 아니라 문서에 있다." },
      { axis: "data", q: "필요한 자료의 최신본이 어디 있는지 물으면 모두가 같은 답을 한다." },
      { axis: "data", q: "업무 자료가 메일 첨부나 개인 PC가 아니라 공유된 한 곳에 쌓인다." },
      { axis: "gate", q: "AI가 만든 결과를 누가, 어떤 기준으로 확인할지 정해져 있다." },
      { axis: "gate", q: "결과가 틀렸을 때 멈추고 되돌리는 방법이 정해져 있다." },
      { axis: "run", q: "누가 언제 무엇을 확인·승인했는지 기록이 남는다." },
      { axis: "run", q: "쓰는 AI 도구를 바꿔도 지금의 절차를 그대로 쓸 수 있다." },
    ],
    scale: [["2", "그렇다"], ["1", "일부만"], ["0", "아니다"]],
    tiers: [
      [0, "흩어진 일", "모델이 좋아져도 채팅창 안에 머무는 단계입니다. 성능이 아니라 일의 구조가 먼저 필요합니다."],
      [35, "이어지는 중", "일부 업무는 지금 맡길 수 있지만, 아래에서 점수가 낮은 축이 넓히는 것을 막고 있는 단계입니다."],
      [65, "꽂을 자리 있음", "다음 모델이 오면 그날 바로 성능을 받을 수 있는 토대가 거의 갖춰진 단계입니다."],
      [85, "운영 단계", "네 축이 대체로 갖춰졌습니다. 이제는 맡기는 범위를 넓히고 운영 지표를 세울 차례입니다."],
    ],
    acts: {
      map: ["가장 자주 반복되는 업무 하나를 고릅니다.", "단계·담당·걸리는 시간·예외를 A4 한 장에 적습니다.", "그 한 장을 담당자 두 명이 따로 검토해 다른 점을 고칩니다."],
      data: ["그 업무에 쓰는 자료의 '최신본 위치'를 한 줄로 정합니다.", "메일 첨부로 오가는 파일을 공유 폴더 한 곳으로 모읍니다.", "파일 이름 규칙(날짜·버전)을 정해 첫 주에 지킵니다."],
      gate: ["AI 결과를 확인할 사람과 확인 기준 세 가지를 정합니다.", "틀렸을 때 멈추는 지점과 되돌리는 방법을 한 줄로 적습니다.", "확인하지 않은 항목은 '미검증'으로 표시하는 규칙을 둡니다."],
      keep: ["지금 맡긴 업무 옆의 업무 하나를 골라 범위를 넓힙니다.", "한 달 동안 확인한 건수와 되돌린 건수를 함께 셉니다.", "새 모델이 나오면 같은 업무로 결과를 나란히 비교합니다."],
      run: ["확인·승인 기록에 남길 네 칸을 정합니다: 누가, 언제, 무엇을, 근거.", "특정 도구의 기능에 붙은 절차를 도구 밖 문서로 옮깁니다.", "한 달 뒤 '되돌린 건수'를 처음으로 세어 봅니다."],
    },
    svc: { map: "strategy", data: "automation", gate: "governance", run: "governance" },
  },
  en: {
    axes: { map: "Map of the work", data: "Data & source of truth", gate: "Checks & stops", run: "Records & portability" },
    ctx: [
      { id: "ind", q: "What kind of organization are you?", opts: [["law", "Legal"], ["re", "Real estate"], ["fin", "Finance & professional services"], ["pub", "Public sector"], ["biz", "General business"], ["etc", "Other"]] },
      { id: "size", q: "How many people work together?", opts: [["s1", "1–9"], ["s2", "10–49"], ["s3", "50–299"], ["s4", "300+"]] },
    ],
    qs: [
      { axis: "map", q: "For your most repeated task, we can show who does what, and when, on a single page." },
      { axis: "map", q: "The exceptions (rush jobs, missing documents, absences) live in a document, not in someone's head." },
      { axis: "data", q: "Ask where the latest version of a file is, and everyone gives the same answer." },
      { axis: "data", q: "Working files collect in one shared place, not in email attachments or personal laptops." },
      { axis: "gate", q: "It is decided who checks AI output, and against what criteria." },
      { axis: "gate", q: "There is a defined way to stop and roll back when an output is wrong." },
      { axis: "run", q: "There is a record of who checked or approved what, and when." },
      { axis: "run", q: "If we switched AI tools, our current procedure would still work." },
    ],
    scale: [["2", "Yes"], ["1", "Partly"], ["0", "No"]],
    tiers: [
      [0, "Scattered work", "Even a better model would stay inside a chat window. The structure of the work comes before performance."],
      [35, "Connecting", "Some tasks can be handed over today, but the lowest-scoring areas below hold you back from expanding."],
      [65, "Ready to plug in", "You almost have the ground to take a new model's gains on the day it arrives."],
      [85, "Operating", "All four areas are largely in place. Next: widen what you delegate and set operating metrics."],
    ],
    acts: {
      map: ["Pick your most repeated task.", "Write its steps, owners, timing and exceptions on one page.", "Have two people review it separately and fix where they differ."],
      data: ["Decide, in one line, where the latest version of that task's files lives.", "Move files that travel as email attachments into one shared folder.", "Agree a naming rule (date, version) and keep it for the first week."],
      gate: ["Name who checks AI output and three criteria they check against.", "Write one line on where it stops when wrong and how to roll back.", "Mark anything not checked as 'unverified'."],
      keep: ["Pick one task next to what you already delegate and extend the scope.", "For a month, count both what was checked and what was rolled back.", "When a new model arrives, compare results side by side on the same task."],
      run: ["Define the four fields of every approval record: who, when, what, on what basis.", "Move procedures tied to one tool's features into a document outside the tool.", "After a month, count how many outputs were rolled back."],
    },
    svc: { map: "strategy", data: "automation", gate: "governance", run: "governance" },
  },
};

export const N_Q = 8;

export function score(answers) {
  const v = answers.slice(0, N_Q).map((x) => (x === 2 || x === 1 || x === 0 ? x : 0));
  const total = Math.round((v.reduce((a, b) => a + b, 0) / (N_Q * 2)) * 100);
  const axes = Object.fromEntries(AXES.map((ax, i) => [ax, Math.round(((v[i * 2] + v[i * 2 + 1]) / 4) * 100)]));
  return { total, axes };
}

export function tier(total, lang = "ko") {
  const ts = T[lang].tiers; let t = ts[0];
  for (const x of ts) if (total >= x[0]) t = x;
  return { min: t[0], name: t[1], desc: t[2], idx: ts.indexOf(t) };
}

// 약한 축 순서(동점은 업무 지도 → 자료 → 확인 → 기록 순, 앞단이 막히면 뒤가 의미 없으므로)
export function weakest(axes, n = 2) {
  return AXES.filter((a) => axes[a] < 100).sort((a, b) => axes[a] - axes[b] || AXES.indexOf(a) - AXES.indexOf(b)).slice(0, n);
}

// 공유 링크: 응답 8자리(0-2) + 업종 + 규모
export function encode(answers, ctx) {
  return `a=${answers.slice(0, N_Q).join("")}&i=${ctx.ind || ""}&s=${ctx.size || ""}`;
}
export function decode(hash) {
  const p = new URLSearchParams(String(hash || "").replace(/^#/, ""));
  const a = p.get("a") || "";
  if (!/^[0-2]{8}$/.test(a)) return null;
  const ind = /^[a-z]{2,4}$/.test(p.get("i") || "") ? p.get("i") : "", size = /^s[1-4]$/.test(p.get("s") || "") ? p.get("s") : "";
  return { answers: [...a].map(Number), ctx: { ind, size } };
}

// 상담 양식에 넘길 요약(사람이 읽는 문장, 600자 이내)
export function summary(answers, ctx, lang = "ko") {
  const t = T[lang], { total, axes } = score(answers), tr = tier(total, lang), w = weakest(axes, 2);
  const lab = (id, v) => t.ctx.find((c) => c.id === id)?.opts.find((o) => o[0] === v)?.[1] || "";
  const who = [lab("ind", ctx.ind), lab("size", ctx.size)].filter(Boolean).join(" · ");
  const lines = lang === "ko"
    ? [`[AX 준비도 자가 점검] ${total}점 · ${tr.name}${who ? ` · ${who}` : ""}`, AXES.map((a) => `${t.axes[a]} ${axes[a]}`).join(" / "), w.length ? `먼저 보고 싶은 부분: ${w.map((a) => t.axes[a]).join(", ")}` : "다음 관심사: 맡기는 범위 넓히기"]
    : [`[AX readiness self-check] ${total} · ${tr.name}${who ? ` · ${who}` : ""}`, AXES.map((a) => `${t.axes[a]} ${axes[a]}`).join(" / "), w.length ? `Where to start: ${w.map((a) => t.axes[a]).join(", ")}` : "Next: widening what we delegate"];
  return lines.join("\n").slice(0, 600);
}

// 개념 곡선: 모델 성능은 고정, 현장 적용 곡선 끝 높이만 점수로 바꾼다(수치 아님)
export function curves(total, w = 640, h = 300) {
  const x0 = 40, x1 = w - 40, yb = h - 48, top = 40;
  const model = `M${x0} ${yb - 2} C ${x0 + 180} ${yb - 16}, ${x0 + 340} ${yb - 100}, ${x1} ${top}`;
  const end = yb - 6 - ((yb - 6 - (top + 14)) * Math.max(0, Math.min(100, total))) / 100;
  const real = `M${x0} ${yb} C ${x0 + 200} ${yb - 10}, ${x0 + 380} ${(yb + end) / 2 + 6}, ${x1} ${end.toFixed(1)}`;
  return { model, real, end, x1, top, yb };
}
