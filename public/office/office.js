// Atelier AX · 운영실 — 화면. 로직은 model.js(테스트 대상).
import * as O from "./model.js?v=2";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const params = new URLSearchParams(location.search);
const EMBED = params.has("embed");
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { if (EMBED) return; try { localStorage.setItem(k, v); } catch { /* 저장 불가 — 화면은 그대로 동작 */ } },
};
const MODE_KEY = "atelier-office-mode";
const CHECK = '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 5.2 4 7.5 8.5 2.5" fill="none" stroke="#0a1122" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ARROW = '<svg viewBox="0 0 18 18"><path d="M2 1.5 15.5 8 9 9.6 6.3 16z" fill="COLOR" stroke="#0a1122" stroke-width="1.2" stroke-linejoin="round"/></svg>';

function loadMine() {
  try { const raw = store.get(O.STORE_KEY); const s = raw && O.sanitize(JSON.parse(raw)); if (s) return s; } catch { /* 깨진 저장분은 무시 */ }
  return O.template({ demo: false });
}
let mode = EMBED ? "demo" : params.get("mode") === "mine" ? "mine" : params.get("mode") === "demo" ? "demo" : store.get(MODE_KEY) === "mine" ? "mine" : "demo";
let demo = O.template();
let mine = loadMine();
const S = () => (mode === "demo" ? demo : mine);
const save = () => { if (mode === "mine") store.set(O.STORE_KEY, JSON.stringify(mine)); };
const curMonth = () => { const d = new Date(); return d.getFullYear() === O.YEAR ? d.getMonth() + 1 : d.getFullYear() > O.YEAR ? 12 : 1; };
let filterM = 0, paused = false, visible = true;
const expanded = new Set(), busy = new Set(), working = new Map();

const grid = $("[data-grid]"), board = $("#board"), svg = $(".links"), curLayer = $(".cursors");
document.body.classList.toggle("embed", EMBED);

/* ── 그리기 ── */
const colorOf = (id) => (id === "ceo" ? "#9dbbff" : O.findDept(S(), id)?.color || "#9dbbff");
const LIMIT = EMBED ? 5 : 6;

function deptHTML(d) {
  const m = curMonth(), all = filterM ? d.tasks : expanded.has(d.id) ? d.tasks : d.tasks.slice(0, LIMIT);
  const rows = all.map((t) => {
    const cls = [t.done && "done", !t.done && t.m < m && "late", filterM && t.m === filterM && "inm", working.get(d.id) === t.id && "work"].filter(Boolean).join(" ");
    return `<li class="${cls}" data-t="${esc(t.id)}"><button type="button" class="cb" role="checkbox" aria-checked="${t.done}" aria-label="${esc(t.t)} ${t.done ? "완료" : "미완료"}">${CHECK}</button><span class="tt" title="${esc(t.t)}">${esc(t.t)}</span><span class="mo">${t.m}월</span><i class="bar"><i></i></i><button type="button" class="x" aria-label="${esc(t.t)} 삭제">×</button></li>`;
  }).join("");
  const more = !filterM && d.tasks.length > LIMIT ? `<li style="display:block"><button type="button" class="more" data-more>${expanded.has(d.id) ? "접기" : `+${d.tasks.length - LIMIT}개 더 보기`}</button></li>` : "";
  const empty = d.tasks.length ? "" : `<li class="empty" style="display:block">아직 할 일이 없습니다. 아래에서 추가하거나 김유빈 AI에게 지시하세요.</li>`;
  const months = Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}"${i + 1 === m ? " selected" : ""}>${i + 1}월</option>`).join("");
  return `<article class="dp" data-d="${esc(d.id)}" style="--c:${d.color}">
    <div class="dp-h"><div><h3>${esc(d.name)}</h3><p class="dp-s"><b>${esc(d.ai)}</b> · ${esc(d.sub)}</p></div><span class="pc">${O.pct(d)}%</span></div>
    <ul class="tk">${rows}${more}${empty}</ul>
    <form class="addt" data-add><input name="t" maxlength="80" placeholder="+ 할 일 추가" aria-label="${esc(d.name)} 할 일 추가"><select name="m" aria-label="마감 월">${months}</select><button>추가</button></form>
    <form class="memo" data-memo><input name="memo" maxlength="140" value="${esc(d.memo)}" placeholder="메모 입력…" aria-label="${esc(d.name)} 보고 메모"><button>보고</button></form>
  </article>`;
}

function ceoHTML() {
  const s = S(), st = O.stats(s), items = s.inbox.slice(0, EMBED ? 4 : 5);
  const rows = items.length ? items.map((r) => {
    const d = O.findDept(s, r.dept);
    const right = r.status === "wait" ? `<span class="dec"><button type="button" data-dec="ok" data-r="${esc(r.id)}">승인</button><button type="button" data-dec="back" data-r="${esc(r.id)}">반려</button></span>` : `<span class="st ${r.status}">${r.status === "ok" ? "승인됨" : "반려됨"}</span>`;
    return `<li><span class="chip">${esc(d?.name ?? r.dept)}</span><span class="txt" title="${esc(r.text)}">${esc(r.text)}</span>${right}</li>`;
  }).join("") : `<li class="none">부서 보고가 오면 여기에 모입니다.</li>`;
  return `<article class="ceo" data-ceo>
    <div class="ceo-h"><span class="ceo-b">AI</span><div><h3>${O.CEO.name} · ${O.CEO.role}</h3><p class="ceo-s">${s.depts.length}개 부서 보고가 모이는 곳 · 결정은 ${O.CEO.human}</p></div></div>
    <ul class="inbox" aria-label="받은 보고">${rows}</ul>
    <ul class="ceo-p" aria-label="부서별 진행">${s.depts.map((d) => `<li style="--c:${d.color}"><span>${esc(d.name)}</span><i><i style="width:${O.pct(d)}%"></i></i><b>${O.pct(d)}%</b></li>`).join("")}</ul>
    <div class="ceo-f"><span>받은 보고 <b>${st.reports}</b>건 · 승인 대기 <b>${st.waiting}</b></span><button type="button" data-act="weekly">주간 보고</button></div>
  </article>`;
}

function renderGrid() {
  const cards = S().depts.map(deptHTML);
  cards.splice(Math.min(4, cards.length), 0, ceoHTML());
  grid.innerHTML = cards.join("");
  grid.classList.toggle("filtered", !!filterM);
  requestAnimationFrame(drawLinks);
}
function renderDept(id) {
  const el = grid.querySelector(`[data-d="${CSS.escape(id)}"]`), d = O.findDept(S(), id);
  if (!el || !d) return renderGrid();
  const focused = document.activeElement?.closest?.(`[data-d="${CSS.escape(id)}"]`) ? document.activeElement.name : null;
  el.outerHTML = deptHTML(d);
  if (focused) grid.querySelector(`[data-d="${CSS.escape(id)}"] [name="${focused}"]`)?.focus();
}
function renderCeo() { const el = $("[data-ceo]", grid); if (el) el.outerHTML = ceoHTML(); else renderGrid(); }

function renderMeta() {
  const s = S(), st = O.stats(s), m = curMonth();
  $("[data-stats]").innerHTML = [[st.depts, `AI 부서 · 과제 ${st.total}`], [st.done, "완료 업무"], [st.open, "남은 일"], [st.reports, `대표 보고 · 대기 ${st.waiting}`]]
    .map(([v, k]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
  $("[data-log]").innerHTML = s.log.length ? s.log.slice(0, 40).map((l) => {
    const t = new Date(l.at), hm = `${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
    const [a, ...b] = l.text.split(" · ");
    return `<li style="--c:${colorOf(l.dept)}"><time>${hm}</time><span>${b.length ? `<b>${esc(a)}</b> · ${esc(b.join(" · "))}` : esc(l.text)}</span></li>`;
  }).join("") : `<li style="display:block;color:var(--tx-3)">기록이 아직 없습니다. 할 일을 체크하거나 보고하면 여기에 쌓입니다.</li>`;
  const pr = O.priorities(s, m, 6);
  $("[data-prio]").innerHTML = pr.length ? pr.map((t, i) => `<li style="--c:${colorOf(t.dept)}"><span class="n">${String(i + 1).padStart(2, "0")}</span><span>${esc(t.t)}<span class="d">${esc(t.dname)}</span></span><span class="tag${t.late ? " late" : ""}">${t.m}월${t.late ? " · 지남" : ""}</span></li>`).join("") : `<li style="display:block;color:var(--tx-3)">남은 일이 없습니다.</li>`;
  $("[data-tl]").innerHTML = O.months(s).map((x) => `<button type="button" data-m="${x.m}" aria-pressed="${filterM === x.m}" class="${x.m === m ? "now" : ""}"><b>${x.m}월<small>${x.done}/${x.total}</small></b><i style="--p:${x.total ? Math.round((x.done / x.total) * 100) : 0}%"></i></button>`).join("");
  embedHeight();
}
function renderHead() {
  document.body.classList.toggle("m-demo", mode === "demo"); document.body.classList.toggle("m-mine", mode === "mine");
  $$("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === mode)));
  $(".ok").textContent = `ATELIER AX · ${O.YEAR} 운영실 · ${mode === "demo" ? "시연 · 가상 데이터" : "내 업무"}`;
  $("[data-sub]").textContent = mode === "demo"
    ? `${S().depts.length}개 AI 부서가 ${O.YEAR} 사업계획안의 일을 동시에 처리하는 시연입니다. 보고는 김유빈 AI가 모아 대표에게 올리고, 결정은 사람이 합니다. 화면의 진행 상황은 가상입니다.`
    : "실제로 쓰는 업무판입니다. 체크·메모·보고·승인은 이 브라우저에만 저장됩니다. 김유빈 AI는 지시를 부서에 배정하고, 다음 할 일과 주간 보고를 정리합니다.";
  $("[data-foot]").textContent = mode === "demo"
    ? "시연판의 부서·과제는 아뜰리에 AX 2027 사업계획안이며 실적이 아닙니다. AI의 움직임은 브라우저 안의 시뮬레이션이고, 실제 AI 호출·외부 게시는 하지 않습니다."
    : "내 업무판의 기록은 이 브라우저(localStorage)에만 저장되며 서버로 보내지 않습니다. 다른 기기에서 쓰려면 관리 › 내보내기로 JSON을 옮기세요. 지시 배정은 단어 규칙 기반이며 AI 호출은 하지 않습니다.";
}
const renderAll = () => { renderHead(); renderGrid(); renderMeta(); setupCursors(); };

/* ── 연결선과 보고 점 ── */
const linkEls = new Map();
function drawLinks() {
  linkEls.clear(); svg.innerHTML = "";
  const ceo = $("[data-ceo]", grid);
  if (!ceo || getComputedStyle(svg).display === "none") return;
  const b = board.getBoundingClientRect(); svg.setAttribute("viewBox", `0 0 ${b.width} ${b.height}`);
  const c = ceo.getBoundingClientRect(), cx = c.left + c.width / 2 - b.left, cy = c.top + c.height / 2 - b.top;
  $$("[data-d]", grid).forEach((el) => {
    const r = el.getBoundingClientRect(), x = r.left + r.width / 2 - b.left, y = r.top + r.height / 2 - b.top;
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", `M${x.toFixed(1)} ${y.toFixed(1)} L${cx.toFixed(1)} ${cy.toFixed(1)}`); p.setAttribute("stroke", colorOf(el.dataset.d));
    svg.append(p); linkEls.set(el.dataset.d, p);
  });
}
function sendDot(id) {
  const ceo = $("[data-ceo]", grid), p = linkEls.get(id);
  const done = () => { ceo?.classList.remove("pulse"); void ceo?.offsetWidth; ceo?.classList.add("pulse"); };
  if (!p || REDUCED) return Promise.resolve(done());
  const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle"), L = p.getTotalLength(), t0 = performance.now(), dur = 900;
  dot.setAttribute("r", "4"); dot.setAttribute("fill", colorOf(id)); dot.style.color = colorOf(id); svg.append(dot);
  return new Promise((res) => {
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur), e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2, pt = p.getPointAtLength(L * e);
      dot.setAttribute("cx", pt.x); dot.setAttribute("cy", pt.y);
      if (k < 1) requestAnimationFrame(step); else { dot.remove(); done(); res(); }
    };
    requestAnimationFrame(step);
  });
}

/* ── 커서 ── */
const curs = new Map();
function makeCursor(id, label, color, extra = "") {
  const el = document.createElement("div"); el.className = `cur ${extra}`; el.style.setProperty("--c", color);
  el.innerHTML = ARROW.replace("COLOR", color) + `<span>${esc(label)}</span>`; curLayer.append(el); return el;
}
function setupCursors() {
  curLayer.innerHTML = ""; curs.clear(); busy.clear(); working.clear();
  if (REDUCED) return;
  if (mode === "demo") S().depts.forEach((d) => curs.set(d.id, makeCursor(d.id, d.ai, d.color)));
  curs.set("ceo", makeCursor("ceo", O.CEO.name, "#ffffff", "ceo-cur"));
  requestAnimationFrame(() => { curs.forEach((_, id) => park(id, true)); });
}
function posOf(el, dx = 0, dy = 0) {
  const b = board.getBoundingClientRect(), r = el.getBoundingClientRect();
  return [r.left - b.left + dx, r.top - b.top + dy];
}
function place(cur, [x, y], instant) {
  if (instant) { cur.style.transition = "none"; requestAnimationFrame(() => (cur.style.transition = "")); }
  cur.style.setProperty("--x", `${x}px`); cur.style.setProperty("--y", `${y}px`); cur.classList.add("on");
  cur.classList.toggle("flip", x + 130 > board.clientWidth);
}
function park(id, instant) {
  const cur = curs.get(id); if (!cur) return;
  const host = id === "ceo" ? $("[data-ceo] .ceo-b", grid) : $(`[data-d="${CSS.escape(id)}"] .memo button`, grid);
  if (!host) { cur.classList.remove("on"); return; }
  place(cur, posOf(host, id === "ceo" ? 30 : host.offsetWidth * 0.6, id === "ceo" ? 34 : host.offsetHeight * 0.7), instant);
}
async function moveTo(id, el, dx, dy) {
  const cur = curs.get(id); if (!cur || !el) return;
  place(cur, posOf(el, dx ?? el.offsetWidth / 2, dy ?? el.offsetHeight / 2));
  await wait(REDUCED ? 0 : 880);
}
function click(id, el) {
  const cur = curs.get(id); if (!cur) return;
  cur.classList.remove("click"); void cur.offsetWidth; cur.classList.add("click");
  if (el) { const [x, y] = posOf(el, el.offsetWidth / 2, el.offsetHeight / 2); const r = document.createElement("span"); r.className = "ripple"; r.style.cssText = `left:${x}px;top:${y}px;--c:${colorOf(id)}`; curLayer.append(r); setTimeout(() => r.remove(), 600); }
}
const card = (id) => $(`[data-d="${CSS.escape(id)}"]`, grid);
const hot = (id, on) => card(id)?.classList.toggle("hot", on);

/* ── 시연 루프(가상) ── */
let tickN = 0;
async function tick() {
  if (mode !== "demo" || paused || !visible || document.hidden) return;
  tickN++;
  const st = O.stats(demo);
  if (!st.open) { if (busy.size) return; paused = true; await wait(2400); demo = O.template(); paused = false; return renderAll(); }
  if (tickN % 5 === 0 && !busy.has("ceo")) return orchestrate();
  const waiting = demo.inbox.filter((r) => r.status === "wait");
  if (waiting.length > 2) { const r = waiting[waiting.length - 1]; O.decide(demo, r.id, Math.random() < 0.85 ? "ok" : "back"); renderCeo(); renderMeta(); return; }
  const free = { ...demo, depts: demo.depts.filter((d) => !busy.has(d.id)) };
  const a = O.demoStep(free);
  if (a.type === "reset") return;
  busy.add(a.dept);
  try { a.type === "check" ? await demoCheck(a) : await demoReport(a); } finally { busy.delete(a.dept); hot(a.dept, false); park(a.dept); }
}
async function demoCheck(a) {
  working.set(a.dept, a.task); renderDept(a.dept); hot(a.dept, true);
  const cb = () => $(`[data-d="${CSS.escape(a.dept)}"] [data-t="${CSS.escape(a.task)}"] .cb`, grid);
  if (!cb()) { expanded.add(a.dept); renderDept(a.dept); }
  await moveTo(a.dept, cb(), 8, 9);
  await wait(900 + Math.random() * 900);
  if (mode !== "demo") return;
  click(a.dept, cb()); working.delete(a.dept);
  O.toggle(demo, a.dept, a.task); renderDept(a.dept); hot(a.dept, true); renderMeta();
  await wait(350);
}
async function demoReport(a) {
  hot(a.dept, true);
  const input = () => $(`[data-d="${CSS.escape(a.dept)}"] .memo input`, grid);
  await moveTo(a.dept, input(), 26, 14);
  const d = O.findDept(demo, a.dept);
  for (let i = 1; i <= a.text.length && mode === "demo"; i++) { d.memo = a.text.slice(0, i); const el = input(); if (el) el.value = d.memo; await wait(REDUCED ? 0 : 48); }
  const btn = () => $(`[data-d="${CSS.escape(a.dept)}"] .memo button`, grid);
  await moveTo(a.dept, btn(), 18, 12);
  if (mode !== "demo") return;
  click(a.dept, btn()); btn()?.classList.add("press");
  O.report(demo, a.dept, a.text); renderDept(a.dept); hot(a.dept, true);
  await sendDot(a.dept); renderCeo(); renderMeta();
}
const CEO_ASKS = ["진행 점검 요청", "이번 주 우선순위 공유", "마감 임박 과제 확인", "보고 형식 통일 요청"];
async function orchestrate() {
  busy.add("ceo");
  const d = demo.depts[Math.floor(Math.random() * demo.depts.length)];
  try {
    hot(d.id, true);
    await moveTo("ceo", $(`[data-d="${CSS.escape(d.id)}"] h3`, grid), 40, 10);
    click("ceo"); O.log(demo, "ceo", `${O.CEO.name} → ${d.ai}: ${CEO_ASKS[Math.floor(Math.random() * CEO_ASKS.length)]}`); renderMeta();
    await wait(700);
  } finally { hot(d.id, false); park("ceo"); busy.delete("ceo"); }
}

/* ── 입력 ── */
const toast = (msg) => { const t = $("[data-toast]"); t.textContent = msg; t.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("on"), 2200); };
const afterChange = (id) => { save(); if (id) renderDept(id); renderMeta(); };

grid.addEventListener("click", (e) => {
  const dp = e.target.closest("[data-d]"), id = dp?.dataset.d;
  const cb = e.target.closest(".cb");
  if (cb && id) { O.toggle(S(), id, cb.closest("[data-t]").dataset.t); return afterChange(id); }
  const x = e.target.closest(".x");
  if (x && id) { O.removeTask(S(), id, x.closest("[data-t]").dataset.t); return afterChange(id); }
  if (e.target.closest("[data-more]") && id) { expanded.has(id) ? expanded.delete(id) : expanded.add(id); renderDept(id); return requestAnimationFrame(drawLinks); }
  const dec = e.target.closest("[data-dec]");
  if (dec) { O.decide(S(), dec.dataset.r, dec.dataset.dec); save(); renderCeo(); renderMeta(); return toast(dec.dataset.dec === "ok" ? "승인했습니다" : "반려했습니다"); }
});
grid.addEventListener("input", (e) => { if (e.target.name === "memo") { const d = O.findDept(S(), e.target.closest("[data-d]").dataset.d); if (d) { d.memo = e.target.value; save(); } } });
grid.addEventListener("submit", async (e) => {
  e.preventDefault(); const f = e.target, id = f.closest("[data-d]")?.dataset.d; if (!id) return;
  if (f.matches("[data-memo]")) {
    const r = O.report(S(), id, f.memo.value); if (!r) return f.memo.focus();
    afterChange(id); await sendDot(id); renderCeo(); renderMeta(); toast("김유빈 AI가 보고를 받았습니다");
  } else if (f.matches("[data-add]")) {
    const t = O.addTask(S(), id, f.t.value, f.m.value); if (!t) return f.t.focus();
    if (!expanded.has(id) && O.findDept(S(), id).tasks.length > LIMIT) expanded.add(id);
    afterChange(id); card(id)?.querySelector("[name=t]")?.focus(); requestAnimationFrame(drawLinks);
  }
});

$("[data-cmd]").addEventListener("submit", async (e) => {
  e.preventDefault(); const f = e.currentTarget, s = S();
  const r = O.command(s, f.q.value, Date.now(), curMonth());
  if (!r) return f.q.focus();
  f.q.value = ""; save(); expanded.add(r.deptId); renderDept(r.deptId); renderMeta(); requestAnimationFrame(drawLinks);
  const d = O.findDept(s, r.deptId), row = $(`[data-d="${CSS.escape(r.deptId)}"] [data-t="${CSS.escape(r.task.id)}"]`, grid);
  hot(r.deptId, true); row?.scrollIntoView({ block: "nearest", behavior: REDUCED ? "auto" : "smooth" });
  if (curs.has("ceo") && row) { busy.add("ceo"); await moveTo("ceo", row, 60, 10); click("ceo", row); await wait(500); park("ceo"); busy.delete("ceo"); }
  setTimeout(() => hot(r.deptId, false), 1600);
  toast(`${d.ai}에게 배정했습니다 · ${r.task.m}월`);
});

$("[data-tl]").addEventListener("click", (e) => {
  const b = e.target.closest("[data-m]"); if (!b) return;
  const m = Number(b.dataset.m); filterM = filterM === m ? 0 : m; renderGrid(); renderMeta(); setupCursors();
  if (filterM) toast(`${m}월 과제만 표시합니다 · 다시 누르면 전체`);
});

$$("[data-mode]").forEach((b) => b.addEventListener("click", () => {
  if (mode === b.dataset.mode) return;
  mode = b.dataset.mode; store.set(MODE_KEY, mode); filterM = 0; expanded.clear(); renderAll();
  history.replaceState(null, "", mode === "mine" ? "?mode=mine" : location.pathname);
}));

document.addEventListener("click", (e) => {
  const a = e.target.closest("[data-act]"); if (!a) return;
  const act = a.dataset.act; a.closest("details")?.removeAttribute("open");
  if (act === "weekly") { $("[data-wk]").value = O.weekly(S(), Date.now(), curMonth()); $("#weekly").showModal(); }
  else if (act === "copy") navigator.clipboard?.writeText($("[data-wk]").value).then(() => toast("복사했습니다"), () => toast("복사하지 못했습니다 · 직접 선택해 복사하세요"));
  else if (act === "pause") { paused = !paused; a.setAttribute("aria-pressed", String(paused)); a.textContent = paused ? "다시 재생" : "일시정지"; }
  else if (act === "export") {
    const blob = new Blob([JSON.stringify(mine, null, 2)], { type: "application/json" }), url = URL.createObjectURL(blob), l = document.createElement("a");
    l.href = url; l.download = `atelier-office-${new Date().toISOString().slice(0, 10)}.json`; l.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); toast("JSON 파일로 내보냈습니다");
  } else if (act === "import") $("[data-file]").click();
  else if (act === "template" || act === "blank") {
    if (!confirm(act === "blank" ? "지금 내 업무판을 지우고 빈 보드로 시작할까요? 먼저 내보내기를 해 두면 되돌릴 수 있습니다." : "지금 내 업무판을 지우고 2027 계획안으로 다시 시작할까요? 먼저 내보내기를 해 두면 되돌릴 수 있습니다.")) return;
    mine = act === "blank" ? O.blank() : O.template({ demo: false }); save(); renderAll(); toast("새 보드로 시작했습니다");
  }
});
$("[data-file]").addEventListener("change", async (e) => {
  const f = e.target.files?.[0]; e.target.value = ""; if (!f) return;
  try { const s = O.sanitize(JSON.parse(await f.text())); if (!s) throw 0; mine = s; save(); renderAll(); toast("가져왔습니다"); }
  catch { toast("운영실 JSON 형식이 아닙니다"); }
});

/* ── 크기·가시성 ── */
let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { drawLinks(); curs.forEach((_, id) => !busy.has(id) && park(id, true)); embedHeight(); }, 120); });
function embedHeight() { if (EMBED && parent !== window) parent.postMessage({ type: "atelier-office-h", h: Math.ceil($("main").getBoundingClientRect().height) }, "*"); }
new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(board);
document.fonts?.ready.then(() => { drawLinks(); curs.forEach((_, id) => park(id, true)); embedHeight(); });

renderAll();
if (!REDUCED) setInterval(tick, 1150);
