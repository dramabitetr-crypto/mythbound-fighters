# Mythbound Fighters

Dükkan TV · Android oyunu (Capacitor). Oyun dosyaları `www/` klasöründe.

- `www/canli.js`: Canlı Yayın arenası. Sohbete yazan izleyici kendi adıyla rakip olur; yorumlar kullanıcının kendi Euler Stream anahtarıyla gelir, hediye üstünlük vermez.
- Her `main` gönderiminde GitHub Actions APK derler; `YUKLEME_PAROLA` gizli değişkeni varsa Play Store için imzalı AAB de üretir (Sürümler sayfası).
- İlk kurulum: depo ayarlarına `YUKLEME_PAROLA` ekle, sonra Actions > "Yükleme Anahtarı Oluştur" iş akışını bir kez çalıştır.
- Gizlilik politikası: `docs/gizlilik.html` (GitHub Pages).
