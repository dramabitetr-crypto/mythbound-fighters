/* Uygulama içi satın alma katmanı
   - SATIN_ACIK = false iken mağaza "yakında" der; kapalı test döneminde para alınmaz.
   - Yayına geçince Google Play Billing eklentisi bağlanır, ürün kimlikleri Play Console'da aynı adla açılır.
   Oyun bunları kullanır:
     magaza.hazir()            -> satın alma yapılabilir mi
     magaza.fiyat(id, yedek)   -> mağazadan gelen yerel fiyat yazısı (yoksa yedek)
     magaza.al(id)             -> Promise<true/false>
     magaza.geriYukle()        -> Promise<[id,...]> (reklamsız paket vb. kalıcı ürünler) */
(function () {
  const SATIN_ACIK = false;
  const URUNLER = ["gems_100", "gems_550", "gems_1200", "starter_pack", "vip_pass"];
  const fiyatlar = {};
  const P = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.NativePurchases;
  let hazir = false;

  window.magaza = {
    hazir: () => hazir,
    fiyat: (id, yedek) => fiyatlar[id] || yedek,
    al: () => Promise.resolve(false),
    geriYukle: () => Promise.resolve([])
  };
  if (!SATIN_ACIK || !P) return;

  async function baslat() {
    try {
      const r = await P.getProducts({ productIdentifiers: URUNLER, productType: "inapp" });
      (r.products || []).forEach((u) => { fiyatlar[u.identifier] = u.priceString; });
      hazir = true;
    } catch (e) { hazir = false; }
  }
  window.magaza.al = async function (id) {
    if (!hazir) return false;
    try { const r = await P.purchaseProduct({ productIdentifier: id, productType: "inapp", quantity: 1 }); return !!(r && r.transactionId); }
    catch (e) { return false; }
  };
  window.magaza.geriYukle = async function () {
    try { const r = await P.restorePurchases(); return (r && r.purchases || []).map((x) => x.productIdentifier); }
    catch (e) { return []; }
  };
  if (document.readyState === "complete") baslat(); else window.addEventListener("load", baslat);
})();
