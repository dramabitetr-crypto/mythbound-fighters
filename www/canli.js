/* ================================================================
   CANLI YAYIN — "Siz hepiniz, ben tek"
   Yayıncı kendi karakterini kendisi oynar; sohbete yazan izleyiciler
   sırayla kendi adlarıyla arenaya rakip olarak düşer.
   Yorumlar yayıncının kendi Euler Stream anahtarıyla gelir. Anahtar yalnız
   bu telefonda durur; izleyici adı ve yazısı hiçbir yere kaydedilmez.
   Hediye hiçbir üstünlük sağlamaz.
   ================================================================ */
const CANLI_DIL = {
  en: { t: "Live Stream", alt: "Your viewers become your rivals", anlat: "You fight alone. Everyone who writes in your chat drops into the arena under their own name.", ku: "TikTok username", an: "Comment key (Euler Stream)", anY: "Paste here", anV: "Saved · paste to change", basla: "START", bot: "No key yet: you will fight bots. Get your own free key at eulerstream.com.",
    var_: "Key saved. Comments connect when your live is on.", kisa: "This does not look like a key. Copy the whole key.", sil: "Delete key", silindi: "Key deleted", gizli: "Open this page before you go live, so nobody sees your key.",
    bagli: "CHAT CONNECTED", baglaniyor: "CONNECTING...", bekliyor: "WAITING FOR LIVE", yanlis: "WRONG KEY", ad: "WRONG USERNAME", dolu: "CONNECTION LIMIT", kopuk: "RECONNECTING...", botlu: "PRACTICE · BOTS",
    host: "HOST", devrilen: "BEATEN", sira: "QUEUE", geldi: "{n} IS HERE!", devrildi: "{n} IS DOWN!", bitti: "{n} BEAT YOU!", dustun: "YOU FELL!", rekor: "Record", seri: "{n} BEATEN!", yeni: "FIGHT AGAIN", yildiz: "Viewers who beat you", gizle: "{n} hidden for this session", tesekkur: "Thank you {n}!" },
  tr: { t: "Canlı Yayın", alt: "İzleyicilerin rakibin olsun", anlat: "Sen teksin. Sohbete yazan herkes kendi adıyla arenaya düşer.", ku: "TikTok kullanıcı adı", an: "Yorum anahtarı (Euler Stream)", anY: "Buraya yapıştır", anV: "Kayıtlı · değiştirmek için yapıştır", basla: "BAŞLA", bot: "Anahtar yok: botlarla dövüşürsün. Kendi ücretsiz anahtarını eulerstream.com'dan al.",
    var_: "Anahtar kayıtlı. Yayının açılınca yorumlar bağlanır.", kisa: "Bu bir anahtara benzemiyor. Anahtarın tamamını kopyala.", sil: "Anahtarı sil", silindi: "Anahtar silindi", gizli: "Bu sayfayı yayına girmeden aç, anahtarını kimse görmesin.",
    bagli: "SOHBET BAĞLI", baglaniyor: "BAĞLANIYOR...", bekliyor: "YAYIN BEKLENİYOR", yanlis: "ANAHTAR YANLIŞ", ad: "KULLANICI ADI YANLIŞ", dolu: "BAĞLANTI SINIRI", kopuk: "YENİDEN BAĞLANIYOR...", botlu: "ALIŞTIRMA · BOTLAR",
    host: "YAYINCI", devrilen: "DEVRİLEN", sira: "SIRADA", geldi: "{n} GELDİ!", devrildi: "{n} DEVRİLDİ!", bitti: "{n} SENİ DEVİRDİ!", dustun: "DÜŞTÜN!", rekor: "Rekor", seri: "{n} KİŞİ DEVRİLDİ!", yeni: "YENİDEN DÖVÜŞ", yildiz: "Seni devirenler", gizle: "{n} bu yayında gizlendi", tesekkur: "Teşekkürler {n}!" }
};
function CT(k, n) { const s = (CANLI_DIL[dil] || CANLI_DIL.en)[k] || CANLI_DIL.en[k] || k; return n === undefined ? s : s.replace("{n}", n); }
const buyuk = (s) => String(s).toLocaleUpperCase(dil === "tr" ? "tr" : "en");
const kacis = (s) => String(s).replace(/[<>&"]/g, (q) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[q]));
const sadeHarf = (s) => String(s).toLocaleLowerCase("tr").replace(/[çğıöşüâîû]/g, (q) => ({ "ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u", "â": "a", "î": "i", "û": "u" }[q]));
/* küfür, hakaret ve bağlantı süzgeci (Türkçe + İngilizce) */
const KOTU_SOZ = /https?:|www\.|\.com(?![a-z])|t\.me\/|(?<![\p{L}\d])(amk\p{L}*|amq\p{L}*|am[ıi]na\p{L}*|aq+|oç|sik(e\p{L}*|i[kmşy]\p{L}*|ti\p{L}*|ler\p{L}*)?|sıktır\p{L}*|piç\p{L}*|orospu\p{L}*|yavşak\p{L}*|göt(ün\p{L}*|üm\p{L}*|ü|e|ten|veren\p{L}*|lek\p{L}*)?|ibne\p{L}*|kahpe\p{L}*|pezevenk\p{L}*|f+u+c+k+\p{L}*|shit\p{L}*|bitch\p{L}*|cunt\p{L}*|nigg\p{L}*|fagg?\p{L}*|whore\p{L}*|slut\p{L}*|asshole\p{L}*|dick\p{L}*|pussy|porn\p{L}*|rape\p{L}*|nazi\p{L}*|hitler)(?![\p{L}\d])/u;
const kotuMu = (m) => KOTU_SOZ.test(String(m || "").toLocaleLowerCase("tr"));

const CY = { acik: false, ws: null, z: 0, durum: "botlu", sira: [], sohbet: [], gizli: new Set(), devirenler: new Map(), havuz: {}, sayi: 0, harita: Math.floor(Math.random() * 6), aralik: 0, geldiT: 0 };
const cOku = (k) => { try { return localStorage.getItem("mf_canli_" + k) || ""; } catch (e) { return ""; } }, cYaz = (k, v) => { try { v ? localStorage.setItem("mf_canli_" + k, v) : localStorage.removeItem("mf_canli_" + k); } catch (e) {} };

/* ---------------- AYAR SAYFASI ---------------- */
function canliAc() {
  const v = !!cOku("an");
  pencereAc(`<h2>${CT("t")}</h2><p>${CT("anlat")}</p>
    <label class="cEt">${CT("ku")}<input id="cKu" autocomplete="off" autocapitalize="none" spellcheck="false" value="${kacis(cOku("ku"))}" placeholder="@"></label>
    <label class="cEt">${CT("an")}<input id="cAn" type="password" autocomplete="off" placeholder="${v ? CT("anV") : CT("anY")}"></label>
    <p id="cNot" style="font-size:12px">${v ? CT("var_") : CT("bot")}<br>${CT("gizli")}</p>
    ${v ? `<button class="btn gri" id="cSil">${CT("sil")}</button>` : ""}<button class="btn gri" data-kapat>${T("close")}</button><button class="btn altin" id="cBas">${CT("basla")}</button>`);
  const s = $("cSil"); if (s) s.onclick = () => { cYaz("an", ""); bildir(CT("silindi")); canliAc(); };
  $("cBas").onclick = () => {
    SES.hazirla(); SES.dokun();
    const ku = $("cKu").value.trim().replace(/^@/, "").replace(/[^\w.]/g, "").slice(0, 40), an = $("cAn").value.replace(/^.*apiKey=/i, "").replace(/[\s\u200b-\u200f\ufeff"'`<>]/g, "");
    if (an && (an.length < 16 || /[*•…]|\.\.\./.test(an) || /[^\x21-\x7e]/.test(an))) { $("cNot").textContent = CT("kisa"); return; }
    cYaz("ku", ku); if (an) cYaz("an", an); $("cAn").value = "";
    pencereKapat(); canliOturum();
  };
}
function canliOturum() { Object.assign(CY, { acik: true, sira: [], sohbet: [], sayi: 0 }); CY.gizli.clear(); CY.devirenler.clear(); canliBagla(); canliBaslat(); }

/* ---------------- YORUM BAĞLANTISI ---------------- */
function canliDurum(k) { CY.durum = k; canliSerit(); }
function canliBagla() {
  clearTimeout(CY.z); const ku = cOku("ku"), an = cOku("an"); canliKopar();
  if (!ku || !an) return canliDurum("botlu");
  canliDurum("baglaniyor"); let w; try { w = new WebSocket(`wss://ws.eulerstream.com?uniqueId=${encodeURIComponent(ku)}&apiKey=${encodeURIComponent(an)}`); } catch (e) { return canliDurum("yanlis"); }
  CY.ws = w; w.onopen = () => { if (CY.ws === w) canliDurum("bagli"); };
  w.onclose = (e) => { if (CY.ws !== w || !CY.acik) return; const k = { 4401: "yanlis", 4403: "yanlis", 4400: "ad", 4404: "bekliyor", 4005: "bekliyor", 4429: "dolu" }[e.code] || "kopuk"; canliDurum(k); if (!["yanlis", "ad"].includes(k)) CY.z = setTimeout(canliBagla, 20000); };
  w.onmessage = (e) => { let d; try { d = JSON.parse(e.data); } catch (x) { return; }
    for (const m of d.messages || [d]) { const q = m.data || m, u = q.user || {}, t = String(m.type || ""), ad = u.nickname || u.uniqueId || "?";
      if (/ChatMessage/.test(t)) canliYorum(ad, q.comment, String(u.uniqueId || "").toLowerCase() === ku.toLowerCase());
      else if (/GiftMessage/.test(t) && q.repeatEnd && !kotuMu(ad)) bildir(CT("tesekkur", String(ad).slice(0, 16))); } };
}
function canliKopar() { const w = CY.ws; CY.ws = null; if (w) try { w.close(); } catch (e) {} }
function canliKapat() { if (!CY.acik) return; CY.acik = false; clearTimeout(CY.z); canliKopar(); CY.sira = []; CY.sohbet = []; CY.havuz = {}; canliSerit(); }

/* ---------------- YORUM → RAKİP ---------------- */
function canliYorum(ad, m, yayinci) {
  if (!CY.acik) return; ad = String(ad).replace(/\s+/g, " ").trim().slice(0, 16) || "?"; m = String(m || "").replace(/\s+/g, " ").trim().slice(0, 80);
  if (!m || kotuMu(m) || kotuMu(ad) || CY.gizli.has(ad)) return;
  CY.sohbet.push({ ad: yayinci ? CT("host") : ad, m, y: yayinci }); CY.sohbet = CY.sohbet.slice(-3); canliSerit();
  const L = mac && mac.mod === "canli" ? mac.dovuscular : [];
  if (yayinci) { const p = mac && mac.oyuncu; if (p) p.balon = { m, t: 5 }; return; }
  const f = L.find((x) => x.izleyici === ad && !x.olu && x.canlar > 0); if (f) { f.balon = { m, t: 5 }; return; }
  const s = CY.sira.find((x) => x.ad === ad), sec = canliKahraman(ad, m, false), h = sec || canliKahraman(ad, m, true); if (s) { s.m = m; if (sec) { s.h = sec; s.sec = true; } } else { CY.sira.push({ ad, m, h, sec: !!sec }); if (CY.sira.length > 40) CY.sira.shift(); CY.aralik = Math.min(CY.aralik, 0.25); }
  canliSerit();
}
function canliKahraman(ad, m, zorunlu) { const s = " " + sadeHarf(m) + " ", h = KAHRAMANLAR.find((k) => new RegExp("[^a-z]" + sadeHarf(k.ad) + "[^a-z]").test(s)); if (h) return h; if (!zorunlu) return null;
  let t = 7; for (const c of ad) t = (t * 31 + c.charCodeAt(0)) >>> 0; return KAHRAMANLAR[t % KAHRAMANLAR.length]; }

/* ---------------- MAÇ ---------------- */
function canliBaslat() {
  ekranKapat(); CY.harita = (CY.harita + 1) % 6; CY.sayi = 0; CY.aralik = 1.2; CY.havuz = {};
  macBaslat({ harita: CY.harita, mod: "canli", oyuncu: S.secili, canlar: 3, pusu: false, botlar: [], zor: 0.2 });
  mac.pusu = true; mac.oyuncu.ad = CT("host"); mac.oyuncu.renk = "#8dff7a"; hudKur(); canliSerit();
}
const canliZor = () => Math.min(0.8, 0.12 + CY.sayi * 0.022);
function canliEkle(s) {
  const bos = KAHRAMANLAR.filter((k) => !mac.dovuscular.some((f) => f.h === k)).sort(() => Math.random() - 0.5)[0], h = s && (s.sec || !mac.dovuscular.some((f) => f.h === s.h)) ? s.h : bos, oz = OZ[h.id], z = canliZor();
  const f = botDovuscu({ tip: "kahraman", h, ad: s ? s.ad : h.ad, ozel: oz.ozel, can: Math.round(oz.can * (0.5 + z * 0.35)) }, 1, z);
  f.canlar = 1; f.guc *= 0.62 + z * 0.3; f.izleyici = s ? s.ad : null; f.renk = s ? "#ffcf4a" : "#c9b8e8"; if (s && s.m) f.balon = { m: s.m, t: 5 };
  const xs = mac.M.dog, p = mac.oyuncu; f.x = xs.slice().sort((a, b) => Math.abs(b - p.x) - Math.abs(a - p.x))[Math.floor(Math.random() * 2)]; f.y = Math.max(-8, Math.min(44, kam.y + 20)); f.yon = f.x < p.x ? 1 : -1; f.koru = 0.9; f.dogus = true;
  const hv = CY.havuz[h.id]; if (hv && hv.length && R3.hazir) R3.modeller.set(f.id, hv.pop()); // aynı kahramanın hazır modeli varsa yeniden kurulmaz
  mac.dovuscular.push(f); if (s) duyuru(CT("geldi", buyuk(s.ad)), 1100); hudKur(); canliSerit();
}
function canliCikar(f) {
  mac.dovuscular = mac.dovuscular.filter((x) => x !== f); const m = R3.hazir && R3.modeller.get(f.id);
  if (m) { R3.modeller.delete(f.id); m.kok.visible = false; (CY.havuz[f.h.id] = CY.havuz[f.h.id] || []).push(m); } hudKur();
}
/* her adımda: düşeni çıkar, sıradakini indir */
function canliAdim(dt) {
  for (const f of mac.dovuscular) if (f.balon && (f.balon.t -= dt) <= 0) f.balon = null;
  if (mac.durum !== "savas") return;
  for (const f of mac.dovuscular.slice()) if (f.ai && f.olu && (f.git = (f.git || 0) + dt) > 0.7) canliCikar(f);
  CY.aralik -= dt; if (CY.aralik > 0) return;
  const R = mac.dovuscular.filter((f) => f.ai && !f.olu), cok = CY.sayi < 4 ? 2 : 3;
  if (CY.sira.length) {
    if (R.length >= cok) { const b = R.find((f) => !f.izleyici && f.ko <= 0); if (!b) return; for (let i = 0; i < 14; i++) parcaciklar.push({ x: b.x, y: b.y - 8, vx: (Math.random() - 0.5) * 90, vy: (Math.random() - 0.6) * 90, g: 0, t: 0.4, r: "#c9b8e8", b: 1.4 }); canliCikar(b); } // izleyici gelince bot yerini bırakır
    canliEkle(CY.sira.shift()); CY.aralik = 1.3;
  } else if (R.length < (CY.sayi < 6 ? 1 : 2)) { canliEkle(null); CY.aralik = 1; }
}
/* true dönerse olağan kazanan denetimi yapılmaz */
function canliOldu(f, katil) {
  const p = mac.oyuncu;
  if (f === p) { const v = katil && katil !== p ? katil : null, ad = v && v.izleyici; if (ad) CY.devirenler.set(ad, (CY.devirenler.get(ad) || 0) + 1);
    if (p.canlar <= 0) { CY.son = v ? v.ad : null; macBitir(false); duyuru(v ? CT("bitti", buyuk(v.ad)) : CT("dustun"), 1600); } else bildir(v ? CT("bitti", v.ad) : CT("dustun")); return; }
  if (mac.durum !== "savas") return;
  CY.sayi++; p.can = Math.min(p.maxCan, p.can + p.maxCan * 0.22); if (CY.sayi % 10 === 0) { duyuru(CT("seri", CY.sayi), 1500); SES.seviye(); if (p.canlar < 3) p.canlar++; } else if (f.izleyici) duyuru(CT("devrildi", buyuk(f.ad)), 900);
  if (CY.sayi > (+cOku("rekor") || 0)) cYaz("rekor", String(CY.sayi)); canliSerit();
}
function canliSonuc() {
  const L = [...CY.devirenler].sort((a, b) => b[1] - a[1]).slice(0, 5), altin = Math.min(200, CY.sayi * 6); S.altin += altin; S.ist.mac++; kaydet();
  const e = $("eSonuc"); e.innerHTML = `<div class="sonucBaslik" style="color:#ffcf4a">${CY.sayi} <span style="font-size:.6em">${CT("devrilen")}</span></div>
    <div style="font-weight:900;font-size:18px;color:#ff8a96;margin:4px 0">${CY.son ? kacis(CT("bitti", buyuk(CY.son))) : CT("dustun")}</div>
    <div class="odul">${ikonHtml("altin", 24)} +${altin} &nbsp; <span style="font-size:16px;opacity:.85">${CT("rekor")}: ${cOku("rekor") || 0}</span></div>
    ${L.length ? `<div class="etiket" style="text-align:center">${CT("yildiz")}</div><div style="font-weight:900;margin-bottom:10px;text-align:center">${L.map(([a, n]) => `${kacis(a)} ×${n}`).join(" &nbsp;·&nbsp; ")}</div>` : ""}
    <div class="sonucDugme"><button class="menuBtn" id="cYine">${CT("yeni")}</button><button class="menuBtn gri" id="cMenu">${T("menu")}</button></div>`;
  ekranAc("eSonuc"); $("cYine").onclick = () => { SES.dokun(); canliBaslat(); }; $("cMenu").onclick = () => { SES.dokun(); menuAc(); };
}

/* ---------------- EKRANDAKİ SOHBET ŞERİDİ ve KONUŞMA BALONU ---------------- */
function canliSerit() {
  let e = $("cSerit"); if (!e) { e = document.createElement("div"); e.id = "cSerit"; $("oyunKap").appendChild(e); e.addEventListener("click", (o) => { const b = o.target.closest("[data-ad]"); if (!b) return; const ad = b.dataset.ad; CY.gizli.add(ad); CY.sohbet = CY.sohbet.filter((x) => x.ad !== ad); CY.sira = CY.sira.filter((x) => x.ad !== ad); const f = mac && mac.dovuscular.find((x) => x.izleyici === ad); if (f) canliCikar(f); bildir(CT("gizle", ad)); canliSerit(); }); }
  const g = CY.acik && mac && mac.mod === "canli"; e.style.display = g ? "block" : "none"; if (!g) return;
  e.innerHTML = `<div class="cUst"><b>${CT("devrilen")} ${CY.sayi}</b><span class="${CY.durum}">${CT(CY.durum)}</span></div>` + (CY.sira.length ? `<div class="cSira">${CT("sira")}: ${CY.sira.slice(0, 3).map((s) => kacis(s.ad)).join(", ")}${CY.sira.length > 3 ? " +" + (CY.sira.length - 3) : ""}</div>` : "") +
    CY.sohbet.map((q) => `<div class="cMsj"${q.y ? "" : ` data-ad="${kacis(q.ad)}"`}><b>${kacis(q.ad)}</b> ${kacis(q.m)}</div>`).join("");
}
function canliBalon(o, f, x, y, boy) {
  const m = f.balon.m.length > 34 ? f.balon.m.slice(0, 33) + "…" : f.balon.m, b = Math.round(boy * 0.95); o.font = `800 ${b}px "Trebuchet MS", Roboto, sans-serif`;
  const g = o.measureText(m).width + b * 1.2, h = b * 1.7, x0 = Math.max(4, Math.min(o.canvas.width - g - 4, x - g / 2)), y0 = Math.max(4, y - boy * 1.3 - h);
  o.fillStyle = "#fff"; o.beginPath(); o.moveTo(x - b * 0.4, y0 + h - 1); o.lineTo(x, y0 + h + b * 0.5); o.lineTo(x + b * 0.4, y0 + h - 1); o.fill(); const r = b * 0.5; o.beginPath(); o.moveTo(x0 + r, y0); o.arcTo(x0 + g, y0, x0 + g, y0 + h, r); o.arcTo(x0 + g, y0 + h, x0, y0 + h, r); o.arcTo(x0, y0 + h, x0, y0, r); o.arcTo(x0, y0, x0 + g, y0, r); o.fill();
  o.fillStyle = "#1a0e2a"; o.fillText(m, x0 + g / 2, y0 + h * 0.7);
}
