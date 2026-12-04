# Kısa eğitim serisi · üretim dosyaları

Üç kitle için üretim paketi. Üç video 4 Aralık 2026'da YouTube Shorts'ta herkese açık yayımlandı. Siteye yeni video kartları yerel kodda eklendi; canlı site henüz güncellenmedi. Kaydırmalı gönderiler Instagram'a yüklenmedi.

| Kitle | Video | Kaydırmalı gönderi | Ses | Altyazı |
| --- | --- | --- | --- | --- |
| Gençler | `videolar/gencler-ludo-9x16.mp4` | `gorseller/gencler/carousel/01.png`–`05.png` | `ses/gencler-ludo.wav` | `videolar/gencler-ludo-tr.vtt` |
| Ebeveynler | `videolar/ebeveynler-ludo-9x16.mp4` | `gorseller/ebeveynler/carousel/01.png`–`05.png` | `ses/ebeveynler-ludo.wav` | `videolar/ebeveynler-ludo-tr.vtt` |
| İleri yaş | `videolar/ileri-yas-ludo-9x16.mp4` | `gorseller/ileri-yas/carousel/01.png`–`05.png` | `ses/ileri-yas-ludo.wav` | `videolar/ileri-yas-ludo-tr.vtt` |

YouTube bağlantıları: [Gençler](https://youtube.com/shorts/IQLLkXuFb3c) · [Ebeveynler](https://youtube.com/shorts/zN1km9-Y7xU) · [İleri yaş](https://youtube.com/shorts/hA3_0N9jPok).

Videolar 1080×1920 piksel, H.264/AAC ve 24 kare/saniyedir. Kaydırmalı görseller 1080×1350 piksel PNG'dir. Sesler Google AI Studio Gemini 3.8 Flash TTS içindeki **Ludo** sesiyle oluşturuldu. Görseller ve videolar `scripts/render-educational-media.py` ile yeniden üretilebilir; bunun için Pillow, ffmpeg ve ffprobe gerekir.

Altyazı metinleri seslendirmeyle aynıdır; zamanları kelime sayısına göre tahmin edilmiştir. YouTube'a ayrı altyazı dosyası yüklenmedi. Site oynatıcısındaki altyazıları dinleyerek zaman bakımından gözden geçirin. Videolarda siyah altyazı bandı yoktur; ana mesajlar görüntüye işlenmiştir. Gönderi açıklamaları ve kaynaklar `content/icerik-paketi-2026-12.md` dosyasındadır.

Son karedeki “kısa dersler” yönlendirmesinin siteyle eşleşmesi için yeni ders sürümünün canlıya alınması gerekiyor.
