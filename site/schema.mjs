// schema.org 구조화 데이터 — 검색엔진·AI 검색이 '아뜰리에 AX(조직)'와 '김유빈(대표)'을 같은 실체로 읽게 한다.
// build.mjs 에서 분리한 이유: 페이지 생성 로직과 분리해 충돌 없이 관리하고, sameAs 목록을 한 곳에서 고치기 위해서.
import { ORG } from "./content.mjs";

const path = (lang, p) => (lang === "en" ? "/en" : "") + (p ? `/${p}/` : "/");

// sameAs 에는 실제로 운영 중인 계정만 넣는다(없는 계정을 넣으면 실체 연결이 끊긴다).
export const PERSON = {
  nameKo: "김유빈", nameEn: "Yubin Kim", altName: "Ethan Kim",
  sameAs: [
    "https://github.com/yubinxe",
    "https://x.com/yubinkiim",
    "https://blog.naver.com/yubinxe",
    "https://yubinxe.tistory.com",
    "https://yubinxe.github.io/Portfolio/",
  ],
};
export const ID = { org: ORG.url + "/#org", person: ORG.url + "/#founder", site: ORG.url + "/#website" };
const personUrl = (lang) => ORG.url + path(lang, "about");

export function ldJson(lang, page, extra = []) {
  const ko = lang === "ko";
  const org = {
    "@type": "ProfessionalService", "@id": ID.org, name: ORG.nameEn, alternateName: ORG.nameKo, url: ORG.url,
    logo: ORG.url + "/assets/mark.svg", image: ORG.url + "/assets/og.png",
    description: ko
      ? "기업의 업무를 진단하고 AI와 자동화를 결합해 실제로 운영할 수 있는 시스템으로 구현하는 서울의 독립 AX 컨설팅 스튜디오."
      : "An independent AX consulting studio in Seoul that diagnoses how work is done and turns it into systems that run, combining AI and automation.",
    foundingDate: String(ORG.founded), founder: { "@id": ID.person },
    address: { "@type": "PostalAddress", addressLocality: "Seoul", addressCountry: "KR" },
    areaServed: "KR", knowsLanguage: ["ko", "en"],
    knowsAbout: ["AI transformation", "Process innovation", "Workflow automation", "AI software development", "AI governance"],
    sameAs: PERSON.sameAs,
  };
  const person = {
    "@type": "Person", "@id": ID.person, name: PERSON.nameKo, alternateName: [PERSON.nameEn, PERSON.altName],
    jobTitle: ko ? "대표" : "Founder", worksFor: { "@id": ID.org },
    url: personUrl(lang),
    description: ko
      ? "아뜰리에 AX 대표. 업무 진단부터 설계·개발·운영 인수인계까지 직접 수행하며, 법무법인 실무 경험을 바탕으로 법률·부동산·공공 업무의 AI 전환을 다룹니다."
      : "Founder of Atelier AX, handling diagnosis, design, engineering and operational hand-over personally, with a background in legal practice and a focus on AI transformation in legal, real-estate and public-sector work.",
    knowsAbout: ["AI transformation", "Process innovation", "Workflow automation", "AI governance", "Public data"],
    sameAs: PERSON.sameAs,
  };
  const site = { "@type": "WebSite", "@id": ID.site, url: ORG.url, name: ORG.nameKo, inLanguage: ["ko", "en"], publisher: { "@id": ID.org } };
  // Person 은 이름이 실제로 보이는 지면(홈·회사 소개)에만 넣는다. 다른 페이지는 @id 로 참조만 한다.
  const graph = page === "" || page === "about" ? [org, person, site] : [org, site];
  if (page === "about") graph.push({
    "@type": "ProfilePage", "@id": ORG.url + path(lang, page) + "#page", url: ORG.url + path(lang, page),
    mainEntity: { "@id": ID.person }, isPartOf: { "@id": ID.site }, inLanguage: lang,
  });
  if (page) graph.push({
    "@type": "BreadcrumbList", "@id": ORG.url + path(lang, page) + "#crumb",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: ko ? ORG.nameKo : ORG.nameEn, item: ORG.url + path(lang, "") },
      { "@type": "ListItem", position: 2, name: page, item: ORG.url + path(lang, page) },
    ],
  });
  graph.push(...extra);
  return `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph })}</script>`;
}

// 인사이트 글 한 편 — 글 자체를 지목하는 BlogPosting.
// author·publisher 를 @id 참조만 두면 같은 문서 안에 정의가 없을 때 풀리지 않으므로, 글 페이지 안에서 이름·url 을 함께 적는다.
export function articleLd(p) {
  const url = ORG.url + path(p.lang, "insights/" + p.slug);
  return {
    "@type": "BlogPosting", "@id": url + "#article",
    headline: p.title, alternativeHeadline: p.subtitle,
    description: p.summary.slice(0, 150),
    datePublished: p.date, dateModified: p.date,
    inLanguage: p.lang, articleSection: p.topic, keywords: [p.topic, "AX", "AI 전환"],
    url, mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: [ORG.url + "/assets/og.png"],
    author: {
      "@type": "Person", "@id": ID.person, name: PERSON.nameKo,
      alternateName: [PERSON.nameEn, PERSON.altName], url: personUrl(p.lang),
    },
    publisher: {
      "@type": "ProfessionalService", "@id": ID.org, name: ORG.nameEn, alternateName: ORG.nameKo, url: ORG.url,
      logo: { "@type": "ImageObject", url: ORG.url + "/assets/mark.svg" },
    },
    isPartOf: { "@id": ID.site },
  };
}

// 인사이트 목록 — 어떤 글이 이 블로그에 실렸는지 한 번에 알린다(글 목록 페이지에만 붙는다).
export function blogLd(lang, posts) {
  const url = ORG.url + path(lang, "insights");
  return {
    "@type": "Blog", "@id": url + "#blog", url,
    name: lang === "ko" ? ORG.nameKo + " 인사이트" : ORG.nameEn + " Insights",
    inLanguage: lang, publisher: { "@id": ID.org }, isPartOf: { "@id": ID.site },
    blogPost: posts.map((p) => ({ "@type": "BlogPosting", "@id": ORG.url + path(p.lang, "insights/" + p.slug) + "#article", headline: p.title, datePublished: p.date })),
  };
}
