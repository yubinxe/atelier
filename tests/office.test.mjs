import { test } from "node:test";
import assert from "node:assert/strict";
import * as O from "../public/office/model.js";

test("템플릿: 8개 부서, 시연판은 일부 완료, 내 업무판은 비어 있음", () => {
  const d = O.template(); const m = O.template({ demo: false });
  assert.equal(d.depts.length, 8);
  assert.ok(O.stats(d).done > 0);
  assert.equal(O.stats(m).done, 0);
  assert.equal(m.mode, "mine");
  assert.equal(O.blank().depts.every((x) => x.tasks.length === 0), true);
});

test("지시문 라우팅과 월 읽기", () => {
  const s = O.template({ demo: false });
  assert.equal(O.route("AI바우처 공급기업 신청", s), "grant");
  assert.equal(O.route("링크드인 홍보 글", s), "pr");
  assert.equal(O.route("협회 회원사 상담 잡기", s), "sales");
  assert.equal(O.route("알 수 없는 일", s), "plan");
  assert.equal(O.monthOf("3월까지 정리", 1), 3);
  assert.equal(O.monthOf("이번 주", 7), 7);
  const r = O.command(s, "4월까지 뉴스레터 창간", 1000, 1);
  assert.equal(r.deptId, "content");
  assert.equal(r.task.m, 4);
  assert.equal(r.task.t, "뉴스레터 창간");
  assert.match(s.log[0].text, /김유빈 AI → 콘텐츠 AI/);
});

test("체크·보고·승인 흐름", () => {
  const s = O.template({ demo: false }); const d = s.depts[0];
  O.toggle(s, d.id, d.tasks[0].id);
  assert.equal(d.tasks[0].done, true);
  assert.equal(O.pct(d), Math.round(100 / d.tasks.length));
  const r = O.report(s, d.id, "예산안 초안 정리");
  assert.equal(O.stats(s).waiting, 1);
  O.decide(s, r.id, "ok");
  assert.equal(O.stats(s).waiting, 0);
  assert.equal(O.decide(s, r.id, "maybe"), null);
  assert.equal(O.report(s, d.id, "   "), null);
});

test("우선순위·주간 보고·월별 집계", () => {
  const s = O.template({ demo: false });
  const p = O.priorities(s, 3, 5);
  assert.equal(p.length, 5);
  assert.ok(p[0].late);
  assert.ok(p.every((x, i) => i === 0 || p[i - 1].m <= x.m));
  const w = O.weekly(s, Date.now(), 3);
  assert.match(w, /김유빈 AI 주간 보고/);
  assert.match(w, /다음 우선순위/);
  const ms = O.months(s);
  assert.equal(ms.length, 12);
  assert.equal(ms.reduce((a, b) => a + b.total, 0), O.stats(s).total);
});

test("시연 단계와 가져오기 검증", () => {
  const s = O.template(); let i = 0; const rng = () => [0.1, 0.9, 0.5][i++ % 3];
  const a = O.demoStep(s, rng);
  assert.ok(["check", "report"].includes(a.type));
  const done = O.template(); done.depts.forEach((d) => d.tasks.forEach((t) => (t.done = true)));
  assert.equal(O.demoStep(done).type, "reset");
  assert.equal(O.sanitize({}), null);
  const x = O.sanitize({ depts: [{ id: "a b!", name: "<b>x</b>", color: "red", tasks: [{ t: "일", m: 99 }] }], inbox: [{ dept: "nope" }] });
  assert.equal(x.depts[0].id, "ab");
  assert.equal(x.depts[0].color, "#7C93E8");
  assert.equal(x.depts[0].tasks[0].m, 12);
  assert.equal(x.inbox.length, 0);
});
