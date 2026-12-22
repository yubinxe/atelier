// Atelier AX — AI PR 스튜디오 시연. 실제 AI 호출 없이, 고른 소식과 결(말투)로 매체별 예시 문안을 규칙으로 만든다.
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const root = $("[data-prx]");
const EMAIL = "yubin120866@gmail.com";

const TOPICS = {
  launch: { tag: "신규 서비스", title: "AI PR 스튜디오 출시", points: ["회사의 상황 · 포지션 · 결을 먼저 진단합니다", "하나의 소식을 매체별 형식으로 에이전트가 작성합니다", "담당자는 승인 한 번으로 발행을 통제합니다"] },
  pilot: { tag: "모집", title: "파일럿 고객 3곳 모집", points: ["8주 동안 진단부터 운영까지 함께합니다", "매체 두세 개부터 작게 시작합니다", "결과는 동의한 범위에서만 사례로 공개합니다"] },
  column: { tag: "칼럼", title: "AI 도입이 막히는 진짜 이유", points: ["문제는 도구가 아니라 끊긴 업무 구조입니다", "사람이 승인할 지점을 먼저 정해야 합니다", "작은 업무 하나에서 시작하면 됩니다"] },
};
const MEDIA = { ig: "인스타그램", li: "링크드인", sh: "쇼츠", pr: "보도자료", nl: "뉴스레터", bl: "블로그" };

// ── 문장 다듬기 ──
const hasFinal = (w) => { const c = w.trim().slice(-1).charCodeAt(0); return c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 !== 0 : false; };
const ga = (w) => w + (hasFinal(w) ? "이" : "가"), eun = (w) => w + (hasFinal(w) ? "은" : "는"), eul = (w) => w + (hasFinal(w) ? "을" : "를");
const dot = (s) => (/[.!?]$/.test(s.trim()) ? s.trim() : s.trim() + ".");
const casual = (s) => s.replace(/합니다\./g, "해요.").replace(/됩니다\./g, "돼요.").replace(/입니다\./g, "이에요.").replace(/습니다\./g, "어요.").replace(/니다\./g, "요.");
const plain = (s) => s.replace(/합니다\./g, "한다.").replace(/됩니다\./g, "된다.").replace(/입니다\./g, "이다.").replace(/있습니다\./g, "있다.").replace(/습니다\./g, "다.");
const today = () => { const d = new Date(); return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function compose(v) {
  const { brand, title, points, c, s, b } = v, T = (x) => (c > 0.5 ? casual(dot(x)) : dot(x)), P = points.map((p) => T(p));
  const hook = b > 0.66 ? `지금, ${title}.` : b > 0.33 ? T(`${ga(brand)} ${title} 소식을 전합니다`) : T(`${brand}의 새 소식입니다. ${title}입니다`);
  const ctx = c > 0.5 ? "알릴 소식은 있는데, 매체마다 무엇을 어떻게 말할지 정해져 있지 않은 경우가 많아요." : "알릴 소식은 있지만 매체마다 무엇을 어떻게 말할지 정해져 있지 않은 경우가 많습니다.";
  const tags = [`#${brand.replace(/\s+/g, "")}`, "#AI", "#업무자동화", "#PR"].join(" ");
  return {
    ig: { head: title, caption: [hook, ...(s > 0.5 ? P : P.map((p) => "· " + p.replace(/\.$/, ""))), "", tags].join("\n"), size: 34 + Math.round(b * 18) },
    li: { text: [hook, "", ...(s > 0.5 ? [ctx, ""] : []), ...P.map((p, i) => `${i + 1}) ${p}`), "", T("자세한 내용은 프로필 링크에서 확인할 수 있습니다")].join("\n") },
    sh: { scenes: [b > 0.5 ? `${title}` : hook, ...P.map((p) => p.replace(/\.$/, "")), T(`${brand} 프로필에서 더 보기`).replace(/\.$/, "")] },
    pr: { head: `[보도자료] ${brand}, ${title}`, date: `${today()} 서울`, lead: plain(dot(`${eun(brand)} ${today()} ${eul(title)} 발표했습니다`)), body: points.map((p) => plain(dot(p))), contact: `문의: ${brand} · ${EMAIL}` },
    nl: { subject: b > 0.6 ? `${title} — 지금 확인하세요` : `[${brand}] ${title}`, preview: P[0], body: [c > 0.5 ? `안녕하세요, ${brand}예요.` : `안녕하세요, ${brand}입니다.`, "", ...(s > 0.5 ? [ctx, ""] : []), ...P, "", c > 0.5 ? "읽어 주셔서 고마워요." : "읽어 주셔서 감사합니다."].join("\n") },
    bl: { title: `${title}: ${ga(brand)} 정리한 세 가지`, outline: [...points.map((p) => p.replace(/[.]$/, "")), "마치며"] },
  };
}

const read = () => {
  const f = $("[data-prx-form]", root), fd = new FormData(f);
  const pts = String(fd.get("points") || "").split(/\n+/).map((x) => x.trim()).filter(Boolean).slice(0, 3);
  return { brand: String(fd.get("brand") || "우리 회사").trim().slice(0, 30) || "우리 회사", title: String(fd.get("title") || "새 소식").trim().slice(0, 40) || "새 소식", points: pts.length ? pts : ["핵심 내용을 적어 주세요"],
    c: +fd.get("casual") / 100, s: +fd.get("story") / 100, b: +fd.get("bold") / 100, media: fd.getAll("m") };
};

// ── 결과물 카드 ──
const checks = (k) => ["보이스 가이드 일치", "금기어 0건", `사실 확인 ${k === "pr" ? 2 : 1}건`, k === "ig" || k === "li" ? "광고 표기 해당 없음" : "개인정보 없음"];
function card(k, o, brand) {
  let body = "";
  if (k === "ig") body = `<div class="ig"><div class="ig-top"><i>${esc(brand.slice(0, 1))}</i><b>${esc(brand)}</b></div><div class="ig-img"><p class="ig-k">${esc(TOPICS[cur]?.tag || "소식")}</p><p class="ig-h" style="font-size:${o.size}px">${esc(o.head)}</p><p class="ig-b">${esc(brand)}</p></div><pre class="ig-c" data-type>${esc(o.caption)}</pre></div>`;
  if (k === "li") body = `<div class="li"><div class="li-top"><i>${esc(brand.slice(0, 1))}</i><div><b>${esc(brand)}</b><span>방금 · 공개</span></div></div><pre data-type>${esc(o.text)}</pre></div>`;
  if (k === "sh") body = `<div class="sh"><div class="sh-phone"><div class="sh-bar"><i></i></div>${o.scenes.map((t, i) => `<p class="sh-cap${i === 0 ? " on" : ""}">${esc(t)}</p>`).join("")}<span class="sh-mark">${esc(brand)}</span></div></div>`;
  if (k === "pr") body = `<div class="prd"><p class="prd-h">${esc(o.head)}</p><p class="prd-d">${esc(o.date)}</p><p>${esc(o.lead)}</p>${o.body.map((p) => `<p>${esc(p)}</p>`).join("")}<p class="prd-c">${esc(o.contact)}</p></div>`;
  if (k === "nl") body = `<div class="nl"><p class="nl-s">${esc(o.subject)}</p><p class="nl-p">${esc(o.preview)}</p><pre data-type>${esc(o.body)}</pre></div>`;
  if (k === "bl") body = `<div class="bl"><p class="bl-t">${esc(o.title)}</p><ol>${o.outline.map((h) => `<li>${esc(h)}</li>`).join("")}</ol></div>`;
  return `<article class="prx-card" data-k="${k}"><header><span>${MEDIA[k]}</span><em>초안</em></header>${body}<ul class="prx-checks">${checks(k).map((c) => `<li>${c}</li>`).join("")}</ul><footer><button type="button" class="prx-ok" data-ok>승인</button></footer></article>`;
}

// ── 실행 ──
let cur = "launch", running = false, shTimer = 0;
const wait = (ms) => new Promise((r) => setTimeout(r, reduce ? 0 : ms));
const log = (t, cls = "") => { const l = $("[data-prx-log]", root); l.querySelector(".idle")?.remove(); const li = document.createElement("li"); li.className = cls; const d = new Date(); li.innerHTML = `<time>${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}:${String(d.getSeconds()).padStart(2, "0")}</time><span>${esc(t)}</span>`; l.prepend(li); while (l.children.length > 6) l.lastElementChild.remove(); };
const step = (i, state) => { const li = $(`[data-prx-pipe] [data-i="${i}"]`, root); if (li) li.className = state; };
async function typeAll(scope) {
  for (const el of $$("[data-type]", scope)) { const full = el.textContent; if (reduce) continue; el.textContent = ""; for (let i = 0; i < full.length; i += 3) { el.textContent = full.slice(0, i + 3); await new Promise((r) => requestAnimationFrame(r)); } }
}
function shorts(scope) {
  clearInterval(shTimer); const caps = $$(".sh-cap", scope), bar = $(".sh-bar i", scope); if (!caps.length) return; let k = 0;
  const tick = () => { caps.forEach((c, j) => c.classList.toggle("on", j === k)); if (bar) { bar.style.transition = "none"; bar.style.width = "0%"; bar.getBoundingClientRect(); bar.style.transition = `width ${reduce ? 0 : 1.7}s linear`; bar.style.width = "100%"; } k = (k + 1) % caps.length; };
  tick(); if (!reduce) shTimer = setInterval(tick, 1800);
}
async function run(auto = false) {
  if (running) return; running = true;
  const v = read(), media = v.media.length ? v.media : ["li"], out = $("[data-prx-out]", root), btn = $("[data-prx-run]", root);
  btn.disabled = true; out.innerHTML = ""; $$("[data-prx-pipe] li", root).forEach((li) => (li.className = "")); $("[data-prx-log]", root).innerHTML = "";
  const O = compose(v);
  step(0, "on"); log(`소재 수집 — ‘${v.title}’ 핵심 ${v.points.length}건`); await wait(700); step(0, "done");
  step(1, "on"); log(`기획 — 매체 ${media.length}개 · 이번 주 일정에 배치`); await wait(700); step(1, "done");
  step(2, "on"); log(`작성 · 변환 — 결: ${v.c > 0.5 ? "친근" : "격식"} · ${v.s > 0.5 ? "서사" : "간결"} · ${v.b > 0.5 ? "과감" : "절제"}`);
  for (const k of ["ig", "li", "sh", "pr", "nl", "bl"].filter((k) => media.includes(k))) { out.insertAdjacentHTML("beforeend", card(k, O[k], v.brand)); const el = out.lastElementChild; requestAnimationFrame(() => el.classList.add("in")); await wait(260); }
  shorts(out); await typeAll(out); step(2, "done");
  step(3, "on"); log("검수 — 보이스 가이드 · 금기어 · 사실 확인 · 광고 표기"); $$(".prx-checks", out).forEach((u, i) => setTimeout(() => u.classList.add("in"), reduce ? 0 : i * 120)); await wait(900); step(3, "done");
  step(4, "on wait"); log("사람 승인 대기 — 결과물마다 ‘승인’을 눌러 주세요", "wait");
  const left = () => $$(".prx-card:not(.ok)", out).length;
  const finish = async () => { step(4, "done"); step(5, "on"); log("게시 예약 · 주간 성과 리포트 준비 (시연 — 실제 게시는 하지 않았습니다)", "ok"); await wait(700); step(5, "done"); out.insertAdjacentHTML("beforeend", `<p class="prx-done">시연 완료 · ${media.length}개 매체 예약(가상). 실제 운영에서는 공식 API가 허용하는 매체만 자동 게시합니다.</p>`); btn.disabled = false; running = false; };
  out.onclick = (e) => { const b = e.target.closest("[data-ok]"); if (!b) return; const c = b.closest(".prx-card"); if (c.classList.contains("ok")) return; c.classList.add("ok"); b.textContent = "승인됨 · 예약"; const em = c.querySelector("header em"); if (em) em.textContent = "승인"; log(`승인 — ${MEDIA[c.dataset.k]}`); if (!left()) finish(); };
  if (auto) for (const b of $$("[data-ok]", out)) { await wait(420); b.click(); }
}

if (root) {
  const f = $("[data-prx-form]", root);
  const fill = (k) => { cur = k; const t = TOPICS[k]; f.elements.title.value = t.title; f.elements.points.value = t.points.join("\n"); $$("[data-topic]", root).forEach((b) => b.setAttribute("aria-checked", String(b.dataset.topic === k))); };
  $$("[data-topic]", root).forEach((b) => b.addEventListener("click", () => fill(b.dataset.topic)));
  fill("launch");
  $("[data-prx-run]", root).addEventListener("click", () => run(false));
  const auto = new URLSearchParams(location.search).get("auto");
  if (auto) setTimeout(() => { root.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); setTimeout(() => run(true), 900); }, 600);
}
