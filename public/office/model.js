// Atelier AX · 운영실 — 순수 로직(브라우저·Node 공용). 화면은 office.js.
// 김유빈 AI(총괄)가 8개 AI 부서에 일을 나누고, 보고를 모아 대표(사람)에게 올린다. 승인은 사람이 한다.

export const VERSION = 1;
export const STORE_KEY = "atelier-office-v1";
export const YEAR = 2027;

// 부서 템플릿 — 2027 사업계획안(계획이며 실적 아님)
const ORG = [
  ["plan", "경영기획실", "기획 AI", "2027 계획 · 예산 · KPI", "#7C93E8", [
    ["2027 사업계획·예산안 확정", 1], ["월간 업무 점검 회의", 1], ["사업자 업종 추가(광고·홍보)", 1],
    ["표준계약서 정비(저작권·AI 고지·비밀유지)", 2], ["분기 KPI 리뷰", 3], ["세무·신고 일정 관리", 4]]],
  ["grant", "지원사업팀", "지원사업 AI", "바우처 · 창업 지원 · 보증", "#C9A86A", [
    ["K-스타트업 공고 주간 확인", 1], ["AI바우처 공급기업 등록 검토", 1], ["데이터바우처 공급기업 검토", 2],
    ["초기창업패키지 공고 확인", 2], ["청년창업사관학교 요건 확인", 3], ["신보·기보 청년창업 보증 상담", 3]]],
  ["sales", "영업·고객발굴", "영업 AI", "협회 · 타깃 리스트 · 상담", "#6FB5A6", [
    ["한국청년경제인협회 가입 서류 제출", 1], ["법률·부동산 타깃 50곳 정리", 2], ["30분 상담 예약 흐름 점검", 2],
    ["상담 후 제안서 템플릿", 3], ["회계·노무 사무소 제휴 제안", 4], ["협회 AX 진단 데이 기획", 5]]],
  ["build", "AX 진단·구축", "구축 AI", "진단 키트 · 업무 패키지", "#8FA0FF", [
    ["진단 키트 표준화", 2], ["주간 보고 자동화 패키지", 3], ["문서 분류 패키지", 4],
    ["승인 관문 템플릿", 4], ["파일럿 3곳 구축", 6], ["운영 인수인계 문서 양식", 6]]],
  ["pr", "PR 스튜디오", "PR AI", "브랜드 보이스 · 매체 운영", "#C98A95", [
    ["자체 채널 운영(링크드인·블로그)", 1], ["브랜드 보이스 가이드 템플릿", 2], ["매체별 공식 API 범위 점검", 2],
    ["PR 파일럿 고객 3곳 모집", 3], ["월간 성과 리포트 양식", 3], ["쇼츠 시연 영상 시리즈", 4]]],
  ["content", "콘텐츠·인사이트", "콘텐츠 AI", "칼럼 · 뉴스레터 · 사례", "#9C8BD9", [
    ["인사이트 칼럼 월 2편", 1], ["뉴스레터 창간호", 2], ["사례 공개 동의서 양식", 3],
    ["세미나 발표 자료", 5], ["영문 소개 페이지 보강", 6], ["연말 인사이트 모음집", 12]]],
  ["product", "제품·Studio", "제품 AI", "Studio · 거버넌스 콘솔", "#6DB7FF", [
    ["Studio 실제 AI 연결(서버 키 설정)", 1], ["작업 브리지 연결", 2], ["모바일 성능 점검", 2],
    ["운영실 공유·백업 기능", 3], ["거버넌스 콘솔 베타", 9], ["SaaS 첫 구독 조직", 12]]],
  ["ops", "운영·보안", "운영 AI", "문의 응대 · 기록 · 권한", "#A9B48A", [
    ["상담 문의 24시간 내 답변", 1], ["실행 기록 월간 점검", 1], ["개인정보 처리방침 점검", 2],
    ["계정 권한·백업 점검", 3], ["고객 계정은 공식 연동만 사용", 3], ["사고 대응 절차 문서", 4]]],
];

export const CEO = { name: "김유빈 AI", role: "총괄", human: "대표 김유빈" };

let seq = 0;
const uid = (p) => `${p}${Date.now().toString(36)}${(seq++).toString(36)}`;
const clip = (s, n) => String(s ?? "").replace(/\s+/g, " ").trim().slice(0, n);

export function template({ demo = true } = {}) {
  const depts = ORG.map(([id, name, ai, sub, color, tasks], di) => ({
    id, name, ai, sub, color, memo: "",
    // 시연판은 앞쪽 일부를 끝난 상태로 시작(가상). 내 업무판은 모두 비어 있다.
    tasks: tasks.map(([t, m], ti) => ({ id: `${id}-${ti}`, t, m, done: demo && ti < [3, 2, 2, 1, 2, 1, 1, 3][di] })),
  }));
  return { v: VERSION, mode: demo ? "demo" : "mine", depts, inbox: [], log: [], made: Date.now() };
}

export function blank() {
  const s = template({ demo: false });
  s.depts.forEach((d) => (d.tasks = []));
  return s;
}

export const pct = (d) => (d.tasks.length ? Math.round((d.tasks.filter((t) => t.done).length / d.tasks.length) * 100) : 0);
export const findDept = (s, id) => s.depts.find((d) => d.id === id);

export function stats(s) {
  const all = s.depts.flatMap((d) => d.tasks);
  const done = all.filter((t) => t.done).length;
  return { depts: s.depts.length, total: all.length, done, open: all.length - done, reports: s.inbox.length, waiting: s.inbox.filter((r) => r.status === "wait").length };
}

// 지시문 → 담당 부서(키워드 규칙). AI 호출 아님.
const ROUTES = [
  ["grant", /바우처|지원사업|지원금|창업패키지|사관학교|보증|tips|정부|공고|k-?스타트업/i],
  ["pr", /pr|홍보|인스타|링크드인|브랜드|보도|매체|쇼츠|릴스|sns/i],
  ["content", /칼럼|뉴스레터|콘텐츠|글|블로그|세미나|발표|사례/i],
  ["sales", /영업|고객|협회|상담|제안|리드|파트너|제휴|미팅|타깃/i],
  ["build", /진단|구축|자동화|패키지|파일럿|워크플로|에이전트|템플릿/i],
  ["product", /studio|스튜디오|콘솔|saas|제품|기능|앱|사이트|개발|버그/i],
  ["ops", /보안|권한|백업|개인정보|문의|응대|기록|계정|사고/i],
  ["plan", /계획|예산|kpi|세무|계약|회의|점검|업종|사업자/i],
];
export function route(text, s) {
  const hit = ROUTES.find(([id, re]) => re.test(text) && (!s || findDept(s, id)));
  return hit ? hit[0] : (s?.depts[0]?.id ?? "plan");
}
// "3월", "3월까지" 같은 표현에서 월을 읽는다
export function monthOf(text, fallback) {
  const m = /(1[0-2]|[1-9])\s*월/.exec(text);
  return m ? Number(m[1]) : fallback;
}

export function addTask(s, deptId, text, month) {
  const d = findDept(s, deptId); const t = clip(text, 80);
  if (!d || !t) return null;
  const task = { id: uid(`${d.id}-`), t, m: Math.min(12, Math.max(1, Number(month) || 1)), done: false };
  d.tasks.push(task); return task;
}

// 김유빈 AI에게 지시 → 부서 배정 + 기록
export function command(s, text, now = Date.now(), curMonth = 1) {
  const t = clip(text, 80); if (t.length < 2) return null;
  const deptId = route(t, s); const m = monthOf(t, curMonth);
  const task = addTask(s, deptId, t.replace(/(1[0-2]|[1-9])\s*월\s*(까지|중|에)?/, "").trim() || t, m);
  if (!task) return null;
  const d = findDept(s, deptId);
  log(s, "ceo", `${CEO.name} → ${d.ai}: “${task.t}” 배정 (${m}월)`, now);
  return { deptId, task };
}

export function toggle(s, deptId, taskId, now = Date.now()) {
  const d = findDept(s, deptId); const t = d?.tasks.find((x) => x.id === taskId);
  if (!t) return null;
  t.done = !t.done;
  log(s, deptId, `${d.name} · ${t.done ? "완료" : "다시 열기"}: ${t.t}`, now);
  return t;
}
export function removeTask(s, deptId, taskId) {
  const d = findDept(s, deptId); if (!d) return false;
  const n = d.tasks.length; d.tasks = d.tasks.filter((x) => x.id !== taskId); return d.tasks.length < n;
}

export function report(s, deptId, text, now = Date.now()) {
  const d = findDept(s, deptId); const t = clip(text, 140);
  if (!d || !t) return null;
  const r = { id: uid("r"), dept: deptId, text: t, at: now, status: "wait" };
  s.inbox.unshift(r); s.inbox = s.inbox.slice(0, 60); d.memo = "";
  log(s, deptId, `${d.name} · 대표 보고: ${t}`, now);
  return r;
}
export function decide(s, reportId, status, now = Date.now()) {
  const r = s.inbox.find((x) => x.id === reportId);
  if (!r || !["ok", "back"].includes(status)) return null;
  r.status = status; const d = findDept(s, r.dept);
  log(s, "ceo", `${CEO.human} · ${status === "ok" ? "승인" : "반려"}: ${d ? d.name + " — " : ""}${r.text}`, now);
  return r;
}

export function log(s, dept, text, now = Date.now()) {
  s.log.unshift({ at: now, dept, text: clip(text, 160) }); s.log = s.log.slice(0, 80);
}

// 다음에 할 일: 마감 월이 지난 것 → 이번 달 → 가까운 달 순
export function priorities(s, month, n = 5) {
  return s.depts.flatMap((d) => d.tasks.filter((t) => !t.done).map((t) => ({ ...t, dept: d.id, dname: d.name, late: t.m < month })))
    .sort((a, b) => a.m - b.m).slice(0, n);
}

export function months(s) {
  const out = Array.from({ length: 12 }, (_, i) => ({ m: i + 1, total: 0, done: 0 }));
  s.depts.forEach((d) => d.tasks.forEach((t) => { out[t.m - 1].total++; if (t.done) out[t.m - 1].done++; }));
  return out;
}

const fmt = (ts) => { const d = new Date(ts); return `${d.getMonth() + 1}/${d.getDate()}`; };

// 주간 보고 — 체크·메모·보고 기록만으로 만든다(추측 없음)
export function weekly(s, now = Date.now(), month = 1) {
  const st = stats(s), since = now - 7 * 864e5;
  const lines = [`[${CEO.name} 주간 보고] ${fmt(now)} 기준`, "",
    `전체 ${st.total}건 중 완료 ${st.done}건 · 남은 일 ${st.open}건 · 승인 대기 ${st.waiting}건`, ""];
  s.depts.forEach((d) => { if (d.tasks.length) lines.push(`· ${d.name}(${d.ai}) ${pct(d)}% — 남은 일 ${d.tasks.filter((t) => !t.done).length}건`); });
  const recent = s.log.filter((l) => l.at >= since && /완료/.test(l.text)).slice(0, 8);
  lines.push("", "이번 주 완료");
  lines.push(...(recent.length ? recent.map((l) => `  - ${l.text}`) : ["  - 기록 없음"]));
  const reps = s.inbox.filter((r) => r.at >= since).slice(0, 6);
  lines.push("", "부서 보고");
  lines.push(...(reps.length ? reps.map((r) => `  - ${findDept(s, r.dept)?.name ?? r.dept}: ${r.text} [${{ wait: "승인 대기", ok: "승인", back: "반려" }[r.status]}]`) : ["  - 보고 없음"]));
  const next = priorities(s, month, 5);
  lines.push("", "다음 우선순위");
  lines.push(...(next.length ? next.map((t) => `  - ${t.m}월 ${t.dname}: ${t.t}${t.late ? " (기한 지남)" : ""}`) : ["  - 남은 일 없음"]));
  return lines.join("\n");
}

// 시연용 다음 동작(가상). rng 는 0~1 함수.
const DEMO_MEMOS = {
  plan: ["2027 예산안 초안 정리", "업종 추가 서류 준비"], grant: ["AI바우처 공급기업 요건 정리", "K-스타트업 신규 공고 2건 확인"],
  sales: ["타깃 리스트 1차 30곳", "협회 가입 서류 점검"], build: ["진단 키트 문항 정리", "주간 보고 패키지 흐름도"],
  pr: ["브랜드 보이스 초안", "링크드인 3편 예약 대기"], content: ["칼럼 초안 1편", "뉴스레터 목차"],
  product: ["모바일 프레임 점검 항목", "브리지 연결 체크리스트"], ops: ["문의 응대 기록 정리", "권한 점검표 작성"],
};
export function demoStep(s, rng = Math.random) {
  const open = s.depts.filter((d) => d.tasks.some((t) => !t.done));
  if (!open.length) return { type: "reset" };
  const d = open[Math.floor(rng() * open.length)];
  if (rng() < 0.28) return { type: "report", dept: d.id, text: (DEMO_MEMOS[d.id] || ["진행 상황 정리"])[Math.floor(rng() * 2)] };
  const t = d.tasks.find((x) => !x.done);
  return { type: "check", dept: d.id, task: t.id };
}

// 가져오기 검증 — 모양이 맞지 않으면 null
export function sanitize(raw) {
  if (!raw || typeof raw !== "object" || !Array.isArray(raw.depts)) return null;
  const depts = raw.depts.slice(0, 12).map((d, i) => ({
    id: clip(d?.id, 24).replace(/[^a-z0-9_-]/gi, "") || `d${i}`, name: clip(d?.name, 24) || `부서 ${i + 1}`,
    ai: clip(d?.ai, 16) || "AI", sub: clip(d?.sub, 40), color: /^#[0-9a-f]{6}$/i.test(d?.color) ? d.color : "#7C93E8", memo: clip(d?.memo, 140),
    tasks: (Array.isArray(d?.tasks) ? d.tasks : []).slice(0, 40).map((t, j) => ({ id: clip(t?.id, 40) || `t${i}-${j}`, t: clip(t?.t, 80) || "할 일", m: Math.min(12, Math.max(1, Number(t?.m) || 1)), done: !!t?.done })),
  }));
  const ids = new Set(depts.map((d) => d.id));
  const inbox = (Array.isArray(raw.inbox) ? raw.inbox : []).slice(0, 60).filter((r) => ids.has(r?.dept)).map((r) => ({ id: clip(r.id, 40) || uid("r"), dept: r.dept, text: clip(r.text, 140), at: Number(r.at) || Date.now(), status: ["wait", "ok", "back"].includes(r.status) ? r.status : "wait" }));
  const logs = (Array.isArray(raw.log) ? raw.log : []).slice(0, 80).map((l) => ({ at: Number(l?.at) || Date.now(), dept: clip(l?.dept, 24), text: clip(l?.text, 160) }));
  return { v: VERSION, mode: "mine", depts, inbox, log: logs, made: Number(raw.made) || Date.now() };
}
