/* DÖVÜŞÇÜLER — anatomik, tek parça deri yüzeyli karakterler. Hepsi özgün tasarımdır.
   Vücut iskelete bağlıdır (omuz, dirsek, bel, kalça, diz, bilek); kıyafet, saç ve aksesuar ayrı yontulur. */
const TARIF = {
  // Kaan: çivit mavisi karate kıyafeti, sakallı, bileği sargılı
  kaan:     { ten: "#d9a06e", sac: { tip: "yanlar", renk: "#2b1a10" }, ust: { tip: "gi", renk: "#27365e", renk2: "#e8e2d0" }, alt: { tip: "genis", renk: "#d8d2c2" }, kemer: "#7a1f24", sargi: "#ded6c4", sakal: "kirli", kas: 1.04 },
  // Mira: tek uzun örgü, koyu kırmızı yelek, siyah bol pantolon
  mira:     { ten: "#e8b48c", sac: { tip: "orgu", renk: "#17131a" }, ust: { tip: "cin", renk: "#8e1f3a", renk2: "#d9b25a" }, alt: { tip: "genis", renk: "#1d1c26" }, kemer: "#d9b25a", ayak: "#1a171c", kas: 0.88, kadin: true },
  bora:     { ten: "#a9693f", sac: { tip: "sifir", renk: "#1a100a" }, ust: { tip: "ciplak" }, alt: { tip: "sort", renk: "#143a3a", renk2: "#e0b040" }, eldiven: "#b3262a", ayak: "#e8e4da", sakal: "kirli", kas: 1.12 },
  sena:     { ten: "#eebc96", sac: { tip: "atkuyrugu", renk: "#6b341a" }, ust: { tip: "dobok", renk: "#eceae4", renk2: "#1c2c5c" }, alt: { tip: "genis", renk: "#eceae4" }, kemer: "#17171c", kas: 0.87, kadin: true },
  pehlivan: { ten: "#b87a4c", sac: { tip: "kisa", renk: "#17100c" }, ust: { tip: "ciplak", yag: true }, alt: { tip: "kispet", renk: "#22160e", renk2: "#a8843a" }, sakal: "biyik", kas: 1.24 },
  kenji:    { ten: "#dcae84", sac: { tip: "kel", renk: "#14141a" }, ust: { tip: "ninja", renk: "#23262f", renk2: "#5a2a78" }, alt: { tip: "genis", renk: "#23262f" }, kemer: "#5a2a78", ayak: "#14141a", maske: "#4b3566", sargi: "#3a3d48", kas: 0.96 },
  rio:      { ten: "#6e4226", sac: { tip: "rasta", renk: "#1c120c" }, ust: { tip: "ciplak" }, alt: { tip: "genis", renk: "#e9e4d6" }, kemer: "#2f8f3f", sargi: "#2f8f3f", kas: 1.02 },
  // Volkan: demirci ustası; kazınmış baş, gür sakal, deri önlük
  volkan:   { ten: "#d59a70", sac: { tip: "kel", renk: "#5a3418" }, ust: { tip: "onluk", renk: "#5b3a22", renk2: "#c98a3a" }, alt: { tip: "dar", renk: "#33363f" }, kemer: "#2a1a10", eldiven: "#4a3424", ayak: "#231710", sakal: "gur", kas: 1.36, boy: 1.06 }
};
const DUSMAN_TARIF = [
  { ten: "#6f9a3c", sac: { tip: "kel" }, ust: { tip: "yelek", renk: "#6b4428" }, alt: { tip: "sort", renk: "#4a3020" }, kemer: "#2a1c12", ekstra: ["kulak"], kas: 0.92, boy: 0.92 },
  { ten: "#c08a5c", sac: { tip: "kisa", renk: "#2a1a10" }, ust: { tip: "kapuson", renk: "#4d4234" }, alt: { tip: "genis", renk: "#3a2c20" }, kemer: "#2a1a10", maske: "#33271c", kas: 0.98 },
  { ten: "#ded8c6", sac: { tip: "kel" }, ust: { tip: "zirh", renk: "#b08434" }, alt: { tip: "sort", renk: "#8e2a2a" }, ekstra: ["kemik", "kask"], kas: 0.84 },
  { ten: "#cfc5a0", sac: { tip: "kel" }, ust: { tip: "sargi", renk: "#cfc5a0" }, alt: { tip: "dar", renk: "#bdb390" }, ekstra: ["sargi"], kas: 0.92 },
  { ten: "#7f9fb8", sac: { tip: "uzun", renk: "#9db6cc" }, ust: { tip: "zirh", renk: "#415f7c" }, alt: { tip: "dar", renk: "#27435f" }, kemer: "#22303e", sakal: "gur", ekstra: ["boynuz", "kask"], kas: 1.08 },
  { ten: "#b83a34", sac: { tip: "uzun", renk: "#17171c" }, ust: { tip: "yelek", renk: "#2c2c66" }, alt: { tip: "genis", renk: "#20204e" }, kemer: "#c9a040", ekstra: ["boynuz"], kas: 1.12 }
];
const PATRON_TARIF = [
  { ten: "#5c8c34", sac: { tip: "kel" }, ust: { tip: "zirh", renk: "#9a7028" }, alt: { tip: "sort", renk: "#4a3020" }, kemer: "#c9a040", ekstra: ["kulak", "tac"], kas: 1.25 },
  { ten: "#b67a5a", sac: { tip: "kel" }, ust: { tip: "yelek", renk: "#584026" }, alt: { tip: "genis", renk: "#3e2a18" }, kemer: "#241810", ekstra: ["tekGoz"], kas: 1.38 },
  { ten: "#8fba88", sac: { tip: "yilan", renk: "#2f8038" }, ust: { tip: "zirh", renk: "#b08434" }, alt: { tip: "dar", renk: "#22602e" }, kemer: "#b08434", kas: 1.0, kadin: true },
  { ten: "#26262c", sac: { tip: "kel" }, ust: { tip: "zirh", renk: "#c99a34" }, alt: { tip: "sort", renk: "#e2dac4" }, kemer: "#204aa8", ekstra: ["cakal"], kas: 1.2 },
  { ten: "#6c94bc", sac: { tip: "uzun", renk: "#dbe6f2" }, ust: { tip: "zirh", renk: "#33557a" }, alt: { tip: "dar", renk: "#203850" }, kemer: "#b8cede", sakal: "gur", ekstra: ["boynuz", "kask"], kas: 1.38 },
  { ten: "#9a2826", sac: { tip: "uzun", renk: "#e8e8e8" }, ust: { tip: "zirh", renk: "#1a1a20" }, alt: { tip: "genis", renk: "#4e1818" }, kemer: "#c9a040", ekstra: ["boynuz", "tac"], kas: 1.36 }
];
function tarifBul(f) {
  let t;
  if (f.h) { t = JSON.parse(JSON.stringify(TARIF[f.h.id] || TARIF.kaan));
    const kid = S.giy[f.h.id] || "", ks = (f.oyuncu || f.kostum) && kid ? KOSTUMLER.find((k) => k.id === kid) : null;
    if (ks && ks.tr) kostumUygula(t, ks.tr); }
  else t = JSON.parse(JSON.stringify(f.tarif || DUSMAN_TARIF[0]));
  return t;
}
function kostumUygula(t, k) { if (t.ust.tip !== "ciplak") t.ust.renk = k.ust; if (t.ust.renk2) t.ust.renk2 = k.ust2; t.alt.renk = k.alt; if (t.alt.renk2) t.alt.renk2 = k.ust2;
  if (t.kemer) t.kemer = k.kemer; if (t.sargi) t.sargi = k.bant; if (t.eldiven) t.eldiven = k.eldiven; if (!t.sargi && !t.eldiven) t.sargi = k.bant; }
function koyulas(renk, k = 0.78) { const c = new THREE.Color(renk); c.multiplyScalar(k); return "#" + c.getHexString(); }

/* ---------------- İSKELET ---------------- */
const OLCU = { uyluk: 0.272, baldir: 0.262, bilek: 0.032, ustKol: 0.178, onKol: 0.168 };
const KEMIK = ["kalca", "uylukL", "dizL", "uylukR", "dizR", "govde", "gogus", "omuzL", "dirsekL", "omuzR", "dirsekR", "kafa"];
const BABA = [-1, 0, 1, 0, 3, 0, 5, 6, 7, 6, 9, 6];
function iskelet(k, kadin) {
  const g = new THREE.Group(), O = {}, yap = (ad, eb, x, y, z) => { const b = new THREE.Bone(); b.position.set(x, y, z); eb.add(b); O[ad] = b; return b; };
  const om = (kadin ? 0.106 : 0.124) * (0.45 + 0.55 * k) + 0.004;
  yap("kalca", g, 0, OLCU.uyluk + OLCU.baldir + OLCU.bilek + 0.02, 0);
  for (const [s, a] of [[-1, "L"], [1, "R"]]) { yap("uyluk" + a, O.kalca, s * 0.05 * (0.5 + 0.5 * k), -0.02, 0); yap("diz" + a, O["uyluk" + a], 0, -OLCU.uyluk, 0); yap("ayak" + a, O["diz" + a], 0, -OLCU.baldir, 0); }
  yap("govde", O.kalca, 0, 0.035, 0); yap("gogus", O.govde, 0, 0.125, 0);
  for (const [s, a] of [[-1, "L"], [1, "R"]]) { yap("omuz" + a, O.gogus, s * om, 0.155, -0.006); yap("dirsek" + a, O["omuz" + a], 0, -OLCU.ustKol, 0); yap("el" + a, O["dirsek" + a], 0, -OLCU.onKol, 0); }
  yap("kafa", O.gogus, 0, 0.292, 0.012);
  return { g, O };
}
const geoDepo = {};
/* Ayrıntı düzeyi: arenada karakterler ekranda küçüktür, kaba ağ yeter; telefon modelleri çok daha hızlı kurar ve oyun daha akıcı çalışır. Bire bir dövüşte karakter büyük olduğu için ağ incedir. */
const INCE = { arena: 1.9, duel: 1.3, portre: 1.2 };
const ince = () => window.HEYKEL_INCE || 1, inceAyar = (d) => { window.HEYKEL_INCE = INCE[d]; };
function vucutGeo(t) {
  const an = JSON.stringify(t) + "@" + ince(); if (geoDepo[an]) return geoDepo[an];
  const k = t.kas || 1, kd = !!t.kadin, { g, O } = iskelet(k, kd), ten = t.ten, ex = t.ekstra || [];
  for (const [s, a] of [[-1, "L"], [1, "R"]]) { O["omuz" + a].rotation.z = s * 0.85; O["uyluk" + a].rotation.z = s * 0.14; O["dirsek" + a].rotation.x = -0.25; }
  g.updateMatrixWorld(true);
  const ters = KEMIK.map((b) => O[b].matrixWorld.clone().invert());
  const kemikler = BABA.map((b) => ({ baba: b })), F = {};
  const K = (L, b, c, y, r, e) => L.push(Object.assign({ t: "k", m: O[b].matrixWorld, kem: KEMIK.indexOf(b), c, y, r, k: 0.02 }, e || {}));
  const C = (L, b, a, z, r1, r2, r, e) => L.push(Object.assign({ t: "c", m: O[b].matrixWorld, kem: KEMIK.indexOf(b), a, b: z, r1, r2, r, k: 0.02 }, e || {}));
  const u = t.ust.tip, uR = t.ust.renk || ten, uR2 = t.ust.renk2 || koyulas(uR), aT = t.alt.tip, aR = t.alt.renk || "#333";
  const kap = ["ninja", "kapuson", "sargi", "zirh"].includes(u); // kol tamamen kapalı
  const m1 = 0.6 + 0.4 * k, kz = Math.max(0.8, k);
  /* --- DERİ --- */
  const D = [];
  K(D, "kalca", [0, -0.005, 0], [0.07 * m1, 0.056, 0.05 * m1], ten); for (const s of [-1, 1]) K(D, "kalca", [s * 0.036 * m1, -0.03, -0.03], [0.038 * m1, 0.044, 0.034], ten);
  C(D, "govde", [0, 0, 0], [0, 0.1, 0], (kd ? 0.06 : 0.07) * m1, (kd ? 0.062 : 0.077) * m1, ten, { ez: 0.76, k: 0.03 });
  K(D, "gogus", [0, 0.06, -0.006], [(kd ? 0.086 : 0.104) * m1, 0.12, 0.074 * m1], ten, { k: 0.03 });
  C(D, "gogus", [-0.075 * m1, 0.15, -0.006], [0.075 * m1, 0.15, -0.006], 0.044 * m1, 0.044 * m1, ten, { ez: 0.95, k: 0.03 });
  for (const s of [-1, 1]) {
    if (kd) K(D, "gogus", [s * 0.037, 0.082, 0.05], [0.036, 0.036, 0.034], ten, { k: 0.018 });
    else { K(D, "gogus", [s * 0.045 * m1, 0.1, 0.05 * m1], [0.052 * m1, 0.041 * kz, 0.027 * k], ten, { k: 0.011, d: [0.1, 0, s * 0.22] });
      for (let i = 0; i < 3; i++) K(D, "govde", [s * 0.0185, 0.034 + i * 0.033, 0.054 * m1], [0.018, 0.016, 0.011 * k], ten, { k: 0.0055 }); }
    K(D, "gogus", [s * 0.082 * m1, 0.045, -0.022], [0.034 * k, 0.09, 0.044 * k], ten, { k: 0.024 });
    if (["ciplak", "onluk"].includes(u)) K(D, "govde", [s * 0.056 * m1, 0.05, 0.014], [0.02, 0.06, 0.03], ten, { k: 0.02 });
    C(D, "gogus", [s * 0.018, 0.225, -0.016], [s * 0.088 * m1, 0.172, -0.016], 0.026 * m1, 0.026 * k, ten, { k: 0.022 });
    const a = s < 0 ? "L" : "R";
    K(D, "omuz" + a, [s * 0.004, -0.016, 0], [0.043 * k, 0.058 * m1, 0.046 * k], ten, { k: 0.016 });
    C(D, "omuz" + a, [0, 0, 0], [0, -OLCU.ustKol, 0], 0.031 * m1, 0.025 * m1, ten); K(D, "omuz" + a, [0, -0.095, 0.014 * k], [0.026 * k, 0.05, 0.025 * k], ten, { k: 0.011 }); K(D, "omuz" + a, [s * 0.004, -0.085, -0.016 * k], [0.027 * k, 0.058, 0.022 * k], ten, { k: 0.011 });
    C(D, "dirsek" + a, [0, 0, 0], [0, -OLCU.onKol, 0], 0.026 * m1, 0.018 * m1, ten); K(D, "dirsek" + a, [s * 0.006, -0.05, 0.003], [0.029 * k, 0.056, 0.026 * k], ten, { k: 0.014 });
    C(D, "uyluk" + a, [0, 0, 0], [0, -OLCU.uyluk, 0], 0.053 * m1, 0.034 * m1, ten); K(D, "uyluk" + a, [s * 0.006, -0.115, 0.017], [0.044 * m1, 0.105, 0.034 * m1], ten, { k: 0.018 }); K(D, "uyluk" + a, [0, -0.12, -0.02], [0.038 * m1, 0.095, 0.03 * m1], ten, { k: 0.018 });
    K(D, "diz" + a, [0, 0.002, 0.014], [0.026 * m1, 0.03, 0.023], ten, { k: 0.012 });
    C(D, "diz" + a, [0, 0, 0], [0, -OLCU.baldir, 0], 0.031 * m1, 0.021 * m1, ten); K(D, "diz" + a, [0, -0.082, -0.017], [0.033 * m1, 0.066, 0.031 * m1], ten, { k: 0.014 });
    if (t.sargi) C(D, "dirsek" + a, [0, -0.095, 0], [0, -OLCU.onKol - 0.005, 0], 0.03 * m1, 0.027 * m1, t.sargi, { k: 0.004, kir: 0.0016 });
  }
  C(D, "gogus", [0, 0.16, -0.008], [0, 0.262, 0.004], 0.041 * m1, 0.036 * m1, ten, { k: 0.022 });
  if (kd) K(D, "gogus", [0, 0.09, 0.02], [0.084, 0.05, 0.075], uR2, { boya: 1 });
  F.deri = HEYKEL.yont(D, { hucre: 0.0106, kemikler, sicak: 1, ao: 1.25 });
  /* --- ALT KIYAFET --- */
  const A = []; const gn = aT === "genis";
  if (aT === "sort") for (const [s, a] of [[-1, "L"], [1, "R"]]) { C(A, "uyluk" + a, [0, 0.01, 0], [s * 0.006, -0.19, 0], 0.066 * m1, 0.074 * m1, aR, { kir: 0.0035, alt: -0.2, k: 0.018 }); if (t.alt.renk2) { C(A, "uyluk" + a, [s * 0.055 * m1, 0.02, 0], [s * 0.066 * m1, -0.19, 0], 0.016, 0.018, t.alt.renk2, { alt: -0.2, k: 0.004 }); } }
  else for (const [s, a] of [[-1, "L"], [1, "R"]]) {
    const r = gn ? [0.068, 0.056, 0.055, 0.058] : aT === "kispet" ? [0.062, 0.047, 0.044, 0.04] : [0.06, 0.043, 0.042, 0.031], kr = gn ? 0.0025 : 0.0014;
    C(A, "uyluk" + a, [0, 0, 0], [0, -OLCU.uyluk, 0], r[0] * m1, r[1] * m1, aR, { kir: kr, k: 0.02 }); K(A, "uyluk" + a, [0, -0.11, 0.004], [0.056 * m1, 0.11, 0.055 * m1], aR, { kir: kr, k: 0.02 });
    const alt = aT === "kispet" ? -0.1 : -OLCU.baldir + (gn ? 0.012 : 0.03);
    C(A, "diz" + a, [0, 0, 0], [0, -OLCU.baldir, gn ? -0.004 : 0], r[2] * m1, r[3] * m1, aR, { kir: kr, alt, k: 0.018 }); if (!gn) K(A, "diz" + a, [0, -0.08, -0.016], [0.04 * m1, 0.07, 0.037 * m1], aR, { alt, k: 0.014 });
    if (aT === "kispet") C(A, "diz" + a, [0, -0.09, 0], [0, -0.1, 0], 0.045 * m1, 0.045 * m1, t.alt.renk2, { k: 0.003 });
  }
  K(A, "kalca", [0, -0.006, 0], [0.094 * m1, 0.066, 0.076 * m1], aR, { k: 0.02 }); for (const s of [-1, 1]) K(A, "kalca", [s * 0.04 * m1, -0.03, -0.042], [0.05 * m1, 0.054, 0.047], aR);
  if (aT === "kispet") C(A, "govde", [0, -0.005, 0], [0, 0.02, 0], 0.082 * m1, 0.08 * m1, aR, { ez: 0.8 });
  if (t.kemer) { K(A, "govde", [0, -0.012, 0], [0.09 * m1, 0.021, 0.074 * m1], t.kemer, { k: 0.004 }); K(A, "govde", [0.004, -0.014, 0.074 * m1], [0.017, 0.015, 0.012], t.kemer, { k: 0.004 }); }
  F.alt = HEYKEL.yont(A, { hucre: 0.0115, kemikler, ao: 1.1 });
  /* --- ÜST KIYAFET --- */
  const U = [];
  const gov = (p, r, e) => { C(U, "govde", [0, -0.01, 0], [0, 0.1, 0], ((kd ? 0.062 : 0.074) * m1 + p), ((kd ? 0.064 : 0.08) * m1 + p), r, Object.assign({ ez: 0.8, k: 0.03 }, e)); K(U, "gogus", [0, 0.058, -0.004], [(kd ? 0.088 : 0.107) * m1 + p, 0.124, 0.08 * m1 + p], r, Object.assign({ k: 0.03 }, e)); C(U, "gogus", [-0.075 * m1, 0.15, -0.006], [0.075 * m1, 0.15, -0.006], 0.047 * m1 + p, 0.047 * m1 + p, r, Object.assign({ k: 0.03 }, e));
    for (const s of [-1, 1]) { if (kd) K(U, "gogus", [s * 0.037, 0.082, 0.05], [0.036 + p, 0.036 + p, 0.034 + p], r, { k: 0.026 }); else K(U, "gogus", [s * 0.045 * m1, 0.1, 0.05 * m1], [0.054 * m1 + p, 0.043 + p, 0.027 * k + p], r, { k: 0.026 }); K(U, "gogus", [s * 0.082 * m1, 0.045, -0.022], [0.036 * k + p, 0.09, 0.046 * k + p], r, { k: 0.026 }); C(U, "gogus", [s * 0.018, 0.216, -0.018], [s * 0.088 * m1, 0.172, -0.016], 0.026 * m1 + p, 0.028 * k + p, r, { k: 0.022 }); } };
  const kolK = (r, uz, p, e) => { for (const [s, a] of [[-1, "L"], [1, "R"]]) { K(U, "omuz" + a, [s * 0.004, -0.016, 0], [0.045 * k + p, 0.058 * m1 + p, 0.048 * k + p], r, { k: 0.02 }); C(U, "omuz" + a, [0, 0, 0], [0, -OLCU.ustKol, 0], 0.038 * k + p, (0.032 + (uz > 0 ? 0.002 : 0.012)) * k + p, r, Object.assign({ k: 0.016, alt: uz > 0 ? undefined : -OLCU.ustKol * -uz }, e)); if (uz > 0) C(U, "dirsek" + a, [0, 0, 0], [0, -OLCU.onKol, 0], 0.032 * k + p, 0.024 * k + p, r, Object.assign({ k: 0.014, alt: -OLCU.onKol * uz }, e)); } };
  const etek = (r, uz, p) => { for (const s of [-1, 1]) C(U, "kalca", [s * 0.03, 0.03, 0], [s * 0.04 * m1, -uz, 0], 0.078 * m1 + p, 0.074 * m1 + p, r, { ez: 0.92, kir: 0.003, alt: -uz, k: 0.02 }); };
  const kes = (c, y, d) => U.push({ t: "k", m: O.gogus.matrixWorld, kem: 6, c, y, d, k: 0.004, eksi: true });
  if (u === "gi" || u === "dobok") {
    gov(0.009, uR, { kir: 0.003 }); etek(uR, 0.075, 0.008); kolK(uR, -0.97, 0.012, { kir: 0.004 });
    kes([0, 0.19, 0.1], [u === "gi" ? 0.05 : 0.036, 0.1, 0.07], [0.1, 0, 0]);
    for (const s of [-1, 1]) C(U, "gogus", [s * (u === "gi" ? 0.055 : 0.042), 0.205, 0.02], [s * 0.004, 0.062, 0.093 * m1], 0.0125, 0.0125, uR2, { k: 0.004 });
    C(U, "govde", [-0.004, 0.09, 0.076 * m1], [-0.03, -0.01, 0.07 * m1], 0.0115, 0.011, uR2, { k: 0.005 });
  } else if (u === "cin") {
    gov(0.006, uR, { kir: 0.0012 }); etek(uR, 0.1, 0.008); C(U, "gogus", [0, 0.2, -0.006], [0, 0.225, -0.002], 0.045, 0.043, uR2, { k: 0.005 });
    for (const [s, a] of [[-1, "L"], [1, "R"]]) C(U, "omuz" + a, [0, 0.004, 0], [0, -0.02, 0], 0.049 * k, 0.049 * k, uR2, { k: 0.006, alt: -0.035 });
    for (let i = 0; i < 4; i++) C(U, "gogus", [-0.014, 0.16 - i * 0.048, 0.07 + (i === 1 ? 0.014 : i === 2 ? 0.02 : 0)], [0.014, 0.16 - i * 0.048, 0.07 + (i === 1 ? 0.014 : i === 2 ? 0.02 : 0)], 0.006, 0.006, uR2, { k: 0.002 });
  } else if (u === "ninja") {
    gov(0.007, uR, { kir: 0.0028 }); etek(uR, 0.06, 0.007); kolK(uR, 0.62, 0.0105, { kir: 0.0026 }); C(U, "gogus", [0.07, 0.2, 0.03], [-0.05, 0.0, 0.092], 0.012, 0.012, uR2, { k: 0.004 }); K(U, "gogus", [0, 0.215, 0.0], [0.062, 0.03, 0.056], uR2, { k: 0.008, kir: 0.004 });
  } else if (u === "kapuson") { gov(0.009, uR, { kir: 0.004 }); etek(uR, 0.07, 0.008); kolK(uR, 0.9, 0.008, { kir: 0.004 }); K(U, "gogus", [0, 0.215, -0.02], [0.078, 0.045, 0.066], uR, { k: 0.02, kir: 0.004 }); }
  else if (u === "sargi") { gov(0.005, uR, { kir: 0.006 }); kolK(uR, 0.95, 0.004, { kir: 0.005 }); }
  else if (u === "zirh") {
    gov(0.013, uR); kolK(koyulas(uR, 0.55), 0.6, 0.009, {}); const p2 = koyulas(uR, 1.25);
    for (const [s, a] of [[-1, "L"], [1, "R"]]) { for (let i = 0; i < 3; i++) K(U, "omuz" + a, [s * 0.012, 0.012 - i * 0.03, 0], [0.06 * k, 0.024, 0.06 * k], i % 2 ? uR : p2, { k: 0.003 }); C(U, "dirsek" + a, [0, -0.045, 0], [0, -0.15, 0], 0.036 * k, 0.03 * k, uR, { k: 0.004 }); }
    for (let i = 0; i < 3; i++) K(U, "govde", [0, 0.01 + i * 0.036, 0.004], [0.088 * m1, 0.017, 0.082 * m1], i % 2 ? uR : p2, { k: 0.003 }); C(U, "gogus", [0, 0.15, 0.076 * m1], [0, 0.03, 0.09 * m1], 0.009, 0.007, p2, { k: 0.004 });
    for (const x of [-0.055, 0, 0.055]) C(U, "kalca", [x * m1, 0.0, 0.07 * m1], [x * 1.2 * m1, -0.09, 0.076 * m1], 0.026, 0.028, x ? uR : p2, { ez: 0.4, k: 0.002 });
  } else if (u === "yelek") { gov(0.009, uR, { kir: 0.003 }); kes([0, 0.08, 0.11], [0.044, 0.22, 0.09], [0, 0, 0]); }
  else if (u === "onluk") {
    C(U, "govde", [0, -0.01, 0.012], [0, 0.1, 0.012], 0.076 * m1, 0.082 * m1, uR, { ez: 0.86, k: 0.02 }); K(U, "gogus", [0, 0.035, 0.028], [0.075 * m1, 0.085, 0.068 * m1], uR, { k: 0.02 });
    for (const s of [-1, 1]) C(U, "gogus", [s * 0.05 * m1, 0.09, 0.08 * m1], [s * 0.052 * m1, 0.205, -0.005], 0.0125, 0.0125, uR2, { k: 0.004 }); K(U, "gogus", [0, 0.02, 0.1 * m1], [0.017, 0.017, 0.008], uR2, { k: 0.002 });
    for (const s of [-1, 1]) C(U, "kalca", [s * 0.03, 0.0, 0.062 * m1], [s * 0.036, -0.13, 0.066 * m1], 0.04, 0.042, uR, { ez: 0.5, k: 0.012, kir: 0.002 });
  }
  F.ust = U.length ? HEYKEL.yont(U, { hucre: 0.0104, kemikler, ao: 1.15 }) : null;
  /* --- EL (yumruk) --- */
  const E1 = []; const el = (c, y, r, e) => E1.push(Object.assign({ t: "k", c, y, r, k: 0.006 }, e)), ec = (a, b, r1, r2, r, e) => E1.push(Object.assign({ t: "c", a, b, r1, r2, r, k: 0.005 }, e));
  const eb = 0.7 + 0.3 * k;
  if (t.eldiven && t.kas > 1.3) { ec([0, 0.045, 0], [0, 0, 0], 0.036 * eb, 0.032 * eb, t.eldiven); el([0, -0.032, 0.004], [0.038 * eb, 0.042 * eb, 0.036 * eb], t.eldiven); for (let i = 0; i < 4; i++) ec([-0.026 + i * 0.0175, -0.05, 0.02], [-0.026 + i * 0.0175, -0.032, 0.036], 0.013, 0.012, t.eldiven); }
  else if (t.eldiven) { ec([0, 0.04, 0], [0, 0.002, 0], 0.029, 0.03, "#ece6da", { k: 0.003 }); el([0, -0.045, 0.005], [0.05, 0.056, 0.05], t.eldiven, { k: 0.012 }); el([0.012, -0.03, 0.045], [0.018, 0.032, 0.02], t.eldiven, { k: 0.008 }); }
  else { const r = t.sargi || ten; el([0, -0.024, 0], [0.027 * eb, 0.034 * eb, 0.02 * eb], r); for (let i = 0; i < 4; i++) { const x = (-0.021 + i * 0.0142) * eb; ec([x, -0.047 * eb, 0.0], [x, -0.05 * eb, 0.022 * eb], 0.0095 * eb, 0.0092 * eb, ten, { k: 0.003 }); ec([x, -0.05 * eb, 0.022 * eb], [x, -0.025 * eb, 0.026 * eb], 0.0092 * eb, 0.0082 * eb, ten, { k: 0.003 }); } ec([0.024 * eb, -0.012, 0.012], [0.004, -0.032 * eb, 0.036 * eb], 0.0105 * eb, 0.009 * eb, ten, { k: 0.004 }); if (t.sargi) el([0, -0.045 * eb, 0.004], [0.034 * eb, 0.012, 0.02 * eb], t.sargi, { k: 0.003 }); }
  F.el = HEYKEL.yont(E1, { hucre: 0.0052, sicak: 1, aoB: 0.5 });
  /* --- AYAK --- */
  const Y = [], ay = t.ayak || ten, yc = (a, b, r1, r2, r, e) => Y.push(Object.assign({ t: "c", a, b, r1, r2, r, k: 0.012, alt: -0.032 }, e));
  yc([0, 0.01, -0.006], [0, -0.008, -0.012], 0.024 * m1, 0.027 * m1, ay); yc([0, -0.006, 0.0], [0, -0.016, 0.07], 0.027 * m1, 0.021 * m1, ay, { ex: 1.1 });
  if (t.ayak) { yc([0, -0.014, 0.05], [0, -0.016, 0.085], 0.024 * m1, 0.022 * m1, ay, { ex: 1.25 }); if (k > 1.05) yc([0, 0.07, 0], [0, 0.0, 0], 0.035 * m1, 0.03 * m1, ay); yc([0, -0.032, -0.015], [0, -0.032, 0.085], 0.027 * m1, 0.027 * m1, koyulas(ay, 0.45), { k: 0.002, alt: -0.034, ust: -0.025, ex: 1.1 }); }
  else for (let i = 0; i < 5; i++) { const x = (-0.024 + i * 0.012) * m1; yc([x * 0.8, -0.018, 0.06], [x, -0.023, 0.093 - Math.abs(i - 1.6) * 0.004], 0.0095, 0.0085, ten, { k: 0.004 }); }
  F.ayak = HEYKEL.yont(Y, { hucre: 0.007, sicak: 1, aoB: 0.6 });
  /* --- KAFA --- */
  F.kafa = kafaGeo(t, ten, ex, kd, u, uR);
  F.ters = ters; return geoDepo[an] = F;
}
function kafaGeo(t, ten, ex, kd, u, uR) {
  const H = [], k = (c, y, r, e) => H.push(Object.assign({ t: "k", c, y, r: r || ten, k: 0.01 }, e)), c = (a, b, r1, r2, r, e) => H.push(Object.assign({ t: "c", a, b, r1, r2, r: r || ten, k: 0.01 }, e));
  const cene = kd ? 0.86 : 0.94 + ((t.kas || 1) - 1) * 0.4, sr = t.sac.renk || "#222", sac = t.sac.tip, kemik = ex.includes("kemik");
  k([0, 0.024, -0.013], [0.06, 0.064, 0.074]); k([0, -0.018, 0.016], [0.049, 0.06, 0.05], ten, { k: 0.02 });
  k([0, -0.068, 0.04], [0.021 * cene, 0.015, 0.017]); for (const s of [-1, 1]) { k([s * 0.034 * cene, -0.045, 0.01], [0.018, 0.02, 0.026]); k([s * 0.033, -0.01, 0.043], [0.017, 0.012, 0.016], ten); k([s * 0.0605, -0.002, -0.006], [0.008, 0.018, 0.012], ten, { k: 0.005, d: [0.2, s * 0.3, 0] }); }
  c([-0.028, 0.026, 0.056], [0.028, 0.026, 0.056], 0.0095, 0.0095, ten, { k: 0.01 });
  if (kemik) { for (const s of [-1, 1]) k([s * 0.023, 0.008, 0.066], [0.016, 0.014, 0.018], "#15100c", { eksi: true, k: 0.004 }); k([0, -0.02, 0.072], [0.007, 0.011, 0.012], "#15100c", { eksi: true, k: 0.003 }); for (let i = 0; i < 6; i++) c([-0.02 + i * 0.008, -0.04, 0.062], [-0.02 + i * 0.008, -0.052, 0.06], 0.0035, 0.003, "#f4eedc", { k: 0.001 });
    for (const s of [-1, 1]) k([s * 0.023, 0.008, 0.05], [0.017, 0.015, 0.02], "#15100c", { boya: 1 }); }
  else {
    if (!ex.includes("tekGoz")) for (const s of [-1, 1]) k([s * 0.0225, 0.009, 0.07], [0.015, 0.0085, 0.013], ten, { eksi: true, k: 0.009 });
    if (!ex.includes("cakal")) { c([0, 0.018, 0.06], [0, -0.017, 0.074], 0.0062, 0.0088, ten, { k: 0.009 }); for (const s of [-1, 1]) k([s * 0.0085, -0.02, 0.067], [0.0068, 0.006, 0.008], ten, { k: 0.004 }); }
    const dud = kd ? "#b5484c" : koyulas(ten, 0.78); k([0, -0.0395, 0.0605], [0.0165, 0.0042, 0.0075], dud, { k: 0.004 }); k([0, -0.0475, 0.0595], [0.0145, 0.0048, 0.0075], dud, { k: 0.004 }); c([-0.016, -0.0435, 0.068], [0.016, -0.0435, 0.068], 0.0017, 0.0017, "#3a1414", { boya: 0.9 });
  }
  const kasR = sac === "kel" ? koyulas(ten, 0.35) : sr;
  if (!kemik && !ex.includes("tekGoz")) for (const s of [-1, 1]) c([s * 0.0095, 0.0235, 0.0675], [s * 0.036, 0.0295, 0.056], kd ? 0.0026 : 0.0042, 0.0022, kasR, { k: 0.001 });
  // sakal
  if (t.sakal === "kirli") { k([0, -0.05, 0.02], [0.055, 0.036, 0.06], koyulas(sr, 1), { boya: 0.62, yum: 0.012 }); k([0, -0.028, 0.068], [0.02, 0.006, 0.012], sr, { boya: 0.6, yum: 0.005 }); }
  if (t.sakal === "gur" || t.sakal === "sakal") { k([0, -0.072, 0.036], [0.042, 0.042, 0.034], sr, { k: 0.008, kir: 0.0028 }); for (const s of [-1, 1]) { c([s * 0.053, -0.005, 0.01], [s * 0.034, -0.058, 0.032], 0.0095, 0.02, sr, { k: 0.008, kir: 0.0028 }); c([s * 0.004, -0.03, 0.072], [s * 0.026, -0.044, 0.056], 0.0068, 0.005, sr, { k: 0.003 }); } c([0, -0.09, 0.04], [0, -0.125, 0.045], 0.027, 0.009, sr, { k: 0.01, kir: 0.003 }); }
  if (t.sakal === "biyik") for (const s of [-1, 1]) { c([s * 0.003, -0.0305, 0.0735], [s * 0.025, -0.038, 0.06], 0.0074, 0.0056, sr, { k: 0.003 }); c([s * 0.025, -0.038, 0.06], [s * 0.041, -0.026, 0.05], 0.0054, 0.0018, sr, { k: 0.003 }); }
  if (t.maske) { k([0, -0.034, 0.019], [0.06, 0.055, 0.0645], t.maske, { k: 0.004, kir: 0.0012 }); k([0, -0.018, 0.067], [0.02, 0.022, 0.017], t.maske, { k: 0.01 }); }
  // saç
  const kep = (kal = 0.006, al = 0.0) => { k([0, 0.031, -0.02], [0.062 + kal, 0.062 + kal, 0.073 + kal], sr, { k: 0.003, kir: 0.0014, d: [-0.28, 0, 0], alt: al }); };
  const tut = (a, b, r1, r2) => c(a, b, r1, r2, sr, { k: 0.005 });
  const kask = ex.includes("kask"), ort = kask || u === "kapuson" || u === "ninja";
  if (!ort) {
    if (sac === "yanlar") { k([0, 0.018, -0.022], [0.0625, 0.05, 0.07], koyulas(sr, 1.2), { k: 0.002, alt: -0.014 }); kep(0.004, 0.026); for (let i = 0; i < 9; i++) { const x = -0.04 + i * 0.01; tut([x, 0.078, 0.02], [x * 1.1 + 0.012, 0.1 - Math.abs(i - 4) * 0.002, -0.03 + (i % 3) * 0.008], 0.014, 0.007); tut([x * 0.9, 0.07, 0.042], [x + 0.014, 0.094 - Math.abs(i - 4) * 0.003, 0.05], 0.0115, 0.004); } }
    else if (sac === "sifir") k([0, 0.028, -0.018], [0.0622, 0.0625, 0.0735], sr, { k: 0.002, alt: 0.004, d: [-0.25, 0, 0] });
    else if (sac === "kisa") { kep(0.004, 0.0); for (let i = 0; i < 7; i++) tut([-0.036 + i * 0.012, 0.075, 0.034], [-0.03 + i * 0.012, 0.068, 0.056], 0.012, 0.006); }
    else if (sac === "atkuyrugu" || sac === "orgu") { kep(0.004, -0.002); for (const s of [-1, 1]) { tut([s * 0.012, 0.086, 0.028], [s * 0.052, 0.03, 0.046], 0.012, 0.007); tut([s * 0.052, 0.03, 0.046], [s * 0.054, -0.03, 0.036], 0.007, 0.0025); } k([0, sac === "orgu" ? -0.01 : 0.05, -0.092], [0.02, 0.018, 0.018], sac === "orgu" ? "#d9b25a" : koyulas(sr, 0.6), { k: 0.004 }); }
    else if (sac === "uzun" || sac === "rasta" || sac === "yilan") { kep(0.006, 0.0); if (sac === "uzun") for (let i = 0; i < 9; i++) { const a = -1.9 + i * 0.475; tut([Math.sin(a) * 0.056, 0.03, -0.015 - Math.cos(a) * 0.055], [Math.sin(a) * 0.075, -0.12 - Math.cos(a) * 0.03, -0.03 - Math.cos(a) * 0.06], 0.019, 0.009); }
      if (sac === "rasta") { for (let i = 0; i < 12; i++) { const a = i * 0.55; k([Math.sin(a) * 0.045, 0.082 + (i % 2) * 0.006, -0.02 + Math.cos(a) * 0.045], [0.013, 0.012, 0.013], sr, { k: 0.003 }); } k([0, 0.045, -0.082], [0.03, 0.022, 0.02], "#2f8f3f", { k: 0.003 }); }
      if (sac === "yilan") for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283, x = Math.sin(a), z = Math.cos(a); tut([x * 0.045, 0.06, z * 0.05 - 0.015], [x * 0.085, 0.085 + (i % 2) * 0.022, z * 0.085 - 0.015], 0.012, 0.0095); tut([x * 0.085, 0.085 + (i % 2) * 0.022, z * 0.085 - 0.015], [x * 0.1, 0.055 + (i % 2) * 0.03, z * 0.1 - 0.01], 0.0095, 0.007); } }
  }
  if (u === "kapuson") { k([0, 0.02, -0.018], [0.075, 0.083, 0.085], uR, { k: 0.006, kir: 0.003 }); k([0, -0.004, 0.075], [0.048, 0.062, 0.05], null, { eksi: true, k: 0.012, r: null }); k([0, 0.0, 0.03], [0.048, 0.06, 0.05], ten, { k: 0.002 }); }
  if (u === "ninja") { k([0, 0.026, -0.015], [0.066, 0.068, 0.079], uR, { k: 0.003, kir: 0.0012, alt: 0.0, d: [-0.28, 0, 0] }); k([0, -0.02, -0.02], [0.062, 0.05, 0.066], uR, { k: 0.01 }); c([-0.04, 0.047, 0.05], [0.04, 0.047, 0.05], 0.012, 0.012, "#8a8f9c", { k: 0.003, ez: 0.8 }); }
  if (kask) { k([0, 0.034, -0.013], [0.071, 0.068, 0.082], "#8d96a0", { k: 0.003, alt: 0.0, d: [-0.12, 0, 0] }); k([0, 0.024, -0.011], [0.075, 0.011, 0.087], "#b08434", { k: 0.003 }); c([0, 0.03, 0.074], [0, -0.012, 0.082], 0.0075, 0.006, "#b08434", { k: 0.003 }); c([0, 0.1, -0.012], [0, 0.112, -0.012], 0.012, 0.004, "#b08434"); }
  if (ex.includes("boynuz")) for (const s of [-1, 1]) { c([s * 0.052, 0.065, 0.004], [s * 0.095, 0.09, 0.008], 0.0165, 0.0125, "#e6dcc0", { k: 0.004 }); c([s * 0.095, 0.09, 0.008], [s * 0.105, 0.14, 0.018], 0.0125, 0.0035, "#e6dcc0", { k: 0.004 }); }
  if (ex.includes("kulak")) for (const s of [-1, 1]) c([s * 0.055, 0.0, -0.005], [s * 0.125, 0.026, -0.03], 0.016, 0.004, ten, { ez: 0.6 });
  if (ex.includes("tac")) { k([0, 0.066, -0.013], [0.066, 0.013, 0.078], "#d9a93a", { k: 0.002 }); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; c([Math.sin(a) * 0.063, 0.07, Math.cos(a) * 0.074 - 0.013], [Math.sin(a) * 0.068, 0.1 + (i ? 0 : 0.014), Math.cos(a) * 0.08 - 0.013], 0.0085, 0.003, "#d9a93a", { k: 0.003 }); } k([0, 0.07, 0.066], [0.008, 0.01, 0.006], "#a01828", { k: 0.001 }); }
  if (ex.includes("cakal")) { c([0, -0.004, 0.05], [0, -0.032, 0.135], 0.034, 0.014, ten, { k: 0.014 }); k([0, -0.025, 0.148], [0.009, 0.007, 0.007], "#0c0c10", { k: 0.003 }); for (const s of [-1, 1]) { c([s * 0.034, 0.07, -0.015], [s * 0.048, 0.17, -0.02], 0.021, 0.004, ten, { ez: 0.6 }); c([s * 0.056, 0.01, 0.01], [s * 0.062, -0.12, 0.03], 0.018, 0.022, "#c99a34", { k: 0.004, kir: 0.002 }); } k([0, 0.05, -0.02], [0.07, 0.03, 0.082], "#c99a34", { k: 0.004 }); }
  return HEYKEL.yont(H, { hucre: 0.0056, sicak: 1, ao: 1.15, aoB: 0.55 });
}
/* ---------------- MODEL ---------------- */
let yuvGeo = null;
function vucutYap(t, isaretRenk) {
  const F = vucutGeo(t), k = t.kas || 1, { g, O } = iskelet(k, !!t.kadin), kok = new THREE.Group(), ex = t.ekstra || []; kok.add(g);
  const deriM = HEYKEL.malzeme(t.ust.yag ? "deriY" : "deri", t.ust.yag ? 0.27 : 0.55, 0.75, { skinning: true }), kumM = HEYKEL.malzeme(t.ust.tip === "zirh" ? "zirh" : "kumas", t.ust.tip === "zirh" ? 0.38 : 0.92, 0.5, { skinning: true, metalness: t.ust.tip === "zirh" ? 0.45 : 0 }), kumA = HEYKEL.malzeme("kumas", 0.92, 0.5, { skinning: true }), sertM = HEYKEL.malzeme("sert", 0.55, 0.7), eldM = HEYKEL.malzeme("eldiven", 0.33, 0.6);
  const sk = new THREE.Skeleton(KEMIK.map((b) => O[b]), F.ters);
  for (const [geo, m] of [[F.deri, deriM], [F.alt, kumA], [F.ust, kumM]]) if (geo) { const s = new THREE.SkinnedMesh(geo, m); s.castShadow = s.receiveShadow = true; s.frustumCulled = false; s.bind(sk, new THREE.Matrix4()); kok.add(s); }
  // kafa kemiği ara modelde boyunla birlikte döner
  const sert = (geo, m, eb, sx = 1) => { const s = new THREE.Mesh(geo, m); s.scale.x = sx; s.castShadow = s.receiveShadow = true; eb.add(s); return s; };
  sert(F.kafa, sertM, O.kafa); sert(F.el, t.eldiven ? eldM : sertM, O.elL, -1); sert(F.el, t.eldiven ? eldM : sertM, O.elR); sert(F.ayak, sertM, O.ayakL, -1); sert(F.ayak, sertM, O.ayakR);
  // gözler
  if (!yuvGeo) yuvGeo = new THREE.SphereGeometry(1, 14, 10);
  const kure = (r, x, y, z, sx, sy, sz, parla) => { const m = new THREE.Mesh(yuvGeo, gozMat(r, parla)); m.position.set(x, y, z); m.scale.set(sx, sy, sz); O.kafa.add(m); return m; };
  if (ex.includes("tekGoz")) { kure("#f0ead8", 0, 0.012, 0.05, 0.026, 0.02, 0.022); kure("#8a5a1a", 0, 0.012, 0.0655, 0.011, 0.011, 0.008); kure("#0a0808", 0, 0.012, 0.0705, 0.0055, 0.0055, 0.0045); }
  else if (ex.includes("kemik")) for (const s of [-1, 1]) kure("#ff8a2a", s * 0.023, 0.008, 0.054, 0.0045, 0.0045, 0.004, true);
  else { const par = ex.includes("cakal") || ex.includes("boynuz"), iris = par ? "#ffb52a" : t.goz || (t.kadin ? "#5a3a1a" : "#3a2412"); for (const s of [-1, 1]) { kure("#f3eee6", s * 0.0225, 0.0085, 0.0515, 0.0115, 0.0085, 0.0105); kure(iris, s * 0.0215, 0.0085, 0.0595, 0.0048, 0.0052, 0.0036, par); kure("#080606", s * 0.0215, 0.0085, 0.0617, 0.0025, 0.0027, 0.0022); const kp = kure(koyulas(t.ten, 0.55), s * 0.0225, 0.0135, 0.0515, 0.0127, 0.0058, 0.0118); kp.rotation.z = s * 0.12; } }
  // savrulan parçalar: örgü, at kuyruğu, rasta, kuşak uçları, ninja atkısı
  const sark = [];
  const sarkan = (eb, x, y, z, geo, m, agir) => { const s = new THREE.Group(); s.position.set(x, y, z); eb.add(s); sert(geo, m, s); sark.push({ g: s, v: 0, a: 0, agir }); };
  const kumR = HEYKEL.malzeme("kumasR", 0.9, 0.5), sr = t.sac.renk;
  const zin = (ad, L, h) => { const an = ad + "@" + ince(); return geoDepo[an] || (geoDepo[an] = HEYKEL.yont(L, { hucre: h, ao: 0 })); };
  if (t.sac.tip === "orgu") { const L = []; for (let i = 0; i < 9; i++) L.push({ t: "k", c: [(i % 2 ? 1 : -1) * 0.005, -0.012 - i * 0.028, 0], y: [0.0165 - i * 0.0006, 0.02, 0.015], d: [0, 0, (i % 2 ? 1 : -1) * 0.5], r: sr, k: 0.003 }); L.push({ t: "c", a: [0, -0.26, 0], b: [0, -0.3, 0], r1: 0.01, r2: 0.003, r: "#d9b25a", k: 0.002 }); sarkan(O.kafa, 0, -0.01, -0.098, zin("orgu" + sr, L, 0.006), sertM, 1); }
  if (t.sac.tip === "atkuyrugu") { const L = []; for (let i = 0; i < 7; i++) { const x = (i - 3) * 0.006; L.push({ t: "c", a: [x * 0.5, 0, 0], b: [x * 1.6, -0.12, -0.01 + (i % 2) * 0.012], r1: 0.012, r2: 0.013, r: sr, k: 0.006 }, { t: "c", a: [x * 1.6, -0.12, -0.01 + (i % 2) * 0.012], b: [x * 0.8, -0.215 - (i % 3) * 0.012, 0.0], r1: 0.013, r2: 0.003, r: sr, k: 0.006 }); } sarkan(O.kafa, 0, 0.05, -0.105, zin("atk" + sr, L, 0.0062), sertM, 0.8); }
  if (t.sac.tip === "rasta") { const L = []; for (let i = 0; i < 11; i++) { const a = -1.5 + i * 0.3; L.push({ t: "c", a: [Math.sin(a) * 0.028, 0, 0], b: [Math.sin(a) * 0.07, -0.17 - Math.cos(a) * 0.05, -0.02 * Math.cos(a) - (i % 2) * 0.016], r1: 0.0088, r2: 0.0074, r: i % 4 === 1 ? "#4a2e1c" : sr, k: 0.002, kir: 0.001 }); } sarkan(O.kafa, 0, 0.035, -0.085, zin("rasta" + sr, L, 0.0062), sertM, 0.9); }
  if (t.kemer && t.ust.tip !== "onluk" && t.alt.tip !== "kispet") for (const s of [-1, 1]) sarkan(O.kalca, s * 0.012, 0.02, 0.078 * (0.6 + 0.4 * k), zin("kus" + t.kemer + s, [{ t: "c", a: [0, 0, 0], b: [s * 0.02, -0.15 - (s > 0 ? 0.03 : 0), 0.006], r1: 0.012, r2: 0.0135, ez: 0.42, r: t.kemer, k: 0.002 }], 0.006), kumR, 1.2);
  if (t.ust.tip === "ninja") for (const s of [-1, 1]) sarkan(O.gogus, s * 0.02, 0.21, -0.055, zin("atki" + t.ust.renk2 + s, [{ t: "c", a: [0, 0, 0], b: [s * 0.02, -0.26 - (s > 0 ? 0.05 : 0), -0.02], r1: 0.017, r2: 0.024, ez: 0.3, kir: 0.002, r: t.ust.renk2, k: 0.002 }], 0.0075), kumR, 0.5);
  if (t.boy) g.scale.setScalar(t.boy);
  const kalkan = new THREE.Mesh(R3.geo.kure, new THREE.MeshBasicMaterial({ color: hex("#9fefff"), transparent: true, opacity: 0.25, depthWrite: false })); kalkan.scale.setScalar(0.8); kalkan.position.y = 0.6; kalkan.visible = false; kok.add(kalkan);
  const isaret = new THREE.Mesh(new THREE.RingGeometry(0.26, 0.34, 24), new THREE.MeshBasicMaterial({ color: hex(isaretRenk || "#fff"), transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false })); isaret.rotation.x = -Math.PI / 2; isaret.position.y = 0.02; kok.add(isaret);
  const isikYap = (eb) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: isikDoku(), color: 0x7fd4ff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); s.scale.setScalar(0.42); s.position.y = -0.03; eb.add(s); return s; };
  const bomba = new THREE.Group(); { const b = new THREE.Mesh(yuvGeo, gozMat("#222222")); b.scale.setScalar(0.07); bomba.add(b); } bomba.position.y = -0.06; bomba.visible = false; O.elR.add(bomba);
  return { kok, g, O, sark, kalkan, isaret, isikL: isikYap(O.elL), isikR: isikYap(O.elR), bomba, faz: Math.random() * 6, yaw: null, spin: 0, boy: t.boy || 1, iz: [] };
}
const gozOnb = {};
function gozMat(r, parla) { const k = r + (parla ? 1 : 0); return gozOnb[k] || (gozOnb[k] = parla ? new THREE.MeshBasicMaterial({ color: HEYKEL.renk(r) }) : new THREE.MeshStandardMaterial({ color: HEYKEL.renk(r), roughness: 0.25 })); }
let _isik = null;
function isikDoku() { if (_isik) return _isik; const c = kanvas(64, 64), x = c.getContext("2d"), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.25, "rgba(255,255,255,.65)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return _isik = new THREE.CanvasTexture(c); }
function dovuscu3D(f) { inceAyar(mac && mac.mod === "duel" ? "duel" : "arena"); const m = vucutYap(tarifBul(f), f.renk); if (f.olcek && f.olcek !== 1) m.kok.scale.setScalar(f.olcek); R3.sahne.add(m.kok); return m; }

/* ================================================================
   HAREKET — poz tabanlı: hazırlık → vuruş → geri toplanma
   Alanlar: oL/oR omuz [ileri-, _, yana], dL/dR dirsek, kL/kR kalça, zL/zR diz,
   gx geriye yatma, gy bel dönüşü (- sağ omuz öne), gz yana eğilme, hy kalça dönüşü, il öne hamle, kx/ky kafa
   ================================================================ */
const POZ0 = { oL: [-0.95, 0, -0.1], oR: [-0.55, 0, 0.22], dL: -1.55, dR: -2.1, kL: [-0.5, 0, -0.1], kR: [0.34, 0, 0.16], zL: 0.62, zR: 0.6, gx: -0.12, gy: 0.35, gz: 0, hy: 0.15, il: 0, kx: 0.05, ky: -0.35 };
const DURUS = {
  kaan: { oL: [-1.25, 0, -0.05], dL: -0.85, oR: [-0.1, 0, 0.25], dR: -1.95, kL: [-0.68, 0, -0.1], zL: 0.9, kR: [0.52, 0, 0.15], zR: 0.55 },
  mira: { oL: [-1.5, 0, -0.1], dL: -0.55, oR: [-0.8, 0, 0.35], dR: -1.7, kL: [-0.35, 0, -0.05], zL: 0.45, kR: [0.1, 0, 0.2], zR: 0.95, gx: 0 },
  bora: { oL: [-1.0, 0, 0.12], dL: -2.05, oR: [-0.85, 0, -0.1], dR: -2.35, kL: [-0.32, 0, -0.1], zL: 0.45, kR: [0.3, 0, 0.16], zR: 0.5, gx: -0.2, ziplak: 1.6 },
  sena: { oL: [-0.7, 0, 0.0], dL: -1.5, oR: [-0.6, 0, 0.15], dR: -1.9, kL: [-0.4, 0, -0.05], zL: 0.35, kR: [0.3, 0, 0.12], zR: 0.35, gx: 0.04, hy: 0.45, ziplak: 1.8 },
  pehlivan: { oL: [-0.95, 0, -0.4], dL: -0.75, oR: [-0.9, 0, 0.45], dR: -0.85, kL: [-0.75, 0, -0.32], zL: 1.05, kR: [-0.1, 0, 0.34], zR: 0.95, gx: -0.42, gy: 0.1, ky: -0.1, kx: -0.25 },
  kenji: { oL: [-1.35, 0, 0.2], dL: -1.3, oR: [0.5, 0, 0.35], dR: -1.3, kL: [-0.95, 0, -0.1], zL: 1.35, kR: [0.5, 0, 0.2], zR: 0.9, gx: -0.35, gy: 0.5, kx: -0.2 },
  rio: { ginga: true, oL: [-1.1, 0, 0.1], dL: -1.5, oR: [-0.3, 0, 0.5], dR: -1.2, kL: [-0.7, 0, -0.1], zL: 1.0, kR: [0.5, 0, 0.2], zR: 0.7, gx: -0.2 },
  volkan: { oL: [-0.75, 0, -0.35], dL: -1.5, oR: [-0.6, 0, 0.45], dR: -1.6, kL: [-0.4, 0, -0.25], zL: 0.55, kR: [0.12, 0, 0.3], zR: 0.45, gx: -0.12 },
  karahan: { oL: [-0.5, 0, -0.35], dL: -0.9, oR: [-0.35, 0, 0.4], dR: -1.0, kL: [-0.25, 0, -0.16], zL: 0.3, kR: [0.2, 0, 0.2], zR: 0.3, gx: 0.06 }
};
const POZ = {
  yumrukH: { oR: [0.35, 0, 0.35], dR: -2.0, oL: [-1.2, 0, -0.1], dL: -1.2, gy: 1.0, hy: 0.4, gx: 0.05, il: -0.04, kL: [-0.35, 0, -0.1], zL: 0.5, kR: [0.2, 0, 0.16], zR: 0.75 },
  yumruk: { oR: [-1.6, 0, 0.72], dR: -0.02, oL: [-0.5, 0, -0.35], dL: -2.2, gy: -0.8, hy: -0.35, gx: -0.22, il: 0.15, kL: [-0.85, 0, -0.1], zL: 0.95, kR: [0.72, 0, 0.12], zR: 0.22, ky: 0.7 },
  kroseH: { oL: [-0.4, 0, -0.9], dL: -1.6, gy: -0.7, il: 0, gx: 0 },
  krose: { oL: [-1.5, 0, -0.25], dL: -0.75, oR: [-0.6, 0, 0.1], dR: -2.3, gy: 1.15, hy: 0.6, gx: -0.12, il: 0.12, kL: [-0.65, 0, -0.1], zL: 0.7, kR: [0.55, 0, 0.12], zR: 0.35, ky: -0.9 },
  tekmeH: { kR: [-1.35, 0, 0.35], zR: 2.0, kL: [0.0, 0, -0.05], zL: 0.35, gx: 0.15, gy: 0.4, oL: [-0.9, 0, -0.2], oR: [-0.8, 0, 0.4], hy: 0.1 },
  tekme: { kR: [-2.3, 0, 0.75], zR: 0.02, kL: [0.12, 0, -0.1], zL: 0.12, gx: 0.62, gy: 0.35, gz: 0.1, hy: -0.75, oL: [-0.35, 0, -0.75], dL: -0.9, oR: [0.5, 0, 0.7], dR: -0.6, il: 0.1, ky: 0.3, kx: -0.3 },
  comel: { kL: [-1.55, 0, -0.22], zL: 2.05, kR: [-0.55, 0, 0.32], zR: 2.2, gx: -0.42, oL: [-1.15, 0, 0], dL: -1.8, oR: [-0.8, 0, 0.1], dR: -2.1, kx: -0.3 },
  cyumrukH: { oR: [0.2, 0, 0.3], dR: -2.0, gy: 0.8 }, cyumruk: { oR: [-1.35, 0, 0.6], dR: -0.03, gy: -0.7, il: 0.12, oL: [-0.7, 0, -0.2], dL: -2.1, ky: 0.6 },
  supurmeH: { kR: [-0.7, 0, 0.7], zR: 1.9, gy: 0.6 }, supurme: { kR: [-1.5, 0, 0.55], zR: 0.03, kL: [-1.5, 0, -0.4], zL: 2.35, gx: -0.1, gy: 0.5, hy: -0.4, oL: [-0.2, 0, -0.8], dL: -0.4, oR: [0.3, 0, 0.8], dR: -0.4, il: 0.12 },
  havaY: { oR: [-1.05, 0, 0.55], dR: -0.03, oL: [-0.5, 0, -0.6], dL: -1.6, gx: -0.5, gy: -0.6, kL: [-1.5, 0, 0], zL: 2.0, kR: [-0.5, 0, 0], zR: 1.8 },
  havaT: { kR: [-1.18, 0, 0.35], zR: 0.02, kL: [-1.2, 0, 0], zL: 2.2, gx: 0.4, hy: -0.4, gy: 0.3, oL: [-1.6, 0, -0.5], dL: -0.8, oR: [0.4, 0, 0.7], dR: -0.6 },
  zipla: { kL: [-1.5, 0, -0.05], zL: 2.0, kR: [-0.7, 0, 0.1], zR: 1.9, oL: [-1.5, 0, -0.3], dL: -1.2, oR: [-0.4, 0, 0.5], dR: -1.5, gx: -0.2 },
  gard: { oL: [-1.55, 0, 0.35], dL: -2.05, oR: [-1.5, 0, -0.3], dR: -2.1, gx: 0.08, gy: 0.05, kL: [-0.45, 0, -0.1], zL: 0.75, kR: [0.55, 0, 0.15], zR: 0.6, kx: -0.3, ky: 0, il: -0.05 },
  hasar1: { gx: 0.55, kx: 0.7, gy: -0.45, oL: [-0.2, 0, -0.75], dL: -0.7, oR: [0.4, 0, 0.7], dR: -0.6, kL: [-0.5, 0, -0.1], zL: 0.35, kR: [0.5, 0, 0.15], zR: 0.65, il: -0.1 },
  hasar2: { gx: -0.75, kx: -0.5, gy: 0.3, oL: [-0.7, 0, 0.3], dL: -1.6, oR: [-0.6, 0, -0.2], dR: -1.7, kL: [-0.6, 0, -0.1], zL: 0.9, kR: [0.4, 0, 0.15], zR: 1.0, il: -0.12 },
  ucus: { gx: 0.65, kx: 0.6, gy: 0, oL: [-2.4, 0, -0.6], dL: -0.5, oR: [-2.2, 0, 0.6], dR: -0.5, kL: [-0.9, 0, -0.15], zL: 0.9, kR: [-0.35, 0, 0.2], zR: 0.6, hy: 0 },
  yerde: { gx: 0.05, kx: 0.1, gy: 0, hy: 0, oL: [-0.3, 0, -1.2], dL: -0.5, oR: [-0.2, 0, 1.1], dR: -0.7, kL: [-0.45, 0, -0.15], zL: 0.9, kR: [-0.02, 0, 0.2], zR: 0.1 },
  kiH: { oL: [0.15, 0, 0.35], dL: -1.6, oR: [0.4, 0, 0.1], dR: -1.7, gy: 1.05, hy: 0.4, gx: 0, kL: [-0.4, 0, -0.1], zL: 0.7, kR: [0.2, 0, 0.2], zR: 0.9, ky: -0.9 },
  ki: { oL: [-1.5, 0, 0.32], dL: -0.12, oR: [-1.5, 0, -0.22], dR: -0.12, gy: 0, hy: 0, gx: -0.35, il: 0.12, kL: [-1.0, 0, -0.1], zL: 1.15, kR: [0.8, 0, 0.12], zR: 0.3, ky: 0 },
  aparkatH: { kL: [-1.3, 0, -0.1], zL: 1.8, kR: [-0.3, 0, 0.2], zR: 1.8, oR: [0.3, 0, 0.3], dR: -1.3, gy: 0.8, gx: -0.4 },
  aparkat: { oR: [-2.95, 0, 0.12], dR: -0.25, oL: [-0.2, 0, -0.35], dL: -1.8, gy: -0.9, gx: 0.2, kL: [-1.5, 0, 0], zL: 1.9, kR: [0.15, 0, 0.1], zR: 0.35, kx: 0.4 },
  kasirga: { kR: [-1.45, 0, 0.5], zR: 0.02, kL: [0.05, 0, -0.1], zL: 0.7, gx: 0.3, oL: [-0.5, 0, -1.0], dL: -0.7, oR: [-0.5, 0, 1.0], dR: -0.7 },
  taklaP: { kR: [-2.3, 0, 0.1], zR: 0.05, kL: [-0.4, 0, -0.1], zL: 1.7, gx: 0.6, oL: [-2.6, 0, -0.4], dL: -0.15, oR: [-2.6, 0, 0.4], dR: -0.15 },
  tut: { oL: [-1.45, 0, -0.05], dL: -0.35, oR: [-1.45, 0, 0.1], dR: -0.35, gx: -0.4, gy: 0, hy: 0, il: 0.14, kL: [-0.95, 0, -0.2], zL: 1.15, kR: [0.6, 0, 0.2], zR: 0.5, ky: 0 },
  firlat: { oL: [-2.9, 0, -0.1], dL: -0.4, oR: [-2.9, 0, 0.1], dR: -0.4, gx: 0.6, gy: 0.7, kL: [-0.5, 0, -0.25], zL: 0.7, kR: [0.1, 0, 0.3], zR: 0.7, kx: 0.4 },
  sokH: { oL: [-2.95, 0, 0.12], dL: -0.5, oR: [-2.95, 0, -0.12], dR: -0.5, gx: 0.4, gy: 0, hy: 0, kL: [-0.2, 0, -0.3], zL: 0.3, kR: [0.05, 0, 0.35], zR: 0.3, kx: 0.3, ky: 0 },
  sok: { oL: [-1.0, 0, 0.12], dL: -0.1, oR: [-1.0, 0, -0.12], dR: -0.1, gx: -0.95, gy: 0, hy: 0, kL: [-1.4, 0, -0.35], zL: 1.75, kR: [-0.35, 0, 0.4], zR: 1.7, kx: -0.5, ky: 0 },
  basma: { kL: [-1.7, 0, -0.35], zL: 1.7, kR: [-1.7, 0, 0.35], zR: 1.7, oL: [-2.7, 0, -0.5], dL: -0.5, oR: [-2.7, 0, 0.5], dR: -0.5, gx: -0.2 },
  omuz: { gx: -0.8, gy: -1.0, hy: -0.5, oR: [-0.5, 0, 0.15], dR: -2.3, oL: [-0.7, 0, -0.1], dL: -2.0, il: 0.12, kL: [-1.05, 0, -0.1], zL: 0.95, kR: [0.75, 0, 0.1], zR: 0.5, ky: 0.9 },
  kazan: { oR: [-3.0, 0, 0.25], dR: -0.35, oL: [-0.1, 0, -0.35], dL: -1.9, gx: 0.15, gy: -0.15, hy: 0, kL: [-0.12, 0, -0.14], zL: 0.1, kR: [0.1, 0, 0.16], zR: 0.1, kx: 0.2, ky: 0 },
  kazan2: { oL: [-0.65, 0, 0.35], dL: -1.95, oR: [-0.62, 0, -0.35], dR: -1.95, gx: 0.12, gy: 0, hy: 0, kL: [-0.06, 0, -0.18], zL: 0.06, kR: [0.06, 0, 0.18], zR: 0.06, kx: -0.05, ky: 0 },
  yukari: { oL: [-2.75, 0, -0.45], dL: -0.6, oR: [-2.75, 0, 0.45], dR: -0.6, gx: 0.25, gy: 0, hy: 0, kL: [-0.15, 0, -0.2], zL: 0.15, kR: [0.05, 0, 0.22], zR: 0.15, kx: 0.35, ky: 0 }
};
const KAZANMA = { kaan: "kazan2", mira: "kazan", bora: "yukari", sena: "kazan", pehlivan: "yukari", kenji: "kazan2", rio: "yukari", volkan: "yukari", karahan: "kazan2" };
function yaklas(o, hedef, hiz, dt) { return o + (hedef - o) * Math.min(1, dt * hiz); }
const _kar = (a, b, t) => Array.isArray(a) ? [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t] : a + (b - a) * t;
function pozKar(P, Q, t) { if (t > 0) for (const k in Q) if (P[k] !== undefined) P[k] = _kar(P[k], Q[k], t); return P; }
const yum = (t) => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
// saldırı zaman çizgisi: hazırlan (H) → vur (V) → tut → toplan
function vurusPoz(P, H, V, t, a) {
  const h = a.bas * 0.55;
  if (t < h) pozKar(P, H, yum(t / h));
  else if (t < a.bas) { pozKar(P, H, 1); pozKar(P, V, yum((t - h) / (a.bas - h))); }
  else { const tut = a.bas + a.akt + a.top * 0.3; pozKar(P, V, t < tut ? 1 : 1 - yum((t - tut) / Math.max(0.05, a.top * 0.7))); }
}
function animDovus(f, m, dt) {
  const k = m.kok, O = m.O;
  k.visible = !f.olu && !(f.gorunmez > 0) && !(f.koru > 0 && !f.d && Math.floor(zaman * 14) % 2 === 0); if (f.olu) return;
  const id = f.h ? f.h.id : "", D = DURUS[id] || {}, P = JSON.parse(JSON.stringify(Object.assign({}, POZ0, D)));
  k.position.set(X3(f.x), Y3(f.y), 0); m.isaret.visible = !mac.demo && f.ko <= 0 && !f.d;
  const hedefYaw = f.yon > 0 ? 1.17 : -1.17; m.yaw = m.yaw === null ? hedefYaw : yaklas(m.yaw, hedefYaw, 16, dt);
  const yuru = f.yuruT > 0, d = f.d ? f.durum : null;
  m.faz += dt * (yuru ? 9.5 * Math.min(1.25, f.hiz || 1) : 3.4 * (D.ziplak || 1));
  const s = Math.sin(m.faz), nefes = s * 0.5 + 0.5; let hz = 13, donus = 0, yerdeMi = f.yerde, yanYat = 0;
  // nefes alıp verme ve gard sallanması
  P.gx += s * 0.035; P.oL[0] += s * 0.07; P.oR[0] -= s * 0.05; P.dL += s * 0.05; P.zL += nefes * 0.12; P.zR += nefes * 0.12; P.kL[0] -= nefes * 0.06; P.kR[0] -= nefes * 0.05; P.kx -= s * 0.03;
  if (D.ginga && !yuru) { const w = Math.sin(m.faz * 0.8); P.kL[0] += w * 0.45; P.kR[0] -= w * 0.45; P.gy += w * 0.5; P.oL[0] += w * 0.6; P.oR[0] -= w * 0.6; P.gz += w * 0.14; }
  const yuruPoz = (yon) => { const a = m.faz, w = Math.sin(a) * yon, c = Math.cos(a) * yon; P.kL = [-0.28 + w * 0.55, 0, -0.08]; P.kR = [-0.05 - w * 0.55, 0, 0.12]; P.zL = 0.4 + Math.max(0, c) * 0.85; P.zR = 0.4 + Math.max(0, -c) * 0.85; P.gx -= yon * 0.08; P.gy += w * 0.18; P.hy -= w * 0.14; P.oL[0] -= w * 0.16; P.oR[0] += w * 0.16; };
  if (f.d) {
    if (d === "yuru") yuruPoz(1); else if (d === "geri") yuruPoz(-1);
    else if (d === "comel") pozKar(P, POZ.comel, 1);
    else if (d === "kalk") { pozKar(P, POZ.comel, 1 - yum(f.durumT / 0.3)); hz = 20; }
    else if (d === "gard") { pozKar(P, POZ.gard, 1); if (f.comelGard) { pozKar(P, POZ.comel, 1); P.oL = POZ.gard.oL; P.oR = POZ.gard.oR; P.dL = -2.05; P.dR = -2.1; } P.il -= Math.max(0, f.sersem) * 0.25; hz = 34; }
    else if (d === "saldiri" && f.atk) { hz = 60; const a = SALDIRI[f.atk.tur], z = a.poz, t = f.atk.t;
      if (z === "yumruk") f.atk.kr ? vurusPoz(P, POZ.kroseH, POZ.krose, t, a) : vurusPoz(P, POZ.yumrukH, POZ.yumruk, t, a);
      else if (z === "tekme") vurusPoz(P, POZ.tekmeH, POZ.tekme, t, a);
      else if (z === "cyumruk") { pozKar(P, POZ.comel, 1); vurusPoz(P, POZ.cyumrukH, POZ.cyumruk, t, a); }
      else if (z === "supurme") { pozKar(P, POZ.comel, 1); vurusPoz(P, POZ.supurmeH, POZ.supurme, t, a); }
      else if (z === "tutma") { pozKar(P, POZ.tut, yum(t / 0.05)); if (f.atk.isabet) pozKar(P, POZ.firlat, yum((t - 0.08) / 0.16)); } }
    else if (d === "zipla") { hz = 18; pozKar(P, POZ.zipla, f.vy < 60 ? 1 : 0.55); if (f.atk) { hz = 55; pozKar(P, f.atk.tur === "hyumruk" ? POZ.havaY : POZ.havaT, 1); } }
    else if (d === "hasar") { hz = 48; pozKar(P, f.yerde ? (f.alcakVur ? POZ.hasar2 : POZ.hasar1) : POZ.ucus, f.yerde ? Math.min(1, Math.max(0.25, f.sersem / 0.2)) : 1); if (!f.yerde) yanYat = 0.75; }
    else if (d === "yere") { hz = 16; pozKar(P, f.yerde ? POZ.yerde : POZ.ucus, 1); yanYat = f.yerde ? 1.5 : 0.95; yerdeMi = false; }
    else if (d === "kazandi") { hz = 9; pozKar(P, POZ[KAZANMA[id] || "kazan"], 1); if (KAZANMA[id] !== "kazan2") { P.oR[0] += Math.sin(zaman * 5) * 0.14; P.zL += nefes * 0.15; P.zR += nefes * 0.15; } donus = -m.yaw * 0.72; }
    else if ((d === "ozel" || d === "super") && f.ozelH) { hz = 55; const h = f.ozelH, t = f.durumT, z = h.poz, tip = h.tip;
      if (tip === "mermi") { pozKar(P, POZ.kiH, yum(t / 0.08)); if (t > 0.11) pozKar(P, POZ.ki, yum((t - 0.11) / 0.045)); if (duel && duel.superDonma > 0) { P.gx += (Math.random() - 0.5) * 0.03; } }
      else if (tip === "sok") { pozKar(P, POZ.sokH, yum(t / 0.09)); if (t > 0.13) pozKar(P, POZ.sok, yum((t - 0.13) / 0.05)); }
      else if (tip === "yukselen") { if (z === "takla") { pozKar(P, POZ.taklaP, 1); m.spin = -yum(t / 0.55) * 6.283; } else { pozKar(P, POZ.aparkatH, yum(t / 0.03)); pozKar(P, POZ.aparkat, yum((t - 0.03) / 0.05)); donus = f.yon * yum((t - 0.12) / 0.4) * 6.283; } }
      else if (tip === "donen") { if (z === "takla") { pozKar(P, POZ.taklaP, 1); yanYat = 0; m.yanTak = -f.yon * t * 13; } else { pozKar(P, POZ.kasirga, 1); donus = t * 24 * f.yon; } }
      else if (tip === "tutma") { pozKar(P, POZ.tut, yum(t / 0.06)); if (f.tuttu) pozKar(P, POZ.firlat, yum((t - 0.12) / 0.14)); }
      else if (tip === "basma") pozKar(P, POZ.basma, 1);
      else { const v = Math.floor(t * 15) % 2 === 0, cok = (h.vurus || 1) > 1; // hücum, ışınlanma
        if (z === "tekme") { pozKar(P, POZ.tekme, 1); P.kR[0] = -1.35 - (Math.floor(t * 15) % 3) * 0.32; P.zR = v ? 0.02 : 1.1; }
        else if (z === "omuz") pozKar(P, POZ.omuz, 1);
        else pozKar(P, cok && !v ? POZ.krose : POZ.yumruk, 1); } }
  } else {
    if (f.ko > 0) { pozKar(P, POZ.ucus, 1); hz = 30; }
    else if (f.durum === "ozel") { hz = 50; const t = f.durumT, z = f.ozelTur;
      if (z === "ki" || z === "firlat") { pozKar(P, POZ.kiH, yum(t / 0.05)); if (t > 0.06) pozKar(P, POZ.ki, yum((t - 0.06) / 0.05)); }
      else if (z === "yukari") pozKar(P, POZ.aparkat, 1); else if (z === "kasirga") { pozKar(P, POZ.kasirga, 1); donus = t * 26; }
      else if (z === "tutma") { pozKar(P, POZ.tut, 1); if (f.tuttu) pozKar(P, POZ.firlat, 1); } else if (z === "takla") { pozKar(P, POZ.taklaP, 1); m.spin = -Math.min(1, t / 0.5) * 6.283; }
      else if (z === "sok") { pozKar(P, POZ.sokH, 1); if (t > 0.1) pozKar(P, POZ.sok, yum((t - 0.1) / 0.06)); } }
    else if (f.durum === "yumruk") { hz = 60; const a = { bas: 0.05, akt: 0.08, top: 0.1 }; if (f.kombo === 3) pozKar(P, POZ.aparkat, yum(f.durumT / 0.05)); else f.kombo === 2 ? vurusPoz(P, POZ.kroseH, POZ.krose, f.durumT, a) : vurusPoz(P, POZ.yumrukH, POZ.yumruk, f.durumT, a); }
    else if (f.durum === "tekme") { hz = 60; if (f.dalis) pozKar(P, POZ.havaT, 1); else vurusPoz(P, POZ.tekmeH, POZ.tekme, f.durumT, { bas: 0.09, akt: 0.13, top: 0.12 }); }
    else if (!f.yerde) { hz = 18; pozKar(P, POZ.zipla, 1); if (f.ziplama === 2) m.spin += dt * 14; }
    else if (yuru) yuruPoz(1);
    if (f.dash > 0) { pozKar(P, POZ.havaT, 1); hz = 50; }
    if (f.sersem > 0 && f.ko <= 0) { pozKar(P, POZ.hasar1, 1); hz = 48; }
  }
  if (!(f.d ? (f.ozelH && f.ozelH.poz === "takla") : (f.ziplama === 2 && !f.yerde) || (f.durum === "ozel" && f.ozelTur === "takla"))) { m.spin = 0; m.yanTak = 0; }
  const r3 = (o, v) => { o.x = yaklas(o.x, v[0], hz, dt); o.y = yaklas(o.y, v[1], hz, dt); o.z = yaklas(o.z, v[2], hz, dt); }, r1 = (o, e, v) => { o[e] = yaklas(o[e], v, hz, dt); };
  r3(O.omuzL.rotation, P.oL); r3(O.omuzR.rotation, P.oR); r1(O.dirsekL.rotation, "x", P.dL); r1(O.dirsekR.rotation, "x", P.dR);
  r3(O.uylukL.rotation, P.kL); r3(O.uylukR.rotation, P.kR); r1(O.dizL.rotation, "x", P.zL); r1(O.dizR.rotation, "x", P.zR);
  for (const [b, o] of [[O.govde, 0.5], [O.gogus, 0.5]]) { r1(b.rotation, "x", -P.gx * o); r1(b.rotation, "y", P.gy * o); r1(b.rotation, "z", P.gz * o); }
  O.kalca.rotation.order = "YXZ"; r1(O.kalca.rotation, "y", P.hy); r1(O.kafa.rotation, "x", -P.kx); r1(O.kafa.rotation, "y", P.ky);
  // ayakları yere oturt: kalça yüksekliği bacak açılarından hesaplanır
  let enUz = 0; for (const a of ["L", "R"]) { const u = O["uyluk" + a].rotation, z = O["diz" + a].rotation.x, uz = (OLCU.uyluk * Math.cos(u.x) + OLCU.baldir * Math.cos(u.x + z)) * Math.cos(u.z); enUz = Math.max(enUz, uz); const y = yerdeMi ? -(u.x + z) : 0.45; O["ayak" + a].rotation.x = yaklas(O["ayak" + a].rotation.x, Math.max(-0.9, Math.min(0.9, y)), 25, dt); }
  const tam = OLCU.uyluk + OLCU.baldir; O.kalca.position.y = yaklas(O.kalca.position.y, (yerdeMi ? enUz : tam * 0.97) + OLCU.bilek + 0.02, yerdeMi ? 45 : 14, dt);
  m.il = yaklas(m.il || 0, P.il, hz, dt); k.position.x += m.il * f.yon * (f.olcek || 1);
  m.g.rotation.order = "ZYX"; m.g.rotation.y = m.yaw + donus; m.g.rotation.x = 0;
  if (m.spin) { const c = 0.55 * m.boy; m.g.rotation.order = "YXZ"; m.g.rotation.x = m.spin; const q = m.spin; m.g.position.set(Math.sin(m.g.rotation.y) * -Math.sin(q) * c, c - Math.cos(q) * c, 0); } else if (m.yanTak) { const c = 0.55, q = m.yanTak; m.g.rotation.order = "ZYX"; m.g.rotation.z = q; m.g.position.set(Math.sin(q) * c, c - Math.cos(q) * c, 0); } else { m.g.position.set(0, 0, 0); m.g.rotation.z = 0; }
  if (f.ko > 0) k.rotation.z = -f.koDon * Math.sign(f.vx || 1) * 0.5; else k.rotation.z = yaklas(k.rotation.z, yanYat * f.yon, yanYat ? 11 : 14, dt);
  if (yanYat > 1) k.position.y += 0.1 * Math.min(1, Math.abs(k.rotation.z)); if (!f.yerde && f.d && d === "yere") k.position.y += 0.05;
  if (donma > 0 && (f.durum === "hasar" || f.sersem > 0)) k.position.x += (Math.random() - 0.5) * 0.07; // vuruş anı titremesi
  // savrulan saç, kuşak, atkı
  const hizX = (k.position.x - (m.oncX === undefined ? k.position.x : m.oncX)) / Math.max(0.008, dt) * f.yon, hizY = (k.position.y - (m.oncY === undefined ? k.position.y : m.oncY)) / Math.max(0.008, dt); m.oncX = k.position.x; m.oncY = k.position.y;
  for (const q of m.sark) { const arka = q.g.position.z < 0 ? 1 : -0.6, hedef = Math.max(-1.7, Math.min(1.7, (hizX * 0.16 + Math.max(0, -hizY) * 0.12) * arka * (1.4 / (q.agir + 0.4)) + s * 0.08 + (q.g.position.z < 0 ? -P.gx * 0.5 : 0))); q.v += ((hedef - q.a) * 90 - q.v * 9) * Math.min(0.03, dt); q.a = Math.max(-0.25 * (arka > 0 ? 1 : 6), Math.min(2, q.a + q.v * Math.min(0.03, dt))); q.g.rotation.x = q.a; q.g.rotation.z = Math.sin(m.faz * 0.9 + q.agir) * 0.06; }
  // eşya ve enerji ışıkları
  const esya = f.esya ? f.esya.t : null; m.kalkan.visible = esya === "shield"; if (m.kalkan.visible) m.kalkan.material.opacity = 0.2 + Math.sin(zaman * 10) * 0.08; m.bomba.visible = esya === "bomb";
  const oz = f.d && f.ozelH, isik = esya === "hammer" ? "#ffcf4a" : esya === "bow" ? "#7fd4ff" : (f.durum === "ozel" && f.ozel === "ki" && !f.d) || (oz && oz.tip === "mermi" && f.durumT < 0.22) ? (id === "karahan" ? "#b04aff" : "#5fc4ff") : oz && oz.superMi ? "#ffb040" : null;
  for (const p of [m.isikL, m.isikR]) { p.material.opacity = isik ? 0.75 + Math.sin(zaman * 30) * 0.2 : 0; if (isik) p.material.color.set(isik); }
  izBirak(f, m);
}
/* ---------------- HAREKET İZİ (yumruk/tekme savruluşu) ---------------- */
const _a = [0, 0].map(() => null);
function izBirak(f, m) {
  let uc = null, kok = null, r = 0xffffff; const h = f.ozelH, d = f.durum;
  const tek = d === "tekme" || (d === "saldiri" && f.atk && f.atk.tur.includes("tekme") && f.atk.t > SALDIRI[f.atk.tur].bas * 0.5) || (d === "zipla" && f.atk && f.atk.tur === "htekme") || ((d === "ozel" || d === "super") && h && (h.tip === "donen" || h.poz === "takla" || h.poz === "tekme"));
  const yum = d === "yumruk" || (d === "saldiri" && f.atk && f.atk.tur.includes("yumruk") && f.atk.t > SALDIRI[f.atk.tur].bas * 0.5) || (d === "zipla" && f.atk && f.atk.tur === "hyumruk") || ((d === "ozel" || d === "super") && h && (h.tip === "yukselen" || h.tip === "hucum" || h.tip === "isinlan"));
  if (tek) { uc = m.O.ayakR; kok = m.O.dizR; } else if (yum) { uc = f.atk && f.atk.kr ? m.O.elL : m.O.elR; kok = f.atk && f.atk.kr ? m.O.dirsekL : m.O.dirsekR; }
  if (h && (d === "ozel" || d === "super")) r = h.superMi ? 0xffb040 : 0x7fd0ff;
  if (uc && m.kok.visible) { m.kok.updateMatrixWorld(true); const p = new THREE.Vector3().setFromMatrixPosition(uc.matrixWorld), q = new THREE.Vector3().setFromMatrixPosition(kok.matrixWorld); q.lerp(p, 0.45); if (m.iz.length && m.iz[m.iz.length - 1][0].distanceTo(p) > 0.42) m.iz.length = 0; m.iz.push([p, q]); if (m.iz.length > 9) m.iz.shift(); m.izR = r; }
  else if (m.iz.length) m.iz.splice(0, 2);
  if (!m.izM) { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(20 * 3), 3)); g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(20 * 3), 3)); const ix = []; for (let i = 0; i < 9; i++) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); g.setIndex(ix);
    m.izM = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); m.izM.frustumCulled = false; m.kok.parent.add(m.izM); m.kok.addEventListener("removed", () => { if (m.izM.parent) m.izM.parent.remove(m.izM); }); }
  const n = m.iz.length; m.izM.visible = n > 1; if (n < 2) return;
  const P = m.izM.geometry.attributes.position, C = m.izM.geometry.attributes.color, c = new THREE.Color(m.izR);
  m.iz.forEach(([p, q], i) => { const a = Math.pow(i / (n - 1), 1.6) * 0.3; P.setXYZ(i * 2, p.x, p.y, p.z); P.setXYZ(i * 2 + 1, q.x, q.y, q.z); C.setXYZ(i * 2, c.r * a, c.g * a, c.b * a); C.setXYZ(i * 2 + 1, c.r * a * 0.05, c.g * a * 0.05, c.b * a * 0.05); });
  P.needsUpdate = C.needsUpdate = true; m.izM.geometry.setDrawRange(0, (n - 1) * 6);
}
/* ---------------- PORTRE ---------------- */
let portreR = null; const portre3Onb = {}, HAZIR_TARIF = {}; // hazır portreler: açılışta telefonu yormasın diye önceden çizildi
function portre3D(t, anahtar, tam) {
  const an = anahtar + (tam ? "T" : ""); if (portre3Onb[an]) return portre3Onb[an];
  if (!window.PORTRE_URET) for (const id in TARIF) if (HAZIR_TARIF[id] === JSON.stringify(t)) return `portre/${id}${tam ? "_tam" : ""}.webp`;
  try {
    const W_ = tam ? 380 : 192, H_ = tam ? 520 : 192;
    if (!portreR) { const c = document.createElement("canvas"); portreR = { r: new THREE.WebGLRenderer({ canvas: c, alpha: true, antialias: true, preserveDrawingBuffer: true }), s: new THREE.Scene(), k: new THREE.PerspectiveCamera(20, 1, 0.1, 20), c }; portreR.r.outputEncoding = THREE.sRGBEncoding; portreR.r.toneMapping = THREE.ACESFilmicToneMapping; portreR.r.toneMappingExposure = 0.62;
      portreR.s.add(new THREE.HemisphereLight(0xdfe6ff, 0x5a4038, 0.95)); const d = new THREE.DirectionalLight(0xfff0dc, 2.3); d.position.set(2, 3, 3.4); portreR.s.add(d); const a = new THREE.DirectionalLight(0x7a9cff, 1.5); a.position.set(-3, 1.6, -2.4); portreR.s.add(a); }
    portreR.r.setSize(W_, H_, false); portreR.k.aspect = W_ / H_; portreR.k.updateProjectionMatrix();
    inceAyar("portre"); const m = vucutYap(t, "#ffffff"), O = m.O, idk = Object.keys(TARIF).find((i) => TARIF[i].kas === t.kas && TARIF[i].ten === t.ten), P = Object.assign({}, POZ0, DURUS[idk] || {}); m.isaret.visible = false; m.g.rotation.y = 0.55;
    O.omuzL.rotation.set(...P.oL); O.omuzR.rotation.set(...P.oR); O.dirsekL.rotation.x = P.dL; O.dirsekR.rotation.x = P.dR; O.uylukL.rotation.set(...P.kL); O.uylukR.rotation.set(...P.kR); O.dizL.rotation.x = P.zL; O.dizR.rotation.x = P.zR; O.gogus.rotation.set(-P.gx * 0.5, P.gy * 0.3, 0); O.govde.rotation.x = -P.gx * 0.5; O.kafa.rotation.y = -0.35; O.kafa.rotation.x = P.gx * 0.8;
    portreR.s.add(m.kok); m.kok.updateMatrixWorld(true); const b = new THREE.Vector3().setFromMatrixPosition(O.kafa.matrixWorld);
    if (tam) { portreR.k.position.set(b.x * 0.5, b.y - 0.2, 2.3); portreR.k.lookAt(b.x * 0.5, b.y - 0.24, 0); } else { portreR.k.position.set(b.x + 0.05, b.y + 0.04, b.z + 1.12); portreR.k.lookAt(b.x, b.y - 0.045, b.z); }
    portreR.r.render(portreR.s, portreR.k); portre3Onb[an] = portreR.c.toDataURL(); portreR.s.remove(m.kok); return portre3Onb[an];
  } catch (e) { console.warn("portre", e); return null; }
}
