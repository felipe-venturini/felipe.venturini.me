/* ============================================================
   Particle morph engine (three.js): experiência completa
   Home: poeira → logo do IA Hoje → código → rede neural → cidade → globo → FV → páginas → dispersão
   Páginas internas (mode "page"): poeira → letra da seção → dispersão
   Duotone âmbar+ciano (cor muda de sentido por cena) · câmera viaja no volume
   Cada forma é normalizada para exatamente N pontos. Na home só as duas primeiras
   saem no init; as outras são montadas uma por vez quando o navegador está ocioso,
   para não travar o carregamento (Total Blocking Time).
   ============================================================ */
import * as THREE from "three";

const isMobile = window.innerWidth < 768;
let N = isMobile ? 14000 : 28000; // redefinido no init conforme o modo

/* ---------- utilidades ---------- */

function loadImage(url) {
  return new Promise((res, rej) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => res(img);
    img.onerror = rej;
    img.src = url;
  });
}

// recentraliza e escala um array (N*3) para meia-extensão alvo no maior eixo
function normalize(arr, targetHalf, { flatten = 1 } = {}) {
  let minX = 1e9, minY = 1e9, minZ = 1e9, maxX = -1e9, maxY = -1e9, maxZ = -1e9;
  for (let i = 0; i < N; i++) {
    const x = arr[i * 3], y = arr[i * 3 + 1], z = arr[i * 3 + 2];
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    if (z < minZ) minZ = z; if (z > maxZ) maxZ = z;
  }
  const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2, cz = (minZ + maxZ) / 2;
  const ext = Math.max(maxX - minX, maxY - minY, maxZ - minZ) / 2 || 1;
  const s = targetHalf / ext;
  for (let i = 0; i < N; i++) {
    arr[i * 3] = (arr[i * 3] - cx) * s;
    arr[i * 3 + 1] = (arr[i * 3 + 1] - cy) * s;
    arr[i * 3 + 2] = (arr[i * 3 + 2] - cz) * s * flatten;
  }
  return arr;
}

function resampleXY(pts, count, scale, depth) {
  const arr = new Float32Array(N * 3);
  if (count === 0) return sampleDust();
  for (let i = 0; i < N; i++) {
    const j = (Math.random() * count) | 0;
    arr[i * 3] = pts[j * 2] * scale + (Math.random() - 0.5) * 0.04;
    arr[i * 3 + 1] = pts[j * 2 + 1] * scale + (Math.random() - 0.5) * 0.04;
    arr[i * 3 + 2] = (Math.random() - 0.5) * depth;
  }
  return arr;
}

/* ---------- samplers de forma ---------- */

function sampleDust() {
  const arr = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const r = 6 + Math.cbrt(Math.random()) * 10;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    arr[i * 3 + 2] = r * Math.cos(phi);
  }
  return arr;
}

function sampleScatter() {
  const arr = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    arr[i * 3] = (Math.random() - 0.5) * 34;
    arr[i * 3 + 1] = (Math.random() - 0.5) * 20;
    arr[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
  }
  return arr;
}

// pixels opacos de um render 2D (texto/svg) → pontos
function pixelsFromCanvas(c, { bright = false } = {}) {
  const { width: w, height: h } = c;
  const data = c.getContext("2d").getImageData(0, 0, w, h).data;
  const pts = [];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      const a = data[idx + 3];
      const lum = (data[idx] + data[idx + 1] + data[idx + 2]) / 3;
      if (a > 128 && (!bright || lum > 150)) {
        pts.push(x - w / 2, h / 2 - y);
      }
    }
  }
  return pts;
}

function sampleCode() {
  const lines = [
    "const felipe = {",
    "  role: 'Head de Inovação & BI',",
    "  origem: 'código, aos 16',",
    "  ia: 'segundo cérebro',",
    "  constrói: ['BI','produtos','times'],",
    "  move: ['impacto','escala','autonomia'],",
    "};",
    "while (true) felipe.evoluir();",
    "0100110 1101001 0110100 0101",
  ];
  const W = 520, H = 360, fs = 22, lh = 34;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "#fff";
  ctx.font = `500 ${fs}px 'JetBrains Mono Variable', monospace`;
  ctx.textBaseline = "top";
  lines.forEach((ln, i) => ctx.fillText(ln, 14, 18 + i * lh));
  const pts = pixelsFromCanvas(c);
  const arr = resampleXY(pts, pts.length / 2, 1, 0.5);
  return normalize(arr, 5.2, { flatten: 0.5 });
}

async function sampleFV(url) {
  const img = await loadImage(url);
  const S = 280;
  const c = document.createElement("canvas");
  c.width = S; c.height = S;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, S, S);
  ctx.drawImage(img, 0, 0, S, S);
  const pts = pixelsFromCanvas(c, { bright: true }); // letras claras = FV
  const arr = resampleXY(pts, pts.length / 2, 1, 0.7);
  return normalize(arr, 4.6, { flatten: 1 });
}

// letra/monograma da seção desenhado em Fraunces (páginas internas)
// logo do IA Hoje (versão vertical): o path do SVG é rasterizado num canvas fora da tela
async function sampleLogo(url) {
  const svg = await (await fetch(url)).text();
  const d = svg.match(/\sd="([^"]+)"/)?.[1];
  if (!d) return sampleDust();
  const VW = 1760.34, VH = 950.47, W = 900;
  const k = W / VW, H = Math.round(VH * k);
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const ctx = c.getContext("2d");
  ctx.scale(k, k);
  ctx.fillStyle = "#fff";
  ctx.fill(new Path2D(d));
  const pts = pixelsFromCanvas(c);
  const arr = resampleXY(pts, pts.length / 2, 1, 0.12);
  return normalize(arr, 3.3, { flatten: 1 });
}

// logo do site (/fv.svg: círculo escuro com o monograma claro): o SVG é desenhado num canvas
// fora da tela; o monograma vira os pontos claros e o círculo vira um anel fino em volta.
async function sampleSvgLogo(url) {
  const S = 420;
  const img = new Image();
  try {
    // largura e altura explícitas: sem elas, alguns navegadores (Firefox) não desenham o SVG no canvas
    const svg = (await (await fetch(url)).text()).replace("<svg ", `<svg width="${S}" height="${S}" `);
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    await img.decode();
  } catch { return sampleDust(); }
  const c = document.createElement("canvas");
  c.width = S; c.height = S;
  c.getContext("2d").drawImage(img, 0, 0, S, S);
  const mono = pixelsFromCanvas(c, { bright: true });
  if (!mono.length) return sampleDust();
  // anel: ~40% dos pontos do monograma, na borda do círculo, com espessura de poucos pixels
  const nAnel = Math.round((mono.length / 2) * 0.4);
  const pts = mono.slice();
  for (let i = 0; i < nAnel; i++) {
    const t = Math.random() * Math.PI * 2;
    const r = S / 2 - 1 - Math.random() * 5;
    pts.push(Math.cos(t) * r, Math.sin(t) * r);
  }
  const arr = resampleXY(pts, pts.length / 2, 1, 1.1);
  return normalize(arr, 4.4, { flatten: 1 });
}

async function sampleGlyph(text) {
  try { await document.fonts.load(`300 300px 'Fraunces Variable'`); } catch {}
  const S = 420;
  const c = document.createElement("canvas");
  c.width = S; c.height = S;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const fs = text.length > 1 ? 230 : 340;
  ctx.font = `300 ${fs}px 'Fraunces Variable', Georgia, serif`;
  ctx.fillText(text, S / 2, S / 2 + fs * 0.04);
  const pts = pixelsFromCanvas(c);
  const arr = resampleXY(pts, pts.length / 2, 1, 1.1);
  return normalize(arr, 4.7, { flatten: 1 });
}

// bastidores: leque de páginas abertas, cada uma com linhas de texto
function samplePages() {
  const arr = new Float32Array(N * 3);
  const sheets = 5, W = 3.4, H = 4.6, rows = 13;
  const hash = (n) => { const x = Math.sin(n) * 43758.5453; return x - Math.floor(x); };
  for (let i = 0; i < N; i++) {
    const s = i % sheets;
    let u, v;
    if (Math.random() < 0.24) {
      // contorno da folha
      const e = Math.random() * 2 * (W + H);
      if (e < W) { u = e; v = 0; }
      else if (e < W + H) { u = W; v = e - W; }
      else if (e < 2 * W + H) { u = 2 * W + H - e; v = H; }
      else { u = 0; v = 2 * (W + H) - e; }
    } else {
      // linhas de texto; a primeira é um título curto e mais grosso
      const row = (Math.random() * rows) | 0;
      const len = row === 0 ? 0.5 : 0.45 + hash(row * 12.99 + s * 78.23) * 0.5;
      u = 0.32 + Math.random() * (W - 0.64) * len;
      v = 0.5 + row * 0.3 + (Math.random() - 0.5) * (row === 0 ? 0.12 : 0.05);
    }
    // folha gira em torno da lombada (borda esquerda), como um caderno aberto
    const ang = -0.15 + s * 0.32;
    const px = u;
    arr[i * 3] = px * Math.cos(ang) - W * 0.35;
    arr[i * 3 + 1] = H / 2 - v;
    arr[i * 3 + 2] = px * Math.sin(ang) + (Math.random() - 0.5) * 0.04;
  }
  return normalize(arr, 4.8, { flatten: 1 });
}

// rede neural: nós num elipsoide (cérebro) + conexões
function sampleBrain() {
  const arr = new Float32Array(N * 3);
  const ax = 1.35, ay = 1.0, az = 1.1;
  for (let i = 0; i < N; i++) {
    // ponto na superfície do elipsoide + ruído (casca de nós)
    const u = Math.random() * Math.PI * 2;
    const v = Math.acos(2 * Math.random() - 1);
    let x = ax * Math.sin(v) * Math.cos(u);
    let y = ay * Math.cos(v);
    let z = az * Math.sin(v) * Math.sin(u);
    // sulco central (dois lobos)
    x += Math.sign(x || 1) * 0.12;
    const n = 0.12;
    x += (Math.random() - 0.5) * n;
    y += (Math.random() - 0.5) * n;
    z += (Math.random() - 0.5) * n;
    arr[i * 3] = x; arr[i * 3 + 1] = y; arr[i * 3 + 2] = z;
  }
  return normalize(arr, 4.4, { flatten: 1 });
}

// cidade: silhueta de skyline vista de frente (leitura imediata)
function sampleCity() {
  const W = 620, H = 340;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "#fff";
  const ground = H - 24;
  // skyline: torres de larguras/alturas variadas, mais altas ao centro
  let x = 18;
  const seed = [0.5, 0.8, 1.4, 2.1, 1.6, 2.6, 3.4, 2.8, 3.9, 2.4, 1.7, 1.0, 0.6];
  let k = 0;
  while (x < W - 18) {
    const w = 26 + Math.random() * 34;
    const center = 1 - Math.abs(x + w / 2 - W / 2) / (W / 2);
    const h = (50 + center * 200) * (0.6 + Math.random() * 0.7);
    ctx.fillRect(x, ground - h, w, h);
    // antena em algumas torres
    if (Math.random() < 0.4) ctx.fillRect(x + w / 2 - 1.5, ground - h - 26, 3, 26);
    // "janelas": recorta pontos (deixa malha)
    x += w + 6 + Math.random() * 10;
    k++;
  }
  // base/chão fino
  ctx.fillRect(0, ground, W, 5);
  const pts = pixelsFromCanvas(c);
  const arr = resampleXY(pts, pts.length / 2, 1, 0.7);
  return normalize(arr, 5.4, { flatten: 0.7 });
}

// globo + arcos de viagem
function sampleGlobe() {
  const arr = new Float32Array(N * 3);
  const R = 4.2;
  const golden = Math.PI * (3 - Math.sqrt(5));
  const arcCount = Math.floor(N * 0.1);
  const surfCount = N - arcCount;
  for (let i = 0; i < surfCount; i++) {
    const y = 1 - (i / (surfCount - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const t = i * golden;
    arr[i * 3] = Math.cos(t) * r * R;
    arr[i * 3 + 1] = y * R;
    arr[i * 3 + 2] = Math.sin(t) * r * R;
  }
  // arcos great-circle entre pontos aleatórios (rotas)
  const arcs = 5;
  for (let a = 0; a < arcCount; a++) {
    const arcIdx = a % arcs;
    const seed = (arcIdx + 1) * 1.7;
    const p0 = spherePoint(seed, R), p1 = spherePoint(seed + 2.3, R);
    const tt = Math.random();
    const mid = p0.clone().lerp(p1, tt);
    mid.normalize().multiplyScalar(R + Math.sin(tt * Math.PI) * 1.6);
    const idx = surfCount + a;
    arr[idx * 3] = mid.x + (Math.random() - 0.5) * 0.05;
    arr[idx * 3 + 1] = mid.y + (Math.random() - 0.5) * 0.05;
    arr[idx * 3 + 2] = mid.z + (Math.random() - 0.5) * 0.05;
  }
  return arr;
}
function spherePoint(seed, R) {
  const y = Math.sin(seed) * 0.8;
  const r = Math.sqrt(1 - y * y);
  const t = seed * 2.4;
  return new THREE.Vector3(Math.cos(t) * r, y, Math.sin(t) * r).multiplyScalar(R);
}

/* ---------- shaders ---------- */

const vert = /* glsl */ `
  attribute vec3 aFrom;
  attribute vec3 aTo;
  attribute float aRand;
  uniform float uMorph;
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uDrift;
  varying float vRand;

  vec3 drift(vec3 p, float t){
    return vec3(
      sin(p.y * 0.5 + t * 0.5),
      sin(p.z * 0.5 + t * 0.45),
      sin(p.x * 0.5 + t * 0.4)
    );
  }

  void main(){
    float m = smoothstep(0.0, 1.0, uMorph);
    vec3 pos = mix(aFrom, aTo, m);
    // deriva orgânica máxima no meio do morph (sensação de "voar").
    // A fase da deriva vem da posição já interpolada (pos), e não de aFrom + aTo: quando o par de
    // formas troca (u passa de um inteiro), aFrom + aTo mudava de uma vez e cada partícula saltava,
    // o que aparecia como um "pisca" logo na troca. Com pos, a fase é contínua.
    float midBoost = sin(m * 3.14159) * 0.6;
    float amt = uDrift * (0.18 + midBoost);
    pos += drift(pos, uTime + aRand * 6.2831) * amt;
    vRand = aRand;
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    float s = uSize * (0.55 + aRand * 0.95);
    gl_PointSize = s * uPixelRatio * (15.0 / -mv.z);
  }
`;

const frag = /* glsl */ `
  precision highp float;
  uniform vec3 uColorA; // âmbar
  uniform vec3 uColorB; // ciano
  uniform float uHue;   // 0 = ciano, 1 = âmbar
  uniform float uAlpha;
  varying float vRand;
  void main(){
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    float alpha = smoothstep(0.5, 0.06, d);
    if (alpha < 0.01) discard;
    float amberness = clamp(vRand * 0.55 + uHue * 0.8 - 0.12, 0.0, 1.0);
    vec3 col = mix(uColorB, uColorA, amberness);
    gl_FragColor = vec4(col, alpha * uAlpha);
  }
`;

/* ---------- engine ---------- */

export async function initParticles(canvas, opts = {}) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const page = opts.mode === "page";
  N = page ? (isMobile ? 6000 : 15000) : (isMobile ? 10000 : 28000);
  const ocioso = () => new Promise((r) => (window.requestIdleCallback ? requestIdleCallback(() => r(), { timeout: 800 }) : setTimeout(r, 30)));

  const renderer = new THREE.WebGLRenderer({
    canvas, antialias: false, alpha: true, powerPreference: "high-performance",
  });
  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(DPR);
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 20);

  let forms, HUE, CAMZ, ROTX, ROTY, ALPHA = null, montarDepois = null;
  const CEREBRO = 3; // índice da rede neural na home (as linhas de conexão dependem dela)
  if (page) {
    // poeira → letra da seção (assenta na chegada) → dispersão (conforme lê)
    forms = [sampleScatter(), opts.glyph ? await (/\.svg$/.test(opts.glyph) ? sampleSvgLogo(opts.glyph) : sampleGlyph(opts.glyph)) : sampleDust(), sampleScatter()];
    HUE = [0.45, opts.glyph ? 0.78 : 0.6, 0.35];
    CAMZ = [19, opts.glyph ? 13 : 17, 19];
    ROTX = [0, 0.04, 0];
    ROTY = [0, -0.22, 0];
  } else {
    // formas (ordem da narrativa = ordem dos capítulos): só as duas primeiras agora,
    // o resto é montado nos momentos ociosos, uma forma por vez
    const geradores = [
      sampleDust,    // 0 intro
      () => sampleLogo("/logos/iahoje-vertical.svg"), // 1 laboratório no ar (IA Hoje)
      sampleCode,    // 2 origem
      sampleBrain,   // 3 mente / IA
      sampleCity,    // 4 construção
      sampleGlobe,   // 5 raízes
      () => sampleFV("/fv.svg"), // 6 identidade
      samplePages,   // 7 bastidores
      sampleScatter, // 8 contato
    ];
    forms = [geradores[0](), await geradores[1]()];
    forms.length = geradores.length;
    montarDepois = async () => {
      for (let k = 2; k < geradores.length; k++) {
        await ocioso();
        if (!forms[k]) forms[k] = await geradores[k]();
        if (k === CEREBRO) montarLinhas();
      }
    };
    // por-forma: cor (0 ciano … 1 âmbar), distância de câmera, rotação base (rad)
    // no celular o logo fica menor (câmera mais longe) e mais apagado, atrás do texto
    HUE = [0.5, 1, 0.12, 0.5, 0.9, 0.3, 0.95, 0.7, 0.5];
    CAMZ = [19, isMobile ? 19 : 14.5, 14, 14, 14.5, 14.5, 12.5, 13.5, 18];
    ROTX = [0, 0, 0, 0.08, 0.04, 0.06, 0, 0.1, 0];
    ROTY = [0, 0, 0, 0, 0, 0, 0, -0.35, 0];
    ALPHA = [1, isMobile ? 0.45 : 1, 1, 1, 1, 1, 1, 1, 1];
  }
  const NFORMS = forms.length;
  const mix = (a, b, t) => a + (b - a) * t;

  const rand = new Float32Array(N);
  for (let i = 0; i < N; i++) rand[i] = Math.random();

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(forms[0], 3));
  const aFrom = new THREE.BufferAttribute(forms[0].slice(), 3);
  const aTo = new THREE.BufferAttribute(forms[1].slice(), 3);
  geo.setAttribute("aFrom", aFrom);
  geo.setAttribute("aTo", aTo);
  geo.setAttribute("aRand", new THREE.BufferAttribute(rand, 1));

  const uniforms = {
    uMorph: { value: 0 },
    uTime: { value: 0 },
    uSize: { value: 2.0 },
    uPixelRatio: { value: DPR },
    uDrift: { value: 1 },
    uHue: { value: HUE[0] },
    uAlpha: { value: page ? 0.5 : 0.92 },
    uColorA: { value: new THREE.Color(0xf5a623) },
    uColorB: { value: new THREE.Color(0x21e6d0) },
  };

  const mat = new THREE.ShaderMaterial({
    vertexShader: vert, fragmentShader: frag, uniforms,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  scene.add(points);

  // --- linhas de conexão da rede neural (cena 2, só na home), montadas quando a forma existir ---
  const lineGeo = new THREE.BufferGeometry();
  const lineMat = new THREE.LineBasicMaterial({
    color: 0x2f9f93, transparent: true, opacity: 0,
    blending: THREE.AdditiveBlending, depthWrite: false,
  });
  const lines = new THREE.LineSegments(lineGeo, lineMat);
  lines.frustumCulled = false;
  if (!page) points.add(lines); // herda rotação/offset do grupo
  function montarLinhas() {
    const brain = forms[CEREBRO];
    const nodeCount = 90;
    const nodes = [];
    for (let i = 0; i < nodeCount; i++) {
      const j = (Math.random() * N) | 0;
      nodes.push([brain[j * 3], brain[j * 3 + 1], brain[j * 3 + 2]]);
    }
    const linePos = [];
    for (let i = 0; i < nodeCount; i++) {
      const d = [];
      for (let k = 0; k < nodeCount; k++) {
        if (k === i) continue;
        const dx = nodes[i][0] - nodes[k][0];
        const dy = nodes[i][1] - nodes[k][1];
        const dz = nodes[i][2] - nodes[k][2];
        d.push([dx * dx + dy * dy + dz * dz, k]);
      }
      d.sort((a, b) => a[0] - b[0]);
      for (let c = 0; c < 2; c++) {
        const k = d[c][1];
        linePos.push(nodes[i][0], nodes[i][1], nodes[i][2], nodes[k][0], nodes[k][1], nodes[k][2]);
      }
    }
    lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePos, 3));
  }

  // estado
  let curFrom = 0, curTo = 1;
  const state = { u: 0, mx: 0, my: 0, kick: 0 }; // u ∈ [0, NFORMS-1]
  const target = { u: 0, mx: 0, my: 0, kick: 0 };

  // forma ainda não montada (scroll muito rápido logo no início): usa a última pronta
  const pronta = (k) => { while (k > 0 && !forms[k]) k--; return k; };
  function setPair(from, to) {
    from = pronta(from); to = pronta(to);
    if (from === curFrom && to === curTo) return;
    aFrom.array.set(forms[from]); aFrom.needsUpdate = true;
    aTo.array.set(forms[to]); aTo.needsUpdate = true;
    curFrom = from; curTo = to;
  }

  window.addEventListener("pointermove", (e) => {
    target.mx = (e.clientX / window.innerWidth - 0.5) * 2;
    target.my = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  // desloca a forma p/ a direita no desktop, liberando a coluna de texto à esquerda
  function applyOffset() {
    points.position.x = window.innerWidth > 820 ? (page ? 5.2 : 2.6) : 0;
  }
  applyOffset();

  function resize() {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    applyOffset();
  }
  window.addEventListener("resize", resize);

  let elapsed = 0, last = performance.now(), visible = true;
  document.addEventListener("visibilitychange", () => { visible = !document.hidden; });

  function render() {
    state.u += (target.u - state.u) * 0.07;
    state.mx += (target.mx - state.mx) * 0.05;
    state.my += (target.my - state.my) * 0.05;

    const u = Math.max(0, Math.min(NFORMS - 1 - 1e-4, state.u));
    const from = Math.floor(u);
    const to = Math.min(from + 1, NFORMS - 1);
    const t = u - from;
    setPair(from, to);

    uniforms.uTime.value = elapsed;
    uniforms.uMorph.value = t;
    uniforms.uHue.value = mix(HUE[from], HUE[to], t);
    // deriva base: 1,4 na primeira forma, caindo de forma contínua até 1,0 (antes saltava na troca de par)
    uniforms.uDrift.value = 1.0 + 0.4 * Math.max(0, 1 - state.u);
    // scroll rápido = partículas mais agitadas: a energia sobe e desce suavizada, sem degrau
    target.kick *= 0.94;
    state.kick += (target.kick - state.kick) * 0.12;
    uniforms.uDrift.value += state.kick;

    camera.position.z = mix(CAMZ[from], CAMZ[to], t);
    // rotação base por-forma (NÃO acumula) + parallax do mouse + wobble suave
    const baseY = mix(ROTY[from], ROTY[to], t);
    const baseX = mix(ROTX[from], ROTX[to], t);
    points.rotation.y = baseY + state.mx * 0.28 + Math.sin(elapsed * 0.12) * 0.04;
    points.rotation.x = baseX - state.my * 0.18 + Math.sin(elapsed * 0.1) * 0.02;

    // linhas da rede neural só visíveis quando a cena "cérebro" está assentada
    if (!page) lineMat.opacity = Math.max(0, 1 - Math.abs(state.u - CEREBRO) * 1.8) * 0.4;
    if (ALPHA) uniforms.uAlpha.value = 0.92 * mix(ALPHA[from], ALPHA[to], t);

    renderer.render(scene, camera);
  }

  function loop(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (visible) { elapsed += dt; render(); }
    requestAnimationFrame(loop);
  }

  if (montarDepois) await (reduce ? montarDepois() : (montarDepois(), null));

  if (reduce) {
    // estático: na home a dispersão final; nas páginas, a letra da seção já formada
    const k = page ? 1 : NFORMS - 1;
    target.u = state.u = k;
    setPair(k - 1, k);
    uniforms.uMorph.value = 1;
    camera.position.z = CAMZ[k];
    render();
  } else {
    requestAnimationFrame(loop);
  }

  return {
    nForms: NFORMS,
    reduce,
    // u global ∈ [0, NFORMS-1]
    setU(u) { target.u = Math.max(0, Math.min(NFORMS - 1, u)); },
    // impulso de energia vindo da velocidade do scroll
    kick(v) { target.kick = Math.min(1.6, Math.max(target.kick, Math.abs(v))); },
  };
}
