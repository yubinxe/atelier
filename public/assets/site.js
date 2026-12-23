// Atelier AX — 사이트 인터랙션. 움직임은 이해를 돕는 곳에만, prefers-reduced-motion 이면 정지 화면.
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ko = document.documentElement.lang !== "en";

// ── 헤더: 어두운 첫 화면 위에서는 밝은 글자, 내려가면 바탕색 ──
const top = $("#top"), firstDark = $(".film, .hero, .page-head");
const darkSecs = $$(".last, .ofc, .prx, .sec.dark, .foot");
const onScroll = () => {
  if (!top) return; const past = !firstDark || scrollY > firstDark.offsetHeight - 80; top.classList.toggle("on-dark", !past); top.classList.toggle("scrolled", past && scrollY > 8);
  const y = top.offsetHeight / 2; top.classList.toggle("dk", past && darkSecs.some((s) => { const r = s.getBoundingClientRect(); return r.top <= y && r.bottom > y; }));
};
addEventListener("scroll", onScroll, { passive: true }); onScroll();
const menu = $(".menu");
if (menu) { menu.addEventListener("click", (e) => { if (e.target.closest("a")) menu.open = false; }); addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.open) { menu.open = false; $("summary", menu).focus(); } }); }

// ── 나타나기 ──
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
$$("[data-reveal]").forEach((el) => (reduce ? el.classList.add("in") : io.observe(el)));

// ── 포인터 빛: 버튼·카드 위 커서 위치 ──
if (!reduce) addEventListener("pointermove", (e) => { const el = e.target.closest?.(".btn, [data-light]"); if (!el) return; const r = el.getBoundingClientRect(); el.style.setProperty("--mx", `${e.clientX - r.left}px`); el.style.setProperty("--my", `${e.clientY - r.top}px`); }, { passive: true });

// ── 상담 문의 양식 ──
const form = $("#contact");
if (form) {
  const t0 = Date.now(), en = form.dataset.lang === "en";
  const M = !en ? { name: "성명을 입력해 주세요.", email: "올바른 이메일 주소를 입력해 주세요.", message: "문의 내용을 10자 이상 적어 주세요.", consent: "개인정보 수집·이용에 동의해 주세요.", sending: "보내는 중…", ok: "문의가 접수되었습니다. 확인 후 회신드리겠습니다.", dup: "같은 내용의 문의가 이미 접수되어 있습니다.", fail: "전송하지 못했습니다. 잠시 후 다시 시도해 주세요.", net: "네트워크 오류로 전송하지 못했습니다. 연결을 확인한 뒤 다시 시도해 주세요." }
    : { name: "Please enter your name.", email: "Please enter a valid email address.", message: "Please write at least 10 characters.", consent: "Please agree to the personal data notice.", sending: "Sending…", ok: "Thank you — your enquiry has been received. We will reply after reviewing it.", dup: "An identical enquiry has already been received.", fail: "We could not send your enquiry. Please try again shortly.", net: "A network error stopped the enquiry. Please check your connection and try again." };
  const res = $("#f-result"), btn = $("#f-submit");
  const setErr = (id, msg) => { const el = $("#f-" + id), e = $("#e-" + id); if (el) { el.setAttribute("aria-invalid", msg ? "true" : "false"); if (msg) el.setAttribute("aria-describedby", "e-" + id); } if (e) e.textContent = msg || ""; return !msg; };
  const check = () => { const f = form.elements; return [setErr("name", f.name.value.trim() ? "" : M.name), setErr("email", /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim()) ? "" : M.email), setErr("message", f.message.value.trim().length >= 10 ? "" : M.message), setErr("consent", f.consent.checked ? "" : M.consent)].every(Boolean); };
  let busy = false;
  form.addEventListener("submit", async (e) => {
    e.preventDefault(); if (busy) return;
    res.className = "result"; res.textContent = "";
    if (!check()) { $('[aria-invalid="true"]', form)?.focus(); return; }
    busy = true; btn.disabled = true; const label = btn.innerHTML; btn.textContent = M.sending;
    const f = form.elements, data = { name: f.name.value.trim(), company: f.company.value.trim(), email: f.email.value.trim(), service: ($('input[name="service"]:checked', form) || {}).value || "", stage: f.stage.value, message: f.message.value.trim(), consent: f.consent.checked, website: f.website.value, elapsed: Date.now() - t0, locale: en ? "en" : "ko" };
    try {
      const r = await fetch("/api/contact/", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data) });
      const j = await r.json().catch(() => ({}));
      if (r.ok) { res.className = "result ok"; res.textContent = j.duplicate ? M.dup : M.ok; form.reset(); }
      else { res.className = "result bad"; res.textContent = (j.field && M[j.field]) || M.fail; if (j.field) setErr(j.field, M[j.field]); }
    } catch { res.className = "result bad"; res.textContent = M.net; }
    busy = false; btn.disabled = false; btn.innerHTML = label;
  });
}

// ── 진행선 · 오프닝 · 자석 버튼 ──
const prog = $(".prog");
const cine = $("[data-cine]");
const onScrollCine = () => {
  const H = document.documentElement.scrollHeight - innerHeight;
  prog?.style.setProperty("--sp", (H > 0 ? scrollY / H : 0).toFixed(4));
  if (cine && !reduce) cine.style.setProperty("--hp", Math.min(1, Math.max(0, scrollY / (cine.offsetHeight * 0.9))).toFixed(3));
};
addEventListener("scroll", onScrollCine, { passive: true }); addEventListener("resize", onScrollCine); onScrollCine();

if (cine) {
  requestAnimationFrame(() => requestAnimationFrame(() => cine.classList.add("rolled")));
}

// 자석 버튼 — 커서 쪽으로 살짝 끌린다
if (!reduce && matchMedia("(hover: hover)").matches) $$("[data-magnet]").forEach((b) => {
  b.addEventListener("pointermove", (e) => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1)}px, ${((e.clientY - r.top - r.height / 2) * 0.28).toFixed(1)}px)`; });
  b.addEventListener("pointerleave", () => (b.style.transform = ""));
});

// 형제끼리 차례로 등장
const seen = new Set();
$$("[data-reveal]").forEach((el) => { const p = el.parentElement; if (seen.has(p)) return; seen.add(p); [...p.children].filter((c) => c.hasAttribute("data-reveal")).forEach((c, i) => { if (!c.style.transitionDelay) c.style.setProperty("--rd", `${Math.min(i, 6) * 85}ms`); }); });

// 카드 3D 기울기 + 빛 반사
if (!reduce && matchMedia("(hover: hover) and (pointer: fine)").matches) $$(".pain, .ind .tile, .steps4:not(.stack) li, [data-tilt]").forEach((el) => {
  let raf = 0, ev = null;
  const apply = () => { raf = 0; const r = el.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width - 0.5, y = (ev.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1000px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg) translateY(-4px)`;
    el.style.setProperty("--tx", `${(x + 0.5) * 100}%`); el.style.setProperty("--ty", `${(y + 0.5) * 100}%`); };
  el.addEventListener("pointermove", (e) => { ev = e; el.classList.add("tilting"); if (!raf) raf = requestAnimationFrame(apply); });
  el.addEventListener("pointerleave", () => { el.classList.remove("tilting"); el.style.transform = ""; });
});

// 상담 양식: ?service= 로 관심 서비스를 미리 고른다
{ const q = new URLSearchParams(location.search).get("service"), f = document.querySelector("#contact");
  if (f && q && /^[a-z]{2,20}$/.test(q)) { const r = f.querySelector(`input[name="service"][value="${q}"]`); if (r) r.checked = true; } }

/* ── v10 · 운영실 임베드: 1240px 보드를 폭에 맞춰 축소 ── */
(() => {
  const box = document.querySelector("[data-ofc] .ofc-view"); if (!box) return;
  const fr = box.querySelector("iframe"); let ih = 1100;
  const fit = () => { const w = Math.max(1240, box.clientWidth), s = box.clientWidth / w; box.style.setProperty("--iw", w + "px"); box.style.setProperty("--s", s); box.style.setProperty("--ih", ih + "px"); box.style.setProperty("--h", Math.round(ih * s) + "px"); };
  addEventListener("message", (e) => { if (e.source === fr.contentWindow && e.data?.type === "atelier-office-h" && e.data.h > 200) { ih = Math.min(2400, Math.round(e.data.h)); fit(); } });
  addEventListener("resize", fit); fit();
})();

// 준비도 점검 결과를 상담 양식에 채운다(같은 탭 sessionStorage, 한 번만). 보내기 전에는 전송되지 않는다.
{ const ta = document.querySelector("#contact #f-message");
  if (ta && !ta.value) { let v = null; try { v = sessionStorage.getItem("atelier-check"); sessionStorage.removeItem("atelier-check"); } catch { /* 접근 불가 */ }
    if (v) { const ko = document.documentElement.lang !== "en"; ta.value = `${v.slice(0, 600)}\n\n`;
      const h = document.createElement("p"); h.className = "ck-filled"; h.textContent = ko ? "점검 결과를 채워 두었습니다. 고치거나 지워도 됩니다." : "Your check result is filled in. Edit or delete it as you like."; ta.after(h); } } }
