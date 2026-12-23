import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { clockAt, sceneAt, stamp, GATE_P } from "../public/assets/film-model.js";

test("영화 시계: 일요일 밤 → 새벽 3시 12분에 멈춤 → 금요일 오후로 되감김 → 월요일 9시", () => {
  assert.equal(clockAt(0, false), "일 23:47");
  assert.equal(clockAt(0.45, false), "월 03:12");
  assert.equal(clockAt(0.56, false), "월 03:12");
  assert.equal(clockAt(0.66, false), "금 17:00");
  assert.equal(clockAt(GATE_P, false), "금 17:04");
  assert.equal(clockAt(1, true), "월 09:00");
  assert.equal(clockAt(1, false), "일 23:47"); // 승인하지 않으면 제자리
  assert.equal(clockAt(1, true, "en"), "MON 09:00");
  for (let p = 0; p <= 1; p += 0.003) for (const ok of [true, false]) assert.match(clockAt(p, ok), /^[금토일월] [0-2]\d:[0-5]\d$/);
});

test("영화 장면 순서와 승인 표시", () => {
  let prev = 0; for (let p = 0; p <= 1; p += 0.01) { const s = sceneAt(p); assert.ok(s >= prev && s <= prev + 1); prev = s; }
  assert.equal(prev, 7);
  assert.equal(stamp(new Date(2026, 0, 1, 9, 5)), "승인 · 당신 · 09:05");
});

test("영화 자막: 승인/미승인 결말이 모두 있고, 가상 장면임을 밝힌다", () => {
  for (const f of ["public/index.html", "public/en/index.html"]) {
    const h = readFileSync(f, "utf8");
    assert.ok(h.includes('data-when="yes"') && h.includes('data-when="no"') && h.includes("data-approve"), f);
    assert.equal((h.match(/class="sc[ "]/g) || []).length, 7, f);
  }
  assert.match(readFileSync("public/index.html", "utf8"), /가상의 장면/);
});
