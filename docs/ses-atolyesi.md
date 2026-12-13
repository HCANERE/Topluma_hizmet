# Ses atölyesi

14 Aralık 2026 · [Dinleme alıştırması](../dist/index.html#ses-atolyesi) · [Tur verileri](../dist/ses-verileri.js) · [Arayüz ve puanlama](../dist/ses-atolyesi.js)

## Sınıfta nasıl kullanılır?

1. Öğrenciden kısa cümleyi okuyup A ve B kayıtlarını dinlemesini isteyin. İki kaydı da bitirdiğinde bir tarafı seçebilir veya emin olmadığını söyleyebilir. Dinlemeden metinle devam edilebilir.
2. Tahminden sonra gösterilen kurgu durum için güvenli adımı seçmesini isteyin. Arayanın hangi isteğinin kararını değiştirdiğini sorun. Konuşmacılar yalnızca kısa cümleyi seslendirdi. Olaylarla ilişkileri yoktur.
3. Dört kararın ardından kayıtların kimden geldiğini birlikte inceleyin. Her karşılaştırmada aynı insan konuşmacı ve aynı sentetik ses kullanıldığı için yanıt anahtarı son ekranda açılır.
4. “Sesin gerçekten o kişiye ait olduğunu öğrenseniz bile hangi bilgiyi ayrıca doğrulardınız?” sorusuyla bitirin.

## Sonuç nasıl okunur?

Ses tahmininin paydasına yalnızca A veya B seçilen turlar girer. “Emin değilim” ve metinle geçilen turlar ayrıca sayılır. Güvenli karar puanında dört örnek vardır. İki sonuç birleştirilmez. Bu etkinlik bir kimlik tespiti testi değildir. Oynatma, tahmin ve kararlar kalıcı depolamaya ve saha tablosuna yazılmaz. Yenileme ilerlemeyi sıfırlar.

## Kaynaklar ve kullanım

İnsan kayıtları [Tatoeba katılımcısı languagelerner](https://tatoeba.org/en/user/profile/languagelerner) tarafından seslendirilmiştir. [Kayıt katkısı yöntemi](https://en.wiki.tatoeba.org/articles/show/contribute-audio2) ve [Türkçe ses kaydı dizini](https://downloads.tatoeba.org/exports/per_language/tur/tur_sentences_with_audio.tsv.bz2) üzerinden ses ve metin kimlikleri ayrı kontrol edilebilir. Sesler [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) kapsamında ticari olmayan eğitimde kullanılır. Cümleler [CC BY 2.0 FR](https://creativecommons.org/licenses/by/2.0/fr/) kapsamındadır. Aşağıdaki yazarlar metin katkıcılarıdır.

| Konu | Cümle ve yazar | İnsan kaydı | Sitedeki insan sesi | Sitedeki yapay ses |
| --- | --- | --- | --- | --- |
| Teknik destek | [maydoo](https://tatoeba.org/tr/sentences/show/4547592) | [1162869](https://tatoeba.org/audio/download/1162869) | [m7](../dist/media/duy-m7.mp3) | [n2](../dist/media/duy-n2.mp3) |
| Banka araması | [duran](https://tatoeba.org/tr/sentences/show/4652979) | [1162920](https://tatoeba.org/audio/download/1162920) | [h4](../dist/media/duy-h4.mp3) | [c9](../dist/media/duy-c9.mp3) |
| Konum talebi | [languagelerner](https://tatoeba.org/tr/sentences/show/12165880) | [1161852](https://tatoeba.org/audio/download/1161852) | [p3](../dist/media/duy-p3.mp3) | [s8](../dist/media/duy-s8.mp3) |
| Bağış | [duran](https://tatoeba.org/tr/sentences/show/4637758) | [1162919](https://tatoeba.org/audio/download/1162919) | [f6](../dist/media/duy-f6.mp3) | [r1](../dist/media/duy-r1.mp3) |

Yapay kayıtlar, yalnızca cümle metinlerini girdi olarak alan [Piper tr_TR-dfki-medium](https://huggingface.co/rhasspy/piper-voices/blob/main/tr/tr_TR/dfki/medium/MODEL_CARD) ile üretilir. Modelin [DFKI OT konuşma verisi](https://github.com/marytts/dfki-ot-data) için model kartında [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) belirtilir. Tatoeba sesleri modeli eğitmek veya birinin sesini klonlamak için kullanılmaz.

Ses dosyalarındaki baş ve son boşluklar düzenlenir. Ortak ses yüksekliği hedefi −18 LUFS, çıkış biçimi 22.050 Hz mono MP3, 80 kb/sn. Dalga şekilleri [ses-dalgalari.js](../dist/ses-dalgalari.js) içindedir. Her kayıt 42 eşit zaman dilimine ayrılır. Çubukların yüksekliği her dilimin ses enerjisinden hesaplanır. Ses değiştiğinde proje kökünde FFmpeg erişilebilirken `node scripts/build-audio-waveforms.mjs` komutunu çalıştırın. Bir çubuğun şekli veya sesin doğallığı tek başına üretim yöntemi hakkında kesin kanıt sağlamaz.

## Üretim notu

Piper TTS 1.9.1 ile kullanılan modelin SHA-256 özeti `2a1eeca0c95bbd0b941544c78f2e70403c12498f6f19a6b61c3f95aa2fed8e25`. Seçilen sentezlerde süre çarpanları sırasıyla 0,89 / 0,96 / 0,96 / 0,91. Banka örneğinde “Ben” sözcüğünün ardından virgül koyuldu. Konum örneğinde “dair” için “dâir” okunuşu kullanıldı.

## İçerik rehberleri

Teknik destek ve doğrulama için FTC’nin [teknik destek dolandırıcılığı](https://consumer.ftc.gov/articles/how-spot-avoid-and-report-tech-support-scams), [telefon aramaları](https://consumer.ftc.gov/articles/phone-scams) ve [bağış](https://consumer.ftc.gov/articles/giving-charity) sayfaları kullanıldı. Çocukların mahremiyeti için [UNICEF Türkiye çevrimiçi güvenlik rehberine](https://www.unicef.org/turkiye/çevrimiçi-güvenlik) başvuruldu.
