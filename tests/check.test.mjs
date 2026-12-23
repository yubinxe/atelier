import { test } from "node:test";
import assert from "node:assert/strict";
import * as M from "../public/assets/check-model.js";

test("점수·단계·약한 축", () => {
  assert.deepEqual(M.score(Array(8).fill(2)).total, 100);
  assert.deepEqual(M.score(Array(8).fill(0)).total, 0);
  const r = M.score([2, 2, 0, 0, 1, 1, 2, 0]);
  assert.equal(r.total, 50);
  assert.deepEqual(r.axes, { map: 100, data: 0, gate: 50, run: 50 });
  assert.deepEqual(M.weakest(r.axes, 2), ["data", "gate"]);
  assert.equal(M.tier(0).name, "흩어진 일");
  assert.equal(M.tier(50).name, "이어지는 중");
  assert.equal(M.tier(65).name, "꽂을 자리 있음");
  assert.equal(M.tier(100, "en").name, "Operating");
});

test("공유 링크 왕복과 잘못된 값 거르기", () => {
  const h = "#" + M.encode([2, 1, 0, 2, 1, 0, 2, 2], { ind: "law", size: "s2" });
  assert.deepEqual(M.decode(h), { answers: [2, 1, 0, 2, 1, 0, 2, 2], ctx: { ind: "law", size: "s2" } });
  assert.equal(M.decode("#a=9999"), null);
  assert.deepEqual(M.decode("#a=00000000&i=<x>&s=s9").ctx, { ind: "", size: "" });
});

test("상담 요약과 문구 짝 맞춤", () => {
  const s = M.summary([0, 0, 2, 2, 1, 1, 0, 1], { ind: "re", size: "s1" });
  assert.match(s, /\[AX 준비도 자가 점검\] \d+점 · .+ · 부동산 · 1–9명/);
  assert.ok(s.length <= 600);
  for (const l of ["ko", "en"]) {
    assert.equal(M.T[l].qs.length, M.N_Q);
    assert.deepEqual(M.T[l].qs.map((q) => q.axis), ["map", "map", "data", "data", "gate", "gate", "run", "run"]);
    for (const a of M.AXES) assert.equal(M.T[l].acts[a].length, 3);
  }
  const c = M.curves(0), d = M.curves(100);
  assert.ok(c.end > d.end);
});

test("만점이면 막히는 곳을 지어내지 않는다", () => {
  const full = Array(8).fill(2);
  assert.deepEqual(M.weakest(M.score(full).axes), []);
  for (const l of ["ko", "en"]) { assert.equal(M.T[l].acts.keep.length, 3); assert.doesNotMatch(M.summary(full, {}, l), /undefined/); }
});
