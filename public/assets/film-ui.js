// Atelier AX · 홈 영화 — 자막 · 시계 · 승인 · 재생. 3D 장면은 film.bundle.js(studio-src/film.js).
// 움직임 줄이기 설정이거나 WebGL 이 없으면 켜지 않는다 → 같은 이야기가 정지 장면(스토리보드)으로 보인다.
import { clockAt, stamp, sceneAt, GATE_P, LAST_P } from "./film-model.js?v=1";

const root = document.querySelector("[data-film]"), reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasGL = () => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; } };
if (root && !reduce && hasGL()) start(root).catch(() => still());
function still() { root.classList.remove("live", "ready"); root.querySelectorAll("[inert]").forEach((e) => e.removeAttribute("inert")); }

async function start(root) {
  const $ = (s) => root.querySelector(s), $$ = (s) => [...root.querySelectorAll(s)], lang = document.documentElement.lang === "en" ? "en" : "ko";
  root.classList.add("live");
  const stage = $(".film-stage"), canvas = $("canvas"), beats = $$("[data-in]").map((el) => ({ el, a: +el.dataset.in, b: +el.dataset.out, when: el.dataset.when, on: null })), fade = $(".film-fade"), clock = $("[data-clock]"), bar = $(".film-bar i"), play = $("[data-play]");
  const setBeat = (b, on) => { if (b.on === on) return; b.on = on; b.el.classList.toggle("on", on); b.el.toggleAttribute("inert", !on); };
  let ok = false, okv = 0, cur = 0, target = 0, auto = 0, visible = true, film = null, last = performance.now(), clockTxt = "", slow = 0, dpr = 1;
  const range = () => root.offsetHeight - stage.offsetHeight, y0 = () => root.getBoundingClientRect().top + scrollY;
  const read = () => { target = Math.min(1, Math.max(0, (scrollY - y0()) / Math.max(1, range()))); };
  const small = matchMedia("(max-width: 760px)").matches;
  const size = () => { const w = stage.clientWidth, h = stage.clientHeight; film?.resize(w, h, dpr); };

  function text(p) {
    beats.forEach((b) => setBeat(b, p >= b.a && p < b.b && (!b.when || (b.when === "yes") === ok)));
    const c = clockAt(p, ok, lang); if (c !== clockTxt) { clockTxt = c; clock.textContent = c; }
    root.dataset.scene = sceneAt(p); root.classList.toggle("day", ok && p > 0.945); bar.style.transform = `scaleX(${p})`;
    // 문을 지나 창밖으로: 승인했으면 빛으로, 아니면 어둠으로 넘어간다
    const f = Math.max(0, 1 - Math.abs(p - 0.872) / 0.014); fade.style.opacity = f; fade.style.background = ok ? "#fff3e2" : "#02040a";
  }
  function tick(now) {
    requestAnimationFrame(tick); const dt = Math.min(0.05, (now - last) / 1000), raw = now - last; last = now; if (!visible || document.hidden) return;
    if (auto) roll(dt);
    cur += (target - cur) * (1 - Math.exp(-dt * 6)); if (Math.abs(target - cur) < 0.00002) cur = target;
    okv += ((ok ? 1 : 0) - okv) * (1 - Math.exp(-dt * 3)); text(cur);
    if (film) { film.frame(cur, okv, now / 1000, dt); if (raw < 200) { slow = slow * 0.95 + raw * 0.05; if (slow > 30 && dpr > 0.75) { dpr = Math.max(0.75, dpr * 0.82); slow = 16; size(); } } }
  }
  // ▶ 재생 — 필름이 스스로 돈다. 문 앞에서는 승인을 기다린다. 손대면 멈춘다.
  let ay = 0;
  function roll(dt) {
    const stop = ok ? LAST_P : GATE_P, p = (ay - y0()) / range();
    if (p >= stop) { if (ok) setAuto(false); return; }
    const pace = p < 0.2 ? 0.026 : p < 0.33 ? 0.017 : p < 0.56 ? 0.0185 : p < 0.72 ? 0.02 : p < 0.88 ? 0.03 : 0.0165;
    ay += pace * dt * range(); scrollTo({ top: ay, behavior: "instant" });
  }
  function setAuto(v) { auto = v ? 1 : 0; ay = scrollY; play.setAttribute("aria-pressed", String(!!v)); root.classList.toggle("rolling", !!v); }
  play.addEventListener("click", () => { if (!auto && target > LAST_P - 0.02) scrollTo({ top: y0(), behavior: "instant" }); setAuto(!auto); });
  $("[data-start]").addEventListener("click", () => setAuto(true));
  for (const e of ["wheel", "touchstart"]) addEventListener(e, (ev) => { if (auto && !ev.target.closest?.("button")) setAuto(false); }, { passive: true });
  addEventListener("keydown", (e) => { if (auto && /^(Arrow|Page|Home|End|Escape)/.test(e.key)) setAuto(false); });

  $$("[data-approve]").forEach((b) => b.addEventListener("click", () => {
    if (ok) return; ok = true; root.classList.add("ok"); $$("[data-stamp]").forEach((s) => (s.textContent = stamp(new Date(), lang)));
    const early = target < 0.86; setTimeout(() => { if (early && scrollY > 0) { setAuto(true); } }, 1500);
    if (!early) { scrollTo({ top: y0() + range() * 0.893, behavior: "instant" }); cur = 0.893; setAuto(true); }
  }));
  $("[data-skip]")?.addEventListener("click", () => setAuto(false));

  addEventListener("scroll", read, { passive: true }); addEventListener("resize", () => { size(); read(); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (!visible) setAuto(false); last = performance.now(); }).observe(stage);
  read(); cur = target; text(cur); requestAnimationFrame(tick);
  try { await Promise.race([document.fonts.load('700 40px "Pretendard Variable"', "주간보고"), new Promise((r) => setTimeout(r, 1500))]); } catch { /* 기본 글꼴로 그린다 */ }
  const m = await import("./film.bundle.js?v=1"); dpr = Math.min(devicePixelRatio || 1, small ? 1.5 : 1.75); film = m.mountFilm(canvas, { lang, small }); size();
  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); film = null; still(); });
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add("ready")));
  if (new URLSearchParams(location.search).has("filmtest")) window.__film = { set: (p, a) => { ok = !!a; okv = a ? 1 : 0; root.classList.toggle("ok", ok); scrollTo({ top: y0() + range() * p, behavior: "instant" }); target = cur = p; } };
}
