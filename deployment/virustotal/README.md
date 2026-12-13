# VirusTotal rapor sorgusu

Bu Worker kullanıcının ayrı onay verdiği adres için mevcut VirusTotal raporunu okur. Kullanıcının adresine istek yapmaz. Sonuçta uyarı, uyarı görünmemesi, yorumlanabilir rapor bulunamaması, kota ve servis hatası ayrı gösterilir. Mevcut Google Safe Browsing sorgusu Plesk üzerinden çalışır.

Worker ve tarayıcı ayrı ayrı URL parametrelerini ve bağlantı sonunu çıkarır. Worker adresin SHA-256 özetini ve kısa rapor sonucunu tutar. Rapor önbelleği 30 dakika, rapor bulunamadı yanıtı 5 dakika geçerlidir. Süresi dolan kayıtlar bir Durable Object alarmıyla kaldırılır. Önbellekte sonuç varsa veya aynı adres için bir sorgu sürüyorsa yeni VirusTotal isteği oluşmaz. Ortak kota 60 saniyede 4 ve UTC gününde 500 istektir. VirusTotal’in ücretsiz API koşulları ayrıca geçerlidir. [VirusTotal API koşulları](https://docs.virustotal.com/reference/public-vs-premium-api)

## Etkinleştirme

1. Saha pilotunda katılımcıların rapor sonucu ile güvenlik kararını ayırt edebildiğini doğrulayın. Staging veya yerel testlerde kurgusal örnek alan adları kullanın.
2. Cloudflare hesabınızda bu klasördeki `wrangler.toml` dosyasıyla Worker’ı yayımlayın. `VIRUSTOTAL_API_KEY` değerini Worker sırrı olarak tanımlayın. Yapılandırma dosyasına veya web koduna anahtar yazmayın.
3. `dist/itibar-sorgu.json` içindeki `virusTotal` alanına Worker’ın HTTPS `/lookup` adresini ekleyin. Boş nesne `{}` ile özellik kapalı kalır.
4. Sitede önce kurgusal bir adresi yerel olarak inceleyin. VirusTotal onayından önce servise istek gitmediğini ve önizlemedeki adresin gönderilen adresle aynı olduğunu doğrulayın.

Yapılandırmayı geri almak için `dist/itibar-sorgu.json` dosyasına `{}` yayımlayın. Worker kotası veya hizmet durumu, yerel bağlantı ve QR incelemesinin çalışmasını etkilemez.
