// Atelier AX · AX 준비도 점검 — 화면. 로직은 check-model.js(테스트 대상). 서버로 보내지 않는다.
import * as M from "./check-model.js?v=1";

const root = document.querySelector("[data-check]");
if (root) init(root);

function init(root) {
  const lang = document.documentElement.lang === "en" ? "en" : "ko", ko = lang === "ko", t = M.T[lang];
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const L = ko ? {
    start: "점검 시작", mins: "질문 10개 · 약 2분", back: "이전", step: (i, n) => `${i} / ${n}`, keys: "숫자 키로도 고를 수 있습니다",
    result: "점검 결과", score: "준비도", gap: "우리 회사의 격차", model: "모델 성능", real: "현장 적용", concept: "개념도 · 수치가 아닙니다",
    first: "이번 2주에 할 일", why: "가장 먼저 막히는 곳", keep: "네 축 모두 갖춤 · 다음 단계", contact: "이 결과로 상담 신청", copy: "결과 링크 복사", again: "다시 점검",
    copied: "링크를 복사했습니다", note: "응답은 이 브라우저 안에서만 계산했습니다. ‘상담 신청’을 누르면 요약 문장이 상담 양식에 채워질 뿐, 직접 보내기 전에는 전송되지 않습니다. 자가 점검이며 업무 진단 결과가 아닙니다. 업종 평균과의 비교는 확인된 자료가 없어 제공하지 않습니다.",
  } : {
    start: "Start the check", mins: "10 questions · about 2 minutes", back: "Back", step: (i, n) => `${i} / ${n}`, keys: "You can also use number keys",
    result: "Your result", score: "Readiness", gap: "Your gap", model: "Model capability", real: "Real adoption", concept: "Concept only · not data",
    first: "What to do in the next two weeks", why: "Where it blocks first", keep: "All four in place · next step", contact: "Start a conversation with this result", copy: "Copy result link", again: "Start again",
    copied: "Link copied", note: "Your answers were calculated in this browser only. Choosing to start a conversation fills a short summary into the contact form; nothing is sent until you submit it. This is a self-check, not a diagnosis. We do not compare you to an industry average because we have no verified data for that.",
  };
  const path = (p) => (ko ? "" : "/en") + `/${p}/`;
  const steps = [...t.ctx.map((c) => ({ kind: "ctx", ...c })), ...t.qs.map((q, i) => ({ kind: "q", i, ...q }))], N = steps.length;
  let at = -1, ans = Array(M.N_Q).fill(null), ctx = {}, lock = false;
  const shared = M.decode(location.hash);
  if (shared) { ans = shared.answers; ctx = shared.ctx; at = N; }

  const opts = (s) => (s.kind === "ctx" ? s.opts : t.scale);
  const chosen = (s) => (s.kind === "ctx" ? ctx[s.id] : ans[s.i] === null ? null : String(ans[s.i]));

  function render(dir = 1) {
    root.dataset.state = at < 0 ? "intro" : at >= N ? "result" : "q";
    root.innerHTML = at < 0 ? intro() : at >= N ? result() : question(steps[at]);
    root.style.setProperty("--dir", dir);
    if (at >= N) reveal();
    if (at >= 0 && at < N) root.querySelector(".ck-q")?.focus({ preventScroll: true });
  }
  const intro = () => `<div class="ck-intro"><p class="meta">${L.mins}</p><button type="button" class="btn" data-go>${L.start} <span aria-hidden="true">→</span></button></div>`;
  const question = (s) => {
    const pct = Math.round(((at + 1) / (N + 1)) * 100), c = chosen(s);
    return `<div class="ck-top"><button type="button" class="ck-back" data-back>${at === 0 ? "" : `← ${L.back}`}</button><span class="ck-step">${L.step(at + 1, N)}</span></div>
    <div class="ck-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>
    <div class="ck-card">
      <p class="ck-ax">${s.kind === "q" ? esc(t.axes[s.axis]) : (ko ? "기본 정보" : "About you")}</p>
      <h2 class="ck-q" tabindex="-1">${esc(s.q)}</h2>
      <div class="ck-opts${s.kind === "ctx" ? " grid" : ""}" role="group">${opts(s).map(([v, n], i) => `<button type="button" data-v="${esc(v)}" class="${c === v ? "on" : ""}" aria-pressed="${c === v}"><kbd>${i + 1}</kbd><span>${esc(n)}</span></button>`).join("")}</div>
      <p class="ck-keys">${L.keys}</p>
    </div>`;
  };
  function result() {
    const { total, axes } = M.score(ans), tr = M.tier(total, lang), w = M.weakest(axes, 2), c = M.curves(total);
    const area = `${c.model} L ${c.x1} ${c.end.toFixed(1)} C ${c.x1 - 220} ${(c.yb + c.end) / 2 + 6}, 240 ${c.yb - 10}, 40 ${c.yb} Z`;
    return `<div class="ck-res">
      <div class="ck-r1">
        <div class="ck-score"><p class="meta">${L.result}</p><p class="ck-num"><b data-n="${total}">${REDUCED ? total : 0}</b><small>/ 100 ${L.score}</small></p>
          <h2 class="ck-tier">${esc(tr.name)}</h2><p class="ck-desc">${esc(tr.desc)}</p></div>
        <figure class="ck-fig"><figcaption>${L.gap}</figcaption><svg viewBox="0 0 640 300" role="img" aria-label="${L.gap}">
          <defs><linearGradient id="ckf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b59e0" stop-opacity=".18"/><stop offset="1" stop-color="#2b59e0" stop-opacity=".03"/></linearGradient></defs>
          <path d="M40 ${c.yb + 8} H${c.x1 + 12}" stroke="#cdd2dc"/>
          <path class="ck-area" d="${area}" fill="url(#ckf)"/>
          <path class="ck-line a" d="${c.model}" pathLength="1"/><path class="ck-line b" d="${c.real}" pathLength="1"/>
          <text x="${c.x1 - 8}" y="${c.top - 8}" text-anchor="end" class="ck-t a">${L.model}</text>
          <text x="${c.x1 - 8}" y="${total < 60 ? c.end - 14 : c.end + 62}" text-anchor="end" class="ck-t">${L.real}</text>
          <text x="40" y="294" class="ck-t s">${L.concept}</text>
        </svg></figure>
      </div>
      <ul class="ck-axes">${M.AXES.map((a) => `<li${w.includes(a) ? ' class="low"' : ""}><span>${esc(t.axes[a])}</span><i><i style="width:${axes[a]}%"></i></i><b>${axes[a]}</b></li>`).join("")}</ul>
      <h3 class="ck-h">${L.first}</h3>
      <div class="ck-plan">${(w.length ? w : ["keep"]).map((a, i) => `<section><p class="ck-why">${a === "keep" ? L.keep : `${i === 0 ? L.why : "02"} · ${esc(t.axes[a])}`}</p><ol>${t.acts[a].map((x) => `<li>${esc(x)}</li>`).join("")}</ol></section>`).join("")}</div>
      <div class="ck-cta"><a class="btn" href="${path("contact")}?service=${t.svc[w[0]] || "governance"}" data-contact>${L.contact} <span aria-hidden="true">→</span></a><button type="button" class="btn ghost" data-copy>${L.copy}</button><button type="button" class="ck-again" data-again>${L.again}</button></div>
      <p class="ck-note">${L.note}</p>
    </div>`;
  }
  function reveal() {
    history.replaceState(null, "", "#" + M.encode(ans, ctx));
    const el = root.querySelector("[data-n]"), n = Number(el.dataset.n);
    if (!REDUCED) {
      const t0 = performance.now(), step = (now) => { const k = Math.min(1, (now - t0) / 1100), e = 1 - (1 - k) ** 3; el.textContent = Math.round(n * e); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }
    requestAnimationFrame(() => root.querySelector(".ck-res").classList.add("in"));
    root.scrollIntoView({ block: "start", behavior: REDUCED ? "auto" : "smooth" });
  }
  function pick(v) {
    const s = steps[at]; if (!s || lock) return; lock = true;
    if (s.kind === "ctx") ctx[s.id] = v; else ans[s.i] = Number(v);
    root.querySelectorAll("[data-v]").forEach((b) => { const on = b.dataset.v === v; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    setTimeout(() => { lock = false; at++; render(1); }, REDUCED ? 0 : 260);
  }
  root.addEventListener("click", (e) => {
    if (e.target.closest("[data-go]")) { at = 0; return render(1); }
    if (e.target.closest("[data-back]") && at > 0 && !lock) { at--; return render(-1); }
    const v = e.target.closest("[data-v]"); if (v) return pick(v.dataset.v);
    if (e.target.closest("[data-again]")) { at = 0; ans.fill(null); ctx = {}; history.replaceState(null, "", location.pathname); return render(-1); }
    const c = e.target.closest("[data-copy]"); if (c) return navigator.clipboard?.writeText(location.href).then(() => { c.textContent = L.copied; setTimeout(() => (c.textContent = L.copy), 2000); }, () => {});
    if (e.target.closest("[data-contact]")) { try { sessionStorage.setItem("atelier-check", M.summary(ans, ctx, lang)); } catch { /* 저장 불가 — 빈 양식으로 이동 */ } }
  });
  addEventListener("keydown", (e) => {
    if (lock || at < 0 || at >= N || e.metaKey || e.ctrlKey || e.altKey) return;
    if (/^[1-9]$/.test(e.key)) { const o = opts(steps[at])[Number(e.key) - 1]; if (o) { e.preventDefault(); pick(o[0]); } }
    else if (e.key === "Backspace" || e.key === "ArrowLeft") { if (at > 0) { e.preventDefault(); at--; render(-1); } }
  });
  render();
}
