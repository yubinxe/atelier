// Atelier AX 기업 사이트 생성기 v2 — `npm run build:site` → public/ 에 정적 HTML·CSS 를 쓴다(빌드 도구 없음, 결과물 커밋).
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ORG, SERVICES, WORK, FOUNDER, FAQ, POSTS, TOPICS } from "./content.mjs";
import { ldJson, articleLd, blogLd, PERSON } from "./schema.mjs";

const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = join(HERE, "..", "public");
const V = "13"; // 정적 자산 캐시 버전
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const MARK = (c = "currentColor") => `<svg viewBox="0 0 26 26" aria-hidden="true"><rect x="1" y="1" width="24" height="24" rx="6" fill="none" stroke="${c}" stroke-width="1.5"/><path d="M7 21V12a6 6 0 0 1 12 0v9" fill="none" stroke="${c}" stroke-width="1.5"/><path d="M13 6.5V21" stroke="#9dbbff" stroke-width="1.5"/></svg>`;
const ARR = '<span class="arr" aria-hidden="true">→</span>';
const ICON = {
  gather: '<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="5" width="11" height="8" rx="2"/><rect x="3" y="23" width="11" height="8" rx="2"/><rect x="22" y="14" width="11" height="8" rx="2"/><path d="M14 9h4v18h-4M18 18h4"/></svg>',
  doc: '<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M9 3h13l6 6v24H9z"/><path d="M22 3v6h6M13 16h11M13 21h11M13 26h7"/></svg>',
  split: '<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="12" width="10" height="12" rx="2"/><rect x="23" y="12" width="10" height="12" rx="2"/><path d="M13 18h3M20 18h3" /><path d="M16 15l4 6" /></svg>',
  check: '<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="16" cy="16" r="11"/><path d="M24 24l8 8"/><path d="M12 16h8M16 12v8" opacity=".35"/><path d="M16 9v1M16 22v1"/></svg>',
  gear: '<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="18" cy="18" r="5"/><path d="M18 4v5M18 27v5M4 18h5M27 18h5M8 8l3.5 3.5M24.5 24.5 28 28M8 28l3.5-3.5M24.5 11.5 28 8"/></svg>',
};

const T = {
  ko: { nav: [["services", "서비스"], ["work", "작업"], ["lab", "랩"], ["insights", "인사이트"], ["about", "회사 소개"], ["pr", "PR 스튜디오"]], contact: "상담 신청", other: "EN", otherLabel: "English", skip: "본문으로 건너뛰기", menu: "메뉴",
    foot: { tag: "업무를 진단하고, AI와 자동화를 결합해 실제로 운영할 수 있는 시스템으로 구현하는 독립 AX 컨설팅 스튜디오.", company: "회사", explore: "살펴보기", legal: "안내", privacy: "개인정보처리방침", biz: `${ORG.nameKo} · 개인사업자 · ${ORG.city.ko}`, demo: "Studio Demo" } },
  en: { nav: [["services", "Services"], ["work", "Work"], ["lab", "Lab"], ["insights", "Insights"], ["about", "About"], ["pr", "PR Studio"]], contact: "Start a conversation", other: "KO", otherLabel: "한국어", skip: "Skip to content", menu: "Menu",
    foot: { tag: "An independent AX consulting studio that diagnoses how work is done and turns it into systems that run, combining AI and automation.", company: "Company", explore: "Explore", legal: "Legal", privacy: "Privacy policy", biz: `${ORG.nameEn} · Sole proprietorship · Seoul, Korea`, demo: "Studio Demo" } },
};
const path = (lang, p) => (lang === "en" ? "/en" : "") + (p ? `/${p}/` : "/");

function layout({ lang, page, title, desc, body, noindex = false, dark = true, altPath = null, hasAlt = true, ogType = "website", article = null, extraLd = [] }) {
  const t = T[lang], other = lang === "ko" ? "en" : "ko", url = ORG.url + path(lang, page), altPage = altPath ?? page;
  const full = page ? `${title} — ${lang === "ko" ? ORG.nameKo : ORG.nameEn}` : title;
  const nav = t.nav.map(([p, n]) => `<a href="${path(lang, p)}"${p === page ? ' aria-current="page"' : ""}>${n}</a>`).join("");
  const ld = noindex ? "" : ldJson(lang, page, extraLd);
  // 영문판이 없는 지면(인사이트 글)은 같은 글의 다른 언어판이 없으므로, 목록 주소를 hreflang 으로 걸지 않고 자기 언어만 밝힌다.
  const alt = !hasAlt
    ? `<link rel="alternate" hreflang="${lang}" href="${url}">\n<link rel="alternate" hreflang="x-default" href="${url}">`
    : `<link rel="alternate" hreflang="ko" href="${ORG.url + path("ko", altPage)}">\n<link rel="alternate" hreflang="en" href="${ORG.url + path("en", altPage)}">\n<link rel="alternate" hreflang="x-default" href="${ORG.url + path("ko", altPage)}">`;
  const articleMeta = article
    ? `<meta property="article:published_time" content="${article.date}">\n<meta property="article:author" content="${esc(article.author)}">\n<meta property="article:section" content="${esc(article.section)}">`
    : "";
  return `<!doctype html>
<html lang="${lang}" class="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">
${alt}`}
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${lang === "ko" ? ORG.nameKo : ORG.nameEn}">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ORG.url}/assets/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${lang === "ko" ? "ko_KR" : "en_US"}">
${articleMeta}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(full)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${ORG.url}/assets/og.png">
<meta name="theme-color" content="#0a1122">
<link rel="icon" href="/assets/mark.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/site.css?v=${V}">
<script>document.documentElement.classList.add("js")</script>
${ld}
</head>
<body>
<div class="prog" aria-hidden="true"></div>
<a class="skip" href="#main">${t.skip}</a>
<header class="top${dark ? " on-dark" : ""}" id="top"><div class="wrap">
  <a class="brand" href="${path(lang, "")}" aria-label="${lang === "ko" ? ORG.nameKo : ORG.nameEn}">${MARK()}<span>Atelier AX</span></a>
  <nav class="nav" aria-label="${lang === "ko" ? "주요 메뉴" : "Main"}">${nav}<a class="lang" href="${path(other, altPage)}" hreflang="${other}" lang="${other}" aria-label="${t.otherLabel}">${t.other}</a><a class="btn sm" href="${path(lang, "contact")}">${t.contact}</a></nav>
  <details class="menu"><summary aria-label="${t.menu}"><i aria-hidden="true"></i>${t.menu}</summary><div class="sheet">${t.nav.map(([p, n], i) => `<a href="${path(lang, p)}">${n}<span>0${i + 1}</span></a>`).join("")}<a href="${path(other, altPage)}" hreflang="${other}" lang="${other}">${t.otherLabel}<span>${t.other}</span></a><a class="btn" href="${path(lang, "contact")}">${t.contact}</a></div></details>
</div></header>
<main id="main" tabindex="-1">
${body}
</main>
<footer class="foot"><div class="wrap">
  <div class="grid">
    <div class="who"><a class="brand" href="${path(lang, "")}">${MARK()}<span>Atelier AX</span></a><p>${t.foot.tag}</p></div>
    <nav aria-label="${t.foot.company}"><b>${t.foot.company}</b><a href="${path(lang, "about")}">${t.nav[4][1]}</a><a href="${path(lang, "contact")}">${t.contact}</a></nav>
    <nav aria-label="${t.foot.explore}"><b>${t.foot.explore}</b><a href="${path(lang, "services")}">${t.nav[0][1]}</a><a href="${path(lang, "work")}">${t.nav[1][1]}</a><a href="${path(lang, "lab")}">${t.nav[2][1]}</a><a href="${path(lang, "insights")}">${t.nav[3][1]}</a><a href="/studio/">${t.foot.demo}</a><a href="/office/">${lang === "ko" ? "운영실" : "Operations room"}</a><a href="${path(lang, "check")}">${lang === "ko" ? "AX 준비도 점검" : "Readiness check"}</a></nav>
    <nav aria-label="${t.foot.legal}"><b>${t.foot.legal}</b><a href="${path(lang, "privacy")}">${t.foot.privacy}</a><a href="${path(other, altPage)}" hreflang="${other}" lang="${other}">${t.otherLabel}</a></nav>
  </div>
  <div class="legal"><span>${t.foot.biz}</span><span><a href="mailto:${ORG.email}">${ORG.email}</a></span><span>© ${ORG.founded} Atelier AX</span></div>
</div></footer>
<script src="/assets/site.js?v=${V}" type="module"></script>
</body>
</html>
`;
}

const svcName = (s, lang) => (lang === "ko" ? s.ko.name : s.en.name);
const head = (k, h, id, body = "") => `<div class="sec-head"><div><p class="kicker">${k}</p><h2 class="h2" id="${id}" data-reveal>${h}</h2></div>${body ? `<p class="body" data-reveal>${body}</p>` : ""}</div>`;

const pages = {};

// 홈 — 한 편의 영화 「일요일 밤의 불빛」. 장면의 시각·서류는 모두 가상이다. 3D: studio-src/film.js · 자막/승인: public/assets/film-ui.js
const FILM = {
  ko: {
    slug: ["실외. 도심. 일요일 밤", "실내. 사무실. 같은 시각", "실내. 서류 속. 시간이 달린다", "정지", "되감기. 금요일 오후 5시", "실내. 문 앞. 금요일 오후 5시 4분", "실외. 도심"],
    h1: "일요일 밤 11시 47분,<br>불이 하나 켜져 있습니다.", lede: "아뜰리에 AX는 저 불을 끄는 일을 합니다.<br>끊긴 업무를 잇고, 작동하는 AI까지 만듭니다.",
    play: "이야기 재생", stop: "멈춤", skip: "건너뛰기", approve: "승인하고 보내기", late: "지금 승인하기", note: "설명을 위한 가상의 장면입니다. 서류와 숫자는 지어낸 것입니다.",
  },
  en: {
    slug: ["EXT. CITY. SUNDAY NIGHT", "INT. OFFICE. SAME TIME", "INT. INSIDE THE PAPERWORK. TIME RUNS", "FREEZE", "REWIND. FRIDAY, 5 PM", "INT. AT THE DOOR. FRIDAY, 5:04 PM", "EXT. CITY"],
    h1: "Sunday, 11:47 pm.<br>One light is still on.", lede: "Atelier AX turns that light off.<br>We connect broken work and build the AI that runs it.",
    play: "Play the story", stop: "Pause", skip: "Skip", approve: "Approve and send", late: "Approve now", note: "A fictional scene for explanation. The documents and figures are invented.",
  },
};
pages.home = (lang) => {
  const ko = lang === "ko", F = FILM[lang], contact = path(lang, "contact"), svc = (id) => SERVICES.find((s) => s.id === id);
  // 장면 안의 글: [시작, 끝, 모양, 내용, 조건]
  const b = (a, z, cls, html, when = "") => `<div class="bt ${cls}" data-in="${a}" data-out="${z}"${when ? ` data-when="${when}"` : ""}>${html}</div>`;
  const sub = (a, z, t, when) => b(a, z, "sub", `<p>${t}</p>`, when), big = (a, z, t, cls = "") => b(a, z, `big ${cls}`, `<p>${t}</p>`);
  const sc = (n, a, z, inner, lazy = true) => `<div class="sc" id="s${n}"><img class="sc-still" src="/assets/film/${n}.webp" width="1600" height="900" alt="" ${lazy ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async"><p class="slug bt" data-in="${a}" data-out="${z}"><b>S#${n}</b>${F.slug[n - 1]}</p>${inner}</div>`;
  const note = (n, img, id, t, d) => { const s = svc(id), x = ko ? s.k : s.e; return `<li class="mk-r" data-reveal><figure><img src="${img}" width="1600" height="900" loading="lazy" decoding="async" alt=""></figure><div><p class="mk-n">${n}</p><h3>${t}</h3><p class="mk-d">${d}</p><p class="mk-o">${x.out.slice(0, 3).join(" · ")}</p><a class="link" href="${path(lang, id === "pr" ? "pr" : "services")}${id === "pr" ? "" : "#" + id}">${svcName(s, lang)} ${ARR}</a></div></li>`; };
  return layout({ lang, page: "", title: ko ? "아뜰리에 AX — 끊긴 업무를 잇고, 작동하는 AI까지" : "Atelier AX — We connect broken work and ship AI that runs",
    desc: ko ? "아뜰리에 AX는 기업의 업무를 진단하고 AI와 자동화를 결합해 실제로 운영할 수 있는 시스템으로 구현하는 서울의 독립 AX 컨설팅 스튜디오입니다." : "Atelier AX is an independent AX consulting studio in Seoul that diagnoses how work is done and builds AI and automation into systems that actually run.",
    body: `
<section class="film" data-film aria-label="${ko ? "아뜰리에 AX 이야기" : "The Atelier AX story"}"><div class="film-stage">
  <canvas aria-hidden="true"></canvas><div class="film-veil" aria-hidden="true"></div><div class="film-fade" aria-hidden="true"></div>
  ${sc(1, 0, 0.105, b(0, 0.105, "open", `<h1>${F.h1}</h1><p class="lede">${F.lede}</p><div class="ctas"><button type="button" class="btn light" data-start>${F.play}<span class="tri" aria-hidden="true"></span></button><a class="btn ghost" href="${contact}">${ko ? "상담 신청하기" : "Start a conversation"} ${ARR}</a></div>`) + sub(0.12, 0.195, ko ? "내일 아침 9시, 주간 보고가 있습니다." : "The weekly report is due at nine tomorrow."), false)}
  ${sc(2, 0.215, 0.335, sub(0.222, 0.274, ko ? "지점 여섯 곳에서 엑셀이 왔습니다. 양식도 여섯 가지입니다." : "Six branches sent spreadsheets, in six different formats.") + sub(0.28, 0.335, ko ? "모으고, 붙이고, 다시 셉니다. 지난주에도 그랬습니다." : "Collect, paste, recount. Same as last week."))}
  ${sc(3, 0.35, 0.445, big(0.352, 0.388, ko ? "최종." : "final.", "cut") + big(0.388, 0.418, ko ? "최종_2." : "final_2.", "cut") + big(0.418, 0.446, ko ? "진짜최종." : "REAL_final.", "cut"))}
  ${sc(4, 0.455, 0.565, big(0.46, 0.508, ko ? "일이 많아서가 아닙니다." : "There isn't too much work.") + big(0.512, 0.565, ko ? "일이 <em>끊겨</em> 있어서입니다." : "The work is <em>broken apart.</em>"))}
  ${sc(5, 0.575, 0.712, sub(0.582, 0.64, ko ? "그래서 먼저, 일이 흐르는 길을 그립니다." : "So first, we draw the path the work should take.") + sub(0.646, 0.712, ko ? "모으고, 맞추고, 초안을 쓰는 일은 AI가 맡습니다." : "Collecting, matching and drafting go to the AI."))}
  ${sc(6, 0.725, 0.86, b(0.738, 0.866, "gate", `<p>${ko ? "여기서 AI는 멈춥니다.<br>보낼지는 사람이 정합니다." : "Here, the AI stops.<br>A person decides whether it goes."}</p><button type="button" class="btn light" data-approve>${F.approve}</button>`, "no") + b(0.725, 0.866, "gate", `<p class="stamp" data-stamp>${ko ? "승인 · 담당자 · 17:04" : "Approved · owner · 17:04"}</p><p class="s">${ko ? "누가 언제 통과시켰는지, 기록이 남습니다." : "Who approved it, and when, stays on record."}</p>`, "yes"))}
  ${sc(7, 0.885, 1.01, sub(0.89, 0.93, ko ? "금요일 오후 5시 5분. 불이 꺼졌습니다." : "Friday, 5:05 pm. The light goes out.", "yes")
    + b(0.955, 1.01, "end day", `<h2>${ko ? "월요일 오전 9시.<br>보고서는 이미<br>도착해 있습니다." : "Monday, nine sharp.<br>The report is<br>already there."}</h2><p class="lede">${ko ? "일이 끊기지 않게. 아뜰리에 AX" : "So work never breaks. Atelier AX"}</p><div class="ctas"><a class="btn" href="${contact}">${ko ? "상담 신청하기" : "Start a conversation"} ${ARR}</a><a class="btn ghost" href="#making">${ko ? "어떻게 만드는지 보기" : "See how it is made"}</a></div>`, "yes")
    + b(0.892, 1.01, "end", `<h2>${ko ? "불은 아직<br>켜져 있습니다." : "The light is<br>still on."}</h2><p class="lede">${ko ? "승인이 없어 보고서가 나가지 않았습니다.<br>저희가 만드는 시스템도 똑같이 멈춥니다." : "No one approved it, so nothing was sent.<br>The systems we build stop the same way."}</p><div class="ctas"><button type="button" class="btn light" data-approve>${F.late}</button></div>`, "no"))}
  <div class="film-hud"><p class="film-clock" data-clock aria-hidden="true"></p><div class="film-ctl"><button type="button" data-play aria-pressed="false" aria-label="${ko ? "영화 자동 재생" : "Play the film automatically"}"><i aria-hidden="true"></i><span class="p">${F.play}</span><span class="q">${F.stop}</span></button><a href="#making" data-skip>${F.skip}</a></div><p class="film-note">${F.note}</p></div>
  <div class="film-bar" aria-hidden="true"><i></i></div>
</div></section>

<section class="mk" id="making" aria-labelledby="h-mk"><div class="wrap">
  <div class="mk-h"><p class="slug"><b>${ko ? "제작 노트" : "MAKING OF"}</b></p><h2 class="h2" id="h-mk">${ko ? "방금 본 장면은,<br>이렇게 만듭니다." : "How each scene<br>is actually made."}</h2></div>
  <ol class="mk-l">
    ${note("S#5", "/assets/film/n1.webp", "strategy", ko ? "길을 그립니다" : "Draw the path", ko ? "누가 무엇을 받아 어디로 넘기는지 끝까지 따라가 봅니다. 끊긴 자리가 보이면, 무엇부터 이을지 근거를 갖고 정합니다." : "We follow who receives what and where it goes next, all the way through. Once the breaks are visible, we decide what to connect first, with evidence.")}
    ${note("S#5", "/assets/film/n2.webp", "automation", ko ? "여섯 줄을 한 줄로 만듭니다" : "Turn six lines into one", ko ? "메일과 엑셀에서 자료를 모으고, 형식을 맞추고, 초안을 쓰는 반복 구간을 자동화합니다. 실행마다 기록이 남습니다." : "We automate the repetitive stretch: gathering from mail and spreadsheets, matching formats, writing the draft. Every run leaves a record.")}
    ${note("S#2", "/assets/film/n3.webp", "engineering", ko ? "맞는 도구가 없으면 만듭니다" : "Build the tool that is missing", ko ? "사는 도구로 풀리지 않는 자리가 있습니다. 그때는 화면부터 서버까지 직접 만들어 넘겨드립니다." : "Some gaps can't be closed with a product off the shelf. We build those ourselves, from screen to server, and hand them over.")}
    ${note("S#6", "/assets/film/n4.webp", "governance", ko ? "문을 세웁니다" : "Put up the door", ko ? "AI가 어디서 멈추고, 누가 어떤 기준으로 통과시키는지 정합니다. 틀렸을 때 되돌리는 방법도 함께 만듭니다." : "We decide where the AI stops, who lets it through and on what criteria, and how to roll back when it is wrong.")}
    ${note(ko ? "예고편" : "TRAILER", "/assets/film/n5.webp", "pr", ko ? "다음 이야기는 회사의 목소리" : "Next, your company's voice", ko ? "소식 하나를 매체마다 다른 글로 옮기는 AI PR 스튜디오입니다. 파일럿 참여 회사를 모집하고 있습니다." : "AI PR Studio turns one piece of news into the right form for each channel. We are recruiting pilot companies.")}
  </ol>
</div></section>

<section class="ofc" aria-labelledby="h-ofc"><div class="wrap">
  <div class="ofc-head">
    <div><p class="slug"><b>${ko ? "촬영 현장" : "ON SET"}</b></p>
    <h2 class="h2" id="h-ofc">${ko ? "이 회사도<br>그렇게 일합니다." : "This studio<br>works that way too."}</h2></div>
    <p class="body">${ko ? "김유빈 AI가 여덟 개 AI 부서에 일을 나누고, 보고를 모아 대표에게 올립니다. 결정은 사람이 합니다. 같은 보드를 내 업무판으로 바로 쓸 수 있습니다." : "Yubin's AI hands work to eight AI departments, collects their reports and brings them to the founder, who decides. The same board works as your own task board."}</p>
  </div>
  <div class="ofc-frame" data-ofc><div class="ofc-bar"><span class="live">${ko ? "시뮬레이션 · 가상 데이터" : "Simulation · synthetic data"}</span><span>atelier / office</span><a href="/office/">${ko ? "크게 보기" : "Open full view"} ${ARR}</a></div>
    <div class="ofc-view"><iframe src="/office/?embed=1" title="${ko ? "김유빈 AI 운영실 시연 — 8개 AI 부서 보드" : "Operations room demo — eight AI departments"}" loading="lazy" scrolling="no" tabindex="-1"></iframe></div></div>
  <div class="ctas"><a class="btn light" href="/office/">${ko ? "운영실 열기" : "Open the operations room"} ${ARR}</a><a class="btn ghost" href="/office/?mode=mine">${ko ? "내 업무판으로 쓰기" : "Use it as my board"}</a></div>
  <p class="ofc-note">${ko ? "부서·과제는 아뜰리에 AX 2027 사업계획안이며 실적이 아닙니다. 내 업무판의 기록은 사용하는 브라우저에만 저장됩니다." : "Departments and tasks come from Atelier AX's 2027 plan, not results. Your own board is saved only in your browser."}</p>
</div></section>

<section class="crd" aria-labelledby="h-crd"><div class="wrap">
  <h2 id="h-crd">${ko ? "기획한 사람이 만들고,<br>만든 사람이 설명합니다." : "The person who designs it<br>builds it, and explains it."}</h2>
  <dl>${(ko ? [["진단", "김유빈"], ["설계", "김유빈"], ["구현", "김유빈"], ["설명", "김유빈"], ["승인", "당신"], ["특별출연", "주간보고_진짜최종(2).xlsx"]] : [["Diagnosis", "Yubin Kim"], ["Design", "Yubin Kim"], ["Build", "Yubin Kim"], ["Explanation", "Yubin Kim"], ["Approval", "You"], ["Special appearance", "weekly_REALfinal(2).xlsx"]]).map(([k, v], i) => `<div data-reveal style="--i:${i}"><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
  <p class="crd-p">${ko ? "아뜰리에 AX는 2026년 서울에서 시작한 1인 스튜디오입니다. 첫 대화를 나눈 사람이 끝까지 맡습니다." : "Atelier AX is a one-person studio founded in Seoul in 2026. The person you first speak to stays to the end."} <a href="${path(lang, "about")}">${ko ? "회사 소개" : "About the studio"} ${ARR}</a></p>
</div></section>

<section class="last" aria-labelledby="h-last"><img src="/assets/film/last.webp" width="1920" height="1080" alt="" loading="lazy" decoding="async"><div class="wrap">
  <h2 id="h-last">${ko ? "당신의 일요일 밤은<br>몇 시에 끝나나요?" : "When does your<br>Sunday night end?"}</h2>
  <p class="lede">${ko ? "모델은 기다리면 좋아집니다. 일은 기다려도 바뀌지 않습니다.<br>어디가 끊겨 있는지 2분이면 확인할 수 있습니다." : "Models improve while you wait. Your work does not.<br>It takes two minutes to see where yours is broken."}</p>
  <div class="ctas"><a class="btn light" href="${path(lang, "check")}">${ko ? "우리 회사 점검하기" : "Check our company"} ${ARR}</a><a class="btn ghost" href="${contact}">${ko ? "상담 신청하기" : "Start a conversation"}</a>${ko ? `<a class="last-a" href="/insights/great-sleep-theory-gap/">왜 기다리면 안 되는지, 칼럼 읽기</a>` : ""}</div>
  <p class="last-n">${ko ? "아뜰리에 AX는 법률 자문이나 법률 사무를 제공하지 않으며 고객의 법률적·전문적 판단을 대신하지 않습니다." : "Atelier AX does not provide legal advice or legal services and does not replace a client's legal or professional judgement."}</p>
</div></section>
<script type="module" src="/assets/film-ui.js?v=${V}"></script>` });
};

pages.services = (lang) => {
  const ko = lang === "ko", L = ko ? ["고객의 문제", "제공하는 작업", "산출물", "적용 사례", "시작하는 방법"] : ["The problem", "What we do", "Deliverables", "Typical applications", "How to start"];
  return layout({ lang, page: "services", title: ko ? "서비스" : "Services",
    desc: ko ? "AX 전략·업무 진단, AI 워크플로 자동화, AI 제품·소프트웨어 개발, AI 거버넌스·운영 신뢰성. 아뜰리에 AX의 네 가지 서비스." : "AX strategy and process intelligence, AI workflow automation, intelligent product engineering, and AI governance and operational reliability.",
    body: `<section class="page-head"><div class="wrap"><p class="kicker">${ko ? "서비스" : "Services"}</p><h1 class="display">${ko ? "기술의 이름이 아니라, 해결할 문제로 나눴습니다." : "Organised by the problem to solve, not the technology."}</h1>
  <p class="lede">${ko ? "각 서비스는 따로 맡길 수도, 진단에서 운영까지 이어서 맡길 수도 있습니다. 가격은 범위를 확인한 뒤 개별로 제안합니다." : "Engage one service or run from diagnosis to operation. Pricing is proposed individually once the scope is clear."}</p></div></section>
<div class="wrap">${SERVICES.map((s, i) => { const c = ko ? s.k : s.e, list = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join("")}</ul>`;
  return `<section class="detail" id="${s.id}" aria-labelledby="h-${s.id}"><header><span class="num">0${i + 1}</span>${s.pilot ? `<span class="pilot">${ko ? "신규 · 파일럿 모집" : "New · pilot"}</span>` : ""}<h2 class="h2" id="h-${s.id}">${svcName(s, lang)}</h2>${ko ? `<span class="meta">${s.en.name}</span>` : ""}<p class="meta" style="margin-top:14px">${c.short}</p></header>
  <div class="content"><dl class="facts"><div><dt>${L[0]}</dt><dd>${c.problem}</dd></div><div><dt>${L[1]}</dt><dd>${list(c.work)}</dd></div><div><dt>${L[2]}</dt><dd>${list(c.out)}</dd></div><div><dt>${L[3]}</dt><dd>${list(c.cases)}</dd></div><div><dt>${L[4]}</dt><dd>${c.start} <a href="${path(lang, "contact")}">${ko ? "상담 신청" : "Get in touch"} →</a></dd></div></dl></div></section>`; }).join("")}</div>
<section class="sec" style="padding-top:0"><div class="wrap"><div class="band"><div><h2 class="h2">${ko ? "어느 서비스에서 시작할지 몰라도 괜찮습니다." : "Not sure where to start? That is fine."}</h2><p>${ko ? "업무 이야기를 들려주시면 맞는 출발점을 함께 정합니다." : "Tell us about the work and we will find the right starting point together."}</p></div><a class="btn light" href="${path(lang, "contact")}">${ko ? "상담 신청하기" : "Start a conversation"} ${ARR}</a></div></div></section>` });
};

// AI PR 스튜디오 — 라이브 시연(브라우저 안의 예시 생성, 실제 AI 호출 없음)
pages.pr = (lang) => {
  const ko = lang === "ko";
  const vid = `<video class="prx-video" autoplay muted loop playsinline preload="metadata" poster="/assets/pr-demo.webp" aria-label="${ko ? "AI PR 스튜디오 시연 녹화 영상" : "Recording of the AI PR Studio demo"}"><source src="/assets/pr-demo.webm" type="video/webm"></video>`;
  if (!ko) return layout({ lang, page: "pr", title: "AI PR Studio",
    desc: "AI PR Studio by Atelier AX: media-specific PR shaped to your situation, position and voice, run by agents with a human approval step.",
    body: `<section class="page-head prx-head"><div class="wrap"><p class="kicker">AI PR Studio · new · recruiting pilots</p><h1 class="display">One piece of news.<br><span class="grad">Six scenes.</span></h1>
  <p class="lede">We diagnose your situation, position and voice, design a role for each channel, and build agents that source, plan, write and review — with one human approval before anything is published.</p>
  <div class="ctas"><a class="btn" href="/pr/">Open the live demo (Korean)</a><a class="btn ghost" href="${path(lang, "contact")}?service=pr">Apply for the pilot</a></div></div></section>
<section class="sec dark"><div class="wrap"><div class="prx-reel">${vid}<p class="prx-tag">Screen recording of the demo · generated in the browser, no real AI calls</p></div></div></section>` });
  return layout({ lang, page: "pr", title: "AI PR 스튜디오 — 라이브 시연",
    desc: "아뜰리에 AX의 AI PR 스튜디오. 회사의 상황·포지션·결을 진단하고, 하나의 소식을 매체별 콘텐츠로 바꾸는 과정을 직접 시연해 보세요.",
    body: `
<section class="hero cine prx-hero" data-cine><div class="grain" aria-hidden="true"></div><span class="lb t" aria-hidden="true"></span><span class="lb b" aria-hidden="true"></span>
  <div class="wrap"><div>
    <p class="kicker">AI PR 스튜디오 · 신규 · 파일럿 모집</p>
    <h1 class="display"><span class="ln"><span>하나의 소식이,</span></span><span class="ln"><span class="grad">여섯 개의 장면이 되기까지.</span></span></h1>
    <p class="lede">회사의 상황 · 포지션 · 결을 먼저 읽고, 매체마다 다른 모양으로 바꿉니다. 아래에서 소식을 고르고 말투를 정한 뒤, 에이전트가 일하는 장면을 직접 보세요.</p>
    <div class="ctas"><a class="btn" href="#demo" data-magnet>시연 시작 ${ARR}</a><a class="btn ghost" href="#pilot">파일럿 모집 안내</a></div>
  </div>
  <div class="prx-hero-reel"><div class="prx-screen">${vid}</div><p class="prx-tag">시연 녹화 · 가상 문안</p></div></div>
</section>

<section class="prx" id="demo" data-prx aria-labelledby="h-demo"><div class="wrap">
  <div class="prx-headrow"><div><p class="kicker">라이브 시연</p><h2 class="h2" id="h-demo">소식을 고르고, 결을 정하고, 실행하세요.</h2></div><p class="prx-honest">시연 · 실제 AI 호출 없이 이 브라우저 안에서 규칙으로 만드는 예시 문안입니다.</p></div>
  <div class="prx-grid">
    <form class="prx-panel" data-prx-form onsubmit="return false">
      <fieldset><legend>1 · 알릴 소식</legend>
        <div class="prx-chips" role="radiogroup" aria-label="예시 소식">
          <button type="button" role="radio" aria-checked="true" data-topic="launch">신규 서비스 출시</button>
          <button type="button" role="radio" aria-checked="false" data-topic="pilot">파일럿 고객 모집</button>
          <button type="button" role="radio" aria-checked="false" data-topic="column">대표 칼럼</button>
        </div>
        <label class="prx-f"><span>회사명</span><input name="brand" value="아뜰리에 AX" maxlength="30"></label>
        <label class="prx-f"><span>제목</span><input name="title" maxlength="40"></label>
        <label class="prx-f"><span>핵심 내용 세 가지 (줄마다 하나)</span><textarea name="points" rows="3" maxlength="240"></textarea></label>
      </fieldset>
      <fieldset><legend>2 · 결</legend>
        <label class="prx-r"><span>격식</span><input type="range" name="casual" min="0" max="100" value="30"><span>친근</span></label>
        <label class="prx-r"><span>간결</span><input type="range" name="story" min="0" max="100" value="45"><span>서사</span></label>
        <label class="prx-r"><span>절제</span><input type="range" name="bold" min="0" max="100" value="40"><span>과감</span></label>
      </fieldset>
      <fieldset><legend>3 · 매체</legend>
        <div class="prx-media">${[["ig", "인스타그램"], ["li", "링크드인"], ["sh", "쇼츠"], ["pr", "보도자료"], ["nl", "뉴스레터"], ["bl", "블로그"]].map(([k, n]) => `<label><input type="checkbox" name="m" value="${k}" checked><span>${n}</span></label>`).join("")}</div>
      </fieldset>
      <button type="button" class="btn prx-run" data-prx-run>에이전트 실행 ${ARR}</button>
    </form>
    <div class="prx-stage" aria-live="polite">
      <ol class="prx-pipe" data-prx-pipe>${["소재 수집", "기획", "작성 · 변환", "검수", "사람 승인", "게시 · 성과"].map((s, i) => `<li data-i="${i}"><b>${String(i + 1).padStart(2, "0")}</b><span>${s}</span></li>`).join("")}</ol>
      <ol class="prx-log" data-prx-log><li class="idle">왼쪽에서 소식과 결을 정한 뒤 ‘에이전트 실행’을 누르세요.</li></ol>
      <div class="prx-out" data-prx-out></div>
    </div>
  </div>
</div></section>

<section class="sec dark prx-why" aria-labelledby="h-why"><div class="wrap">
  ${head("왜 다른가", "도구가 아니라, 회사의 목소리를 먼저 만듭니다", "h-why", "같은 소식이라도 회사의 상황과 포지션, 추구하는 결에 따라 전혀 다르게 말해야 합니다. 아뜰리에 AX는 그 기준을 문서로 만들고, 에이전트가 그 기준대로 일하게 합니다.")}
  <ol class="prx-steps">${[["상황 · 포지션 · 결 진단", "사업 단계와 목표, 경쟁 속 위치, 말투와 금기어를 인터뷰와 자료로 정리합니다.", "브랜드 보이스 가이드"], ["매체별 역할 설계", "모든 매체가 아니라, 지금 필요한 두세 개 매체의 역할과 형식을 정합니다.", "매체 운영 계획"], ["에이전트 구축", "소재 수집 · 기획 · 작성 · 검수 에이전트를 고객 계정과 승인 흐름에 맞춰 설치합니다.", "운영 중인 파이프라인"], ["운영과 개선", "사람이 승인하고, 성과를 매주 보며 가이드와 매체 조합을 고칩니다.", "주간 성과 리포트"]].map(([h, b, o], i) => `<li data-reveal><span class="num">0${i + 1}</span><h3 class="h3">${h}</h3><p>${b}</p><span class="out">${o}</span></li>`).join("")}</ol>
</div></section>

<section class="sec" id="pilot" aria-labelledby="h-pilot"><div class="wrap prx-pilot">
  <div><p class="kicker">파일럿 모집</p><h2 class="h2" id="h-pilot">첫 파일럿 고객 3곳을 모집합니다</h2>
    <p class="body" style="margin-top:20px">소식은 있는데 꾸준히 알릴 사람과 시간이 부족한 작은 회사, 청년 창업 기업, 전문 사무소를 찾습니다. 파일럿 결과는 고객이 동의한 범위에서만 사례로 공개합니다.</p>
    <div class="ctas"><a class="btn" href="${path(lang, "contact")}?service=pr" data-magnet>파일럿 신청 ${ARR}</a><a class="btn ghost" href="mailto:${ORG.email}?subject=${encodeURIComponent("AI PR 스튜디오 파일럿 문의")}">${ORG.email}</a></div></div>
  <dl class="facts">${[["모집", "3곳 · 선착순이 아니라 업무 적합도로 선정"], ["기간", "약 8주 · 진단 2주, 구축 2주, 운영 4주"], ["포함", "브랜드 보이스 진단, 매체 2~3개 설계, 에이전트 구축, 4주 운영과 주간 리포트"], ["조건", "결과를 익명 또는 실명 사례로 공개하는 데 동의(범위는 협의)"], ["비용", "첫 상담 후 범위에 맞춰 개별 안내"], ["원칙", "공식 API가 허용하는 매체만 자동 게시 · 고객 계정 비밀번호는 받지 않음 · 광고 표기와 AI 생성물 표시 준수"]].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
</div></section>
<script src="/assets/pr.js?v=${V}" type="module"></script>` });
};

pages.work = (lang) => {
  const ko = lang === "ko", S = ko ? { live: "공개·작동", proto: "시제품", concept: "기획", conf: "비공개" } : { live: "Live", proto: "Prototype", concept: "Concept", conf: "Confidential" };
  return layout({ lang, page: "work", title: ko ? "작업과 역량" : "Work & Capabilities",
    desc: ko ? "아뜰리에 AX의 공개 시연 제품과 대표 개인 프로젝트. 각 작업의 상태와 소유 관계를 구분해 표시합니다." : "Atelier AX's public demo product and the founder's personal projects, each labelled with its status and ownership.",
    body: `<section class="page-head"><div class="wrap"><p class="kicker">${ko ? "작업과 역량" : "Work & capabilities"}</p><h1 class="display">${ko ? "확인할 수 있는 것만 싣습니다." : "Only what can be checked."}</h1>
  <p class="lede">${ko ? "회사의 작업과 대표 개인 프로젝트를 구분해 표시합니다. 재직 기업의 내부 시스템과 고객사의 비공개 자료는 싣지 않으며, 성과 수치나 고객 후기도 만들어 쓰지 않습니다." : "Company work and the founder's personal projects are labelled separately. We do not show internal systems of any employer or confidential client material, and we do not invent metrics or testimonials."}</p></div></section>
<section class="sec" style="padding-top:clamp(48px,6vw,80px)"><div class="wrap">
  <p class="meta" style="margin:0 0 18px">${ko ? "상태" : "Status"} — ${Object.entries(S).map(([k, v]) => `<span class="status ${k}" style="margin-right:16px">${v}</span>`).join("")}</p>
  <ul class="work">${WORK.map((w) => { const c = ko ? w.ko : w.en; return `<li id="${w.id}" data-reveal><div class="tag"><span class="status ${w.status}">${c.status}</span><span class="meta" style="display:block;margin-top:6px">${c.kind}</span></div><h2 class="h3">${c.name}</h2>
    <div class="desc"><p>${c.desc}</p>${c.stack ? `<span class="meta">${c.stack}</span>` : ""}</div>${w.href ? `<a class="link" href="${w.href}"${w.ext ? ' rel="noopener" target="_blank"' : ""}>${c.link} ${w.ext ? "↗" : "→"}</a>` : '<span class="link meta">—</span>'}${w.alt ? `<a class="link alt" style="margin-left:16px;font-size:14px;font-weight:500" href="${w.alt.href}" rel="noopener" target="_blank">${(ko ? w.alt.ko : w.alt.en)} ↗</a>` : ""}</li>`; }).join("")}</ul>
  <p class="note">${ko ? "‘대표 개인 프로젝트’는 대표가 개인적으로 만든 작업으로, 아뜰리에 AX의 고객 실적이 아닙니다." : "‘Founder’s personal project’ marks work the founder built personally; it is not client work of Atelier AX."}</p>
</div></section>` });
};

pages.lab = (lang) => {
  const ko = lang === "ko";
  const modes = ko ? [["/studio/", "프로젝트 스튜디오", "아이디어를 입력하면 AI 팀이 6단계로 일을 나눠 처리합니다. 승인 관문에서 사람이 결정하고, 검사 결과가 기록됩니다.", "live", "시연"], ["/studio/#/bridge", "AI 작업 모델하우스", "여러 AI가 각자의 업무를 수행하는 모습을 실시간 평면도로 봅니다. 실패와 복구 과정도 그대로 보입니다.", "live", "시뮬레이션"], ["/console/", "운영 관제 콘솔 · 초기판", "AI 인력의 업무·승인·성과를 한눈에 보던 첫 번째 관제 화면입니다. 기록 보존용으로 남겨 둡니다.", "proto", "보존판"]]
    : [["/studio/", "Project Studio", "Describe an idea and an AI team divides it into six stages. A person decides at each approval gate, and every check is recorded.", "live", "Demo"], ["/studio/#/bridge", "AI Work Model House", "Watch several AI agents carry out their own work on a live floor plan, including failures and recovery.", "live", "Simulation"], ["/console/", "Operations Console · first edition", "The first monitoring view of AI workers' tasks, approvals and performance, kept for the record.", "proto", "Archived"]];
  return layout({ lang, page: "lab", title: ko ? "아뜰리에 랩" : "Atelier Lab",
    desc: ko ? "아뜰리에 AX의 실험실. AI 에이전트 오케스트레이션 시연, 실시간 작업 시뮬레이션, 이벤트 브리지 구조를 공개합니다." : "Atelier AX's lab: an AI agent orchestration demo, a live work simulation and the architecture of our event bridge.",
    body: `<section class="page-head"><div class="wrap"><p class="kicker">${ko ? "아뜰리에 랩" : "Atelier Lab"}</p><h1 class="display">${ko ? "보고, 눌러 보고, 확인하는 실험실." : "A lab you can see, operate and inspect."}</h1>
  <p class="lede">${ko ? "랩의 시연은 모두 가상 데이터로 움직입니다. 실제 AI 키나 고객 데이터 없이 이 브라우저 안에서만 실행되며, 화면에 ‘시연’과 ‘가상’을 표시합니다." : "Everything in the lab runs on simulated data, inside your browser, without real AI keys or client data — and is labelled as a demo on screen."}</p></div></section>
<section class="sec" style="padding-top:clamp(48px,6vw,80px)"><div class="wrap"><ul class="lab-modes">${modes.map(([h, n, d, s, l]) => `<li><a class="card" href="${h}" data-light data-reveal><span class="status ${s}">${l}</span><h2 class="h3">${n}</h2><p class="body" style="font-size:15px">${d}</p><span class="go">${ko ? "열기" : "Open"} ${ARR}</span></a></li>`).join("")}</ul></div></section>
<section class="sec white" aria-labelledby="h-arch"><div class="wrap">
  ${head(ko ? "구조" : "Architecture", ko ? "AI의 실행과 사람의 승인 사이에 경계를 둡니다" : "A boundary between AI execution and human approval", "h-arch", ko ? "AI 도구가 보내는 작업 기록은 서버에서 정리·보관되고, 접근 코드가 있는 사람만 봅니다. 공개 시연은 이 경로와 분리된 가상 각본만 사용합니다." : "Work records sent by AI tools are normalised and stored on the server, and only people with an access code can view them. The public demo uses separate, simulated scripts.")}
  <div class="arch" role="img" aria-label="${ko ? "구조도: AI 도구가 이벤트 브리지로 작업 기록을 보내고, 저장소에 보관된 기록을 승인된 사용자만 관제 화면에서 본다. 공개 시연은 브라우저 안의 가상 각본으로 따로 움직인다." : "Diagram: AI tools send work records to the event bridge; stored records are viewed only by authorised users. The public demo runs separately on simulated scripts in the browser."}">
  <svg viewBox="0 0 960 300" aria-hidden="true"><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
    <rect class="bx" x="10" y="40" width="180" height="96" rx="10"/><text x="28" y="72">${ko ? "AI 도구" : "AI tools"}</text><text class="sm" x="28" y="96">Claude Code · n8n</text><text class="sm" x="28" y="114">${ko ? "작업마다 기록 전송" : "a record per action"}</text>
    <rect class="bx alt" x="260" y="40" width="200" height="96" rx="10"/><text class="inv" x="278" y="72">${ko ? "이벤트 브리지" : "Event bridge"}</text><text class="inv sm" x="278" y="96">POST /api/bridge/events</text><text class="inv sm" x="278" y="114">${ko ? "토큰 확인 · 비밀값 가림" : "token check · redaction"}</text>
    <rect class="bx" x="530" y="40" width="170" height="96" rx="10"/><text x="548" y="72">${ko ? "저장소" : "Storage"}</text><text class="sm" x="548" y="96">Supabase · RLS</text><text class="sm" x="548" y="114">${ko ? "공개 접근 없음" : "no public access"}</text>
    <rect class="bx" x="770" y="40" width="180" height="96" rx="10"/><text x="788" y="72">${ko ? "관제 화면" : "Monitoring view"}</text><text class="sm" x="788" y="96">GET /api/bridge/feed</text><text class="sm" x="788" y="114">${ko ? "접근 코드 필요" : "access code required"}</text>
    <path class="ln" d="M190 88H254"/><path class="ln" d="M460 88H524"/><path class="ln" d="M700 88H764"/>
    <rect class="gate" x="852" y="152" width="10" height="10" transform="rotate(45 857 157)"/><text x="878" y="162">${ko ? "사람의 승인" : "Human approval"}</text>
    <path class="ln dash" d="M860 140V150"/>
    <rect class="bx soft" x="10" y="200" width="940" height="76" rx="10"/><text x="28" y="232">${ko ? "공개 시연 (Studio Demo)" : "Public demo (Studio Demo)"}</text><text class="sm" x="28" y="256">${ko ? "브라우저 안의 가상 각본 · 서버·키·실제 기록과 분리 · 화면에 ‘시뮬레이션’ 표기" : "simulated scripts in the browser · separate from servers, keys and real records · labelled as simulated"}</text>
  </svg></div>
</div></section>` });
};

pages.about = (lang) => {
  const ko = lang === "ko", f = ko ? FOUNDER.k : FOUNDER.e;
  const PR = ko ? [["기술은 운영을 위해 존재합니다", "새로운 기술 자체보다, 그 기술이 매일의 업무를 실제로 얼마나 바꾸는지를 기준으로 판단합니다."], ["지능은 검증될 때 쓸모가 있습니다", "AI가 ‘완료했다’고 말하는 것과 실제로 작동하는 것을 구분합니다. 실행하지 않은 검사는 미검증으로 남깁니다."], ["자동화에도 책임자가 있어야 합니다", "모든 자동화에는 멈추는 지점, 확인하는 사람, 되돌리는 방법이 정해져 있어야 합니다."], ["설계가 곧 실행의 구조입니다", "화면과 문장, 데이터 구조와 승인 절차까지 하나의 설계로 다룹니다. 잘 설계된 업무는 설명이 짧아집니다."]]
    : [["Technology serves operations", "We judge technology by how much it actually changes everyday work, not by how new it is."], ["Intelligence is useful once verified", "We separate an AI saying it is done from something that actually works. A check that has not run stays unverified."], ["Every automation needs an owner", "Each automation needs a point where it stops, a person who checks it and a way to roll it back."], ["Design is the structure of execution", "Screens and sentences, data structures and approval steps are treated as one design. Well-designed work needs less explaining."]];
  return layout({ lang, page: "about", title: ko ? "회사 소개" : "About",
    desc: ko ? "아뜰리에 AX는 2026년 서울에서 출범한 1인 AX 컨설팅 스튜디오입니다. 대표가 직접 업무를 진단하고 설계하고 구현합니다." : "Atelier AX is a one-person AX consulting studio founded in Seoul in 2026. The founder diagnoses, designs and builds the work in person.",
    body: `<section class="page-head"><div class="wrap"><p class="kicker">${ko ? "회사 소개" : "About"}</p><h1 class="display">${ko ? "복잡한 업무를, 더 명확하고 통제할 수 있는 시스템으로." : "Complex work, made clear and controllable."}</h1>
  <p class="lede">${ko ? "아뜰리에 AX는 2026년 서울에서 개인사업자로 출범한 1인 AX 컨설팅 스튜디오입니다. ‘아뜰리에’라는 이름처럼, 고객마다 다른 업무를 직접 들여다보고 그에 맞는 시스템을 정밀하게 만듭니다. 큰 조직을 흉내 내지 않고, 작은 스튜디오의 밀도와 실행력으로 일합니다." : "Atelier AX is a one-person AX consulting studio founded in Seoul in 2026 as a sole proprietorship. As the name suggests, we look closely at each client's work and build a system that fits it precisely — with the focus and execution of a small studio, not the imitation of a large firm."}</p></div></section>
<section class="sec white" aria-labelledby="h-f"><div class="wrap founder">
  <div class="l"><p class="kicker">${ko ? "대표" : "Founder"}</p><p class="big" id="h-f">${ko ? "기획한 사람이 만들고,<br>만든 사람이 설명합니다." : "The person who designs it<br>builds it — and explains it."}</p></div>
  <div class="r"><div class="profile"><div class="who"><span class="mono">${MARK("#eef2fb")}</span><div><b>${f.name}</b><span>${f.role}</span><span>${f.line}</span></div></div><dl class="facts">${f.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl></div></div>
</div></section>
<div class="wrap">
  <section class="detail" aria-labelledby="h-mission"><header><span class="num">${ko ? "미션" : "Mission"}</span><h2 class="h2" id="h-mission">${ko ? "복잡한 업무를 더 명확하고 통제 가능한 시스템으로 바꿉니다." : "Turn complex work into clearer, controllable systems."}</h2></header>
    <div class="content"><p class="body">${ko ? "업무가 복잡해지는 이유는 대개 일의 양보다 흐름이 보이지 않기 때문입니다. 흐름을 드러내고, 사람과 AI가 맡을 일을 나누고, 그 결과를 확인할 수 있게 만듭니다." : "Work usually becomes complex not because there is too much of it, but because its flow cannot be seen. We make the flow visible, divide it between people and AI, and make the results checkable."}</p></div></section>
  <section class="detail" aria-labelledby="h-vision"><header><span class="num">${ko ? "비전" : "Vision"}</span><h2 class="h2" id="h-vision">${ko ? "AI가 조직의 생산성과 의사결정에 꾸준히 기여하는 실행 환경." : "An environment where AI contributes lastingly to productivity and decisions."}</h2></header>
    <div class="content"><p class="body">${ko ? "한 번의 시연으로 끝나는 AI가 아니라, 매일의 업무 안에서 기록되고 검증되며 개선되는 AI를 목표로 합니다." : "Not AI that ends with a single demo, but AI that is recorded, verified and improved inside everyday work."}</p></div></section>
</div>
<section class="sec" aria-labelledby="h-pr"><div class="wrap">${head(ko ? "원칙" : "Principles", ko ? "일하는 방식을 정하는 네 가지 원칙" : "Four principles behind how we work", "h-pr")}
  <ol class="principles">${PR.map(([h, b], i) => `<li data-reveal><span class="num">0${i + 1}</span><h3 class="h3">${h}</h3><p>${b}</p></li>`).join("")}</ol></div></section>
<section class="sec white" aria-labelledby="h-biz"><div class="wrap split"><div style="grid-column:1/6"><p class="kicker">${ko ? "사업자 정보" : "Business information"}</p><h2 class="h2" id="h-biz">${ko ? "확인된 정보만 적습니다" : "Only confirmed information"}</h2></div>
  <dl class="facts" style="grid-column:7/13"><div><dt>${ko ? "상호" : "Name"}</dt><dd>${ORG.nameKo} (${ORG.nameEn})</dd></div><div><dt>${ko ? "형태" : "Type"}</dt><dd>${ko ? "개인사업자 · 2026년 사업자등록" : "Sole proprietorship · registered 2026"}</dd></div><div><dt>${ko ? "주요 사업" : "Business"}</dt><dd>${ko ? "경영컨설팅 · AI 전환(AX) · 프로세스 혁신(PI) · 업무 자동화 · AI 소프트웨어 개발" : "Management consulting · AI transformation (AX) · process innovation (PI) · workflow automation · AI software development"}</dd></div><div><dt>${ko ? "소재지" : "Location"}</dt><dd>${ko ? "서울" : "Seoul, Korea"}</dd></div><div><dt>${ko ? "브랜드 구분" : "Brand scope"}</dt><dd>${ko ? "이 사이트는 회사의 공식 사이트입니다. 대표의 개인 포트폴리오는 별도로 운영되며, 개인 프로젝트는 ‘작업’ 페이지에서 회사 실적과 구분해 표시합니다." : "This is the company's official site. The founder's personal portfolio is separate, and personal projects are labelled apart from company work on the Work page."}</dd></div></dl>
</div></section>` });
};

pages.insights = (lang) => {
  const ko = lang === "ko", posts = POSTS.filter((p) => p.lang === lang), topics = ko ? TOPICS.k : TOPICS.e;
  // 반대 언어판에 글이 없어 그 목록이 noindex 이면 hreflang 짝으로 걸지 않는다(색인되지 않는 대체 페이지는 무효).
  const other = lang === "ko" ? "en" : "ko", hasAltInsights = POSTS.some((p) => p.lang === other);
  return layout({ lang, page: "insights", title: ko ? "인사이트" : "Insights", noindex: posts.length === 0, hasAlt: hasAltInsights,
    extraLd: posts.length ? [blogLd(lang, posts)] : [],
    desc: ko ? "아뜰리에 AX의 인사이트 — AI 전환, 업무 혁신, 제품 엔지니어링에 관한 글." : "Insights from Atelier AX on AI transformation, process innovation and product engineering.",
    body: `<section class="page-head"><div class="wrap"><p class="kicker">${ko ? "인사이트" : "Insights"}</p><h1 class="display">${ko ? "현장에서 정리한 생각을 씁니다." : "Notes written from the work itself."}</h1>
  <p class="lede">${posts.length ? (ko ? `현장에서 정리한 글 ${posts.length}편을 실었습니다.` : `${posts.length} notes from the work.`) : ko ? "아직 발행한 글이 없습니다. 첫 글을 준비하고 있으며, 아래는 다룰 주제입니다." : "Nothing has been published yet. The first pieces are in preparation; these are the topics they will cover."}</p></div></section>
<section class="sec" style="padding-top:clamp(48px,6vw,80px)"><div class="wrap">
  ${posts.length ? `<ul class="topics">${posts.map((p) => `<li><span class="meta">${esc(p.date)} · ${esc(p.topic)}</span><h2 class="h3"><a href="${path(lang, "insights/" + p.slug)}">${esc(p.title)}</a></h2><p>${esc(p.summary)}</p></li>`).join("")}</ul>`
    : `<h2 class="h3" style="margin-bottom:18px">${ko ? "준비 중인 주제" : "Topics in preparation"}</h2><ul class="topics">${topics.map(([t, h, d]) => `<li data-reveal><span class="meta">${t}</span><h3 class="h3">${h}</h3><p>${d}</p></li>`).join("")}</ul>`}
</div></section>` });
};

// 인사이트 글 한 편 — 본문은 POSTS[].body(HTML). 영문판이 없으므로 언어 전환은 인사이트 목록으로 보낸다.
// 목록·글 페이지·sitemap lastmod 는 모두 POSTS 배열에서 파생된다 — 글을 추가하면 배열 한 곳만 고친다.
function postPage(p) {
  const lang = p.lang, ko = lang === "ko";
  return layout({ lang, page: `insights/${p.slug}`, altPath: "insights", hasAlt: false,
    title: p.title, desc: p.summary.slice(0, 150),
    ogType: "article", article: { date: p.date, author: PERSON.nameKo, section: p.topic },
    extraLd: [articleLd(p)],
    body: `<section class="page-head"><div class="wrap"><p class="kicker">${ko ? "인사이트" : "Insights"} · ${esc(p.topic)}</p><h1 class="display">${esc(p.title)}</h1>
  <p class="lede">${esc(p.subtitle)}</p><p class="meta">${esc(p.date)} · ${esc(p.author)}</p></div></section>
<section class="sec" style="padding-top:clamp(40px,5vw,64px)"><div class="wrap"><div class="prose">${p.body}</div>
  <p class="note">${esc(p.note)}</p><p class="note"><a href="${path(lang, "insights")}">${ko ? "← 인사이트 목록" : "← All insights"}</a></p></div></section>` });
}

pages.check = (lang) => {
  const ko = lang === "ko";
  return layout({ lang, page: "check", title: ko ? "AX 준비도 점검 — 2분" : "AX readiness check — 2 minutes",
    desc: ko ? "더 좋은 모델이 나오는 날, 우리 회사는 그 성능을 받을 수 있을까요? 질문 10개로 업무 지도·자료·확인·기록의 준비도를 재고, 2주 안에 할 일을 받아 봅니다. 응답은 전송되지 않습니다." : "When a better model arrives, can your company use it that day? Ten questions measure your map, data, checks and records, and return a two-week plan. Your answers are not sent.",
    body: `<section class="page-head"><div class="wrap"><p class="kicker">${ko ? "AX 준비도 점검" : "AX readiness check"}</p><h1 class="display">${ko ? "더 좋은 모델이 나오는 날,<br>우리 회사는 준비됐을까요?" : "When a better model arrives,<br>is your company ready for it?"}</h1>
  <p class="lede">${ko ? "모델은 계속 좋아집니다. 그 성능이 우리 일에 닿으려면 업무 지도, 자료, 확인, 기록이 먼저 있어야 합니다. 어디가 비어 있는지 지금 재 보세요." : "Models keep improving. For that to reach your work, you need a map, clean data, checks and records first. See where yours is missing."}</p></div></section>
<section class="sec ck-sec"><div class="wrap"><div class="ck" data-check><div class="ck-intro"><p class="meta">${ko ? `점검을 불러오는 중입니다. 계속 이 문구가 보이면 새로고침하거나 <a href="${path(lang, "contact")}">상담 페이지</a>로 문의해 주세요.` : `Loading the check. If this message stays, refresh the page or <a href="${path(lang, "contact")}">contact us</a>.`}</p></div><noscript><p>${ko ? "이 점검은 자바스크립트가 필요합니다. 상담 페이지로 문의해 주세요." : "This check needs JavaScript. Please use the contact page instead."}</p></noscript></div></div></section>
<script type="module" src="/assets/check.js?v=${V}"></script>` });
};

pages.contact = (lang) => {
  const ko = lang === "ko", faq = ko ? FAQ.k : FAQ.e;
  const svc = SERVICES.map((s) => [s.id, svcName(s, lang)]).concat([["unsure", ko ? "아직 모르겠음" : "Not sure yet"]]);
  const stages = ko ? [["explore", "알아보는 중"], ["defined", "해결할 과제가 정해짐"], ["budgeted", "예산·일정이 정해짐"], ["running", "이미 운영 중인 시스템 개선"]] : [["explore", "Exploring"], ["defined", "Problem defined"], ["budgeted", "Budget and timeline set"], ["running", "Improving a running system"]];
  return layout({ lang, page: "contact", title: ko ? "상담 신청" : "Contact",
    desc: ko ? "아뜰리에 AX에 AI 전환, 업무 자동화, AI 소프트웨어 개발 상담을 신청하세요. 정리된 기획서가 없어도 됩니다." : "Contact Atelier AX about AI transformation, workflow automation or AI software development. No formal brief needed.",
    body: `<section class="page-head"><div class="wrap"><p class="kicker">${ko ? "상담 신청" : "Contact"}</p><h1 class="display">${ko ? "바꾸고 싶은 업무를 알려 주세요." : "Tell us about the work you want to change."}</h1>
  <p class="lede">${ko ? "정리된 기획서가 없어도 괜찮습니다. 지금 어떻게 일하고 있는지, 무엇이 불편한지만 적어 주시면 내용을 확인한 뒤 대표가 직접 회신드립니다." : "No formal brief is needed. Tell us how the work is done today and what gets in the way; the founder will reply personally once it has been read."}</p></div></section>
<section class="sec" style="padding-top:clamp(48px,6vw,80px)"><div class="wrap split">
  <form class="form cform" id="contact" novalidate data-lang="${lang}">
    <div class="field"><label for="f-name">${ko ? "성명" : "Name"}</label><input id="f-name" name="name" autocomplete="name" required maxlength="60"><p class="err" id="e-name"></p></div>
    <div class="field"><label for="f-company">${ko ? "소속 또는 기업명" : "Organisation"}<span class="opt">${ko ? "선택" : "optional"}</span></label><input id="f-company" name="company" autocomplete="organization" maxlength="100"></div>
    <div class="field full"><label for="f-email">${ko ? "업무용 이메일" : "Work email"}</label><input id="f-email" name="email" type="email" autocomplete="email" required maxlength="200" inputmode="email"><p class="err" id="e-email"></p></div>
    <fieldset class="field full"><legend>${ko ? "관심 서비스" : "Service of interest"}</legend><div class="chips">${svc.map(([v, n], i) => `<label><input type="radio" name="service" value="${v}"${i === svc.length - 1 ? " checked" : ""}>${n}</label>`).join("")}</div></fieldset>
    <div class="field full"><label for="f-message">${ko ? "해결하고 싶은 문제" : "What you want to solve"}</label><textarea id="f-message" name="message" required minlength="10" maxlength="4000" placeholder="${ko ? "예: 매주 지점별 자료를 손으로 모아 보고서를 만듭니다. 이 과정을 줄이고 싶습니다." : "e.g. Every week we compile branch data by hand into a report and would like to cut that down."}"></textarea><p class="err" id="e-message"></p></div>
    <div class="field full"><label for="f-stage">${ko ? "예상 프로젝트 단계" : "Project stage"}</label><select id="f-stage" name="stage">${stages.map(([v, n]) => `<option value="${v}">${n}</option>`).join("")}</select></div>
    <div class="hp" aria-hidden="true"><label for="f-website">Website</label><input id="f-website" name="website" tabindex="-1" autocomplete="off"></div>
    <div class="consent-box"><p><b>${ko ? "개인정보 수집·이용 안내" : "Personal data notice"}</b></p><p>${ko ? "수집 항목: 성명, 소속(선택), 업무용 이메일, 문의 내용 · 목적: 문의 확인과 회신 · 보유 기간: 문의 처리 완료 후 1년, 이후 파기. 동의하지 않으실 수 있으나 이 경우 양식으로 문의를 받을 수 없습니다." : "Collected: name, organisation (optional), work email, your message · Purpose: reviewing and replying to your enquiry · Retention: one year after the enquiry is closed, then deleted. You may decline, but the form cannot be sent without consent."} <a href="${path(lang, "privacy")}">${ko ? "개인정보처리방침" : "Privacy policy"}</a></p></div>
    <label class="consent"><input type="checkbox" name="consent" id="f-consent" required><span>${ko ? "위 개인정보 수집·이용에 동의합니다." : "I agree to the collection and use of my personal data as described."}</span></label><p class="err" id="e-consent" style="grid-column:1/-1;margin-top:-14px"></p>
    <div class="submit-row"><button class="btn" type="submit" id="f-submit">${ko ? "문의 보내기" : "Send enquiry"} ${ARR}</button><p class="result" id="f-result" role="status" aria-live="polite"></p></div>
  </form>
  <aside class="cside"><dl class="facts"><div><dt>${ko ? "이메일" : "Email"}</dt><dd><a href="mailto:${ORG.email}">${ORG.email}</a></dd></div><div><dt>${ko ? "회신" : "Reply"}</dt><dd>${ko ? "내용을 확인한 뒤 남겨 주신 이메일로 대표가 직접 회신드립니다." : "The founder replies personally to the email you provide."}</dd></div><div><dt>${ko ? "언어" : "Languages"}</dt><dd>${ko ? "한국어, 영어" : "Korean, English"}</dd></div><div><dt>${ko ? "소재지" : "Location"}</dt><dd>${ko ? "서울" : "Seoul, Korea"}</dd></div></dl>
    <p class="note">${ko ? "기밀 자료나 고객 개인정보는 첫 문의에 포함하지 마세요." : "Please keep confidential documents and customers' personal data out of a first enquiry."}</p></aside>
</div></section>
<section class="sec white" aria-labelledby="h-faq"><div class="wrap split"><div style="grid-column:1/5"><p class="kicker">FAQ</p><h2 class="h2" id="h-faq">${ko ? "상담 전에 자주 묻는 것" : "Before we talk"}</h2></div>
  <div class="faq" style="grid-column:6/13">${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></div></section>` });
};

pages.privacy = (lang) => {
  const ko = lang === "ko";
  const body = ko ? `
<h2>1. 수집하는 개인정보와 목적</h2><p>아뜰리에 AX(이하 ‘회사’)는 상담 문의 양식을 통해 다음 정보를 수집합니다.</p>
<table><tr><th>항목</th><td>성명, 업무용 이메일, 문의 내용(필수) · 소속 또는 기업명, 관심 서비스, 프로젝트 단계(선택)</td></tr><tr><th>목적</th><td>문의 내용 확인, 회신, 상담 진행</td></tr><tr><th>보유 기간</th><td>문의 처리 완료 후 1년. 기간이 지나면 지체 없이 파기합니다. 법령에서 보존을 요구하는 경우 그 기간 동안 보관합니다.</td></tr></table>
<p>회원가입, 결제, 광고 목적의 정보 수집은 하지 않습니다.</p>
<h2>2. 자동으로 수집되는 정보</h2><p>이 사이트는 방문자 분석 도구나 광고 쿠키를 쓰지 않습니다. Studio Demo의 시연 기록과 화면 설정은 방문자의 브라우저 저장소(localStorage)에만 저장되며 회사 서버로 전송되지 않습니다. 호스팅 서비스는 보안과 운영을 위해 접속 기록(IP 주소, 요청 시각 등)을 일시적으로 처리할 수 있습니다.</p>
<h2>3. 처리 위탁과 국외 이전</h2><table><tr><th>Vercel Inc. (미국)</th><td>웹사이트 호스팅과 문의 양식 서버 처리. 문의 정보가 처리 과정에서 미국 소재 서버를 거칠 수 있습니다.</td></tr><tr><th>Supabase Inc. (미국)</th><td>문의 정보 저장. 데이터는 서울 리전(ap-northeast-2)에 보관합니다.</td></tr></table>
<p>회사는 위 목적 외로 개인정보를 제3자에게 제공하지 않습니다.</p>
<h2>4. 정보주체의 권리</h2><p>언제든지 자신의 개인정보 열람, 정정, 삭제, 처리 정지를 요청할 수 있습니다. 문의 양식에 요청 내용을 적어 보내 주시면 본인 확인 후 지체 없이 처리합니다.</p>
<h2>5. 안전성 확보 조치</h2><p>문의 정보는 공개 접근이 차단된 저장소에 보관하고, 접근 권한을 최소한으로 제한합니다. 전송 구간은 HTTPS로 암호화됩니다.</p>
<h2>6. 개인정보 보호책임자</h2><p>아뜰리에 AX 대표 · 연락: 이 사이트의 <a href="/contact/">문의 양식</a></p>
<h2>7. 시행일</h2><p>이 방침은 2026년 11월 6일부터 적용합니다. 변경할 경우 이 페이지에 게시합니다.</p>` : `
<h2>1. Data we collect and why</h2><p>Atelier AX (“we”) collects the following through the contact form.</p>
<table><tr><th>Items</th><td>Name, work email and message (required) · organisation, service of interest and project stage (optional)</td></tr><tr><th>Purpose</th><td>Reviewing and replying to enquiries and holding consultations</td></tr><tr><th>Retention</th><td>One year after the enquiry is closed, then deleted without delay, unless a law requires longer retention.</td></tr></table>
<p>We do not collect data for accounts, payments or advertising.</p>
<h2>2. Information collected automatically</h2><p>This site uses no analytics or advertising cookies. Studio Demo records and display settings are stored only in your browser (localStorage) and are not sent to us. Our hosting provider may briefly process access logs (such as IP address and request time) for security and operation.</p>
<h2>3. Processors and international transfer</h2><table><tr><th>Vercel Inc. (USA)</th><td>Website hosting and server-side handling of the contact form; enquiry data may pass through servers in the United States.</td></tr><tr><th>Supabase Inc. (USA)</th><td>Storage of enquiries, kept in the Seoul region (ap-northeast-2).</td></tr></table>
<p>We do not provide personal data to third parties for any other purpose.</p>
<h2>4. Your rights</h2><p>You may ask to access, correct or delete your data, or to stop its processing, at any time. Send your request through the contact form and we will act on it promptly after verifying your identity.</p>
<h2>5. Security</h2><p>Enquiries are stored where public access is blocked, with access limited to the minimum. Data in transit is encrypted with HTTPS.</p>
<h2>6. Data protection officer</h2><p>The owner of Atelier AX · Contact: the <a href="/en/contact/">contact form</a> on this site</p>
<h2>7. Effective date</h2><p>This policy applies from 6 November 2026. Changes will be posted on this page.</p>`;
  return layout({ lang, page: "privacy", title: ko ? "개인정보처리방침" : "Privacy policy", desc: ko ? "아뜰리에 AX가 상담 문의로 수집하는 개인정보의 항목, 목적, 보유 기간, 처리 위탁과 정보주체의 권리." : "What personal data Atelier AX collects through enquiries, why, for how long, who processes it, and your rights.",
    body: `<section class="page-head"><div class="wrap"><p class="kicker">${ko ? "안내" : "Legal"}</p><h1 class="display">${ko ? "개인정보처리방침" : "Privacy policy"}</h1></div></section><section class="sec" style="padding-top:clamp(48px,6vw,80px)"><div class="wrap"><div class="prose">${body}</div></div></section>` });
};

const nf = layout({ lang: "ko", page: "", title: "페이지를 찾을 수 없습니다 — 아뜰리에 AX", desc: "요청한 페이지를 찾을 수 없습니다.", noindex: true,
  body: `<section class="page-head nf"><div class="wrap"><p class="kicker">404</p><h1 class="display">찾는 페이지가 없습니다.</h1><p class="lede">주소가 바뀌었거나 삭제된 페이지입니다. <span lang="en">The page you requested does not exist.</span></p><div class="ctas"><a class="btn" href="/">홈으로 ${ARR}</a><a class="btn ghost" href="/en/" lang="en">English home</a></div></div></section>` });

// ── 쓰기 ──
const out = (rel, data) => { const f = join(ROOT, rel); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, data); return rel; };
const written = [];
for (const lang of ["ko", "en"]) for (const [name, fn] of Object.entries(pages)) {
  const p = name === "home" ? "" : name;
  written.push(out((lang === "en" ? "en/" : "") + (p ? `${p}/` : "") + "index.html", fn(lang)));
}
written.push(out("404.html", nf));
for (const post of POSTS) written.push(out(`${post.lang === "en" ? "en/" : ""}insights/${post.slug}/index.html`, postPage(post)));
written.push(out("assets/site.css", "/* fonts: Pretendard Variable · JetBrains Mono (Latin) — files under /_next/static/media */\n" + readFileSync(join(HERE, "fonts.css.part"), "utf8") + "\n" + readFileSync(join(HERE, "style.css"), "utf8")));
const urls = ["", "services", "check", "pr", "work", "lab", "about", "contact", "privacy"];
const hasPosts = { ko: POSTS.some((p) => p.lang === "ko"), en: POSTS.some((p) => p.lang === "en") };
const pair = (u, l) => `<url><loc>${ORG.url + path(l, u)}</loc><xhtml:link rel="alternate" hreflang="${l}" href="${ORG.url + path(l, u)}"/></url>`;
const smEntries = urls.flatMap((u) => [pair(u, "ko"), pair(u, "en")])
  .concat(["ko", "en"].filter((l) => hasPosts[l]).map((l) => pair("insights", l)))
  .concat(POSTS.map((p) => `<url><loc>${ORG.url + path(p.lang, "insights/" + p.slug)}</loc><lastmod>${p.date}</lastmod></url>`));
written.push(out("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${smEntries.join("\n")}
</urlset>
`));
written.push(out("robots.txt", `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /studio/\nDisallow: /console/\n\n# AI 검색·답변 엔진 — 공개 페이지만 허용\nUser-agent: GPTBot\nUser-agent: OAI-SearchBot\nUser-agent: ChatGPT-User\nUser-agent: PerplexityBot\nUser-agent: ClaudeBot\nAllow: /\nDisallow: /api/\n\nSitemap: ${ORG.url}/sitemap.xml\n`));
if (process.argv.includes("--list")) console.log(written.join("\n"));
export { pages, written };
