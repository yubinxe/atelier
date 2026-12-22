import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { validate, store } from "../api/_lib/contact.js";
import { pages } from "../site/build.mjs"; // 불러오면 public/ 을 다시 쓴다 — 커밋된 결과와 같아야 한다

const P = (r) => "public/" + r;
const PAGES = ["", "services/", "pr/", "work/", "lab/", "about/", "contact/", "privacy/"];
const POSTS = ["insights/vacant-stores-youth-mall/", "insights/sh-52-jeonse-waitlist/", "insights/great-sleep-theory-gap/", "insights/youth-policy-application-threshold/", "insights/ai-approval-gate-bottleneck/", "insights/youth-housing-eligibility-verdict/", "insights/dawn-bus-two-seouls/", "insights/four-am-timetable/", "insights/rule-gap-stopping-points/", "insights/debt-relief-without-application/", "insights/first-year-small-business-blindspot/", "insights/early-twenties-employment-cliff/", "insights/youth-savings-account-gap/", "insights/seoul-youth-ai-growth-pass/", "insights/open-document-structure-gap/", "insights/youth-housing-contract-gate/", "insights/youth-livelihood-benefit-split/"];
const LEGAL_POST = "insights/ai-approval-gate-bottleneck/"; // 전 직장을 '법무법인'으로만 쓰는 글
const files = PAGES.flatMap((p) => [p + "index.html", "en/" + p + "index.html"]);

test("기업 사이트: 모든 페이지에 lang·title·설명·h1 하나·canonical, ko/en 짝", () => {
  for (const f of files) {
    const h = readFileSync(P(f), "utf8"), en = f.startsWith("en/");
    assert.match(h, new RegExp(`<html lang="${en ? "en" : "ko"}"`), f);
    assert.match(h, /<title>[^<]{4,}<\/title>/, f); assert.match(h, /<meta name="description" content="[^"]{20,}">/, f);
    assert.equal((h.match(/<h1[ >]/g) || []).length, 1, f + " h1");
    assert.match(h, /rel="canonical"/, f); assert.match(h, /hreflang="ko"/, f); assert.match(h, /hreflang="en"/, f);
    assert.doesNotMatch(h, /undefined|\[object Object\]|NaN/, f);
  }
  assert.ok(Object.keys(pages).length === PAGES.length + 1); // + 인사이트(글이 없으면 noindex)
});

test("기업 사이트: 내부 링크가 모두 실제 파일로 이어진다", () => {
  const bad = [];
  for (const f of files.concat(["404.html"])) {
    const h = readFileSync(P(f), "utf8");
    for (const [, href] of h.matchAll(/href="(\/[^"#?]*)/g)) {
      if (href.startsWith("/_next/") || href.startsWith("/assets/")) { if (!existsSync(P(href.slice(1)))) bad.push(f + " → " + href); continue; }
      const t = href.endsWith("/") ? href.slice(1) + "index.html" : href.slice(1);
      if (!existsSync(P(t))) bad.push(f + " → " + href);
    }
  }
  assert.deepEqual(bad, []);
  for (const p of POSTS) {
    const h = readFileSync(P(p + "index.html"), "utf8");
    for (const [, href] of h.matchAll(/href="(\/[^"#?]*)/g)) {
      if (href.startsWith("/_next/") || href.startsWith("/assets/")) { assert.ok(existsSync(P(href.slice(1))), p + " → " + href); continue; }
      assert.ok(existsSync(P(href.endsWith("/") ? href.slice(1) + "index.html" : href.slice(1))), p + " → " + href);
    }
  }
});

test("기업 사이트: 확인되지 않은 실적·가격·후기 표현이 없다", () => {
  const all = files.map((f) => readFileSync(P(f), "utf8")).join("\n");
  for (const re of [/고객사\s*\d|\d+\s*개\s*기업|\d+%\s*(절감|증가|향상)|만원|₩\s*\d|\$\s*\d|\d+\s*(clients|customers)|award-winning|수상 경력/i]) assert.doesNotMatch(all, re);
  assert.match(readFileSync(P("work/index.html"), "utf8"), /비공개/);
  assert.match(readFileSync(P("index.html"), "utf8"), /법률 자문이나 법률 사무를 제공하지 않으며/);
});

test("작업: 집캐치 카드에 공식 사이트와 선봄 박람회 투표 보조 링크가 함께 걸린다", () => {
  for (const f of ["work/index.html", "en/work/index.html"]) {
    const h = readFileSync(P(f), "utf8");
    assert.match(h, /href="https:\/\/zipcatch\.vercel\.app" rel="noopener" target="_blank"/, f);
    const alt = h.match(/<a class="link alt"[^>]*href="([^"]+)"[^>]*rel="noopener" target="_blank">([^<]+)<\/a>/);
    assert.ok(alt, f + " alt link");
    assert.equal(alt[1], "https://seonbom.com/b/jipcatch-ohwef?f=share", f);
    assert.match(alt[2], /선봄|Seonbom/, f);
  }
});

test("Studio Demo·관제 콘솔 보존, 색인 정책 분리", () => {
  for (const f of ["studio/index.html", "studio/app.js", "studio/sim.js", "console/index.html", "missions/index.html"]) assert.ok(existsSync(P(f)), f);
  assert.match(readFileSync(P("studio/index.html"), "utf8"), /noindex/);
  const robots = readFileSync(P("robots.txt"), "utf8"); assert.match(robots, /Disallow: \/studio\//); assert.match(robots, /Sitemap:/);
  const v = JSON.parse(readFileSync("vercel.json", "utf8")); assert.ok(v.redirects.some((r) => r.source === "/demo" && r.destination === "/studio/"));
});

test("상담 문의: 검증·스팸 차단·중복 방지", async () => {
  const ok = { name: "홍길동", email: "Ops@Example.com", message: "매주 보고서를 손으로 만듭니다.", consent: true, elapsed: 9000, service: "automation", stage: "defined" };
  const v = validate(ok); assert.equal(v.ok, true); assert.equal(v.row.email, "ops@example.com"); assert.equal(v.row.fingerprint.length, 64);
  assert.equal(validate({ ...ok, website: "x" }).spam, true);
  assert.equal(validate({ ...ok, elapsed: 500 }).spam, true);
  assert.equal(validate({ ...ok, email: "nope" }).field, "email");
  assert.equal(validate({ ...ok, consent: false }).field, "consent");
  assert.equal(validate({ ...ok, message: "짧음" }).field, "message");
  assert.equal(validate({ ...ok, service: "hack" }).row.service, "unsure");
  assert.equal(validate({ ...ok, service: "pr" }).row.service, "pr");
  const calls = [], f = async (url, init) => { calls.push([url, init]); return new Response(null, { status: calls.length === 1 ? 201 : 409 }); };
  assert.deepEqual(await store(v.row, {}, f), { saved: true });
  assert.deepEqual(await store(v.row, {}, f), { saved: true, duplicate: true });
  assert.match(calls[0][0], /\/rest\/v1\/atelier_leads$/); assert.equal(calls[0][1].headers.prefer, "return=minimal");
  const miss = await store(v.row, {}, async () => new Response('{"code":"PGRST205"}', { status: 404 })); assert.equal(miss.saved, false); assert.equal(miss.missingTable, true);
});

test("v2: 홈 구성(히어로 흐름도·비교·방법론·실제 시연), 인사이트는 글 발행 시 색인·미발행 언어는 noindex", () => {
  const h = readFileSync(P("index.html"), "utf8");
  for (const hook of ["data-flow", "data-ba", "data-method", "data-demo", "업무를 다시 설계하고", "기획한 사람이 만들고"]) assert.ok(h.includes(hook), hook);
  assert.match(h, /시뮬레이션 · 가상 데이터/);
  assert.doesNotMatch(readFileSync(P("insights/index.html"), "utf8"), /noindex/);
  assert.match(readFileSync(P("en/insights/index.html"), "utf8"), /noindex/);
  const sm = readFileSync(P("sitemap.xml"), "utf8");
  assert.match(sm, /\/insights\//);
  assert.doesNotMatch(sm, /\/en\/insights\//);
  for (const p of POSTS) assert.match(sm, new RegExp("/" + p));
  assert.match(readFileSync(P("about/index.html"), "utf8"), /그 법무법인은 아뜰리에 AX의 고객이나 협력 기관이 아닙니다/);
});

test("인사이트 글: 제목·canonical·발행일·저자 표기, 미확인 수치 없음, 영문판 없으면 언어 전환은 목록으로", () => {
  for (const p of POSTS) {
    const h = readFileSync(P(p + "index.html"), "utf8");
    assert.equal((h.match(/<h1[ >]/g) || []).length, 1, p + " h1");
    assert.match(h, new RegExp(`<link rel="canonical" href="https://atelier-ax.vercel.app/${p}">`), p);
    assert.match(h, /<title>[^<]{4,} — 아뜰리에 AX<\/title>/, p);
    assert.match(h, /<meta name="description" content="[^"]{20,}">/, p);
    assert.match(h, /<p class="meta">2026-12-\d{2} · 김유빈/, p);
    assert.doesNotMatch(h, /경국/, p);
    assert.match(h, /href="\/en\/insights\/"/, p);
    assert.doesNotMatch(h, /undefined|\[object Object\]|NaN/, p);
  }
  assert.match(readFileSync(P(LEGAL_POST + "index.html"), "utf8"), /법무법인/, LEGAL_POST);
  for (const p of POSTS.filter((x) => x !== LEGAL_POST)) assert.doesNotMatch(readFileSync(P(p + "index.html"), "utf8"), /법무법인|경국/, p);
});

test("인사이트 글: BlogPosting 구조화 데이터·og:article·단일언어 hreflang, 목록은 Blog", () => {
  const ld = (h) => JSON.parse(h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"];
  for (const p of POSTS) {
    const h = readFileSync(P(p + "index.html"), "utf8"), graph = ld(h);
    const art = graph.find((n) => n["@type"] === "BlogPosting");
    assert.ok(art, p + " BlogPosting");
    assert.equal(art.headline, h.match(/<h1 class="display">([^<]+)<\/h1>/)[1], p + " headline=h1");
    assert.match(art.datePublished, /^\d{4}-\d{2}-\d{2}$/, p + " datePublished");
    assert.equal(art.inLanguage, "ko", p);
    assert.equal(art.author["@type"], "Person", p + " author");
    assert.equal(art.author.name, "김유빈", p + " author name");
    assert.equal(art.publisher["@id"], "https://atelier-ax.vercel.app/#org", p + " publisher");
    assert.equal(art.mainEntityOfPage["@id"], "https://atelier-ax.vercel.app/" + p, p + " mainEntityOfPage");
    assert.deepEqual(art.image, ["https://atelier-ax.vercel.app/assets/og.png"], p + " image");
    assert.match(h, /<meta property="og:type" content="article">/, p);
    assert.match(h, /<meta property="article:published_time" content="\d{4}-\d{2}-\d{2}">/, p);
    assert.match(h, /<meta property="article:author" content="김유빈">/, p);
    // 영문판이 없는 글은 목록 주소를 다른 언어판으로 걸지 않는다
    assert.doesNotMatch(h, /<link rel="alternate" hreflang="en"/, p + " alternate hreflang en");
    assert.match(h, new RegExp(`<link rel="alternate" hreflang="x-default" href="https://atelier-ax.vercel.app/${p}">`), p + " x-default self");
  }
  const idx = readFileSync(P("insights/index.html"), "utf8"), blog = ld(idx).find((n) => n["@type"] === "Blog");
  // 영문 인사이트 목록은 발행 글이 없어 noindex — ko 목록이 그 주소를 대체 언어(hreflang)로 걸지 않는다
  assert.doesNotMatch(idx, /<link rel="alternate" hreflang="en"/, "insights ko → en alternate");
  assert.match(idx, /<link rel="alternate" hreflang="x-default" href="https:\/\/atelier-ax\.vercel\.app\/insights\/">/);
  assert.ok(blog, "insights Blog");
  assert.equal(blog.blogPost.length, POSTS.length);
  for (const p of POSTS) assert.ok(blog.blogPost.some((b) => b["@id"] === "https://atelier-ax.vercel.app/" + p + "#article"), p + " in Blog");
  const sm = readFileSync(P("sitemap.xml"), "utf8");
  for (const p of POSTS) assert.match(sm, new RegExp(`<loc>https://atelier-ax.vercel.app/${p}</loc><lastmod>\\d{4}-\\d{2}-\\d{2}</lastmod>`), p + " lastmod");
  // 다른 지면은 여전히 ko/en 짝을 밝힌다
  assert.match(readFileSync(P("services/index.html"), "utf8"), /hreflang="en" href="https:\/\/atelier-ax.vercel.app\/en\/services\/"/);
});

test("상담 문의: 휴면 DB·일시 오류는 다시 시도하고, 재시도 뒤 409 는 접수로 본다. 4xx 는 다시 시도하지 않는다", async () => {
  const seq = (steps) => { let n = 0; const f = async () => { const s = steps[n++]; if (s === "throw") throw new Error("timeout"); return new Response(s === 201 ? null : "{}", { status: s }); }; f.calls = () => n; return f; };
  const o = { waits: [0, 0] };
  let f = seq(["throw", 503, 201]); assert.deepEqual(await store({}, {}, f, o), { saved: true }); assert.equal(f.calls(), 3);
  f = seq(["throw", 409]); assert.deepEqual(await store({}, {}, f, o), { saved: true });
  f = seq([400, 201]); assert.equal((await store({}, {}, f, o)).saved, false); assert.equal(f.calls(), 1);
  f = seq(["throw", "throw", "throw"]); await assert.rejects(store({}, {}, f, o)); assert.equal(f.calls(), 3);
});

test("인사이트 글: 끝에 상담으로 잇는 길 하나, 양식이 받는 서비스만 가리킨다", () => {
  const form = readFileSync(P("contact/index.html"), "utf8");
  for (const p of POSTS) {
    const m = [...readFileSync(P(p + "index.html"), "utf8").matchAll(/href="\/contact\/\?service=(\w+)&amp;from=([\w-]+)"/g)];
    assert.equal(m.length, 1, p); assert.ok(form.includes(`value="${m[0][1]}"`), p); assert.ok(p.includes(m[0][2]), p); assert.ok(form.includes(m[0][2]), p);
  }
});
