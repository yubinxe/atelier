// Atelier AX · 홈 영화 「일요일 밤의 불빛」 — 스크롤이 필름이다. 한 대의 카메라가 도시 → 창 → 책상 → 서류 폭풍 → 길 → 문 → 아침을 지난다.
// 화면 글·시계·승인은 public/assets/film-ui.js. 묶기: `npm run build:film` → public/assets/film.bundle.js
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Group, Mesh, InstancedMesh, Object3D, Vector3, CanvasTexture, SRGBColorSpace, ACESFilmicToneMapping,
  BoxGeometry, PlaneGeometry, SphereGeometry, CapsuleGeometry, CylinderGeometry, TubeGeometry, ShapeGeometry, ExtrudeGeometry, Shape, Path, CatmullRomCurve3,
  BufferGeometry, BufferAttribute, InstancedBufferAttribute, Points, Sprite, SpriteMaterial,
  ShaderMaterial, MeshStandardMaterial, MeshBasicMaterial, PointLight, AmbientLight, AdditiveBlending, BackSide, DoubleSide,
} from "three";

const rng = (s) => () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const OUT = "\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n";

// 카메라: [p, 위치 xyz, 바라보는 곳 xyz, 기울기]
const GATE_Z = -70;
const CAM = [
  [0.00, 44, 20, 168, 0, 6, 0, 0], [0.07, 34, 15, 128, 0, 4, 0, 0], [0.14, 9, 4, 44, 0, 0.6, 0, 0], [0.19, 1.2, 0.5, 9, 0, -0.1, -4, 0],
  [0.235, 0.9, 0.35, -0.9, 0.1, -0.45, -5.6, 0], [0.30, 0.95, 0.12, -2.7, 0.05, -0.4, -5.7, 0.015], [0.345, 0.55, 0.05, -3.7, 0, -0.3, -6, 0],
  [0.39, 0, 0.9, -8.5, 0, 0, -26, -0.08], [0.45, 0.6, 0.2, -17, -0.5, 0.4, -34, 0.22], [0.50, 4.2, 0.9, -21, -1.5, 0.2, -36, 0.06],
  [0.565, 8.2, 2.6, -24.5, -1, -0.4, -40, 0], [0.64, 9.5, 5.4, -27, -0.4, -1.4, -50, 0], [0.70, 2.4, 3.4, -38, 0, -0.4, -66, 0],
  [0.755, 0, 0.9, -49, 0, 1.1, -70, 0], [0.83, 0, 0.9, -52, 0, 1.2, -70, 0], [0.872, 0, 1.2, -66, 0, 1.4, -80, 0],
];
const DAWN = [[0.872, 0.6, 0.6, 15, 0, 0.6, 0, 0], [0.91, 5, 3, 42, 0, 2, 0, 0], [0.955, 26, 15, 112, 0, 7, 0, 0], [1.0, 46, 27, 190, -4, 13, 0, 0]];

// 시간 간격이 다른 키 사이를 멈칫거리지 않게 잇는다(에르미트)
function track(K) {
  const n = K.length, m = K.map((k, i) => k.map((v, c) => { if (!c) return 0; const a = K[Math.max(0, i - 1)], b = K[Math.min(n - 1, i + 1)]; return (b[c] - a[c]) / (b[0] - a[0] || 1); }));
  return (p, out) => {
    let i = 0; while (i < n - 2 && p > K[i + 1][0]) i++;
    const h = K[i + 1][0] - K[i][0], t = clamp((p - K[i][0]) / h), t2 = t * t, t3 = t2 * t;
    for (let c = 1; c < 8; c++) out[c - 1] = (2 * t3 - 3 * t2 + 1) * K[i][c] + (t3 - 2 * t2 + t) * h * m[i][c] + (-2 * t3 + 3 * t2) * K[i + 1][c] + (t3 - t2) * h * m[i + 1][c];
    return out;
  };
}

function tex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t;
}
const FONT = '"Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif';

// 서류 네 종류: 엑셀 취합본 · 재요청 메일 · 빨간 줄이 그어진 최종본 · 정리된 보고서
function paperAtlas(ko) {
  const W = 512, H = 724, r = rng(7);
  return tex(W * 4, H, (g) => {
    const base = (i, c) => { g.fillStyle = c; g.fillRect(i * W, 0, W, H); };
    const txt = (s, x, y, size, col, wt = 700) => { g.fillStyle = col; g.font = `${wt} ${size}px ${FONT}`; g.fillText(s, x, y); };
    const table = (x0, y0, cols, rows, col) => { g.strokeStyle = col; g.lineWidth = 2; const cw = 416 / cols; for (let i = 0; i <= rows; i++) { g.beginPath(); g.moveTo(x0, y0 + i * 32); g.lineTo(x0 + 416, y0 + i * 32); g.stroke(); } for (let i = 0; i <= cols; i++) { g.beginPath(); g.moveTo(x0 + i * cw, y0); g.lineTo(x0 + i * cw, y0 + rows * 32); g.stroke(); }
      for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) { g.fillStyle = "#59627a"; const w = 18 + r() * (cw - 34); g.fillRect(x0 + j * cw + 8, y0 + i * 32 + 12, w, 8); } };
    const lines = (x0, y0, n, col) => { for (let i = 0; i < n; i++) { g.fillStyle = col; g.fillRect(x0, y0 + i * 30, 260 + r() * 156, 9); } };
    base(0, "#f3f1ea"); txt(ko ? "지점별 취합" : "Branch data", 48, 92, 44, "#1b2338"); txt(ko ? "4지점_수정_재송부.xlsx" : "branch4_fixed_resend.xlsx", 48, 132, 24, "#7a8193", 500); table(48, 172, 5, 15, "#b9bfcc");
    let x = W; base(1, "#f6f4ee"); txt("RE: RE: FW:", x + 48, 96, 46, "#1b2338"); txt(ko ? "자료 다시 부탁드립니다" : "Please resend the file", x + 48, 142, 30, "#1b2338", 600); lines(x + 48, 196, 5, "#b6bccb"); g.fillStyle = "#d7dbe5"; g.fillRect(x + 48, 372, 416, 2); lines(x + 48, 402, 8, "#c9ceda");
    x = 2 * W; base(2, "#f4f0e8"); txt(ko ? "주간보고" : "Weekly", x + 48, 92, 44, "#1b2338"); txt(ko ? "최종_진짜최종(2)" : "final_REALfinal(2)", x + 48, 142, 36, "#b3392c"); table(x + 48, 186, 4, 9, "#b9bfcc"); lines(x + 48, 504, 5, "#b6bccb");
    g.strokeStyle = "#c8402f"; g.lineWidth = 7; g.beginPath(); g.ellipse(x + 330, 300, 104, 44, -0.12, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x + 52, 556); g.lineTo(x + 420, 540); g.stroke(); txt("?", x + 420, 270, 70, "#c8402f");
    x = 3 * W; base(3, "#ffffff"); g.fillStyle = "#2b59e0"; g.fillRect(x + 48, 52, 56, 8); txt(ko ? "주간 보고" : "Weekly report", x + 48, 124, 54, "#0e1626"); txt(ko ? "여섯 지점 · 한 장" : "Six branches · one page", x + 48, 166, 26, "#5b6b8c", 500);
    [0.55, 0.8, 0.42, 0.92, 0.66, 0.74].forEach((v, i) => { g.fillStyle = "#e8ecf5"; g.fillRect(x + 48 + i * 71, 220, 48, 170); g.fillStyle = i === 3 ? "#2b59e0" : "#9fb3e6"; g.fillRect(x + 48 + i * 71, 390 - 170 * v, 48, 170 * v); }); lines(x + 48, 446, 7, "#ccd2de");
  });
}
function screenTex(ko) {
  return tex(1024, 640, (g, w, h) => {
    const r = rng(3); g.fillStyle = "#e9eef6"; g.fillRect(0, 0, w, h); g.fillStyle = "#1e6b45"; g.fillRect(0, 0, w, 54); g.fillStyle = "#fff"; g.font = `600 26px ${FONT}`; g.fillText(ko ? "주간보고_취합_최종2.xlsx" : "weekly_merge_final2.xlsx", 26, 36);
    g.strokeStyle = "#c3cbd9"; for (let y = 54; y < h; y += 34) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } for (let x = 0; x < w; x += 128) { g.beginPath(); g.moveTo(x, 54); g.lineTo(x, h); g.stroke(); }
    g.font = `500 20px ${FONT}`; for (let y = 78; y < h; y += 34) for (let x = 0; x < w; x += 128) if (r() > 0.25) { const bad = r() > 0.93; if (bad) { g.fillStyle = "#ffd9d2"; g.fillRect(x + 1, y - 23, 126, 32); } g.fillStyle = bad ? "#c8402f" : "#3a4660"; g.fillText(bad ? "#REF!" : String(Math.floor(r() * 90000) + 1000), x + 12, y); }
  });
}
const glowTex = () => tex(256, 256, (g) => { const a = g.createRadialGradient(128, 128, 0, 128, 128, 128); a.addColorStop(0, "rgba(255,255,255,1)"); a.addColorStop(0.18, "rgba(255,255,255,.45)"); a.addColorStop(0.5, "rgba(255,255,255,.1)"); a.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = a; g.fillRect(0, 0, 256, 256); });

export function mountFilm(canvas, { lang = "ko", small = false } = {}) {
  const ko = lang === "ko", R = rng(20261223);
  const renderer = new WebGLRenderer({ canvas, antialias: !small, powerPreference: "high-performance", preserveDrawingBuffer: false });
  renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05; renderer.setClearColor(0x02040a, 1);
  const scene = new Scene(), cam = new PerspectiveCamera(38, 1, 0.08, 1400);
  const U = { uT: { value: 0 }, uDawn: { value: 0 }, uCam: { value: new Vector3() } };
  const glow = glowTex();

  /* ── 도시 ── */
  const city = new Group(); scene.add(city); let blind;
  const sky = new Mesh(new SphereGeometry(1000, 32, 24), new ShaderMaterial({ side: BackSide, depthWrite: false, uniforms: U,
    vertexShader: "varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: `uniform float uDawn,uT; varying vec3 d;
      float h(vec3 p){ return fract(sin(dot(p,vec3(12.98,78.2,37.7)))*43758.5); }
      void main(){ float y = d.y;
        vec3 n = mix(vec3(.050,.040,.075), vec3(.006,.011,.032), smoothstep(-.06,.34,y));
        n += vec3(.13,.065,.03) * exp(-abs(y+.02)*13.);
        vec3 c = floor(d*210.); float s = step(.9986, h(c)); n += s * vec3(.5,.55,.7) * smoothstep(.08,.4,y) * (.6+.4*sin(uT*1.4+h(c+3.)*40.));
        vec3 m = mix(vec3(1.05,.46,.20), vec3(.60,.33,.30), smoothstep(-.05,.12,y)); m = mix(m, vec3(.075,.125,.27), smoothstep(.03,.36,y));
        vec3 sd = normalize(vec3(-.335,.082,-1.)); float a = max(0., dot(d, sd)); m += vec3(1.6,1.05,.6)*pow(a,1600.)*6. + vec3(1.,.50,.20)*pow(a,70.)*.8 + vec3(.8,.32,.11)*pow(a,10.)*.34;
        gl_FragColor = vec4(mix(n,m,uDawn),1.); ${OUT} }` }));
  city.add(sky);
  const cityMat = new ShaderMaterial({ uniforms: { ...U, uWin: { value: 1 } },
    vertexShader: `attribute vec3 aDim; attribute float aSeed; varying vec3 vL,vN,vW; varying float vS;
      void main(){ vec4 q = vec4(position,1.);
      #ifdef USE_INSTANCING
        q = instanceMatrix * q;
      #endif
        q = modelMatrix * q; vL = position * aDim; vN = normal; vW = q.xyz; vS = aSeed; gl_Position = projectionMatrix * viewMatrix * q; }`,
    fragmentShader: `uniform float uDawn,uT,uWin; uniform vec3 uCam; varying vec3 vL,vN,vW; varying float vS;
      float h(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5453); }
      void main(){ vec3 n = normalize(vN); vec2 u = abs(n.x)>.5 ? vL.zy : vL.xy; float wall = 1.-step(.5,abs(n.y));
        vec2 g = (u+vec2(1.5,1.8))/vec2(3.,3.6), c = floor(g), f = fract(g);
        float w = smoothstep(.10,.13,f.x)*smoothstep(.90,.87,f.x)*smoothstep(.21,.24,f.y)*smoothstep(.81,.78,f.y)*wall;
        float dist = length(vW-uCam), hero = step(vS,0.);
        float on = (1.-hero) * step(.987, h(c+floor(vS*917.)));
        vec3 facN = vec3(.013,.016,.030)*(.6+.4*wall)*(.8+.2*step(.04,f.y)) + vec3(.018,.010,.006)*smoothstep(-20.,-90.,vW.y); facN += uWin*hero*vec3(.17,.085,.030)*exp(-length(vW)*.42)*step(abs(n.x),.5);
        float rf = h(c*1.7+floor(vS*917.)); vec3 glassN = mix(vec3(.007,.011,.024), vec3(.026,.032,.058), smoothstep(.2,.8,f.y)*(.35+.65*rf)); glassN += uWin*hero*vec3(.10,.055,.022)*exp(-length(vW-vec3(0.,0.,0.))*.30)*step(abs(n.x),.5);
        vec3 lit = mix(vec3(.75,.50,.26), vec3(.36,.50,.70), step(.6,h(c+7.3)))*.55;
        vec3 night = mix(facN, mix(glassN, lit, on), w);
        float sun = max(0., dot(n, normalize(vec3(-.42,.32,-.6)))), sideL = max(0., -n.x);
        vec3 day = mix(vec3(.085,.095,.135), vec3(.17,.155,.165), h(vec2(floor(vS*917.),2.))) + vec3(1.,.50,.22)*(sun*.34+sideL*.20) + vec3(.10,.07,.05)*(1.-wall);
        vec3 glassD = mix(vec3(.10,.13,.20), vec3(.36,.40,.52), smoothstep(.2,.8,f.y)*(.3+.7*h(c*1.7+floor(vS*917.)))) + vec3(1.,.55,.26)*sideL*.38;
        day = mix(day, glassD, w*.8);
        vec3 col = mix(night, day, uDawn);
        float fg = 1.-exp(-pow(dist*mix(.0032,.0026,uDawn),1.35)); float low = smoothstep(30.,-90.,vW.y);
        vec3 fc = mix(mix(vec3(.030,.028,.056), vec3(.105,.058,.040), low*.75), mix(vec3(.36,.235,.235), vec3(.80,.37,.16), low*.85), uDawn);
        gl_FragColor = vec4(mix(col, fc, clamp(fg+low*mix(.32,.26,uDawn),0.,1.)),1.); ${OUT} }` });
  const setAttr = (geo, n, dims, seeds, Cls = InstancedBufferAttribute) => { geo.setAttribute("aDim", new Cls(new Float32Array(dims), 3)); geo.setAttribute("aSeed", new Cls(new Float32Array(seeds), 1)); };
  {
    const N = small ? 260 : 460, geo = new BoxGeometry(1, 1, 1), im = new InstancedMesh(geo, cityMat, N), o = new Object3D(), dims = [], seeds = [];
    let i = 0, guard = 0;
    while (i < N && guard++ < 6000) {
      const x = (R() - 0.5) * 760, z = 130 - R() * 760; const w = 15 + R() * 21, d = 15 + R() * 21;
      if (Math.abs(x) < 36 && z > -34) continue; // 주인공 건물과 카메라 길은 비운다
      if (z > -10 && x > -30 && x < 40 + z * 0.42) continue;
      const far = clamp((60 - z) / 560), hgt = (34 + R() ** 2.4 * 128) * (z > 20 ? 0.62 : 1) + far * 34;
      o.position.set(Math.round(x / 6) * 6, -92 + hgt / 2, Math.round(z / 6) * 6); o.scale.set(w, hgt, d); o.updateMatrix(); im.setMatrixAt(i, o.matrix); dims.push(w, hgt, d); seeds.push(0.05 + R() * 0.95); i++;
    }
    im.count = i; while (seeds.length < N) { dims.push(1, 1, 1); seeds.push(0.5); }
    setAttr(geo, N, dims, seeds); im.frustumCulled = false; city.add(im);
  }
  { // 주인공 건물: 불 켜진 창 하나만 뚫린 벽
    const sh = new Shape([[-19.5, -92], [13.5, -92], [13.5, 27], [-19.5, 27]].map(([x, y]) => ({ x, y }))), hole = new Path(); const hx = 1.17, y0 = -1.02, y1 = 1.06;
    hole.moveTo(-hx, y0); hole.lineTo(-hx, y1); hole.lineTo(hx, y1); hole.lineTo(hx, y0); hole.closePath(); sh.holes.push(hole);
    const one = (geo) => { const n = geo.attributes.position.count; setAttr(geo, n, new Array(n * 3).fill(1), new Array(n).fill(-1), BufferAttribute); return new Mesh(geo, cityMat); };
    city.add(one(new ShapeGeometry(sh)));
    const g = new BoxGeometry(33, 119, 26), idx = [...g.index.array]; idx.splice(24, 6); g.setIndex(idx); g.translate(-3, -32.5, -13); city.add(one(g));
    blind = one(new PlaneGeometry(2.4, 2.1).translate(0, 0.02, 0.01)); blind.visible = false; city.add(blind);
    const cap = new BoxGeometry(12, 7, 10); cap.translate(-5, 30.5, -12); city.add(one(cap));
  }
  { // 멀리 흐르는 차들
    const N = small ? 220 : 520, p = new Float32Array(N * 3), a = new Float32Array(N * 2);
    for (let i = 0; i < N; i++) { const across = R() > 0.55, lane = Math.round((R() - 0.5) * 9) * 62 + 24, red = R() > 0.5; p.set(across ? [0, -90, lane - 180 + (red ? 5 : 0)] : [lane + (red ? 5 : 0), -90, 0], i * 3); a.set([(across ? 1 : 2) * (red ? -1 : 1), R()], i * 2); }
    const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(p, 3)); g.setAttribute("a", new BufferAttribute(a, 2));
    const m = new Points(g, new ShaderMaterial({ uniforms: { ...U, uPx: { value: 1 } }, transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: `attribute vec2 a; uniform float uT,uDawn; varying vec3 c; void main(){ vec3 q = position; float s = fract(a.y + sign(a.x)*uT*.012)*760.-380.; if (abs(a.x)<1.5) q.x += s; else q.z += s-200.;
        c = (a.x<0. ? vec3(1.,.16,.08) : vec3(1.,.78,.5))*(1.-uDawn*.85); vec4 v = modelViewMatrix*vec4(q,1.); gl_Position = projectionMatrix*v; gl_PointSize = clamp(620./-v.z,1.2,7.); }`,
      fragmentShader: `varying vec3 c; void main(){ float d = length(gl_PointCoord-.5); gl_FragColor = vec4(c*smoothstep(.5,.0,d)*.8,1.); ${OUT} }` }));
    m.frustumCulled = false; city.add(m);
  }
  const spr = (color, s, op = 1) => { const m = new Sprite(new SpriteMaterial({ map: glow, color, transparent: true, opacity: op, blending: AdditiveBlending, depthWrite: false })); m.scale.setScalar(s); return m; };
  const winGlow = spr(0xffb765, 26, 0.6); winGlow.position.set(0, 0, 1.2); winGlow.material.depthTest = false; winGlow.renderOrder = 5; city.add(winGlow);
  const beacons = [[-5, 35, -12], [92, 44, -130], [-120, 52, -170], [40, 70, -330]].map((q) => { const b = spr(0xff2a1a, 5, 0.8); b.position.set(...q); city.add(b); return b; });

  /* ── 사무실 ── */
  const room = new Group(); scene.add(room);
  const std = (c, r = 0.85, m = 0) => new MeshStandardMaterial({ color: c, roughness: r, metalness: m });
  const box = (w, h, d, mat, x, y, z, ry = 0) => { const m = new Mesh(new BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.rotation.y = ry; room.add(m); return m; };
  { const g = new BoxGeometry(7.4, 3.3, 8), idx = [...g.index.array]; idx.splice(24, 12); g.setIndex(idx); const m = new Mesh(g, new MeshStandardMaterial({ color: 0x4a4038, roughness: 0.95, side: BackSide })); m.position.set(0, 0.12, -4.25); room.add(m); }
  const backWall = new Mesh(new PlaneGeometry(7.4, 3.3), new MeshStandardMaterial({ color: 0x3d3530, roughness: 0.95, transparent: true })); backWall.position.set(0, 0.12, -7.6); room.add(backWall);
  const wood = std(0x5a4030, 0.55), dark = std(0x14161d, 0.6), cloth = std(0x232b40, 0.95), skin = std(0x9a6f57, 0.7), hair = std(0x0b0a0d, 1), sheet = std(0xe9e4d8, 0.9);
  box(3.3, 0.07, 1.35, wood, 0, -0.80, -5.55); [[-1.5, -5], [1.5, -5], [-1.5, -6.1], [1.5, -6.1]].forEach(([x, z]) => box(0.07, 0.72, 0.07, dark, x, -1.18, z));
  const screen = new Mesh(new PlaneGeometry(1.28, 0.78), new MeshBasicMaterial({ map: screenTex(ko), toneMapped: true })); screen.position.set(0, -0.26, -5.86); room.add(screen);
  box(1.36, 0.86, 0.05, dark, 0, -0.26, -5.9); box(0.1, 0.24, 0.08, dark, 0, -0.68, -5.94); box(0.46, 0.02, 0.28, dark, 0, -0.76, -5.9); box(0.82, 0.03, 0.26, dark, 0, -0.75, -5.32);
  // 쌓인 서류
  [[-1.18, -5.35, 34, 0.09], [1.12, -5.5, 22, -0.12], [1.3, -4.98, 9, 0.3], [-0.82, -5.02, 5, -0.2]].forEach(([x, z, n, r]) => { for (let i = 0; i < n; i++) box(0.42, 0.012, 0.58, sheet, x + (R() - 0.5) * 0.05, -0.757 + i * 0.0145, z + (R() - 0.5) * 0.05, r + (R() - 0.5) * 0.22); });
  { const m = new Mesh(new CylinderGeometry(0.055, 0.045, 0.13, 20), std(0xd8d2c6, 0.5)); m.position.set(0.62, -0.7, -5.2); room.add(m); }
  // 스탠드
  { const a = new Mesh(new CylinderGeometry(0.012, 0.012, 0.62, 8), dark); a.position.set(-1.45, -0.46, -5.95); room.add(a); const s = new Mesh(new CylinderGeometry(0.07, 0.17, 0.17, 24, 1, true), new MeshStandardMaterial({ color: 0x2b2f3a, side: DoubleSide, roughness: 0.5 })); s.position.set(-1.38, -0.12, -5.9); s.rotation.z = -0.25; room.add(s); }
  // 창틀
  [[0, 1.08, 2.46, 0.07], [0, -1.05, 2.46, 0.07]].forEach(([x, y, w, h]) => box(w, h, 0.16, dark, x, y, -0.06)); [-1.2, 1.2].forEach((x) => box(0.06, 2.1, 0.16, dark, x, 0, -0.06));
  // 사람 — 화면 빛을 등진 뒷모습
  const who = new Group(); who.position.set(-0.08, 0, -4.55); room.add(who);
  const part = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, s = [1, 1, 1]) => { const m = new Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.scale.set(...s); who.add(m); return m; };
  part(new CapsuleGeometry(0.21, 0.42, 8, 24), cloth, 0, -0.78, 0, -0.2, 0, 0, [1.12, 1, 0.78]); part(new CapsuleGeometry(0.105, 0.36, 8, 20), cloth, 0, -0.50, -0.07, 0, 0, Math.PI / 2, [1, 1, 0.95]);
  [-1, 1].forEach((k) => { part(new CapsuleGeometry(0.066, 0.26, 6, 16), cloth, k * 0.245, -0.63, -0.13, -0.62, 0, k * 0.10); part(new CapsuleGeometry(0.058, 0.32, 6, 16), cloth, k * 0.25, -0.75, -0.46, -1.45, 0, -k * 0.18); part(new SphereGeometry(0.052, 16, 12), skin, k * 0.2, -0.735, -0.68, 0, 0, 0, [1, 0.55, 1.4]); });
  part(new CylinderGeometry(0.058, 0.07, 0.15, 16), skin, 0, -0.36, -0.1, -0.3);
  const head = new Group(); head.position.set(0, -0.2, -0.14); head.rotation.x = -0.26; who.add(head);
  { const f = new Mesh(new SphereGeometry(0.12, 28, 22), skin); f.scale.set(0.88, 1.14, 1); head.add(f); const h = new Mesh(new SphereGeometry(0.133, 28, 22, 0, Math.PI * 2, 0, Math.PI * 0.62), hair); h.scale.set(0.95, 1.12, 1.06); h.position.set(0, 0.018, 0.022); h.rotation.x = 0.42; head.add(h); [-1, 1].forEach((k) => { const e = new Mesh(new SphereGeometry(0.026, 12, 10), skin); e.scale.set(0.5, 1.2, 0.9); e.position.set(k * 0.108, -0.01, 0.01); head.add(e); }); }
  { const c = new Mesh(new CapsuleGeometry(0.24, 0.3, 8, 24), std(0x10131b, 0.8)); c.scale.set(1, 1, 0.24); c.position.set(-0.08, -0.86, -4.3); room.add(c); const s = new Mesh(new CylinderGeometry(0.03, 0.03, 0.5, 10), dark); s.position.set(-0.08, -1.32, -4.45); room.add(s); }
  const lamp = new PointLight(0xffa552, 6, 12, 1.7); lamp.position.set(-1.25, -0.22, -5.72); const mon = new PointLight(0x9fc0ff, 2.6, 6, 1.8); mon.position.set(0, -0.2, -5.45); const ceil = new PointLight(0xffc489, 5, 14, 1.6); ceil.position.set(0.6, 1.3, -3.1); const amb = new AmbientLight(0x506090, 0.25);
  room.add(lamp, mon, ceil, amb);
  const lampG = spr(0xffa04a, 1.5, 0.6); lampG.position.set(-1.33, -0.24, -5.84); room.add(lampG); const monG = spr(0x7da6ff, 3.4, 0.22); monG.position.set(0, -0.2, -5.7); room.add(monG);

  /* ── 서류 ── */
  const N = small ? 460 : 1150;
  const PU = { ...U, uMap: { value: paperAtlas(ko) }, uGo: { value: 0 }, uStormT: { value: 0 }, uOrder: { value: 0 }, uFlow: { value: 0 }, uEnd: { value: GATE_Z + 0.6 }, uOpen: { value: 0 }, uCold: { value: 0 }, uLine: { value: 0 } };
  const LANE = `vec3 lane(float k, float z){ float m = 1.-smoothstep(-34.,-54.,z); float o = (k-2.5); return vec3(o*(.02+2.6*m), -1.5 + .55*m*sin(k*1.9) + .5*sin(z*.12+k*.4)*m, z); }`;
  {
    const g = new PlaneGeometry(0.84, 1.188, 6, 8), s = new Float32Array(N * 4), id = new Float32Array(N);
    for (let i = 0; i < N; i++) { s.set([R(), R(), R(), R()], i * 4); id[i] = i; }
    g.setAttribute("aS", new InstancedBufferAttribute(s, 4)); g.setAttribute("aI", new InstancedBufferAttribute(id, 1));
    var papers = new InstancedMesh(g, new ShaderMaterial({ side: DoubleSide, uniforms: PU, defines: { CNT: N.toFixed(1) },
      vertexShader: `attribute vec4 aS; attribute float aI; uniform float uGo,uStormT,uOrder,uFlow,uEnd,uT; varying vec2 vU; varying vec3 vN,vW; varying float vK,vO,vD; ${LANE}
        mat3 rot(vec3 a, float t){ float c=cos(t),s=sin(t),d=1.-c; return mat3(c+a.x*a.x*d,a.x*a.y*d+a.z*s,a.x*a.z*d-a.y*s, a.x*a.y*d-a.z*s,c+a.y*a.y*d,a.y*a.z*d+a.x*s, a.x*a.z*d+a.y*s,a.y*a.z*d-a.x*s,c+a.z*a.z*d); }
        void main(){ vU = uv; vK = aS.w; vec3 q = position; float cur = .10+.16*aS.x; q.z += cur*(q.x*q.x*1.6 + sin(q.y*2.4+aS.y*6.)*.35)*(1.-uOrder*.7);
          vec3 nl = normalize(vec3(-cur*3.2*q.x, -cur*.8*cos(q.y*2.4+aS.y*6.), 1.));
          float r = 2.1 + pow(aS.x,.75)*15., sp = 2.6/(1.+r*.20), an = aS.y*6.2832 + uStormT*sp, zc = -9.-aS.z*50.;
          vec3 st = vec3(cos(an)*r, sin(an)*r*.72 + sin(uStormT*.7+aS.w*20.)*.8, zc + sin(uStormT*.5+aS.y*9.)*2.);
          vec3 ax = normalize(aS.xyz-.5+vec3(.01)); mat3 M1 = rot(ax, uStormT*(1.1+aS.w*2.2)+aS.z*6.28);
          float go = smoothstep(aS.w*.62, aS.w*.62+.38, uGo); vec3 desk = vec3((aS.x-.5)*2.4, -.7+aS.y*.3, -5.5); st = mix(desk, st, go); st.y += sin(go*3.14159)*1.4;
          float k = mod(aI,6.), in1 = step(aI, 251.5), f = fract((floor(aI/6.)+fract(k*.3334+k/18.))/42.+uFlow); float z = mix(-17., uEnd, f); vec3 ln = lane(k,z); ln.y += .62 + .06*sin(uT*1.3+aI);
          mat3 M2 = rot(vec3(1.,0.,0.), -.20+.04*sin(aI)) * rot(vec3(0.,1.,0.), .10*sin(aI*1.7)) * rot(vec3(0.,0.,1.), .03*sin(aI*2.3));
          float o = smoothstep(aS.x*.5, aS.x*.5+.5, uOrder);
          float keep = mix(1., in1, o), sc = go*mix(1., keep, o)*mix(1., smoothstep(0.,.06,f)*smoothstep(1.,.985,f), o);
          mat3 M = o<.5 ? M1 : M2; float fold = 1.-.75*(1.-abs(o*2.-1.));
          vec3 w = mix(st, ln, o) + M*(q*sc*vec3(fold,1.,1.));
          vN = normalize(M*nl); vW = w; vO = o; vec4 v = viewMatrix*vec4(w,1.); vD = -v.z; gl_Position = projectionMatrix*v; }`,
      fragmentShader: `uniform sampler2D uMap; uniform float uCold,uOpen,uLine; varying vec2 vU; varying vec3 vN,vW; varying float vK,vO,vD;
        void main(){ if (vD < .55) discard; float done = step(vW.z,-47.)*step(.5,vO); float v = done>.5 ? 3. : floor(vK*2.999);
          bool fr = gl_FrontFacing; vec2 u = vec2(fr ? vU.x : 1.-vU.x, vU.y); vec3 t = texture2D(uMap, vec2((v+clamp(u.x,.004,.996))/4., u.y)).rgb; if (!fr) t = mix(vec3(.86,.84,.80), t, .16);
          vec3 n = normalize(vN)*(fr?1.:-1.); vec3 L = normalize(vec3(-.35,.75,.65)); float df = .5+.5*dot(n,L);
          vec3 warm = mix(vec3(1.05,.74,.50), vec3(.62,.76,1.05), max(uCold, vO*.8)); vec3 c = t*warm*(.10+.92*df*df);
          float gate = exp(-abs(vW.z+70.)*.10); c += t*vec3(1.,.66,.32)*gate*(.22+.75*uOpen); c *= mix(1., .80, vO);
          float scan = exp(-pow((vW.z+47.)*1.1,2.))*step(.5,vO); c += vec3(.25,.5,1.5)*scan*1.4;
          c *= exp(-pow(vD*.030,1.7)); gl_FragColor = vec4(c,1.); ${OUT} }` }), N);
    const o = new Object3D(); for (let i = 0; i < N; i++) papers.setMatrixAt(i, o.matrix); papers.frustumCulled = false; scene.add(papers);
  }

  /* ── 길: 여섯 줄기가 하나로 ── */
  const way = new Group(); scene.add(way);
  const laneP = (k, z) => { const t = clamp((-34 - z) / 20), m = 1 - t * t * (3 - 2 * t), o = k - 2.5; return new Vector3(o * (0.02 + 2.6 * m), -1.5 + 0.55 * m * Math.sin(k * 1.9) + 0.5 * Math.sin(z * 0.12 + k * 0.4) * m, z); };
  const lineMat = new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { ...PU },
    vertexShader: "varying vec2 vU; varying float vD; void main(){ vU = uv; vec4 v = modelViewMatrix*vec4(position,1.); vD=-v.z; gl_Position = projectionMatrix*v; }",
    fragmentShader: `uniform float uLine,uT,uOpen; varying vec2 vU; varying float vD; void main(){ float on = smoothstep(uLine, uLine-.02, vU.x); float headG = exp(-pow((vU.x-uLine)*42.,2.))*step(uLine,.995);
      float pulse = pow(.5+.5*sin(vU.x*60.-uT*3.2),12.); vec3 c = mix(vec3(.16,.36,1.), vec3(1.,.66,.26), smoothstep(.72,1.,vU.x))*(on*(.85+pulse*1.6)) + vec3(1.4,1.7,2.4)*headG*2.; gl_FragColor = vec4(c*exp(-vD*.018),1.); ${OUT} }` });
  for (let k = 0; k < 6; k++) { const pts = []; for (let z = -10; z >= GATE_Z; z -= 2) pts.push(laneP(k, z)); way.add(new Mesh(new TubeGeometry(new CatmullRomCurve3(pts), small ? 60 : 110, 0.022, 6), lineMat)); }
  const heads = [...Array(6)].map(() => { const s = spr(0x8fb4ff, 1.6, 0); way.add(s); return s; });
  const floor = new Mesh(new PlaneGeometry(90, 110), new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: PU, vertexShader: "varying vec3 w; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",
    fragmentShader: `uniform float uLine,uOpen,uT; varying vec3 w; void main(){ float reach = smoothstep(-10.-60.*uLine-4., -10.-60.*uLine+4., w.z); float m = 1.-smoothstep(-34.,-54.,w.z); vec3 c = vec3(.012,.030,.095)*exp(-pow(w.x/(1.2+7.*m),2.))*reach*step(.01,uLine);
      float d = length(vec2(w.x*1.1,(w.z+70.)*.55)); c += vec3(.55,.27,.09)*exp(-d*.46)*step(.6,uLine)*(.4+.9*uOpen); c += vec3(.85,.46,.18)*uOpen*exp(-abs(w.x)*.55)*smoothstep(-24.,-70.,w.z)*.42; gl_FragColor=vec4(c,1.); ${OUT} }` }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, -2.35, -52); way.add(floor);

  /* ── 문: 아뜰리에의 아치 ── */
  const gate = new Group(); gate.position.set(0, -2.3, GATE_Z); scene.add(gate);
  const arch = (w, h) => { const s = new Shape(); s.moveTo(-w, 0); s.lineTo(-w, h); s.absarc(0, h, w, Math.PI, 0, true); s.lineTo(w, 0); s.closePath(); return s; };
  const frameS = arch(2.75, 4.4); frameS.holes.push(arch(2.5, 4.4)); const frameM = new MeshBasicMaterial({ color: 0xffffff });
  const frame = new Mesh(new ExtrudeGeometry(frameS, { depth: 0.35, bevelEnabled: false, curveSegments: 48 }), frameM); gate.add(frame);
  const door = new Mesh(new ShapeGeometry(arch(2.5, 4.4), 48), new ShaderMaterial({ uniforms: PU, transparent: true, depthWrite: false, vertexShader: "varying vec2 q; void main(){ q=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: `uniform float uOpen,uT; varying vec2 q; void main(){ float w = .012+2.6*uOpen; float a = smoothstep(w+.02+uOpen*.5,w-.02,abs(q.x)); vec3 shut = vec3(.010,.014,.030)+vec3(.05,.03,.015)*exp(-abs(q.x)*1.4); vec3 light = mix(vec3(1.5,.95,.45), vec3(3.4,2.5,1.65), uOpen)*(1.-.30*uOpen*smoothstep(0.,6.5,q.y)); gl_FragColor = vec4(mix(shut,light,a), .94); ${OUT} }` }));
  door.position.z = 0.02; gate.add(door);
  const gateG = spr(0xffb45e, 14, 0); gateG.position.set(0, 3.4, 0.6); gate.add(gateG); const flare = spr(0xfff0dc, 40, 0); flare.position.set(0, 3, 1.2); gate.add(flare);

  /* ── 매 프레임 ── */
  const cIn = track(CAM), cOut = track(DAWN), v = new Array(7), look = new Vector3();
  let stormT = 0, flow = 0, open = 0, end = GATE_Z + 0.6, W = 1, H = 1, off = 1;
  const gold = new Color(0xffb866), cool = new Color(0x7f9ee8), fc = new Color();
  function resize(w, h, dpr) { W = w; H = h; renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h < 0.8 ? 58 : w / h < 1.25 ? 46 : 38; cam.updateProjectionMatrix(); }
  // p: 필름 위치 0~1, ok: 승인 0~1(서서히), t·dt: 초
  function frame_(p, ok, t, dt) {
    const after = p > 0.872, morning = after && ok > 0.02;
    (after ? cOut : cIn)(p, v);
    const calm = p > 0.445 && p < 0.565 ? 0 : 1, sh = calm * (p < 0.2 || after ? 0.25 : 1);
    cam.position.set(v[0] + Math.sin(t * 0.7) * 0.025 * sh, v[1] + Math.sin(t * 0.93 + 1) * 0.02 * sh, v[2]); look.set(v[3], v[4], v[5]); cam.up.set(Math.sin(v[6]), Math.cos(v[6]), 0); cam.lookAt(look);
    // 첫 장면은 글 자리를 비우려고 화면을 옆으로 민다
    const s0 = 1 - ss(0.085, 0.15, p), s1 = after ? ss(0.9, 0.96, p) : 0, port = W / H < 0.8, k = Math.max(s0, s1);
    if (k > 0.001) { cam.setViewOffset(W, H, port ? 0 : -W * 0.17 * k, port ? H * 0.16 * k : H * 0.02 * k, W, H); off = 1; } else if (off) { cam.clearViewOffset(); off = 0; }
    U.uT.value = t; U.uCam.value.copy(cam.position);
    const inCity = p < 0.225 || after; city.visible = inCity; room.visible = p < 0.4 || after;
    const dawn = morning ? ss(0.918, 0.975, p) * ok : 0; U.uDawn.value = dawn;
    const lights = after ? (ok > 0.02 ? 1 - ss(0.886, 0.896, p) : 1) : 1;
    const inside = 1 - ss(0.355, 0.395, p) * (after ? 0 : 1);
    lamp.intensity = 6 * lights * inside; mon.intensity = 2.6 * lights * inside * (1 + 0.04 * Math.sin(t * 13)); ceil.intensity = 5 * lights * (1 - ss(0.3, 0.36, p) * (after ? 0 : 1)); amb.intensity = 0.25 * (lights * 0.9 + 0.1) * inside + dawn * 1.4;
    blind.visible = lights < 0.02; cityMat.uniforms.uWin.value = lights; cam.near = inCity && Math.abs(cam.position.z) > 6 ? 1 : 0.08; cam.updateProjectionMatrix();
    screen.material.color.setScalar(lights * 0.95 * inside + 0.01); lampG.material.opacity = 0.6 * lights * inside; monG.material.opacity = 0.22 * lights * inside;
    backWall.material.opacity = after ? 1 : 1 - ss(0.315, 0.365, p);
    const cd = cam.position.z; winGlow.material.opacity = lights * (0.12 + 0.55 * ss(14, 120, cd)) * ss(2, 12, cd) * (0.97 + 0.03 * Math.sin(t * 9)); winGlow.scale.setScalar(10 + 0.13 * Math.max(0, cd));
    beacons.forEach((b, i) => (b.material.opacity = (1 - dawn) * (0.12 + 0.75 * Math.max(0, Math.sin(t * 1.9 + i * 1.7)) ** 6)));
    // 폭풍: 멈춤 구간에서는 서류의 시간이 실제로 0 이 된다. 되감을 때는 거꾸로 흐른다.
    const speed = ss(0.33, 0.40, p) * (1 - ss(0.445, 0.465, p)); stormT += dt * (speed * 1.0 - 1.8 * ss(0.555, 0.57, p) * (1 - ss(0.62, 0.64, p)));
    PU.uStormT.value = stormT + p * 14 * (p < 0.46 ? 1 : 0) + (p >= 0.46 ? 0.46 * 14 : 0); PU.uGo.value = ss(0.325, 0.41, p); PU.uCold.value = ss(0.44, 0.47, p); PU.uOrder.value = ss(0.585, 0.675, p); PU.uLine.value = clamp((p - 0.555) / 0.125) * 1.02;
    const deep = p > 0.31 && !after; papers.visible = deep; way.visible = deep && p > 0.55; gate.visible = deep && p > 0.6;
    open += ((ok > 0.5 && p > 0.715 ? 1 : 0) - open) * (1 - Math.exp(-dt * 1.7)); if (ok < 0.01) open = 0; PU.uOpen.value = open;
    const moving = p < 0.74 ? 1 : ok > 0.5 ? 5 : 0; flow += dt * 0.018 * moving * ss(0.57, 0.62, p); PU.uFlow.value = flow; end += ((ok > 0.5 ? GATE_Z - 16 : GATE_Z + 0.6) - end) * (1 - Math.exp(-dt * 2)); PU.uEnd.value = end;
    if (way.visible) heads.forEach((s, i) => { const l = PU.uLine.value; s.position.copy(laneP(i, -10 + (GATE_Z + 10) * Math.min(1, l))); s.material.opacity = l < 1 ? 0.9 : 0; });
    const lit = ss(0.62, 0.7, p), wait_ = 0.75 + 0.25 * Math.sin(t * 2.2); fc.copy(cool).lerp(gold, ss(0.7, 0.75, p)).multiplyScalar(lit * (0.35 + 0.65 * ss(0.7, 0.76, p) * wait_) * (1 + open * 0.8)); frameM.color.copy(fc);
    gateG.material.opacity = lit * 0.22 * wait_ + open * 0.3; gateG.scale.setScalar(14 + open * 12); flare.material.opacity = open * (0.16 + 0.8 * ss(0.845, 0.872, p)); flare.scale.setScalar(20 + open * 14);
    renderer.toneMappingExposure = 1.05 + 0.1 * dawn;
    renderer.render(scene, cam);
  }
  return { resize, frame: frame_, info: () => renderer.info.render, dispose: () => renderer.dispose() };
}
