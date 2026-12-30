// Atelier AX — 기업 사이트 문안(ko/en). 확인된 사실만 쓴다: 실적·고객·인원·가격·자격·수상은 넣지 않는다.

export const ORG = { nameKo: "아뜰리에 AX", nameEn: "Atelier AX", city: { ko: "서울", en: "Seoul" }, founded: 2026, email: "yubin120866@gmail.com", url: "https://atelier-ax.vercel.app" };

export const SERVICES = [
  { id: "strategy", ko: { name: "AX 전략·업무 진단", en: "AX Strategy & Process Intelligence" }, en: { name: "AX Strategy & Process Intelligence" },
    k: {
      short: "어디부터 AI를 적용해야 하는지, 근거를 갖고 정합니다.",
      problem: "AI를 도입해야 한다는 압박은 있지만, 어느 업무부터 바꿔야 효과가 나는지 판단할 근거가 없습니다.",
      work: ["담당자 인터뷰와 문서·데이터 흐름 조사", "업무를 반복·판단·승인 단계로 분해", "자동화 가능성과 위험도 평가", "우선순위와 단계별 전환 로드맵 수립"],
      out: ["현재·목표 업무 지도", "자동화 후보 목록과 평가표", "단계별 전환 로드맵", "첫 과제 정의서"],
      cases: ["검토 문서가 많은 팀의 업무 분해와 병목 식별", "주기적 보고 업무의 자동화 범위 산정"],
      start: "담당자 한두 분과 나누는 첫 대화에서 진단 범위를 정합니다." },
    e: {
      short: "Decide where AI should go first — with evidence, not hype.",
      problem: "There is pressure to adopt AI, but no basis for deciding which work to change first or what will actually pay off.",
      work: ["Interviews and a survey of document and data flows", "Breaking work into repeatable, judgement and approval steps", "Assessing automation potential and risk", "A prioritised, phased transformation roadmap"],
      out: ["Current and target process maps", "Automation candidates with an assessment matrix", "Phased roadmap", "A definition of the first project"],
      cases: ["Mapping a review-heavy team to find its bottlenecks", "Scoping automation for recurring reporting work"],
      start: "A first conversation with one or two people who own the work sets the scope." } },
  { id: "automation", ko: { name: "AI 워크플로 자동화" }, en: { name: "AI Workflow Automation" },
    k: {
      short: "반복되는 정리·전달·입력을, 기록이 남는 자동화로 바꿉니다.",
      problem: "같은 취합·정리·전달을 매주 사람이 반복하고, 시스템 사이의 데이터는 손으로 옮겨집니다.",
      work: ["반복 업무 자동화와 시스템 간 데이터 연결", "n8n 등 워크플로 도구 기반 구현", "AI 에이전트의 역할 분담과 사람의 승인 단계 설계", "실패 알림과 재시도 규칙"],
      out: ["운영 중인 워크플로", "실행 기록과 실패 알림", "운영·변경 매뉴얼"],
      cases: ["지점별 매출 자료 취합과 주간 보고 발송", "공고·문서 수집 후 요약·분류"],
      start: "지금 손으로 하는 한 가지 업무를 함께 따라가며 자동화 범위를 정합니다." },
    e: {
      short: "Turn repetitive collecting, formatting and hand-offs into automation that leaves a record.",
      problem: "The same gathering, tidying and forwarding is repeated by hand every week, and data moves between systems by copy and paste.",
      work: ["Automating repetitive work and connecting systems", "Implementation on workflow tools such as n8n", "Dividing roles between AI agents and placing human approval steps", "Failure alerts and retry rules"],
      out: ["A workflow running in production", "Run history and failure alerts", "An operating and change manual"],
      cases: ["Collecting branch sales data and sending a weekly report", "Gathering notices and documents, then summarising and classifying them"],
      start: "We walk through one task you currently do by hand and scope the automation from there." } },
  { id: "engineering", ko: { name: "AI 제품·소프트웨어 개발" }, en: { name: "Intelligent Product Engineering" },
    k: {
      short: "업무에 맞는 도구가 없을 때, 직접 만들어 운영까지 넘깁니다.",
      problem: "기성 도구는 우리 업무 방식과 맞지 않고, 내부에는 이를 만들 개발 인력이 없습니다.",
      work: ["AI 기능을 포함한 제품 시제품", "사내 전용 웹 애플리케이션", "데이터 수집·정리 파이프라인", "운영 대시보드 설계와 개발"],
      out: ["배포된 애플리케이션과 소스 코드", "자동 테스트", "운영·인수인계 문서"],
      cases: ["공공 데이터를 모아 조건별 후보로 정리하는 서비스", "흩어진 이슈와 지표를 한 화면에 모으는 대시보드"],
      start: "해결하려는 업무와 사용자를 정리한 뒤, 가장 작은 작동 판부터 만듭니다." },
    e: {
      short: "When no tool fits the way you work, we build one and hand it over ready to run.",
      problem: "Off-the-shelf tools do not fit how the work is done, and there is no in-house team to build an alternative.",
      work: ["Prototypes of AI-enabled products", "Internal web applications", "Data collection and preparation pipelines", "Operational dashboards"],
      out: ["A deployed application with its source code", "Automated tests", "Operating and hand-over documentation"],
      cases: ["A service that gathers public data and turns it into candidates by criteria", "A dashboard that brings scattered issues and indicators onto one screen"],
      start: "We define the work and its users, then build the smallest version that actually runs." } },
  { id: "governance", ko: { name: "AI 거버넌스·운영 신뢰성" }, en: { name: "AI Governance & Operational Reliability" },
    k: {
      short: "AI가 한 일을 누가 확인했는지, 어디서 멈추는지 정해 둡니다.",
      problem: "AI가 만든 결과를 누가 확인했는지, 문제가 생기면 어디서 멈추고 되돌리는지가 정해져 있지 않습니다.",
      work: ["실행 추적과 기록 구조", "사람이 승인해야 하는 지점 설계", "결과 검증 절차와 품질 기준", "오류 대응·되돌리기, 권한과 비밀정보 분리"],
      out: ["승인·검증 정책", "실행 기록 구조", "운영 점검표", "관제 화면"],
      cases: ["외부 공개 전 사람의 승인을 거치는 관문", "AI의 판정과 실제 검사를 구분해 표시하는 결과표"],
      start: "이미 쓰고 있는 AI·자동화를 함께 점검하는 것부터 시작할 수 있습니다." },
    e: {
      short: "Decide who checks what AI has done, and where it must stop.",
      problem: "No one has defined who verified an AI-generated result, or where the process stops and rolls back when something goes wrong.",
      work: ["Execution tracing and record structure", "Designing the points where a person must approve", "Verification procedures and quality criteria", "Error handling and rollback; separating permissions and secrets"],
      out: ["Approval and verification policy", "Execution record structure", "Operating checklist", "A monitoring view"],
      cases: ["A gate that requires human approval before anything is published", "A results table that separates AI judgement from executed checks"],
      start: "We can begin by reviewing the AI and automation you already run." } },
  { id: "pr", pilot: true, ko: { name: "AI PR 스튜디오" }, en: { name: "AI PR Studio" },
    k: {
      short: "회사의 상황·포지션·결에 맞춰 매체별 PR을 설계하고, 에이전트로 운영까지 자동화합니다.",
      problem: "알릴 소식은 있는데 매체마다 무엇을 어떤 말투로 올려야 할지 정해져 있지 않고, 꾸준히 발행할 사람과 시간이 없습니다.",
      work: ["상황·포지션·결 진단과 브랜드 보이스 가이드 작성", "매체별 역할 설계(인스타그램·링크드인·블로그·쇼츠·보도자료·뉴스레터 중 2~3개부터)", "소재 수집·기획·작성·검수 에이전트 구축", "사람 승인 단계와 발행·성과 기록"],
      out: ["브랜드 보이스 가이드", "매체별 콘텐츠 운영 계획", "운영 중인 PR 에이전트 파이프라인", "주간 성과 리포트"],
      cases: ["대표 인터뷰 한 번을 링크드인 글·블로그 글·뉴스레터로 전개", "제품 업데이트를 쇼츠 대본과 보도자료 초안으로 동시 작성"],
      start: "파일럿 고객을 모집하고 있습니다. 지금 운영 중인 채널과 알리고 싶은 소식부터 함께 봅니다." },
    e: {
      short: "Media-specific PR shaped to your situation, position and voice, run by agents end to end.",
      problem: "You have news to share, but no agreed voice or plan for each channel, and no one with the time to publish consistently.",
      work: ["Diagnosis of situation, position and voice, written up as a brand voice guide", "Channel roles across Instagram, LinkedIn, blog, Shorts, press and newsletter, starting with two or three", "Agents for sourcing, planning, writing and review", "A human approval step and a record of every publication and result"],
      out: ["Brand voice guide", "Channel content plan", "A PR agent pipeline in operation", "Weekly performance report"],
      cases: ["Turning one founder interview into a LinkedIn post, a blog article and a newsletter", "Writing Shorts scripts and a press release draft from one product update"],
      start: "We are recruiting pilot clients. We begin with the channels you run today and the news you want to share." } },
];

export const METHOD = [
  { k: ["발견", "Discover"], e: ["Discover", "Discover"], kt: "업무가 실제로 어떻게 흘러가는지 봅니다. 문서, 데이터, 사람 사이의 인계를 따라갑니다.", et: "See how the work really flows — following documents, data and hand-offs between people.", ko: "업무 지도 · 병목 목록", eo: "Process map · bottlenecks" },
  { k: ["설계", "Architect"], e: ["Architect", "Architect"], kt: "AI와 사람의 경계를 정합니다. 무엇을 자동화하고, 어디서 사람이 판단하고 승인하는지.", et: "Draw the line between AI and people: what is automated, and where a person judges and approves.", ko: "시스템 설계 · 승인 지점", eo: "System design · approval points" },
  { k: ["구현", "Engineer"], e: ["Engineer", "Engineer"], kt: "작동하는 소프트웨어와 워크플로로 만듭니다. 기능마다 완료 기준과 테스트가 있습니다.", et: "Build working software and workflows, each feature with its own acceptance criteria and tests.", ko: "애플리케이션 · 워크플로", eo: "Applications · workflows" },
  { k: ["운영", "Govern"], e: ["Govern", "Govern"], kt: "운영 중에도 확인할 수 있게 합니다. 실행 기록, 검증, 실패 알림, 되돌리기.", et: "Keep it verifiable in operation: run history, checks, failure alerts and rollback.", ko: "실행 기록 · 점검표", eo: "Run history · checklist" },
];

// 상태: live(공개·작동) · proto(시제품) · concept(기획) · conf(비공개)
export const WORK = [
  { id: "studio", status: "live", href: "/studio/", ko: { name: "Atelier AX Studio", kind: "자사 시연 제품", desc: "AI 에이전트들이 아이디어를 기획·설계·제작·검증·검토·공개의 6단계로 처리하는 과정을 직접 조작해 보는 시연입니다. 승인 관문, 검사 기록, 실시간 작업 모델하우스를 포함합니다.", stack: "정적 ES 모듈 · Vercel 서버 함수 · 이벤트 브리지", status: "공개 시연", link: "시연 열기" },
    en: { name: "Atelier AX Studio", kind: "Company demo product", desc: "An interactive demonstration in which AI agents take an idea through six stages — planning, design, build, verification, review and release — with approval gates, verification records and a live simulation of agent work.", stack: "Static ES modules · Vercel functions · event bridge", status: "Live demo", link: "Open demo" } },
  { id: "gukjeong", status: "live", href: "https://gukjeong-hannune.vercel.app", ext: true, ko: { name: "국정 한눈에", kind: "대표 개인 프로젝트", desc: "공개 뉴스와 지표를 모아 국정 이슈를 한 화면에 정리하는 서비스입니다. 사실·기전·합의·시나리오·전망·검증 순서로 근거를 쌓는 전망 모듈을 개발하고 있습니다.", stack: "정적 프론트엔드 · 서버리스 함수 · 공개 RSS", status: "공개 운영", link: "사이트 열기" },
    en: { name: "Gukjeong at a Glance", kind: "Founder's personal project", desc: "A service that gathers public news and indicators to present national policy issues on one screen, now adding an outlook module that builds from facts to mechanisms, consensus, scenarios, forecasts and verification.", stack: "Static front end · serverless functions · public RSS", status: "Live", link: "Open site" } },
  { id: "zipcatch", status: "proto", href: "https://zipcatch.vercel.app", ext: true, alt: { href: "https://seonbom.com/b/jipcatch-ohwef?f=share", ko: "선봄 AI 박람회 부스 · 12/21까지 투표", en: "Seonbom AI Expo booth · vote until 21 Dec" }, ko: { name: "집캐치 ZipCatch", kind: "대표 개인 프로젝트", desc: "청약·공공임대 공고를 찾는 사람을 위해, 조건을 한 번 입력하면 지원 가능한 후보를 정리하고 관심 공고와 일정을 이어서 관리하게 하는 서비스입니다.", stack: "Next.js · Supabase · 공공데이터 API", status: "시제품", link: "사이트 열기" },
    en: { name: "ZipCatch", kind: "Founder's personal project", desc: "For people looking for public housing subscriptions and rentals: enter your conditions once, see the notices you can apply for, and keep track of saved notices and dates.", stack: "Next.js · Supabase · public data APIs", status: "Prototype", link: "Open site" } },
  { id: "legal", status: "conf", ko: { name: "법조시장 한눈에", kind: "비공개 작업", desc: "법조 시장 정보를 한 화면에 모으는 대시보드입니다. 공개 범위가 확인되지 않아 화면과 세부 내용은 싣지 않습니다.", stack: "", status: "비공개" },
    en: { name: "Legal Market at a Glance", kind: "Confidential work", desc: "A dashboard that brings legal-market information onto one screen. Screens and details are withheld because the scope of disclosure has not been confirmed.", stack: "", status: "Confidential" } },
];

// ── v2 홈 구성 요소 ──
// 업무의 흔한 비효율 — 아이콘은 build.mjs 의 ICON 키
export const PAINS = [
  { icon: "gather", k: ["반복되는 자료 취합", "매주 같은 자료를 여러 곳에 요청하고, 받은 파일을 하나로 붙입니다."], e: ["Repetitive data gathering", "The same figures are requested from several places every week and pasted together by hand."] },
  { icon: "doc", k: ["손으로 하는 문서 정리", "받은 문서를 읽고, 분류하고, 다른 양식에 옮겨 적는 일이 사람 몫입니다."], e: ["Manual document handling", "Reading, classifying and re-keying incoming documents is still someone's job."] },
  { icon: "split", k: ["끊긴 정보 흐름", "부서와 시스템 사이의 정보가 메일과 메신저로만 오가고, 최신본이 어디 있는지 모릅니다."], e: ["Broken information flow", "Information moves between teams and systems only by email and chat, and no one is sure which version is current."] },
  { icon: "check", k: ["검증하기 어려운 AI 결과", "AI가 만든 결과가 맞는지, 누가 확인했는지 기록이 남지 않습니다."], e: ["AI output no one can verify", "There is no record of whether an AI result was right or who checked it."] },
  { icon: "gear", k: ["관리되지 않는 자동화", "한번 만든 자동화가 실패해도 모르고, 만든 사람이 없으면 고칠 수 없습니다."], e: ["Automation no one maintains", "When an automation fails no one notices, and without its author no one can fix it."] },
];

// 기존 방식 vs 재설계 — 예시 시나리오(실적 아님)
export const BA = {
  k: { title: "예시 · 주간 실적 보고", before: "지금의 방식", after: "재설계 후",
    b: [["person", "자료 요청", "담당자가 지점마다 메일로 자료를 요청합니다."], ["person", "회신 대기", "답이 늦은 곳에 다시 연락합니다."], ["person", "복사·붙여넣기", "받은 엑셀을 하나의 표로 합칩니다."], ["person", "수치 확인", "빠진 값과 이상한 숫자를 눈으로 찾습니다."], ["person", "보고서 작성", "표를 보고 요약을 씁니다."], ["person", "메일 발송", "완성본을 정해진 사람에게 보냅니다."]],
    a: [["auto", "자동 수집", "정해진 시각에 각 지점 자료를 모읍니다."], ["auto", "형식 통일", "양식을 맞추고 누락을 표시합니다."], ["ai", "AI 요약", "변동과 이상치를 정리한 초안을 씁니다."], ["gate", "담당자 승인", "사람은 판단이 필요한 부분만 확인합니다."], ["auto", "보고·발송", "승인된 보고서를 만들어 보냅니다."], ["auto", "기록·알림", "모든 실행을 남기고 실패하면 알립니다."]],
    who: { person: "사람", ai: "AI", auto: "자동", gate: "사람 승인" },
    sumB: [["사람이 하는 단계", "6"], ["실행 기록", "없음"]], sumA: [["사람이 하는 단계", "1 · 판단만"], ["실행 기록", "모든 단계"]],
    note: "설명을 위한 예시입니다. 실제 설계는 업무와 기존 시스템에 따라 달라지며, 효과를 수치로 약속하지 않습니다." },
  e: { title: "Example · weekly performance report", before: "Today", after: "Redesigned",
    b: [["person", "Request data", "Someone emails every branch for figures."], ["person", "Chase replies", "Late replies get a second reminder."], ["person", "Copy & paste", "Spreadsheets are merged into one table."], ["person", "Check numbers", "Missing values and outliers are found by eye."], ["person", "Write report", "A summary is written from the table."], ["person", "Send", "The final version is emailed out."]],
    a: [["auto", "Collect", "Branch data is gathered at a set time."], ["auto", "Normalise", "Formats are aligned and gaps flagged."], ["ai", "AI draft", "Changes and outliers are summarised in a draft."], ["gate", "Approve", "A person checks only what needs judgement."], ["auto", "Report & send", "The approved report is generated and sent."], ["auto", "Log & alert", "Every run is recorded; failures raise an alert."]],
    who: { person: "Person", ai: "AI", auto: "Automated", gate: "Human approval" },
    sumB: [["Steps done by people", "6"], ["Run history", "None"]], sumA: [["Steps done by people", "1 · judgement only"], ["Run history", "Every step"]],
    note: "An illustrative example. Real designs depend on the work and the systems in place, and we do not promise results in numbers." },
};

// 1인 스튜디오가 일하는 방식 — 비교 우위 주장(가격·성과) 없이
export const DIFF = [
  { k: ["대표가 직접 듣고, 직접 설계합니다", "첫 상담부터 구현과 인수인계까지 같은 사람이 맡습니다. 전달 과정에서 요구가 바뀌지 않습니다."], e: ["The founder listens and designs, in person", "The same person handles everything from the first conversation to build and hand-over, so nothing is lost in translation."] },
  { k: ["판단이 빠릅니다", "내부 결재 단계가 없어 범위 조정과 기술 선택이 대화 안에서 정해집니다."], e: ["Decisions are quick", "With no internal sign-off chain, scope and technology choices are settled within the conversation."] },
  { k: ["전략과 구현이 끊기지 않습니다", "진단 보고서로 끝내지 않고, 그 설계를 실제로 작동하는 시스템으로 만듭니다."], e: ["Strategy and build stay connected", "The work does not stop at a diagnostic report; the design becomes a system that runs."] },
  { k: ["업무에 맞춰 기술을 고릅니다", "특정 도구를 팔지 않습니다. 기존 시스템과 예산, 운영할 사람에 맞는 방식을 택합니다."], e: ["Technology chosen to fit the work", "We do not resell a particular tool; we choose what fits your systems, budget and the people who will run it."] },
  { k: ["단계마다 산출물이 남습니다", "업무 지도, 설계서, 작동하는 결과물, 운영 기록. 다음 단계로 갈지는 그 산출물을 보고 정합니다."], e: ["Every stage leaves a deliverable", "Process maps, designs, working software and run records — each next step is decided on what you can see."] },
  { k: ["작은 과제에서 시작할 수 있습니다", "처음부터 큰 계약을 맺기보다, 검증할 수 있는 한 가지 업무로 시작합니다."], e: ["You can start small", "Rather than a large contract up front, we can begin with one piece of work that can be verified."] },
];

export const INDUSTRIES = [
  { k: ["법률", "양이 많고 정확성이 중요한 문서와 절차를 다루는 업무.", ["판례·문서 검색", "검토 보조 흐름", "사건 일정 관리"]], e: ["Legal", "Work with large volumes of precise documents and procedure.", ["Case-law & document search", "Review-support workflows", "Matter scheduling"]] },
  { k: ["부동산·프롭테크", "흩어진 공공 데이터와 공고를 모으고 조건에 맞게 정리하는 업무.", ["공고·실거래 수집", "조건별 후보 정리", "일정·알림"]], e: ["Real estate & proptech", "Gathering scattered public data and notices and sorting them by criteria.", ["Notice & transaction collection", "Candidates by criteria", "Dates & alerts"]] },
  { k: ["금융·전문서비스", "자료 취합과 보고, 검토·승인 기록이 반복되는 업무.", ["보고 자료 취합", "문의 분류", "검토·승인 기록"]], e: ["Finance & professional services", "Recurring gathering, reporting and review records.", ["Report data gathering", "Enquiry triage", "Review & approval logs"]] },
  { k: ["공공행정·정책", "공개 자료를 지속적으로 살피고 근거를 정리하는 업무.", ["공개 자료 모니터링", "이슈 정리", "근거 관리"]], e: ["Public administration & policy", "Continuously tracking public sources and organising evidence.", ["Public-source monitoring", "Issue briefs", "Evidence management"]] },
  { k: ["일반 기업의 반복 업무", "부서마다 매주, 매달 되풀이되는 정리와 전달.", ["주간 보고 자동화", "데이터 정리", "시스템 간 연결"]], e: ["Recurring work in any company", "The tidying and hand-offs every team repeats weekly and monthly.", ["Weekly report automation", "Data cleaning", "Connecting systems"]] },
];

// 대표 — 사용자가 확인해 준 사실만. 이름·학력·자격은 확인 전이라 쓰지 않는다.
export const FOUNDER = {
  k: { name: "김유빈 (Yubin Kim)", role: "아뜰리에 AX 대표", line: "업무 진단 · 시스템 설계 · 개발 · 운영 인수인계",
    facts: [["직접 하는 일", "업무 진단부터 설계, 개발, 운영 인수인계까지 직접 수행합니다."], ["실무 배경", "법무법인에서 법률 실무 환경을 경험했습니다. 대표 개인의 경력이며, 그 법무법인은 아뜰리에 AX의 고객이나 협력 기관이 아닙니다."], ["공개 작업", "Atelier AX Studio · 국정 한눈에 · 집캐치"], ["관심 분야", "법률·부동산 업무의 AI 전환, 공공데이터 활용, AI 결과의 검증과 승인 구조"]] },
  e: { name: "Yubin Kim (김유빈)", role: "Founder, Atelier AX", line: "Diagnosis · system design · engineering · hand-over",
    facts: [["Does personally", "Everything from process diagnosis to design, engineering and operational hand-over."], ["Background", "Experience of legal practice at a Korean law firm — the founder's own career; the firm is not a client or partner of Atelier AX."], ["Public work", "Atelier AX Studio · Gukjeong at a Glance · ZipCatch"], ["Interests", "AI transformation in legal and real-estate work, public data, and verification and approval structures for AI"]] },
};

export const FAQ = {
  k: [["어떤 문제를 상담할 수 있나요?", "반복 업무 자동화, AI 도입 우선순위, 사내 도구 개발, 이미 쓰고 있는 AI·자동화의 점검 등입니다. 아직 정리되지 않은 고민도 괜찮습니다."],
    ["제안서나 요구사항 문서가 없어도 되나요?", "네. 지금 어떻게 일하고 있는지, 무엇이 불편한지만 알려 주시면 됩니다. 정리는 첫 대화에서 함께 합니다."],
    ["상담 후에는 어떻게 진행되나요?", "첫 대화에서 현재 흐름과 목표를 확인하고, 범위·일정·산출물을 제안드립니다. 합의한 범위에서 시작하며 단계마다 결과를 함께 봅니다."],
    ["기밀 자료는 어떻게 다루나요?", "첫 문의에는 기밀 자료나 고객 개인정보를 넣지 마세요. 필요한 경우 범위를 합의한 뒤 최소한의 자료만 합의한 방법으로 받고, 작업이 끝나면 반환하거나 삭제합니다. 요청하시면 비밀유지 약정을 먼저 맺고 시작합니다."],
    ["비용은 어떻게 정하나요?", "범위를 확인한 뒤 개별로 제안합니다. 정해진 패키지 가격은 두지 않습니다."]],
  e: [["What can we talk about?", "Automating repetitive work, prioritising AI adoption, building internal tools, or reviewing AI and automation you already run. An unstructured concern is fine too."],
    ["Do we need a proposal or requirements document?", "No. Tell us how the work is done today and what gets in the way; we structure it together in the first conversation."],
    ["What happens after the first conversation?", "We confirm the current flow and the goal, then propose scope, schedule and deliverables. Work starts within the agreed scope and results are reviewed at every stage."],
    ["How is confidential material handled?", "Please keep confidential documents and customers' personal data out of a first enquiry. If needed, we agree the scope first, receive only the minimum through an agreed channel, and return or delete it when the work ends. We can sign a non-disclosure agreement before starting."],
    ["How is pricing set?", "Individually, once the scope is clear. We do not sell fixed packages."]],
};

// 인사이트 — 발행된 글만 POSTS 에 넣는다(제목·날짜·요약·본문 HTML). 빈 배열이면 목록 대신 '준비 중인 주제'만 보인다.
// 인사이트 글 — 대외 공개 원고. 전 직장은 '법무법인'으로만 표기하고 사내 시스템명·내부 수치·수임 구역명을 쓰지 않는다.
export const POSTS = [
  {
    slug: "public-youth-hiring-quota-3-percent",
    lang: "ko",
    date: "2026-12-30",
    topic: "청년고용·공공기관",
    title: "채용이 없는 기관에 청년 3%는 없다",
    subtitle: "공공기관 청년 의무고용 의무화 16년(2014~2029) — 정원 41만 6,631명의 3%는 12,499명, 2025년 청년 신규 채용은 25,435명(6.1%). 그런데 71곳은 문턱을 넘지 못했다",
    summary: "12월 29일 국회는 이틀 뒤 일몰을 앞둔 공공기관 청년고용의무제를 3년 연장했다. 3%는 그대로다. 2004년 '노력' 조항으로 시작해 2013년 의무가 된 뒤 시한은 다섯 번 늘었고 비율은 한 번도 바뀌지 않았다. 2025년 462개 기관의 청년 신규 채용은 25,435명으로 정원의 6.1%였지만 71개 기관은 의무를 채우지 못했다. 사유는 2007년과 같다. 결원이 없다는 것이다.",
    author: "김유빈 · 아뜰리에 AX 대표 · 청년고용·공공기관 데이터 분석",
    note: "이 글은 고용노동부 보도참고(2026-12-29 「청년고용촉진 특별법」 일부개정법률안 국회 본회의 통과), 고용노동부 「2025년 공공기관 청년고용의무 이행결과」(2026-02-25 청년고용촉진 특별위원회 심의·의결)와 고용노동부 공고 제2026-130호(2025년 미이행기관 명단), 법제처 국가법령정보센터의 「청년고용촉진 특별법」·「청년실업해소특별법」 제정·개정이유, 헌법재판소 2014-08-28 2013헌마553 결정, 공공기관 경영정보 공개시스템(ALIO) 신규채용·청년인턴 현황(2025년 12월 말 기준), 국가데이터처 「2026년 11월 고용동향」(2026-12-16)과 연합뉴스(2026-02-25·2026-12-20), 뉴시스(2026-09-30·2026-12-29), 한겨레(2007-04-02), 한국일보(2003-12-24) 보도를 근거로 2026-12-30에 쓴 개인 의견입니다. 정원의 3%에 해당하는 12,499명과 5%에 해당하는 20,832명은 2025년 적용기관 정원 416,631명에 비율을 곱해 계산한 값입니다. 미이행 기관의 부족 인원과 노동부의 3,000명 추산 근거는 공표된 자료에서 확인하지 못했습니다. ALIO 신규채용 수치는 공공기관(부설기관 포함) 전체 기준으로, 노동부 의무고용 실적(462개 기관)과 대상이 달라 직접 비교할 수 없습니다.",
    body: `<p>12월 29일 오후 국회 본회의에서 「청년고용촉진 특별법」 일부개정법률안이 의결됐다. 이틀 뒤면 효력을 잃을 조항의 시한을 2029년 12월 31일까지 3년 더 늘리는 한 줄이었다. 숫자 3%는 그대로였다. 나는 그 소식을 고용노동부 보도참고 한 장으로 받았다. 제목 끝에 '국회 본회의 통과'가 붙어 있었고, 본문은 여섯 줄이었다.</p>
<p>이 조항의 나이는 스물둘이다. 2004년 3월 만들어진 「청년실업해소특별법」 제5조는 정부투자기관과 정부출연기관이 “향후 5년간 매년 정원의 100분의 3 이상씩 청년미취업자를 채용하도록 노력”하도록 했다. 노력이었다. 2007년 4월 노동부가 80개 공공기관의 2006년 청년고용을 조사했더니 정원 대비 2.2%였고, 46곳이 3%에 닿지 못했다. 한국철도공사 0.4%, 한국전력공사 1.8%, 한국농촌공사 1.4%였다. 한 명도 뽑지 않은 기관도 있었다. 그때 노동부가 적은 이유는 이랬다. “신규채용 인원 자체가 작거나, 일부 연구기관은 박사급 연구원 위주로 채용해 의무기준을 채우지 못한 것 같다.”(한겨레 2007-04-02)</p>
<p>2013년 5월 법을 고쳐 ‘노력’을 ‘의무’로 바꿨다. 2014년 1월부터 3년 한시로 매년 정원의 3% 이상, 어기면 명단 공표, 경영평가 반영. 그 이듬해 헌법재판소가 이 조항을 심었다(2013헌마553, 2014-08-28). 재판관 넷은 합헌, 다섯은 위헌이었다. 위헌 결정 정족수 여섯에 한 명이 모자라 합헌으로 남았다. 위헌 의견을 낸 다섯 사람의 문장은 오늘의 반대 논리를 거의 그대로 예고한다. “일자리 창출 없이 한정된 일자리 일부를 청년층으로 채우도록 하는 대증적(對症的)인 처방에 불과”하고, 장애인·여성 할당제와 달리 “적극적 평등실현조치가 아니”며, 35세 이상 연령층의 공공기관 취업의 자유와 평등권을 침해한다는 것이었다. 법을 만들 무렵 재정경제부 관계자도 이렇게 말했다. “비대한 공기업의 구조조정을 요구하면서도 신규 채용을 더 늘리라는 것은 모순”이라고.</p>
<p>그 뒤로 시한은 다섯 번 연장됐다. 2016년, 2018년, 2021년, 2023년, 그리고 2026년. 비율은 한 번도 바뀌지 않았다. 3%. 그 옆에서는 법정 정년을 60세에서 65세로 올리는 논의가 돌고 있다.</p>
<p>3%는 작동했을까. 고용노동부가 올해 2월 25일 내놓은 2025년 이행 결과는 답을 둘로 갈라 놓는다. 합계로는 잘 돌았다. 적용 462곳 가운데 391곳(84.6%)이 의무를 채웠다. 정원 41만 6,631명의 3%는 12,499명인데, 실제 청년 신규 채용은 25,435명으로 정원의 6.1%, 두 배가 넘었다. 이 비율은 2015년 4.8%에서 2019년 7.4%까지 올랐고, 가장 낮은 2023년에도 4.5%였다. 11년 동안 합계가 3% 아래로 내려간 해는 없다.</p>
<p>그래서 3%는 전국 평균의 목표가 아니다. 기관 하나하나의 문턱이다. 합계가 넉넉할수록 문턱을 못 넘는 기관은 더 또렷이 드러난다. 미이행 기관은 2019년 47곳에서 2023년 97곳으로 늘었다가 2025년 71곳으로 줄었다. 2025년의 71곳은 공공기관 51곳(공기업 5, 준정부기관 4, 기타공공기관 42)과 지방공기업 20곳(지방공사 9, 지방공단 11)이다. 명단에는 인천국제공항공사, 한국개발연구원, 정보통신정책연구원, 한국보건사회연구원, 예술의전당, 국립박물관문화재단이 나란히 올랐다. 올해 노동부가 적은 사유는 “결원 부족, 일부사업 축소·경영효율화로 인한 신규채용 여력 부족”이다. 2007년의 문장과 거의 같다. 나는 이 표를 한 장으로만 본다. 기관마다의 결원과 예산은 내가 확인한 문서에 없다. 그래서 이 글은 그 표가 말하지 않는 것을 묻는 글이다.</p>
<p>여기서 숫자를 하나 더 꺼내 보자. 공공기관 경영정보 공개시스템(ALIO)의 2025년 12월 말 기준 신규 채용은 27,434명이고 그중 청년이 24,041명, 87.6%다. 노동부의 의무고용 집계(462곳 25,435명)와 대상이 달라 두 수치를 곧바로 견줄 수는 없다. 다만 공공기관이 새로 여는 자리의 대부분은 이미 청년의 것이다. 그렇다면 3%는 청년을 더 뽑으라는 숫자가 아니다. 신규 채용이 없는 기관에 문을 열라는 숫자다. 3%를 7%로 올려도, 정년을 65세로 늘려 자리가 줄어도, 문이 없는 곳에서는 0의 몇 퍼센트는 여전히 0이다.</p>
<p>숫자를 올리는 논의는 이미 산술과 부딪힌다. 정원 41만 6,631명의 5%는 20,832명으로, 2025년 실제 채용 25,435명보다 적다. 합계로는 5%도 이미 넘었다. 그런데 노동부는 3%를 5%로 올리면 청년 3,000명을 더 뽑아야 한다고 추산한다. 그 3,000명은 합계가 아니라 5%에 못 미치는 기관들에서 나온 숫자일 것이다. 그렇다면 상향의 효과는 비율에 있는 것이 아니라, 그 문턱을 못 넘는 기관에 있다. 청년 고용률은 31개월째 내리고 있다. 숫자만 올려서는 닿지 않을 곳이 그만큼 남아 있다.</p>
<p>그래서 네 가지를 제안한다. ① 정원의 3%가 아니라 그해 결원의 3%로 계산하고, 결원이 없는 해에는 왜 의무가 성립하지 않는지를 기관별 결원 수와 함께 공표한다. ② 연구직·전문자격 중심 기관에는 별도 기준을 두되, 대신 채용형 인턴이나 공동 채용으로 청년이 들어갈 문을 열고 그 수를 공개한다. ③ 법안에 붙은 부대의견이 약속한 ‘현장 실태 분석’에 미이행 71곳의 결원·정원·퇴직 통계를 넣고, 정년연장 법안과 같은 시점에 새 비율을 정한다. ④ 명단 공표만으로는 반복 미이행이 줄지 않았다. 경영평가 반영 배점과 기관별 이행계획을 매년 공개한다.</p>
<p>2004년 그 법을 만든 사람들, 2013년 ‘노력’을 ‘의무’로 바꾼 사람들, 2014년 위헌 의견을 낸 재판관 다섯 명, 그리고 12월 29일 표결에 참여한 의원들은 같은 것을 두고 서로 다른 단어를 골랐다. 차별, 할당, 부담. 그런데 3%는 quota, 할당이라는 이름과 달리 실제로는 문턱(threshold)에 가깝다. 2007년에도 2025년에도 문턱을 넘지 못한 기관들이 댄 사유는 한결같이 ‘뽑을 자리가 없었다’는 것이었다. 뽑지 않으면 청년은 그저 없다. 2029년 12월 31일이 이 조항의 다음 시한이고, 그날 스물다섯이 될 청년은 지금 스물둘이다. 숫자를 올리는 일보다, 그 숫자가 걸려 있어야 할 문을 먼저 세는 일이 급하다. 문 없는 곳의 3%는 문 없는 곳의 청년과 똑같이 0이니까요.</p>`,
  },
  {
    slug: "rate-hike-youth-plan-elasticity",
    lang: "ko",
    date: "2026-12-30",
    topic: "금리·청년 금융",
    title: "금리가 먼저 지우는 것은 빚이 아니라 계획이다",
    subtitle: "한국은행 「금융안정보고서」(2026년 12월) — 2.50%에서 3.25%로 세 차례 인상, 대출금리 민감도는 20~30대만 커지고 60대 이상은 낮아졌다",
    summary: "한국은행이 2026-12-23 「금융안정보고서」(2026년 12월)를 냈다. 7·8·11월 세 차례 인상으로 기준금리는 2.50%에서 3.25%가 됐고, 보고서는 금리가 오를수록 청년층(20~30대)의 가계대출 금리 민감도는 높아지고 고령층(60대 이상)은 오히려 낮아진다고 적었다. 청년층 대출은 거주주택 구입 등 자산취득이 73.4%, 생계자금이 24.0%다(가계금융복지조사, 2025년 3월 기준). 기준금리 0.75%포인트 인상 시 수도권 아파트 실거래가는 1년 후 -6.5%, 2년 후 -9.6%, 3년 차 초반 -11.3%까지 내려가지만 전월세는 상승세였다. 금리 인상이 청년에게 먼저 하는 일은 빚을 걷어 가는 것이 아니라 살 때를 미루게 하는 것이다.",
    author: "김유빈 · 아뜰리에 AX 대표 · 금융·청년정책 데이터 분석",
    note: "이 글은 한국은행 「금융안정보고서」(2026년 12월, 2026-12-23 배포, 172쪽) 본문과 영문 요약(Executive Summary) 원문을 직접 내려받아 확인하고, 같은 날 기자설명회를 보도한 뉴스핌(2026-12-23) 기사를 인용해 2026-12-30에 쓴 개인 의견입니다. 기준금리 인상(2026년 7·8·11월, 2.50%→3.25%), 금융불안지수(FSI) 11월 19.7·금융취약성지수(FVI) 3분기 46.7(장기평균 46.5), 가계신용 잔액 3분기 말 2,030.5조 원(전년동기 대비 +3.3%), 가계대출 월별 증감(9월 -2.2조·10월 +6.4조·11월 +5.8조), 가계대출 연체율 1.01%(장기평균 1.15%)·주택 관련 0.43%·기타대출 2.07%·은행 0.41%·비은행금융기관 2.28%, 취약차주 비중 6.8%·잠재 취약차주 18.2%는 보고서 본문·표의 수치입니다. 청년층 대출 목적(자산취득 73.4%·생계자금 24.0%)과 고령층(자산취득 46.9%·생계자금 36.2%)은 보고서 각주가 인용한 가계금융복지조사(2025년 3월 기준) 수치입니다. 연령별 금리 민감도(그림 Ⅱ-1-11)와 기준금리 75bp 인상 시 아파트 실거래가 누적 반응(-6.5%·-9.6%·-11.3%, 수도권)은 한국은행 시산입니다. 조성민 안정총괄팀장 발언은 12월 23일 기자설명회를 보도한 뉴스핌 기사에서 그대로 인용했습니다. 연령별 연체율은 공표 통계가 없어 연체율은 전체 차주 기준 수치만 인용했습니다.",
    body: `12월 23일 오전 11시, 한국은행이 「금융안정보고서」(2026년 12월)를 냈다. 172쪽이다. 나는 그 주에 서울 청년 주거 공고 네 개의 보증금과 대출 가능 여부를 표로 옮기고 있었다. 보고서 113쪽에 작은 그림이 하나 있다. 대출금리가 1%포인트 오를 때 가계대출 증가율이 얼마나 바뀌는지를 20~30대, 40~50대, 60~70대로 나눠 그린 막대다.
한국은행은 올해 7월, 8월, 11월에 기준금리를 세 차례 올려 2.50%에서 3.25%로 만들었다. 그리고 보고서 본문에 이렇게 적었다. “금리가 상승할수록 청년층(20~30대)의 금리 민감도는 높아지는 반면 고령층(60대 이상)은 금리 민감도가 오히려 낮아지는 것으로 나타났다.” 같은 장의 각주는 그 이유를 한 줄로 설명한다. 청년층은 거주주택 구입 같은 자산취득 목적 대출이 73.4%, 생계자금이 24.0%이고, 고령층은 자산취득이 46.9%, 생계자금이 36.2%다(가계금융복지조사, 2025년 3월 기준).
숫자를 뒤집어 읽으면 이렇다. 청년의 빚은 집이고, 고령층의 빚은 밥이다. 금리가 오를 때 밥값은 줄일 수 없으니 고령층의 대출은 잘 움직이지 않는다. 청년은 다르다. 보고서는 각주에 “금리 수준이 높아지면 상환부담 등으로 자산구입 및 대출 신청을 미루는 청년층이 늘어날 수 있다”고 적었다. 그러니까 금리 인상이 청년에게 먼저 하는 일은 빚을 걷어 가는 것이 아니라 살 때를 미루게 하는 것이다. 청년의 금리 민감도는 곧 계획의 탄력성(elasticity)이다. 충격을 흡수하는 탄력성이 아니라, 충격을 계획에서 대신 빼내는 탄력성 말이다.
미루는 데는 값이 붙는다. 한국은행이 시산한 기준금리 0.75%포인트 인상 효과는 수도권 아파트 실거래가를 1년 후 -6.5%, 2년 후 -9.6%, 3년 차 초반 -11.3%까지 끌어내린다. 기다린 청년이 더 싼 집을 만날 수도 있다는 뜻이다. 그러나 그 3년 동안 공고문의 보증금과 월세는 해마다 새로 매겨진다. 이 보고서도 “주택임대차시장에서는 전월세가격이 상승세를 지속”했다고 적었다. 집값이 내려가는 시계와 월세가 오르는 시계는 같은 속도로 가지 않는다.
이미 빚이 있는 청년은 더 먼저 걸린다. 3분기 말 가계대출 연체율은 1.01%로 장기평균(1.15%)을 아직 밑돈다. 그러나 주택 관련 대출은 0.43%인데 기타대출은 2.07%이고, 은행 0.41%에 비해 비은행금융기관은 2.28%다. 다중채무자이면서 저소득(하위 30%) 또는 저신용(신용점수 664점 이하)인 취약차주가 전체 차주의 6.8%이고, 여기에 한 칸 못 미치는 잠재 취약차주까지 넣으면 18.2%다. 보고서는 금리 상승의 충격이 DSR 20~60% 구간에서 상대적으로 크게 번지고, 취약차주뿐 아니라 상환 능력이 양호하던 차주까지 연체 문턱을 넘을 수 있다고 본다. 가계신용 잔액은 3분기 말 2,030.5조 원, 한 해 만에 3.3% 늘었다. 9월에 2.2조 원이 줄었던 가계대출은 10월 6.4조 원, 11월 5.8조 원 다시 불었다.
12월 23일 기자설명회에서 한국은행 조성민 안정총괄팀장은 이렇게 말했다. “최근 주택을 구입하는 층이 청년이 자산 취득을 위해 대출을 하다 보니 이자 관련해 금리 민감도가 높다.”(뉴스핌) 이 문장을 부정하는 사람은 거의 없다. 그러나 이 말이 인정하는 바를 끝까지 밀면 결론은 달라진다. 청년이 금리에 민감하다는 것은 청년이 금리를 더 많이 낸다는 뜻이 아니라, 청년이 금리를 피할 수 있는 유일한 수단이 자기 계획을 접는 일이라는 뜻이다.
그렇다고 금리를 낮추자는 말로 바로 건너뛸 수도 없다. 2021년처럼 금리가 낮아지면 자산가격이 먼저 뛴다. 그 물결에 가장 늦게 오르는 소득이 청년의 소득이고, 가장 먼저 오르는 것이 보증금이다. “지금은 힘들어도 나중에 싸게 사라”는 말은 늘 그 나중의 가격을 먼저 알려 주지 않는다. 높은 금리는 청년의 계획을 지우고, 낮은 금리는 청년의 저축을 지운다. 둘 다 청년의 시간을 대신 정해 준다는 점에서는 같다.
그래서 세 가지를 제안한다. ① 한국은행이 보고서 한 장의 시산 그림으로만 보여 주는 연령별 가계대출 민감도와 연체율을 정기 통계로 공개한다. ② 변동금리 대출의 금리 재산정 주기와 다음 회차에 늘어날 이자액을 대출자에게 문자로 미리 알리고, 고정금리 전환 메뉴를 같은 화면에 둔다. ③ 금리 인상이 집값을 끌어내리는 기간과 전월세가 오르는 기간이 어긋난다는 점을 인정하고, 청년 주거대출·보증 한도와 월세 지원 기준을 금리 경로에 맞춰 매년 재산정한다.
나도 이 금리 계산의 당사자다. 올해 세 차례 금리가 오르는 동안 나는 내 나이의 대출이 어디서 먼저 막히는지를 표에 적었다. 숫자를 맞추는 것은 중앙은행이 할 일이고, 그 숫자가 어느 세대의 시간을 먼저 지우는지 말하는 것은 우리가 할 일이다. 금리를 올린 쪽에도, 내린 쪽에도 청년은 늘 늦게 도착한다. 경제의 시간표를 청년의 시간표에 맞추는 일은 누가 할 것인가.`,
  },
  {
    slug: "youth-year-end-tax-benefits-claim",
    lang: "ko",
    date: "2026-12-29",
    topic: "청년 세금·연말정산",
    title: "90% 감면도 신청서 한 장부터 — 청년 세금은 알아서 오지 않는다",
    subtitle: "국세청 「청년의 지갑을 지켜주는 알짜 세금 혜택」(2026-12-23) — 취업·주거·혼인 연말정산 6개 공제·감면, 그중 혼인·출산·월세·감면은 간소화 서비스에 자동으로 오지 않는다",
    summary: "국세청이 2026-12-23 「청년의 지갑을 지켜주는 알짜 세금 혜택」을 내고 「사회 초년생 청년을 위한 연말정산 가이드」를 펴냈다. 중소기업에 취업한 만 15~34세 청년은 5년 동안 연 200만 원 한도로 소득세 90%를 감면받고, 무주택 세대주의 월세는 연 1천만 원까지 17%·15% 세액공제, 전세·월세보증금 대출 원리금은 40%, 주택청약종합저축은 연 300만 원의 40%(두 소득공제 합산 연 400만 원 한도), 2024~2026년 혼인신고는 1인당 50만 원(맞벌이 100만 원), 출산·입양은 자녀 수에 따라 30~70만 원이 세액공제된다. 그러나 국세청은 혼인·출산·입양 세액공제가 “간소화 서비스 제공 자료가 아니다”라고 밝혔고, 월세는 임대차계약증서 사본·계좌이체 영수증이, 중소기업 감면은 회사에 내는 신청서가 필요하다. 국세청은 내 급여는 알지만 내 삶은 모른다 — '알아서 주는 돈'이 아니라 '내가 알려줘야 주는 돈'이라는 제안.",
    author: "김유빈 · 아뜰리에 AX 대표 · 세금·청년정책 데이터 분석",
    note: "이 글은 2026-12-23 국세청 보도참고자료 「청년의 지갑을 지켜주는 알짜 세금 혜택, 놓치지 마세요!」(원천세과, 2026-12-23 12:00 배포)과 같은 보도에 실린 「사회 초년생 청년을 위한 연말정산 가이드」 안내를 국세청 누리집에서 직접 확인하고 2026-12-29에 쓴 개인 의견입니다. 중소기업 취업자 소득세 감면(만 15~34세, 군 경력자는 복무기간 차감, 취업일부터 5년, 연 200만 원 한도, 소득세 90%), 월세액 세액공제(총급여 8천만 원 이하 무주택 세대주, 기준시가 4억 원 이하 또는 국민주택규모 85㎡ 이하, 연 1천만 원 한도, 총급여 5,500만 원 이하 17%·5,500만~8,000만 원 15%), 주택임차자금차입금 원리금상환액 소득공제(40%, 주택마련저축 공제와 합산 연 400만 원), 주택청약종합저축 등 소득공제(총급여 7천만 원 이하 무주택 세대주, 연 300만 원 한도 40%, 2025-01-01 이후 납입분은 배우자 포함), 혼인세액공제(2024~2026년 중 혼인신고, 1인당 50만 원, 맞벌이 합산 최대 100만 원, 생애 1회, 사실혼 제외), 출산·입양세액공제(첫째 30만·둘째 50만·셋째 이상 70만 원)는 모두 보도자료의 수치입니다. ‘간소화 서비스 제공 자료가 아니다’는 문구와 “청년 근로자가 공제·감면 제도를 알지 못해 혜택을 받지 못하는 일이 없도록”, FAQ의 “결혼식을 했다고 해서 공제받을 수 있는 것이 아니라, 해당 과세기간에 혼인신고를 해야 공제받을 수 있다”는 국세청 문장을 그대로 인용했습니다. 청년센터 251곳(광역센터 17곳 포함) 배포 일정, 세무서·누리집 전자책 제공도 보도자료 내용입니다. ‘3년 한시’는 2024~2026년 혼인신고라는 적용 기간을 옮긴 말이고, ‘10월 29일 사업자등록’은 아뜰리에 AX 개업일이며, ‘내년 5월 종합소득세’는 2026년 귀속 개인사업자 종합소득세 신고 시기입니다. 행정부담(학습·준수·심리적 비용)은 Herd & Moynihan, Administrative Burden(2018)의 개념을 따릅니다. 이 공제·감면을 실제로 받은 청년의 비율이나 환급액 통계는 공개된 1차 자료에서 확인하지 못해 인용하지 않았습니다.",
    body: `10월 29일 사업자등록증이 나왔다. 서울 서초의 1인 사업체, 아뜰리에 AX다. 두 달 뒤인 12월 23일 국세청이 낸 보도참고자료 제목은 「청년의 지갑을 지켜주는 알짜 세금 혜택, 놓치지 마세요!」였다. 대상은 청년 근로자다. 나는 10월부터 사업자다. 다만 몇 달 전까지는 나도 근로자였고, 내 또래 대부분은 지금도 근로자다.
자료는 취업·주거·혼인 세 갈래로 청년이 많이 받는 공제·감면 여섯 가지를 정리했다. 중소기업에 취업한 만 15~34세 청년(군 복무기간은 나이에서 뺀다)은 취업한 날부터 5년 동안 연 200만 원 한도로 소득세의 90%를 감면받는다. 무주택 세대주가 낸 월세는 연 1천만 원까지 17%(총급여 5,500만 원 이하) 또는 15%(8,000만 원 이하)를 세액공제한다. 전세·월세보증금 대출 원리금은 40%를, 주택청약종합저축은 연 300만 원의 40%를 소득공제한다. 두 소득공제를 합쳐 연 400만 원까지다. 2024~2026년 혼인신고는 1인당 50만 원(맞벌이 최대 100만 원), 출산·입양은 자녀 수에 따라 30~70만 원이 세액공제된다.
여섯 가지는 모두 조건부다. 월세 세액공제는 무주택 세대주여야 하고, 임차한 집은 기준시가 4억 원 이하이거나 85㎡ 이하여야 한다. 청년 감면은 만 15~34세, 5년, 연 200만 원이다. 혼인세액공제는 올해가 3년 한시의 마지막 해이고 생애 한 번뿐이다. 국세청 FAQ는 “결혼식을 했다고 해서 공제받을 수 있는 것이 아니라, 해당 과세기간에 혼인신고를 해야 공제받을 수 있다”고 적었다.
그런데 이 여섯 가지를 '연말정산 간소화 서비스'가 다 챙겨 주지는 않는다. 국세청이 직접 그렇게 밝혔다. 혼인세액공제와 출산·입양세액공제는 “간소화 서비스 제공 자료가 아니므로” 주민센터에서 혼인관계증명서, 가족관계증명서를 발급받아 회사에 내야 한다. 월세는 임대차계약증서 사본과 계좌이체 영수증·무통장입금증이 필요하다. 중소기업 감면은 내가 회사에 신청서를 내야 회사가 명세서를 세무서에 제출한다. 회사가 감면 대상 중소기업이 아니면 감면은 없다는 답도 FAQ에 있다.
국세청은 왜 책자를 만들었을까. 자료에는 이런 문장이 있다. “청년 근로자가 공제·감면 제도를 알지 못해 혜택을 받지 못하는 일이 없도록.” 기관이 스스로 공제는 자동으로 가지 않는다고 말하는 셈이다. 12월 중 전국 세무서와 청년센터 251곳(광역센터 17곳 포함)에 배포하고 누리집에 전자책도 올렸다.
국세청과 납세자 사이의 정보 비대칭(asymmetry)은 이상하게 생겼다. 국세청은 회사가 낸 지급명세서로 내 급여를 안다. 그러나 내가 혼인신고를 했는지, 월세를 계좌이체로 얼마를 냈는지, 내 회사가 감면 대상 중소기업인지는 모른다. 그래서 이 세금은 '알아서 주는 돈'이 아니라 '내가 알려줘야 주는 돈'이다. 그 비용은 시민이 낸다. 제도를 배우고(학습), 서류를 떼고(준수), 창구에 서고(심리), 눈에 띄지 않으면 그냥 내는 것이다.
행정학자 파멜라 허드와 도널드 모이니핸은 「행정부담(Administrative Burden)」에서 복지 혜택의 누설이 학습·준수·심리적 비용의 장벽에서 생긴다고 썼다. 세무 행정도 다르지 않다. 누군가는 묻는다. 국세청이 책자까지 만들어 251개 센터에 두었는데, 안 찾아보는 사람 잘못 아니냐고. 그러나 1월과 2월은 회사가 연말정산 서류를 걷는 시기이고, 책자가 놓인 곳까지 내가 가야 한다는 것 자체가 이미 문턱이다. 게다가 나는 지금 사업자다. 내년 5월의 종합소득세는 회사가 대신하지 않는다. 회사가 해 주던 일을 내가 해야 하는 순간, 안내는 더 절실해진다.
해법은 크지 않다. 정부가 이미 가진 행정정보로 확인할 수 있는 것을 먼저 확인하는 것이다. 혼인신고 이력은 행정복지센터에 있고, 청약저축 납입 내역은 간소화 서비스로 내려온다. 감면 대상 중소기업 여부도 회사가 세무서에 내는 명세서에 적힌다. 그 자료로 “이 사람은 받을 수 있는데 아직 신청하지 않았다”를 홈택스 첫 화면에 띄우는 일은 기술적으로 어렵지 않다.
세 가지를 제안한다. ① 연말정산 간소화 서비스에 '받을 수 있는 공제 중 아직 안 낸 것'을 자동으로 표시한다. ② 올해 문을 연 1인 사업자에게는 1월 부가가치세·5월 종합소득세 일정과 준비물을 한 화면에 보여 주는 「첫 사업자 가이드」를 근로자용 가이드와 함께 낸다. ③ 감면 대상 중소기업 확인은 근로자가 아니라 회사가 국세청에 먼저 확인해 주는 절차를 만든다.
나도 아직 이 공제를 받아 본 세대는 아니다. 몇 년 뒤에는 내가 내는 세금에서 이 계산을 다시 하게 될 것이다. 그때 필요한 것은 절세 팁이 아니다. 국가가 내 소득은 알면서 내 삶은 모른다는 사실을 인정하고, 아는 사람만 덜 내는 구조를 깨는 일이다. 질문 하나 남깁니다. 국가가 내 급여는 아는데, 받을 수 있는 돈은 왜 내가 찾아야 하는가.`,
  },
  {
    slug: "ai-cheating-and-assessment-fairness",
    lang: "ko",
    date: "2026-12-28",
    topic: "AI·평가 공정성",
    title: "11만 원짜리 대술 — 0표와 8,901명 사이에서",
    subtitle: "AI 부정행위와 평가의 공정성 — 11월 15일 세무사 수석 자백(장비 값 11만 원), 12월 8일 합격 취소·5년 응시 정지, 12월 24일 국가자격시험 284만 명 전수조사 1차 검증 대상 8,901명, 8월 「대학 AI 활용 윤리 가이드라인」 “탐지 결과만으로 징계 불가”, 교양 글쓰기 385편 탐지 판정 50.6%가 0% 또는 100%",
    summary: "12월 26일 선봄 AI 박람회 투표에서 내 서비스는 0표를 받았지만, 그 주 내가 더 오래 본 숫자는 12월 24일 고용노동부가 국회 특별위원회에 보고한 8,901명이었다. 올해 국가자격시험 528개 종목 응시자 284만 명을 전수조사해 추린 1차 검증 대상이다(국가기술자격 8,125명·국가전문자격 738명·제보 38명). 11월 15일 제63회 세무사 시험 수석 합격자가 초소형 카메라와 모니터, AI로 부정행위를 자백했고 서울경제가 전한 장비 값은 11만 원이었다. 12월 14일 교육부가 밝힌 수시 대학별고사 적발은 스마트안경 3건·초소형 카메라 1건이었고, 8월 교육부·한국대학교육협의회 「대학 AI 활용 윤리 가이드라인」은 “AI 탐지 결과만으로 부정행위를 확정해서는 안 된다”고 못 박았다. 교양 글쓰기 칼럼 385편의 탐지 판정 가운데 50.6%가 0% 또는 100%였고 신뢰도 '높음'은 하나도 없었다. 조선의 대술 처벌과 18세기 '거벽'을 지나, AI 시대의 공정은 탐지가 아니라 조건·과정·소명이라는 제안.",
    author: "김유빈 · 아뜰리에 AX 대표 · 정책·평가 데이터 분석",
    note: "이 글은 2026-12-24 고용노동부의 국회 더불어민주당 ‘AI 활용 부정시험 근절 대책 특별위원회’ 보고를 전한 매일경제·동아일보·연합뉴스 기사, 2026-11-15 서울경제·연합뉴스의 세무사 수석 자백 보도, 2026-12-08·12-24 연합뉴스의 국세청 처분·관세사 수석 수사 보도, 2026-12-14 한국일보·뉴스핌의 수시 대학별고사 적발 보도, 2026-12-02·12-17 연합뉴스의 한양대 논술 시험·28세 수험생 보도, 2026-12-02 연합뉴스·한국경제가 전한 비누랩스 인사이트 설문(에브리타임 대학생 300명, 2026-11-27~30), 『동남어문논집』 제62집(2026.11) 「대학 교양 글쓰기 교육에서 AI 생성 검사 판정률 해석의 타당도 검토」 초록, 한국학중앙연구원 『조선왕조실록사전』 「대술」 항목, 2026-08-28 뉴스1의 교육부·한국대학교육협의회 「대학 AI 활용 윤리 가이드라인」 보도, 2026-12-23 KAIST AI 교육 라운드테이블 보도, 2026-12-26 선봄 제1회 AI 박람회 결과 메일을 확인하고 2026-12-28에 쓴 개인 의견입니다. 8,901명은 정부가 말한 1차 검증 대상이며 의심자 수가 아닙니다. ‘11만 원’은 서울경제가 인터넷에 공유된 부정행위 방법을 인용한 값으로 실제 구입가와 개인별 차이는 다를 수 있습니다. 528개 종목·284만 명·8,901명(국가기술자격 8,125명·국가전문자격 738명·제보 38명)은 12월 24일 보도 값입니다. 대학생 91.3%는 ‘AI·스마트기기 이용 대입 부정행위가 적발 사례보다 실제로 더 많았을 것’이라는 응답 비율입니다. 마이클 스펜스의 신호 이론은 Spence(1973) 「Job Market Signaling」을 따릅니다. 0표는 선봄 제1회 AI 박람회 투표에서 집캐치가 받은 표 수이고, 대상 194표·최우수 145표·우수 137표였습니다. KAIST의 AI-Free·AI-Aided·AI-Based 3유형은 2027학년도 봄학기부터 과목별 강의계획서에 표기되는 내용입니다. 정부의 응시 제한 최대 10년·형사처벌 징역 5년은 12월 24일 보도된 추진 방침입니다.",
    body: `12월 26일 오후 2시 48분, 메일이 왔다. "일주일 동안 받은 표로 결과가 나왔어요." 내 청약·임대 공고 서비스는 0표였다. 대상 194표, 최우수 145표, 우수 137표. 억울하지는 않았다. 투표는 짧게 스쳐 가는 기억을 재는 자니까요. 다만 그 주 내가 오래 본 숫자는 달랐다. 12월 24일 정부가 국회 특위에 보고한 8,901명이다.
고용노동부는 더불어민주당 특별위원회에 올해 국가자격시험 528개 종목 응시자 284만 명을 전수조사해 1차 검증 대상 8,901명을 추렸다고 보고했다. 국가기술자격 8,125명, 국가전문자격 738명, 제보 38명이다. 정부는 곧바로 선을 그었다. 검증 대상이지, 의심자가 아니라고.
이 숫자까지 한 달 남짓이 걸렸다. 11월 15일 제63회 세무사 시험 수석 합격자가 유튜브에 나와 자백했다. 초소형 카메라로 문제를 찍어 AI에 넘기고 초소형 모니터로 답을 받았다. 서울경제가 전한 장비 값은 11만 원이었다. 12월 8일 국세청이 합격을 취소하고 5년 응시를 정지했고, 12월 24일엔 관세사 수석도 수사 대상이 됐다.
시험장은 더 낫기는 했다. 11월 29일 한양대 논술 시험에서 감독관은 화장실을 오래 비운 수험생을 이상하게 여겼다. 12월 14일 교육부가 밝힌 수시 대학별고사 적발은 스마트안경 3건, 초소형 카메라 1건이었다. 붙잡힌 28세는 대입시험을 열 번 본 대학 1학년이었다. 수능은 단속이 강력해 포기하고, 대학이 자체 관리하는 논술을 골랐다고 했다. 대학생 300명 설문에서 91.3%가 "적발보다 더 많았을 것"이라고 답했다.
그 처벌의 역사는 길다. 조선 법전은 과거의 대술(代述)·차술(借述)에 장 100대, 도 3년, 응시 2회 정지를 적었다. 1699년 숙종은 처벌을 높여 관원·생원·진사는 변방 충군, 유학 이하는 수군으로 내렸다. 그런데도 처벌은 세 번 무거워졌고, 대술은 18세기에 값을 받는 '거벽(巨擘)'이라는 직업이 됐다.
지금의 처방도 처벌이다. 정부는 응시 제한을 최대 10년으로, 형사처벌을 징역 5년까지로 올리기로 했다. 그런데 이 처방에 가장 세게 반대하는 건 이미 답을 낸 기관들이다. 교육부와 한국대학교육협의회는 8월 「대학 AI 활용 윤리 가이드라인」에서 "AI 탐지 프로그램의 결과만으로 학생의 부정행위를 확정해서는 안 된다"고 못 박았다. 탐지기를 교실의 판사로 세우지 말라는 것이다.
까닭이 있다. 『동남어문논집』에 실린 연구에서 교양 글쓰기 칼럼 385편의 탐지 판정 가운데 50.6%가 0% 또는 100%였고, 의심 영역 471개 중 신뢰도 '높음'은 하나도 없었다. 탐지기의 오류는 비대칭이다. 미탐은 사회가 감당하고, 정직한 글을 AI로 잡는 오탐(false positive)은 그 글을 쓴 사람이 감당한다.
그래서 이 문제의 이름은 탐지가 아니라 평가다. 경제학자 마이클 스펜스는 학위와 시험을 신호(signal)라고 불렀다. 시험은 그 사람이 어떤 사람인지 싸게 알려 주는 장치였죠. 그런데 AI는 그 신호를 만드는 값을 거의 0으로 만들었다. 신호가 싸지면 신호가 아니다. 결과물을 채점하는 시험은 이제 누가 얼마짜리 도구를 쥐었는지를 채점한다.
금지와 허용 모두 반만 맞다. 금지는 수능을 막자 논술로 샜다. 허용은 결과물만 채점하는 과제에 열쇠만 바꿔 준다. KAIST가 내년 봄부터 과목별로 AI 미사용(AI-Free)·보조 활용(AI-Aided)·핵심 활용(AI-Based)을 강의계획서에 적기로 한 것은 그래서 출발점이다. 같은 AI를 같은 값에 쓰게 하는 조건, 답이 만들어지는 과정을 남기는 평가, 의심받은 사람의 소명 절차. 세 가지가 함께 움직여야 한다.
0표를 받은 화면을 다시 본다. 그 숫자는 나에 대해 아무것도 몰랐고, 나도 그 숫자가 무엇을 재는지 끝까지 모른다. 시험이 재려는 것도 그 사람이 무엇을 할 수 있는가다. AI는 답을 대신 쓸 수 있다. 그러나 그 답이 자기 것이라고 말하는 순간만은 대신 쓸 수 없다. 다음 시험에 남겨야 할 칸은 정답이 아니라, 그 문장을 말할 수 있는 사람이다.`,
  },
  {
    slug: "youth-rental-marriage-recontract-80-percent",
    lang: "ko",
    date: "2026-12-28",
    topic: "청년주거·공공임대",
    title: "결혼한 청년에 2년 더, 임대료는 80% 더",
    subtitle: "국토교통부 훈령 제2024·2025호(12.8) — 청년 매입·전세임대 4회 재계약(10년) 뒤 입주 후 혼인한 사람의 연장 재계약, 소득 105%·국민임대 자산기준을 못 채워도 1회 허용, 그 값은 임대보증금·임대료 80% 할증",
    summary: "12월 8일 국토교통부가 「기존주택등 매입임대주택 업무처리지침」(훈령 제2024호)과 「기존주택 전세임대 업무처리지침」(훈령 제2025호)을 고쳐, 청년 매입·전세임대 입주자가 입주 후 혼인해 소득·자산 기준을 넘어도 1회에 한해 재계약을 허용했다. 다만 소득·자산 심사가 걸리는 곳은 4회 재계약(10년) 뒤 입주 후 혼인한 사람의 연장 재계약뿐이다. 기준은 전년도 도시근로자 가구당 월평균소득 105% 이하(2026년 3인 8,168,429원의 105% = 8,576,850원)와 국민임대 자산기준(총자산 3억 4,500만 원·자동차 4,542만 원)이다. 이 1회 재계약에는 임대보증금·임대료 80% 할증이 붙고, 2년 뒤 다시 심사한다.",
    author: "김유빈 · 아뜰리에 AX 대표 · 청년주거 정책 분석",
    note: "이 글은 국토교통부훈령 제2024호 「기존주택등 매입임대주택 업무처리지침 일부개정」과 제2025호 「기존주택 전세임대 업무처리지침 일부개정」(둘 다 2026-12-08 발령·시행)의 개정안·개정전문 PDF 원문, 대통령실 X 글(2026-12-08), 관계부처 합동 「결혼 친화형 제도개편 방안」(2026-06-09) 보도자료, LH청약플러스 「[서울지역본부] 26년 3차 청년 매입임대주택 예비입주자 모집공고」(2026-09-17)의 모집인원 1,222명·신청건수 51,693건, 「2026년 청년 전세임대 1순위 입주자 수시모집」(2026-02-24) 공급호수 7,000호, LH 국민임대 입주자격 안내(2026년 기준)를 직접 확인하고 2026-12-08자 원문 기준으로 2026-12-28에 쓴 개인 의견입니다. 105% 상한 8,576,850원은 2026년 공고에 쓰인 3인 가구 도시근로자 월평균소득 100% 8,168,429원에 1.05를 곱한 계산값이고, 42.3대 1은 51,693÷1,222를 반올림한 값입니다. '최대 20년'은 최초 2년+2년 단위 재계약 4회(8년)+입주 후 혼인한 경우 2년 단위 연장 5회(10년)의 합입니다. 매입임대의 1회 예외는 제18조제1항제1호 후단의 연장 재계약에만 적용되고, 같은 항 제2호(우선 공급)의 연장 재계약에는 적용되지 않습니다. 전세임대는 제12조의2제2항이 제13조의3제1항제1호의 소득·자산 기준을 인용하고, 입주 후 혼인한 연장 재계약에는 제13조의2제1항 단서로 제13조의3(제4항 80% 할증 포함)을 적용합니다. 80% 할증은 기준이 되는 임대보증금·임대료에 대한 비율이며 실제 금액은 사업시행자의 재계약 통지에 따릅니다. 「결혼 친화형 제도개편 방안」의 763만→939만 원 등 금액은 2026-06-09 보도자료 값입니다. 이 개정으로 1회 재계약을 받는 가구 수는 훈령·보도자료·대통령실 X 글 어디에도 공표되지 않았습니다.",
    body: `12월 8일 낮, 국토교통부가 훈령 두 개를 같은 날 발령했다. 「기존주택등 매입임대주택 업무처리지침」(국토교통부훈령 제2024호)과 「기존주택 전세임대 업무처리지침」(제2025호)이다. 고친 곳은 각각 문장 하나다. 매입임대는 제18조제2항에서 “제1항제1호 후단 단서에 따라 연장 재계약을 하고자 하는 사람은 제19조제2항의 요건을 갖추어야 하되” 다음에 “1회에 한정하여 해당 요건을 충족하지 못한 경우에도 재계약을 체결할 수 있으며”가 들어갔다. 전세임대는 제12조의2제2항 끝에 “소득 및 자산 기준을 충족하지 못한 경우에도 1회에 한정하여 재계약을 체결할 수 있다”가 붙었다. 발령한 날부터 시행이고, 개정안 첫 쪽의 참고사항은 예산조치 “별도조치 필요 없음”, 합의 “해당기관 없음”이다.
같은 날 이재명 대통령은 X에 이렇게 썼다. “결혼하고 맞벌이를 시작해 소득이 늘었다고 살던 임대주택에서 나와야 한다면 얼마나 막막하겠습니까. … 앞으로 청년 매입·전세임대주택 입주자는 소득이나 자산이 기준을 넘더라도 한 차례 더 재계약할 수 있습니다.”
<h2>6월 9일의 약속이 내려온 자리</h2>
문장의 뿌리는 6개월 전이다. 정부는 6월 9일 청년정책 관계장관회의에서 「결혼 친화형 제도개편 방안」을 내고 “미혼 청년이 혼인함으로써 소득·자산 기준을 초과하더라도 한 번까지는 재계약을 허용”하겠다고 적었다. 같은 방안에서 행복주택 맞벌이 신혼부부의 입주 소득기준은 월 763만 원에서 939만 원으로, 통합공공임대는 우선공급 462만→630만 원, 일반공급 798만→924만 원으로 올라갔다. 결혼 전에 받은 버팀목 전세대출의 가산금리도 혼인신고 뒤 0.3%포인트에서 0.15%포인트로 절반이 된다.
12월 8일의 훈령 두 개는 그 약속 가운데 재계약 항목을 시행 문서로 옮긴 것이다. 개정 이유란에는 “공공임대주택에 거주 중인 청년이 혼인 등 여건 변화로 인해 소득·자산 기준이 초과한 경우에도 1회에 한하여 재계약을 허용하려는 것”이라고 적혀 있다. 부칙에는 경과조치도 붙었다. 이 훈령 시행 전에 계약했더라도 새 재계약 규정이 종전보다 임차인에게 유리하면 새 규정을 따른다. 이미 살고 있는 사람도 대상이다.
<h2>그런데 이 문은 10년 뒤에 열린다</h2>
여기서 규칙의 생김새를 봐야 한다. 청년 매입임대와 청년 전세임대의 임대차는 최초 2년, 그다음 2년 단위로 4회 재계약해 최대 10년이다(매입임대 제18조①1호, 전세임대 제12조의2①). 이 4회의 재계약에는 소득·자산 심사가 없다. 지침은 “재계약을 하고자 하는 사람은 무주택자여야” 한다(매입임대 제18조②), “무주택자이어야” 한다(전세임대 제13조의2①)고만 적는다. 입주 뒤 월급이 올라도, 결혼해 부부 합산 소득이 돼도 이 10년 동안에는 재계약 자리에서 소득을 다시 묻지 않는다.
소득과 자산을 다시 묻는 곳은 그다음이다. 입주 후 혼인한 입주자는 4회 재계약 뒤 2년 단위로 5회를 더 연장할 수 있다(매입임대 제18조①1호 단서, 전세임대 제12조의2① 단서). 최대 20년이다. 이 연장 재계약에만 신혼·신생아 매입임대Ⅰ 수준의 기준이 붙는다. 무주택세대구성원이어야 하고, 세대 월평균소득이 전년도 도시근로자 가구당 월평균소득의 105% 이하이고, 국민임대 자산기준을 충족해야 한다(매입임대 제19조②, 전세임대 제13조의3①1호).
그래서 “결혼해서 소득이 늘어도 한 번 더”의 정확한 위치는 이렇다. 4회 재계약을 마치고 결혼한 입주자가 10년이 지난 뒤에 서는 자리다. 2026년에 새로 들어온 청년이 이 문 앞에 닿는 것은 2036년이다. 매입임대 제18조②의 예외는 일반 청년 매입임대(제1항1호)에만 붙었고, 시설 퇴소 청년 등 우선 공급(제1항2호)의 연장 재계약에는 붙지 않았다.
<h2>105%와 3억 4,500만 원</h2>
숫자를 보자. 2026년 공공임대 공고에 쓰인 전년도 도시근로자 가구당 월평균소득은 3인 기준 8,168,429원이다. 105%까지 오르면 8,576,850원이다. 2026년 공고에서 1인 가구 100% 소득 상한은 월 4,576,036원이다. 국민임대 자산기준은 총자산 3억 4,500만 원 이하, 자동차 4,542만 원 이하다.
입주할 때와 재계약할 때 보는 숫자가 다르다. 청년 매입임대는 무주택 미혼 청년을 대상으로 하고(제10조①), 청년 전세임대는 “혼인 중인 자는 제외”한다(제7조의3①). 입구는 혼자일 때의 소득으로 연다. 결혼하면 문은 가구의 소득으로 바뀐다. 한 사람으로 재계약을 달던 사람이 둘이 벌기 시작하면, 같은 집에서 같은 기준을 다시 통과해야 한다. 정부가 말한 ‘결혼 페널티’가 실제로 찍히는 곳은 이 한 줄이다.
<h2>한 번의 값은 80%다</h2>
1회 재계약은 공짜로 열리지 않는다. 매입임대 제18조③은 연장 재계약에 제19조③·④를 적용한다. 제19조④는 “소득 또는 자산이 제2항에 따른 기준을 초과한 경우에는 1회에 한하여 재계약을 체결할 수 있으며, 이 경우 임대보증금 및 임대료를 80% 할증하여 적용한다”고 적는다. 전세임대도 입주 후 혼인한 연장 재계약에 제13조의3을 적용하고(제13조의2① 단서), 제13조의3④가 같은 80% 할증을 적는다.
금액이 두 배 가까이 오른다. 시세의 40~50%로 공급되는 청년 매입임대에서 80% 할증은 보증금과 임대료가 기준의 1.8배가 된다는 뜻이다. 그리고 그 2년이 끝나면 다시 같은 기준으로 소득과 자산을 심사한다. 없앤 것은 낭떠러지가 아니라 낭떠러지의 연기다. 방향은 옳다. 결혼을 이유로 살던 집을 내놓아야 하는 제도는 사실상 혼인에 벌점을 매기는 제도였다. 다만 이번 문장은 그 벌점의 집행을 2년 미룬 것이고, 미루는 값은 80%로 적혀 있다.
<h2>줄은 42.3대 1인데, 몇 가구인지는 없다</h2>
문 크기의 감각을 보태 보자. 9월 17일 공고된 서울지역본부의 2026년 3차 청년 매입임대 예비입주자 모집은 1,222명인데 신청건수가 51,693건이었다. 42.3대 1이다. 2월 24일 공고된 2026년 청년 전세임대 1순위 수시모집의 공급호수는 7,000호다. 이 문 앞에 서 있는 사람은 적지 않다.
그런데 이번 개정으로 몇 가구가 실제로 그 1회 재계약을 하게 되는지는 훈령 원문에도, 6월 9일 방안 보도자료에도, 같은 날 대통령실 X 글에도 없다. 연장 구간에 들어온 입주자가 몇 가구인지, 그중 소득·자산 기준을 넘은 사람이 몇인지, 2년 뒤 다시 기준 앞에 설 사람이 몇인지 아무도 공표하지 않았다. 6개월 전 약속이 12월 8일에 문서가 되기까지 걸린 시간과, 그 문서가 실제로 몇 가구에 닿는지를 확인하는 절차는 서로 자리를 바꿔 놓은 것 같다.
<h2>입구는 넓혔고, 문턱은 2년 뒤로</h2>
6월 9일 방안의 다른 조치와 나란히 놓으면 이번 개정의 성격이 더 분명해진다. 행복주택 맞벌이 신혼부부의 소득기준은 월 763만 원에서 939만 원으로, 1인 가구의 두 배가 됐다. 통합공공임대의 맞벌이 신혼 소득기준도 1인 가구의 두 배 수준으로 올랐다. 처음 들어오는 문은 넓혔다. 이미 사는 사람의 문은 2년짜리 한 번으로 미뤘고, 그 한 번에 80%라는 가격을 붙였다.
결혼 친화 정책의 성적표는 혼인신고 건수만으로는 보이지 않는다. 한 사람으로 입주한 청년이 둘이 되어서도 그 집 주소를 유지할 수 있는지가 그 성적표의 한 줄이다. 이번 개정은 그 한 줄을 “2년”이라고 적었다.
<h2>이 문장이 말하지 않는 것</h2>
지침은 사업시행자가 임대차 기간 만료 3개월 전에 입주자의 자격을 확인해 재계약 대상 여부와 임대조건을 통보하도록 정한다(매입임대 제18조⑤, 전세임대 제13조④). 개인에게는 지침의 문장보다 그 통지서에 어떤 기준과 어떤 할증률이 적혀 오는지가 더 중요하다.
또 하나, 지침의 기준 문구는 “가구당 월평균소득의 105%”다. 가구원 수별로 가산을 어떻게 적용하는지는 그 시점 공고문의 표를 따라야 한다. 여기서 든 8,576,850원은 3인 기준 100% 값에 1.05를 곱한 계산이다. 내 숫자를 확인하려면 재계약 안내문과 그 시점의 공고문을 나란히 놓고 봐야 한다.
남는 질문은 셋이다. 이 1회 재계약을 실제로 하는 가구는 몇 가구인지, 2년 뒤 다시 기준을 충족하지 못해 나가게 되는 가구는 몇 가구인지, 그리고 그때 80% 할증을 감당할 수 있는지. 정부가 다음에 공표해야 할 숫자는 이 셋이다.
<h2>스물두 살은 아직 문 밖에 있다</h2>
2004년생인 나는 스물두 살이고, 청년 매입임대의 입구(19~39세)에 아직 들어 있다. 지금 들어가면 이 문은 10년 뒤에 열린다. 32세가 되는 해다. 그때의 내가 결혼을 했든 하지 않았든, 이 개정이 말한 것은 결혼이 청년주거의 ‘문턱’이 아니라 ‘문’이 되는 사회다.
질문 하나 남깁니다. 2년 뒤에 다시 같은 기준 앞에 서는 사람에게, 정부는 그 2년을 또 줄 것인가, 아니면 기준을 고칠 것인가.`,
  },
  {
    slug: "population-projection-2025-2075-return-to-1978",
    lang: "ko",
    date: "2026-12-28",
    topic: "인구·세대 구조",
    title: "2075년 3,691만 명, 1978년으로 돌아간다",
    subtitle: "국가데이터처 「장래인구추계: 2025~2075년」(12.10) — 5,182만→2030년 정점 5,194만→2075년 3,691만, 청년(19~34세) 1,028만→465만, 총부양비 44.0→113.0명, 출산율 0.80 고정과 1.02 회복의 차이 244만 명 vs 국제이동 0의 557만 명",
    summary: "12월 10일 국가데이터처가 「장래인구추계: 2025~2075년」을 냈다. 총인구는 2025년 5,182만 명에서 2030년 5,194만 명으로 정점을 찍은 뒤 2046년 4,975만 명, 2075년 3,691만 명(1978년 수준)으로 줄어든다. 생산연령인구는 3,599만→1,733만 명, 19~34세 청년은 1,028만→465만 명, 65세 이상은 1,053만→1,710만 명이다. 2025년 OECD에서 두 번째로 낮던 총부양비(44.0명)는 2075년 113.0명으로 가장 높아진다. 출산율을 0.80명에 묶으면 3,447만, 1.02명으로 회복하면 3,691만 명으로 244만 명 차이다. 같은 표에서 국제이동을 0으로 두면 3,134만 명, 557만 명이 빠진다.",
    author: "김유빈 · 아뜰리에 AX 대표 · 인구·청년 데이터 분석",
    note: "이 글은 국가데이터처 「장래인구추계: 2025~2075년」 보도자료(2026-12-10, 99쪽) 원문 PDF를 직접 내려받아 확인하고 2026-12-28 기준으로 쓴 개인 의견입니다. 따로 적지 않은 수치는 모두 중위 추계 값이고, 고위·저위·특별 시나리오는 그렇게 적었습니다. 특별 시나리오(출산율 현수준 지속 3,447만 명, 출산율 OECD 평균 3,945만 명, 국제무이동 3,134만 명, 출산율·기대수명·국제순이동 현수준 지속 3,131만 명)는 출산율·기대수명·국제이동 중 한 요인만 바꾸고 나머지는 중위 가정을 유지한 값이므로 서로 비교했습니다. 고위 4,419만 명(1993년 수준)과 저위 3,032만 명(1967년 수준)은 세 요인을 함께 움직인 값입니다. 2075년 인구의 '1978년 수준' 표기는 보도자료 값을 그대로 썼습니다. 2025년 인구는 7월 1일 기준 5,182만 명(2025년 11월 1일 인구총조사 51,817천 명에서 7~10월 변동을 반영)이며, 2025~2026년 출생·사망·국제이동은 직접 추정치입니다. 2025년 합계출산율 0.80명·출생아 25만 4,341명(2023년 0.72명, 2024년 0.75명)과 평균 출산연령 33.8세·여자 초혼연령 31.6세는 보도자료의 인구동향조사 추이 분석 값입니다. 감소폭(1,491만 명, 28.8%)과 차이(244만 명, 254만 명, 557만 명, 1,387만 명)는 보도자료 수치로 계산했습니다. 100년 추계 2125년 2,154만 명은 2075년 가정이 이어진다는 조건의 중위 추계입니다. OECD 비교는 보도자료 표 1-10(UN 「World Population Prospects 2024」·국가데이터처 추계)을 근거로 했습니다.",
    body: `12월 10일 낮 12시, 국가데이터처가 「장래인구추계: 2025~2075년」을 냈다. 2025년 7월 1일 기준 대한민국 인구는 5,182만 명이다. 이 표는 2030년 5,194만 명에서 정점을 찍은 뒤 내려가기 시작해 2046년 4,975만 명, 2075년 3,691만 명이 된다고 적었다. 3,691만 명은 1978년의 인구다. 50년 뒤 이 나라는 47년 전으로 돌아간다. 2025년과 견주면 1,491만 명, 28.8%가 빠진다.
이번 추계는 2022년 기준 추계(2023년 공표) 이후 3년 만이다. 5년 주기에서 2~3년 주기로 바뀌었고, 이번에는 출산율·기대수명·국제이동 가정을 조합한 31개 시나리오를 함께 냈다. 보도자료가 기본으로 삼은 것은 중위 추계다. 출산율이 지금보다 조금 오르고, 기대수명이 늘고, 해마다 9만 명 안팎이 순유입한다는 가정이다.
<h2>가장 낮은 부양비가 50년 뒤 가장 높아진다</h2>
표에서 먼저 멈추는 곳은 국제비교다. 2025년 한국의 15~64세 생산연령인구 비중은 69.4%로 OECD 국가 중 두 번째로 높다. 65세 이상 고령인구 비중 20.3%는 OECD 평균(19.5%) 수준이고, 생산연령인구 100명이 부양할 인구를 뜻하는 총부양비 44.0명은 OECD에서 두 번째로 낮다. 노년부양비 29.3명도 OECD 평균(30.5명)과 비슷하다. 2025년의 한국은 OECD에서 가장 젊은 쪽에 서 있다.
2075년에는 순서가 뒤집힌다. 생산연령인구 비중 46.9%로 가장 낮고, 고령인구 비중 46.3%로 가장 높다. 총부양비 113.0명과 노년부양비 98.7명도 OECD 1위다. 50년 만에 ‘가장 낮은 부양비’가 ‘가장 높은 부양비’가 된다. 총부양비는 2025년 44.0명에서 2061년 100명을 넘어 2075년 113.0명이 된다. 노년부양비는 29.3명에서 98.7명으로 3.4배가 된다. 일하는 사람 100명이 노인 98.7명을 부양하는 표다.
<h2>일하는 칸이 절반이 된다 — 3,599만에서 1,733만으로</h2>
생산연령인구(15~64세)는 2025년 3,599만 명에서 향후 10년간 381만 명 줄어 2030년 3,437만 명, 2075년 1,733만 명이 된다. 2025년의 48.1%다. 그 안에서 중심인 25~49세는 1,816만 명에서 864만 명으로, 15~24세는 498만 명에서 218만 명으로 줄어든다. 50~64세는 1,285만 명에서 651만 명으로 줄면서도 비중은 35.7%에서 37.6%로 오른다. 생산연령인구 안에서도 50대 이상의 몫이 커진다.
반대쪽은 65세 이상이다. 1,053만 명(20.3%)에서 2050년 1,916만 명(39.6%)으로 늘었다가 2075년 1,710만 명(46.3%)이 된다. 2036년에 30%, 2052년에 40%를 넘는다. 70세 이상은 683만 명에서 2075년 1,447만 명(39.2%)으로, 85세 이상은 113만 명에서 513만 명(4.6배, 2.2%→13.9%)으로 늘어난다. 2025년에는 65세 이상 1,053만 명이 19~34세 청년 1,028만 명보다 25만 명 많다. 2075년에는 노인 1,710만 명이 청년 465만 명의 3.7배다.
<h2>청년 1,028만 명에서 465만 명 — 모든 문이 함께 작아진다</h2>
19~34세 청년인구는 2025년 1,028만 명에서 2040년 760만 명, 2075년 465만 명이 된다. 2025년의 45.3% 수준이다. 대학에 가는 나이인 18세 인구는 2025년 47만 명에서 2040년 27만 명(57.8%)으로 줄고, 6~21세 학령인구는 702만 명에서 2075년 289만 명이 된다. 초등학교 학령(6~11세)은 233만→101만, 중학교(12~14세) 140만→51만, 고등학교(15~17세) 137만→51만, 대학교(18~21세) 191만→86만 명이다.
이 표가 26편의 다음 장이다. 지난 글에서 고용노동부 녹서에 모인 질문 1만 5,598건 가운데 20대 이하가 던진 것의 45.2%가 ‘첫 일자리’라고 썼다. 한국은행은 네 해 동안 청년 일자리 28.5만 개가 줄었고 그중 26.8만 개가 인공지능 노출도가 높은 업종에서 사라졌다고 셌다. 이 표는 그 입구 앞에 서는 사람 수 자체가 50년 동안 절반 아래로 떨어진다고 말한다. 입구가 좁아지는 문제와 대기열이 짧아지는 문제가 겹친다.
<h2>출산율이 올라도 출생아는 준다 — 엄마의 수가 먼저 준다</h2>
중위 추계의 합계출산율 가정은 낙관쪽이다. 2025년 0.80명에서 2028년 0.96명, 2038년 1.00명, 2047년 1.02명까지 오른다고 잡았다. 2022년 기준 추계가 2025년 0.65명을 가정했던 것과 비교하면 0.15명 높다. 실제 2025년 합계출산율은 0.80명, 출생아는 25만 4,341명으로 2년 연속 늘었다(2023년 0.72명, 2024년 0.75명). 누적혼인율(만 39세까지)도 2022년 0.50에서 2025년 0.65로 올랐다.
그런데 이 표의 출생아 수는 2025년 28만 명에서 2028년 31만 명으로 늘었다가 2040년 26만 명, 2075년 16만 명으로 내려간다. 출산율은 오르는데 출생아는 줄어든다. 출생아 수는 출산율과 아이를 낳는 연령대의 여성 수를 곱한 값이고, 뒤의 숫자가 더 빠르게 줄기 때문이다. 2028년 이후 출산율이 1.02명까지 오르는 것을 가정하고도 출생아 수가 다시 줄어드는 표가 이 단락의 핵심이다. 같은 기간 사망자 수는 2025년 36만 명에서 2075년 68만 명으로 1.9배가 된다. 자연감소는 2025년 8만 명에서 2075년 52만 명이 된다.
기대수명은 2025년 84.0세(남 81.2·여 86.9)에서 2075년 91.4세(남 89.8·여 93.0)로 길어진다. 국제순이동은 2025년 10만 9,000명에서 2026년 9만 2,000명, 2030년 9만 5,000명, 2075년 8만 9,000명 순유입이다. 그래도 2030년 이후 인구는 줄기 시작해 2075년 인구성장률은 -1.18%다.
<h2>2075년 인구를 가르는 세 숫자 — 244만 명과 557만 명</h2>
국가데이터처는 한 요인만 바꿔 본 특별 시나리오를 함께 냈다. 2075년 인구는 이렇게 갈린다. 출산율을 2025년의 0.80명에 묶어 두면 3,447만 명, 중위(3,691만 명)보다 244만 명 적다. 출산율이 OECD 국가들의 평균 회복 속도대로 올라 2047년 1.40명에 이르면 3,945만 명, 254만 명 많다. 같은 표에서 국제이동을 0으로 두면 3,134만 명, 557만 명이 빠진다. 출산율·기대수명·국제이동을 모두 2025년 수준에 묶으면 3,131만 명이다.
출산율을 0.80에 묶는 것과 1.02로 끌어올리는 것의 차이가 244만 명이고, 국경을 닫는 것의 차이가 557만 명이다. 50년 뒤 인구를 움직이는 힘의 크기는 그렇게 다르다. 셋을 함께 움직인 고위 추계는 4,419만 명(1993년 수준), 저위 추계는 3,032만 명(1967년 수준)이다. 불확실성의 폭은 1,387만 명이다. 100년을 봐도 같다. 2075년의 가정이 그대로 이어진다는 조건에서 2125년 인구는 2,154만 명이다.
<h2>이 표가 말하지 않는 것</h2>
국가데이터처는 보도자료 첫머리에 한계를 적었다. “향후 경제사회환경, 정부 정책, 가치관 등의 변화로 인구변동요인의 추세가 달라지면 실제 인구와 차이가 있을 수 있다.” 이 표는 예측이 아니라 가정의 결과다. 31개 시나리오를 낸 이유도 하나의 미래를 정하지 않기 위해서다.
전제를 보면 몇 가지가 드러난다. 2025년 인구는 11월 1일 인구총조사(51,817천 명)에서 7~10월 변동을 되돌려 만든 7월 1일 기준 5,182만 명이고, 2025~2026년 출생·사망·국제이동은 직접 추정한 값이다. 출산율 추계는 단기적으로 혼인 추세를, 장기적으로 2010년생 코호트의 완결출산율 회복을 반영한다. 2025년 평균 출산연령은 33.8세, 여자 초혼연령은 31.6세다. 50년 표의 방향은 이 숫자들의 가정에서 나온다. 통계를 반박하려는 것이 아니다. 어떤 가정이 숫자를 만드는지 알아야, 그 숫자를 정책의 근거로 쓸 수 있다는 뜻이다.
<h2>스물두 살이 61세가 되는 2065년</h2>
2004년생인 나는 2025년 22세다. 2030년 인구가 정점을 찍을 때 26세, 2046년 5천만 명이 깨질 때 42세, 2052년 65세 이상이 40%를 넘을 때 48세다. 내가 61세가 되는 2065년, 생산연령인구는 2,011만 명이고 65세 이상은 1,870만 명이다. 일하는 연령의 두 사람 옆에 노인이 두 사람 가까이 선다. 내가 71세가 되는 2075년의 인구는 3,691만 명, 1978년과 같은 크기다.
나는 그 표의 생산연령 칸에 아직 들어가 있다. 26편이 다룬 ‘청년의 첫 일자리’는 그 칸의 입구를 다룬 글이었다. 이 표는 그 칸이 50년 동안 절반 아래로 줄어든다고 말한다. 청년정책이 ‘청년이 줄어서’가 아니라 ‘청년이 없어서’라는 문장으로 바뀌는 날이 온다.
질문 하나 남깁니다. 정부가 2075년의 3,691만 명을 3,945만 명으로 바꾸려면 올려야 할 숫자는 합계출산율일까, 국제이동일까.`,
  },
  {
    slug: "ai-social-contract-first-job-question",
    lang: "ko",
    date: "2026-12-27",
    topic: "AI·청년 노동",
    title: "1만 5,598개의 질문, 20대의 45.2%는 '첫 일자리'",
    subtitle: "고용노동부 「AI시대 새로운 사회계약을 위한 녹서」 국민의견 결과(12.24) — 3주간 15,598건·13,772명, 1위 재교육·직무전환 27.6% vs 청년 첫 일자리 17.4%, 20대 이하 참여 3,860건 중 45.2%가 첫 일자리",
    summary: "12월 24일 고용노동부가 「AI시대 새로운 사회계약을 위한 녹서」에 담을 국민 질문 15,598건(13,772명)을 공개했다. 1위는 재교육·직무전환(4,304건, 27.6%), 2위는 청년 첫 일자리·경력 형성(2,720건, 17.4%)이었다. 그런데 20대 이하가 낸 3,860건 중 45.2%(1,745건)는 '첫 일자리'였다. 30대가 가장 많이 참여했고(6,747건, 43.3%) 그들의 1위는 직무전환 교육(37.4%)이었다. 한국은행은 지난 4년 청년 일자리 감소 28.5만 개 중 26.8만 개(94.0%)가 AI 고노출 업종에서 나왔다고 계산했다. 해고가 아니라 입구가 좁아지고 있다.",
    author: "김유빈 · 아뜰리에 AX 대표 · AI·청년 노동 데이터 분석",
    note: "이 글은 고용노동부 「AI시대 새로운 사회계약을 위한 녹서」 국민의견 결과 보도자료(2026-12-24, 5쪽)와 첨부 그래픽(다수 제안 질문 10선·연령대별 주요 질문·우수작)을 직접 내려받아 확인하고, 녹서 논의체 발족(2026-09-09)·국민참여창구 운영(2026-11-17) 보도자료, 한국은행 BOK 이슈노트 제2026-19호(2026-08-18, 오삼일·오영식), 국가데이터처 「2026년 11월 고용동향」(12-16)·「한국의 사회동향 2026」(12-24), 국민일자리 프로젝트(2026-12-22), 스탠퍼드 디지털경제연구소 「Canaries in the Coal Mine?」(2026년 8월 개정, ADP 급여자료), 매일경제 2026-12-25 보도와 대조해 2026-12-27 기준으로 쓴 개인 의견입니다. 건수·비율은 보도자료 값을 그대로 썼고, 연령대별 합계(15,405건, 98.8%) 밖의 193건(1.2%)은 연령 미표기로 보입니다. 20대 이하 첫 일자리 1,745건이 전체 첫 일자리 2,720건에서 차지하는 비중(64.2%)과 다수 제안 10선 합계(13,826건, 88.6%)는 보도자료 수치로 계산했습니다. 한국은행의 AI 고노출 업종은 노출도 상위 2개 분위(3·4분위)이고, 스탠퍼드의 19%는 노출도가 낮은 또래 추세를 따라갔다면 있었어야 할 수준보다 낮은 비율(kept-pace)이며 저자들은 이를 인과 추정이 아닌 서술적 사실로 제시합니다. 우수작 문구 중 두 개는 원문이 ‘이해하기 쉽게 수정한 질문’이라고 밝힌 값입니다.",
    body: `12월 24일 오전 9시, 고용노동부가 「AI시대 새로운 사회계약을 위한 녹서」에 담을 질문을 모은 결과를 냈다. 11월 17일부터 12월 7일까지 21일 동안, 고용노동부 홈페이지 배너를 누르면 열리는 네이버폼에서 누구나 ‘AI 시대에 꼭 물어야 할 질문과 그 이유’를 적어 넣는 창구였다. 회원가입 없이 들어갈 수 있었다. 3주 동안 13,772명이 15,598건을 냈다. 질문 수가 사람 수보다 1,826건 많다.
이 목록은 정책 제안서가 아니다. 고용노동부는 “결론이나 정책 대안을 제시하는 문서가 아니라, 우리 사회가 함께 답을 찾아야 할 의제를 질문 형태로 정리한 안내서”라고 했다. 답이 빠진 문서의 순위는 오히려 더 정직하다. 무엇을 먼저 묻는지는 무엇이 먼저 아픈지다.
<h2>1위 재교육 27.6%, 2위 청년 첫 일자리 17.4%</h2>
가장 많이 나온 질문은 “AI로 일자리가 사라질 때 직무 전환에 필요한 교육은 어떻게 보장할까?”였다. 재교육·직무전환 4,304건, 27.6%다. 두 번째는 “AI가 신입사원의 일을 대신하면서 청년은 어디서 첫 일자리를 얻고 경력을 쌓을까?”로 청년 첫 일자리·경력 형성 2,720건, 17.4%였다. 세 번째는 중장년·고령자 고용안정 2,055건(13.2%), 네 번째는 프리랜서·플랫폼·자영업자 등의 보호 1,746건(11.2%)이다.
그 아래를 보면 질문의 결이 보인다. 근로시간 단축 및 노동강도 922건(5.9%), 일자리 감소 대응 및 신규 일자리 창출 562건(3.6%), AI 채용·인사평가의 공정성 501건(3.2%), 실업·소득 감소 및 사회안전망 379건(2.4%), AI 활용 격차 해소 345건(2.2%), 경력단절 및 육아휴직 후 복귀 292건(1.9%). 이 열 줄이 전체의 88.6%(13,826건)다.
다섯 번째 줄은 ‘AI로 줄어든 업무시간이 실질적인 근로시간 단축과 휴식으로 이어지려면 무엇이 필요한가’를 묻는다. AI가 일을 빨리 끝내면 남는 시간이 칼퇴가 아니라 새 업무가 된다는 것을, 국민은 벌써 알고 있다.
<h2>같은 질문을, 20대는 다르게 던졌다</h2>
연령대별로 쪼개면 순위가 뒤집힌다. 20대 이하가 낸 질문은 3,860건(24.7%)인데, 그중 45.2%인 1,745건이 ‘첫 일자리’였다. 두 번째가 직무 교육 708건(18.3%), 세 번째가 프리랜서·자영업자 보호 255건(6.6%)이다. 전체 2위인 청년 첫 일자리 2,720건 가운데 1,745건, 64.2%가 20대 이하의 질문이었다.
가장 많이 참여한 세대는 30대다. 6,747건, 전체의 43.3%다. 1위는 직무전환 교육 2,524건(37.4%), 2위가 프리랜서·자영업자 보호 815건(12.1%), 3위가 경력 형성 708건(10.5%)이다. 40대(3,661건, 23.5%)는 고용안정 1,041건(28.4%)과 재교육 933건(25.5%)이 나란히 1·2위, 50대(792건, 5.1%)와 60대 이상(345건, 2.2%)은 고용안정이 각각 53.8%, 59.4%다.
다섯 세대를 모두 더하면 15,405건, 전체의 98.8%다. 나머지 193건(1.2%)은 연령이 적히지 않았다. 한 줄로 접으면 이렇다. 안에 있는 사람은 다음 자리를 묻고, 밖에 있는 사람은 들어가는 문을 묻는다. 20대 이하의 질문이 절반 가까이 ‘어디서 시작하느냐’에 쏠린 것은, 그들에게 재교육은 첫 자리를 얻은 뒤에야 받을 수 있는 것이기 때문이다.
<h2>4년 동안 사라진 청년 일자리 28.5만 개, 그중 94.0%</h2>
질문의 방향이 맞는지 숫자로 확인한 보고서가 있다. 한국은행의 BOK 이슈노트 제2026-19호 「청년고용 위축, AI 탓인가? 변화하는 경력 사다리와 대응 과제」(2026-08-18)다. 오삼일 고용연구팀장과 오영식 조사역이 국민연금 가입자 자료와 경제활동인구조사로 2022년 6월부터 2026년 6월까지 네 해를 셌다.
그 네 해 동안 청년(15~29세) 일자리는 28만 5,000개 줄었다. 그중 26만 8,000개, 기여율 94.0%가 AI 고노출 업종에서 났다. 같은 기간 50대 일자리는 23만 개 늘었는데, 17만 3,000개(기여율 75.2%)가 같은 업종에서 늘었다. 한쪽에서 청년이 빠지고 다른 쪽에서 50대가 들어온 자리다. 보고서는 이걸 ‘연공편향 기술변화’라고 부른다. 정보서비스업 -31.4%, 출판업 -27.4%, 컴퓨터 프로그래밍업 -16.6%, 전문서비스업 -11.6%다.
들어오는 문과 나가는 문을 나눠 보면 더 선명하다. 2016~2019년과 2022~2026년을 비교하면, AI 고노출 업종에 새로 들어온 청년은 월평균 3만 2,600명에서 2만 9,100명으로 11% 줄었다. 같은 업종에서 상용직을 그만두고 미취업으로 나간 청년은 3,700명에서 4,900명으로 32% 늘었다. 반면 노출도가 낮은 업종은 유입이 4만 7,500명에서 4만 2,700명, 유출이 6,600명에서 7,000명으로 거의 그대로였다.
실업률에서도 순서가 뒤집혔다. 2022년 11월 이후 대졸 청년의 평균 실업률은 7.0%로 전문대졸 이하 청년(5.4%)보다 1.6%p 높다. 과거에는 비슷했고, 30~59세에서는 여전히 대졸이 더 낮다. 그 역전이 청년층에서만 일어났다.
<h2>AI가 대신하는 것은 일자리가 아니라 과업이다</h2>
한국은행이 찾은 이유는 둘이다. 하나는 AI가 ‘자동화’로 쓰일 때만 청년 고용이 줄었다는 것이다. 자동화 비중이 높은 업종일수록 청년 고용 감소가 컸고, 사람의 일을 돕는 ‘증강’ 비중이 높은 업종에서는 그런 패턴이 없었다. 다른 하나는 AI가 주로 쓰이는 자리에 사회 초년생이 앉는다는 것이다. 자료 검색과 정리, 문서 초안, 기초 분석, 번역, 단순 코딩은 규칙대로 하는 인지 업무이고, 사회 초년생이 처음 맡는 일과 겹친다.
반대편 숫자도 있다. 한국은행은 “청년층은 AI를 적극적으로 활용하고 새로운 기술에 대한 적응력도 높은 만큼, 장기적으로 생산성 향상과 새로운 일자리 창출의 주요 수혜자가 될 수 있다”고 적었다. 증강 비중이 가장 높은 업종에서는 청년 고용 감소가 오히려 완만했다. AI를 쥔 청년이 이기는 쪽도 이 표 안에 있다.
보고서는 이렇게 적는다. “AI는 주니어의 정형화된 업무를 일부 대체하는 동시에 시니어의 판단과 생산성을 보완함으로써 기업의 노동수요를 경력자에게 상대적으로 유리하게 변화시킬 수 있다.” 개별 기업에 신규 채용을 줄이는 선택은 합리적이다. 그러나 많은 기업이 같은 선택을 하면, 청년이 첫 직장에서 경험을 쌓아 숙련자로 성장하는 사다리의 첫 칸이 함께 사라진다. 보고서는 이걸 ‘인재 파이프라인 문제’라고 불렀다.
<h2>한계를 먼저 적는다 — 이것은 인과가 아니다</h2>
여기서 한 발 멈춰야 한다. 한국은행도 스탠퍼드도 ‘AI가 청년 일자리를 줄였다’고 단정하지 않았다. 한국은행은 “최근의 청년고용 위축은 AI라는 단일 충격보다 기존의 경력직 중심 채용 확대에 재택근무 확산과 AI 도입이 순차적으로 겹쳐지면서 나타난 복합적인 변화”이고 “AI는 청년고용 위축의 ‘원흉’이라기보다 기존에 진행되던 채용과 업무방식의 변화를 가속하거나 증폭하는 요인으로 보는 것이 합당하다”고 적었다. 팬데믹 뒤 과잉 채용의 정상화, 수시 채용, 기업 내부 교육 약화도 함께 작동했다.
미국 자료도 같은 경고를 단다. 스탠퍼드 디지털경제연구소의 브린욜프손·찬다르·첸은 2026년 8월 개정 보고서 「Canaries in the Coal Mine?」에서 ADP 급여자료를 2026년 6월까지 봤다. 22~25세 AI 고노출 직종 고용은 노출도가 낮은 또래의 추세를 따랐다면 있었어야 할 자리보다 19% 낮다. 2022년 11월부터 2026년 6월까지 상위 두 분위의 22~25세 고용은 11% 줄고 하위 세 분위는 10% 늘었다. 35~49세에는 격차가 없었다. 조정은 해고가 아니라 신규 채용을 줄이는 쪽에서 일어났다.
저자들은 스스로 “조기 경보용 서술적 사실”이라며 인과 추정이 아니라고 못 박는다. 교육을 통제하면 격차가 줄고, 일부 추세는 ChatGPT 이전부터 있었다. 국가데이터처의 11월 고용동향(청년 고용률 43.2%·20~24세 40.0%·25~29세 71.9%, 21편에서 다룬 표다)도 AI와의 인과를 말하지 않는다. 숫자는 방향을 가리키고, 이유는 아직 입증되지 않았다. 그 둘을 구분하는 것이 이 주제에서 가장 지켜야 할 선이다.
일할 의사가 없어서가 아니다. 12월 24일 국가데이터처 「한국의 사회동향 2026」은 쉬었음 청년의 67.6%가 경제활동 의사가 있다고 전한다(구직 애로 43.9%, 자발적 과도기 23.7%). 그래도 이 숫자도 AI와의 인과를 말하지 않는다. 숫자는 방향을 가리키고, 이유는 아직 입증되지 않았다. 그 둘을 구분하는 것이 이 주제에서 가장 지켜야 할 선이다.
<h2>정부의 답은 장려금이다. 그런데 장려금은 일자리가 있을 때 주는 돈이다</h2>
정부는 12월 22일 국무회의에서 「국민일자리 프로젝트」를 확정했다. 2027년 11조 5,000억 원, 239만 명+α, 그중 청년 79만 명+α다. 청년일자리도약장려금은 올해 10만 5,000명에서 16만 명으로 늘고, 수도권 취업 청년에게도 2년간 480만 원의 근속지원금이 새로 붙는다(대기업 제외). 비수도권은 2년간 1,440만~1,800만 원, 조선·건설업 취업자는 600만 원을 더 받는다. K-뉴딜 아카데미는 1만 명에서 5만 명으로, 장기 인턴형 일경험은 3,000명(4~6개월)으로 늘린다.
현장의 숫자는 더 빠르게 움직인다. 국가데이터처 경제활동인구조사 청년층 부가조사 마이크로데이터를 분석한 매일경제 12월 25일 보도에 따르면, 최근 1년 안에 처음 직장에 들어간 청년(만 15~34세)의 평균 나이는 2017년 23.82세에서 올해 25.06세로 늘었다. 첫 직장에서 1년 이하 계약직으로 일한 비중은 19.7%에서 28.6%로, 비자발적 퇴사 비중은 16.1%에서 21.2%로 올랐다. 상반기 채용 공고는 2024년 4만 3,953건에서 2026년 2만 2,438건으로 반 토막 났고, 정규직 비중은 71%에서 50%로 떨어졌다.
이 돈은 어디로 가는가. 대부분은 직장에 들어간 사람과 그를 뽑은 기업에 간다. 한국은행이 권한 것은 반대 방향이다. “청년고용 지원정책은 단순한 인원 기준의 채용보조금에서 훈련과 경력 축적을 지원하는 방식으로 전환할 필요가 있다”며 “‘채용보조금’이 아니라 ‘경력 형성 지원금’으로 설계하면, 기업이 단기적인 인력 충원보다 장기적인 인재 파이프라인을 구축하도록 유도할 수 있다”고 적었다. 임금뿐 아니라 멘토링에 들어간 선배의 시간, 현장 프로젝트 운영비까지 지원하고, 숙련 향상·고용 유지·정규직 전환 같은 성과와 연계하라는 것이다.
이 대목이 질문 목록의 1위와 2위를 동시에 건드린다. 재교육과 경력 형성은 첫 직장을 얻은 뒤에야 시작할 수 있는 일이다. 청년이 들어갈 첫 문이 좁아지는데 장려금만 키우면, 돈은 늘고 문은 그대로인 풍경이 된다.
<h2>산업화 시대의 문법으로는 답할 수 없는 질문들</h2>
김영훈 고용노동부 장관은 9월 9일 녹서 논의체 발족식에서 “산업화 시대의 기존 문법으로는 새로운 시대를 온전히 담아낼 수 없으며, AI 시대에 맞는 ‘새로운 사회계약’이 필요하다”고 했다. 그리고 “질문이 대화가 되고, 대화가 합의가 되고, 그 합의가 새로운 제도가 되도록 하겠다”고 했다. 논의체에는 한국노총·민주노총, 한국경총·한국경제인협회, 청년유니온·한국비정규직노동단체네트워크(한비네), 경제·경영·정치·사회·노동법 전문가가 모였다. 좌장은 강성진 한국경제학회장이다.
국민이 던진 질문 중 논의체가 고른 우수작 다섯 개를 보면 답이 어디에 있어야 하는지가 보인다. “AI가 일반적인 업무를 대신하고 노동자들은 AI가 해결하지 못하는 악성 민원이나 어려운 일만 하게 된다면, 노동자를 어떻게 보호해야 할까?” “AI 도입으로 인한 기업의 이익이 늘어난다면, 임금 인상, 근로시간 단축, 재교육 중 어디에 재투자해야 할까?” 우수작에는 “협력사의 생산 데이터와 노동자의 숙련을 학습한 AI가 이익을 냈다면, 그것은 원청의 투자 성과인가, 함께 만든 가치인가?”라는 질문도 올랐다.
다섯 질문은 훈련비나 장려금의 액수를 묻지 않는다. AI가 만든 이익을 누구 몫으로 돌리느냐, AI가 못 하는 일만 남은 노동자를 누가 지키느냐, 첫 직업을 가르치는 학교가 무엇을 가르쳐야 하느냐를 묻는다. 이 질문들이 내년 초 녹서에 실려 사회적 대화의 의제가 되려면, 정부는 예산 배분표가 아니라 이익 배분의 규칙을 꺼내야 한다.
<h2>스물두 살의 질문</h2>
2023년 2월, 나는 고등학교를 졸업하자마자 입대했다. 2024년 9월 전역해 그해 마지막 날 서울로 왔고, 2025년은 소프트웨어 교육과정에, 2026년은 한 회사의 전략기획실 AI 전환 업무에 썼다. 올해 스물두 살, 10월 말 1인 사업체를 열었다. 지금 내 일의 상당 부분은 초안을 잡고 정리하고 문서를 다듬는 것이다. 이 일을 나는 매일 AI에게 함께 맡긴다. AI가 신입사원의 일을 대신하는 것과, 한 사람이 AI로 신입사원 몫의 일을 하는 것은 같은 기술의 앞뒷면이다.
그래서 이 질문이 남는다. AI가 가져간 그 초급 업무는, 청년에게는 경력의 첫 칸이었다. 그 칸을 ‘재교육’이라는 이름의 교실로 되돌려 놓을 수는 없다. 재교육은 이미 들어간 사람을 위한 제도다. 들어가려는 청년에게는, AI가 대신할 수 없는 일을 실습으로 시키고 선배가 옆에서 짚어 주는 자리가 먼저다. 한국은행이 ‘채용보조금이 아니라 경력 형성 지원금’이라고 부른 그 자리다.
질문 하나 남깁니다. AI가 첫 일자리를 먼저 지운다면, 고용노동부가 할 다음 일은 청년을 다시 가르치는 일일까, 청년이 첫 경력을 쌓을 자리를 만드는 일일까.`,
  },
  {
    slug: "youth-labor-mobility-capital-or-home",
    lang: "ko",
    date: "2026-12-24",
    topic: "청년 일자리·지역 이동",
    title: "수도권으로 간 청년 61.9%, 남은 청년 35.7%",
    subtitle: "국가데이터처 「2017~2024년 소득이동통계 청년층 노동시장 이행기 분석 결과」(12.21) — 8년 추적 1,149만 명, 8년 연속 미취업 비수도권 잔류 18.0% vs 수도권 이동 7.2%",
    summary: "12월 21일 국가데이터처가 내놓은 「2017~2024년 소득이동통계 청년층 노동시장 이행기 분석 결과」는 같은 청년을 8년간 쫓은 패널 표다. 2023년 미취업 청년이 이듬해 일자리를 잡은 비율은 비수도권에 남으면 35.7%, 수도권으로 옮기면 61.9%였다. 8년 내내 소득이 없었던 청년은 16.2%, 비수도권 잔류 18.0% 대 수도권 이동 7.2%. 2017년 저소득층의 18.9%는 8년 뒤에도 저소득이었다. 이동은 계단이지 해법이 아니다.",
    author: "김유빈 · 아뜰리에 AX 대표 · 청년 노동시장·지역 이동 데이터 분석",
    note: "이 글은 국가데이터처(국가데이터연구원 정책통계연구실) 「2017~2024년 소득이동통계 청년층 노동시장 이행기 분석 결과」(2026-12-21, 55쪽) 원문 PDF를 직접 내려받아 확인하고, 서울신문·파이낸셜뉴스·매일경제·부산일보의 2026-12-21~22 보도와 대조해 2026-12-24 기준으로 쓴 개인 의견입니다. 수치는 행정자료(국세청 소득·취업활동통계등록부)를 연계해 전체 청년층의 20% 표본을 2017년(22~39세)부터 2024년(29~46세)까지 8년간 추적한 값입니다. '등록취업자'는 국세청 기록상 해당 연도에 한 달이라도 근로·사업소득이 있는 사람, '등록미취업자'는 그런 소득이 없는 사람이며 설문 기반 고용동향의 실업자·비경제활동인구와 다릅니다. 저소득계층은 중위소득의 2/3 미만, 고소득계층은 중위소득의 1.5배 초과, 양질의 일자리계층은 고용이 안정된(상시직 등) 고소득계층입니다. 권역별 수치는 8년간 같은 지역에 머문 지역비이동자, 이동 유형별 수치는 2년(지속률은 8년) 거주지 이동 기준입니다. 1.3%(약 15만 명)·76만 명·2.7%포인트·10.8%포인트 같은 값은 원문 통계표의 값으로 계산했고, 서울 인구(1970년 543만 명→1980년 836만 명)는 통계청 인구총조사, 최바울 실장 발언은 서울신문 2026-12-22 보도를 근거로 했습니다.",
    body: `<p>2024년 12월 31일, 나는 대구에서 서울로 왔다. 고등학교까지 대구에서 다녔고, 군 복무를 마치고 넉 달쯤 지난 해의 마지막 날이었다. 짐은 가방 두 개였다. 그해 한 해 동안 비수도권에서 수도권으로 거처를 옮긴 22~39세 청년은 전체 청년층의 1.3%(약 15만 명), 반대 방향으로 간 청년은 0.9%였다.</p>
<p>12월 21일 낮 12시, 국가데이터처가 「2017~2024년 소득이동통계 청년층 노동시장 이행기 분석 결과」를 냈다. 행정자료에서 전체 청년층의 20%를 표본으로 잡아 2017년부터 2024년까지 여덟 해 동안 같은 사람을 쫓은 표다. 2017년에 22~39세였던 청년은 2024년에 29~46세가 된다. 1,225만 명으로 출발해 2024년에 1,149만 명이 남았다. 이름은 '청년층'이지만 표의 끝자락 나이는 마흔여섯이고, 시작과 끝 사이에 사라진 청년이 일흔여섯만 명이다.</p>
<h2>탈출률 61.9%와 35.7% — 같은 해, 두 갈래</h2>
<p>표에서 가장 먼저 멈추는 줄은 '등록미취업상태 탈출률'이다. 2023년에 국세청 기록상 노동소득이 없던 청년 가운데 2024년에 소득이 생긴 사람의 비율이다. 전국 평균은 37.1%. 그런데 이 한 숫자를 거처가 어디였는지에 따라 나누면 이렇게 갈린다. 비수도권에 남은 청년 35.7%, 비수도권에서 수도권으로 옮긴 청년 61.9%다.</p>
<p>같은 해 권역별로 보면 수도권 37.6%, 대경권 34.1%다. 8년 전 미취업자 가운데 2024년까지 소득이 한 번도 잡히지 않은 사람은 전국에서 16.2%였다. 비수도권에 남은 청년은 18.0%, 비수도권에서 수도권으로 옮긴 청년은 7.2%였다. 대구·경북에 남은 청년은 19.8%로 가장 높았고 수도권은 16.5%로 가장 낮았다.</p>
<p>여덟 해를 버틴 두 줄이 이렇다. 비수도권에 남으면 다섯 명 중 한 명 가까이가 8년 동안 일자리 소득이 없었고, 수도권으로 옮기면 열넷 명 중 한 명이다. 같은 8년, 같은 사람들이다.</p>
<h2>저소득은 더 오래 머문다</h2>
<p>2017년에 중위소득의 3분의 2도 못 버는 저소득계층이던 청년의 18.9%가 2024년에도 저소득계층이었다. 남자 14.7%, 여자 23.9%다. 거주지를 옮긴 사람과 옮기지 않은 사람의 차이는 미취업보다 더 크다. 비수도권에 남은 청년 20.6%, 비수도권에서 수도권으로 옮긴 청년 11.6%다. 대경권 22.6%가 가장 높고 수도권 19.3%가 가장 낮았다.</p>
<p>2017년에 일용직·노무제공자·프리랜서처럼 고용까지 불안정한 저소득층이던 청년 100명 가운데 8.8명은 2024년에도 그 자리에 있었다. 남자 5.7%, 여자 12.7%다. 2017년 저소득층 100명 가운데 열여덟 명은 8년 뒤에도 저소득이었고, 그중 고용까지 불안정했던 사람은 8년을 그 자리 위에서 보냈다는 뜻이다.</p>
<h2>8년이 지나도 위로 가는 문은 그대로다</h2>
<p>성장 쪽 표는 더 조용하다. 2018년 고소득계층 진입률은 9.9%, 2024년은 9.7%였다. 양질의 일자리계층(고용이 안정된 고소득 일자리) 진입률은 2018년 9.2%, 2024년 9.2%로 여덟 해 동안 한 자리 그대로다. 2024년 청년층 1,149만 명 가운데 고소득계층 진입자는 6.3%, 양질 일자리 진입자는 6.1%였다.</p>
<p>위에 있던 사람은 지켰다. 2017년 고소득계층의 50.5%, 양질 일자리계층의 51.0%가 2024년까지 그 자리를 지켰다. 남자 54.2%·54.9%, 여자 40.9%·40.9%다. 여자 청년은 미취업 지속률 18.4%로 남자(13.0%)보다 높고, 8년 취업 지속률 69.1%로 남자(83.3%)보다 낮다. 이행의 모든 문에서 여자가 먼저 걸린다.</p>
<p>2024년 청년층 가운데 수도권 비이동자는 54.8%였다. 2017년 52.1%에서 2.7%포인트 늘었다. 같은 기간 지역별 비중은 대경권 8.6%에서 8.0%, 동남권 14.2%에서 12.8%로 줄었다. 8년 동안 내내 같은 지역에 있던 사람은 수도권 48.3%, 비수도권 40.4%, 비수도권에서 수도권으로 옮긴 사람 5.1%였다.</p>
<h2>반대편 숫자 — 수도권에서 지방으로 간 청년이 1등인 표도 있다</h2>
<p>보고서는 한 방향만 보여주지 않는다. 2024년 고소득계층 진입률이 가장 높은 이동 유형은 수도권에서 비수도권으로 옮긴 청년 10.6%였고, 비수도권 비이동자는 9.2%로 가장 낮았다. 양질 일자리 진입률도 수도권에서 비수도권으로 간 청년이 10.0%로 가장 높았다. 고소득 지속률은 대경권 53.5%, 비수도권 비이동자 51.4%가 높았고, 양질 일자리 지속률도 대경권 54.0%, 비수도권 비이동자 51.9%가 가장 높았다.</p>
<p>데이터처는 그 이유를 "울산·창원 등 제조업이 강한 지역으로 이동한 남성"이 고소득 계층에 진입한 데서 찾았다. 서울로 가는 것만이 답이 아니라는 반대 사례가 이 표 안에 함께 들어 있는 것이다. 서울신문과의 인터뷰에서 최바울 국가데이터연구원 정책통계연구실장은 "청년 개인 입장에선 고소득의 안정적인 일자리를 지속하는 게 바람직하지만, 한편으로는 저임금 일자리에 있는 청년들이 상위 계층으로 이동하는 데 제약이 될 수 있다는 점에서 양면성이 있는 지표"라고 말했다. 그리고 "지방으로 청년 유입을 유도하려면 여성 일자리까지 고려한 양질의 일자리 확대 정책이 필요하다"고 덧붙였다.</p>
<h2>'서울로 가라'가 답이 아닌 이유</h2>
<p>이 표를 읽고 고개를 끄덕이는 방식은 두 가지다. 하나는 청년더러 "서울로 가라"고 말하는 것이고, 다른 하나는 "지방에 남아라"고 말하는 것이다. 둘 다 틀렸다. 수도권 안에서도 2024년 고소득계층 진입률은 10.0%, 양질 일자리 진입률은 9.5%다. 열 명 중 한 명이다. 수도권으로 옮기면 8년 연속 미취업의 확률이 18.0%에서 7.2%로 줄지만, 그 문을 지나면 남는 것은 다시 9.5%의 문이다. 고용이 불안정한 저소득층에 8년 머문 비율은 수도권 비이동자 9.7%가 가장 높았고, 비수도권에서 수도권으로 갔다가 돌아온 청년 3.5%가 가장 낮았다. 이동은 계단이지 해법이 아니다.</p>
<p>역사는 50년 전과 크게 다르지 않다. 1970년 7월 7일 경부고속도로가 문을 열었고, 그해 서울 인구는 543만 명에서 10년 뒤 836만 명이 됐다. 2004년 국가균형발전특별법이 만들어지고, 2005년 행정중심복합도시특별법, 2012년 7월 세종특별자치시 출범, 2014년까지 공공기관 이전이 이어졌다. 균형발전 정책이 시작된 지 20년이 지난 2024년, 청년의 절반을 넘는 54.8%가 이동 없이 수도권에 머문다. 정책이 세운 도시로 청년이 가지 않는다면, 문제는 청년의 선택이 아니라 청년이 남아 일할 수 있는 산업의 유무(有無)다.</p>
<h2>이 표가 말하지 않는 것</h2>
<p>한계도 적어야 한다. 이 표는 국세청 기록에 근거한 행정자료다. 1년에 한 달이라도 근로·사업소득이 잡히면 '등록취업자'가 되므로, 여기서 말하는 '등록미취업자'는 고용동향의 실업자나 비경제활동인구와 다르다. 소득이 전혀 없는 청년 가운데에는 일하지 않는 상태를 스스로 택한 사람도 섞여 있다. 분석은 2017~2024년으로, 자료가 확정된 시점까지 약 2년의 시차가 있다. 권역별 수치는 8년 동안 같은 지역에 머문 '지역비이동자'만 대상으로 삼았다. 이동의 이유도, 이동 뒤의 만족도도, 하루 몇 시간을 일했는지도 이 표에는 없다.</p>
<h2>스물두 살의 주소지</h2>
<p>2017년에 22세였던 사람은 1995년생이다. 나보다 일곱 살 위다. 2004년생인 나는 그 해에 열세 살이었고, 이 표의 어느 칸에도 들어가지 않는다. 이 표의 '이동자'는 내가 아니다. 다만 2024년 12월 31일 대구에서 서울로 온 내가 이 통계의 다음 판에 들어간다면, 어느 칸에 놓일지는 이미 정해져 있다. 수도권에 머문 사람, 실수 없이 8년을 버틴 사람. 이 표가 서 있는 자리다.</p>
<p>이 표를 읽고 나면 '청년의 노력'이라는 말이 조금 달라 보인다. 같은 8년 동안 비수도권에 남은 청년(18.0%)과 수도권으로 옮긴 청년(7.2%) 사이에 벌어진 10.8%포인트의 차이는, 누가 더 게을렀는지로 설명되지 않는다. 공간적 미스매치(spatial mismatch)라는 말이 있다. 일자리는 있는데 그 일자리가 사는 곳과 다른 곳에 있어, 청년이 일자리를 좇아 주소지를 옮기거나, 일자리를 잃는 상태다. 이동은 그 미스매치를 푸는 개인의 비용이고, 정책이 풀어야 할 것은 그 비용이 왜 개인에게 청구되는지다. 설명되지 않는 차이는, 정책이 어디를 봐야 하는지를 가리킨다.</p>
<p>질문 하나 남깁니다. 지방에 남은 청년에게 필요한 것은 '떠나지 마라'는 말일까, 남아도 되는 일자리일까. 그리고 서울로 온 청년에게 필요한 것은 '왔으니 알아서'일까, 이동 그 자체를 받쳐 주는 제도일까.</p>`,
  },
  {
    slug: "franchise-stores-up-people-down",
    lang: "ko",
    date: "2026-12-24",
    topic: "프랜차이즈·가맹사업",
    title: "가게는 1만 1,551개 늘고, 사람은 7만 9,368명 빠졌다",
    subtitle: "국가데이터처 「2025년 프랜차이즈(가맹점) 통계 결과(잠정)」(12.24) — 가맹점 358,664개(+3.3%), 종사자 1,037,667명(-7.1%), 가맹점당 2.89명",
    summary: "12월 24일 국가데이터처가 「2025년 프랜차이즈(가맹점) 통계 결과(잠정)」을 냈다. 가맹점은 358,664개로 1년 새 1만 1,551개(3.3%) 늘었지만 종사자는 1,037,667명으로 7만 9,368명(-7.1%) 줄었다. 가맹점 하나에 붙는 종사자는 3.22명에서 2.89명으로 10.1% 줄어 3명 아래로 내려왔다. 점포당 매출은 5년 만에 줄었고, 종사자 1인당 매출은 10.2% 늘었다. 가게는 늘고 그 가게를 지키는 사람은 줄었다.",
    author: "김유빈 · 아뜰리에 AX 대표 · 프랜차이즈·자영업 데이터 분석",
    note: "이 글은 국가데이터처 「2025년 프랜차이즈(가맹점) 통계 결과(잠정)」(2026-12-24, 22쪽) 원문을 직접 내려받아 확인하고, 연합뉴스·뉴스1·뉴스핌·중앙일보·이데일리의 2026-12-24 보도와 대조해 2026-12-24 기준으로 쓴 개인 의견입니다. 수치는 2025년 말 기준 가맹점·종사자 수(연말 기준)와 2025년 1월 1일~12월 31일 매출액(연간 실적)의 잠정치이며, 가맹본부·직영점·콜택시 등은 제외됩니다. 2025년부터 교육서비스업이 업종에 추가되어 2024년 수치도 시계열 비교용으로 다시 산출되었습니다(가맹점 313,880개→347,113개). 2013년 151,091개와의 비교, 2.4배·서울 가맹점당 종사자(3.43명)·9.3%·0.35명 같은 비율은 원문 통계표의 값을 나눠 계산한 값이고, 2020년 -5.2%·-8.8%, 17개 시도, 업종별 14개·10개 같은 보도 인용은 해당 보도를 근거로 했습니다.",
    body: `<p>오늘 점심, 서초동 집 근처의 프랜차이즈 김밥집에서 김밥 한 줄을 사 들고 나왔다. 계산하고 김을 말고 국을 붓는 사람이 카운터 안에 한 명뿐이었다. 손님이 나가고 나서 그 한 사람이 남은 의자를 하나 접는 걸, 유리문이 닫히기 전까지 봤다.</p>
<p>그 한 사람의 하루를 숫자로 옮긴 표가 오늘 낮 12시에 나왔다. 국가데이터처 「2025년 프랜차이즈(가맹점) 통계 결과(잠정)」다. 첫 표부터 눈이 멈춘다. 가맹점은 35만 8,664개로 1년 전보다 1만 1,551개(3.3%) 늘었다. 그런데 가맹점 종사자는 103만 7,667명으로 7만 9,368명(-7.1%) 줄었다. 가게가 만 개 넘게 새로 생겼는데, 그 가게에 서 있던 사람은 여덟만 명 가까이 빠졌다. 가맹점 하나에 붙는 종사자는 3.22명에서 2.89명으로 0.32명(-10.1%) 줄어 3명 아래로 내려왔다.</p>
<p>종사자 감소는 5년 만이고, 2013년 통계를 만들기 시작한 뒤 가장 큰 폭이다. 코로나19로 가게들이 흔들렸던 2020년의 -5.2%보다 더 깊다. 뉴스핌 보도에 따르면 17개 시도에서 예외 없이 가맹점은 늘고 종사자는 줄었다.</p>
<h2>한식은 가맹점이 12.4% 늘었는데, 사람은 7.3% 빠졌다</h2>
<p>19개 업종 가운데 종사자가 줄어든 곳은 14개다. 가장 많이 늘어난 업종에서 가장 많이 빠졌다. 한식 가맹점은 6,753개(12.4%) 늘어 6만 1,162개가 됐지만, 종사자는 1만 2,665명(-7.3%) 줄었다. 가맹점당 종사자는 3.19명에서 2.63명으로 17.5% 감소했다. 커피·비알코올음료도 가맹점이 1,928개(5.6%) 늘고 종사자는 1만 351명(-7.4%) 줄어 4.02명에서 3.53명이 됐다.</p>
<p>줄어든 종사자 7만 9,368명 가운데 5만 2,295명(65.9%)이 편의점·한식·김밥·간이음식·커피 네 업종에서 나왔다. 편의점은 종사자가 1만 7,865명(-8.4%) 줄어 20만 명 아래(19만 4,584명)로 내려왔고, 김밥·간이음식은 1만 1,414명(-18.6%), 생맥주·기타주점은 8,035명(-21.9%) 줄었다. 반대로 의약품(가맹점 +12.4%, 종사자 +12.9%), 안경·렌즈(+7.1%, +9.8%), 자동차수리(+2.6%, +3.5%) 등 5개 업종은 둘 다 늘었다.</p>
<p>업종 19개 중 10개는 이미 가맹점당 종사자가 3명 아래다. 가장 낮은 가정용 세탁이 1.25명, 가공식품 1.43명, 치킨 1.97명, 문구점 1.97명, 여가·학습공간 1.98명이다. 1년 전 2.08명이던 치킨은 이번에 '둘' 아래로 내려왔다.</p>
<h2>매출은 2.4% 늘었는데, 점포당은 5년 만에 줄었다</h2>
<p>가맹점 전체 매출은 122조 2,000억 원에서 125조 742억 원으로 2.4% 늘었다. 그런데 가맹점 수가 3.3% 늘어난 속도에 미치지 못했으니, 점포당 매출은 3억 5,200만 원에서 3억 4,872만 원으로 0.9% 줄었다. 점포당 매출이 감소한 것은 2020년(-8.8%) 이후 5년 만이다. 매출 증가율은 2022년 18.5%, 2023년 9.9%, 2024년 6.8%, 2025년 2.4%로 네 해 연속 낮아졌다.</p>
<p>종사자 1인당 매출은 1억 940만 원에서 1억 2,050만 원으로 10.2% 늘었다. 사람이 빠진 만큼 남은 사람이 벌어들인 몫이 커진 것은 산수대로다. 문제는 그 산수가 누구의 몇 시간으로 채워졌는가다. 한식 점포당 매출은 3억 5,760만 원에서 3억 2,520만 원으로 9.1%, 여가·학습공간은 1억 9,670만 원에서 1억 6,490만 원으로 16.2% 줄었습니다. 손님이 줄어든 매장에서는 직원이 먼저 빠지고, 직원이 빠진 매장에서는 점주가 늦게까지 남는 것이겠죠.</p>
<h2>'면제된 자유'에서 '셋이 안 되는 가게'까지</h2>
<p>franchise라는 말은 중세 프랑스어로 '면제된 자유, 특권'을 뜻했습니다. 왕이 마을이나 길드에 세금과 규제의 일부를 면제해 주던 문서였죠. 19세기 미국에서 기계 회사들이 상표와 영업 방식을 빌려주는 계약으로 바뀌었고, 1950년대 맥도날드가 그것을 매뉴얼 산업으로 만들었습니다. 한국에 프랜차이즈가 들어온 것은 1979년 롯데리아가 서울에 첫 점을 연 때부터다. 그리고 1997년 IMF 외환위기 뒤의 대량 명퇴가 이 사업 모델을 서민의 창업 시장으로 옮겨 놓았다. 2013년 15만 1,091개였던 가맹점은 12년 만에 35만 8,664개로 2.4배가 됐다.</p>
<p>이 제도의 약속은 분명했습니다. 본사가 브랜드와 매뉴얼을 주고, 가맹점주가 가맹금을 내고 자기 이름의 가게를 하는 것. 그런데 이번 표는 그 계약의 끝을 보여줍니다. 본사는 점포 수로 성장하고, 점주는 점점 작아지는 매출을 혼자 감당합니다. 가맹점당 종사자 2.89명은 '직원 없는 가게'의 등장이 아니라, 한 사람이 두세 사람 몫을 하는 가게가 업계의 표준이 됐다는 뜻입니다.</p>
<h2>키오스크는 주문을 대신하지만, 김은 말지 못한다</h2>
<p>국가데이터처 관계자는 "최근 무인 매장과 키오스크를 많이 도입하면서 종사자 수가 감소한 것으로 보고 있다"고 했습니다. 다른 보도에서도 "저가 커피 전문점 등 소형 매장 중심으로 출점이 늘고 무인 매장과 키오스크 도입이 확대되면서"라는 설명이 나왔습니다. 가장 그럴듯한 가설이고, 아마 상당 부분 맞을 겁니다.</p>
<p>그런데 이 표에는 키오스크도, 무인점포도, 배달앱 매출도 따로 세는 칸이 없습니다. 사람이 줄고 매출이 늘었다는 두 숫자만으로 기계가 사람을 대신했다고 결론 내리면, 남은 한 사람이 늘어난 몫을 그대로 떠안은 가능성을 지워 버립니다. 키오스크가 이미 자리 잡은 편의점에서 1만 7,865명, 한식에서 1만 2,665명, 김밥에서 1만 1,414명이 빠졌습니다. 키오스크는 주문을 받을 뿐, 김을 말고 국을 붓고 설거지를 하지는 못하니까요.</p>
<p>'사람을 뽑을 수 없어서'라는 반론도 있을 겁니다. 인건비와 구인난이 종사자 감소의 이유라면, 그 이유는 이 표 바깥에 있습니다. 이 표는 결과만 적어 놓았을 뿐, 가맹점주와 알바생의 협상력이 어느 쪽으로 움직였는지는 말하지 않습니다.</p>
<h2>서울은 가맹점 +2,583개, 종사자 −1만 1,178명</h2>
<p>내가 사는 서울도 같은 방향입니다. 서울 가맹점은 57,095개에서 59,678개로 2,583개 늘었는데, 종사자는 215,601명에서 204,423명으로 1만 1,178명 줄었습니다. 가맹점당 종사자는 3.78명에서 3.43명으로 9.3% 감소했습니다. 경기도는 가맹점이 3,175개 늘고 종사자가 2만 4,706명 줄어, 증가 폭과 감소 폭 모두 전국에서 가장 컸습니다.</p>
<p>서울에는 전체 가맹점의 16.6%가 모여 있지만, 가게 하나를 지키는 사람의 수는 전국 평균보다 많습니다(3.43명, 전국 2.89명). 그 차이도 1년 사이 0.35명 줄었습니다.</p>
<p>한계도 적어야 합니다. 이 표는 잠정치(p)이고, 더 많은 자료가 2027년 상반기 국가통계포털(KOSIS)에 올라온 뒤 확정치는 5월에 나옵니다. 대상은 공정거래위원회 정보공개서에 등록된 가맹점 가운데 가맹본부와 직영점, 콜택시 등을 뺀 사업체입니다. 공정위의 「가맹사업현황」과는 작성 목적과 범위가 달라 같은 이름의 숫자도 다릅니다. 종사자 수는 2025년 12월 31일 기준 인원이고 매출액은 그해 1년 실적입니다. 2025년부터 교육서비스업이 업종에 들어가 2024년 수치도 다시 쓰였습니다(가맹점 313,880개 → 347,113개). 그래서 2013년부터 이어진 시계열의 끝과 이번 표의 증감률을 같은 줄로 읽으면 안 됩니다.</p>
<p>그리고 이 표에는 원인이 없습니다. 왜 7만 9,368명이 가맹점을 떠났는지, 키오스크가 그 자리를 얼마나 채웠는지, 점주가 하루 몇 시간을 더 서 있게 됐는지는 이 표 바깥의 일입니다. 숫자는 '무엇이 변했는지'만 말하고 '왜'는 우리가 채워야 합니다. 머릿수(headcount)는 세지만 근로시간은 세지 않는 표니까요.</p>
<p>저는 올해 10월 29일에 1인 사업체를 열었습니다. 직원은 없고 대표는 한 사람입니다. 프랜차이즈 가맹점과는 다른 형태지만, '한 사람이 몇 사람 몫을 하는 가게'라는 문장은 제 장부에도 남습니다. 다만 제 가게는 혼자 일한다는 것을 처음부터 알고 시작했습니다. 문제는 그 사실이 시작이 아니라 끝으로 밀려난 가게들입니다. 직원 셋을 두던 매장이 둘을 지나 한 사람이 되는 사이, 표에 남는 것은 매출 125조 742억 원이라는 합계뿐입니다.</p>
<p>이 표를 읽고 나면 '프랜차이즈 창업'이라는 말이 조금 달라 보입니다. 매뉴얼이 사람을 대신하고, 키오스크가 주문을 대신하고, 남은 한 사람이 그 변화의 비용을 몸으로 치르는 구조라면, 바꿔야 할 질문은 '가맹점을 얼마나 더 늘릴 것인가'가 아니라 '가맹점 하나에 몇 사람의 하루를 담을 것인가'겠죠.</p>
<p>질문 하나 남깁니다. 가맹점당 종사자가 3명 아래로 내려온 지금, 우리는 그 가게를 '사람이 없는 가게'라고 부를 것인가, '한 사람이 세 사람 몫을 하는 가게'라고 부를 것인가.</p>`,
  },
  {
    slug: "wage-25x-assets-58x",
    lang: "ko",
    date: "2026-12-24",
    topic: "자산불평등·청년 세대",
    title: "월급은 2.5배, 자산은 58.5배",
    subtitle: "국가데이터처 「한국의 사회동향 2026」(12.24) — 청년 가구주 순자산 1분위 1,915만 원, 5분위 11억 2,076만 원",
    summary: "12월 24일 국가데이터처가 「한국의 사회동향 2026」을 냈다. 2025년 청년 가구주(19~34세)의 순자산은 1분위 1,915만 원, 5분위 11억 2,076만 원으로 58.5배다. 같은 칸의 개인소득 격차는 2.5배, 가구소득은 3.5배였다. 전체 가구 순자산 상위 10% 점유율은 46.1%로 2012년 이후 가장 높고 하위 40%는 4.9%다. 자산 격차는 월급이 아니라 출발선에서 벌어진다.",
    author: "김유빈 · 아뜰리에 AX 대표 · 청년·자산불평등 데이터 분석",
    note: "이 글은 국가데이터처 「한국의 사회동향 2026」(2026-12-24, 국가데이터연구원) 원문 「1. 자산불평등 현황과 세대 간 이전 효과」(17~18쪽)와 1인 가구·주거 부분을 직접 내려받아 확인하고, 연합뉴스·뉴스핌·조선비즈·데일리안의 2026-12-24 보도와 대조해 2026-12-24 기준으로 쓴 개인 의견입니다. 수치는 국가데이터처 「가계금융복지조사」 원자료(2025)를 기반으로 한 2025년 기준값이며, 청년 가구주는 19~34세 가구주, 순자산 분위는 전체 가구 기준 분위입니다. 순자산 지니계수(0.629), 부동산자산 상대기여율(94.3%), 부모 자산 규모별 자녀 세대 이동 비율(10.4%·0.2%), 1인 가구 주거 지표는 보고서 도표와 언론 보도를 근거로 인용했습니다. 58.5배·2.5배·3.5배·36.9년·23.9년 같은 비율과 기간은 원문 표의 값을 나눠 계산한 값입니다.",
    body: `<p>12월 24일 낮, 국가데이터연구원이 「한국의 사회동향 2026」을 발표했다. 17쪽 「자산불평등 현황과 세대 간 이전 효과」(박영삼 고려대 노동문제연구소) 장의 표 하나에 시선이 걸린다. 「청년 가구주의 순자산 분위별 특성, 2025」. 다섯 칸의 순자산은 이렇게 적혀 있다. 1분위 1,915만 원, 2분위 9,814만 원, 3분위 23,482만 원, 4분위 45,096만 원, 5분위 11억 2,076만 원. 다섯 칸 전체 평균은 1억 5,612만 원이다. 맨 아래와 맨 위를 나누면 58.5배가 나온다.</p>
<p>같은 표의 바로 아래 줄이 더 이상하다. 개인소득이다. 1분위 2,981만 원, 5분위 7,594만 원. 차이는 2.5배다. 가구소득은 3,543만 원과 1억 2,270만 원으로 3.5배. 일해서 버는 돈은 두 배 반 차이인데, 손에 쥔 자산은 쉰여덟 배 차이다. 이 표는 '청년들이 가난하다'고 적지 않는다. 이미 갈라진 다섯 칸 사이의 거리를 적어 놓았을 뿐이다.</p>
<h2>58.5배는 월급으로 메워지지 않는다</h2>
<p>계산을 하나 해 본다. 1분위 청년 가구주가 5분위의 순자산(11억 2,076만 원)에 닿으려면 얼마나 걸릴까. 두 칸의 차이는 11억 161만 원이고, 1분위 개인소득 2,981만 원을 한 푼도 쓰지 않고 모은다고 가정하면 36.9년이 걸린다. 5분위와의 소득 차이(4,613만 원)를 전부 저축한다고 해도 23.9년이다. 스무 살에 시작해도 마흔넷이 지나야 겨우 따라붙는다는 뜻이다. 물론 월세도, 식비도, 사업 초기의 적자도 빠진 계산이죠.</p>
<p>그런데 이 격차는 저축의 속도로 설명되지 않습니다. 같은 표에 두 줄이 더 있다. 유배우 비율과 주택 자가 비율이다. 1분위의 유배우 비율은 8.5%, 5분위는 74.0%. 1분위의 자가 비율은 1.0%, 5분위는 46.7%다. 1분위 청년 가구주 100명 중 집을 가진 사람은 한 명이고, 결혼한 사람은 여덟 명 남짓입니다. 2017년의 1분위 유배우 비율은 28.6%, 자가 비율은 3.2%였다. 여덟 해 사이에 아래 칸의 결혼과 내 집은 더 멀어졌습니다.</p>
<h2>부모의 칸이 자녀의 칸을 정한다</h2>
<p>보고서 제목의 뒷줄은 '세대 간 이전 효과'다. 조선비즈와 연합뉴스가 전한 보고서의 분석을 보면, 부모 가구의 순자산이 상위 20%였던 청년 가구주 가운데 본인 가구의 순자산이 상위 40%에 든 비율은 10.4%였다. 반대로 부모 가구의 순자산이 하위 20%였던 청년은 그 비율이 0.2%에 그쳤다. 오십 배 차이다. 이 숫자는 청년이 얼마나 열심히 일했는지가 아니라, 어느 집에서 출발했는지를 보여준다.</p>
<p>신용 이력이 얇은 차주를 가리키는 말이 thin file입니다. 자산도 비슷합니다. 담보로 내놓을 집이 없으면 처음 시작하는 사업의 이자도 높아집니다. 청년 자산 격차는 게으름의 격차가 아니라 담보의 격차니까요.</p>
<h2>전체로 넓히면 46.1%와 4.9%</h2>
<p>청년만의 문제가 아니다. 같은 보고서에서 2025년 전체 가구의 순자산 상위 10% 점유 비중은 46.1%로 2012년 이후 가장 높았다. 2017년 41.8%에서 다시 올라왔다. 상위 1%는 12.9%, 상위 2~5%는 19.2%, 상위 6~10%는 14.0%다. 반대로 하위 40%는 2017년 5.9%에서 4.9%로 내려와, 상위 1%가 가진 순자산이 하위 40% 전체의 2.6배가 됐다. 중위 40%도 34.1%에서 30.5%로 줄었다. 보도가 전한 순자산 지니계수는 0.629로 2012년 이후 가장 높다.</p>
<p>원인은 표에 적혀 있다. 순자산 불평등에 대한 요인별 상대기여율에서 부동산자산이 94.3%(2025년), 금융자산은 16.0%다. 자산 불평등의 거의 전부가 집에서 나온다는 뜻이다. 그런데 2025년 1인 가구는 전체 가구의 36.6%인데 2024년 기준 주택 소유율은 32.0%로 전체 가구(56.9%)의 절반 수준이고, 임차 거주 비율은 61.8%로 전체(38.0%)보다 23.8%p 높다. 최저주거기준 미달률은 1인 가구 7.5%로 전체(3.8%)의 두 배이고, 수도권 청년 1인 가구는 10.9%다.</p>
<h2>반대편에 적힌 숫자들</h2>
<p>보고서는 한쪽만 보여주지 않는다. 먼저 OECD 비교다. 2023년 기준 한국의 순자산 상위 10% 점유 비중은 43.4%로 비교 대상 30개국 가운데 다섯 번째로 낮았다. 미국 75.2%(2022년), 덴마크 70.1%, 에스토니아 59.1%보다는 낮다. 소득 분배도 2024년 시장소득 지니계수 0.399, 처분가능소득 지니계수 0.325로 OECD 평균 수준이다. 다만 정부의 재분배 효과(0.074)는 OECD 국가 중 낮은 편으로 적혀 있다. '한국은 상대적으로 괜찮다'는 문장과 '2017년 이후 나빠졌다'는 문장이 같은 보고서 안에 함께 있습니다.</p>
<p>한계도 적어야 합니다. 이 표는 2025년 「가계금융복지조사」 원자료를 이용한 값이고, '청년 가구주'는 19~34세 가구주, '순자산 분위'는 전체 가구를 다섯으로 나눈 칸입니다. 청년끼리 줄 세운 순위가 아닙니다. 청년 가구주 중에는 부모와 따로 사는 1인 가구가 많고, 그만큼 자산이 적게 잡힙니다. 부동산 상대기여율 94.3%처럼 도표로만 제시된 수치는 언론 보도를 근거로 인용했습니다. 그리고 이 보고서는 2025년까지의 자료입니다. 2026년의 금리와 집값이 이 표를 어떻게 바꿀지는 다음 해 보고서에나 적힙니다.</p>
<h2>이십이 살의 첫 장부</h2>
<p>제 나이는 올해 22세입니다. 이십 대 중반도 아니고, 청년 가구주 1분위의 평균 순자산 1,915만 원에도 못 닿을 가능성이 큽니다. 사업자등록증의 개업일은 2026년 10월 29일이고, 아직 첫 장부는 적자 쪽에 서 있습니다. 이 표의 다섯 칸은 저를 아직 어느 칸에도 넣지 않습니다. 다만 어느 칸으로 가느냐를 정하는 줄은 이미 그어져 있다는 걸 알려줍니다. 1분위 청년 가구주 100명 중 집을 가진 사람이 한 명이라는 숫자가, 그중 하나일 수도 있는 자리입니다.</p>
<p>이 표를 읽고 나면 '열심히 모아라'는 말이 조금 이상하게 들립니다. 58.5배는 월급이 아니라 출발선에서 만들어진 숫자이고, 부모의 칸이 자녀의 칸을 정하는 비율이 0.2%에서 10.4%로 바뀌는 표 안에서 개인의 노력은 비율을 조금 옮길 뿐입니다.</p>
<p>질문 하나 남깁니다. 청년 자산 형성 정책이 성과를 말할 때, 자산을 얼마나 모았는지가 아니라 몇 분위에서 몇 분위로 옮겼는지를 보여 주는 지표는 어디에 있는가.</p>`,
  },
  {
    slug: "smallest-loan-highest-delinquency",
    lang: "ko",
    date: "2026-12-24",
    topic: "금융·개인사업자 부채",
    title: "가장 적게 빌린 사장님이 가장 먼저 밀렸다",
    subtitle: "국가데이터처 「2025년 일자리행정통계 개인사업자 부채(잠정)」(12.24) — 29세 이하 평균 대출 5,162만 원, 연체율 1.32%로 전 연령대 1위",
    summary: "12월 24일 국가데이터처가 「2025년 일자리행정통계 개인사업자 부채(잠정)」을 냈다. 개인사업자 평균 대출은 1억 7,872만 원으로 0.2% 줄었지만, 연체율은 1.16%로 네 해 연속 올라 처음 1%를 넘었다. 29세 이하 평균 대출은 5,162만 원으로 전 연령대에서 가장 적은데 연체율은 1.32%로 가장 높다. 대출잔액 1천만 원 미만 칸은 3.01%, 비은행대출은 2.45%다. 평균은 빚의 크기를 말하지만, 어디서 먼저 밀리는지는 말하지 않는다.",
    author: "김유빈 · 아뜰리에 AX 대표 · 개인사업자 부채·금융 데이터 분석",
    note: "이 글은 국가데이터처 「2025년 일자리행정통계 개인사업자 부채(잠정)」(2026-12-24, 44쪽) 원문의 요약(1~2쪽)·통계표(13~34쪽)·부록(37~39쪽)을 직접 내려받아 확인하고, 연합뉴스·뉴스핌의 2026-12-24 보도와 대조해 2026-12-24 기준으로 쓴 개인 의견입니다. 수치는 2025년 12월 말 기준 잠정치이며 확정치는 2027년 8월 말 국가통계포털(KOSIS)에 수록될 예정입니다. 비중(29세 이하 평균 대출의 50대 대비 25.2%, 비은행 비중 46.2% 등)은 원문 표의 값을 나눠 계산한 값입니다. 이 통계는 은행·비은행 금융기관의 가계대출(카드대출 포함)과 개인사업자대출만 포함하며, 임대보증금·대부업체 대출·사채는 제외합니다.",
    body: `<p>12월 24일 정오, 국가데이터처가 「2025년 일자리행정통계 개인사업자 부채(잠정)」을 내놨다. 44쪽짜리다. 기준 시점은 2025년 12월 31일. 첫 장 요약의 연령별 표에서 눈이 멈춘 줄은 '29세 이하'다. 평균 대출 5,162만 원. 전년보다 5.9%(321만 원) 줄어 전 연령대에서 감소 폭이 가장 컸다. 바로 옆 칸의 연체율은 1.32%다. 30대 1.03%, 40대 1.21%, 50대 1.24%, 60대 1.09%, 70세 이상 1.07%. 여섯 줄 가운데 빌린 돈이 가장 적은 줄에 가장 높은 숫자가 붙어 있다.</p>
<h2>평균 1억 7,872만 원이라는 문장</h2>
<p>보도 첫 줄은 "개인사업자 평균 대출 1억 7,872만 원, 전년 대비 0.2%(-40만 원) 감소"다. 틀린 문장이 아니다. 그런데 그 0.2%가 어디서 왔는지를 표는 나눠 보여준다. 가계대출이 7,826만 원으로 1.4%(110만 원) 줄었고, 사업자대출은 1억 46만 원으로 0.7%(70만 원) 늘었다. 기관별로도 은행대출은 1억 433만 원으로 0.6% 줄고, 비은행대출은 7,439만 원으로 0.3% 늘었다. 2021년과 견주면 가계대출은 8,654만 원에서 828만 원 줄었고 사업자대출은 9,062만 원에서 984만 원 늘었다. 평균 대출에서 사업자대출이 차지하는 몫은 51.1%에서 56.2%로 커졌다.</p>
<p>즉 '빚이 줄었다'는 제목의 절반은 가계 쪽 이야기입니다. 사업을 굴리려고 빌린 돈은 오히려 늘었고, 그 돈의 무게는 다른 표에 따로 적혀 있습니다.</p>
<h2>연체율 1.16%, 네 번 올라 1%를 넘었다</h2>
<p>연체율(대출잔액 기준)은 1.16%로 전년보다 0.19%p 올랐다. 이 보도자료가 보여주는 시계열은 이렇다. 2021년 0.31%, 2022년 0.36%, 2023년 0.65%, 2024년 0.97%, 2025년 1.16%. 네 해 연속 올라 4년 전의 3.7배가 됐다. 연체율은 3개월 이상 원금이나 이자를 못 낸 금액이 대출잔액에서 차지하는 비율이다. 대출을 받은 사람 수를 기준으로 세면 2.76%다. 사장님 100명 중 2.76명이 석 달 넘게 밀렸다는 뜻입니다.</p>
<p>용도별·기관별로 쪼개면 격차가 더 선명하다. 가계대출 연체율 0.91%, 사업자대출 1.36%. 은행대출 0.24%에 비은행대출 2.45%로 열 배가 넘는다. 비은행에는 상호저축은행, 신협, 농·축·수협, 여신전문금융회사, 보험사가 들어간다. 보도자료 3쪽은 "임대보증금, 대부업체 등의 대출, 사채 등은 제외"된다고 밝힌다. 이 1.16%는 실제 부채의 바닥값이라는 뜻이죠.</p>
<h2>가장 작은 빚이 가장 높은 연체율을 낸다</h2>
<p>표를 가로질러 같은 일이 반복된다. 대출잔액 1천만 원 미만인 개인사업자의 연체율은 3.01%로 전 구간에서 가장 높다. 그 칸의 평균 대출잔액은 72만 원이다. 1~3천만 원 2.22%, 3~5천만 원 1.82%, 7천만~1억 원 1.45%, 1~2억 원 0.96%, 2~3억 원 0.72%로 내려가다가 3억 원 이상에서 1.19%로 다시 올라간다. 가장 작은 빚 칸이 가장 큰 빚 칸의 2.5배다.</p>
<p>매출액으로 잘라도 같다. 연매출 3천만 원 미만 사업자의 연체율은 2.45%로 전년보다 0.56%p 뛰었다. 같은 기간 10억 원 이상 사업자는 0.24%로 오히려 0.07%p 내렸다. 3천만 원 미만 사업자의 사업자대출 연체율은 3.75%, 비은행대출 연체율은 4.27%다. 사람 수 기준으로는 4.48%다.</p>
<p>종사자 유무도 갈린다. 직원 없이 혼자 운영하는 사업자의 평균 대출은 1억 790만 원으로 전년보다 9.2%(1,094만 원) 줄었는데, 연체율은 1.04%에서 1.37%로 0.33%p 올랐다. 종사자가 있는 사업자는 0.36%다. 3.8배 차이입니다. 사업기간별로는 3년 미만 1.14%, 3~10년 미만 1.54%, 10년 이상 0.81%로, 갓 시작한 가게보다 3~10년 차가 더 높다.</p>
<p>산업별 1위는 건설업(2.08%)이다. 사업지원·임대 1.52%, 농림어업 1.50%, 정보통신 1.29%, 숙박·음식 1.26%, 도소매 1.24%, 예술·스포츠·여가 1.23%, 부동산 1.22%가 뒤를 잇는다. 정보통신은 평균 대출이 11.9% 줄어 감소 폭이 가장 컸는데 연체율은 0.31%p 올라 상승 폭이 가장 컸다. 보건·사회복지가 0.19%로 가장 낮고, 평균 대출은 6억 5,380만 원으로 가장 많다.</p>
<h2>평균이 가리는 것</h2>
<p>여기서 반론이 나옵니다. "나이 든 사장님이 빚도 많고 연체율도 높아야 하는 것 아닌가." 표는 반대다. 50대 평균 대출은 2억 487만 원으로 전 연령대에서 가장 많고, 40대가 2억 91만 원으로 뒤를 잇는다. 그런데 연체율 1위는 29세 이하(1.32%)다. 29세 이하의 평균 대출은 50대의 25.2%, 전체 평균(1억 7,872만 원)의 28.9%에 불과하다.</p>
<p>왜 가장 적게 빌린 사람이 가장 자주 밀리나. 신용 이력이 얇은 차주를 영어로 thin file이라고 부릅니다. 은행 문턱을 넘기 어려운 사람은 비은행으로 가고, 비은행 금리는 더 높습니다. 29세 이하 사업자의 대출 5,162만 원 가운데 비은행이 2,385만 원으로 46.2%다. 이들의 비은행대출 연체율은 2.41%, 은행대출은 0.38%로 여섯 배 넘게 갈린다. 29세 이하 차주 수 기준 연체율은 3.99%로 전체(2.76%)보다 1.2%p 넘게 높다. 잔액 기준으로만 봐도, 사람 수로만 봐도 같은 방향입니다.</p>
<p>여기서 한 번 더 반박해 봅니다. "빚이 작으면 잃는 것도 작다." 절대액으로는 맞습니다. 29세 이하가 못 갚는 원금이 50대보다 클 리 없으니 말이죠. 그런데 연체율은 절대액이 아니라 비율이고, 비율은 갚지 못하는 속도를 보여줍니다. 빚이 5천만 원인 사람이 석 달을 밀면 그의 사업은 멈추지만, 2억 원을 가진 사람이 석 달을 밀면 고칠 수 있습니다. 이 통계는 후자의 이야기를 하지 않습니다.</p>
<h2>이 표가 말하지 않는 것</h2>
<p>한계는 먼저 적어야 합니다. 첫째, 이 숫자는 2025년 12월 말 기준입니다. 2026년 한 해 동안 금리와 내수가 어떻게 움직였는지는 이 표에 없습니다. 둘째, 잠정치입니다. 데이터처는 기업통계등록부 잠정자료를 써서 만들었고, 확정치는 2027년 8월 말에나 공개됩니다. 셋째, 대부업체 대출과 사채, 임대보증금이 빠져 있고, 금액은 명의상 대출입니다. 넷째, 연체율은 '3개월 이상' 연체만 잡습니다. 한두 달 밀린 사장님은 0으로 잡힙니다. 다섯째 — 가장 중요한데 — 이 보도자료에는 개인사업자가 몇 명인지가 없습니다. 비율과 평균만 있습니다. 연체율 1.16%가 몇 명의 계좌를 세고 낸 숫자인지, 저는 이 자료로 알 수 없습니다.</p>
<p>언론 보도는 데이터처의 설명으로 "청년층과 영세 개인사업자의 대출 상환 여력이 약해진 것으로 보인다"를 전합니다. 고금리와 내수 부진이 이어졌다는 배경은 이 표의 밖에 있습니다. 이 글은 그 배경을 반박하지 않습니다. 다만 배경이 아무리 어둑해도, 누가 먼저 넘어지는지를 가르는 선은 표 안의 여섯 줄에 이미 그어져 있습니다.</p>
<h2>10월 29일에 문을 연 사람</h2>
<p>제 사업자등록증에 적힌 개업일은 2026년 10월 29일입니다. 이 표의 칸으로 치면 사업기간 3년 미만이고, 종사자 없는 사업자에 들어가고, 아직 매출액 구간을 세기 전입니다. 위의 숫자들은 저를 예언하지 않습니다. 대신 어디에 서 있는지를 보여줍니다. 이 표에서 제 이름과 가장 가까운 줄은 '종사자 없음 1.37%'와 '3년 미만 1.14%'겠죠.</p>
<p>큰 수는 위로 갈수록 시원합니다. '개인사업자 평균 빚 1억 7,872만 원'보다 '연체율 1.16%'가 읽기 좋고, 그보다 '29세 이하 1.32%'가 내 자리에 가깝습니다. 신용 이력이 얇은 차주에게 필요한 것은 평균이 아니라 자기 칸의 숫자, 자기 잔액, 자기 금리니까요.</p>
<p>다음에 누군가 이 표를 "평균 1억 7,872만 원"이라고 요약하면, 저는 옆의 네 칸을 같이 읽자고 말하고 싶습니다. 29세 이하 1.32%, 종사자 없음 1.37%, 1천만 원 미만 3.01%, 비은행 2.45%. 그리고 그 네 숫자가 한 칸에 겹치는 사람이, 아마 나와 같은 사람들일 거라고요. 가장 작은 빚을 가진 사람에게도 석 달은 길다는 것을, 그 한 줄을 먼저 읽는 용기가 이 표를 읽는 방법입니다.</p>`,
  },
  {
    slug: "sh-happy-housing-2026-3rd-youth",
    lang: "ko",
    date: "2026-12-24",
    topic: "청년주거·공공임대",
    title: "서초에는 '청년' 칸이 없다",
    subtitle: "SH 「2026년 3차 행복주택 입주자 모집공고」(12.23) — 486호 중 청년 205호, 그중 공가 59호·예비 146호, 서초구 0호",
    summary: "12월 23일 SH가 「2026년 3차 행복주택 입주자 모집공고」를 냈다. 486호 가운데 청년은 205호로 가장 많지만, 지금 열쇠가 나오는 공가는 59호다. 146호는 번호표다. 청년 칸은 18개 자치구 중 11곳에 있고, 내가 사는 서초구에는 한 줄도 없다. 강남은 3호, 동작 9호, 송파 3호. 신청은 2027년 1월 11일 10시에 열린다.",
    author: "김유빈 · 아뜰리에 AX 대표 · 청년주거·공공임대 데이터 분석",
    note: "이 글은 서울주택도시개발공사 「2026년 3차 행복주택 입주자 모집공고」(2026-12-23, 60쪽) 원문의 공급현황(11~13쪽)·신청자격(16~25쪽)·임대금액 상세(51~53쪽) 표를 직접 내려받아 전수 합산하고, 이데일리 2026-12-23 보도와 대조해 2026-12-24 기준으로 쓴 개인 의견입니다. 호수·보증금·월임대료는 공고문 표의 값을 그대로 썼고, 자치구별 청년 호수(205호·공가 59호·예비 146호)는 공고문 표를 계층별로 더해 계산한 값입니다. 개인이 실제로 자격을 갖췄는지는 사회보장정보시스템 조회값이 갈라냅니다.",
    body: "<p>12월 23일 오후, 서울주택도시개발공사(SH) 누리집에 「2026년 3차 행복주택 입주자 모집공고」가 올라왔다. 60쪽짜리 문서다. 공급현황 표는 11쪽에서 시작한다. 맨 윗줄에 「공급현황: 총 486호」, 그 옆에 「[재공급]」이라는 작은 괄호가 붙어 있다. 나는 표 왼쪽 칸을 따라 '청년'이라는 글자를 찾았다. 청년이라는 라벨이 붙은 줄은 강남·강동·강북·동작·마포·서대문·성북·송파·양천·영등포·은평, 11개 자치구에 있었다. 서초구에는 없었다.</p>\n<p>서초구 몫은 세 단지 34호다. 서초선포레 29㎡ 고령자 8호, 방배아트자이 59㎡ 신혼부부 2호, 디에이치반포라클라스 59㎡ 신혼부부 24호. 12월 21일 신혼부부 전용인 미리내집 9차가 서초에 207호(전체의 25.2%)를 배정했던 것과 견주면 표정이 달라진다. 이번 행복주택에서 스물두 살 미혼 1인 가구에게 서초구는 0호다.</p>\n<h2>486호 안의 세 숫자</h2>\n<p>표를 다 더하면 이렇다. 청년 205호(42.2%), 신혼부부 140호, 고령자 84호, 대학생 44호, 주거급여수급자 13호. 청년이 다섯 계층 가운데 가장 많다. 그런데 공고문 11쪽의 머리글은 486을 한 몸으로 쓰지 않는다. 「합계(A+B)」 = 「금회 공급할 공가 입주자(A)」 121호 + 「금회 공급할 예비 입주자(B)」 365호다. 청년 205호도 마찬가지로, 지금 들어갈 수 있는 공가 59호와 예비 146호로 나뉜다. 청년 몫의 71.2%가 예비다.</p>\n<p>예비입주자는 무엇인가. 공고문 8쪽이 스스로 답한다. \"공고 시점에 공가가 없는 단지에도 대기자(예비입주자)를 선정하여 공가 발생 시 순차적으로 입주할 수 있도록 모집하는 방식.\" 같은 쪽에 이런 문장이 이어진다. \"실제 입주 시까지 상당기간이 소요될 수 있으며, 선호하지 않는 동호가 배정될 수 있습니다.\" 그리고 당첨자 발표일(2027년 5월 28일)부터 2년이 지나는 2029년 5월 29일, 예비입주자 자격을 다시 심사할 수 있다. 그때 소득·자산·자동차·주택 소유 요건을 새로 보고, 임대료는 그 시점의 시세와 전환율로 다시 매긴다. 번호표는 적어도 2년짜리라는 뜻입니다.</p>\n<h2>반론은 맞다. 그런데 단위가 틀렸다</h2>\n<p>예비입주자 제도를 두는 이유는 이해가 된다. 공가가 생길 때마다 새 공고를 내면, 그때마다 서류를 처음부터 준비해야 한다. 문을 미리 열어 두고 순번을 매기는 편이 신청자에게도 공사에게도 낫다. 공고문 8쪽은 \"해당 단지에 공가가 발생하더라도 주거 이동 대상자가 있는 경우에는 예비입주자의 대기 순번에 우선하여 공급할 수 있다\"고까지 적어 둔다. 대기자에게 늘 먼저 오는 것은 아니라는 말이죠.</p>\n<p>그래도 문제는 남는다. 그렇게 만든 숫자를 '공급 486호'라고 부르는 것이다. 이 표 한 칸에는 공급의 크기와 대기의 queue가 같은 '호'로 접혀 있다. '예비'라는 두 글자는 그 queue의 길이를 알려 주는 작은 cue입니다. 12월 23일 이데일리 보도 제목은 \"SH, 행복주택 486가구 모집…내년 1월 11일 청약 시작\"이었다. 본문은 \"잔여 공가 121가구와 예비 입주자 365가구 등 총 486가구\"라고 구분해 적었다. '예비 입주자 365가구'라고 쓰는 순간, 대기 순번 365개가 집 365채와 같은 단위로 섞인다. 공급 통계의 단위는 '호'인데, 청년 146은 '호'가 아니라 '번'입니다.</p>\n<h2>청년 205호는 어디에 있나</h2>\n<p>청년 205호는 세 곳에 몰려 있다. 양천구 이든채 39㎡ 71호(공가 20·예비 51), 마포구 공덕동 크로시티 18㎡ 49호(공가 18·예비 31), 강동구 리엔파크 11·14단지 36호(공가 3·예비 33). 셋을 합치면 156호로 청년 몫의 76.1%다. 나머지는 흩어져 있다. 강남 원에디션강남 22㎡ 3호(일반 1·예비 2), 동작 사당한누리채 25㎡ 6호(우선 1·일반 2·예비 3)와 상도청석채 28㎡ 3호(일반 1·예비 2), 송파 풍납동 21㎡ 3호(일반 1·예비 2), 영등포 신길역 봉주르오피스텔 14㎡ 6호(우선 1·일반 1·예비 4), 서대문 홍제역 해링턴플레이스 39㎡ 8호, 은평 초행지붕-신사 23㎡ 3호, 성북 동소문 15·29㎡ 5호, 강북 미아 24·29㎡ 6호, 양천 솔리스타 29㎡ 4호, 마포 아현시티 25㎡ 2호. 서초·강남·동작·송파 네 자치구를 다 더해도 15호, 청년 205호의 7.3%다.</p>\n<p>임대 조건은 같은 단지 안에서도 '소득 있음'과 '소득 없음' 두 줄로 갈린다. 공고문 25쪽은 \"소득이 없는 청년계층 신청자는 할인된 임대조건(동일 단지의 동일 면적 대학생계층 기준)이 적용된다\"고 적는다. 강남 원에디션강남 22㎡는 소득 있음 보증금 8,496만 원·월 33만 9,000원, 소득 없음 8,024만 원·월 32만 원. 동작 사당한누리채 25㎡는 1억 2,024만 원·월 46만 1,000원과 1억 1,356만 원·월 43만 5,000원. 송파 풍납동 21㎡는 6,840만 원·월 23만 3,000원(있음), 6,460만 원·월 22만 원(없음). 영등포 신길역 14㎡는 3,384만 원·월 14만 5,000원, 마포 공덕 크로시티 18㎡는 6,840만 원·월 26만 8,000원이다.</p>\n<p>보증금과 월세는 계약 뒤 100만 원 단위로 서로 바꿀 수 있다. 강남 원에디션강남(소득 있음)은 보증금을 4,248만 원으로 낮추는 대신 월세를 42만 7,500원으로 올리거나, 반대로 보증금을 1억 1,886만 원으로 올리고 월세를 16만 9,500원으로 내릴 수 있다. 한 번 바꾸면 1년 안에는 다시 못 한다. 월세 30만 원대 초반의 집이 보증금을 올리면 16만 원대로 내려간다는 뜻입니다.</p>\n<h2>다섯 줄 자격표와, 두 줄의 함정</h2>\n<p>청년계층 자격은 다섯 줄이다. ① 만 19~39세(1986-12-24~2007-12-23 출생) ② 혼인 중이 아닐 것 ③ 해당 세대의 월평균소득이 가구원수별 기준의 100% 이하(1인 가구 120%, 2인 110%) ④ 총자산 2억 5,100만 원 이하, 자동차 4,542만 원 이하 ⑤ 입주 전까지 주택청약종합저축 가입 사실을 증명할 것.</p>\n<p>여기에 독자가 놓치기 쉬운 두 줄이 붙는다. 첫째, 청년계층의 주택 소유 기준은 '무주택세대구성원'이 아니라 '무주택자'다. 공고문 24쪽은 \"'무주택자'란 주택을 소유하고 있지 않은 자(세대 내 다른 구성원이 주택을 소유해도 신청 가능)\"라고 밝힌다. 소득은 신청자가 세대원이면 본인 것만, 세대주이면 무주택세대구성원 전원의 것을 합산한다. 둘째, 1인 가구 청년의 월평균소득 상한은 4,576,036원이다. 2027년 최저임금 전일제 월급(2,236,300원)의 2.05배. 보도에 \"기본적으로 총자산 3억 4,500만 원 이하\"라고 적힌 숫자는 신혼부부·고령자 칸이고, 청년 칸은 2억 5,100만 원이다.</p>\n<p>신청은 한 곳만 할 수 있다. 공고문 20쪽은 \"1세대 1주택만 신청 가능하며 중복 신청할 경우 전부 무효 처리됩니다\"라고 적고, 이어 \"이번 공고의 예비자가 되실 경우 기존 행복주택 입주자모집공고의 예비자 자격을 상실하게 됩니다\"라고 밝힌다. 여러 곳에 동시에 넣어 두는 전략이 통하지 않는 구조니까요. 경쟁은 두 갈래다. 우선공급은 2세 미만 자녀 → 우선순위(해당 자치구 거주·소득근거지 1순위, 서울시 다른 자치구 2순위) → 배점(서울 3년 이상 거주 3점·3년 미만 1점, 청약저축 6개월 경과·24회 이상 3점·6~23회 1점) → 추첨 순. 일반공급은 서울·연접지역 거주·소득근거지 1순위에서 시작해 순위 안에서 추첨만 한다. 서초구에 청년 칸이 없다는 사실은, 서초에 사업장을 둔 22세에게 이번 공고에서 서초 주소가 아무 힘이 없다는 뜻입니다.</p>\n<h2>내가 확인할 수 없는 것</h2>\n<p>여기까지는 공고문 표 안에서 계산한 숫자다. 그 바깥은 내가 대신 확인할 수 없다. 내 월평균소득이 사회보장정보시스템에 얼마로 잡히는지, 등본의 서울 최종전입일이 2023년 12월 23일 이전인지(3점) 이후인지(1점), 청약저축 납입 횟수가 24회를 넘는지, 총자산이 2억 5,100만 원 아래인지는 국민연금 가입증명서·건강보험 자격득실확인서·등본·청약통장을 직접 열어야 안다. 교통과 주변 여건도 이 글은 다루지 않았다. 그리고 이 글은 경쟁률을 모른다. 청년 공가 59호에 몇 명이 몰릴지는 아무도 모른다. 공고문이 분명히 해 둔 것은 하나다. 서류심사 대상자와 당첨자는 내가 쓴 자기소개가 아니라 사회보장정보시스템 조회 결과로 가려진다.</p>\n<h2>1월 11일 열 시, 버튼은 하나다</h2>\n<p>일정은 이렇다. 인터넷 접수 2027년 1월 11일(월) 오전 10시 ~ 13일(수) 오후 5시. 방문 접수는 1월 12~13일. 서류심사 대상자 발표 1월 26일, 서류 제출 2월 1~3일(등기우편만), 당첨자 발표 5월 28일, 계약 6월 9~15일, 입주 7월 이후. 서류심사 대상자가 되면 전원이 내는 첫 서류는 국민연금 가입증명서(전체 이력)와 건강보험 자격득실확인서(전체 이력)다. 소득 유무를 가리는 서류를 신청할 때가 아니라 서류 제출 때 내지만, 그 결과는 이미 사회보장정보시스템에 올라와 있으니까요.</p>\n<p>다음 공고에는 세 숫자가 한 줄에 나란히 적혀야 마련입니다. '486호' 옆에 '공가 121 · 예비 365', '청년 205호' 옆에 '공가 59 · 예비 146', 그리고 자치구별 '청년 있음/없음' 한 칸. 지금은 486이라는 한 줄 안에 다섯 계층과 다섯 해가 접혀 있어서, 한 사람이 자기 칸을 찾으려면 60쪽을 읽어야 합니다.</p>\n<p>표를 다 더하고 나면 남는 것은 숫자보다 태도다. '486호'라는 큰 수에 마음을 빼앗기면, 나는 486분의 1이 아니라 청년 공가 59호 앞에 서 있게 된다. 그래서 1월 11일 열 시에 가장 먼저 눌러야 할 것은 신청 버튼이 아니라 등본과 통장을 여는 일이다. 어디에 설지 정하는 일은 확률이 아니라 내 자격표를 정직하게 읽는 일에서 시작되니까요. 큰 숫자에 흔들리지 않고 내 줄을 먼저 확인하는 용기, 그 한 줄이 이번 공고를 읽는 방법입니다.</p>",
  },
  {
    slug: "youth-age-line-35",
    lang: "ko",
    date: "2026-12-23",
    topic: "청년통계·연령기준",
    title: "35세에서 갈리는 청년, 1,422만 명",
    subtitle: "국가데이터처 「2025년 생애단계별 행정통계」(12.22) — 법의 청년은 34세에서 끝나고, 통계의 청년은 39세에서 끝난다",
    summary: "12월 22일 국가데이터처가 「2025년 생애단계별 행정통계」를 공개했다. 청년층(15~39세)은 1,421만 9천 명, 총인구의 28.6%다. 그런데 2026년 9월 18일 시행된 청년고용촉진 특별법의 청년은 15~34세, 청년기본법은 19~34세, 서울시 조례는 19~39세다. 통계의 청년을 법의 청년(15~34세)으로 좁히면 등록취업자 비중은 56.7%에서 51.6%로, 주택소유 비중은 11.6%에서 6.6%로 내려간다. 35~39세 302만 9천 명이 청년 통계의 21.3%, 청년 주택소유자의 55.4%를 차지한다.",
    author: "김유빈 · 아뜰리에 AX 대표 · 청년통계·연령기준 데이터 분석",
    note: "이 글은 국가데이터처 「2025년 생애단계별 행정통계」 보도자료(2026-12-22, 103쪽)와 「청년고용촉진 특별법」(법률 제21477호, 2026-09-18 시행), 「청년기본법」 제3조, 「서울특별시 청년 기본 조례」 제3조를 대조해 2026년 12월 23일 기준으로 쓴 개인 의견입니다. 15~34세 인구·등록취업자·주택소유자 비중은 보도자료의 5세 연령구간별 표를 더해 계산한 값입니다. 통계의 기준시점은 2025년 11월 1일(등록취업자·소득·대출은 2025년 10~11월)이며, 소득은 근로·사업소득 신고 자료 기준이라 모든 소득을 포함하지 않습니다.",
    body: `<p>12월 22일 국가데이터처가 「2025년 생애단계별 행정통계」를 공개했다. 2025년 11월 1일 기준으로 인구·가구·주택 등록부, 일자리DB, 소득·대출 자료, 건강보험 자료를 연결해 만든 통계다. 이 통계에서 청년층은 15~39세다. 1,421만 9천 명으로 총인구(4,970만 8천 명)의 28.6%, 1년 전보다 18만 1천 명(-1.3%) 줄었다. 같은 기간 노년층(65세 이상)은 59만 명 늘어 1,059만 명(21.3%)이 됐다.</p>
<p>그런데 '청년'이 끝나는 나이는 문서마다 다르다. 2026년 9월 18일 시행된 청년고용촉진 특별법은 청년을 15세 이상 34세 이하로 정의한다. 3월 17일 개정 전에는 시행령에 15~29세로 적혀 있던 나이를 법에 올려 넓혔다. 청년기본법 제3조는 19세 이상 34세 이하, 서울특별시 청년 기본 조례 제3조는 만 19세 이상 39세 이하로 규정한다. 국가데이터처의 생애단계별 행정통계는 15~39세다. 같은 사람이 어느 법·조례·통계를 보느냐에 따라 청년이 되기도 하고 아니기도 한다.</p>
<h2>15~39세를 15~34세로 다시 세면</h2>
<p>차이는 숫자로 바로 드러난다. 보고서의 5세 연령구간별 표에서 15~34세를 더하면 1,119만 명으로 15~39세의 78.7%다. 나머지 35~39세는 302만 9천 명, 청년층의 21.3%다.</p>
<p>두 기준으로 같은 지표를 다시 계산했다. 2025년 10월 기준 등록취업자는 15~39세에서 806만 3천 명(56.7%)이지만, 15~34세에서는 577만 명으로 51.6%다. 주택소유자는 15~39세 165만 3천 명(11.6%)에서 15~34세 73만 8천 명(6.6%)으로 내려간다. 청년 주택소유자 165만 3천 명 가운데 91만 5천 명(55.4%)이 35~39세다.</p>
<p>연령구간별로 보면 격차가 더 크다. 등록취업자 비중은 15~19세 8.4%, 20~24세 35.3%, 25~29세 67.6%, 30~34세 76.7%, 35~39세 75.7%다. 주택소유 비중은 15~29세 2.5%, 30~34세 15.9%, 35~39세 30.2%다. 30~34세에서 35~39세로 넘어가며 두 배가 된다.</p>
<h2>같은 '청년' 안의 세 가지 경제</h2>
<p>소득이 있는 사람의 연간 평균소득(근로소득+사업소득)은 청년층 전체 3,184만 원이다. 전년 3,045만 원보다 4.6% 올랐다. 그런데 연령구간별로는 15~29세 2,015만 원, 30~34세 3,858만 원, 35~39세 4,633만 원이다. 중장년층(40~64세) 평균 4,614만 원과 35~39세 평균이 겹친다. '청년 평균 3,184만 원'은 세 구간을 한 줄로 평균 낸 값이다.</p>
<p>소득 분포도 갈린다. 소득 있는 청년 1,069만 명 중 31.8%가 연 1,000만 원 미만이고, 1~3천만 원 미만 23.5%, 3~5천만 원 미만 23.6%다. 1억 원 이상은 3.3%다. 청년층의 75.2%만 근로·사업소득 신고 자료가 있고, 나머지 24.8%는 이 통계의 소득이 0으로 잡힌다.</p>
<p>대출은 금융권 대출잔액 기준이다. 청년 586만 9천 명(41.3%)이 대출이 있고, 대출자의 잔액 중앙값은 3,591만 원으로 1년 전보다 2.0% 줄었다. 연령구간별 중앙값은 15~29세 1,145만 원, 30~34세 5,200만 원, 35~39세 8,000만 원이다. 대출이 있는 비중도 15~29세 26.6%, 30~34세 57.0%, 35~39세 61.2%다. 소득 없이 대출을 보유한 청년층 비중은 15.2%다.</p>
<p>집을 가진 사람과 빌리는 사람의 차이는 더 뚜렷하다. 등록취업자 중 주택소유 비중은 17.2%, 미취업자는 4.3%로 네 배 가까이 차이 난다. 주택을 가진 청년 대출자의 잔액 중앙값은 1억 7,559만 원으로 미소유자(2,365만 원)의 7.4배다. 취업 청년은 5,326만 원, 미취업 청년은 1,141만 원으로 4.7배 차이다.</p>
<h2>1인 가구 283만 5천, 그 안에서도 20대와 30대가 다르다</h2>
<p>청년 가구는 486만 4천 가구로 전체 가구의 21.6%다. 이 가운데 283만 5천 가구(58.3%)가 1인 가구다. 전년보다 0.5%포인트 늘었다. 가구주 연령구간별 1인 가구 비중은 20~24세 88.9%, 25~29세 76.7%, 30~34세 55.2%, 35~39세 36.3%다. 청년 1인 가구의 71.5%는 등록취업자다. 거처는 단독주택 37.5%, 주택 이외의 거처 20.0%다. 중장년 1인 가구의 주택 이외 거처 비중(10.4%)보다 두 배 가까이 높다.</p>
<p>가구 기준 주택소유 비중은 청년 가구 26.5%다. 개인 기준 청년층 11.6%보다 높다. 부모 또는 배우자와 함께 사는 청년 가구가 집을 소유한 경우가 포함되는 값이라, 두 숫자를 나란히 놓으면 같은 1,422만 명의 '집 가진 비율'이 두 가지로 보인다.</p>
<h2>청년의 지도: 서울 33.3%, 전남 22.4%</h2>
<p>지역별로도 쏠림이 보인다. 전체 인구에서 청년층이 차지하는 비중은 서울이 33.3%로 가장 높고, 전남이 22.4%로 가장 낮다. 1년 사이 다른 시도로 거주지를 옮긴 청년은 123만 6천 명으로 청년층의 8.8%다. 중장년층 2.6%, 노년층 1.8%보다 훨씬 높다. 세종은 청년층 이동률이 17.0%로 가장 높다.</p>
<p>인구의 방향도 엇갈린다. 20~24세 인구는 1년 새 7.3%(19만 명) 줄어 전 연령대에서 감소율이 가장 컸다. 30~34세는 1.6%(5만 4천 명) 늘었다. 이 추세가 이어지면 15~34세 안에서도 20대 초반의 비중이 먼저 줄고, 30대 초반의 비중이 커진다.</p>
<h2>청년 통계 첫 장에 적어야 할 네 칸</h2>
<p><b>① 연령 기준을 숫자 옆에 적어야 한다.</b> "청년 1,422만 명"이라는 문장 옆에 15~39세 기준이라는 말과, 이 기준에서 빠지는 사람(고용법 기준 35세 이상 303만 명)을 함께 적는다. 기준을 바꾸면 같은 통계가 청년 1,119만 명이 된다.</p>
<p><b>② 두 기준의 표를 나란히 내야 한다.</b> 15~34세와 15~39세를 두 줄로 두고 등록취업자 비중(51.6%와 56.7%), 주택소유 비중(6.6%와 11.6%)을 같이 적는다. 정책 대상(15~34세)과 통계의 청년(15~39세)이 어떻게 다른지 한 표에서 보여야 한다.</p>
<p><b>③ 5세 구간을 나눠 공표해야 한다.</b> 20~24세 35.3%와 30~34세 76.7%를 "청년 56.7%" 한 줄로 묶으면 어느 쪽이 먼저 나빠졌는지 보이지 않는다. 고용률·주택소유·대출을 5세 구간으로 함께 내야 한다.</p>
<p><b>④ 35~39세가 어느 사업에 남고 어디서 빠지는지 한 장으로 공지해야 한다.</b> 청년고용촉진 특별법이 청년을 15~34세로 넓히면서 35~39세는 고용 지원 사업의 대상에서 빠진다. 반대로 서울특별시 청년 기본 조례의 19~39세 기준을 쓰는 청년주택·청년공간에는 남는다. 부처별·지자체별 명단이 한 장에 있어야 35세가 자기 자격을 스스로 판정할 수 있다.</p>
<h2>같은 단어, 다른 문</h2>
<p>이 통계는 청년층을 하나의 생애단계로 묶는다. 그 묶음이 유용한 이유는 전체 흐름을 보여 주기 때문이고, 위험한 이유는 한 사람이 그 평균에 가려지기 때문이다. 스물두 살의 등록취업자 비중은 35.3%, 서른여섯 살의 주택소유 비중은 30.2%다. 두 사람을 같은 '청년'이라는 단어로 부를 수는 있다. 그러나 같은 문을 두드리게 해서는 안 된다.</p>
<p>마지막 질문이다. 내년 1월에 서른다섯이 되는 사람이 청년 고용 사업과 청년 주택 사업의 문 앞에 섰을 때, 어느 문이 열리고 어느 문이 닫히는지 알려 주는 표는 정부의 어느 문서 첫 장에 있는가.</p>`,
  },
  {
    slug: "lh-reform-split-before-numbers",
    lang: "ko",
    date: "2026-12-23",
    topic: "공공주택·조직개혁",
    title: "49만 7,000호, 직전 5년의 4.8배",
    subtitle: "국회입법조사처 「LH 개혁의 쟁점과 과제」(12.22) — 회사를 둘로 나누기 전에 재원·기능·인력의 다섯 칸을 숫자로 적어야 한다",
    summary: "12월 22일 국회입법조사처는 NARS 현안분석 제452호 「LH 개혁의 쟁점과 과제」를 냈다. 정부는 9월 3일 공공기관 기능개혁 추진방안에서 LH를 주택도시개발공사(가칭)와 주택도시자산공사(가칭)로 나누겠다고 했다. 보고서는 현행 조직으로도 2026~2030년 누적 영업손실 약 7조 7,000억 원, 총지급이자 24조 3,000억 원을 전망한다. 같은 기간 수도권 건설형 공공주택 착공 계획 49만 7,000호는 직전 5년 실적의 약 4.8배다. 나누기 전에 재원·기능·인력의 다섯 칸을 먼저 숫자로 적어야 하는 이유를 정리했다.",
    author: "김유빈 · 아뜰리에 AX 대표 · 공공주택·조직개혁 데이터 분석",
    note: "이 글은 국회입법조사처 「LH 개혁의 쟁점과 과제: LH 개혁, 무엇을 위해 어떻게 해야 하나?」(NARS 현안분석 제452호, 2026-12-22)와 같은 날 공개된 보도자료, 정부 「공공기관 기능개혁 추진방안」(2026-09-03) 보도, 「2027년 경제정책방향」(2026-12-22) 원문, 뉴스1·뉴스에프엔·금산경제뉴스 2026-12-22~23 보도를 대조해 2026년 12월 23일 기준으로 쓴 개인 의견입니다. 연 9만 9,400호·하루 272호·직전 5년 연 2만 700호는 보고서가 밝힌 49만 7,000호와 4.8배에서 계산한 값입니다. 조직 개편의 확정 내용·일정은 후속 발표에서 바뀔 수 있습니다.",
    body: `<p>12월 22일 국회입법조사처는 NARS 현안분석 제452호 「LH 개혁의 쟁점과 과제: LH 개혁, 무엇을 위해 어떻게 해야 하나?」를 공개했다. 정부가 9월 3일 「공공기관 기능개혁 추진방안」에서 내놓은 구상은 한국토지주택공사(LH)를 두 회사로 나누는 것이다. 택지개발과 주택건설을 맡는 주택도시개발공사(가칭), 주거복지와 토지비축을 맡는 주택도시자산공사(가칭)다. 개발공사 이익의 일부를 주택도시기금의 별도 계정에 적립해 자산공사의 주거복지 재원으로 쓰겠다는 연결 고리도 함께 붙었다.</p>
<p>보고서가 먼저 놓은 숫자는 지금의 재무 상태다. 현행 조직을 그대로 둔다는 전제로도 2026~2030년 누적 영업손실은 약 7조 7,000억 원, 총지급이자는 약 24조 3,000억 원으로 전망된다. 해마다 약 1조~2조 1,000억 원의 영업손실과 6,000억~1조 6,000억 원의 당기순손실이 나고, 5년 누적 당기순손실은 약 5조 4,000억 원이다. 영업손실과 지급이자는 성격이 다른 숫자라 더해서 전체 손실로 읽을 수는 없다. 다만 24조 3,000억 원을 5년으로 나누면 해마다 4조 8,600억 원꼴의 이자와 1조 원대의 영업손실이 겹쳐 있는 회사란 뜻이다.</p>
<h2>2025년: 148만 호를 운영하며 3조 1,000억 원을 손해 봤다</h2>
<p>2009년 한국토지공사와 대한주택공사를 합친 이유는 공공주택 공급과 서민 주거복지를 한 회사 안에서 하려는 것이었다. 그 회사가 2025년 말 운영하는 임대주택은 약 148만 호다. 그런데 2025년 주요 이익부문의 영업이익은 약 2조 5,000억 원, 공공주택관리사업의 영업손실은 약 3조 1,000억 원이다. 이익부문이 관리사업의 손실을 6,000억 원만큼 덮지 못했다. 지금도 개발이익이 주거복지 손실을 메우는 구조인데, 두 기능을 두 법인으로 나누면 단일 법인 안에서 손익을 상계해 법인세를 줄이던 효과가 작아지고 기관 간 거래·조정 비용이 새로 생긴다. 보고서는 이 비용을 충당할 재정지원 규모가 개편안에 구체적으로 적혀 있지 않다고 지적한다.</p>
<h2>49만 7,000호 — 나누면 연 9만 9,400호</h2>
<p>공급 목표를 연도로 나눠 보면 부담이 보인다. LH는 2026~2030년 수도권에서 건설형 공공주택 49만 7,000호를 착공하겠다고 잡았다. 직전 5년간 착공실적의 약 4.8배다. 5년으로 나누면 해마다 9만 9,400호, 하루로 치면 272호다. 직전 5년 실적을 같은 방식으로 되돌리면 해마다 약 2만 700호꼴이었다. 정부가 12월 22일 내놓은 「2027년 경제정책방향」이 적은 공적주택 119만 호(2030년까지) 목표는 이 속도 위에 서 있다.</p>
<p>보고서가 짚은 지점은 속도를 내는 방식이 조직 개편과 같은 해에 겹친다는 것이다. 임대주택을 짓는 회사와 인수해 관리하는 회사가 달라지면 설계·시공 기준, 자산 인계 조건, 하자보수 책임과 인수 시점을 사업 초기부터 조율해야 한다. 다툼이 생기면 입주 일정이 밀린다. 입주민이 고칠 것을 요청할 상대도 둘로 갈린다.</p>
<h2>2023년 163명, 2025년 246명 — 떠나는 사람</h2>
<p>보고서는 인력 숫자도 나란히 놓았다. 자발적 퇴직자는 2023년 163명에서 2025년 246명으로 늘었다. 현장 실무를 맡는 근속 5~10년 차 의원면직자는 2021년 15명에서 2025년 77명으로 약 5배가 됐다. 2026년 1~3분기 전체 의원면직은 146명으로 전년 같은 기간 164명보다 줄었는데, 그 안에서 근속 10년 이상은 22명에서 35명으로 59% 늘었다. 지난해 4분기 18명, 올해 1분기 20명은 그 전 분기들의 4~12명보다 많은 숫자다. 조직을 나누면 고용승계와 근무지·근로조건이 불확실해진다. 공급을 늘려야 할 해에 숙련 인력이 먼저 빠지면 남은 사람의 업무가 무거워진다.</p>
<h2>청년 1인가구가 받는 변화는 어디에 적히나</h2>
<p>이 개편에서 청년 1인가구가 직접 겪는 것은 회사 이름이 아니라 네 가지다. 첫째, 공공임대의 공급 물량이 줄지 않는다는 점을 숫자로 확인할 수 있는가. 둘째, 지금 사는 임대주택의 수선 요청과 하자보수를 새 회사가 언제, 어떤 기준으로 맡는가. 셋째, 다음 공고의 접수처와 문의 번호가 바뀌는가. 넷째, 신청 자격 문구가 두 회사의 사업을 오갈 때 달라지는가. 보고서가 제시한 개선과제도 여기에 닿는다. 개편에 따른 추가 재정 소요를 먼저 추계하고, 개발이익이 줄어도 임대주택을 공급·운영할 재원 체계를 만들고, 기관별 업무·책임 범위와 자산 이관 절차, 하자보수 기준을 정하고, 고용승계 원칙과 구성원 의견 수렴 방안을 마련하라는 것이다.</p>
<h2>다음 숫자: 다섯 칸을 표로</h2>
<p><b>① 다섯 해의 부담을 한 표로 내야 한다.</b> 2026~2030년 두 회사의 연도별 영업손익·이자·법인세·기관 간 거래비용을 합산한 표가 개편안에 붙어야 한다. 현행 LH보다 나빠지지 않는다는 말을 숫자로만 할 수 있다.</p>
<p><b>② 임대주택 148만 호를 맡을 회사의 수입 구조를 공개해야 한다.</b> 개발공사 이익의 몇 퍼센트를 어느 계정에 언제 적립해 얼마를 자산공사로 넘기는지, 그 금액이 연도별로 얼마인지 적어야 한다. 개발이익이 0에 가까운 해에도 임대 운영이 멈추지 않는다는 근거가 된다.</p>
<p><b>③ 49만 7,000호의 연도별 이행률을 매년 공표해야 한다.</b> 착공 목표와 실제 착공·준공을 연도별로 대조하고, 지연이 나면 원인과 다음 해 조정을 함께 내야 한다. 보고서가 제안한 매년 이행률·지연 원인 점검이 그 표다.</p>
<p><b>④ 인력 이탈 지표를 개편 전후 같은 방식으로 고정해야 한다.</b> 자발적 퇴직자(2023년 163명 → 2025년 246명), 근속 5~10년 차 의원면직(2021년 15명 → 2025년 77명), 근속 10년 이상 의원면직(2026년 1~3분기 35명, 전년 동기 22명)을 개편 이후에도 같은 기준으로 발표해야 한다.</p>
<p><b>⑤ 입주민 안내를 한 장으로 만들어야 한다.</b> 개편일 이후 수선 요청·하자보수·재계약·명도 문의가 어느 회사로 가는지, 기존 전화번호와 창구가 언제까지 유지되는지 한 장으로 공지해야 한다.</p>
<h2>나누는 일의 첫 칸</h2>
<p>조직을 나누는 것은 끝이 아니라 시작이다. 보고서가 이번에 놓은 기준은 어느 회사가 어느 기능을 맡는가가 아니라, 나눈 뒤에도 49만 7,000호와 148만 호가 각각 숫자로 지켜지는가다. 5년 뒤 두 회사가 각각 몇 호를 착공하고, 몇 명이 남아 있고, 임대 관리 손실을 누가 메웠는지. 그 세 숫자가 12월 22일 보고서의 다섯 칸을 채운다.</p>
<p>질문 하나 남긴다. 2027년 1월에 임대주택 입주를 앞둔 22세가 계약서에 적힌 회사 이름과 서명할 상대를 헷갈리지 않으려면, 개편 공고에 먼저 적혀야 할 한 줄은 무엇인가.</p>`,
  },
  {
    slug: "youth-policy-2027-action-plan-two-lines",
    lang: "ko",
    date: "2026-12-23",
    topic: "청년정책·재정",
    title: "73쪽 속의 청년, 5쪽 표의 두 줄",
    subtitle: "12월 22일 「2027년 경제정책방향」 — 3대 민생 50조·청년 79만 명, 그 숫자가 놓인 Action Plan에는 '청년'이 두 번 나온다",
    summary: "12월 22일 국무회의에서 확정된 「2027년 경제정책방향」은 73쪽이다. 3대 민생 프로젝트 50조 원, 청년 일자리·훈련 79만 명+α, 청년기회자금 4,500억 원. 그런데 정부가 일정까지 적어 둔 5쪽짜리 Action Plan에서 '청년'이 들어간 줄은 두 개뿐이다. 청년 사업은 열 곳이 넘는 부처에 흩어져 있고, 1인 사업자·고졸·비대학생은 어느 조건표에도 이름이 없다.",
    author: "김유빈 · 아뜰리에 AX 대표 · 청년정책·재정 데이터 분석",
    note: "이 글은 「2027년 경제정책방향」(2026-12-22, 관계부처 합동, 73쪽) 원문과 2027년 적용 최저임금 고시(고용노동부고시 제2026-60호), 2027년 기준 중위소득 고시(보건복지부고시 제2026-157호), 12월 22일 국무회의 발표 보도자료·정책브리핑 보도, 2027년 국민예산(정책브리핑)을 근거로 2026년 12월 23일 기준으로 쓴 개인 의견입니다. 본문의 금액·일정은 발표 시점 기준이며, 세부 요건·신청 기간·창구는 후속 공고에서 바뀔 수 있습니다.",
    body: `<p>12월 22일 제54회 국무회의에서 「2027년 경제정책방향」이 확정됐다. 함께 나온 「3대 민생 프로젝트」는 일자리·서민금융·주거에 50조 원을 넣어 700만 명을 지원하는 계획이다. 일자리 11조 5,000억 원, 서민금융 3조 7,000억 원, 주거 35조 원. 청년을 직접 겨냥한 숫자도 크다. 민간 일자리·훈련 기회 89만 명+α 가운데 청년 79만 명+α, 청년 첫 취업지원제도 16만 명, 청년기회자금 8만 명·4,500억 원, 청년미래적금 기여율 6%에서 우대형 15%·비수도권 중소기업 25%.</p>
<p>그런데 정부가 이 73쪽 문서에 붙인 「주요 정책과제 Action Plan」(49~53쪽)을 펼치면 숫자는 다르게 읽힌다. 1분기·2분기·하반기로 나눠 부처가 스스로 일정까지 적어 둔 과제 표 전체에서 '청년'이라는 단어가 들어간 줄은 두 개다. 1분기 '저소득 수급가구 청년 대상 생계급여 직접 지급'(보건복지부)과 1분기 '청년적금사업 개선방안 마련·발표'(국무조정실). 본문에 '청년'이 50번 넘게 등장하는 동안, 정부가 시간표를 걸어 둔 표에는 두 줄뿐이다.</p>
<h2>표에는 없지만, 발표에는 있는 네 가지</h2>
<p>청년기회자금, 청년 첫 취업지원제도, 청년일자리도약장려금, 청년월세 소득기준 상향. 12월 22일 발표에서 가장 눈에 띄는 청년 대책 네 가지는 Action Plan에 없다. 중요하지 않아서 빠진 것이 아니라, 각각 다른 문서에 적혀 있기 때문이다. 청년기회자금은 금융위원회의 별도 발표에(생애 2,000만 원, 최대 연 4%, 거치 최대 8년·상환 최대 7년, 취업 준비 기간 이자 면제, 8만 명), 청년 첫 취업지원제도는 고용노동부의 '부처별 핵심과제' 한 줄에(16만 명), 청년일자리도약장려금은 2027년 예산에(16만 명, 비수도권 2년 최대 1,800만 원·수도권 480만 원, 조선·건설업 600만 원 추가), 청년월세는 국토교통부의 '서민 주거안정' 항목에(월 최대 20만 원, 24개월, 소득기준 월 154→274만 원) 적혀 있다.</p>
<p>한 사람이 이 넷을 함께 보려면 금융위·고용부·국토부·기획재정부의 문서를 따로 찾아야 한다. 73쪽 안에서 이름이 오르는 부처는 과기정통부·교육부·문체부·농식품부·보건복지부·고용노동부·국토교통부·금융위원회·국무조정실·기획재정부 등 열 곳이 넘는다. 국무조정실의 청년정책 항목에는 '청년정책 통합브랜드 발표, 온통청년 개선(AI 맞춤형 추천기능 도입 및 앱 구축)'이 들어 있다. 정부가 준비하는 통합 창구는 AI 추천이 붙은 정보 포털이고, 신청은 여전히 부처별 창구로 흩어져 있다.</p>
<h2>행정표에 적힌 2027년: 취업자 +22만 명, 고용률 63.0%</h2>
<p>전망은 분명하다. 2027년 취업자는 22만 명 늘고(2026년 12만 명), 고용률은 62.8%에서 63.0%로 오른다. 다만 같은 문서 46쪽은 청년층에 대해 "경력직 선호·수시채용 확대 경향, AI 등 산업구조 변화 등으로 고용 여건 어려움 지속"이라고 적는다. 취업자 22만 명 증가에는 고령층·여성의 경제활동 참여 확대와 공공일자리 150만 명이 함께 들어 있다. 민간에서 청년에게 열리는 일자리·훈련 기회는 89만 명+α 중 79만 명+α이고, 그중 첫 취업을 받쳐 주는 것은 청년 첫 취업지원제도(16만 명), 청년일자리도약장려금(16만 명), K-디지털 트레이닝 AI 훈련(1만→2만 명), 국민역량계좌제다. 넷 중 Action Plan에 일정이 적힌 것은 없다. 국민역량계좌제 도입방안만 2분기로 잡혀 있다.</p>
<h2>1월 1일의 문턱은 오르고, 창구는 3월 뒤에 열린다</h2>
<p>숫자는 오른다. 2027년 최저임금은 시간급 10,700원, 월 환산 2,236,300원으로 3.7% 오른다(고용노동부고시 제2026-60호). 기준 중위소득은 역대 최대인 6.7% 올라 1인 가구 월 273만 6,042원이 된다(보건복지부고시 제2026-157호). 청년월세 지원의 소득기준이 중위소득 60%에서 100%로 넓어지면서, 1인 가구 기준 월 154만 원에서 274만 원 이하까지 월 최대 20만 원을 24개월 받는다.</p>
<p>자산형성의 첫 문은 청년미래적금이다. 2027년에는 일반형의 개인·가구소득 요건이 사라진다. 월 최대 50만 원을 3년 넣으면 정부가 6%를 보태고 이자소득은 비과세다. 우대형 기여율은 12%에서 15%로, 비수도권 중소기업 재직자는 25%로 오른다. 월 50만 원을 채우면 3년 정부 기여금은 우대형 216만 원에서 270만 원으로, 비수도권은 450만 원이 된다. 그런데 Action Plan이 적은 일정은 '3차 모집'이 아니라 '청년적금사업 개선방안 마련·발표'(1분기, 국무조정실)이고, 본문도 사업 간 연계방안을 '27.3월로 적는다. 중도해지 사유 확대, 지속 납입 지원, 상품 간 순차가입 확대를 검토한다는 것이다. 1분기에 나오는 것은 창구가 아니라 창구를 바꾸는 방안이다. 3차 모집 시점은 그 뒤에 정해진다.</p>
<p>청년기회자금도 창구가 아직 없다. 12월 22일까지 나온 것은 조건표다. 보증기관과 접수처, 개시일은 공고되지 않았다. 대학(원) 재학생·휴학생을 빼고, 사회적 배려대상자와 고졸 미취업 청년에게 금리를 1.6%포인트 더 낮추고 거치 기간 이자 납입을 면제한다는 줄도 함께 붙어 있다.</p>
<h2>조건표에 없는 세 사람: 1인 사업자, 고졸, '가구'의 청년</h2>
<p>여기서 표의 빈칸이 드러난다.</p>
<p><b>첫째, '미취업'과 '재직자' 사이의 1인 사업자다.</b> 청년기회자금의 대상은 "미취업 청년"이다. 2026년 10월 29일 사업자등록증을 낸 1인 사업체 대표는 이 말의 어디에 들어가는가. 사업소득이 있는지, 얼마인지에 따라 달라진다면 그 기준은 공고문에 적혀야 한다. 청년일자리도약장려금은 더 분명하다. 청년을 정규직으로 채용한 중소기업과 그 회사에 들어간 청년에게 주는 돈이어서, 고용주도 피고용인도 아닌 1인 사업체 대표는 표의 어느 칸에도 없다. 청년미래적금 우대형도 '중소기업 재직자'를 기준으로 설계됐다. 일반형 소득요건이 사라져 가입은 열렸지만, 기여율 6%와 15% 사이의 9%포인트는 '재직'이라는 한 단어에서 갈린다.</p>
<p><b>둘째, 대학을 거치지 않은 고졸 청년이다.</b> 이 문서에서 청년을 직접 겨냥한 사업 중 가장 구체적인 것은 교육부의 '대학생 첫 경력 프로젝트'(현장실습 6만 명), '대학생 AI 공동구독 지원', 'AI 재도약 대학'이다. 고졸 비대학생에게 열린 것은 2분기에 도입방안이 나오는 국민역량계좌제와 청년기회자금의 1.6%포인트 우대뿐이다. 그 우대도 '별도 신청·증빙 필요'라고만 적혀 있다. 졸업증명서로 끝나는지, 병역 이행 기간을 어떻게 계산하는지, 거치 기간 중 취업 준비 상태를 무엇으로 확인하는지는 아직 없다.</p>
<p><b>셋째, 가구로 판정하고 개인에게 지급하는 사람이다.</b> 2027년 1월부터 부모와 따로 사는 수급가구 청년에게 본인 몫의 생계급여를 직접 지급한다. 방향은 맞다. 그런데 Action Plan 1분기에는 같은 시기 "공공일자리 참여 시 기초생활보장 탈수급 우려 완화방안"이 나란히 올라 있다. 청년이 일자리를 얻는 순간 소득이 늘어 수급 자격이 흔들리는 문제를, 급여는 개인에게 주고 자격은 가구로 판단하는 구조가 서로 다른 표에서 다뤄지고 있다.</p>
<h2>주거 35조 원: 보편형 임대의 문은 넓고, 3만 호는 좁다</h2>
<p>3대 민생 50조 원의 70%인 35조 원이 주거다. 2027년 공적주택은 21만 8,000호, 2030년까지 119만 호, 251만 가구+α를 지원한다. 청년에게 직접 연결되는 새 상품은 보편형 임대다. 소득 기준은 기준 중위소득 200% 이하로, 기존 통합공공임대(150% 이하)보다 넓다. 2026년 기준 1인 가구로 환산하면 월 513만 원이다. 자산 기준은 5억 1,000만 원 이하, 임대료는 시세의 80~90%(미성년 자녀 양육가구는 5%포인트 더 낮춤), 거주기간은 기본 8년에 자녀 1명당 4년씩 늘어 최대 20년이다. 입주자는 추첨으로 뽑되 전체 물량의 50% 이상을 만 19~39세 청년에게 우선 공급하고, 지역별 수요에 따라 최대 70%까지 높일 수 있다. 2027년 보편형 임대 공급은 3만 호다. 문은 넓어졌는데, 문 안의 호수는 3만이다.</p>
<p>전월세 쪽은 더 직접적이다. 청년 버팀목 전세대출과 청년 보증부 월세대출의 지원 연령 상한이 34세에서 39세로 오르고, 대상 보증금은 3억 원에서 4억 원, 보증부 월세대출은 6,500만 원에서 1억 원으로 완화된다. 1인 가구 최소주거면적은 14㎡에서 19㎡로 상향된다. 2011년 이후 처음 바뀌는 최저주거기준이다. 모두의카드는 청소년 유형이 새로 생기고 시차출퇴근 인센티브(+30%포인트)가 유지된다.</p>
<h2>다음 정책 수: 표를 한 장으로 줄여야 한다</h2>
<p>이 문서를 다 읽고 남는 질문은 하나다. 2027년 1월 1일에 22세가 열어 볼 창구는 몇 개인가. 12월 22일 문서에서 '27.1월로 시점이 박힌 청년 직접 사업은 생계급여 분리지급과 만 18세 국민연금 생애 첫 보험료 지원 둘뿐이다.</p>
<p><b>① Action Plan에 청년 항목을 한 줄로이라도 모아 적어야 한다.</b> 부처별로 쪼개진 표는 취합의 문제가 아니라, 시점과 창구가 없다는 뜻이 된다. 청년기회자금의 개시일, 청년 첫 취업지원제도의 모집 시기, 청년월세의 2027년 모집 시점, 청년미래적금 3차 공고 시점이 표 한 칸에 적혀야 한다.</p>
<p><b>② '미취업'·'재직자'·'취업자'의 정의를 공고문에 쓰고, 사업자등록증이 있는 1인 사업자·프리랜서·플랫폼 종사자를 어느 칸에 넣는지 밝혀야 한다.</b> 사업소득 유무만으로 '미취업'이 갈리면, 그 기준은 말이 아니라 숫자여야 한다.</p>
<p><b>③ 고졸·비대학생에게 필요한 서류가 무엇인지 적어야 한다.</b> 졸업증명서, 병역 이행 기간 계산, 거치 기간의 취업 준비 상태 확인 방법이 공고 전에 나와야 고졸 우대가 문구로 끝나지 않는다.</p>
<p><b>④ 온통청년의 AI 추천은 '내가 받을 수 있는 금액' 다음에 '마감일'과 '제출서류'까지 보여 주는 신청 단계로 가야 한다.</b> 국민역량계좌제 통합 플랫폼도 같은 창구에서 청년 적금·월세·첫 취업을 함께 조회할 수 있어야 한다.</p>
<p><b>⑤ 청년영향평가와 청년정책 체감도 평가를 한 해에 한 번은 공개해야 한다.</b> 정부가 "청년정책 사각지대를 지속 발굴·개선"하겠다고 적은 이상, 평가 대상과 결과가 보여야 다음 표에서 빠지지 않는다.</p>
<h2>표에 들어가야 할 이름</h2>
<p>정부가 말한 79만 명의 청년 안에는 대학을 나오지 않은 사람, 회사에 다니지 않고 사업자등록증을 낸 사람, 월세를 내는 사람이 섞여 있다. 12월 22일 문서는 그 79만 명에게 같은 목표를 주었지만, 어느 문서·어느 부처·어느 날에 신청하는지는 정하지 않았다.</p>
<p>표에 '청년' 두 줄이 아니라, 청년 하나가 자기 이름을 넣어 확인할 수 있는 한 줄이 필요하다. 2027년 1월 2일, 가장 먼저 열어야 할 창구를 정부의 표에서 찾을 수 없다면, 다음 표에는 그 칸이 있어야 한다.</p>`,
  },
  {
    slug: "youth-finance-2027-six-doors",
    lang: "ko",
    date: "2026-12-22",
    topic: "청년금융·정책예산",
    title: "2조 1,000억 원, 여섯 개의 문",
    subtitle: "2027년 금융위 청년 예산 — 8,700억에서 2.1조로, 그 안의 여섯 사업과 세 개의 빈칸",
    summary: "금융위 청년 지원 예산이 2026년 약 8,700억 원에서 2027년 약 2조 1,000억 원으로 늘었다. 12월 2일 국회에서 확정된 2027년 금융위 예산 9조 6,141억 원 안에 여섯 개의 신규·개편 사업이 들어 있다. 그런데 12월 22일 현재, 여섯 사업 중 신청 일정이 공고된 것은 하나도 없다.",
    author: "김유빈 · 아뜰리에 AX 대표 · 청년금융·정책예산 데이터 분석",
    note: "이 글은 금융위원회 보도자료 「성장잠재력 제고·서민생활 안정·청년 자산형성 지원을 위한 2027회계연도 금융위원회 예산안 편성」(2026-09-01), 「미리 만나는 2027 금융위 청년 사업」 행사 자료(2026-09-21), 「2027회계연도 금융위원회 소관 예산 9.6조원 수준 확정」(2026-12-03), 금융위 2027년도 소관 예산안 검토보고(2026-11), 2027년 경제정책방향 발표 보도(2026-12-22)를 근거로 2026년 12월 22일 기준으로 쓴 개인 의견입니다. 본문의 사업별 금액은 2026년 12월 2일 국회 의결 기준이며, 세부 요건·신청 일정·창구는 아직 공고되지 않아 바뀔 수 있습니다.",
    body: `<p>12월 2일 국회 본회의에서 2027회계연도 금융위원회 소관 예산이 9조 6,141억 원으로 확정됐다. 2026년 예산보다 4조 9,625억 원(106.7%) 늘어난 규모다. 그 안에서 청년을 겨냥한 돈은 약 2조 1,000억 원이다. 9월 21일 이억원 금융위원장이 한양대에서 직접 밝힌 숫자로, 2026년 약 8,700억 원의 두 배가 넘는다. 그는 이 돈이 자산형성·일자리·주거 세 분야의 여섯 개 신규·개편 사업에 들어간다고 했다.</p>
<p>여섯 사업은 한 사람의 생애 순서대로 놓여 있다. 출생부터 만 18세까지의 우리아이자립펀드, 취업·창업 준비기의 청년기회자금과 금융혁신 취·창업 지원, 사회진입 전후의 청년미래적금, 주거 독립기의 청년미래보금자리론과 청년 전월세결합보증이다. 예산표에는 금액이 다 적혀 있다. 그런데 12월 22일 오후 현재, 이 여섯 개의 문 가운데 신청 기간이 공고된 문은 하나도 없다. 돈은 정해졌고, 창구는 아직 열리지 않았다.</p>
<h2>9조 6,141억 원 안의 청년 2조 1,000억 원</h2>
<p>확정된 예산을 분야별로 나누면 미래 성장잠재력 제고 1조 540억 원, 서민생활 안정 1조 8,077억 원, 청년 자산형성 지원 1조 6,829억 원이다. 청년 항목에는 청년미래적금 1조 4,000억 원, 우리아이자립펀드 1,465억 원, 청년 주거사다리 지원 883억 원이 들어 있고, 별도 항목으로 청년기회자금 1,027억 원과 청년 금융혁신 창업·일자리 확대 지원 50억 원이 신규 편성됐다. 네 항목만 더해도 4조 가까이 되는 숫자가 아니다. 금융위가 말하는 '청년 지원 약 2조 1,000억 원'은 이 사업들의 정부 재정과 청년미래적금 기여금, 대출 공급 재원까지 함께 묶어 센 규모다.</p>
<p>숫자를 읽을 때 조심할 곳이 하나 있다. 예산표의 금액은 '들어간 돈'이지 '받는 돈'이 아니다. 9월 1일 예산안 편성 자료에서는 청년미래적금이 1조 7,000억 원이었는데 12월 2일 확정안에서는 1조 4,000억 원으로 3,000억 원 줄었다. 같은 기간 청년기회자금 1,027억 원은 국회 심의 과정에서 새로 들어온 항목이다. 2027년 1월 1일부터 이 표가 그대로 집행된다는 보장은 어디에도 없다.</p>
<h2>여섯 사업, 숫자를 나란히 놓으면</h2>
<p><b>① 우리아이자립펀드(1,465억 원).</b> 부모와 정부가 아동 명의 펀드에 함께 적립하고 장기 투자하는 상품이다. 2027년 하반기 출시 예정이고, 2026년 9월 이후 출생한 중위소득 150% 이하 가구의 아동이 지원 대상이다. 출생부터 만 18세까지 정액으로 연 120만 원, 또는 부모 납입액에 매칭해 최대 연 100만 원을 정부가 넣는다. 연 수익률 6%를 가정하고 연 200만 원을 19년 넣으면 약 7,000만 원이 된다는 것이 금융위의 계산이다. 2026년 8월 이전에 태어난 아이는 재정 지원 대상은 아니지만, 원하면 펀드에 가입해 이자·배당소득세 비과세 혜택을 받을 수 있다.</p>
<p><b>② 청년기회자금(1,027억 원).</b> 미취업 청년에게 취업·창업 준비 자금을 빌려주는 정책대출이다. 정부 재정으로 보증 재원 900억 원과 이자 지원 127억 원을 대고, 4,500억 원 규모의 대출을 새로 공급한다. 대상은 연소득 3,500만 원 이하 미취업 청년이고, 대학(원) 재학생·휴학생은 뺀다. 한도는 1회 500만 원, 연간 750만 원, 생애 2,000만 원이다. 금리는 잠정 최대 연 4%에 1%포인트 보증료율이 별도로 붙는다. 거치 기간은 최대 8년, 상환 기간은 최대 7년인데, 취업 준비 기간에는 거치 기간 중 이자 납입을 면제해 준다. 기초생활수급자 등 사회적 배려대상자와 고졸 미취업 청년은 금리를 1.6%포인트 더 낮추고 이자 면제를 받는다. 예산 편성액 기준 수혜 인원은 약 8만 명으로 추산된다. 12월 22일 국무회의에서 발표된 2027년 경제정책방향에도 이 상품이 들어갔다.</p>
<p><b>③ 청년 금융혁신 창업·일자리 확대 지원(50억 원).</b> 둘로 나뉜다. 30억 원은 금융 AI 실증·매칭 지원이다. AI 기술을 가진 청년 핀테크 기업 12개사를 선정하고, 신용정보원의 합성데이터로 1차 AI 테스트를 한 뒤 정량·정성 평가와 금융보안원의 보안 검증을 거쳐, 우수 기업 10개사는 금융회사의 실제 데이터 환경에서 2차 실증을 한다. 만 39세 이하 대표가 지분 30% 이상을 가진 기업을 우대한다. 나머지 20억 원은 금융혁신 청년인재 육성이다. 5개 권역에서 청년 1,000명에게 금융 AI 교육을 하고, 8주 실무 프로젝트를 200명에게, 인턴십을 3개월간 100명에게 제공한다. 인턴 임금은 월 223만 원(2027년 최저임금 기준)으로 전액 국비다. 자격 응시료·교재비는 600명에게 지원하고, 채용 연계 행사를 연 5회 연다.</p>
<p><b>④ 청년미래적금(1조 4,000억 원).</b> 만 19~34세 청년이 월 최대 50만 원을 넣으면 정부가 기여금을 보태고 이자소득에 비과세를 주는 적금이다. 2027년부터 일반형(기여금 6%)의 개인·가구소득 요건을 전면 폐지해 모든 청년이 가입할 수 있게 된다. 우대형 기여금은 기존 12%에서 15%로 올라 월 최대 7.5만 원이 지원되고, 지방 중소기업에 다니는 청년에게는 납입액의 25%가 지원되는 별도 트랙이 새로 생긴다. 확대된 기여금은 2026년 기존 가입자에게도 소급되며, 소급 절차는 2027년 1분기에 진행된다. 이 적금의 창구는 2026년에 두 번 열려 신청 303만 1,000명, 계좌 179만 9,000개를 남겼다. 3차 모집 일정은 아직 공고되지 않았다.</p>
<p><b>⑤ 청년미래보금자리론과 ⑥ 청년 전월세결합보증(합계 883억 원).</b> 청년미래보금자리론은 4억 원 이하의 아파트 외 주택을 사는 청년에게 금리와 LTV 최대 80%의 우대를 주는 상품이다. 기존 보금자리론이 6억 원 이하 아파트를 대상으로 하는 것과 짝을 이룬다. 청년 전월세결합보증은 임차보증금의 90%, 2억 원 한도(신혼·유자녀는 3억 원)까지 100% 보증하고, 지방·저소득 청년에게는 이차를 보전한다. 전세와 월세를 따로 다루던 대출·보증을 결합한다는 것이 이름의 뜻이다.</p>
<h2>가장 먼저 열릴 문은 '고졸 미취업 청년'을 적어 둔 줄이다</h2>
<p>여섯 사업 가운데 2027년 안에 가장 먼저 창구가 열릴 가능성이 큰 것은 청년기회자금이다. 12월 22일 국무회의에서 이 상품의 조건이 구체적으로 나왔다. 그리고 그 조건표에는 다른 사업에는 없는 한 줄이 붙어 있다. 사회적 배려대상자와 고졸 미취업 청년에 대해서는 금리를 1.6%포인트 더 낮추고 거치 기간 이자 납입을 면제한다는 줄이다.</p>
<p>금융위의 다른 청년 사업이 대학생을 전제로 하거나 대학 졸업자와 경쟁하게 만드는 것과 달리, 이 대출은 대학(원) 재학생·휴학생을 대상에서 뺀다. 대학에 가지 않은 사람만 남는 칸이 하나 생긴 셈이다. 그런데 그 칸의 이름이 '미취업 청년'이다. 2026년 10월 29일 서울 서초에 1인 사업체를 등록한 나로서는 이 단어 앞에서 멈춘다. 사업자등록증이 있는 1인 사업체 대표가 이 사업에서 말하는 미취업자인지, 취업자로 분류되는지가 어느 자료에도 적혀 있지 않다. 사업소득이 있는지 없는지, 매출이 얼마인지에 따라 달라진다면 기준은 공고문에 적혀야 한다.</p>
<p>고졸 항목의 이자 면제도 '별도 신청·증빙 필요'라고만 되어 있다. 졸업증명서로 끝나는지, 병역 이행 기간을 어떻게 계산하는지, 거치 기간 중 취업 준비 상태를 무엇으로 확인하는지는 아직 없다. 내가 수료한 서울 핀테크 아카데미도, 1인 사업체도 이 대출의 조건표에는 나오지 않는다. 고졸 미취업 청년에게 유리하게 설계된 문이 실제로는 자료를 제출할 수 있는 사람에게만 열릴 수 있다.</p>
<h2>핀테크 기업 12개사와 청년 1,000명 — 50억 원의 문</h2>
<p>세 번째 사업은 대상이 기업과 개인으로 나뉜다. 금융 AI 실증·매칭 지원은 청년 핀테크 기업 12개사를 뽑아 두 차례 검증을 한다. 1차는 합성데이터로, 2차는 금융회사의 실데이터로 한다. 예산 30억 원의 항목별 내역은 전산 구축·운영 4억 3,000만 원, 테스트용 데이터 3억 원, 실증·검증·보안 검증 20억 2,000만 원, 사업 관리 2억 5,000만 원이다. 자금의 3분의 2 이상이 검증과 보안 검증에 들어간다. 2027년 D-테스트베드 예산이 11억 6,600만 원으로 10% 넘게 늘고 데이터 제공 기업이 8개사에서 13개사로 늘어나는 것과 맞물려, 내년 금융 AI 실증 창구 전체가 넓어진다.</p>
<p>청년 1,000명 교육은 5개 권역으로 나눠 진행한다. 수료생 전원이 8주 프로젝트나 인턴십으로 이어지지는 않는다. 프로젝트는 200명, 인턴십은 100명, 자격 응시료 지원은 600명이다. 1,000명 가운데 인턴까지 가는 사람은 10명 중 1명이다. 지원 대상이 연령(만 39세 이하)과 기업 요건으로 정해져 있으므로, 공고가 나오면 내 사업체가 'AI 기술력을 갖춘 청년 핀테크 기업'의 요건에 들어가는지부터 확인해야 한다. 금융위는 대표 지분율 30% 이상을 우대로 적었는데, 1인 사업체는 그 조건을 자동으로 채운다.</p>
<h2>아직 비어 있는 세 칸</h2>
<p><b>첫째, 여섯 사업의 신청 일정과 창구가 없다.</b> 12월 22일 현재 공고가 나온 것은 청년미래적금의 소급 지급 시기(2027년 1분기)와 우리아이자립펀드 출시 시기(2027년 하반기)뿐이다. 청년기회자금의 보증기관과 접수처, 청년미래보금자리론·청년 전월세결합보증의 취급 금융회사, 금융혁신 사업의 지원 자격과 선발 기준은 어디에도 없다. 2027년 1월 예산이 집행되기 시작하면 1분기 안에 순서대로 열리겠지만, 지금은 준비할 것과 기다릴 것이 구분되지 않는다.</p>
<p><b>둘째, 금액이 줄어든 사업의 기준이 바뀌었는지 알 수 없다.</b> 청년미래적금 예산은 1조 7,000억 원에서 1조 4,000억 원으로 줄었다. 일반형 소득 요건을 폐지하고 우대형 기여금을 올리면서 총액은 줄어든 것이다. 가입자가 늘면 기여금을 받지 못하는 사람이 생기는지, 3차 모집의 규모가 어떻게 정해지는지는 예산표만으로 알 수 없다.</p>
<p><b>셋째, '청년'의 경계가 사업마다 다르다.</b> 청년기회자금은 대학생을 빼고 연소득 3,500만 원 이하를 적었다. 청년미래적금은 만 19~34세다. 우리아이자립펀드는 아직 태어나지 않은 아이가 대상이다. 금융혁신 사업은 만 39세 이하 대표를 우대한다. 네 기준이 서로 다른 것은 사업 성격이 달라서일 수 있다. 그러나 한 사람이 두 사업을 함께 보려고 하면 자기 나이와 소득과 사업자등록증이 어느 칸에 들어가는지 매번 다시 계산해야 한다.</p>
<h2>질문 하나</h2>
<p>2조 1,000억 원은 2026년의 8,700억 원보다 2.4배 큰 돈이다. 그 돈이 여섯 개의 문으로 나뉘어 있고, 12월 22일 현재 열린 문은 하나도 없다. 준비할 시간이 있는 것은 좋은 일이다. 다만 준비할 사람이 자기 자격을 어느 문 앞에서 확인할 수 있는지가, 문이 열리는 날의 첫 번째 시험이다.</p>
<p>질문 하나 남긴다. 대학에 다니지 않았고, 사업자등록증이 있고, 소득은 아직 확정되지 않은 22세가 2027년 1월 2일에 가장 먼저 열어 볼 창구는 어디인가.</p>`,
  },
  {
    slug: "vacant-stores-youth-mall",
    lang: "ko",
    date: "2026-12-22",
    topic: "지역상권·청년창업",
    title: "빈 상가 13.7%, 빈 청년몰 38%",
    subtitle: "국회입법조사처 현안분석 제451호 — 공공임차가 청년 창업공간이 되려면",
    summary: "2026년 3분기 전국 일반상가 공실률은 13.7%로 2015년 통계 작성 이후 가장 높았다. 세종은 22.8%로 서울(9.6%)의 2.4배다. 국회입법조사처는 12월 21일 빈 상가를 공공임차해 청년 창업공간 등으로 쓰자고 제안했다. 빈 점포를 청년에게 내준 청년몰은 2025년 7월 기준 578호 가운데 220호(38%)가 비어 있었다.",
    author: "김유빈 · 아뜰리에 AX 대표 · 부동산·지역상권 정책 분석",
    note: "이 글은 국회입법조사처 「지방 상가 공실 해결책은 무엇인가?」(NARS 현안분석 제451호, 2026-12-21, 이동관), 한국부동산원 「2026년 3분기 상업용부동산 임대동향조사」(2026-10-29 보도자료), 국회 산업통상자원중소벤처기업위원회 제출 자료(매일경제 2025-10-21 보도), 재단법인 전통시장육성재단 「2026년도 청년몰 활성화 사업」 통합 공고(2026-04-01), 중소벤처기업부 2027년 예산 브리핑(2026-12-03 보도), 기업마당 영주시 전통시장 빈 점포 창업 지원사업 공고(2026-06-29)를 근거로 2026년 12월 22일 기준으로 쓴 개인 의견입니다. 일반상가 공실률 13.7%는 면적 기준이고 청년몰 38%는 2025년 7월 기준 호실 기준(578호 가운데 220호)으로 측정 기준이 다릅니다. 1층 환산임대료는 전용·공용을 합한 임대면적 10평(33.058㎡) 기준입니다.",
    body: `<p>12월 21일 국회입법조사처가 「지방 상가 공실 해결책은 무엇인가?」(NARS 현안분석 제451호)를 냈다. 보고서가 출발점으로 삼은 숫자는 한국부동산원의 2026년 3분기 상업용부동산 임대동향조사다. 9월 말 기준 전국 일반상가 공실률은 13.7%로, 2015년 1분기 통계를 만들기 시작한 뒤 가장 높았다. 2026년 1분기 13.1%, 2분기 13.4%, 3분기 13.7%로 세 분기 연속 최고치를 갈아치웠다. 세종은 22.8%로 전국에서 유일하게 20%를 넘었고, 서울(9.6%)의 2.4배다. 대구 18.4%, 충북 17.7%, 경북 17.1%가 뒤를 이었다.</p>
<p>같은 보고서는 빈 상가의 대안 하나로 '공공 임차(마스터리스)'를 들었다. 지방자치단체가 장기 공실 상가를 직접 빌려 지역에 필요한 시설로 다시 공급하자는 방식이고, 그 시설 목록에 국공립 돌봄센터·노인 돌봄시설과 함께 <b>청년 창업공간</b>이 들어 있다. 빈 점포를 청년에게 내주는 정책은 처음이 아니다. 전통시장 안 빈 점포를 청년 창업 공간으로 쓰는 청년몰이 이미 있고, 그 자리의 38%가 다시 비어 있다.</p>
<h2>13.7%는 면적의 숫자, 1층은 6.9%, 경북 집합상가는 27.5%</h2>
<p>부동산원의 3분기 조사는 일반상가·1층·중대형·소규모·집합을 따로 낸다. 일반상가 13.7%는 중대형 14.7%(전 분기 대비 +0.4%p)와 소규모 8.7%(+0.2%p)를 합한 값이고, 집합상가는 11.4%(+0.9%p)였다. 다만 이번 분기 집합상가 조사 표본은 229개 상권 29,500호에서 246개 상권 35,060호로 늘었다. 신도시와 택지개발지구 상권이 새로 들어오면서 생긴 +0.9%p에는 표본이 바뀐 값이 섞여 있다. 전부터 조사하던 호실이 얼마나 더 비었는지는 이 숫자만으로 알 수 없다.</p>
<p>상권의 체감을 보여주는 지표는 1층 공실률이다. 2026년 1분기부터 따로 공표하기 시작한 이 값은 1분기 6.5%, 2분기 6.7%, 3분기 6.9%로 세 분기 내리 올랐다. 1층 점포 100곳 가운데 7곳이 비어 있다는 뜻이다. 세종이 10.4%로 가장 높고, 대구와 경북이 각 9.3%, 전남광주와 경남이 각 8.4%, 충북 8.2%, 강원 7.3%였다. 서울은 4.9%, 제주는 4.5%로 낮았지만 제주는 전 분기(4.3%)보다 올랐다.</p>
<p>건물 유형에 따라 빈 자리의 모양도 다르다. 경북의 집합상가 공실률은 27.5%로 전국 17개 시도 가운데 가장 높고, 전국 평균(11.4%)의 약 2.4배다. 울산 21.5%, 전북 19.4%, 충남·제주 18.5%가 뒤를 이었다. 호실마다 주인이 따로인 집합상가는 한 칸이 비면 임대료를 내려 줄 사람도 저마다 따로이고, 그만큼 채워지지 않고 남는 칸이 많은 것이다.</p>
<p>임대료는 내려가지 않는다. 3분기 상가 통합 임대가격지수는 전 분기 대비 0.02% 하락하는 데 그쳤고, 시도 가운데 오른 곳은 서울(+0.43%)과 부산(+0.13%) 둘뿐이었다. 서울의 상승은 외국인 관광객이 몰리는 뚝섬(9.92%)과 명동(4.53%), 부산은 광안리(4.02%)가 이끌었다. 1층 기준 ㎡당 월 환산임대료는 전국 소규모 20,700원, 중대형 26,700원, 집합 27,300원이다. 10평(33.058㎡)으로 바꾸면 소규모 상가는 서울 175만 5,000원, 경기 79만 원, 대구 68만 1,000원, 경북 43만 3,000원, 전국 68만 4,000원이다. 같은 10평의 값이 서울과 경북 사이에서 네 배 가까이 벌어진다. 2층 중대형 임대료는 1층의 46.3%다.</p>
<h2>임대료가 안 내려가는 이유는 시장이 아니라 담보에 있다</h2>
<p>국회입법조사처는 지방 상가 공실이 경기침체만의 결과가 아니라고 진단했다. 총인구 감소와 고령화, 1인 가구 증가로 오프라인 고정 소비층이 줄었고, 20~30대 청년층의 수도권 유출이 지역 상권의 구매력과 신규 창업 기반을 함께 약화시켰다. 여기에 신도시와 택지개발지구에서 실제 인구 유입보다 과도하게 공급된 상업용지, 주거복합건축물에 일정 비율 이상 비주거시설을 넣도록 한 지자체 조례, 전자상거래 확대가 겹쳤다.</p>
<p>가장 중요한 원인은 <b>임대료 하방 경직성</b>이다. 높은 분양가로 상가를 사들인 건물주가 대출을 끼고 있어, 임대료를 낮추면 수익이 줄고 상가의 담보가치까지 떨어져 대출 상환 부담이 커진다. 비어 있어도 임대료를 낮출 수 없는 구조다. 보고서가 내놓은 대안도 이 지점을 겨냥한다. 주변 시세에 맞춰 임대료를 인하한 건물주에게 대출 만기를 자동으로 연장하거나 대환대출 보증을 지원하고, 임차인 매출에 따라 임대료를 조정하거나 입점 초기 일정 기간 임대료를 면제하는 내용을 담은 상생 표준계약서를 보급하고, 상생협약을 맺은 상가에는 재산세 감면과 리모델링 비용을 지원하자는 것이다. 신규 공급 쪽에서는 상업용지 총량관리제와 주거복합건축물 비주거시설 의무비율 완화·폐지가 제안됐다.</p>
<p>이미 지어진 빈 상가에는 두 가지 장벽이 서 있다. 지구단위계획의 건축물 용도 제한과, 용도를 바꿀 때 추가로 확보해야 하는 부설주차장이다. 보고서는 장기 공실 상가를 청년·1인 가구 공유주택, 업무·돌봄시설, 도심형 소규모 물류 거점으로 전환할 때 주차장 설치와 건축·심의 기준을 완화하는 특례를 제안했고, 지자체에 공실 전환을 전담하는 행정지원 창구를 두자고 했다. 지역 대학·주민·상인이 참여하는 상생협의체로 상권마다 다른 콘텐츠를 찾자는 제안도 붙었다.</p>
<h2>청년몰 578호 가운데 220호가 비어 있다</h2>
<p>문제는 '공공 임차로 청년 창업공간'이라는 처방이 이미 한 번 시험됐다는 점이다. 중소벤처기업부와 소상공인시장진흥공단이 전통시장·상점가의 빈 점포를 만 39세 이하 청년 상인의 창업 공간으로 내주는 청년몰이 그 시험이다. 국회 산업통상자원중소벤처기업위원회 오세희 의원이 공단에서 받아 공개한 자료(매일경제 2025년 10월 21일 보도)를 보면, 전국 청년몰 평균 공실률은 2021년 23%(조성 559호 가운데 공실 129호)에서 2024년 36%(575호 중 209호), 2025년 7월 38%(578호 중 220호)로 해마다 올랐다. 시도별로는 제주 65%, 경남·대구·충북 43%, 울산 42%였다. 지방 청년 상권을 살리려고 만든 공간에서, 청년 창업자가 채운 자리의 네 곳 중 한 곳이 다시 비었다.</p>
<p>예산은 반대 방향으로 움직였다. 청년몰 활성화 예산은 2021년 43억 8,000만 원에서 2025년 13억 7,000만 원으로 5년 만에 68% 줄었다. 2026년에는 재단법인 전통시장육성재단이 4월 1일 '청년몰 활성화 사업' 통합 공고를 내고 초기정착 밀착 컨설팅, 앵커점포 육성, 청년상인 정책소통단 세 갈래 모집을 이어 갔다. 현장과 거리가 먼 공모 평가, 창업 지원보다 시설 사업에 치우친 설계, 입점 뒤 컨설팅과 매출 회복 프로그램의 부재가 원인으로 지목됐다. 청년몰은 빈 점포를 공간으로 바꾸는 데는 성공했고, 그 공간에 남아 매출을 내게 하는 데는 실패했다.</p>
<h2>청년 창업의 문은 오히려 좁아지고 있다</h2>
<p>같은 시기 청년 창업을 받치던 다른 문도 좁아졌다. 2011년부터 16기를 이어 온 청년창업사관학교가 대표적이다. 2026년 16기에는 6,707개 기업이 신청해 최근 6년 가운데 가장 많았다(2024년 4,799곳, 2025년 5,289곳). 그 사업의 2026년 예산은 1,025억 원 규모였는데, 2026년 9월 정부 예산안에서는 0원이 됐다가 국회 심의를 거쳐 12월 3일 중소벤처기업부 브리핑에서 '청년창업패키지' 300억 원으로 확정됐다. 2026년의 30% 수준이다. 같은 해 창업 지원 사업을 하나로 묶은 '모두의 창업'에는 4,411억 원이 편성돼 연 2회, 총 2만 명 규모로 커졌다. 청년만을 위한 사업화 창구는 줄고, 문은 넓어지되 경쟁은 셀 수밖에 없다.</p>
<p>빈 점포 지원의 자격도 청년을 가린다. 경상북도경제진흥원이 2026년 6월 29일 낸 영주시 전통시장 빈 점포 창업 지원사업 공고는 지원 대상을 '공고일 기준 사업자등록증 미보유자'로 적었다. 점포 임차료를 최대 36개월 월 30만 원씩 지원하고 사업화 자금으로 점포당 2,000만 원을 주는 사업인데, 이미 사업자등록증이 있는 사람은 신청하지 못한다. 2026년 10월 29일 서울 서초동에 1인 사업체를 등록한 나 같은 사람은 이 공고의 문 앞에서 먼저 걸러진다. 빈 점포에 새 점포를 여는 것보다, 이미 매출이 나오는 사업자가 빈 점포로 옮겨오는 것이 상권에는 더 빠른 매출이다.</p>
<h2>두 번째 문을 열기 전에 정해야 할 다섯 가지</h2>
<p><b>첫째, 용도전환 특례의 조건을 시설이 아니라 계약에 둔다.</b> 공공 임차로 청년 창업공간을 만들 때는 임대차 계약서에 기간과 임대료 규칙을 처음부터 적어야 한다. 최소 5년의 계약 기간, 매출 연동 임대료, 3년 차 이후 임대료 인상 상한. 청년몰이 초기 임대료를 깎아 주고 몇 년 뒤 시세로 돌아가던 구조를 그대로 옮기면, 두 번째 공간에서도 몇 년 뒤 같은 자리가 다시 빈다. 국회입법조사처가 제안한 상생 표준계약서를 첫 임차인에게부터 적용하는 것이 답이다.</p>
<p><b>둘째, 빈 점포 지원에서 '사업자등록증 미보유' 조항을 지운다.</b> 예비창업자만 받는 공고는 새 사업을 만들지만, 이미 사업을 하는 1인 사업자에게는 이동의 문이 없다. 기존 사업자가 더 큰 점포나 다른 상권으로 옮길 때도 임차료·리모델링 지원을 받을 수 있게 하고, 지방으로 내려가는 1인 사업자에게는 전입과 함께 초기 비용을 보태는 트랙을 둔다. 빈 상가에 문을 여는 사람이 새 사업자만 있어야 할 이유는 없다.</p>
<p><b>셋째, 공공 임차 대상은 상권 데이터를 공개한 뒤에 고른다.</b> 동·상권별 공실률(전층·1층·집합), 1층 환산임대료, 유동인구와 업종 분포를 먼저 공개하고, 임차할 상가마다 공실 기간과 용도변경 가능 여부, 부설주차장 요건을 표로 붙인다. 지자체가 '빈 곳'이 아니라 '이 업종이 들어올 수 있는 곳'을 고르게 하려면 조사가 아닌 공개가 먼저다.</p>
<p><b>넷째, 공실 통계의 기준을 손본다.</b> 공실률은 면적 기준이고, 조사 표본은 일정 비율 이상 임대 중인 건물에서만 고른다. 부동산원 스스로 체감 공실률보다 낮게 나올 수 있다고 안내한다. 2026년 1분기부터 1층 공실률을 따로 내기 시작한 것처럼, 호실 수 기준 공실률과 '빈 점포의 평균 공실 기간'을 함께 공표하고, 임대율이 낮은 건물까지 표본을 넓혀야 지방 상권의 실제 빈 자리가 보인다.</p>
<p><b>다섯째, 3년 뒤를 계약서에 미리 적는다.</b> 임대료 지원이 끝나는 시점의 조건을 입점 전에 알려 주고, 졸업 뒤에도 지역 안의 다른 점포로 옮길 수 있는 연장 트랙과 매출·상권 분석, 온라인 판로, 공동 마케팅 같은 자립 지원을 붙인다. 성적표는 몇 개 점포를 열었는지가 아니라, 3년 뒤 그 자리에 불이 켜져 있는 비율로 매년 공개한다.</p>
<h2>서울 175만 5,000원과 경북 43만 3,000원 사이</h2>
<p>나는 2026년 10월 29일 서울 서초동에 1인 사업체를 등록했다. 사무실 월세를 내며 일하는 사람으로서 이번 표에서 먼저 눈에 들어온 것은 공실률이 아니라 임대료였다. 1층 소규모 상가 10평의 월 환산임대료가 서울은 175만 5,000원, 전국은 68만 4,000원, 경북은 43만 3,000원이다. 서울의 사무실 한 칸이 경북의 점포 네 칸에 맞먹는다. 청년이 지방으로 내려가지 않는 이유 가운데 하나는 일자리이기도 하지만, 빈 점포에 들어가도 버틸 수 있는 비용의 차이가 그만큼 크기 때문이기도 하다.</p>
<p>국회입법조사처는 이번 보고서에서 빈 상가를 청년·1인 가구 공유주택과 업무·돌봄시설, 청년 창업공간으로 바꾸자고 했다. 방향은 맞다. 다만 빈 점포를 청년에게 내주는 일은 이미 청년몰이 한 번 해 봤고, 그 결과는 578호 가운데 220호가 비어 있는 숫자로 남았다. 두 번째 문을 열기 전에 첫 번째 문에서 왜 사람들이 나왔는지를 먼저 읽어야 한다.</p>
<p>질문 하나 남긴다. 220호가 비어 있는 청년몰에 다시 청년을 부르려는가. 그렇다면 새 리모델링 예산부터가 아니라, 입점 3년 뒤에 임대료가 시세로 돌아가는 그 조항부터 바꾸겠는가.</p>`,
  },
  {
    slug: "sh-52-jeonse-waitlist",
    lang: "ko",
    date: "2026-12-22",
    topic: "청년주거",
    title: "1,582호 중 1,433호는 대기번호다",
    subtitle: "SH 제52차 장기전세·제9차 미리내집 2,405호 — 22세 1인 가구에게 열린 문",
    summary: "12월 21일 SH가 장기전세 52차 1,582호와 미리내집 9차 823호를 공고했다. 미리내집은 신혼부부 전용이고, 장기전세 실제 당첨은 149호뿐이다. 22세 미혼 1인 가구의 문턱을 공고문 숫자로 계산했다.",
    author: "김유빈 · 아뜰리에 AX 대표 · 청년주거·공공데이터 정책 분석",
    note: "이 글은 서울주택도시개발공사 「제52차 장기전세주택 입주자 모집공고」·「제9차 장기전세주택2(아파트형 미리내집) 입주자 모집공고」(2026-12-21) 원문 PDF 4종을 직접 내려받아 표를 전수 계산하고, 고용노동부 「2026년 적용 최저임금 고시」(시급 10,320원, 월 환산 2,156,880원)와 대조한 개인 의견입니다. 호수·면적·보증금은 공고문 표의 값을 그대로 썼고, 개인의 소득·자산·가구 판정은 사회보장정보시스템 조회 결과에 따릅니다.",
    body: `<p>12월 21일 서울주택도시개발공사(SH)가 두 공고를 냈다. 제52차 장기전세주택 1,582세대, 제9차 장기전세주택2 '미리내집' 823세대. 합치면 2,405세대다. 숫자만 보면 서울 청년 주거 공급이 한꺼번에 쏟아진 것처럼 보인다. 그러나 두 공고문의 자격표와 공급표를 끝까지 읽으면, 22세 미혼 1인 가구가 실제로 앉을 수 있는 의자는 훨씬 적다.</p>
<h2>2,405호 가운데 823호는 처음부터 닫힌 문이다</h2>
<p>미리내집(장기전세주택2)은 이름부터 '신혼부부'를 위한 주택이다. 제9차 공고문은 신청자격을 공고일 현재 서울에 거주하는 무주택세대구성원으로 두되, 신혼부부는 혼인신고일로부터 7년 이내(2019-12-22 이후)이거나, 예비신혼부부는 혼인 계획 중이며 입주 전까지 혼인 사실을 증명할 수 있어야 한다고 적는다. 소득 기준표도 2인 가구 120%(7,039,524원)에서 시작해 1인 가구 칸이 아예 없다. 미혼 1인 가구는 응모 자체가 불가능하다. 전체 2,405호의 34.2%, 823호가 처음부터 다른 사람들의 문이다.</p>
<p>823호의 자리도 쏠려 있다. 강서구 마곡 16단지가 240호로 가장 많고, 서초구가 207호(25.2%)다. 서초 207호의 보증금 가운데 가구수로 가중한 중위값은 9억 480만 원이다. 반포자이 44호, 아크로리츠카운티 43호, 래미안퍼스티지 32호, 메이플자이 17호가 그 안에 들어 있다.</p>
<h2>남은 1,582호 가운데 실제 당첨은 149호다</h2>
<p>제52차 장기전세의 1,582호는 신규공급 149호, 건설형 재공급 996호, 매입형 재공급 378호, 서울리츠3호 59호로 이뤄진다. 문제는 재공급 1,433호(90.6%)가 모두 '예비입주자' 방식이라는 점이다. 공고 시점에 빈집이 없어서, 앞으로 공가가 나면 순번이 돌아왔을 때 입주하는 대기자다. 유효기간은 당첨자 발표일부터 12개월(2028-07-15까지)이다. 즉 "1,582세대 공급"의 90.6%는 지금 당장 열쇠가 아니라 번호표다.</p>
<p>실제로 당첨자가 나오는 신규 149호는 전부 서울시 매입형이고, 강동·마포·서초·성동의 5개 단지에 흩어져 있다. 그중 29호는 고령자·장애인·노부모부양자·국가유공자·2자녀 이상 가구의 우선공급이고, 일반공급은 120호다. 서초구 몫은 방배동 아크로리츠카운티 44㎡ 43호(일반 36·우선 7), 보증금 6억 450만 원뿐이다. 그나마 50㎡ 미만 매입형은 자치구 거주자 1순위, 연접 자치구 2순위, 그 외 3순위로 순위가 갈린다. 서울리츠3호 59호는 101~114㎡이고 최초 입주가 2009~2014년이라 20년 임대의무기간이 끝나면 갱신이 거절될 수 있다.</p>
<h2>1인 가구는 신청할 수 있다. 다만 1인 기준으로 심사한다</h2>
<p>제52차 공고문의 신청자격은 "공고일 현재 서울특별시에 거주하는 성년자인 무주택세대구성원"이다. 1인 가구를 막는 조항은 없다. 만 19세 이상이면 연령도 통과한다. 대신 소득 기준이 가구원수별 표로 갈라지고, 1인 가구는 그 표의 가장 낮은 칸을 받는다.</p>
<p>1인 가구 월평균소득 상한은 70% 2,669,354원, 105% 4,004,031원, 150% 5,720,045원이다. 70% 이하이면 60㎡ 이하 건설형의 1·2순위(청약저축 24회 이상이 1순위, 그 외 2순위), 105% 이하이면 매입형 60㎡ 이하(24회 이상 1순위·6회 이상 2순위·그 외 3순위)와 건설형 60㎡ 이하의 3·4순위, 150% 이하이면 60㎡ 초과 85㎡ 이하까지 문이 열린다. 2026년 최저임금 전일제 월급 2,156,880원과 견주면 70%는 1.24배, 105%는 1.86배, 150%는 2.65배다. 최저임금 일자리 하나로는 70% 문턱에서 24%p 여유가 있을 뿐이고, 60㎡를 넘는 683호(43.2%)는 150% 문턱이다. 총자산 6억 6,200만 원, 자동차 4,542만 원 이하 요건도 함께 본다.</p>
<p>가구 구성도 그대로 더해진다. 무주택세대구성원은 신청자 본인뿐 아니라 같은 주민등록표에 올라 있는 직계존속·직계비속의 소득·자산·주택 소유까지 검증한다. 주민등록을 따로 옮겨 세대원이 본인 한 명이면 1인 가구 기준을 받지만, 부모와 같은 등본이면 부모의 소득과 집까지 합산된다. 30세 미만 미혼 청년의 '독립'은 주민등록표 한 장에 달려 있는 셈이다.</p>
<h2>보증금 중위 5억 1,714만 원, 연소득의 7.5~16배</h2>
<p>제52차 전세금(보증금)은 1억 5,600만 원(강북구 프레비스타 41㎡)에서 13억 8,840만 원(서초구 래미안퍼스티지 84㎡)까지다. 가구수로 가중한 중위값은 5억 1,714만 원. 1인 가구 70% 소득(연 3,203만 원)의 16.1배, 105%(연 4,805만 원)의 10.8배, 150%(연 6,864만 원)의 7.5배다. 3억 이하는 39호(2.5%)뿐이고, 5억을 넘는 집이 913호(57.7%)다.</p>
<p>계약금은 10%를 계약 시(2027-07-28~30)에, 나머지 90%를 입주 시에 낸다. 신규 149호의 계약금은 4,180만~7,402만 원, 재공급까지 포함한 최대 계약금은 1억 3,884만 원이다. 미리내집에는 보증금의 30%를 퇴거 시까지 유예하는 납부유예 제도(2026년 기준 연 2.73%)가 있지만, 제52차 장기전세에는 같은 표가 없다.</p>
<h2>25점짜리 가점표에서 22세 미혼의 상한은 4~5점이다</h2>
<p>제52차의 동일순위 선정 기준은 다섯 항목, 각 5점으로 25점 만점이다. ① 서울 연속거주기간(만 19세 이후) ② 무주택기간 ③ 나이 ④ 부양가족 수 ⑤ 청약저축 납입 횟수. 여기에 결정적인 단서가 붙는다. "만 30세 미만의 미혼신청자는 무주택기간 점수 없음." 30세가 되기 전에 혼인하지 않으면 무주택기간 점수가 0점이라는 뜻이다.</p>
<p>22세 미혼은 ②가 0점, ③ 나이는 35세 미만이라 1점, ④ 부양가족은 0점이다. ① 서울 연속거주기간은 만 19세(2023-05-18) 이후 서울에 연속 거주한 기간이 최대 3년 남짓이라 3점이 상한이고, ⑤ 청약저축 납입 횟수는 36~60회면 1점(24회 미만 0점)이다. 다 합쳐 4~5점. 반면 40대 기혼 무주택자는 같은 표에서 ①~⑤로 15~20점을 받는다. 같은 표에서 22세와 40대가 경쟁한다.</p>
<p>SH는 이 가점 순으로 모집세대수의 500% 내외만 서류심사 대상자로 추린다. 선순위 신청자가 500%를 넘으면 후순위 접수 자체를 열지 않는다. 서류를 내기도 전에 가점에서 밀리면 1인 가구는 접수 버튼을 누를 기회조차 얻지 못한다.</p>
<h2>요구는 다섯 가지다</h2>
<p><b>① 공급 호수와 당첨 호수를 나눠 공표해야 한다.</b> "1,582세대"와 "당첨 149세대·예비 1,433세대"는 같은 숫자가 아니다. 예비입주자 유효기간과 최근 3년의 실제 공가 전환율을 함께 내야 한다.</p>
<p><b>② 가구 형태별 문을 첫 장에 적어야 한다.</b> 미리내집 823호가 신혼부부 전용이라는 사실은 자격표 한 줄에 있다. 2,405호라는 합계 앞에서 1인 가구가 지원할 수 있는 호수(제52차 일반공급 1,491호, 그중 신규 120호)를 공고 첫 장에 적어야 한다.</p>
<p><b>③ 가점표에 1인 가구 칸을 만들어야 한다.</b> 만 30세 미만 미혼에게 무주택기간 0점을 주고 부양가족 0점을 주면 25점 표에서 4~5점으로 시작한다. 연령·가구원수 구간을 나누거나 1인 가구 별도 배점을 둬야 경쟁이 성립한다.</p>
<p><b>④ 소득 문턱을 최저임금과 함께 적어야 한다.</b> 70% 2,669,354원은 2026년 최저임금 전일제 월급의 1.24배, 150% 5,720,045원은 2.65배다. 기준 옆에 최저임금 배수를 병기하면 신청자가 자기 문을 미리 알 수 있다.</p>
<p><b>⑤ 계약금 10%·잔금 90% 구조에 분할납부를 붙여야 한다.</b> 미리내집에는 보증금 30% 납부유예가 있다. 제52차에는 없다. 당첨 발표(7/16)에서 계약(7/28~30)까지 2주, 계약금은 신규 기준 4,180만~7,402만 원이다. 같은 유예와 전세자금 대출 가능성 표기를 장기전세에도 붙여야 한다.</p>
<h2>질문 하나</h2>
<p>12월 21일의 2,405호 가운데 22세 미혼 1인 가구가 실제로 당첨을 기대할 수 있는 호수는 149호 속 일반공급 120호, 그중에서도 대부분 60㎡ 이하의 3·4순위다. 공급 실적을 "1,582세대"로 발표하는 사이, 한 세대의 90.6%가 대기번호라는 사실은 다음 공고 첫 장에 적힐 것인가.</p>`,
  },
  {
    slug: "great-sleep-theory-gap",
    lang: "ko",
    date: "2026-12-22",
    topic: "AX 전략",
    title: "잠든 사이 벌어지는 것은 격차다",
    subtitle: "'대수면 이론'에 대한 반론 — 모델은 기다리면 좋아지지만, 일은 기다려도 바뀌지 않는다",
    summary: "AI를 공부하지 말고 다음 모델을 기다리라는 '대수면 이론'은 절반만 맞다. 빨리 낡는 것은 도구 요령이고, 남는 것은 업무 지도·규칙·기록이다. 모델과 현장 사이의 그 차이가 지금 AX의 아비트라지다.",
    author: "김유빈 · 아뜰리에 AX 대표 · 업무 진단과 AI 거버넌스 설계",
    note: "이 글은 온라인에서 확산된 '대수면 이론' 논의(뉴스클레임 김윤호 칼럼 「취업 준비생에겐 사치인 '대수면 이론'」 등)를 계기로, 아뜰리에 AX의 시연 제품과 작업 원칙을 바탕으로 2026년 12월 22일에 쓴 개인 의견입니다. 특정 기업의 도입 효과를 수치로 제시하지 않으며, 본문의 곡선 비유는 개념 설명입니다.",
    body: `<p>요즘 '대수면 이론'이라는 말이 돈다. 지금 AI 활용법을 애써 익혀도 몇 달 뒤면 다음 모델이 그 과정까지 자동화할 테니, 조급해하지 말고 잠이나 자라는 이야기다. 중국 온라인에서 시작해 국내 SNS로 넘어왔다고 알려졌다. 농담처럼 들리지만 절반은 맞다.</p>
<h2>맞는 절반: 빨리 낡는 기술</h2>
<p>프롬프트 문장 요령, 도구마다 다른 버튼 위치, 모델별 우회법은 실제로 빨리 낡는다. 반년 전의 비법이 지금은 기본 기능이 되어 있다. 이것을 따라잡으려 매주 새 강의를 듣는 일은 감가상각이 빠른 자산에 계속 돈을 붓는 것과 같다. 여기까지는 대수면 이론이 옳다.</p>
<h2>틀린 절반: 모델은 회사 안으로 걸어 들어오지 않는다</h2>
<p>다음 모델이 아무리 좋아도 혼자서는 알 수 없는 것이 있다. 이 회사의 주간 보고가 누구의 손을 몇 번 거치는지, 담당자가 머릿속으로만 처리하는 예외가 무엇인지, 어느 파일이 최신본인지, 틀렸을 때 누가 멈추는지. 이것은 학습 데이터에 없다. 현장에 있다.</p>
<p>모델의 성능 곡선은 가파르게 오르는데, 조직이 그 성능을 실제 업무로 옮기는 곡선은 거의 평평하다. 두 곡선 사이가 벌어질수록 같은 모델을 쓰고도 결과가 갈린다. 잠든 사이 벌어지는 것은 모델의 성능이 아니라 이 격차다.</p>
<h2>격차가 곧 아비트라지다</h2>
<p>금융에서 아비트라지는 같은 것이 두 곳에서 다른 값에 거래될 때 생긴다. 지금 AI가 그렇다. 같은 모델이 어떤 회사에서는 보고서 한 장을 대신 쓰는 데 그치고, 어떤 회사에서는 여섯 단계의 손일을 한 번의 판단으로 줄인다.</p>
<p>값의 차이를 만드는 것은 모델이 아니다. 그 회사의 업무 지도, 규칙과 예외 목록, 데이터의 구조와 최신본 기준, 승인 관문과 실행 기록이다. 이것들은 모델이 바뀌어도 낡지 않는다. 오히려 모델이 좋아질수록 더 많은 일을 맡길 수 있는 토대가 된다. 감가상각이 아니라 복리다.</p>
<h2>개인은 자도 되지만, 조직은 자면 안 된다</h2>
<p>개인이 도구 요령을 쫓지 않아도 된다는 말에는 동의한다. 그러나 조직은 사정이 다르다. 다음 모델이 왔을 때 바로 꽂아 쓸 자리가 있어야 한다. 무엇을 맡길지 정한 범위, 어떤 권한을 줄지 정한 설계, 누가 어떤 근거로 확인할지 정한 검토, 무엇이 밖으로 나가도 되는지 정한 공개 기준이다.</p>
<p>이 네 가지가 준비된 회사는 새 모델의 성능을 그날 받는다. 준비되지 않은 회사는 더 좋은 모델을 또 하나의 채팅창으로 쓴다.</p>
<h2>아뜰리에 AX가 메우는 자리</h2>
<p>아뜰리에 AX는 이 격차를 메운다. 모델을 팔지 않고, 모델이 바뀌어도 남는 쪽을 만든다. 업무가 실제로 흐르는 길을 그리고, 사람이 판단할 곳과 AI가 실행할 곳의 경계를 정하고, 그 경계를 코드로 강제하고, 운영 중에도 누가 무엇을 확인했는지 남게 한다. 특정 도구의 기능에 기대지 않고 모델 중립으로 설계하는 이유도 같다. 다음 모델이 오는 날 고객이 할 일은 교체 하나여야 한다.</p>
<p>대수면 이론에 대한 답은 그래서 이렇다. 도구 요령은 내려놓고 자도 된다. 대신 자기 전에 일의 지도를 그려 두라. 잠든 사이 모델은 좋아지고, 지도가 있는 회사만 그 차이를 가져간다.</p>`,
  },
  {
    slug: "youth-policy-application-threshold",
    lang: "ko",
    date: "2026-12-12",
    topic: "청년정책",
    title: "청년 정책의 '신청 문턱'",
    subtitle: "2026 서울 청년 주거사업 실측으로 본 병목",
    summary: "요건은 갖췄는데 절차 앞에서 멈춘다. 2026년 12월 서울 청년 주거 공고 네 건의 접수 조건과 절차를 직접 확인했다.",
    author: "김유빈 · 아뜰리에 AX 대표, 서초청년네트워크 부위원장",
    note: "이 글은 공개된 공고문과 접수 화면을 직접 확인해 쓴 개인 의견입니다.",
    body: `<p>청년 주거 정책을 평가할 때 우리는 보통 물량과 요건을 본다. 몇 호를 공급했는지, 소득 기준이 몇 퍼센트인지. 정작 신청하는 사람이 마주치는 벽은 그 앞이 아니라 그 뒤에 있다. 2026년 12월, 서울의 청년 주거 공고 네 건의 접수 조건과 절차를 직접 확인했다. 요건은 갖췄는데 절차 앞에서 멈추는 지점들이 기록으로 남았다.</p>
<h2>자격 문턱은 낮아졌고, 자본 문턱이 그 자리를 채웠다</h2>
<p>12월 11일 0시에 열린 서초구 방배동 민간임대는 청년 일반공급 40호를 무작위 전자추첨으로 뽑는다. 소득·자산·지역 요건이 없다. 12월 16일 9시에 열리는 서초동 민간임대도 31호에 같은 조건을 건다. 대신 보증금이 1억3,600만원에서 2억800만원이고, 월 임대료는 37만원에서 65만원이다. 계약금은 보증금의 10%, 1,360만원에서 1,490만원을 12월 안에 현금으로 넣어야 한다. 요건표에는 아무것도 적히지 않았지만 실제 심사는 통장 잔고가 한다. 요건을 푼 정책은 문턱을 없앤 게 아니라 종류를 바꿨다.</p>
<p>공공 쪽은 반대다. 요건은 촘촘하고 대신 자본은 적게 든다. 12월 3일 공고된 LH 청년매입임대 4차는 보증금 200만원, 월 94만원 수준의 물량을 포함한다. 기숙사형은 보증금 60만원에 시세의 40%다. 문제는 순위다. 1순위는 수급자·한부모·차상위, 2순위는 부모의 소득과 자산을 합산해 판정하고, 3순위에야 본인 소득 100% 기준이 적용된다. 1인가구 기준선은 월 381만3,363원이다. 서초·강남 물량은 단지당 1세대, 3명이다.</p>
<h2>절차에서 멈추는 지점들</h2>
<p>접수 시각이 자정이다. 접수 사이트는 PC 전용이고 본인 명의 휴대폰 인증을 요구한다. 스마트폰만 있는 신청자는 시각과 기기 두 가지에서 먼저 걸린다. 접수 전날 저녁 사이트에는 “12월 11일 00시” 안내만 떠 있었다. 공고문과 사이트 문구가 어긋날 때 기준을 어디에 둘지는 신청자 몫이다.</p>
<p>서류는 더 직접적이다. 이메일로 접수하는 사회주택 세 건은 주민등록등본과 소득·자산 확인서류가 없으면 접수 자체가 되지 않는다. 세 서류는 정부24와 건강보험공단에서 본인인증만으로 즉시 발급된다. 그런데 공고문 어디에도 그 경로가 적혀 있지 않다.</p>
<p>기다리는 시간도 문턱이다. 12월 3일 공고된 매입임대의 당첨자는 2027년 4월 14일에 발표된다. 넉 달 보름이다. 그동안 다른 주거를 확정하지 못한다.</p>
<p>선택의 근거도 신청자 몫이다. LH는 동일 유형 중복 신청을 막는다. 기숙사형과 매입임대 중 하나를 골라야 하는데, 어느 쪽 당첨 가능성이 높은지 알려 주는 자료는 없다. 공고 캘린더도 고르지 않다. 2026년 2차 공공 청년안심주택 595세대는 8월에 접수를 마감했고, 12월에는 신규 접수가 없다. 발표만 12월 11일에 있다.</p>
<h2>조례와 예산으로 옮길 다섯 가지</h2>
<p><b>접수 시각과 채널을 표준화해야 한다.</b> 자정 동시 오픈을 없애고 최소 닷새, 24시간 창구를 열고 모바일 접수를 허용한다.</p>
<p><b>서류 없는 접수를 설계해야 한다.</b> 본인 동의를 전제로 등본·소득·자산 서류를 공공 마이데이터로 연계하거나, 접수 후 7일 내 제출하는 구조를 택한다.</p>
<p><b>처리기한을 조례로 정해야 한다.</b> 접수 마감부터 발표까지 표준 기간을 두고, 넘길 때는 사유를 공시한다.</p>
<p><b>공고 첫 장에 표준표를 고정해야 한다.</b> 필요서류, 인증수단, 접수기기, 발표일, 문의처 다섯 항목이면 충분하다.</p>
<p><b>순위 설계를 손봐야 한다.</b> 부모 소득 합산 없이 청년 단독 소득으로 판정하는 경로를 넓히고, 단지당 1세대·3명 같은 극소 물량은 별도 트랙으로 분리한다.</p>
<p>청년 정책의 성과는 공급 호수로 보고되지만 체감은 접수 버튼 앞에서 결정된다. 문턱을 낮추는 일은 요건을 푸는 일만이 아니다. 서류를 줄이고, 시각을 늦추고, 기다리는 기간을 줄이는 일이다. 2027년 서울시의회 청년 학술논문 공모전 주제로 이 문제를 제안한 입장에서, 조례와 예산을 심의할 때 이 다섯 가지가 기준선이 되기를 바란다.</p>`,
  },
  {
    slug: "ai-approval-gate-bottleneck",
    lang: "ko",
    date: "2026-12-12",
    topic: "거버넌스",
    title: "생성형 AI 실무 도입의 진짜 병목",
    subtitle: "모델 성능이 아니라 '사람의 승인 관문'이다",
    summary: "도입이 멈추는 곳은 성능이 아니라 책임의 구조다. 승인 관문 네 곳과 기록 네 칸을 현장에서 고정한 이유.",
    author: "김유빈 · 아뜰리에 AX 대표 · 업무 진단과 AI 거버넌스 설계",
    note: "이 글은 실제 수행한 프로젝트와 시연 제품을 바탕으로 쓴 개인 의견이며, 법률 자문이 아닙니다.",
    body: `<p>AI 도입 검토 회의에서 가장 오래 붙잡는 주제는 모델이다. 어느 모델이 몇 점인지, 문맥을 얼마나 길게 읽는지. 정작 현장에서 일이 멈추는 지점은 그 뒤에 있다. 담당자가 “이 결과는 제가 확인했습니다”라고 말할 근거가 없고, 잘못됐을 때 어디서 멈추는지가 정해져 있지 않다. 성능이 아니라 책임의 구조가 비어 있는 것이다.</p>
<h2>승인 없는 자동화는 석 달을 못 간다</h2>
<p>자동화가 사람 손으로 되돌아오는 이유는 세 가지다. 첫째, 결과를 확인한 사람이 누구인지 남지 않는다. 둘째, 실패했을 때 자동으로 멈추는 지점이 없다. 셋째, 검증했다는 말과 검증하지 않았다는 말이 구분되지 않는다. 세 가지 모두 모델로는 해결되지 않는다.</p>
<p>내가 만든 시연 제품에서 승인 관문은 네 곳으로 고정했다. 무엇을 맡길지 정하는 범위, 어떤 도구와 권한을 줄지 정하는 설계, 결과를 누가 어떤 근거로 볼지 정하는 검토, 그리고 대외로 나가는 것을 허락하는 공개다. 각 관문에서 사람이 멈춘다. 검사를 하지 않은 항목은 '통과'가 아니라 '미검증'으로 표시한다. 실패하면 감추지 않고 기록한 뒤 다시 검사한다. 그 화면이 브라우저 안 시뮬레이션이고 실제 AI 호출은 별도 설정이 있어야 켜진다는 점도 화면에 적는다.</p>
<h2>승인은 성실함이 아니라 코드로 강제해야 한다</h2>
<p>사람의 주의력에 기대는 승인은 반드시 무너진다. 그래서 몇몇 프로젝트에서는 승인 조건을 코드가 거부하게 만들었다. 공공데이터 브리핑 엔진에서는 근거 주소, 발행일, 기준일, 단위가 없는 문장은 테스트가 실패하고 화면에 실리지 않는다. 확률은 검증 모형의 조건을 모두 갖춘 경우에만 표시하고, 기준 모형보다 성적이 나쁘면 아예 표시하지 않는다. 민감한 입력을 받는 서비스는 서버와 데이터베이스를 두지 않고 브라우저 안에서만 계산하며, 외부로 나가는 요청이 0건인지 자동 테스트로 확인한다. 데이터가 나가지 않는 구조를 먼저 만들고, 그다음에 승인 절차를 얹는다.</p>
<p>법무법인에서 법률 실무를 다루며 이 분업이 통했다. 반복 대조는 시스템이 하고 최종 판단은 담당자가 한다. 시스템은 '검토할 대상'을 드러내는 데서 멈춘다. 정직하게 남긴 한계도 있다. 도입 전 처리 시간을 재두지 않았으므로 단축률을 숫자로 말하지 않는다. 이 침묵도 승인 구조의 일부다. 확인하지 않은 것을 확인한 것처럼 말하는 순간 그 구조는 신뢰를 잃는다.</p>
<h2>모델은 갈아치우고 관문은 남는다</h2>
<p>성능표는 6개월마다 바뀐다. 관문 설계는 한 번 정하면 3년을 간다. 그래서 관문은 처음부터 모델 중립으로 짜야 한다. 특정 서비스의 기능에 승인 절차를 붙박이로 넣으면, 모델을 바꾸는 날 절차도 함께 뜯어고쳐야 한다. 반대로 승인 계층을 실행 도구 바깥에 두면 모델을 바꿔도 관문은 그대로 쓴다. 단발 실행 모드에서 도구가 자체 승인 창을 자동으로 통과시키는 경우가 있어, 승인은 반드시 실행 계층 바깥에서 강제해야 한다.</p>
<p>관문이 없으면 자동화는 개인기로 돌아간다. 만든 사람이 떠나면 고칠 사람도 사라진다. 그래서 인수인계 문서에는 승인 지점과 기록이 어디에 쌓이는지를 함께 적는다.</p>
<p>관문마다 세 가지를 붙이면 운영이 된다. 승인자 이름, 되돌리는 방법, 그리고 기록 네 칸이다. 누가, 언제, 무엇을, 어떤 근거로. 기록 없는 승인은 승인이 아니다.</p>
<p>2026년 12월 경찰대학 치안정책연구소의 2027년 연구주제 공모에 “생성형 AI 보조 업무에서의 승인 관문과 실행기록 표준화”를 제안했다. 수사·행정 문서처럼 오류의 비용이 큰 영역일수록 필요한 것은 더 좋은 모델이 아니라, 누가 무엇을 확인했는지 남기는 최소한의 형식이다.</p>
<p>도입률은 자랑이 되기 쉽다. 그러나 조직에 남는 것은 기록이다. “AI가 몇 건을 처리했는가”보다 “사람이 몇 건을 확인했고, 그중 몇 건을 되돌렸는가”가 운영 지표가 되어야 한다. 되돌린 건수가 0이라면 그것은 성과가 아니라 검증이 없다는 신호일 수 있다.</p>`,
  },
  {
    slug: "youth-housing-eligibility-verdict",
    lang: "ko",
    date: "2026-12-16",
    topic: "청년주거",
    title: "자격은 있는데 판정이 없다",
    subtitle: "12월 14일, 청년주거 8건이 같은 날 열렸다",
    summary: "2026년 12월 14일 서울 청년주거 사업 여덟 건이 같은 날 열렸다. 유형·세대·중복·대출 네 가지 판정이 신청자에게 남은 구조와, 기관이 '적격·부적격·확인 필요'를 문서로 내주는 개선안을 정리했다.",
    author: "김유빈 · 아뜰리에 AX 대표, 서초청년네트워크 부위원장",
    note: "이 글은 공개된 공고문과 접수 화면을 직접 확인해 2026년 12월 14일 기준으로 쓴 개인 의견입니다.",
    body: `<p>12월 14일, 서울에서 청년 대상 주거 사업 여덟 건이 접수를 시작했다. LH 청년매입임대와 기숙사형, SH 보증금지원형 장기안심 2차, 리마크빌 마포, 맹그로브 창천, 태릉입구 와이엔타워, 청량리 퀸즈W, LH 서울가좌·휘경 행복주택이다. 접수 창구는 여섯 곳이 넘고, 여는 시각도 자정과 오전으로 갈렸다. 이틀 뒤에는 마장역 한영스테이와 서초동 도무스서초가 열린다.</p>
<p>보증금의 폭도 넓다. 맹그로브 창천 26A는 보증금 9,260만원·월 90만원에서 2억1,600만원·월 38만원까지, 한영스테이는 8,300만원·월 51만원에서 1억2,700만원·월 32만원까지다. 같은 단지 안에서도 고른 안에 따라 12월에 넣을 현금이 두 배로 벌어진다.</p>
<h2>요건은 적혀 있는데 판정이 없다</h2>
<p>문제는 그 요건에 내가 해당하는지를 아무도 판정해주지 않는다는 것이다.</p>
<p>먼저 유형이다. LH 청년매입임대는 졸업생을 '취업준비생'이 아니라 '청년' 유형으로 분류한다. 어느 유형으로 들어가느냐에 따라 순위와 서류가 달라지는데, 이 구분은 공고문을 읽어서 알 수 없고 졸업일과 재학 여부를 유형표에 대조해야 나온다.</p>
<p>다음은 세대다. SH 장기안심은 '무주택세대구성원'을 요건으로 건다. 본인만 무주택이면 되는 사업과 등본에 올라 있는 세대원 전원이 무주택이어야 하는 사업이 같은 주에 열린다. 실거주지와 등본 주소가 다른 청년, 등본에 부모가 남아 있는 청년은 자기 자격을 스스로 확정할 수 없다.</p>
<p>중복 규칙은 더 나쁘다. LH 4차는 매입임대와 기숙사형 사이에 '동일유형 중복 신청 불가'를 걸고, 같은 기관의 행복주택 공고에는 '1세대 1주택 신청 원칙, 중복 신청 시 전부 무효'라고 적혀 있다. 두 문구가 어떻게 맞물리는지는 공고문만으로 판정되지 않는다. 문의처는 LH 1600-1004이고, 전화를 걸기 전에 무엇을 물을지부터 정리해야 한다.</p>
<h2>잘못 고르면 0이 되고, 겁내면 0이 된다</h2>
<p>중복 신청은 전부 무효가 될 수 있다. 그래서 대부분은 한 건만 고른다. 그런데 여덟 건 가운데 어느 쪽이 유리한지 알려주는 자료는 없다. 위험을 피한 선택이 가장 불리할 수 있고, 규칙을 지키는 사람이 손해를 본다.</p>
<p>대출도 판정 대상이다. 서초동 민간임대 공고에는 사업비 근저당으로 일반 전세자금대출이 제한될 수 있다는 문구가 있다. 보증금을 낮추면 월세가 오르고, 높이면 계약금과 대출 심사가 따라온다. 기다리는 기간도 제각각이다. LH 4차 당첨자는 2027년 4월 14일, 행복주택은 3월 31일에 발표되고, 와이엔타워는 이틀 뒤인 12월 16일 결과가 나온다. 넉 달을 기다리는 동안 다른 주거를 확정하지 못한다.</p>
<h2>판정은 규칙이 명확한 일이다</h2>
<p>정책 요구는 간단하다. 자격 판정을 신청자에게서 떼어내는 것이다.</p>
<p>등본·소득·자산·자동차·주택 보유 이력은 정부24와 행정정보 공동이용으로 이미 조회된다. 필요한 것은 계산이 아니라 기관이 결과를 문서로 내주는 절차다. 답은 '적격·부적격·확인 필요' 세 가지로 충분하고, 확인 필요로 남은 항목에는 확인 대상과 담당 창구를 적는다.</p>
<p>중복 규칙은 기관과 유형을 가로세로에 놓은 한 장의 표로 공시해야 한다. 지금은 그 표를 신청자가 머릿속으로 만든다. 임대조건에는 근저당 설정 여부, 전세자금대출 가능 여부, 보증금 대비 자기자금을 세 줄로 붙인다. 접수 창구와 인증수단도 통일해야 한다. 인증서 11종을 요구하는 곳, 휴대폰 인증만 받는 곳, PC에서만 열리는 곳이 같은 날 함께 열려 있다.</p>
<p>제가 만드는 서비스도 자격을 판정하지 않는다. 판정은 기관의 권한이고, 사적 서비스가 대신 판정하면 책임만 신청자에게 남는다. 요구하는 것은 편법이 아니라, 판정할 수 있는 곳이 판정을 하라는 것이다.</p>
<h2>숫자는 맞는데 사람이 빠져 있다</h2>
<p>주거 사업의 성과는 공급 호수로 보고된다. 여덟 건이 같은 날 열렸다는 것은 공급이 늘었다는 뜻이 아니라 접수 창구가 여섯 곳으로 늘었다는 뜻이다.</p>
<p>자격 판정은 원래 행정의 일이다. 규칙은 문서로 있고, 필요한 자료는 공공 시스템 안에 있다. 그 일을 신청자에게 넘기면, 규칙을 가장 잘 아는 사람이 아니라 가장 꼼꼼한 사람이 당첨된다. 청년주거 정책의 다음 개선은 물량이 아니라 판정 절차에서 나와야 한다.</p>`,
  },
  {
    slug: "dawn-bus-two-seouls",
    lang: "ko",
    date: "2026-12-17",
    topic: "도시·교통",
    title: "새벽 4시, 두 개의 서울",
    subtitle: "한남대교를 건너는 귀가와 영등포를 도는 출근",
    summary: "새벽 4시 홍대에서 서초로 가는 버스는 두 갈래다. 한쪽은 하루가 끝나는 시간, 다른 쪽은 시작되는 시간이다. 갈라놓는 것은 풍경이 아니라 시간표와 근로계약서에 적힌 비대칭이다.",
    author: "김유빈 · 아뜰리에 AX 대표, 서초청년네트워크 부위원장",
    note: "이 글은 공개된 보도와 서울시 자료를 근거로 쓴 개인 의견입니다. 6411번 승객 구성은 2020년 조사 시점의 관찰이며 2026년 현재도 같다고 단정하지 않습니다.",
    body: `<p>새벽 네 시, 홍대에서 서초동 집으로 가는 버스는 두 갈래 길 중 하나를 고른다. 한남대교와 동호대교를 건너 한남동과 압구정을 지나 서초로 내려오는 길이 있고, 영등포와 관악을 훑고 올라와 서초로 들어오는 길이 있다. 출발지도 도착지도 같은데, 창밖으로 흐르는 풍경은 같은 도시라고 부르기 어려울 만큼 다르다.</p>
<h2>같은 시각, 반대 방향으로 흐르는 시간</h2>
<p>한남대교 쪽 새벽 네 시는 하루가 끝나는 시간이다. 압구정의 불은 대부분 꺼져 있고, 남은 사람들은 마지막 잔을 비우고 집으로 돌아간다.</p>
<p>반대로 영등포와 관악 쪽 새벽 네 시는 하루가 시작되는 시간이다. 버스에 오르는 사람은 대개 60~70대이고, 손에는 반찬이 든 보따리가 들려 있다. 같은 시각, 같은 서울인데 시간의 방향 자체가 반대다.</p>
<p>이 차이는 감상이 아니라 시간표와 계약서에 적혀 있다. 두 노선이 갈라놓는 것은 풍경이 아니라, 누가 도시의 아침을 준비하고 누가 그 아침을 소비하는가라는 역할이다.</p>
<h2>6411번이 증명한 것</h2>
<p>가장 선명한 기록은 2020년 1월 한겨레가 6411번 버스 첫차에 세 번 올라 취재한 기사다. 새벽 네 시 구로 거리공원에서 출발한 버스는 11분 만에 만석이 되고, 20분쯤 지나면 발 디딜 틈이 없다. 승객 열에 아홉은 강남 빌딩의 청소노동자였고, 대부분 60대이거나 70대였으며, 월급은 140만~170만원 수준이었다.</p>
<p>기사 속 한 승객은 종점까지 15분을 걸어와 첫차에 몸을 실었다. 집 앞 정류장에서 타면 앉을 자리가 없어서다. 한 시간 넘게 서서 가면 그날 일을 할 수가 없다.</p>
<p>이 버스를 세상에 알린 것은 2012년 고 노회찬 의원의 연설이다. 그는 이 버스에 타는 사람들이 이름 대신 "아주머니"나 "미화원"으로 불린다며 "투명인간"이라고 했다. 그런데 투명함은 사회의 시선만이 만들어낸 것이 아니다. 근로계약서가 만든 부분이 더 크다.</p>
<h2>계약서 밖에서 앞당겨진 새벽</h2>
<p>르포작가 김동수의 《유령들: 어느 대학 청소노동자 이야기》(삶창, 2020)에는 이런 대목이 나온다. 근로계약서에는 출근이 오전 6시로 적혀 있는데, 4시까지 나오지 않으면 "지각"이었다. 계약서에 적힌 시각과 실제로 요구되는 시각 사이에 두 시간의 무급 노동이 숨어 있는 것이다.</p>
<p>2019년 시사IN에 실린 한 노동변호사의 글은 그 이유를 더 직설적으로 적었다. "학생들이 오기 전에 치우고 사라져야 한다"는 요구가 조기 출근을 만들고, 그 시간은 임금에 들어가지 않는다.</p>
<p>같은 구조는 강남만의 일이 아니다. 2021년 1월 한국일보가 여의도 빌딩 청소노동자의 하루를 동행한 기사에는 시급 8,800원을 받는 노동자가 새벽 4시 32분에 버스에서 내려 택시를 잡는 장면이 나온다. 택시비 7,000원은 시급에 맞먹는다.</p>
<p>환승과 대기를 감당할 시간이 없어서다. 한 시간의 무료 노동을 택시비로 다시 지불하는 셈이다. 새벽 동선의 문제는 이동의 문제가 아니라 임금과 시간의 문제다.</p>
<h2>같은 새벽에 일하는 두 종류의 사람</h2>
<p>새벽에 일하는 사람은 청소노동자만이 아니다. 홍대 클럽의 바텐더와 경비, 마감 청소를 맡은 사람도 그 시간에 퇴근한다. 두 사람 모두 밤에 일하고 새벽에 버스를 탄다.</p>
<p>다른 것은 그 이동이 무엇으로 분류되는가다. 한쪽의 귀가는 여가의 끝으로 읽히고, 다른 쪽의 출근은 보이지 않는 준비로 처리된다. 같은 시간, 같은 정류장, 같은 요금인데 한쪽만 '심야 문화'의 통계에 들어가고 다른 쪽은 어느 통계에도 남지 않는다.</p>
<h2>서울시가 센 2억 건에 없던 항목</h2>
<p>서울시는 2022년 올빼미버스(심야 전용 시내버스) 노선을 9개에서 14개로 늘리면서 약 2억 건의 데이터를 분석했다. 2021년 11월 평일 0~4시를 대상으로 서울생활데이터 1억4,300만 건, 교통카드 6,500만 건, 택시 카드 400만 건을 묶은 결과다. 이 시간대 유동인구는 34만2,000명이었고, 출·도착이 가장 많은 곳은 강남 역삼1동(14,461명), 마포 서교동(10,013명), 영등포 여의동(8,237명) 순이었다. 서초3동이 5,743명으로 7위에 올랐다.</p>
<p>이 분석에서 가장 눈에 걸리는 숫자는 수단 분담이다. 심야 이동에서 택시는 26.1%를 차지했고, 심야버스는 2.7%에 그쳤다. 5km 이상 통행만 보면 택시 55.5%, 심야버스 6.4%로 격차가 더 벌어진다. 이동 거리가 길수록 대중교통이 사라지고, 그 자리를 돈이 채운다.</p>
<p>다만 이 2억 건에는 없는 항목이 하나 있다. 사람이 그 시간에 왜 움직이는지다. 데이터는 강남과 홍대와 여의도에 사람이 몰린다는 사실을 알려주지만, 그중 누가 마지막 잔을 마시고 돌아가는 사람이고 누가 빌딩 로비를 닦으러 가는 사람인지는 알려주지 않는다. 통행의 목적이 빠진 이동 데이터는 도시의 앞면만 비춘다.</p>
<h2>심야버스는 귀가 시간표다</h2>
<p>지금 서울의 심야버스는 14개 노선, 140대가 밤 11시부터 새벽 6시까지 운행한다. 요금은 2,500원이고, 기점 첫차는 밤 11시대에서 자정 사이에, 막차는 새벽 3시 10분에서 4시 10분 사이에 끊긴다.</p>
<p>구조를 보면 이 시간표가 누구를 위해 짜였는지 분명해진다. 시작이 밤 11시라는 것은 '집에 돌아가는 사람'을 기준으로 잡힌 시간이다. 일을 시작하러 나가는 사람의 시각은 어디에도 기준으로 들어가 있지 않다.</p>
<p>이 비대칭을 부와 가난의 대비로만 읽으면 놓치는 것이 있다. 여기서 갈리는 것은 소득 수준이 아니라 배차표의 설계 기준이다. 누구의 하루가 끝나는 시각에 차를 맞췄는가, 그 한 줄이 새벽 노동자의 통근 시간과 통근비를 결정한다.</p>
<p>노선이 서남권을 지나지 않는 것도 아니다. N64번은 개화에서 영등포와 노량진을 거쳐 강남으로 가고, N51번은 시흥동에서 신도림과 영등포와 홍대를 지나 광화문으로 간다.</p>
<p>문제는 배차와 시각이다. 이 노선들은 30분 안팎 간격으로 하루 몇 회에 그치고, 새벽 3시대에 막차가 끊긴다. 그 뒤를 일반 첫차가 새벽 4시에 잇는데, 그 사이가 비어 있다. 출근하는 사람이 가장 급한 시간대에 차가 가장 적다.</p>
<p>요금도 같은 방향을 가리킨다. 심야버스 왕복 5,000원을 한 달 22일 타면 11만원이다. 월 140만원을 버는 사람에게는 월급의 7.9%다. 여기에 무급 조기출근 한 시간이 매일 붙으면, 새벽 노동자는 통근에 시간과 임금을 두 번 지불한다.</p>
<h2>두 갈래 길을 정책으로 옮기면</h2>
<p><b>첫째, 새벽 3시대 막차와 4시 첫차 사이의 공백을 없애야 한다.</b> 출근 수요가 확인된 구간은 4시대 배차를 15분 이내로 당기고, 이를 위해 심야버스와 첫차 시간표를 하나의 표로 묶어 공표해야 한다.</p>
<p><b>둘째, 수요조사의 단위를 바꿔야 한다.</b> 지금의 이동 데이터는 사람을 세지만, 청소와 건설 용역 현장은 사람이 아니라 계약상 출근시각으로 움직인다. 사업장 단위로 계약 출근시각과 실제 도착시각을 조사해 첫차 시간표에 반영하면, 노선 하나로 해결되는 문제가 노선 확충보다 먼저 드러난다.</p>
<p><b>셋째, 무급 조기출근을 계약서에서 지워야 한다.</b> 실제로 필요한 준비시간을 근로계약의 근로시간에 넣고, 계약서에 적힌 시각보다 일찍 나오도록 요구하는 관행을 금지 조항으로 명시해야 한다. 새벽 4시 버스를 타게 만드는 것은 버스 회사가 아니라 용역계약이다.</p>
<p><b>넷째, 요금 구조를 손봐야 한다.</b> 소득과 무관하게 2,500원을 내는 구조에서, 새벽 시간대 환승 할인과 월 단위 정액권을 검토할 수 있다. 통근이 곧 생산비용인 사람에게 통근비를 월급의 일정 비율로 청구하는 구조는 교통복지가 아니다.</p>
<p><b>다섯째, 데이터에 목적을 넣어야 한다.</b> 심야 유동인구 조사에 통행 목적과 직종 항목을 더하면, 같은 34만2,000명이 소비하는 사람과 납품하는 사람으로 나뉜다. 그때 비로소 노선은 사람을 태우는 것이 아니라 시간을 맞추는 일이 된다.</p>
<h2>9시의 로비</h2>
<p>서초3동은 0~4시 유동인구 7위다. 그 시간 서초에서 움직이는 사람 모두가 서초 주민인 것은 아니다. 오전 9시, 먼지 한 점 없는 로비를 지나는 사람들 대부분은 그 로비를 닦은 사람의 얼굴을 모른다. 두 갈래 버스는 멀리 떨어진 두 세계가 아니라, 한 정류장에서 갈라지는 같은 도시의 앞면과 뒷면이다.</p>
<p>이 글에서 확인한 것은 두 가지다. 첫째, 도시의 시간은 균등하게 배분되지 않는다. 둘째, 그 불균등은 노선표와 근로계약서라는 아주 구체적인 문서에 적혀 있다. 문서에 적힌 것은 문서로 고칠 수 있다.</p>`,
  },
  {
    slug: "four-am-timetable",
    lang: "ko",
    date: "2026-12-17",
    topic: "도시·교통",
    title: "4시의 시간표",
    subtitle: "여가의 밤은 분 단위로, 노동의 새벽은 회 단위로",
    summary: "2026년 서울은 밤 11시의 여가에 여덟 번을 배정하고, 새벽 3시 30분의 출근에 한 번을 배정했다. 반딧불이버스와 새벽동행 자율주행버스의 시간표를 나란히 놓고 읽었다.",
    author: "김유빈 · 아뜰리에 AX 대표, 서초청년네트워크 부위원장",
    note: "이 글은 서울시 보도자료·교통 요금 안내와 공개 보도를 근거로 쓴 개인 의견입니다. 운행 시각과 요금은 2026년 12월 17일 확인 기준이며, 유상 전환 시점과 요금은 서울시 발표로 확정되지 않았습니다.",
    body: `<p>2026년 11월 27일 밤 11시 20분, 강남역에서 홍대입구역으로 가는 심야버스가 첫 운행을 시작했다. 이름은 반딧불이01이다. 같은 해 4월 29일 새벽 3시 30분에는 금천구청에서 시청역으로 가는 버스가 조용히 출발했다. 이름은 A504, 서울시의 새벽동행 자율주행버스다.</p>
<p>두 버스는 둘 다 서울의 밤을 옮긴다. 그런데 시간표를 읽어 보면 서로 다른 도시를 상대하고 있다는 것이 드러난다. 하나는 분 단위로 짜였고, 다른 하나는 회 단위로 짜였다.</p>
<h2>분 단위로 짠 밤</h2>
<p>반딧불이01은 강남역에서 반포한강공원, 서울역, 명동, 동대문역사문화공원, 광화문을 거쳐 홍대입구역으로 가는 왕복 50km 노선이다. 정류소는 62곳이다.</p>
<p>운행은 밤 11시 20분부터 새벽 2시 10분까지 20~30분 간격으로 여덟 번. 차량은 8대의 좌석형 광역버스이고 요금은 3,000원이다. 평일과 주말, 공휴일 구분 없이 매일이다.</p>
<p>노선을 정한 데이터가 눈에 걸린다. 서울시는 기후동행카드 승하차 기록과 통신사 데이터를 붙여 2026년 4월부터 6월까지 외국인의 야간(23시~2시) 이동을 분석했고, 하루 평균 2만 3,523명이 움직인다는 숫자를 얻었다. 이동이 몰린 곳은 홍대입구, 명동, 강남, DDP 순이었다. 노선은 그 순서를 따라 그려졌다.</p>
<p>기존 심야버스가 도심과 주거지를 잇는 귀가 노선이었다면, 반딧불이는 명소와 상권을 잇는 이동 노선이다. 같은 밤을 다루지만 목적지가 다르다.</p>
<p>차량도 관광객 기준으로 꾸몄다. 차량 옆면에 주요 경유지를 그림문자로 붙여, 한국어를 읽지 못해도 노선을 알아볼 수 있게 했다.</p>
<p>요금도 같은 방향으로 설계됐다. 3,000원은 광역버스 기준 요금이고, 서울시의 기후동행카드 안내는 이 노선을 이용 범위에 포함한다고 적는다. 정기권 하나로 밤의 이동을 거의 제한 없이 쓰는 구조다. 서울시는 이 노선을 '24시간 활력경제도시' 계획의 일부로 설명한다.</p>
<h2>회 단위로 짠 새벽</h2>
<p>새벽동행 자율주행버스는 반대의 문법으로 쓰여 있다. A160(도봉산역~영등포역)이 2024년에 문을 열었고, A741(구파발역~양재역)이 2026년 3월, A148(상계역~고속터미널)이 4월 16일, A504(금천구청~시청역)가 4월 29일에 각각 출발했다. 모두 평일 새벽 3시 30분에 기점을 떠나 하루 한 번 왕복한다. 요금은 무료이고, 승하차 때 교통카드는 태그해야 한다.</p>
<p>네 노선이 동서남북을 잇는다는 것은 분명한 성과다. 도봉과 상계에서, 구파발과 금천에서 도심과 강남으로 3시 30분에 갈 수 있게 됐다.</p>
<p>대신 정류소를 줄였다. A148은 기존 148번 정류소 78곳 가운데 37곳을 빼고 41곳에만 선다. A504도 32곳에만 정차한다. 승객은 네이버나 카카오 지도에서 '새벽 A148'을 검색해 정류소 위치를 미리 확인해야 한다.</p>
<p>무료라는 조건도 정확히 읽어야 한다. 요금이 없다는 뜻이면서, 아직 요금을 정할 근거를 만들지 않았다는 뜻이기도 하다. 무료는 정책의 완성이 아니라 유예에 가깝다.</p>
<p>만석이면 그냥 지나간다. 차량은 31석 대형 전기버스이고 입석이 금지돼 있다. 서울시는 잔여 좌석이 없으면 태울 수 없다고 안내하며, 단말기와 차량 앞 좌석 표시로 확인하라고 덧붙인다.</p>
<p>이 방식을 택한 이유는 보도자료에 적혀 있다. '새벽 시간대 운행 기사 인력수급 등 문제로 버스 증차가 어려운 여건'이었다. 그래서 기사 대신 센서를 넣어 30분을 앞당겼다. 시간표를 고친 것이 아니라, 시간표를 지킬 사람을 바꾼 셈이다.</p>
<p>이용객은 늘고 있다. A160과 A741 두 노선은 2026년 4월 15일까지 2만 9,500여 명이 탔고, 서울시는 A504 개통 무렵 누적 3만 명을 넘겼다며 올해 10만 명 이상이 이용할 것으로 내다봤다.</p>
<p>차 안의 풍경은 서울시 시민기자가 6월에 남긴 탑승기에 있다. 새벽 3시 20분 금천구청 정류장에서 버스에 오른 승객은 몇 명 되지 않았고, 신림역을 지나면서 조금씩 늘었다. 빈 차도 만차도 아닌, 딱 그만큼의 수요다.</p>
<h2>두 개의 언어</h2>
<p>정책 문서의 문장도 서로 다르다. 서울시는 지난 8월의 야간경제 계획에서 "즐길 시간만 늘려놓고 귀가와 안전, 청결을 시민에게 맡기지 않도록" 심야교통과 치안, 응급대응, 거리 청결을 하나의 야간 생활 인프라로 보겠다고 밝혔다. 여기서 서울시는 자기 책임을 말한다.</p>
<p>새벽 노선에 붙은 말은 '약자동행'이다. 첨단 교통의 혜택이 사회적 약자에게까지 이어지게 한다는 표현이다. 둘 다 옳은 방향이다. 다만 한쪽은 상시 서비스로, 다른 쪽은 실증으로 배치됐다.</p>
<p>이름도 대비된다. 밤의 노선은 반딧불이, 새벽의 노선은 동행이다. 하나는 밤을 즐기는 사람에게, 다른 하나는 배려가 필요한 사람에게 붙인 이름이다.</p>
<h2>단위가 말하는 것</h2>
<p>여가 노선은 배차 간격을 '분'으로 말한다. 20~30분마다 온다. 새벽 노선은 배차라는 말을 쓰지 않는다. 하루 1회 왕복이라고 적는다.</p>
<p>여가 노선에는 차량 8대가 붙었고, 새벽 노선 네 개에는 노선마다 한 대씩 붙었다. 수요를 확인하는 방식도 다르다. 여가 노선은 외국인 이동 데이터까지 붙여 정류소를 골랐다.</p>
<p>근거의 성격도 다르다. 여가 노선을 정한 것은 앞으로 생길 수요의 추정이고, 새벽 노선을 정한 것은 이미 일어나고 있는 수요다. 그런데 예산과 차량은 추정 쪽에 더 많이 붙었다.</p>
<p>새벽 노선의 수요 근거로 공개된 것은 '미화원·경비원 등 새벽 근로자'라는 직종 서술과 누적 이용객 수다. 정류소별로 누가 몇 시에 타고 내리는지는 공표되지 않는다. 누구를 위한 노선인지는 알지만, 그들이 어디서 타는지는 아직 숫자로 남지 않았다.</p>
<h2>4시의 시간표를 다시 짜려면</h2>
<p><b>첫째, 배차를 '회'에서 '분'으로 바꿔야 한다.</b> 수요가 확인된 A148과 A504는 하루 한 번이 아니라 15~20분 간격으로 세 번 이상 다녀야 한다. 차 한 대가 아니라 서너 대가 필요한 일이고, 그 비용은 실증 예산이 아니라 버스 운영 예산에서 잡아야 한다.</p>
<p><b>둘째, 유상 전환의 요금을 여가 기준에 맞추면 안 된다.</b> 서울시는 서비스가 안정되면 유상 운송으로 전환하겠다고 예고했다. 그때 광역버스 기준 3,000원을 그대로 적용하면 왕복 6,000원이다.</p>
<p>조조할인은 2015년 출근 시간대 혼잡을 줄이려고 도입한 제도로, 오전 6시 30분 이전에 처음 탄 수단의 기본요금을 20% 깎아 준다. 혼잡 완화가 목적이었으니 새벽 3시 30분에 나서는 사람은 처음부터 그 제도의 대상이 아니었다. 그런데 서울시 요금표에서 조조할인 칸은 간·지선 1,200원, 광역 2,400원처럼 채워져 있고 심야버스 칸은 비어 있다. 새벽 시간대 정액권과 기후동행카드 적용 여부를 요금표에 함께 적어야 한다.</p>
<p><b>셋째, 만석으로 지나가는 버스를 없애야 한다.</b> 입석이 금지된 31석 차량에서 자리가 없으면 탑승이 거절된다. 3시 30분에 한 번 오는 차를 좌석 표시만 보고 판단하게 두면, 그날 출근은 운에 맡겨진다. 좌석 예약이나 다음 차 안내가 함께 있어야 한다.</p>
<p><b>넷째, 새벽 수요를 직종이 아니라 통행으로 기록해야 한다.</b> 여가 노선을 그린 데이터처럼 정류소별 승하차 시각과 환승 내역을 공개하면, 다음 노선은 추측이 아니라 숫자로 정해진다.</p>
<p><b>다섯째, 실증이 끝난 뒤의 주인을 지금 정해야 한다.</b> 서울시는 운송사업자가 자율주행버스를 사서 직접 운행하는 정규화 단계를 예고했다. 그때 노선과 정류소, 시간표와 요금을 함께 넘기는 조건을 넣지 않으면, 실증 예산이 끊기는 해에 4시의 노선도 같이 사라진다.</p>
<h2>시간표는 예산의 언어다</h2>
<p>시간표는 예산의 언어를 옮겨 적은 문서다. 몇 분 간격으로 오는지, 하루 몇 번 오는지, 얼마를 받는지가 그 문서에 적혀 있다. 2026년 서울은 밤 11시의 여가에는 여덟 번을 배정하고, 새벽 3시 30분의 출근에는 한 번을 배정했다.</p>
<p>서울시가 만든 두 시간표 가운데 어느 쪽도 틀리지 않았다. 다만 한쪽은 손님의 수를 셌고, 다른 쪽은 아직 사람의 수를 세지 않았다.</p>
<p>4시의 시간표를 고치는 일은 버스를 한 대 더 넣는 일이 아니다. 밤의 어느 쪽을 먼저 세울지 정하는 일이다. 새벽 3시 30분에 출발하는 버스가 노선당 하루 한 번인 한, 그 노선은 아직 정책이 아니라 시험이다.</p>`,
  },
  {
    slug: "rule-gap-stopping-points",
    lang: "ko",
    date: "2026-12-17",
    topic: "거버넌스",
    title: "규정은 있는데 왜 현장에서만 뚫리는가",
    subtitle: "승인 네 관문과 멈춤 지점 설계",
    summary: "규정집은 두꺼운데 현장은 그대로인 이유는 규정이 없어서가 아니라 멈추는 지점이 없어서다. 현장이 규정을 뚫는 세 가지 방식과 멈춤 지점 여섯 개, 승인 네 관문에 붙는 정지 조건을 설계 순서대로 정리했다.",
    author: "김유빈 · 아뜰리에 AX 대표 · 업무 진단과 AI 거버넌스 설계",
    note: "이 글은 실제 수행한 프로젝트와 시연 제품의 설계 기록을 바탕으로 쓴 개인 의견이며, 법률 자문이 아닙니다.",
    body: `<p>규정집은 두꺼운데 현장은 왜 그대로일까. 답은 규정이 없어서가 아니다. 규정이 멈추는 지점이 없어서다.</p>
<p>정보보호 지침에는 개인정보를 외부로 전송하지 않는다고 적혀 있고, 배포 규정에는 대외 발표 전 부서장 승인을 받는다고 적혀 있다. 두 문장 모두 필요하다. 그런데 사내 자동화가 고객 목록이 붙은 문서를 외부 요약 서비스로 넘기는 순간, 그 전송을 막는 코드가 어디 있는지 적어 둔 문서는 드물다. 규정은 무엇을 하지 말지와 누구의 결재를 거칠지를 정한다. 누가 어느 지점에서 멈추고, 무엇을 확인했고, 틀렸을 때 어떻게 되돌리는지는 비어 있다. 그 빈칸을 사람의 기억과 성실함이 메우고, 사람이 바뀌면 그 자리가 뚫린다.</p>
<h2>규정이 정하는 셋과 정하지 않는 하나</h2>
<p>문서를 네 가지로 나눠 보면 빈칸이 어디인지 보인다. 하지 말아야 할 일을 정하는 금지, 누구의 결재를 거치는지 정하는 절차, 무엇을 남기는지 정하는 기록, 그리고 어떤 조건에서 작업이 자동으로 멈추고 확인이 끝나면 어떻게 다시 흐르는지를 정하는 정지 조건이다. 앞의 셋은 대개 갖춰져 있다. 감사도 그 셋을 본다. 네 번째는 거의 없다.</p>
<p>정지 조건이 없으면 규정은 사람의 판단에 붙는다. 판단은 컨디션과 시간에 따라 흔들린다. 마감이 몰린 금요일 오후와 한가한 화요일 오전에 같은 문서가 같은 기준으로 멈추지 않는다. 규정이 문서로 남아 있는데도 결과가 요일을 타는 이유가 여기에 있다.</p>
<h2>현장이 규정을 뚫는 세 가지 방식</h2>
<p>사람은 규정을 무시하지 않는다. 규정을 지키는 비용이 어기는 비용보다 커지면 우회로를 만든다. 그 우회로는 세 가지 모양으로 나타나고, 셋 다 조용하다.</p>
<p><b>첫째, 옆문이다.</b> 승인에 사흘이 걸리면 업무는 그 사흘을 기다리지 않는다. 급한 건은 메신저로 한 줄이 오가고, 시스템에는 정상 처리로 찍힌다. 옆문이 생겼다는 신호는 승인 건수에서 먼저 보이지 않는다. 같은 요청이 반복되는 문의에서, 또는 승인 로그는 짧은데 결과물은 많은 주에 먼저 보인다.</p>
<p><b>둘째, 예외가 기본값이 된다.</b> 처음 한 건이던 예외가 매주 반복되면 그 예외는 사실상 절차가 된다. 문제는 아무도 예외를 세지 않는다는 것이다. 예외를 없애는 방법은 예외를 금지하는 것이 아니라 예외에 만료 기한을 붙이는 일이다. 기한이 없으면 예외는 규정보다 오래 산다.</p>
<p><b>셋째, 기억에 기댄다.</b> 승인자는 자기가 무엇을 확인했는지 기억한다. 그 사람이 휴가를 가면 업무는 대신 서 있는 사람의 판단으로 흐른다. 인수인계 문서에 승인 절차라고 적혀 있어도 무엇을 확인하는 절차인지 적혀 있지 않으면, 대리자는 서명란만 확인하고 넘긴다. 기록이 형식만 남으면 절차는 이름만 남는다.</p>
<h2>멈춤 지점은 여섯 곳이면 충분하다</h2>
<p>정지 조건을 만들 때 흔한 실수는 조건을 많이 만드는 것이다. 멈춤이 잦으면 사람은 일을 멈추는 대신 멈춤을 끄는 방법부터 찾는다. 실제로 필요한 지점은 여섯 가지로 줄어든다.</p>
<p><b>근거가 없을 때.</b> 결론은 있는데 출처가 없으면 멈춘다. 어느 문서 어느 칸에서 온 숫자인지 가리킬 수 없으면 그 문장은 아직 주장이지 사실이 아니다.</p>
<p><b>기준일이 없을 때.</b> 요건과 요율과 일정은 날짜에 따라 바뀐다. 어느 날짜 기준으로 읽었는지 화면에 없으면, 맞는 판정도 틀린 판정이 된다. 기준일은 문장이 아니라 칸으로 둔다.</p>
<p><b>임계를 넘을 때.</b> 금액, 건수, 비율처럼 숫자로 정한다. 많이, 중요한, 급한 같은 말은 조건이 아니라 부탁이다. 임계는 사람이 아니라 설정 파일에 둔다. 코드에 박아 두면 바꿀 때 배포가 필요하고, 바꾸기 어려운 조건은 예외로 대체된다.</p>
<p><b>외부로 나가기 직전.</b> 메일 발송, 게시, 계약처럼 되돌릴 수 없는 동작 앞에 둔다. 안에서 잘못된 것은 고치면 되지만, 밖으로 나간 것은 고칠 수 없다. 관문은 이 한 곳에 가장 두껍게 둔다.</p>
<p><b>같은 실패가 반복될 때.</b> 두 번 고쳐도 같은 곳에서 실패하면 자동 재시도를 멈추고 사람에게 넘긴다. 세 번째 시도는 해결이 아니라 로그를 늘리는 일이다.</p>
<p><b>검사하지 못했을 때.</b> 통과도 탈락도 아닌 상태를 그대로 남긴다. 미검증은 실패가 아니라 아직 모르는 상태다. 이 칸을 비워 두면 확인하지 않은 것이 확인된 것처럼 흐른다.</p>
<p>여섯 중 어느 것도 모델 성능과 관계없다. 더 좋은 모델을 넣어도 근거가 없는 문장은 여전히 근거가 없고, 기준일이 빠진 표는 여전히 기준일이 없다.</p>
<h2>정지가 비싸면 규정은 다시 뚫린다</h2>
<p>정지 조건을 만들었다고 끝이 아니다. 멈춘 화면이 승인 대기라는 문장 하나면 사람은 그 화면을 닫고 다른 경로를 찾는다. 그러면 정지 조건은 규정을 지키게 하는 장치가 아니라 일을 느리게 하는 장치가 되고, 다음 회의에서 제거 대상이 된다.</p>
<p>멈춘 화면에는 세 가지가 있어야 한다. 무엇이 걸렸는지, 무엇을 고치면 풀리는지, 누가 풀 수 있는지. 걸린 이유는 문서의 어느 문장 어느 칸인지까지 가리켜야 한다. 고칠 곳을 찾는 데 쓰는 시간이 멈춤의 진짜 비용이고, 그 비용이 크면 사람은 고치지 않고 우회한다.</p>
<p>실제로 발송 업무를 자동화할 때 정한 순서도 여기서 나왔다. 미리보기에서 사람이 먼저 본다. 승인한 뒤에만 발송한다. 형식이 깨졌거나 받는 사람이 비어 있는 건은 발송 목록에서 빼서 따로 보여준다. 첫 발송은 시험 주소로 먼저 보낸다. 네 단계는 서로 다른 기능이 아니라 하나의 규칙으로 묶인다. 멈추면 바로 다음 행동이 보여야 한다. 속도를 올리는 데 쓴 시간보다 멈춘 뒤의 다섯 분을 설계하는 데 쓴 시간이 더 길었다.</p>
<h2>승인 네 관문에 붙는 정지 조건</h2>
<p>관문은 네 곳이다. 맡길 일의 범위를 정하는 관문, 도구와 권한을 정하는 관문, 결과를 확인하는 관문, 대외 발신을 허락하는 관문이다. 각 관문에는 그 관문에서만 작동하는 정지 조건이 붙는다.</p>
<p><b>범위 관문</b>에서는 맡길 일 목록보다 맡기지 않을 일 목록을 먼저 쓴다. 개인정보가 섞인 원본, 계약 조항의 최종 판단, 사람에게 직접 나가는 답장은 목록의 앞줄에 둔다. 이 목록이 비어 있으면 자동화는 시작하지 않는다. 범위의 정지 조건은 요청이 목록에 없는 일을 건드리는 순간이다.</p>
<p><b>설계 관문</b>에서는 권한을 필요한 만큼만 준다. 읽기와 쓰기를 나누고, 비밀값은 실행 환경에 두지 않는다. 정지 조건은 정해진 경로 밖으로 요청이 나갈 때, 또는 권한 밖의 파일을 열려 할 때다. 이 관문에서 정한 것을 나중에 바꾸려면 전체를 다시 검토해야 하므로, 처음에 좁게 잡는 편이 낫다.</p>
<p><b>검토 관문</b>에서는 결과를 누가 어떤 근거로 보는지를 정한다. 확인 항목은 사람의 성실함이 아니라 체크 항목으로 남긴다. 정지 조건은 근거 없는 문장, 기준일 없는 표, 계산이 맞지 않는 합계다. 검토자가 바빠서 넘긴 항목은 통과가 아니라 미검증으로 남긴다.</p>
<p><b>공개 관문</b>에서는 되돌릴 수 없는 동작을 한 번 더 세운다. 발송 목록과 받는 사람을 사람이 눈으로 확인하고, 첫 발송은 시험 주소로 한다. 정지 조건은 승인 이후 내용이 바뀌었을 때다. 승인은 문장에 대한 것이지 파일에 대한 것이 아니므로, 승인 뒤에 고친 문장은 다시 승인받아야 한다.</p>
<p>네 관문에 공통으로 붙는 것이 기록 네 칸이다. 누가, 언제, 무엇을, 어떤 근거로. 네 칸이 다 채워지지 않은 승인은 승인으로 세지 않는다. 기록은 감사를 위한 것이기 전에, 다음 사람이 같은 판단을 다시 하지 않게 하기 위한 것이다.</p>
<h2>정지 조건을 코드로 옮길 때의 세 가지 판단</h2>
<p>사람의 주의력에 기대는 정지는 오래 못 간다. 그래서 거부 조건을 코드로 옮긴다. 옮길 때 판단할 것이 셋 있다.</p>
<p><b>거부 조건을 문서에 먼저 쓴다.</b> 코드에 먼저 쓰면 조건이 왜 있는지 아무도 설명하지 못한다. 규칙을 한 줄로 적고, 그 줄에 테스트를 붙이고, 그다음 코드로 옮긴다. 순서를 바꾸면 조건은 남고 이유는 사라진다.</p>
<p><b>거부 메시지에 고칠 위치를 적는다.</b> 실패라는 단어만 남기면 사람은 처음부터 다시 한다. 어느 문서의 어느 칸이 비었는지 알려주면 대부분은 그 자리에서 고쳐진다. 거부 메시지의 품질이 정지 조건의 수명을 정한다.</p>
<p><b>예외에는 기한을 붙인다.</b> 예외를 아예 막으면 업무가 멈추고, 기한 없이 열면 규정이 사라진다. 예외는 승인자와 사유와 만료일을 함께 남기고, 만료일이 지나면 자동으로 닫는다. 예외 목록을 매달 세는 것만으로도 우회로의 절반은 줄어든다.</p>
<p>공공데이터 브리핑을 만들 때 근거 주소와 발행일과 기준일과 단위가 없는 문장은 테스트에서 실패하면 화면에 올라가지 않게 했다. 특별한 장치가 아니라, 앞에서 말한 근거 없음과 기준일 없음이라는 두 정지 조건을 코드로 옮긴 결과다.</p>
<h2>정지율은 성과 지표가 아니라 검증 지표다</h2>
<p>정지율 0퍼센트는 좋은 소식이 아니다. 사람이 아무것도 되돌리지 않았다는 뜻이거나, 되돌릴 수 있는 지점이 없다는 뜻이다. 정지율 100퍼센트도 좋은 소식이 아니다. 그건 자동화가 아니라 손으로 하는 일에 화면만 붙은 것이다.</p>
<p>봐야 할 숫자는 네 개다. 정지 건수, 그중 사람이 되돌린 건수, 우회로로 처리된 건수, 정지에서 풀릴 때까지 걸린 시간. 네 번째가 가장 중요하고 가장 안 세는 숫자다. 정지가 길어지면 우회가 늘고, 우회가 늘면 정지 조건이 아니라 사람이 문제가 된다.</p>
<p>이 숫자는 성과 보고에 쓰기 어렵다. 처리 건수가 늘었다는 말보다 되돌린 건수가 열 건이라는 말이 불편하기 때문이다. 그래서 나는 도입 전후의 처리 시간 단축률을 숫자로 말하지 않는다. 대신 몇 건을 확인했고 몇 건을 되돌렸는지를 남긴다. 되돌린 건수가 0이면 성과가 아니라 검증이 없다는 신호일 수 있다.</p>
<h2>규정을 고치는 순서</h2>
<p>규정을 정비하는 회의는 대개 문서 개정에서 시작한다. 순서를 바꾸는 편이 낫다. 첫째, 맡기지 않을 일 목록을 만든다. 둘째, 그 목록 밖의 일에 정지 조건을 붙인다. 셋째, 정지할 때마다 기록 네 칸을 남긴다. 넷째, 예외 없이 흐른 구간부터 자동화 범위를 넓힌다. 다섯째, 정지율과 해소 시간을 지표로 세운다. 문서 개정은 그 뒤에 온다.</p>
<p>이유는 간단하다. 문서를 먼저 고치면 현장은 새 문서를 읽지 않고 예전 방식으로 돌아간다. 반대로 정지 지점이 먼저 서면 문서는 이미 작동하는 것을 뒤에서 설명하는 역할을 맡는다. 규정이 현장을 앞서가지 않고 현장을 따라가며 문장이 되는 셈이다.</p>
<p>AI 도입을 검토하는 자리라면 프롬프트 목록보다 승인 지점 목록을 먼저 만들어 보시길 권한다. 프롬프트는 모델을 바꾸면 다시 쓰지만, 승인 지점은 모델을 바꿔도 그대로 남는다. 무엇을 자동화할까보다 무엇을 맡기지 않을지가 먼저다.</p>
<h2>규정은 멈추라고 써야 지켜진다</h2>
<p>규정이 현장에서 뚫리는 이유는 늘 같다. 멈출 지점이 없고, 멈춘 기록이 남지 않기 때문이다. 금지와 절차와 기록이 갖춰져 있어도 이 두 가지가 비어 있으면 규정은 사람의 성실함에 얹힌 채로 유지된다. 성실한 사람이 있는 동안에는 잘 지켜지고, 그 사람이 자리를 옮기면 조용히 풀린다.</p>
<p>정지 조건은 불편을 만들기 위한 장치가 아니다. 멈춘 사람이 다섯 분 안에 다음 행동을 할 수 있게 만드는 장치다. 그 다섯 분이 설계되지 않으면 규정은 문서에만 남고, 현장은 언제나 옆문을 찾는다.</p>
<p>질문 하나 남긴다. 지금 조직에서 이건 제가 확인하고 보냈습니다라고 말할 때, 그 확인의 근거를 다른 사람이 열어 볼 수 있는가. 열어 볼 수 없다면 남아 있는 것은 확인이 아니라 기억이다.</p>`,
  },
  {
    slug: "debt-relief-without-application",
    lang: "ko",
    date: "2026-12-18",
    topic: "금융·채무조정",
    title: "신청하지 않은 사람의 빚",
    subtitle: "13만 5천 명은 자동으로, 나머지는 신청과 동의를 거쳐",
    summary: "2027년부터 코로나 피해 소상공인 13만 5천 명의 장기연체채권이 신청 없이 정리된다. 같은 시기 새출발기금은 17만 5천 명이 신청해 11만 4천 명이 약정했다. 빚이 지워지는 방식이 신청이냐 자동이냐가 남는 사람을 가른다.",
    author: "김유빈 · 아뜰리에 AX 대표 · 정책 데이터 분석",
    note: "이 글은 금융위원회·캠코·신용회복위원회의 공개 보도자료와 언론 보도를 근거로 2026년 12월 18일 기준으로 쓴 개인 의견이며, 법률 자문이 아닙니다. 원금 감면율과 매입가율처럼 확정되지 않은 값은 보도된 검토안으로 표시했습니다.",
    body: `<p>2027년부터 코로나19 시기에 사업을 하다 3년 넘게 빚을 갚지 못한 소상공인 13만 5천 명의 채무가 <b>본인이 신청하지 않아도</b> 정리된다. 금융위원회는 2027년도 예산에 이 사업비 5천억 원을 새로 편성했고, 한국자산관리공사(캠코)가 대상 채권 5조 4천억 원어치를 금융회사에서 사들여 상환능력에 따라 소각하거나 조정한다. 신청서를 쓰지 않고, 창구에 가지 않고, 자격을 스스로 증명하지 않아도 된다.</p>
<p>반면 같은 코로나 빚을 진 옆 사람은 지금도 새출발기금에 직접 신청해야 한다. 2022년 10월 출범한 이 제도는 지난해 말까지 17만 4,673명이 27조 7,327억 원을 신청했고, 그중 11만 4,419명이 9조 8,089억 원 규모의 약정을 맺었다. 신청한 사람의 65.5%만 조정에 도달했다. 같은 나라의 같은 시기 빚인데, 한쪽은 자동으로 지워지고 다른 쪽은 신청과 심사와 동의를 거친다.</p>
<h2>두 제도의 차이는 이름이 아니라 절차다</h2>
<p>2027년 특별채무조정의 요건은 명확하다. 2020년 3월부터 2023년 6월 사이에 사업을 했고, 연체가 2023년 6월 이전에 시작돼 3년 이상 이어졌으며, 금융회사별 채권금액이 1억 원 미만인 무담보 채권이 대상이다. 규모는 개인사업자 5조 1천억 원, 법인 소상공인 3천억 원을 합쳐 5조 4천억 원, 1인당 단순 환산으로 약 4천만 원이다. 담보가 잡힌 채권은 빠진다.</p>
<p>핵심은 <b>“채무자가 직접 신청하는 방식이 아니라 캠코가 요건에 해당하는 채권을 일괄 매입한다”</b>는 문장이다. 금융위원회는 이 방식의 이유로 “기존 채무조정제도를 알지 못하거나 신청이 어려워 지원받지 못했던” 사람까지 넣겠다는 점을 들었다. 제도가 있으나 신청하지 못해 빠지는 사람이 그만큼 많았다는 자백이기도 하다.</p>
<p>새출발기금은 반대로 설계됐다. 신청, 서류, 상환능력 심사, 그리고 중개형의 경우 채권을 가진 금융회사의 동의가 필요하다. 이 네 단계 가운데 어느 하나에서 멈추면 빚은 그대로 남는다. 지난해 말 기준 신청자 17만 4,673명 중 6만 명가량이 약정에 이르지 못했다는 숫자가 그 구조의 결과다.</p>
<h2>숫자로 본 세 개의 관문</h2>
<p><b>첫째는 정보의 관문이다.</b> 새출발기금은 출범 뒤 두 번 요건이 바뀌었다. 2025년 9월 22일 제도개선으로 대상 사업 기간이 2025년 6월까지 넓어지고, 저소득·취약차주 원금 감면율이 최대 90%로 올랐다. 개선 이후인 2025년 10월부터 12월까지 월평균 신청 채무액은 약 9,089억 원으로 이전보다 31% 늘었고, 월평균 약정 채무액은 5,072억 원으로 120% 늘었다. 제도가 그대로였는데 사람이 몰린 것이 아니라, 요건이 바뀌자 그 요건에 해당하던 사람들이 그제야 움직였다. 신청형 제도에서 가장 큰 변수는 혜택의 크기가 아니라 <b>내가 대상이라는 사실을 아는가</b>다.</p>
<p><b>둘째는 심사의 관문이다.</b> 매입형은 캠코가 채권을 사들여 원금을 감면한다. 지난해 말까지 5만 7,491명이 약정했고 평균 원금 감면율은 약 72%였다. 중개형은 원금을 깎지 않고 금리와 기간을 조정하며, 5만 6,928명이 확정됐고 평균 금리 인하 폭은 5.2%포인트였다. 두 방식의 차이는 신청자에게는 곧 “빚이 줄어드는가, 이자만 줄어드는가”의 차이다.</p>
<p><b>셋째는 동의의 관문이다.</b> 중개형은 금융회사가 동의해야 성립한다. 2025년 10월 말 기준 계좌 수 기준 부동의율은 67.3%였다. 업권별로 여신금융이 87.3%, 은행 62.9%, 저축은행 61.7%, 상호금융 21.5%, 보험 3.7%였다. 신청자의 3분의 2가 자기 빚을 조정하는 데 채권자의 허락을 받지 못한 셈이다. 신청은 했지만 결과는 남의 결정에 달려 있었다.</p>
<h2>경계선 하나가 만드는 두 종류의 채무자</h2>
<p>2027년 사업의 기준일은 2023년 6월이다. 방역조치가 끝나고 일상회복으로 넘어간 시점이라는 것이 금융위원회의 설명이다. 그래서 코로나 기간에 사업을 했더라도 연체가 2023년 7월 이후에 시작됐다면 이 사업에서는 빠지고, 대신 2027년 말까지 연장된 새출발기금으로 가야 한다.</p>
<p>문제는 부채의 발생 원인과 연체의 시작 시점이 다르다는 데 있다. 방역기간에 쌓인 부채가 유예·만기연장으로 버티다 일상회복 이후에 무너진 경우, 그 사람의 빚은 코로나 빚인데 연체일은 2023년 7월이 된다. 금융위원회는 이후 연체에는 개별 경영 사유가 섞여 있어 코로나 피해와의 인과관계가 상대적으로 낮다고 설명했다. 그 판단이 틀렸다고 하기는 어렵지만, 경계선 위에 선 사람에게는 자동 정리와 신청 절차라는 두 개의 다른 문이 열린다.</p>
<p>채권의 소재도 경계선을 만든다. 요건을 충족해도 그 채권이 매입 협약에 참여하지 않은 대부업체로 넘어가 있으면 조정 대상에서 빠질 수 있다. 앞서 시행된 새도약기금에서 실제로 그런 일이 있었다. 2026년 8월 기준 상위 30개 대부업체 가운데 협약에 가입한 곳은 15곳이었고, 대부업권 채권 매입률은 목표 대비 16%로 전 업권에서 가장 낮았다. 같은 사람의 같은 빚이 어느 회사 장부에 있느냐가 지원 여부를 갈랐다. 국회 정무위원회도 예산 심사에서 대부업체·유동화회사 보유 채권이 누락되지 않도록 하라는 부대의견을 붙였다.</p>
<h2>매입가율 9.5%라는 숫자</h2>
<p>정부가 잡은 평균 매입가율은 9.5%다. 5조 4천억 원의 채권을 그 가격에 사들이면 재원은 5천억 원 안팎이 되고, 이것이 편성된 예산과 맞아떨어진다. 보도된 검토안에서는 원금 감면율을 최소 80% 이상으로 잡았다고 한다.</p>
<p>이 숫자를 채무자 입장에서 읽으면 이렇게 된다. 내 빚 4천만 원이 정부 예산으로는 380만 원에 해당하는 가격에 거래되고, 나는 그중 20% 이하를 갚는 조건으로 남은 빚을 지운다. 채권을 가진 금융회사 입장에서는 시장에서 20% 초반대에 거래되는 3년 연체 채권을 그 절반 가격에 넘기는 셈이다. 시장 관계자들이 매입가를 두고 불만을 제기한 이유다. 반대로 말하면, 이 사업은 금융회사의 손실을 일부 인정하고 그만큼 채무자의 재기를 사는 거래다.</p>
<p>여기서 확인되지 않은 것이 하나 있다. 매입가율과 감면율은 확정된 운영기준이 아니라 예산 편성 단계의 값이다. 실제 매입가격, 채권 보유기관별 참여 범위, 상환능력 판단 기준은 아직 공개되지 않았다. 그 세 가지가 정해지기 전까지 13만 5천 명이라는 숫자는 지원 대상의 추정이지 확정된 수혜자가 아니다.</p>
<h2>자동 정리가 남기는 새로운 질문</h2>
<p>신청 없는 일괄 매입은 옳은 방향이다. 제도를 모르는 사람, 창구에 갈 시간이 없는 사람, 서류를 갖추지 못한 사람을 구제하는 가장 확실한 방법은 그 사람을 심사대에 세우지 않는 것이다. 다만 자동화는 다른 곳에 판단을 옮긴다. 신청자가 없으니 자격 판정은 전적으로 기관의 데이터에서 이뤄지고, 채무자는 자기가 대상인지, 얼마가 지워지는지, 이의가 있으면 어디로 말해야 하는지를 스스로 알아내야 한다.</p>
<p>여기에 필요한 것은 네 가지다. <b>첫째, 연체 시작 시점이 아니라 사업 영위 기간과 부채 발생 시점을 기준으로 대상을 정해야 한다.</b> 2023년 7월 연체자에게도 코로나 기간에 발생한 부채 몫을 분리해 같은 기준을 적용할 수 있다.</p>
<p><b>둘째, 대상에서 빠진 사람에게는 빠졌다는 사실을 알려야 한다.</b> 자동 매입의 가장 큰 위험은 조용히 지나가는 것이다. 매입 대상에서 제외된 채권의 채무자에게는 제외 사유와 대체 경로(새출발기금 등)를 개별 통지하는 절차가 함께 설계돼야 한다.</p>
<p><b>셋째, 채권 보유기관 전수 조사와 미참여 기관 차주를 위한 대체 경로를 예산에 붙여야 한다.</b> 새도약기금에서 대부업권 매입률이 목표의 16%에 그친 것은 협약 참여율 문제였다. 같은 구조를 반복하면 13만 5천 명 가운데 일부는 다시 사각지대에 남는다.</p>
<p><b>넷째, 중개형의 부동의에는 이유를 남겨야 한다.</b> 부동의율 67.3%는 숫자일 뿐 어느 조항으로 거절됐는지를 알려주지 않는다. 부동의 사유 코드와 이의 절차가 표준화되면, 신청자는 자기 빚이 왜 조정되지 않았는지 알 수 있고 정책은 어느 업권을 손봐야 하는지 알 수 있다.</p>
<h2>빚을 지우는 방식이 재기의 속도를 정한다</h2>
<p>새출발기금은 지난해 신청 채무액 11조 원, 약정 채무액 4조 9천억 원을 기록했다. 1년 사이 신청은 18%, 약정은 72% 늘었다. 2027년에는 예산이 7천억 원으로 늘고 신청 기간이 2027년 말까지 연장되며, 대상 사업 기간도 2026년 6월까지 넓어진다. 제도는 분명히 커지고 있다.</p>
<p>그런데 제도가 커지는 속도보다 중요한 것이 하나 남는다. 빚이 지워진 다음의 기록이다. 채무조정을 받은 사람이 다시 연체 없이 상환을 이어가는지, 조기상환 인센티브를 실제로 쓰는지, 상환유예를 신청할 수 있다는 사실을 아는지. 금융위원회가 2027년에 도입하기로 한 조기상환 인센티브(잔여채무의 5~10% 추가 감면)와 성실상환 금리 인하(최초 금리의 10%, 최대 4년)는 모두 <b>알아야 쓰는 혜택</b>이다. 신청형 제도에서 정보의 관문이 첫 번째였던 것처럼, 이행 단계에서도 정보가 첫 번째다.</p>
<p>13만 5천 명의 빚이 신청 없이 정리되는 것은 좋은 소식이다. 다만 그 자동화가 “신청하지 않아도 된다”에서 멈추면, 우리는 여전히 신청할 줄 아는 사람이 더 빨리 재기하는 구조를 남긴다. 빚을 지우는 일은 한 번의 매입으로 끝나지만, 지워진 빚 위에서 다시 장사하는 일은 몇 년의 안내로 이어진다.</p>
<p>질문 하나 남긴다. 내 빚이 조정된다는 사실을, 나는 은행 창구가 아니라 어디서 알게 되는가. 그 답이 “우편 한 장”이라면, 주소를 옮긴 사람에게 그 우편은 가지 않는다.</p>`,
  },
  {
    slug: "first-year-small-business-blindspot",
    lang: "ko",
    date: "2026-12-19",
    topic: "소상공인·자영업",
    title: "10월에 문을 연 가게",
    subtitle: "2026년에 시작한 56만 5,640개가 빠진 25만 원",
    summary: "소상공인 경영안정 바우처는 2025년 매출과 개업일을 기준으로 삼았다. 올해 문을 연 사업자는 상반기에만 56만 5,640개. 그들은 이 사업이 존재한 동안 한 번도 신청할 수 없었다.",
    author: "김유빈 · 아뜰리에 AX 대표 · 정책 데이터 분석",
    note: "이 글은 중소벤처기업부 공고 제2026-673호(2026-12-15 수정공고)와 중소벤처기업부·소상공인시장진흥공단의 공개 자료, 언론 보도를 근거로 2026년 12월 19일 기준으로 쓴 개인 의견입니다. 계산 예시는 공고문의 산식을 그대로 적용한 것이며, 실제 지원 여부는 공단의 검증에 따릅니다.",
    body: `<p>올해 10월 29일 서울 서초에 1인 사업체를 등록했다. 사업자등록번호를 받고 두 달이 지났다. 이번 주 소상공인 경영안정 바우처 25만 원의 신청 기한이 12월 31일 18시로 늘었다는 공고를 보고 신청 사이트를 열었다. 사업자등록번호를 넣는 칸에서 절차가 멈췄다. 자격 요건은 세 가지다. 2025년 연매출이 0원을 넘고 1억 400만 원 미만일 것, 개업일이 2025년 12월 31일 이전일 것, 신청일 기준 영업 중일 것. 나는 세 개 중 두 개에서 처음부터 해당하지 않는다.</p>
<p>매출이 적어서가 아니다. 2025년에는 사업자 자체가 없었기 때문이다. 기준연도가 올해가 아니라 지난해라는 사실 하나가, 올해 문을 연 사업자를 이 사업의 대상에서 처음부터 지운다. 그리고 이 사업은 2027년 예산에 없다. 올해가 처음이자 마지막이다. 2026년에 문을 연 사업자는 이 바우처가 존재한 동안 단 한 번도 신청할 수 없었다.</p>
<h2>개업 시점을 옮겨 보면</h2>
<p>공고문에는 2025년에 문을 연 사업자를 위한 보정 규칙이 있다. 2024년 이전 개업자는 국세청에 신고한 1년 매출액을 본다. 2025년 개업자는 개업 이후 월평균 매출액을 12개월로 환산한다. 공고문이 든 예시를 그대로 쓰면 이렇다. 2025년 10월 20일에 개업해 그해 매출이 2,500만 원이면 3개월로 나눠 12개월을 곱한 1억 원을 연매출로 보고, 1억 400만 원 미만이므로 대상에 들어간다.</p>
<p>같은 계산을 2026년 10월 20일에 개업한 사업자에게 적용하는 조항은 없다. 그 사람의 2025년 매출은 0원이 아니라 '없음'이고, 공고문의 자격표에는 '없음'을 환산하는 줄이 비어 있다. 2025년 12월 30일에 개업해 그해 매출이 500만 원이면 한 달로 나눠 12개월을 곱한 6,000만 원을 연매출로 인정받아 대상에 든다. 이틀 뒤인 2026년 1월 1일에 개업한 사업자는 같은 500만 원을 벌어도 심사표에 오르지 못한다. 같아 보이는 두 사업자 사이를 가르는 것은 매출도 업종도 아니라 달력 한 장이다.</p>
<h2>빠진 사람은 소수였을까</h2>
<p>중소벤처기업부의 창업기업 동향을 보면 2026년 상반기에만 창업기업이 56만 5,640개였다. 2016년 통계를 시작한 이래 가장 적은 숫자지만, 그중 개인기업이 51만 5,289개로 91.1%를 차지한다. 매출 1억 원 미만의 소상공인이 대부분인 규모다. 업종별로는 도소매업이 10.7% 줄고 운수·창고업이 5.8% 줄었는데, 정보통신업 창업은 3만 3,565개로 59.4% 늘었고 기술 기반 창업은 12만 3,418개로 14.2% 증가했다. AI와 소프트웨어로 1인 사업체를 만드는 사람들이 가장 빠르게 늘고 있다는 뜻이다. 이번 바우처가 전기료와 4대 보험료를 보태 주겠다고 한 취지는 바로 그 지출이 처음 몇 달에 몰리는 사람들에게 가장 맞닿아 있다. 그런데 그들이 문을 연 해에는 지원금이 없었고, 지원금이 있던 해에는 그들의 사업자가 없었다.</p>
<h2>수요는 예상을 넘겼고, 예산은 올해로 끝났다</h2>
<p>이 사업의 2026년 예산은 5,790억 원, 당초 예상 지원 규모는 229만 9,000명이었다. 2월 9일 접수를 시작한 뒤 두 달 만에 예산의 90% 이상이 나갔다. 4월 13일 기준 신청자는 278만 9,867명으로 예상 규모를 49만 명 넘게 웃돌았다. 12월 15일 기준으로는 직접 지원 예산의 96.4%가 소진돼, 신청 기한이 12월 18일에서 12월 31일 18시로, 사용 기한이 12월 31일에서 2027년 2월 26일로 미뤄졌다. 기한이 지나 남은 잔액은 이월 없이 국고로 돌아간다.</p>
<p>2027년 중기부 예산은 18조 2,869억 원으로 올해보다 10.7% 늘었지만 이 사업은 예산에 들어가지 않았다. 대신 소상공인 건강돌봄 지원 1,330억 원(국가건강검진 수검 시 10만 원 이내), 찾아가는 자영업 상담사 135억 원, 창업 5년 미만 청년 소상공인을 위한 청년창업안심보험 300억 원이 신설된다. 방향은 맞다. 고정비를 현금으로 보태는 일에서 건강·상담·보험 같은 안전망으로 옮기는 것은 일회성 지원이라는 지적을 줄일 수 있다. 다만 그 세부 기준이 첫해 사업자를 어떻게 다룰지는 아직 공고에 없다.</p>
<h2>첫해 사업자에게 열린 문은 대출이다</h2>
<p>지원이 아예 없는 것은 아니다. 소상공인시장진흥공단의 2026년 정책자금에는 업력과 무관하게 신청할 수 있는 일반경영안정자금이 있고, 4분기 기준금리 연 4.12%에 가산 0.6%포인트를 붙인 연 4.72%, 한도 7,000만 원, 5년(거치 2년)이다. 업력 3년 미만 만 39세 이하 대표를 위한 청년고용연계자금은 기준금리 그대로 연 4.12%에 한도 7,000만 원이다. 다만 정책자금은 모두 융자다. 갚지 않아도 되는 25만 원과 갚아야 하는 7,000만 원 사이에는 금액보다 종류의 차이가 있다. 노란우산공제는 업력 제한 없이 가입할 수 있고 올해 7월부터 연 1,800만 원까지 납입할 수 있지만, 소득공제 최대 600만 원은 사업소득금액이 확정된 뒤에야 받는 혜택이다. 올해 개업한 사업자의 2026년 사업소득은 내년 5월에나 정해진다.</p>
<h2>기준연도를 손보는 네 가지</h2>
<p><b>첫째, 당해 개업 트랙을 만든다.</b> 2025년 개업자에게 적용한 월평균 매출 연환산 규칙을 올해 개업자에게도 적용한다. 개업한 지 한 달이 지난 사업자부터 신청을 받고 첫 부가가치세 신고 뒤 확정하는 조건을 붙이면, 국세청 자료로 검증한다는 원칙도 그대로 지킬 수 있다.</p>
<p><b>둘째, 기준을 연도가 아니라 최근 12개월로 바꾼다.</b> '2025년 매출'이라는 고정된 기준은 해가 바뀌는 순간 신규 사업자를 통째로 배제한다. '신청일 직전 12개월, 개업 후 12개월이 안 됐으면 개업 후 월평균 환산'이라는 한 줄이면 연도와 연도 사이의 경계가 사라진다.</p>
<p><b>셋째, 접수 창구를 반기로 나눈다.</b> 2월에 한 번 몰아 받고 12월에 닫는 구조에서는 하반기 개업자가 들어올 문이 없다. 상반기에 문을 연 사람과 하반기에 문을 연 사람이 같은 기회를 갖도록 접수를 두 번에 나누고, 내년에 신설되는 청년창업안심보험과 건강돌봄 지원에도 '개업 1년 미만' 트랙을 따로 적는다.</p>
<p><b>넷째, 빠진 사람에게 빠졌다고 말한다.</b> 이 사업은 올해로 끝난다. 2026년에 문을 연 사업자에게는 이 사업이 종료됐다는 사실과 대신 문의할 경로(정책자금, 노란우산공제, 2027년 청년창업안심보험)를 사업자등록 완료 안내와 함께 보내는 것만으로도 첫해의 빈칸은 조금 줄어든다.</p>
<h2>정책이 기준으로 삼는 해</h2>
<p>행정이 전년도 과세자료를 기준으로 삼는 데는 이유가 있다. 별도 서류 없이 검증할 수 있고 예산을 편성할 때 대상 규모를 가늠하기 쉽다. 그 계산이 틀린 것은 아니다. 다만 그 기준은 문을 연 지 얼마 되지 않아 지출이 가장 몰려 있는 사람을 가장 먼저 지운다. 매출이 없어서가 아니라, 매출을 기록할 해가 없어서다.</p>
<p>올해 10월에 문을 연 사업자는 내년의 지원 공고에서 '전년도 매출'을 묻는 칸을 만나게 된다. 그 칸에 적을 숫자는 0원이 아니라 아예 없다. 정책이 기준으로 삼는 해가 사업자가 문을 연 해와 다를 때, 그 빈칸은 신청자의 몫이 아니라 설계의 몫으로 남는다.</p>
<p>질문 하나 남긴다. 올해 문을 연 56만 개의 사업자에게 내년의 첫 고지서는 오는데, 첫 지원금은 왜 오지 않는가.</p>`,
  },
  {
    slug: "early-twenties-employment-cliff",
    lang: "ko",
    date: "2026-12-19",
    topic: "고용·노동",
    title: "스물두 살의 고용률",
    subtitle: "20~24세 40.0%, 25~29세 71.9% — 한 줄로 묶인 청년 통계가 가린 31.9%포인트",
    summary: "11월 20~24세 고용률은 40.0%로 1년 전보다 2.3%포인트 떨어졌고, 25~29세는 71.9%로 0.5%포인트 올랐다. 15~29세를 한 줄로 묶은 43.2% 안에서, 20대 초반의 첫 일자리가 먼저 빠지고 있다.",
    author: "김유빈 · 아뜰리에 AX 대표 · 정책 데이터 분석",
    note: "이 글은 국가데이터처 「2026년 11월 고용동향」(2026-12-16), 고용노동부 「2026년 11월 고용행정 통계로 본 노동시장 동향」(2026-12-14), 「청년뉴딜 추진방안」(2026-04-29), 「청년일자리 회복방안」(2026-08-28), 최저임금위원회 「2026년 최저임금 심의편람」과 고용노동부고시 제2026-60호, 언론 보도를 근거로 2026년 12월 19일 기준으로 쓴 개인 의견입니다.",
    body: `<p>나는 2004년에 태어났다. 올해 스물두 살이고, 2023년 2월에 고등학교를 졸업한 뒤 군에 다녀왔다. 12월 16일 국가데이터처가 낸 '11월 고용동향'에서 20~24세 고용률은 40.0%였다. '20~24세'라는 칸은 바로 내 또래의 칸이다. 열 명 중 네 명만 일하고 있다는 뜻이다.</p>
<p>15~29세를 한 줄로 묶은 청년 고용률은 43.2%다. 1년 전보다 1.1%포인트 떨어졌고 31개월째 내려가고 있으며, 11월 기준으로는 코로나 시기였던 2020년(42.4%) 이후 가장 낮다. 청년 취업자는 334만 5,000명으로 14만 6,000명 줄어 49개월째 감소했고, 29세 이하 고용보험 가입자는 219만 1,000명으로 5만 2,000명 줄어 51개월 연속 감소다. 통계를 시작한 뒤 가장 긴 감소다.</p>
<p>그 43.2% 안을 나눠 보면 숫자가 두 갈래로 갈린다. 20~24세 고용률은 40.0%로 1년 전보다 2.3%포인트 떨어졌고, 25~29세는 71.9%로 0.5%포인트 올랐다. 같은 달 같은 청년 통계 안에서 20대 초반은 1년 만에 2.3%포인트를 잃었고 20대 후반은 27개월 만에 반등했다. 두 칸 사이는 31.9%포인트다. '청년 고용률' 한 줄로는 보이지 않던 절벽이다.</p>
<h2>먼저 빠지는 쪽은 앞칸이다</h2>
<p>이 절벽은 올해 생긴 것이 아니다. 20~24세 고용률은 2022년 46.0%에서 2023년 45.7%, 2024년 45.1%, 2025년 43.6%로 내려왔고, 올해 1분기 40.5%, 2분기 41.3%, 7월 42.6%를 지나 11월 40.0%다. 4년 만에 6.0%포인트가 빠졌다. 같은 기간 25~29세는 71.4%에서 72.5%까지 올랐다가 71.8%로 내려섰고, 올해 1분기에는 70.6%까지 주저앉았지만 11월에는 71.9%로 돌아섰다. 정부도 8월 대책에서 최근 20~24세 고용률 하락이 이어지는 가운데 25~29세 고용률도 2025년 이후 감소로 돌아섰다고 진단했다. 20대 후반이 버틴 동안 20대 초반이 먼저 빠졌다는 뜻이다.</p>
<h2>실업률이 내려간 이유</h2>
<p>같은 달 청년 실업률은 4.8%로 1년 전보다 0.7%포인트 내렸고 실업자도 3만 3,000명 줄었다. 실업률이 좋아지는데 고용률이 31개월째 나빠지는 일은 있을 수 없다. 실업률은 일할 의사가 있는 사람만 분모에 넣기 때문이다. 구직을 포기한 사람이 늘면 실업자는 줄고 실업률도 내려간다. 청년 '쉬었음'은 35만 6,000명으로 6만 명 줄어 10개월 연속 감소했지만, 그 감소가 취업으로 이어지지는 않았다.</p>
<p>일자리를 구해도 원하는 만큼 일하지 못하는 청년은 늘었다. 11월 청년 시간관련 추가취업가능자는 11만 5,000명으로 1년 전보다 4,000명 늘었는데, 전체 취업자에서는 5,000명 줄었다. 1~11월 청년 취업자 중 이 비중은 3.53%로 전체(2.54%)보다 0.98%포인트 높아 최근 10년 사이 격차가 가장 컸다. 2020년에는 청년(3.91%)이 전체(4.01%)보다 낮았고 2022년까지 그랬다. 2023년에 순서가 뒤집혔다. 취업자 수가 17만 명 가까이 줄어드는 동안 추가로 일할 자리를 찾는 사람은 그대로였기 때문이다.</p>
<h2>첫 월급이 놓이는 자리</h2>
<p>첫 일자리의 임금은 어디에 놓여 있을까. 고용노동부는 8월 5일 2027년 최저임금을 시간급 10,700원으로 고시했다. 올해 10,320원보다 380원(3.7%) 올랐고, 주 40시간 기준 월 환산액은 215만 6,880원에서 223만 6,300원이 된다. 최저임금위원회 마지막 표결에서 근로자위원안 10,730원과 사용자위원안 10,700원이 맞붙어 15대 11로 사용자위원안이 채택됐다. 차이는 30원이었다.</p>
<p>그 10,700원이 실제로 지켜지는지는 다른 표에 적혀 있다. 최저임금위원회 '2026년 최저임금 심의편람'은 지난해 최저임금 미만 근로자를 276만 9,000명, 전체 임금근로자(2,241만 3,000명)의 12.4%로 집계했다. 1~4인 사업장은 30.3%로 300인 이상 사업장(1.8%)의 열일곱 배 가까웠고, 임시직은 38.5%, 일용직은 32.0%였다. 19세 이하 근로자는 49.5%로 둘 중 한 명꼴이었고, 고졸 이하 근로자는 22.5%로 초대졸(5.8%)의 네 배 가까이, 대졸(4.3%)의 다섯 배를 넘었다. 최저임금을 30원 더 올릴지 내릴지로 나눈 표에서 정작 그 금액을 못 받는 사람들의 이름은 그 표에 없었다.</p>
<h2>올해 정부가 내놓은 두 장의 대책</h2>
<p>정부는 올해 청년 고용 대책을 두 번 냈다. 4월 29일 '청년뉴딜 추진방안'은 8,000억 원을 들여 청년 10만 명에게 도약·경험·회복 세 갈래를 열겠다는 것이었다. 1분기 청년 고용률 43.5%가 코로나 이후 최저이고, 구직·실업·쉬었음·취업준비를 합친 20~30대 미취업 인구가 171만 명(2030 인구의 14%)이라는 진단이 앞에 붙었다. 대기업이 직접 설계·운영하는 K-뉴딜 아카데미 1만 명, 일경험 2만 3,000개, 회복 프로그램 1만 1,000개, 취업경험이 없어도 월 60만 원 구직촉진수당을 받는 청년특화트랙이 담겼다.</p>
<p>8월 28일 '청년일자리 회복방안'은 2030년까지 전문인력 30만 명 이상을 양성하고 일자리·창업 30만 개 이상을 만들겠다는 목표를 내년 예산에 붙였다. 내년 양성 인력은 올해보다 8만 명가량 많은 규모다. AI·반도체 등 첨단산업 직업훈련 2만 명, 특성화대학·대학원 고급인력 1만 2,000명, 직업계고·폴리텍 실무인력 7,000명, K-뉴딜 아카데미와 부트캠프 등 청년뉴딜 사업 7만 5,000명이 적혔다. 구직촉진수당은 월 60만 원에서 65만 원으로 오르고, 청년일자리도약장려금은 2년 최대 720만 원에서 1,800만 원으로 커진다. 12월 16일 관계부처 합동 일자리전담반은 공공·민간 일자리 20만 8,000개 확충과 교육·직업훈련 7만 9,000개 발굴을 담은 '국민일자리 프로젝트'를 연내에 내놓겠다고 했다.</p>
<p>방향이 틀린 것은 아니다. 다만 8만 명 양성 계획에서 직업계고와 폴리텍을 통한 실무인력은 7,000명으로 9%가 되지 않는다. 고등학교를 졸업하고 바로 일자리에 들어가는 경로에 쓰이는 몫이 그만큼 작다. 대책의 무게중심도 훈련·일경험·장려금처럼 노동을 공급하는 쪽에 있고, 기업이 청년을 뽑게 하는 지원은 비수도권 중견·중소기업에 몰려 있다. 수도권 청년까지 넓어지는 지원금도 '일부 청년'으로 적혀 있다. 20대 초반이 처음 들어가는 서울의 작은 사업장이 부를 수 있는 이름은 아직 적다.</p>
<h2>숫자를 쪼개는 네 가지</h2>
<p><b>첫째, 청년 통계를 20~24세와 25~29세로 나눠 낸다.</b> 15~29세 한 줄로 묶으면 4년 만에 46.0%에서 40.0%로 내려간 20대 초반의 하락이 20대 후반의 반등에 가려진다. 고용률과 고용보험 가입자, 최저임금 미만율을 5세 단위로 매달 공표하고, 청년일자리 회복방안의 성과지표도 '청년 고용률'이 아니라 '20~24세 고용률'과 '첫 일자리 진입률'로 잡는다.</p>
<p><b>둘째, 문을 훈련이 아니라 첫 고용에서 연다.</b> 청년특화트랙과 청년 첫취업지원제도의 우선 순위를 20~24세에 두고, 사업주가 20~24세를 정규직으로 처음 채용하면 수도권·비수도권을 가리지 않고 1년 차 지원금을 주되 1년 이상 고용을 유지해야 나머지를 주는 조건을 붙인다. 첫 직장에서 1년을 버틴 비율까지 같이 공표해야 장려금이 '뽑았다 버리는' 돈이 되지 않는다.</p>
<p><b>셋째, 직업계고와 비재학 청년을 양성 계획의 정원에 적는다.</b> 내년 8만 명 양성 계획에서 직업계고·폴리텍 몫을 늘리고, K-뉴딜 아카데미와 청년도약 부트캠프 정원의 일정 비율을 대학에 다니지 않는 20~24세에 먼저 배정한다. 고졸 이하 근로자의 최저임금 미만율이 22.5%인 현실에서, 훈련을 받을 자리보다 첫 일자리를 가질 자리가 먼저 필요하다.</p>
<p><b>넷째, 최저임금 미만율을 1년에 한 번이 아니라 분기마다 공표한다.</b> 1~4인 사업장 30.3%, 19세 이하 49.5%는 최저임금위원회 심의편람이라는 논문 안에만 있다. 고용노동부가 규모·연령·고용형태별 미만율을 분기별로 공표하고, 미만율이 높은 업종의 사업주에게 자율점검표를 먼저 보내면 그 숫자를 확인하는 일이 제도 안으로 들어온다.</p>
<h2>같은 해에 태어난 사람들</h2>
<p>나는 고등학교를 졸업하고 군에 다녀와, 스물두 살에 사업자등록증을 받았다. 이번 통계의 20~24세 고용률 40.0%가 가리키는 칸이 내 또래의 칸이다. 나는 그 칸 안의 40%에 들어갔지만, 같은 해에 태어난 사람들 중 여섯은 아직 그 밖에 있다.</p>
<p>정부는 내년에 양성 인력 8만 명과 일자리 5만 개를 더하겠다고 했다. 그 계획이 청년 10만 명을 향해 발표된 것은 4월이었고, 12월의 20~24세 고용률은 40.0%다. 질문 하나 남긴다. 청년 고용률이 43.2%라는 한 줄로 인쇄되는 동안, 절벽을 먼저 내려가는 20대 초반의 이름은 어느 통계표의 어느 칸에 적히는가.</p>`,
  },
  {
    slug: "youth-savings-account-gap",
    lang: "ko",
    date: "2026-12-19",
    topic: "자산형성·청년금융",
    title: "계좌를 열지 않은 27만 4천 명",
    subtitle: "청년미래적금 3차, 소득 문을 없애고 남은 세 개의 관문",
    summary: "2026년 두 번의 모집에 303만 1천 명이 신청해 179만 9천 명이 계좌를 열었다. 3차부터 일반형의 소득 요건이 사라진다. 그런데 1차에서 가장 많은 사람을 막은 것은 소득 기준이 아니라 가구원 동의 한 줄이었다.",
    author: "김유빈 · 아뜰리에 AX 대표 · 정책 데이터 분석",
    note: "이 글은 금융위원회 보도참고자료(2026-08-11 「청년미래적금, 138.5만명 최종 가입」, 2026-12-03 「청년미래적금 2차 가입기간 운영 결과」, 2026-12-03 「2027회계연도 금융위원회 소관 예산 9.6조원 수준 확정」), 금융위원회 2차 가입 안내(2026-09-30), 조세특례제한법 제91조의25 개정(2026-12-02 의결)과 언론 보도를 근거로 2026년 12월 19일 기준으로 쓴 개인 의견입니다. 3차 모집의 세부 요건과 일정은 아직 공고되지 않았습니다.",
    body: `<p>지난 10월 29일 서울 서초에 1인 사업체를 등록했다. 청년미래적금 2차 가입신청 기간은 10월 7일부터 16일까지였다. 내 사업자등록증이 나오기 13일 전에 창구가 닫혔다. 올해 이 적금의 창구는 두 번 열렸고, 두 번이 모두 내 사업자등록증보다 먼저 닫혔다. 그래서 나는 가입한 사람 쪽이 아니라 신청하고도 계좌를 열지 못한 사람 쪽에서 이 제도를 읽기 시작했다.</p>
<p>12월 3일 금융위원회가 낸 2차 가입기간 운영 결과에는 숫자 두 개가 나란히 적혀 있었다. 가입을 신청한 청년은 68만 8,000명, 계좌 개설을 마친 청년은 41만 4,000명. 그 사이의 27만 4,000명은 계좌를 열지 않았다. 정부는 같은 날 이 제도의 소득 문턱을 아예 없애겠다고 밝혔다.</p>
<h2>두 번의 창구, 303만 1천 번의 신청, 179만 9천 개의 계좌</h2>
<p>2026년 모집은 두 번이었다. 1차는 6월 22일부터 7월 3일까지. 234만 3,000명이 신청해 154만 7,000명이 가입심사를 통과했고, 7월 27일부터 8월 7일까지의 계좌 개설 기간에 138만 5,000명이 계좌를 열었다. 신청자의 59.1%가 최종 가입에 이르렀다.</p>
<p>2차는 10월 7일부터 16일까지. 68만 8,000명이 신청해 45만 9,000명(66.8%)이 통과했고, 11월 16일부터 27일까지 41만 4,000명이 계좌를 열었다. 청년도약계좌에서 갈아탄 6만 1,000명을 포함한 숫자다. 두 번을 합치면 신청 303만 1,000명, 계좌 179만 9,000개다.</p>
<p>1차 결과를 더 자세히 보면 빈칸이 어디에 있었는지 드러난다. 심사에서 탈락한 79만 6,000명 가운데 <b>40만 9,000명은 가구원의 소득정보 확인 동의를 받지 못했거나 가구원 확인 서류를 내지 않은 경우</b>였다. 개인소득 요건을 충족하지 못한 21만 1,000명, 가구소득 기준을 넘은 16만 5,000명보다 많다. 소득이 기준을 넘어서가 아니라, 소득을 확인할 동의를 받지 못해서 멈춘 사람이 가장 많은 것이다.</p>
<h2>부모 소득을 왜 물었는가</h2>
<p>1·2차 모집의 가입 요건은 두 겹이었다. 개인 소득은 총급여 7,500만 원(종합소득 6,300만 원) 이하이거나 연매출 3억 원 이하 소상공인이어야 했고, 동시에 가구 기준 중위소득 200% 이하(맞벌이 2인 가구는 250%)여야 했다. 여기에 우대형은 총급여 3,600만 원 이하 중소기업 재직자 또는 연매출 1억 원 이하 소상공인, 가구 중위소득 150% 이하로 한 겹 더 좁았다. 기여금은 일반형 6%, 우대형 12%였다.</p>
<p>가구 소득을 확인하려면 등본상 가구원의 동의가 필요하다. 금융위원회의 2차 안내는 가구원을 신청인의 배우자, 부모, 자녀, 미성년 형제자매로 규정하고, 조부모는 부양 관계가 확인될 때만 포함된다고 적었다. 스무 살이 넘은 청년이 적금 하나를 들려고 부모의 소득 확인에 동의를 구해야 했던 구조다. 등본에 여러 세대가 함께 있으면 가족관계증명서까지 따로 내야 했다.</p>
<p>그래서 8월 28일 청와대에서 열린 '청년 예산 언박싱 2027'에서 금융위원회가 꺼낸 개편안의 첫 문장은 소득 요건 폐지였다. 당시 청년정책과 사무관은 “부모의 소득 때문에 가입을 제한받는 게 아쉽다”, “소득이 없어도 미래를 준비하고 싶다”는 청년들의 목소리가 분명했다고 말했다. 정부는 이 제도의 예산을 7,446억 원에서 약 1조 7,000억 원으로 1조 원가량 늘리고, 가입할 수 있는 청년을 약 500만 명에서 960만 명으로 넓히겠다고 밝혔다.</p>
<h2>2차에서 되찾은 절반, 그리고 남은 27만 4천 명</h2>
<p>정부는 2차 모집에서 절차를 손봤다. 신청자가 앱에서 가입 유형(일반소득자·중소기업 재직자·소상공인)을 직접 고르게 하고, 10월 30일부터 11월 2일 사이 사전심사 결과를 미리 알려 이의가 있으면 소명할 기회를 줬다. 그 결과 심사 탈락자 가운데 절차상 심사가 중단된 사람의 비중은 1차 51.4%에서 2차 25.4%로 절반 수준으로 줄었다. 금융위원회도 그 문장을 운영 결과에 따로 적었다.</p>
<p>그런데도 2차 신청자 68만 8,000명 가운데 27만 4,000명은 계좌를 열지 못했다. 심사에서 탈락한 22만 9,000명과, 심사를 통과하고도 2주짜리 계좌 개설 기간(11월 16일~27일, 주말 제외)에 계좌를 열지 않은 4만 5,000명이다. 통과 통보를 받은 사람 열 명 가운데 한 명은 은행 앱을 다시 열지 않은 셈이다. 금융위원회는 이 기간이 지나면 계좌를 열 수 없다고 안내했다.</p>
<p>2차 최종 계좌 41만 4,110개의 속을 보면 이 제도가 누구에게 닿았는지 나온다. 일반형이 30만 3,574명(73.3%)으로 일반소득자 30만 2,752명과 소상공인 822명, 우대형이 10만 4,198명(25.2%)으로 중소기업 재직자 7만 8,817명, 중소기업 신규 취업자 2만 1,181명, 소상공인 4,200명이다. 기여금 없이 비과세만 받는 사람이 6,338명(1.5%)이다.</p>
<p>연령별로는 25~29세가 14만 4,619명(34.9%), 30~34세가 13만 3,700명(32.3%), 19~24세가 12만 4,846명(30.1%)이었다. 1차에서 19~24세는 29만 명(20.9%)으로 네 명 중 한 명이 채 안 됐는데, 2차에서는 세 명 중 한 명꼴로 늘었다. 1차 25~29세 52만 4,000명(37.8%), 30~34세 51만 명(36.8%)과 비교하면 20대 초반의 비중이 두 번의 모집 사이에 올라선 것이다. 소상공인 자격으로 최종 가입한 사람은 2차에 5,022명으로 전체의 1.2%였다.</p>
<h2>3차에서 달라지는 것, 달라지지 않는 것</h2>
<p>12월 2일 국회 본회의에서 2027회계연도 예산이 확정되면서 청년미래적금에 1조 4,000억 원이 편성됐다. 같은 날 본회의를 통과한 조세특례제한법 개정안은 이자소득 비과세의 소득 요건을 지우고 2027년 1월 1일부터 시행된다. 바뀌는 것은 네 가지다.</p>
<p><b>첫째, 일반형의 소득 요건이 전면 폐지된다.</b> 개인 소득과 가구 중위소득 기준이 모두 사라지고, 직전 3개년도 가운데 한 번이라도 금융소득종합과세 대상이었던 청년만 빠진다. 재직·매출 요건 없이 만 19~34세이면 신청할 수 있다. 기여금은 6% 그대로다.</p>
<p><b>둘째, 우대형 기여금이 12%에서 15%로 오른다.</b> 월 50만 원을 넣으면 정부가 얹어 주는 돈이 월 6만 원에서 월 7만 5,000원으로 늘고, 36개월이면 216만 원에서 270만 원이 된다(이자 별도). <b>셋째, 지방 중소기업 재직 청년을 위한 25% 트랙이 새로 생긴다.</b> 월 50만 원 기준 월 12만 5,000원, 36개월 450만 원이다.</p>
<p>다만 우대형의 15%와 25%는 조건이 붙는다. 소득 요건이 사라진 것은 일반형뿐이고, 우대형의 개인·가구 소득 기준과 중소기업 재직 요건은 남아 있다. 금융위원회는 우대형 기여금을 15% 또는 25%(지방 중소기업 재직자)로 올린다고 밝혔을 뿐, '지방'의 지역 범위와 판정 기준은 아직 공개하지 않았다. 3차 공고에서 정해질 예정이다. <b>넷째, 2026년 가입자 179만 9,000명에게 기여금 상향분이 소급 지급된다.</b> 지급 시기는 2027년 1분기다.</p>
<p>3차 모집은 2027년 1분기 중에 열린다. 날짜는 아직 없다. 금융위원회는 가입심사 체계와 심사 시스템을 만들고 조세특례제한법 시행령을 고친 뒤에 모집하겠다고 밝혔다. 나이 요건(만 19~34세, 병역 이행 기간 최대 6년 차감), 1인 1계좌, 3년 만기, 월 최대 50만 원의 납입 한도는 그대로다. 청년도약계좌 가입자의 추가 갈아타기 여부도 아직 정해지지 않았다.</p>
<h2>같은 예산 안에 새로 놓인 4% 대출</h2>
<p>같은 날 확정된 금융위원회 예산에는 저축과 다른 종류의 문도 하나 새로 들어갔다. '청년기회자금'이라는 대출이다. 연소득 3,500만 원 이하의 미취업 청년(대학·대학원 재학생과 휴학생 제외)에게 1회 500만 원, 연간 750만 원, 생애 2,000만 원까지 빌려주고 금리는 최대 4%(보증료율 1%포인트 별도), 거치는 최대 8년, 상환은 최대 7년이다. 정부 재정 1,027억 원을 보증재원으로 4,500억 원어치를 공급한다.</p>
<p>여기에 사회적배려대상자와 고졸 미취업 청년은 금리를 1.6%포인트 더 낮춰 주고, 취업을 준비하는 거치 기간의 이자 납입을 면제해 준다. 별도 신청과 증빙이 필요하다고 적혀 있다. 저축에는 문턱을 없앴고, 취업을 준비하는 청년에게는 갚아야 하는 돈을 새로 놓은 것이다. 고졸 미취업 청년을 기여금이 아니라 금리로 먼저 부르는 이 구조도 기억해 둘 만하다.</p>
<h2>예산이 3,011억 원 줄어든 이유</h2>
<p>정부안의 1조 7,011억 원은 12월 2일 본회의에서 1조 4,000억 원으로 확정됐다. 3,011억 원(17.7%)이 줄었다. 11월 26일 국회 예산결산특별위원회 예산안조정소위원회에 금융위원회가 내놓았던 약 7,000억 원 감액 의견의 절반도 못 미치는 규모다.</p>
<p>줄어든 이유는 제도가 아니라 계산이었다. 정부는 2027년 예산안을 짤 때 청년도약계좌 가입자 약 150만 명이 청년미래적금으로 갈아탈 것으로 가정했다. 실제로는 1차 모집에서 26만 2,000명이, 2차 모집에서는 전환 신청이 9만 8,000명에 그쳐 두 차례를 합쳐 32만~36만 명이었다. 가정한 인원의 21~24%다. 국회 정무위원회는 검토보고서에서 “당초 전환 가정에 부합하려면 2027년 중 약 114만~118만 명의 추가 전환이 이뤄져야 하지만 추가 갈아타기 실시 여부도 확정되지 않았다”고 적었다.</p>
<p>집행률도 낮았다. 2026년 청년미래적금 예산 7,446억 원 가운데 9월 말까지 집행된 돈은 1,553억 원으로 20.9%였다. 같은 기간 청년도약계좌의 집행률은 29.9%로 더 높았다. 반면 소득 요건을 없애면 재정 소요는 커진다. 금융위원회는 연간 재정 소요가 2028년 2조 1,000억 원으로 정점을 찍은 뒤 2029년 2조 원, 2035년 4,000억 원으로 줄어들 것으로 추산했다. 국회예산정책처는 소득 요건 폐지가 “지원이 시급한 저소득 청년층에 집중하지 못하는 부작용으로 이어질 수 있다”고 짚었다.</p>
<p>수요는 예상을 밑돌았고, 가입할 수 있는 사람은 두 배 가까이 늘었다. 예산은 그 사이에서 3,000억 원을 덜어냈다. 1조 4,000억 원으로 넓어진 문을 지킬 수 있는지가 내년 3차 모집의 조건이다.</p>
<h2>문턱을 없앤 뒤에도 남는 네 가지</h2>
<p><b>첫째, 일반형에서는 가구원 동의를 묻지 않는다는 한 줄을 공고문에 적어야 한다.</b> 1차에서 가장 많이 막은 곳은 소득 기준이 아니라 가구원 동의·서류(40만 9,000명)였다. 가구 소득 심사가 사라지면 그 심사를 위한 동의도 함께 사라져야 한다. 제도는 고쳤는데 앱의 동의 요청 화면이 그대로 남으면, 문은 넓어졌는데 문 앞의 절차는 그대로인 꼴이 된다.</p>
<p><b>둘째, 계좌 개설 단계의 이탈 4만 5,000명을 따로 세야 한다.</b> 심사를 통과한 사람의 열 명 중 한 명이 2주 안에 계좌를 열지 않았다. 통과 통보에는 개설 마감 시각과 취급 은행 앱의 경로를, 마감 7일 전과 3일 전에는 다시 알리는 안내를 붙일 수 있다. 기간이 지나면 다시 신청도 할 수 없으니, 통과자의 이탈은 탈락과 같은 무게다.</p>
<p><b>셋째, 우대형 15%와 25%의 경계를 공고 전에 확정해야 한다.</b> 우대형의 소득·가구 기준은 남고, '지방'의 범위와 사업장·실근무지 가운데 무엇을 보는지는 아직 정해지지 않았다. 2026년에 문을 연 소상공인에게는 2025년 매출이 없다. 2차 우대형 소상공인의 기준이 '2025년 연매출 1억 원 이하'였던 이상, 3차 공고에서 기준연도가 2026년으로 갱신되고 1인 신규 사업자의 매출 기준이 어떻게 적히는지가 소득 요건 폐지보다 더 중요한 사람도 있다. 그게 나다.</p>
<p><b>넷째, 소급 지급 179만 9,000명에게 얼마가 언제 들어오는지 계좌 단위로 알려야 한다.</b> 1·2차 가입자는 우대형이면 월 1만 5,000원, 중소기업 신규 취업자였다면 적용 시점에 따라 금액이 달라진다. 지급액과 지급일, 별도 신청이 필요한지를 앱 알림과 계좌 명세에 함께 적으면 소급은 공지가 아니라 체감이 된다.</p>
<h2>동의서 한 장</h2>
<p>문턱을 낮추는 일은 기준표를 지우는 일이다. 그런데 1차에서 가장 많은 사람을 멈춰 세운 곳은 기준표가 아니라 부모의 동의서 한 장이었다. 정부는 이번에 기준표를 지웠다. 남아 있는 것은 가구원 동의의 흔적과 2주짜리 계좌 개설 기간, 그리고 내년 1분기라는 넓은 날짜 하나다.</p>
<p>문이 넓어지면 안에서 다시 멈추는 사람도 함께 늘어날 수 있다. 2028년에 2조 1,000억 원이 필요한 제도를 만들면서, 그 돈이 닿기 전에 사람을 멈추게 하는 화면과 기한을 함께 손보지 않으면 우리는 또 “신청은 303만, 계좌는 179만”으로 요약되는 한 해를 보내게 된다.</p>
<p>질문 하나 남긴다. 부모의 소득을 묻지 않기로 한 정부는, 부모의 동의 때문에 막혔던 40만 9,000명에게 그 밖에 무엇을 묻지 않기로 했는가.</p>`,
  },
  {
    slug: "seoul-youth-ai-growth-pass",
    lang: "ko",
    date: "2026-12-20",
    topic: "AI·청년",
    title: "50만 장의 AI 이용권",
    subtitle: "서울 청년 AI 성장권, 266억 원을 50만 명으로 나누면 5,320원",
    summary: "서울시는 2027년 예산 266억 원으로 19~29세 청년 50만 명에게 상용 AI 유료 기능을 1년간 지원한다. 50만 명으로 나눈 한 사람당 예산은 5,320원이다. 숫자 안의 설계와 발표에 없는 다섯 개의 값을 짚었다.",
    author: "김유빈 · 아뜰리에 AX 대표 · AI 전환 정책 분석",
    note: "이 글은 서울특별시 보도자료(2026-12-17 「서울시, '청년 AI 성장권' 본격 추진… 청년 50만 명에 고성능 AI 1년 지원」과 같은 날 배포된 본문), 청년몽땅정보통 사업 안내, 행정안전부 주민등록인구통계(2026년 11월)를 근거로 2026년 12월 20일 기준으로 쓴 개인 의견입니다. 보도자료가 인용한 수치는 각 기관의 1차 자료를 표기대로 옮겼고, 5,320원은 확정된 사업예산을 모집 인원으로 나눈 산술 평균으로 실제 이용권 단가가 아닙니다.",
    body: `<p>2027년 2월부터 서울에 사는 19~29세 청년 50만 명이 상용 AI의 유료 버전 기능을 1년간 무료로 쓸 수 있게 된다. 서울시가 12월 17일 「청년 AI 성장권 지원사업」 예산 266억 원이 확정됐다며 참여자 모집 일정을 발표했다. 서울시는 12월 9일 보건복지부와 사회보장제도 신설 협의를 마쳤고, 16일 서울시의회에서 예산이 의결되자 접수에 들어갔다. 대상은 2027년 기준 서울 거주 19~29세, 1998년생부터 2008년생까지다. 선정되면 2027년 2월부터 2028년 1월까지 12개월간 전용 계정을 받는다.</p>
<p>이 사업을 읽을 때 가장 먼저 눈에 들어오는 숫자 두 개는 50만 명과 266억 원이다. 나누면 5,320원이다. 한 사람이 1년 내내 쓸 고성능 AI의 값으로 적어도 발표 안에서는 그렇게 계산된다. 물론 266억 원에는 이용권뿐 아니라 교육·인증·프로젝트 운영비가 함께 들어 있다. 그러니 5,320원은 이용권의 가격이 아니라 <b>이 사업이 한 사람에게 쓸 수 있는 예산의 평균</b>이다. 그런데 그 총액으로 50만 명에게 '고성능 AI 1년'을 주겠다는 문장이 어떻게 성립하는지는 발표에 적혀 있지 않다. 어느 모델의 어느 요금제를, 얼마의 단가에, 어떤 사용 한도로 제공하는지가 비어 있다. 그 빈칸이 이 사업의 실체를 정한다.</p>
<h2>출발점은 격차였다</h2>
<p>서울시가 밝힌 취지는 AI 활용 격차가 취업과 소득 격차로 이어지지 않게 하겠다는 것이다. 근거로 네 가지 숫자를 들었다. 한국은행 이슈노트(제2026-19호, 2026년 8월)에 따르면 최근 4년간 20대 일자리 28만 5천 개가 줄었고, 그 감소분의 94%가 AI 고노출 업종에 집중됐다. 대한상공회의소의 2025년 하반기 기업 채용 트렌드 조사에서는 기업 인사담당자의 69.2%가 채용 때 AI 역량을 고려한다고 답했다. PwC의 2026년 보고서에서는 신입 채용 공고 중 AI 기술을 요구하는 일자리가 전체의 8배로 늘었다. 서울시가 청년 1만 4천여 명을 대상으로 한 수요조사에서는 유료 AI를 구독하지 않는 청년의 75.4%가 비용 부담을 그 이유로 꼽았다.</p>
<p>네 숫자는 한 문장으로 이어진다. 일자리는 AI를 아는 쪽으로 옮겨 가는데, 그 도구의 월 요금이 청년의 첫 진입을 막는다는 것이다. 그래서 이 정책은 교육이 아니라 <b>계정</b>에서 시작한다. AI를 처음 켜 보는 사람에게 강의부터 들으라고 하는 대신, 유료 모델의 문을 먼저 열어 주겠다는 순서다. 방향은 맞다. 다만 문을 열어 준 다음에 무엇이 남는지를 함께 설계해야 한다.</p>
<h2>266억 원이 사는 네 단계</h2>
<p>발표된 사업 내용은 네 단계다. <b>첫째, 전용 계정이다.</b> 상용 AI의 유료 버전 기능을 쓸 수 있는 계정을 준다. 대학생·취업준비생·창업준비생·취약 청년의 상황에 맞는 AI 도구(에이전트)도 함께 지원한다.</p>
<p><b>둘째, 수준별 자기주도 온라인 교육이다.</b> AI 기초부터 데이터 분석, 에이전트 제작까지 자신의 역량에 맞춰 듣고 맞춤형 과제를 수행한다. 취업준비생은 과정별 이수 기준과 성과물을 충족하면 수료 인증과 디지털 배지를 받는다. 예비·초기 창업 청년에게는 시장·경쟁사 분석, 사업계획서 작성 과제와 데이터 분석·마케팅 자동화 교육, 실무 중심 부트캠프가 열린다. 고급 과정에서는 앱·웹 시제품 구현과 서비스 개발·배포까지 해 본다.</p>
<p><b>셋째, 기업 연계 실전 프로젝트다.</b> 시가 참여 기업을 모집해 과제를 발굴하고, 교육과 과제 수행 실적을 보고 선발한 청년에게 고객 분석·콘텐츠 제작·업무 자동화 같은 현장 과제를 맡긴다. 전담 멘토가 붙고, 우수한 성과에는 서울시장상이나 표창이 간다. 후속 협업과 채용, 인턴십·일경험으로 연결한다.</p>
<p><b>넷째, 안전장치다.</b> 서비스 이용 전과 이용 기간 중 분기별로 의무 윤리교육을 받는다. 개인정보가 상용 AI 모델 학습에 쓰이지 않도록 차단하고 접근 권한을 관리한다. 이용권 배정 뒤 15일간 계정을 활성화하지 않거나 15일 연속 접속하지 않거나 이용률이 현저히 낮으면 사전 안내를 거쳐 회수하고, 추가 모집으로 다시 배정한다.</p>
<h2>두 개의 문과 하나의 선착순</h2>
<p>접수는 두 갈래로 나뉜다. <b>우선접수</b>는 2026년 12월 21일 오전 10시부터 2027년 1월 15일 오후 5시까지다. 대상은 기초생활수급자, 차상위계층, 한부모가족, 장애 청년, 국가보훈대상자다. 별도 서류 없이 신청 화면에서 온라인으로 자격을 확인한다. 이 기간에는 12월 31일 밤 11시부터 12시까지 한 시간 동안 접수가 막힌다.</p>
<p><b>본접수</b>는 2027년 1월 18일 오전 10시부터 1월 29일 오후 5시까지다. 일반 청년과 함께 자립준비청년, 가족돌봄청년, 고립·은둔 청년, 가정밖청소년, 청년부상제대군인이 이 문으로 들어온다. 이 다섯 유형은 온라인 조회가 아니라 전담기관을 통해 자격을 확인받아야 한다. 사업 안내에 따르면 청년몽땅정보통에서 접수한 뒤 해당 전담기관에 이름·생년월일·통합회원 아이디를 따로 전달해야 한다.</p>
<p>신청자가 50만 명을 넘으면 사회배려청년을 먼저 선정하고, 나머지는 <b>선착순</b>으로 뽑는다. 결과는 2027년 2월 청년몽땅정보통 마이페이지에서 확인한다. 모든 접수는 청년몽땅정보통에서 이뤄진다.</p>
<p>여기서 숫자를 하나 더 붙여 보자. 행정안전부 주민등록인구통계에 따르면 2026년 11월 말 서울의 20대 인구는 120만 8,913명이다. 이 사업의 대상은 19세부터 29세까지로 그보다 조금 넓다. 50만 명은 서울 20대의 절반에도 못 미친다. 신청이 몰리면 절반에 가까운 청년이 '선착순'이라는 버튼 앞에서 갈린다.</p>
<h2>발표에 없는 다섯 개의 값</h2>
<p>이 사업이 의도대로 작동하는지 나중에 판정하려면 발표에 아직 없는 값이 다섯 개 있다.</p>
<p><b>첫째는 이용권의 단가와 사용 한도다.</b> 어느 사업자와 얼마에 계약하는지, 모델은 무엇이며 월 사용량이나 기능 제한이 있는지가 공개되지 않았다. 단가가 공개되지 않으면 50만 명은 '계정을 받은 사람 수'가 되고, 실제로 얼마나 많은 양을 쓸 수 있었는지는 남지 않는다. 계약 단가와 사용 한도는 다음 공고에 숫자로 적혀야 한다. 그래야 266억 원이 어디에 쓰였는지 시민이 계산할 수 있다.</p>
<p><b>둘째는 회수 기준의 운영 방식이다.</b> 15일간 계정을 활성화하지 않거나 15일 연속 접속하지 않으면 사전 안내 후 회수한다는 규칙은 안 쓰는 사람의 자리를 돌리겠다는 뜻으로 옳다. 다만 취업 준비와 학업이 겹치는 청년에게 15일 연속 접속은 쉬운 일이 아니다. 회수 전 안내를 7일 전과 3일 전 두 번 보내고, 사유를 신고하면 30일까지 이용을 멈춰 두는 '일시정지'를 두는 편이 낫다. 평가도 접속 일수가 아니라 교육 이수율과 과제 완료율로 해야 한다. 접속만 해 두는 계정은 50만을 채우지만 격차는 줄이지 못한다.</p>
<p><b>셋째는 사회배려청년 다섯 유형의 창구다.</b> 온라인으로 바로 확인되는 다섯 유형과 전담기관을 거쳐야 하는 다섯 유형의 문이 다른데, 뒤쪽 다섯 유형은 본접수 기간에 12일 안에 신청과 기관 확인을 모두 마쳐야 한다. 기관에 이름과 아이디를 따로 보내는 단계에서 멈추는 사람이 생기기 쉽다. 신청 화면에서 유형을 고르면 해당 기관으로 자동으로 넘어가게 만들고, 이 유형들의 자격은 접수 시작 전에 미리 확인해 두는 편이 맞다.</p>
<p><b>넷째는 윤리교육의 내용과 이수 기준이다.</b> 분기별 의무 윤리교육을 둔 것은 다른 이용권 지원 사업에는 드문 조항이다. 교육이 형식적인 동의 화면으로 끝나지 않으려면 저작권, 개인정보, AI 결과의 사실 확인 같은 주제별 시간을 정하고, 수료를 이용권 유지 조건으로 적어야 한다. AI를 빌려주는 정책이 이용 규칙까지 빌려줘야 그 계정이 사회 밖으로 나올 때 사고가 나지 않는다.</p>
<p><b>다섯째는 2028년 2월의 계획이다.</b> 무료 이용은 2028년 1월에 끝난다. 그 후에 무엇이 남는지가 발표에는 없다. 수료증과 포트폴리오, 기업 프로젝트 경험이 남겠지만 월 요금이 다시 청구되는 순간 처음의 이유였던 '비용 부담'이 그대로 돌아온다. 참여 청년의 사용 실적을 보고 2028년 예산에 집단 요금 협상이나 재구독 지원을 넣을지, 아니면 인증과 취업 연계로 끝낼지가 2027년 사업 안에서 정해져야 한다.</p>
<h2>내가 그 문 앞에 선다</h2>
<p>나는 2004년생이다. 2027년 기준 23세이고 서울에 산다. 이 사업의 대상인 1998년부터 2008년생 사이에 들어간다. 10월에 1인 사업체를 시작해 AI를 업으로 쓴다. 유료 AI 구독료는 이미 매달 나가는 비용이고, 그 비용을 감당할 수 있다는 것 자체가 진입장벽의 다른 이름이기도 하다. 같은 나이 중에는 그 월 요금 때문에 화면조차 열어 보지 못한 사람이 더 많다.</p>
<p>그래서 이 사업을 볼 때 나는 '50만 명에게 AI를 준다'는 문장보다 '5,320원이 어떤 계약서에 적혀 있는가'가 먼저 보인다. 좋은 정책은 발표문의 숫자가 아니라 1년 뒤의 운영기록으로 판정된다. 배정률이 아니라 활성률, 접속 일수가 아니라 수료율과 과제 완료율, 그리고 무료 기간이 끝난 뒤에도 그 청년이 자기 돈으로 계속 쓸 수 있는지. 그 세 숫자가 2027년 2월부터 매달 공개되기를 바란다.</p>
<p>질문 하나 남긴다. 50만 명에게 5,320원의 AI를 주겠다는 예산안이 통과됐다면, 그 계약서에는 한 사람이 한 달에 몇 번, 어떤 모델에게 물어볼 수 있다고 적혀 있는가.</p>`,
  },
  {
    slug: "open-document-structure-gap",
    lang: "ko",
    date: "2026-12-20",
    topic: "공공행정·AI",
    title: "HWPX로 바꿔도 표 안의 표는 남는다",
    subtitle: "개방형 문서 의무화 7개월 — 의무는 5월에 생기고, 기준은 아직 권고다",
    summary: "2026년 5월 19일부터 행정기관은 AI 활용을 위해 개방형 문서 형식으로 문서를 처리해야 한다. 7개월 사이 행안부는 AI 친화적 보고서와 공공 AI 서비스 UI/UX 가이드라인을 내놨다. 확장자와 표 구조, 그리고 검수 주체 사이에 남은 빈칸을 짚었다.",
    author: "김유빈 · 아뜰리에 AX 대표 · 공공데이터·AI 정책 분석",
    note: "이 글은 「행정업무의 운영 및 혁신에 관한 규정」(대통령령 제36333호, 2026-05-19 시행), 행정안전부 보도자료(2026-05-12, 2026-08-24), 국가인공지능전략위원회 보도자료(2026-04-24), 행정안전부·한국지능정보사회진흥원 「공공데이터의 인공지능 친화적 관리 가이드라인 v1.0」(2026-03-31 발간, 2026-04-24 공개), 행정안전부 「공공 AI 서비스 UI/UX 가이드라인」(2026-11-26 공개), 과기정통부 'AI기본법 제도개선 방안' 공청회 보도(2026-12-18)와 국무회의 공개 발언 보도(2026-11-04)를 근거로 2026년 12월 20일 기준으로 쓴 개인 의견입니다.",
    body: `<p>2026년 5월 19일, 「행정업무의 운영 및 혁신에 관한 규정」(대통령령 제36333호)이 개정되어 같은 날 시행됐다. 제5조제2항은 "행정기관의 장은 국민생활의 편의를 높이고, 전자문서를 체계적으로 관리하며 인공지능 등에 활용하기 위하여 다음 각 호의 기준에 따라 문서를 처리해야 한다"고 적고 있다. ① 개방형 문서 형식으로 문서요지와 키워드를 포함해 작성할 것, ② 국민에게 문서를 다양한 형식으로 제공할 것, ③ 국민이 다양한 장치에서 접근할 수 있도록 할 것. 문장의 어미는 "해야 한다"다. 권고가 아니라 의무다. 5월 12일 국무회의에서 의결된 개정안의 설명에는 "행정기관의 문서가 개방형으로 작성되지 않아 인공지능 활용에 한계가 있다는 국정감사 등의 지적을 적극적으로 수용하여 추진됐다"고 적혀 있다. 5월 18일(월)부터는 중앙정부와 지방정부의 온나라 문서시스템에 개방형 문서가 아닌 파일을 첨부할 수 없게 됐다.</p>
<p>그로부터 7개월이 지났다. 이 의무가 어디까지 왔는지 알려면 2026년의 네 날짜를 겹쳐 봐야 한다. 4월 24일 국가인공지능전략위원회가 개방형 포맷 전환 일정을 내놨고, 8월 24일 행정안전부가 'AI 친화적 보고서'를 실·국장 보고서까지 전면 확대했다. 11월 26일에는 「공공 AI 서비스 UI/UX 가이드라인」 전문이 공개됐다. 12월 18일에는 과학기술정보통신부가 'AI기본법 제도개선 방안' 공청회를 열어, 2027년 1월 말로 예정된 규제 유예기간의 연장 여부를 아직 정하지 않았다고 밝혔다. 공문서를 AI가 읽게 만드는 일과, AI가 만든 결과를 사람이 알아볼 수 있게 만드는 일이 같은 해에 나란히 시간표에 올라와 있다.</p>
<h2>정의에는 확장자 이름이 없다</h2>
<p>규정 제3조제2호의2는 '개방형 문서 형식'을 두 가지 요건으로 정의한다. 기술의 표준과 규격이 공개되어 있을 것, 그리고 「공공데이터의 제공 및 이용 활성화에 관한 법률」 제2조제3호에 따른 기계 판독이 가능한 형태일 것. 정의 안에 HWP도 HWPX도 PDF도 이름으로 적혀 있지 않다. 무엇이 요건을 충족하는지는 각 기관이 판단해야 한다. 이 규정에는 벌칙 조항이 없고, 제5조제2항을 누가 어떤 기준으로 점검하는지도 적혀 있지 않다.</p>
<p>같은 시기 정부 안에서 HWPX의 위치는 엇갈렸다. 행정안전부와 한국지능정보사회진흥원(NIA)이 3월 31일 발간해 4월 24일 공개한 「공공데이터의 인공지능 친화적 관리 가이드라인 v1.0」은 70쪽짜리 문서다. 여기에는 권장 포맷과 비권장 포맷이 따로 나온다. 권장(오픈 포맷) 텍스트는 ODT·CSV·JSON·XML·Apache Parquet·Apache ORC이고, 비권장(벤더 종속) 텍스트로 HWP·HWPX·DOC·DOCX·XLS·XLSX·PPT·PPTX가 적혀 있다. 한글과컴퓨터가 개방형 표준으로 제시해 온 HWPX까지 비권장 목록에 들어간 것이다. 다만 이 가이드라인은 스스로 "법령 또는 별도 규정에 따른 의무사항이 아니므로 대상 기관이 일률적으로 준수해야 하는 것은 아닙니다"라고 밝히고 있다. 정부는 이 문서를 PDF와 마크다운 두 형식으로 함께 배포했다. 자기 정책을 자기 문서에 먼저 적용한 셈이다.</p>
<p>반면 4월 24일 국가인공지능전략위원회 보도자료는 hwp 파일을 "개방형 포맷인 hwpx와 달리 AI가 내부 정보를 분석하고 학습하기 어려운 폐쇄형 구조"라고 설명했다. 이 계획에 따르면 중앙부처 온나라는 2022년에 이미 hwpx 사용이 의무화됐고, 5월 18일부터 지방정부 온나라로 확대됐다. 공무원 간 소통 도구인 온메일은 10월까지, 국민에게 닿는 공직자 통합메일은 5월 첫째 주 권장 팝업을 거쳐 약 다섯 달의 유예 뒤 10월부터 hwp 첨부가 제한될 예정이었다. 그런데 11월 3일 국무회의에서 행정안전부 장관은 10월부터 공직자 통합메일에서 HWPX가 아니면 첨부가 되지 않는다고 말하면서, 부처 홈페이지와 내부 메일에는 아직 HWP가 남아 있어 혼선이 생긴다고 했다. 같은 자리에서 과학기술정보통신부 장관은 기존 HWP 파일을 자동으로 변환하는 프로그램은 아직 없다고 답했고, 행안부 장관은 변환 패치를 개발해 보급하겠다고 했다. 대통령은 정부 문서를 HWPX 기본으로 바꾸고 옛 HWP는 자동으로 변환하라고 주문했다. 의무가 생긴 지 다섯 달이 지난 시점이었다.</p>
<h2>확장자를 바꿔도 표 안의 표는 남는다</h2>
<p>8월 24일 행정안전부가 밝힌 'AI 친화적 보고서'의 핵심 원칙은 두 개다. ① 표와 그림은 상단에 제목을 표기하고 번호 등으로 순서를 표시하며 셀은 단순하게 병합한다. ② 문장은 서술식으로 쓰고, 항목 표시를 'Ⅰ., 1., 가., 1) 가)'로 표준화하며, 불필요한 시각적 꾸미기를 지양한다. 시각적 꾸미기 대신 맥락이 드러나는 고품질 텍스트로 보고서를 바꾸겠다는 것이었다. 행안부는 3월부터 부내 시범운영을 했고, 8월 24일부터 적용 범위를 실·국장 보고서까지 넓혔다. 시범운영 기간에는 보도자료를 마크다운 형태로도 함께 제공했다.</p>
<p>다만 보도자료에는 성과 수치가 없다. "보고서 꾸미는 시간이 대폭 줄었고, AI를 활용한 자료 요약과 발표자료 작성의 정확도가 향상됐다"는 문장과 익명 처리된 참여자 의견 두 건이 근거의 전부다. 줄어든 시간이 몇 분인지, 요약 오류가 몇 퍼센트 줄었는지는 적혀 있지 않다. 8월 24일 발표는 행안부 부내 보고서 서식에 대한 권고이기도 하다. 지방자치단체와 공공기관이 언제 어느 범위까지 따라야 하는지는 이 발표에 담기지 않았다.</p>
<p>그리고 11월 3일 국무회의에서는, HWP를 읽는 라이브러리는 있지만 표 안에 표가 들어간 문서는 어렵다는 지적이 나왔다. 확장자를 HWPX로 바꿔도 표 안의 표는 그대로 남고, 주어와 서술어가 빠진 개조식 문장도 그대로 남는다. 파일 형식은 도구로 바꿀 수 있지만, 표의 구조와 문장의 모양은 작성하는 사람이 바꿔야 한다. 5월의 의무와 8월의 가이드라인은 서로 다른 층을 다루고 있었던 것이다.</p>
<h2>문서 다음은 화면이다</h2>
<p>11월 26일 행정안전부는 「공공 AI 서비스 UI/UX 가이드라인」 전문을 정책자료로 공개했다. 24일 배포 계획을 알리고 25일 각급 행정기관과 공공기관에 배포한 뒤, 26일 국민이 볼 수 있게 올렸다. 공공가치와 포용, 투명성과 이해, 안전과 보호, 이용자 통제와 책임이라는 네 가지 원칙 아래 열 개의 실천원칙을 두고, 29개 설계기준을 제시한다. '공공 AI 페르소나' 6개는 AI의 역할과 태도, 말투를 다루고, '이용 과정별 UI/UX' 23개는 진입·안내, 정보 입력, AI 처리, 결과 확인·이해, 수정·개선의 다섯 단계를 다룬다. 29개 기준에 대한 세부 요구사항은 99개(필수 80개, 권고 19개)이고 점검항목은 148개다.</p>
<p>방향은 분명하다. AI는 대화를 시작하기 전에 자신이 AI라는 사실과 지원할 수 있는 업무 범위를 먼저 밝힌다. 이용자가 정보를 입력해야 할 때는 왜 그 정보가 필요한지 먼저 설명하고, 입력을 건너뛸 선택지를 준다. 가이드라인이 든 청년 주거 지원 예시를 보면, AI는 거주지역이 필요한 이유를 설명한 뒤 입력 여부를 이용자에게 맡기고, 결과 화면에서는 지원 대상·혜택·신청 조건을 출처와 함께 보여준다. 이용자가 조건을 바꾸면 결과를 다시 확인할 수 있어야 하고, AI 상담을 원하지 않거나 오류가 나면 상담사에게 연결돼야 한다. 현재 우선 적용 대상은 국민이 AI와 대화하며 민원을 안내받는 대화형 서비스다. 행안부는 2027년 2월까지 버튼 설명과 키보드 조작 같은 접근성 기준을 보강하고, 스스로 판단해 실행하는 에이전틱 AI와 상황에 맞게 화면을 만드는 제너레이티브 UI까지 범위를 넓히겠다고 밝혔다.</p>
<p>이 가이드라인이 다루는 것은 문서가 아니라 화면이다. 그런데 5월에 시작된 문서의 전환과 뿌리는 같다. AI가 쓴 것에는 표시를 하고, AI가 읽을 수 있게 쓸 것, 그리고 그 둘 사이에서 사람이 확인할 지점을 남길 것. 12월 18일 과기정통부 공청회에서 나온 'AI기본법 제도개선 방안'도 같은 방향을 향한다. 병원·은행·채용기업처럼 고영향 AI를 활용해 국민에 관한 결정을 내리는 기관을 '운용자'로 규정해 AI 활용 사실의 고지와 사람의 관리·감독 의무를 맡기고, 고성능 AI 안전성 확보 의무는 모델 개발사로 대상을 명확히 하며, 중대 안전사고의 정부 보고 의무를 새로 두는 내용이다. 딥페이크는 개발사가 기계 판독이 가능한 방식으로 표시하고, 업무상 게시하는 사람이 AI 생성 사실을 직접 표시하도록 하는 방향도 제시됐다. 이 연구반은 3월부터 학계·산업계·시민사회 전문가 49명이 참여해 10월까지 49차례 논의했다. 2026년 1월 22일 시행된 AI기본법은 최소 1년 이상의 계도기간을 두고 있었고, 그 기간이 2027년 1월 말에 끝날 예정이다. 연장 여부는 추가 의견수렴을 거쳐 정하고, 개정안 발의는 2027년 상반기 공청회를 거쳐 국회와 협의한다.</p>
<h2>2027년을 앞두고 남는 다섯 가지</h2>
<p><b>첫째, 개방형 문서 형식의 목록을 공고해야 한다.</b> 규정은 요건만 정하고, 해석은 각 기관에 맡겨져 있다. 같은 정부가 HWPX를 개방형 표준이라고 부르는 문서도, 비권장 목록에 넣은 문서도 있다. 행안부가 요건에 맞는 형식과 변환 결과의 검증 방법을 고시하면, 기관이 형식 판단을 놓고 주저할 일이 줄어든다.</p>
<p><b>둘째, 기계가 판정할 수 있는 것과 사람이 판단할 것은 나눠야 한다.</b> 문서요지와 키워드가 있는지, 글꼴이 호환 글꼴인지, 표 안에 표가 있는지, 항목 번호가 단계를 건너뛰었는지는 문서 구조만 보면 정답이 나온다. 반면 이 문장이 서술식인지, 제목 표가 분량을 채우기 위한 꾸미기인지는 사람이 봐야 한다. 검사를 '위반·확인 필요·권고'로 나누고, 위반 항목에만 시정을 요구하는 편이 현장에서 지킬 수 있는 기준이 된다.</p>
<p><b>셋째, 이행 점검의 주체와 지표를 정해야 한다.</b> 제5조제2항에는 벌칙이 없고, 8월 시범운영에는 성과 수치가 없다. 기관별로 개방형 문서 비율, 문서요지·키워드 포함 비율, 반려·수정 요청 건수 같은 숫자를 분기마다 공개하면, 의무가 조문에만 머물지 않고 보고서의 모양을 바꾼다.</p>
<p><b>넷째, 지방자치단체와 공공기관의 적용 시점을 적어야 한다.</b> 8월 24일 발표는 행안부 부내 보고서에 대한 권고였고, 11월 3일 국무회의에서도 부처 홈페이지에는 HWP가 남아 있다는 말이 나왔다. 온나라와 통합메일의 첨부 제한은 이미 시작됐지만, 국민이 내려받는 공고문과 서식의 형식은 어디까지 바뀌는지가 공개되지 않았다. 시민이 신청 서식을 내려받아 다시 채워 넣어야 하는 일이 줄어드는지를 기준으로 적용 일정을 적을 필요가 있다.</p>
<p><b>다섯째, AI가 쓴 초안의 확인 기록을 남겨야 한다.</b> 공공 AI 가이드라인은 국민을 향한 화면을 다루고, AI기본법은 고영향 AI와 생성형 결과물의 표시를 다룬다. 정작 기관 안에서 AI가 보고서 초안을 쓰고 담당자가 다듬어 결재를 올리는 일에 대한 기준은 아직 문서 작성 규정에 없다. 초안 작성, 검토, 승인의 세 단계에 누가 어떤 도구를 썼는지 한 줄씩 남기는 것만으로, 문제가 생겼을 때 어디서 멈췄어야 하는지 확인할 수 있다.</p>
<h2>문서를 읽는 사람도 바뀐다</h2>
<p>2026년 한 해 동안 나는 수십 건의 공공 공고문을 열어 조건표를 대조하고, 첨부된 신청 서식을 내려받아 다시 채워 넣었다. HWP로만 올라온 공고문의 표를 옮겨 적고, HWPX로 받은 서식을 다른 기기에서 다시 여는 일은 지금도 손이 많이 간다. 10월에 1인 사업체를 시작한 뒤로는 내가 만드는 문서도 공공기관과 기업이 열 파일이 됐다. 확장자가 HWPX로 바뀌면 기계가 읽기 쉬워지겠지만, 표 안의 표와 서술 없는 개조식은 사람에게도 여전히 읽기 어렵다.</p>
<p>행안부는 AI 친화적 문서 작성을 "보고서가 인공지능 활용이 가능한 고품질 텍스트로 전환되는 디지털 혁신"이라고 설명했다. 고품질 텍스트라는 말에는 두 가지 뜻이 들어 있다. 기계가 읽기 좋은 문서, 그리고 사람이 한 번에 이해할 수 있는 문서. 5월 19일의 의무는 첫 번째 뜻을 조문에 넣었다. 8월 24일의 가이드라인과 11월 26일의 UI/UX 가이드라인은 두 번째 뜻에 가까운 권고를 내놨다. 남은 일은 그 사이를 점검표로 잇는 것이다.</p>
<p>질문 하나 남긴다. 확장자를 HWPX로 바꾼 공문서를 AI가 정말 읽을 수 있는지는, 2027년 1월 말 이후 누가 어떤 항목으로 검사하는가.</p>`,
  },
  {
    slug: "youth-housing-contract-gate",
    lang: "ko",
    date: "2026-12-21",
    topic: "청년주거",
    title: "당첨은 됐는데 계약을 못 한다",
    subtitle: "42세대에 6,466건, 계약금 1,360만 원 — 당첨과 입주 사이",
    summary: "12월 21일 서초동 도무스서초는 42세대 모집에 6,466건이 접수된 가운데 서류심사 대상자를 발표한다. 당첨과 입주 사이에서 계약률이 무너지는 구조(대출·보증금·60일 예비 순번)와 계약률 공시·공고문 대출 가능성 표기 등 네 가지 요구를 정리했다.",
    author: "김유빈 · 아뜰리에 AX 대표 · 청년주거·공공데이터 정책 분석",
    note: "이 글은 국토교통부·서울주택도시공사·LH 서울지역본부 공고문, 주택도시기금 청년전용 버팀목 전세자금대출 안내, 「공공주택 특별법 시행규칙」, 한국경제(2025-07-25)·연합뉴스(2025-11-05)·대한경제(2026-01-14)·조선비즈(2026-08-27) 보도, 도무스서초 접수 현황 실측을 근거로 2026년 12월 21일 기준으로 쓴 개인 의견입니다.",
    body: `<p>12월 21일 오후 5시, 서초동 도무스서초가 서류심사 대상자를 발표한다. 42세대 모집에 12월 20일 밤 11시까지 6,466건이 들어왔다. 일반공급 청년 31호, 세대 하나에 154명이다.</p>
<p>당첨돼도 끝이 아니다. 12월 29~31일 계약 전에 보증금의 10%를 계약금으로 내야 한다. 50% 유형 보증금 1억 3,600만~1억 3,800만 원, 계약금 10%면 1,360만~1,380만 원이다. 발표에서 계약 첫날까지 여드레다.</p>
<h2>경쟁률은 성과가 아니다</h2>
<p>2025년 7월 한국경제 보도에 따르면 1차 청년안심주택 공공임대는 1,607가구에 6만 7,260명이 신청했다(41.9대 1). 당첨자의 절반가량이 입주를 포기했고, 그중 절반이 보증금 대출 문제였다. 계약을 취소해도 계약금 전액을 돌려받고 당첨 제한도 없었다.</p>
<p>같은 해 7월 서울시가 보증금 무이자 지원을 이자 지원으로 바꾸자 계약률이 무너졌다. 서울시의회 이민석 의원에 따르면 발산역 청년안심주택 2차 추가모집은 203호 중 10호, 왕십리역은 181호 중 59호(63대 1)가 계약됐다. SH는 대출 거부를 주된 원인으로 꼽았다. 2026년 1월 대한경제는 상봉동 400세대 중 200세대가 공실이라고 전했고, 8월 조선비즈는 7개월째 빈 송정역 176가구가 공매 수순을 밟는다고 보도했다.</p>
<h2>대출이 마지막 문을 잠근다</h2>
<p>청년전용 버팀목 전세자금대출의 소득 요건은 부부합산 연소득 5,000만 원 이하 하나다. 하한이 없으니 소득 없는 취업준비생도 요건표는 통과한다. 실제 승인액은 보증기관 심사에서 갈린다. 주택도시기금 기준으로 임차보증금의 80% 이내, 호당 최대 1억 5,000만 원이고 만 25세 미만 단독세대주는 1억 2,000만 원이다. 이 한도는 2025년 6월 27일 이후 계약분 기준이다. 재직 1년 미만이면 2,000만 원 이하로 묶일 수 있다.</p>
<p>집 쪽에서도 걸린다. 한국경제가 짚은 HUG 전세대출 보증의 조건은 선순위 근저당권 비율이 주택가격의 60% 미만, 준공 전이면 80% 미만이라는 것이다. 청년안심주택은 사업비 대출을 끌어쓴 곳이 많아 이 문턱을 넘지 못하는 경우가 생긴다. 부모의 현금이 있으면 통과하고, 없으면 막히는 구조다.</p>
<h2>당첨 뒤에도 세 번 더 심사한다</h2>
<p>공공임대는 계약 뒤가 더 길다. LH 서울지역본부 4차 청년매입임대는 193호다. 접수는 12월 14~16일, 서류 제출은 21~23일, 자격검증과 소명은 12월 24일부터 2027년 4월 13일까지 이어지고 4월 14일에 예비 순번이 나온다. 부적격 통보를 받으면 기한 안에 증빙서류를 내야 하고, 내지 않으면 예비입주자에서 빠진다. 소득 기준은 1인 월 4,576,036원, 3순위 총자산 2억 5,100만 원·자동차 4,542만 원이다.</p>
<p>예비 순번의 자격은 발표일부터 60일뿐이다. 계약 순번이 돌아왔을 때 불참하거나 계약하지 않으면 예비 지위는 사라진다. 「공공주택 특별법 시행규칙」 제25조는 임대차계약을 체결할 때 주택소유 여부를 확인하고, 입주 뒤에도 매년 1회 주택소유를, 2년마다 다른 공공임대주택 당첨 여부를 확인하도록 한다.</p>
<h2>성적표를 바꿔야 할 곳</h2>
<p>정부가 공표하는 숫자에 계약률은 없다. 경쟁률과 당첨자 수는 발표하지만, 그중 몇 명이 열쇠를 받았는지는 기사에만 남는다. 요구는 네 가지다.</p>
<p>① 계약률을 공시해야 한다. 단지별 당첨자 수·계약 건수·포기 사유(대출·임대료·지역 이동)를 분기별로 공개하면 실패 지점이 공급 호수에서 계약서 옆으로 옮겨진다.</p>
<p>② 공고문에 대출 가능성을 적어야 한다. 시행사의 보증보험 가입 여부, 선순위 근저당 비율, 버팀목 가능 여부와 예상 한도를 임대조건 표에 붙이고 계약 전 심사 창구를 열어야 한다.</p>
<p>③ 계약금과 날짜를 손봐야 한다. 발표에서 계약까지 여드레, 목돈은 1,360만 원이다. 계약금 분납이나 유예 기간을 두지 않으면 당첨자는 그 여드레 안에 대출과 자금을 맞춰야 한다.</p>
<p>④ 예비 순번 60일을 심사 일정에 맞춰야 한다. 4월에 받은 순번이 60일 만에 사라지면 대출을 알아볼 시간도 없다.</p>
<h2>질문 하나</h2>
<p>청년주거 정책의 성적표는 당첨자 수가 아니라 계약서 수다. 오늘 발표가 나고 다음 주 계약이 시작된다. 42세대 가운데 몇 세대가 1월에 불을 켤지, 그 숫자는 누가 공표할 것인가.</p>`,
  },
  {
    slug: "youth-livelihood-benefit-split",
    lang: "ko",
    date: "2026-12-21",
    topic: "청년빈곤·복지행정",
    title: "분가했는데 가구가 아니다",
    subtitle: "2027년 생계급여 분리 210억 원, 4,335명 — 20대 수급 청년 14만 명의 3%",
    summary: "주민등록을 옮기고 따로 살아도 30세 미만 미혼 자녀는 부모와 같은 가구로 묶인다. 2027년 예산에 부모와 따로 사는 20대 청년 4,335명에게 본인 몫 생계급여를 분리 지급하는 210억 원이 새로 들어갔다. 시행일·기준·산식은 아직 비어 있다.",
    author: "김유빈 · 아뜰리에 AX 대표 · 청년정책·복지행정 데이터 분석",
    note: "이 글은 「국민기초생활 보장법」 제4조제3항과 같은 법 시행령 제2조(개별가구), 보건복지부 보도자료(2025-09-14 모의적용 실시, 2026-12-03 2027년 예산 확정), 보건복지부 고시 제2026-157호(2027년 기준 중위소득·급여별 선정기준), 국토교통부 청년 주거급여 분리지급 안내(2020-12-21), 서울신문(2025-09-14)·한겨레(2025-09-14)·뉴시스(2025-09-14, 2026-12-07)·쿠키뉴스(2025-10-05) 보도, 기획예산처 2027년 국민예산 자료를 근거로 2026년 12월 21일 기준으로 쓴 개인 의견입니다. 본문의 가구 분리 금액은 공개된 선정기준으로 계산한 산술 예시이며 확정된 지급액이 아닙니다.",
    body: `<p>12월 2일 국회 본회의에서 확정된 2027년도 예산안에 생계급여 +210억 원이라는 항목이 새로 들어갔다. 보건복지부가 12월 3일 낸 예산 확정 자료에 달린 설명은 한 줄이다. “부모와 따로 사는 20대 청년(4,335명)에게 본인 몫의 생계급여 분리 지급”. 부모와 떨어져 사는 20대 청년의 생계급여 가운데 본인 몫을 부모 계좌가 아니라 본인에게 들어오게 하는 예산이다.</p>
<p>이 한 줄이 새로 생긴 이유는 현행 법령을 열어 보면 보인다. 주민등록을 옮기고 다른 도시에서 혼자 살아도, 30세가 되기 전까지는 부모와 같은 가구다. 생계급여를 포함한 급여가 부모 한 사람의 통장 하나로 들어간다. 2027년 예산은 그 통장 하나를 전국 4,335명분만큼 가르는 첫 돈이다. 다만 그 4,335명이 누구이고, 얼마가 언제 들어오는지는 아직 어느 공고에도 적혀 있지 않다.</p>
<h2>30세 생일을 기준선으로 그은 조항</h2>
<p>「국민기초생활 보장법」 제4조제3항은 급여를 개별가구 단위로 지급하도록 한다. 개별가구에 누가 들어가는지는 시행령 제2조가 정한다. 제1항제1호는 세대별 주민등록표에 등재된 사람이고, 같은 항 제2호는 그 밖의 사람 가운데 배우자(사실상 혼인관계 포함)와 <b>“제1호에 해당하는 사람의 미혼 자녀 중 30세 미만인 사람”</b>을 개별가구에 포함한다. 자녀가 다른 시에 전입신고를 마치고 월세를 내며 살아도, 미혼이고 29세 이하이면 부모 가구의 가구원으로 계산된다. 분가한 자녀 몫까지 합친 생계급여가 가구주인 부모에게 지급된다.</p>
<p>예외는 있다. 같은 조 제2항제7호는 “그 밖에 제1항제1호에 해당하는 사람과 생계 및 주거를 달리한다고 시장·군수·구청장이 확인한 사람”을 개별가구에서 뺄 수 있게 한다. 문제는 그 '확인'이다. 어떤 서류와 기준으로 확인하는지가 법령에 적혀 있지 않아, 같은 사연이 어느 지자체에서는 인정되고 다른 곳에서는 되지 않았다. 보건복지부는 2025년 9월 14일 모의적용 보도자료에 이 빈틈을 직접 적었다. “기타 가정폭력 등의 사유로 별도가구 신청이 가능하나, 담당자마다 해당 조건의 인정 여부(엄격성 여부 등)가 다름”이라고 했다.</p>
<h2>210억 원, 4,335명, 월 48만 3,655원</h2>
<p>2027년 예산 편성은 정부안에 없던 항목이다. 국회 보건복지위원회가 별도 거주 청년에게 본인 몫을 나눠 주자는 취지로 증액을 요구했고, 12월 2일 본회의 수정안에 반영됐다. 뉴시스가 12월 7일 국회 자료를 바탕으로 보도한 증액 규모는 209억 6,100만 원이다. 산정에 쓰인 값은 가구 분리 시 추가 급여액 월 48만 3,655원, 12개월, 국고보조율 83.31%다.</p>
<p>이 숫자를 그대로 읽으면 오해가 생긴다. 48만 3,655원은 예산을 계산하려고 넣은 단가이고, 청년 한 명이 받게 될 확정 금액이 아니다. 뉴시스도 실제 지급액은 구체적인 지급 기준과 가구의 소득·재산에 따라 달라질 수 있다고 덧붙였다. 210억 원을 4,335명으로 나누면 1인당 연 484만 원, 월 40만 원 안팎이지만 이 또한 평균이다.</p>
<p>기준이 되는 생계급여 선정기준은 이미 나와 있다. 보건복지부 고시에 따른 2027년 생계급여 선정기준은 기준중위소득의 32%로, 1인 가구 월 875,533원, 2인 1,433,806원, 3인 1,829,789원, 4인 2,217,563원이다. 2026년의 820,556원, 1,343,773원, 1,714,892원, 2,078,316원보다 1인 가구는 54,977원, 4인 가구는 139,247원 올랐다. 2027년 기준중위소득은 4인 가구 월 6,929,885원으로 전년보다 6.70% 올랐다.</p>
<p>이 선정기준으로 계산해 보면 구조가 보인다. 소득과 재산이 없는 부모 2명과 따로 사는 20대 자녀 1명을 가정하면, 지금은 3인 가구 선정기준 1,829,789원이 부모 중 한 명에게 전액 들어간다. 이를 부모 2인과 자녀 1인으로 나누면 부모 몫 1,433,806원과 청년 몫 875,533원, 합계 2,309,339원이 된다. 가구 전체로 보면 월 479,550원이 늘어난다. 어디까지나 공개된 선정기준을 그대로 더하고 뺀 산술 예시이고, 2027년 본사업의 지급 산식이 이렇게 정해진 것은 아니다.</p>
<h2>14만 명과 4,335명</h2>
<p>규모를 비교할 숫자가 하나 더 있다. 서울신문이 2025년 9월 14일 보건복지부 자료를 인용해 보도한 바로는, 생계급여를 받는 20대 빈곤 청년은 2024년 기준 14만여 명이다. 예산에 잡힌 4,335명은 그 규모의 3% 남짓이다. 20~30대 기초생활 수급자는 2024년 25만 3,152명으로 2015년 15만 9,155명보다 59% 늘었다(보건복지부 수급자 현황, 쿠키뉴스 2025-10-05 보도). 청년 빈곤은 커지는데, 분리 지급 예산은 그중 가장 조건이 맞는 사람만 먼저 세는 셈이다.</p>
<p>두 숫자를 곧바로 견주면 안 된다. 4,335명은 부모 가구가 생계급여 수급 가구이면서 부모와 주거를 달리하는 20대 미혼 자녀라는 조건을 전제로 한 예산 산정 인원이고, 14만여 명은 생계급여를 받는 20대 청년 전체의 규모다. 그 가운데 부모와 따로 사는 사람이 몇 명인지는 공개되지 않았다. 3%는 정책의 도달률이 아니라 출발선의 크기를 보여 주는 숫자다.</p>
<h2>5년 먼저 문을 연 주거급여</h2>
<p>같은 가구 규정을 피해 간 급여가 하나 있다. 주거급여다. 국토교통부는 2021년 1월부터 청년 주거급여 분리지급을 시행했다. 대상은 주거급여를 받는 가구의 만 19세 이상 30세 미만 미혼 자녀로, 학업·취업 등의 이유로 부모와 다른 시·군(구)에 살며 전입신고를 하고 본인 명의 임대차계약으로 임차료를 내는 청년이다. 부모 주소지 읍·면·동 주민센터에서 연중 신청하고, 매월 20일에 청년 명의 계좌로 따로 들어간다. 신청 서류에 임대차계약서, 재학·재직 증명서, 청년 명의 통장 사본, 3개월 내 임차료 입금 내역이 올라 있다.</p>
<p>효과도 공개됐다. 부산의 부모와 서울의 자녀 1명으로 된 3인 가구는 2020년 부산 3인 기준 월 최대 25만 4,000원을 부모가 받았는데, 2021년부터는 부모(부산 2인)가 월 최대 21만 2,000원, 청년(서울 1인)이 월 최대 31만 원을 따로 받게 됐다. 같은 시행령 제2조 아래에서도 주거급여는 이미 5년 전에 부모와 자녀를 다른 가구로 놓고 다른 계좌로 보내고 있었다. 생계급여는 같은 사람을 2027년 예산에야 4,335명분 떼어 놓았다.</p>
<h2>네 곳에서 6개월, 모의적용이 남긴 것</h2>
<p>이 예산은 갑자기 나오지 않았다. 보건복지부는 2025년 4월부터 12월까지 한국보건사회연구원과 빈곤 청년 사각지대 해소 연구용역을 진행했고, 그해 9월 15일부터 2026년 2월까지 6개월간 네 곳에서 모의적용을 했다. 8월 25일부터 9월 3일까지의 공모로 선정된 인천 계양구, 대구 달서구, 강원 철원군, 전남 해남군이다. 생계급여 수급 가구의 19세 이상 30세 미만 미혼 자녀가 부모와 주거를 달리하면, 자녀의 신청을 거쳐 생계급여액을 따로 지급하는 방식이었다.</p>
<p>보건복지부는 2025년 기준 금액으로 사례를 하나 들었다. 부모 2명과 자녀 1명 모두 소득·재산이 없는 3인 가구라면 현재는 160만 8,113원이 부모 중 한 명에게 전부 지급된다. 모의적용 가구에서는 부모에게 2인 가구 급여 125만 8,451원, 자녀에게 1인 가구 급여 76만 5,444원이 따로 지급된다. 합계는 202만 3,895원으로 41만 5,782원 늘어난다.</p>
<p>복지부가 이 사업을 시작하며 든 사례 두 개는 제도의 성격을 잘 보여 준다. 자립을 위해 직장을 찾아 외지로 나갔으나 부모가 생계급여를 모두 지출하고 자녀에게 생활비를 송금하지 않아 생계와 구직 활동에 어려움을 겪은 청년이 첫 번째다. 부모와의 갈등으로 분가한 뒤 암 수술로 일하기 어려워 노숙자 쉼터를 전전했지만, 부모와의 단절을 증명하기 어려워(경찰 신고 등을 요구) 수급자로 인정받지 못한 사례가 두 번째다. 같은 보도자료에는 다른 지자체로 이사한 뒤 별도 가구로 인정받아 수급자로 선정된 사례도 함께 실렸다. 같은 처지가 창구에 따라 갈렸다는 뜻이다.</p>
<h2>아직 비어 있는 다섯 칸</h2>
<p>예산은 확정됐지만 사업의 모양은 아직 공개되지 않았다. 첫 번째 빈칸은 시행 월과 대상 나이다. 예산 자료에는 '2027년'만 적혀 있고, 모의적용의 기준은 19세 이상 30세 미만(19~29세) 미혼 자녀였다. 2027년 본사업이 같은 나이 기준을 쓰는지는 사업안내가 나와야 정해진다.</p>
<p>두 번째는 지급 산식이다. 자녀를 1인 가구로 떼어 계산하는지, 가구 급여에서 본인 몫을 나눠 주는지가 공개되지 않았다. 앞서 계산한 월 479,550원이나 예산 단가 48만 3,655원은 어느 쪽도 확정된 지급액이 아니다. 세 번째는 신청 방식이다. 모의적용에서는 자녀 본인이 신청했다. 본사업에서도 온라인 접수(복지로)가 열리는지, 주민센터 방문이 필요한지, 어떤 서류를 내야 하는지가 아직 없다.</p>
<p>네 번째는 다른 급여다. 생계급여가 분리될 때 의료급여, 주거급여, 교육급여도 함께 분리되는지가 예산 자료에 적혀 있지 않다. 다섯 번째는 부모 가구의 급여 변동이다. 자녀가 빠지면 부모 가구는 2인 기준으로 바뀐다. 뺄 때 부모에게 얼마가 줄어드는지가 사전에 안내되는지, 줄어든 사실을 모른 채 지내다 다음 달 고지서를 보고 알게 되는지가 이 제도가 창구에서 작동하는 방식을 가른다.</p>
<h2>2027년 1월에 함께 나와야 할 다섯 가지</h2>
<p><b>① 사업안내를 서둘러 공개한다.</b> 예산은 1월 1일부터 집행된다. 시행 월, 연령 기준, 거주 요건(전입신고·본인 명의 임대차계약 여부), 지급 산식, 신청 창구와 서류를 1월 안에 공고해야 청년이 자기 해당 여부를 그달 안에 확인할 수 있다. 작년 9월 모의적용처럼 자녀 본인이 신청하는 구조라면 신청서와 온라인 접수부터 열어야 한다.</p>
<p><b>② 4,335명이라는 숫자의 계산을 공개한다.</b> 20대 수급 청년 14만여 명 가운데 어떤 조건으로 4,335명이 나왔는지, 연차별로 몇 명까지 넓힐 계획인지가 예산 자료에 없다. 대상 추계와 연도별 확대 계획을 국회 예산 심의 답변에만 두지 말고 사업안내에 적어야 한다.</p>
<p><b>③ 별도가구 인정 기준을 지침에 명문화한다.</b> 시행령 제2조제2항제7호의 “시장·군수·구청장이 확인한 사람”은 그대로 남는다. 부모 비수급 가구에서 부모와 단절된 청년은 이 조항으로만 들어올 수 있는데, 지금은 담당자마다 요구 서류가 다르고 경찰 신고까지 요구한 사례가 있었다. 인정 사유와 증빙 수준을 표준 지침에 예시로 적고, 한 번 판단이 갈렸던 사례를 공개하면 같은 사연이 창구를 탄 결과가 달라지지 않는다.</p>
<p><b>④ 부모 동의 없이 청년 본인이 신청하게 한다.</b> 주거급여 분리지급은 전입신고와 본인 명의 임대차계약, 임차료 입금 내역으로 분리 거주를 확인한다. 생계급여 분리 지급도 같은 수준의 증빙이면 충분하다. 부모 주소지가 아닌 청년의 거주지 주민센터에서도 접수할 수 있게 하고, 복지로에서도 신청할 수 있게 해야 연락이 끊긴 가족 사이에서도 신청이 막히지 않는다.</p>
<p><b>⑤ 지급 뒤의 기록을 남긴다.</b> 분리 지급한 뒤 청년의 계좌에 들어갔는지, 6개월·12개월 뒤에도 수급 상태가 이어지는지, 부모 가구 급여가 얼마 줄었는지를 분기별로 집계해 공표하면, 예산 210억 원이 실제로 누구에게 닿았는지 확인할 수 있다. 지급 건수만 세면 4,335은 채워도 생활비가 끊기는 사람은 그대로 남는다.</p>
<h2>전입신고 한 장의 무게</h2>
<p>지금도 길은 하나 있다. 시행령 제2조제2항제7호다. 문제는 그 길이 담당자의 책상 위에 있다는 것이다. 복지부가 2025년에 직접 적은 대로 인정 여부는 담당자마다 다르고, 같은 사연이 어느 곳에서는 수급자로 인정되고 어느 곳에서는 노숙자 쉼터까지 가야 했다. 2027년 예산 210억 원은 4,335명분의 현금이기 전에, 부모와 따로 산다는 사실을 무엇으로 확인할지 정하는 첫 기준이다.</p>
<p>30세가 되면 시행령이 알아서 가구를 갈라 준다. 문제는 그 생일 전까지다. 부모와 따로 살아도 같은 가구로 묶여 있는 동안, 청년이 자기 이름으로 받는 생계급여는 0원이다. 2027년 예산은 그 0원 가운데 4,335명분을 바꾼다. 나머지 13만여 명에게는 아직 아무것도 정해진 것이 없다.</p>
<p>질문 하나 남긴다. 같은 도시에 살지 않는다는 사실은 전입신고 한 장으로 증명되는데, 그 한 장을 가구 분리로 인정하는 기준은 왜 아직 담당자의 책상 위에 있는가.</p>`,
  },
];
export const TOPICS = {
  k: [["법률산업", "법률산업의 AI 전환", "문서와 절차가 많은 업무에서 무엇을 먼저 바꿔야 하는가."], ["에이전트", "AI 에이전트의 업무 적용과 한계", "에이전트에게 맡길 일과 맡기면 안 되는 일의 경계."], ["프로세스", "AI 도입 이전의 프로세스 혁신", "도구보다 먼저 정리해야 하는 업무 구조."], ["데이터", "부동산·공공데이터의 실무 활용", "공개 데이터를 실제 업무 판단에 쓰는 방법."], ["거버넌스", "AI 시스템의 검증·승인·책임 구조", "AI가 한 일을 누가, 어떻게 확인하는가."]],
  e: [["Legal", "AI transformation in the legal sector", "What to change first in document- and procedure-heavy work."], ["Agents", "AI agents at work: uses and limits", "Where to draw the line on what agents should and should not do."], ["Process", "Process innovation before AI", "The work structure to sort out before choosing tools."], ["Data", "Real estate and public data in practice", "Using open data for real operational decisions."], ["Governance", "Verification, approval and accountability for AI", "Who checks what AI has done, and how."]],
};
