// Atelier AX · 홈 영화 — 순수 로직(브라우저·Node 공용): 시계와 장면. 이야기 속 시각이며 실제 업무 기록이 아니다.
export const GATE_P = 0.8, LAST_P = 0.985;

// [필름 위치, 요일(0=일 … 5=금), 분] — 폭풍에서 새벽까지 달리고, 멈추고, 금요일 오후로 되감긴다
const D = 1440;
const SUN = 2 * D, KEYS = [[0, SUN + 1427], [0.2, SUN + 1431], [0.33, SUN + 1438], [0.445, SUN + D + 192], [0.565, SUN + D + 192], [0.66, 1020], [0.8, 1024], [0.872, 1024]];
const DAYS = { ko: ["금", "토", "일", "월"], en: ["FRI", "SAT", "SUN", "MON"] };
const fmt = (m, lang) => { const d = Math.floor(m / D), r = Math.floor(m % D); return `${DAYS[lang][Math.min(3, d)]} ${String(Math.floor(r / 60)).padStart(2, "0")}:${String(r % 60).padStart(2, "0")}`; };

export function clockAt(p, ok, lang = "ko") {
  if (p > 0.872) {
    if (!ok) return fmt(SUN + 1427, lang); // 승인이 없으면 다시 일요일 밤
    const t = Math.min(1, Math.max(0, (p - 0.915) / 0.05)); return fmt(1025 + (3 * D + 540 - 1025) * t * t * (3 - 2 * t), lang);
  }
  let i = 0; while (i < KEYS.length - 2 && p > KEYS[i + 1][0]) i++;
  const [a, x] = KEYS[i], [b, y] = KEYS[i + 1], t = Math.min(1, Math.max(0, (p - a) / (b - a))), e = i === 2 ? t * t : i === 4 ? t * t * (3 - 2 * t) : t;
  return fmt(x + (y - x) * e, lang);
}
export const sceneAt = (p) => (p < 0.145 ? 1 : p < 0.33 ? 2 : p < 0.445 ? 3 : p < 0.565 ? 4 : p < 0.715 ? 5 : p < 0.872 ? 6 : 7);
export function stamp(d, lang = "ko") { const t = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; return lang === "ko" ? `승인 · 당신 · ${t}` : `Approved · you · ${t}`; }
