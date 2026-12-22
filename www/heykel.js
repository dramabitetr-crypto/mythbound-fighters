/* HEYKEL — kodla heykel yontan küçük kütüphane (dış model yok).
   Kas, yüz ve kıyafetler yuvarlak parçaların yumuşak birleşimiyle (SDF) kurulur,
   sonra tek parça pürüzsüz 3D yüzeye (surface nets) çevrilir. İki oyun da bunu kullanır.
   Parça: { m: kemik matrisi, t: "k" (elipsoit) | "c" (kapsül), ... , k: kaynaşma, r: renk, eksi, boya } */
const HEYKEL = (() => {
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  function hazirla(p) {
    const q = Object.assign({ k: 0.02 }, p);
    q.W = q.m ? q.m.clone() : new THREE.Matrix4();
    if (q.t === "k") { // elipsoit: c merkez, y yarıçaplar, d dönüş
      const L = new THREE.Matrix4().compose(V(...q.c), new THREE.Quaternion().setFromEuler(new THREE.Euler(...(q.d || [0, 0, 0]))), V(1, 1, 1));
      q.W.multiply(L); q.kutu = [[-q.y[0], -q.y[1], -q.y[2]], [q.y[0], q.y[1], q.y[2]]];
    } else {
      const R = Math.max(q.r1, q.r2) * Math.max(1, q.ez || 1, q.ex || 1);
      q.kutu = [0, 1].map((u) => [0, 1, 2].map((i) => (u ? Math.max(q.a[i], q.b[i]) + R : Math.min(q.a[i], q.b[i]) - R)));
      q.ba = [q.b[0] - q.a[0], q.b[1] - q.a[1], q.b[2] - q.a[2]]; q.bb = Math.max(1e-9, q.ba[0] ** 2 + q.ba[1] ** 2 + q.ba[2] ** 2);
    }
    const mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9], v = V(0, 0, 0);
    for (let i = 0; i < 8; i++) { v.set(q.kutu[i & 1][0], q.kutu[(i >> 1) & 1][1], q.kutu[(i >> 2) & 1][2]).applyMatrix4(q.W); const w = [v.x, v.y, v.z]; for (let j = 0; j < 3; j++) { mn[j] = Math.min(mn[j], w[j]); mx[j] = Math.max(mx[j], w[j]); } }
    q.mn = mn; q.mx = mx; q.T = q.W.clone().invert().elements; return q;
  }
  function uzak(q, X, Y, Z) {
    const e = q.T, x = e[0] * X + e[4] * Y + e[8] * Z + e[12], y = e[1] * X + e[5] * Y + e[9] * Z + e[13], z = e[2] * X + e[6] * Y + e[10] * Z + e[14];
    let d;
    if (q.t === "k") {
      const a = q.y[0], b = q.y[1], c = q.y[2], k0 = Math.sqrt((x / a) ** 2 + (y / b) ** 2 + (z / c) ** 2), k1 = Math.sqrt((x / a / a) ** 2 + (y / b / b) ** 2 + (z / c / c) ** 2);
      d = k1 < 1e-6 ? -Math.min(a, b, c) : k0 * (k0 - 1) / k1;
    } else {
      const ez = q.ez || 1, ex = q.ex || 1, px = x - q.a[0], py = y - q.a[1], pz = z - q.a[2];
      let h = (px * q.ba[0] + py * q.ba[1] + pz * q.ba[2]) / q.bb; h = h < 0 ? 0 : h > 1 ? 1 : h;
      const dx = (px - h * q.ba[0]) / ex, dy = py - h * q.ba[1], dz = (pz - h * q.ba[2]) / ez;
      d = (Math.sqrt(dx * dx + dy * dy + dz * dz) - (q.r1 + (q.r2 - q.r1) * h)) * Math.min(1, ez, ex);
    }
    if (q.alt !== undefined) d = Math.max(d, q.alt - y); // alt kenarı düz kes (paça, kol ağzı)
    if (q.ust !== undefined) d = Math.max(d, y - q.ust);
    if (q.kir) d += q.kir * (Math.sin(y * 105 + Math.sin(x * 70 + 1.3) * 1.8 + z * 34) * 0.65 + Math.sin(y * 47 - x * 63 + z * 51) * 0.6); // kumaş kırışığı
    return d;
  }
  // parçalar → { geometri }. ops: hucre, kemikler (komşuluklu ağırlık için), ao
  function yont(parcalar, ops) {
    const h = ops.hucre * (window.HEYKEL_INCE || 1), P = parcalar.map(hazirla), G = P.filter((p) => !p.boya);
    const mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
    for (const p of G) if (!p.eksi) for (let j = 0; j < 3; j++) { mn[j] = Math.min(mn[j], p.mn[j]); mx[j] = Math.max(mx[j], p.mx[j]); }
    const pay = h * 3; const o = mn.map((v) => v - pay), n = mx.map((v, j) => Math.ceil((v + pay - o[j]) / h) + 1), [nx, ny, nz] = n, F = new Float32Array(nx * ny * nz).fill(0.2);
    const id = (i, j, k) => i + nx * (j + ny * k);
    for (const p of G) {
      const m = Math.max(p.k, ops.ao === 0 ? 0 : 0.03) + h * 2, a = p.mn.map((v, j) => Math.max(0, Math.floor((v - m - o[j]) / h))), b = p.mx.map((v, j) => Math.min(n[j] - 1, Math.ceil((v + m - o[j]) / h)));
      for (let k = a[2]; k <= b[2]; k++) for (let j = a[1]; j <= b[1]; j++) for (let i = a[0]; i <= b[0]; i++) {
        const q = id(i, j, k), f = F[q], d = uzak(p, o[0] + i * h, o[1] + j * h, o[2] + k * h), K = p.k;
        if (p.eksi) { const e = -d, u = Math.max(0, K - Math.abs(f - e)) / K; F[q] = Math.max(f, e) + u * u * K * 0.25; }
        else { const u = K > 0 ? Math.max(0, K - Math.abs(f - d)) / K : 0; F[q] = Math.min(f, d) - u * u * K * 0.25; }
      }
    }
    const ornek = (x, y, z) => {
      let a = (x - o[0]) / h, b = (y - o[1]) / h, c = (z - o[2]) / h; a = Math.max(0, Math.min(nx - 1.001, a)); b = Math.max(0, Math.min(ny - 1.001, b)); c = Math.max(0, Math.min(nz - 1.001, c));
      const i = a | 0, j = b | 0, k = c | 0, u = a - i, v = b - j, w = c - k, q = id(i, j, k), s = nx, t = nx * ny;
      return ((F[q] * (1 - u) + F[q + 1] * u) * (1 - v) + (F[q + s] * (1 - u) + F[q + s + 1] * u) * v) * (1 - w) + ((F[q + t] * (1 - u) + F[q + t + 1] * u) * (1 - v) + (F[q + t + s] * (1 - u) + F[q + t + s + 1] * u) * v) * w;
    };
    // yüzey ağı (surface nets)
    const yer = new Int32Array(nx * ny * nz).fill(-1), pos = [], ind = [], ofs = [];
    for (let c = 0; c < 8; c++) ofs.push((c & 1) + nx * (((c >> 1) & 1) + ny * ((c >> 2) & 1)));
    const KEN = []; for (let a = 0; a < 8; a++) for (const b of [1, 2, 4]) if (!(a & b)) KEN.push([a, a | b]);
    for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const q = id(i, j, k); let mask = 0; for (let c = 0; c < 8; c++) if (F[q + ofs[c]] < 0) mask |= 1 << c;
      if (mask === 0 || mask === 255) continue;
      let X = 0, Y = 0, Z = 0, s = 0;
      for (const [a, b] of KEN) { if (((mask >> a) & 1) === ((mask >> b) & 1)) continue; const fa = F[q + ofs[a]], t = fa / (fa - F[q + ofs[b]]);
        X += (a & 1) + ((b & 1) - (a & 1)) * t; Y += ((a >> 1) & 1) + (((b >> 1) & 1) - ((a >> 1) & 1)) * t; Z += ((a >> 2) & 1) + (((b >> 2) & 1) - ((a >> 2) & 1)) * t; s++; }
      yer[q] = pos.length / 3; pos.push(o[0] + (i + X / s) * h, o[1] + (j + Y / s) * h, o[2] + (k + Z / s) * h);
    }
    const sx = 1, sy = nx, sz = nx * ny;
    const dort = (a, b, c, d, ters) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (ters) ind.push(a, c, b, b, c, d); else ind.push(a, b, c, b, d, c); };
    for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
      const q = id(i, j, k), f = F[q] < 0;
      if (f !== F[q + sx] < 0) dort(yer[q - sy - sz], yer[q - sz], yer[q - sy], yer[q], !f);
      if (f !== F[q + sy] < 0) dort(yer[q - sx - sz], yer[q - sx], yer[q - sz], yer[q], !f);
      if (f !== F[q + sz] < 0) dort(yer[q - sx - sy], yer[q - sy], yer[q - sx], yer[q], !f);
    }
    const N = pos.length / 3, nor = new Float32Array(N * 3), col = new Float32Array(N * 3), kem = ops.kemikler;
    const si = kem ? new Uint16Array(N * 4) : null, sw = kem ? new Float32Array(N * 4) : null, renkler = P.map((p) => HEYKEL.renk(p.r || "#ffffff"));
    const dk = kem ? new Float32Array(kem.length) : null;
    for (let i = 0; i < N; i++) {
      const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2], e = h * 0.9;
      let a = ornek(x + e, y, z) - ornek(x - e, y, z), b = ornek(x, y + e, z) - ornek(x, y - e, z), c = ornek(x, y, z + e) - ornek(x, y, z - e); const l = Math.hypot(a, b, c) || 1; a /= l; b /= l; c /= l;
      nor[i * 3] = a; nor[i * 3 + 1] = b; nor[i * 3 + 2] = c;
      let R = 0, Gx = 0, B = 0, T = 0, boya = null; if (kem) dk.fill(9);
      const yum = ops.renkYum || h * 0.14, MP = 0.05;
      for (let n2 = 0; n2 < P.length; n2++) { const p = P[n2]; if (p.eksi && !p.r) continue;
        if (x < p.mn[0] - MP || y < p.mn[1] - MP || z < p.mn[2] - MP || x > p.mx[0] + MP || y > p.mx[1] + MP || z > p.mx[2] + MP) continue;
        const d = uzak(p, x, y, z);
        if (p.boya) { if (d < 0) boya = [renkler[n2], Math.min(1, -d / (p.yum || h * 0.5)) * p.boya]; continue; }
        if (p.eksi) continue;
        const w = d > yum * 9 ? 1e-5 : Math.exp(-Math.max(-0.02, d) / yum); R += renkler[n2].r * w; Gx += renkler[n2].g * w; B += renkler[n2].b * w; T += w;
        if (kem && d < dk[p.kem]) dk[p.kem] = d; }
      if (!T) { R = Gx = B = T = 1; } R /= T; Gx /= T; B /= T;
      if (boya) { const q = boya[1]; R += (boya[0].r - R) * q; Gx += (boya[0].g - Gx) * q; B += (boya[0].b - B) * q; }
      let ao = 1; if (ops.ao !== 0) { let t = 0; for (const m of [0.3, 0.6, 1]) { const u = m * 0.028 * (ops.aoB || 1); t += Math.max(0, u - ornek(x + a * u, y + b * u, z + c * u)) / u; } ao = Math.max(0.35, 1 - t / 3 * (ops.ao || 1.1)); }
      // gölgede ten kızıllaşır: yeşil ve mavi daha çok kararır
      const g = ops.sicak || 0; col[i * 3] = R * Math.pow(ao, 1 - g * 0.45); col[i * 3 + 1] = Gx * ao; col[i * 3 + 2] = B * Math.pow(ao, 1 + g * 0.1);
      if (kem) { let en = 0; for (let j = 1; j < kem.length; j++) if (dk[j] < dk[en]) en = j; const w = [];
        for (let j = 0; j < kem.length; j++) if (j === en || kem[j].baba === en || kem[en].baba === j) w.push([j, Math.exp(-(dk[j] - dk[en]) / 0.016)]);
        w.sort((p, q) => q[1] - p[1]); w.length = Math.min(4, w.length); const t = w.reduce((p, q) => p + q[1], 0); w.forEach((q, j) => { si[i * 4 + j] = q[0]; sw[i * 4 + j] = q[1] / t; }); }
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(pos), 3)); geo.setAttribute("normal", new THREE.BufferAttribute(nor, 3)); geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    if (kem) { geo.setAttribute("skinIndex", new THREE.BufferAttribute(si, 4)); geo.setAttribute("skinWeight", new THREE.BufferAttribute(sw, 4)); }
    geo.setIndex(N > 65535 ? new THREE.BufferAttribute(new Uint32Array(ind), 1) : new THREE.BufferAttribute(new Uint16Array(ind), 1)); return geo;
  }
  // köşe renkli malzeme + kenar ışığı
  const mOnb = {};
  function malzeme(ad, puruz, kenar, ek) {
    if (mOnb[ad]) return mOnb[ad];
    const m = new THREE.MeshStandardMaterial(Object.assign({ vertexColors: true, roughness: puruz, metalness: 0 }, ek || {}));
    m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
      { float kn = 1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0); totalEmissiveRadiance += (diffuseColor.rgb * 0.6 + vec3(0.18, 0.2, 0.26)) * pow(kn, 3.0) * ${kenar.toFixed(2)} * (0.45 + 0.55 * clamp(normal.y + 0.3, 0.0, 1.0)); }`); };
    m.customProgramCacheKey = () => "kenar" + kenar; return mOnb[ad] = m;
  }
  const rOnb = {};
  return { yont, malzeme, renk: (s) => rOnb[s] || (rOnb[s] = new THREE.Color(s).convertSRGBToLinear()) };
})();
