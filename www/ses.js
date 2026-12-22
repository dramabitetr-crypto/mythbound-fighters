/* SES — bütün efekt ve müzik burada, canlı olarak sentezlenir. Hazır kayıt/örnek kullanılmaz; ezgiler özgündür. */
function sesMotoru(ayarAl, muzikBilgi) {
  let ac = null, ana = null, efekt = null, yanki = null, muz = null, zamanM = 0, adimM = 0, gurB = null;
  function hazirla() {
    if (ac) { if (ac.state === "suspended") ac.resume(); return; }
    try {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      const sik = ac.createDynamicsCompressor(); sik.threshold.value = -16; sik.ratio.value = 5; sik.attack.value = 0.002; sik.release.value = 0.16; sik.connect(ac.destination);
      ana = ac.createGain(); ana.gain.value = 0.85; ana.connect(sik); efekt = ac.createGain(); efekt.connect(ana); muz = ac.createGain(); muz.gain.value = 0.26; muz.connect(ana);
      gurB = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = gurB.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const ir = ac.createBuffer(2, ac.sampleRate * 0.9, ac.sampleRate); for (let c = 0; c < 2; c++) { const x = ir.getChannelData(c); for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / x.length, 3.2); }
      yanki = ac.createConvolver(); yanki.buffer = ir; const yg = ac.createGain(); yg.gain.value = 0.22; yanki.connect(yg); yg.connect(ana); zamanM = ac.currentTime + 0.15;
    } catch (e) { ac = null; }
  }
  const acik = () => ac && ayarAl().ses;
  function zarf(g, t, ses, sure, atak = 0.002) { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(ses, t + atak); g.gain.exponentialRampToValueAtTime(0.0006, t + sure); }
  function osc(f0, f1, sure, tip, ses, gec = 0, hedef, atak, suz) {
    const t = gec > 1e3 ? gec - 1e4 : ac.currentTime + gec, o = ac.createOscillator(), g = ac.createGain(); o.type = tip; o.frequency.setValueAtTime(Math.max(20, f0), t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + sure);
    zarf(g, t, ses, sure, atak); let u = o; if (suz) { const f = ac.createBiquadFilter(); f.type = "lowpass"; f.frequency.setValueAtTime(suz, t); f.frequency.exponentialRampToValueAtTime(Math.max(80, suz * 0.25), t + sure); o.connect(f); u = f; } u.connect(g); g.connect(hedef || efekt); if (!hedef) g.connect(yanki); o.start(t); o.stop(t + sure + 0.03);
  }
  function gur(sure, ses, tip, f0, f1, q = 1, gec = 0, hedef, atak) {
    const t = gec > 1e3 ? gec - 1e4 : ac.currentTime + gec, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = gurB; s.loop = true; f.type = tip; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t + sure);
    zarf(g, t, ses, sure, atak); s.connect(f); f.connect(g); g.connect(hedef || efekt); if (!hedef) g.connect(yanki); s.start(t, Math.random() * 0.8); s.stop(t + sure + 0.03);
  }
  // insan sesi: gırtlak + ağız rezonansı ("ha!", "hıh!")
  function ses_(perde, sure, siddet, unlu = "a", gec = 0) {
    if (!acik()) return; const t = ac.currentTime + gec, F = { a: [760, 1180, 2550], i: [420, 1500, 2500], o: [520, 900, 2450], u: [360, 760, 2300] }[unlu], o = ac.createOscillator(), g = ac.createGain(); o.type = "sawtooth"; const p = perde * (0.94 + Math.random() * 0.12);
    o.frequency.setValueAtTime(p * 0.9, t); o.frequency.linearRampToValueAtTime(p * 1.22, t + sure * 0.25); o.frequency.exponentialRampToValueAtTime(p * 0.68, t + sure);
    const n = ac.createBufferSource(); n.buffer = gurB; const ng = ac.createGain(); ng.gain.value = 0.22; n.connect(ng); zarf(g, t, siddet, sure, 0.018); F.forEach((f, i) => { const b = ac.createBiquadFilter(); b.type = "bandpass"; b.frequency.value = f * (perde > 180 ? 1.15 : 1); b.Q.value = 6 + i * 2; const bg = ac.createGain(); bg.gain.value = [1.5, 0.9, 0.4][i]; o.connect(b); ng.connect(b); b.connect(bg); bg.connect(g); }); g.connect(efekt); g.connect(yanki); o.start(t); n.start(t); o.stop(t + sure + 0.05); n.stop(t + sure + 0.05);
  }
  const ton = (f, sure, tip = "square", s = 0.15, kayma = 0, gec = 0) => { if (acik()) osc(f, f + kayma, sure, tip === "square" ? "triangle" : tip, s * 1.3, gec, null, 0.003, tip === "sawtooth" ? 2200 : 0); };
  const gurultu = (sure, s = 0.12, filtre = 1800) => { if (acik()) gur(sure, s * 1.2, "lowpass", filtre, filtre * 0.3); };
  // müzik: davul + bas + tel; her sahnenin kendi makamı ve temposu var
  function muzikTik() {
    if (!ac || !ayarAl().muzik || document.hidden) { if (ac) zamanM = Math.max(zamanM, ac.currentTime + 0.05); return; }
    if (zamanM < ac.currentTime) zamanM = ac.currentTime + 0.05;
    const B = muzikBilgi(), vur = 60 / B.hiz / 4;
    while (zamanM < ac.currentTime + 0.35) {
      const t = zamanM + 1e4, a = adimM % 16, olcu = Math.floor(adimM / 16), n = (d) => B.kok * Math.pow(2, (B.dizi[((d % B.dizi.length) + B.dizi.length) % B.dizi.length] + 12 * Math.floor(d / B.dizi.length)) / 12), gm = B.guc;
      if (gm > 0) { const D = B.davul[olcu % B.davul.length][a]; if (D === "D") { osc(120, 46, 0.26, "sine", 0.95 * gm, t, muz); gur(0.04, 0.3 * gm, "lowpass", 900, 200, 1, t, muz); } else if (D === "t") { osc(260, 170, 0.09, "sine", 0.35 * gm, t, muz); gur(0.05, 0.22 * gm, "bandpass", 2400, 1400, 1.5, t, muz); } else if (D === "k") gur(0.13, 0.42 * gm, "bandpass", 1900, 1100, 0.7, t, muz); if (a % 2 === 0) gur(0.03, 0.09 * gm, "highpass", 7000, 6000, 1, t, muz); }
      const b = B.bas[olcu % B.bas.length]; if (B.basRitim[a] === "x") osc(n(b) / 4, n(b) / 4, 0.26, "sawtooth", 0.42, t, muz, 0.004, 700);
      const m = B.ezgi[Math.floor(adimM / 2) % B.ezgi.length]; if (a % 2 === 0 && m !== null) { osc(n(m), n(m), 0.42, "sawtooth", 0.2, t, muz, 0.003, 3000); osc(n(m) * 2.003, n(m) * 2, 0.3, "triangle", 0.09, t, muz, 0.003); }
      if (a === 0 && B.ped) for (const p of [0, 2, 4]) osc(n(b + p) / 2, n(b + p) / 2, vur * 15, "sawtooth", 0.05, t, muz, 0.25, 900);
      zamanM += vur; adimM++;
    }
  }
  return { hazirla, muzikTik, ton, gurultu, osc: (...x) => acik() && osc(...x), gur: (...x) => acik() && gur(...x), insan: ses_, acik };
}
