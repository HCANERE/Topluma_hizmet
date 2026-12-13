# Fotoğraf atölyesi

14 Aralık 2026 · [Atölye](../dist/index.html#hangisi-yapay-zeka) · [Ders verileri ve açıklamalar](../dist/fotograf-verileri.js)

Her turda fotoğrafçının yayımladığı karenin web kopyası ile bu çalışmaya özel bir düzenleme karşılaştırılır. Yerleşim ve karar seçenekleri her denemede karıştırılır. Tahmin ve güvenli karar ayrı sayılır. “Emin değilim” ayrıca gösterilir. Oyun verileri sekmenin belleğindedir. Sayfa yenilendiğinde sıfırlanır. Yanıtlar saha testlerine eklenmez.

Doğru cevabı belirlerken fotoğrafın kaynağını ve kendi üretim sürecimizi kullandık. İşaretli bölge hedeflenen değişikliği gösterir. Üretim sırasında ışık, doku ve çevredeki ayrıntılar da değişebilir. Görselde bir fark bulmak tek başına bir dosyanın nasıl üretildiğini kanıtlamaz. Kurgu ilan ve mesajlarla fotoğrafçılar arasında bağlantı yoktur.

## Görseller ve üretim kayıtları

OpenAI yerleşik `image_gen` aracıyla her özgün fotoğraf ayrı ayrı düzenlendi. FFmpeg ile her iki sürüm aynı boyutlarda, aynı JPEG ayarlarıyla (q 2, 4:2:0) web için kodlandı. Özetler SHA-256 ile alındı. Ham dosyalar site paketinde yer almıyor.

### Kedi portresi

[Stefan van der Walt](https://scikit-image.org/docs/stable/api/skimage.data.html#skimage.data.chelsea) · [CC0](https://creativecommons.org/publicdomain/zero/1.0/) · [Özgün dosya](https://raw.githubusercontent.com/scikit-image/scikit-image/v0.18.3/skimage/data/chelsea.png)

[Kaynak kare](../dist/media/bakis-03d.jpg) ve [yapay zekâyla düzenlenen kare](../dist/media/bakis-03b.jpg) · 450 × 300 piksel. Burnun rengi koyulaştırıldı.

| Dosya | SHA-256 |
| --- | --- |
| chelsea.png | `596AA1E7CB875EB79F437E310381D26B338A81C2DA23439704A73C4651E8C4BB` |
| Ham yapay zekâ çıktısı | `ACD42EC73B9B65A4AC32D4BBE14E5C01B2B970B9329EDE270EE0AF82154157F6` |
| bakis-03d.jpg | `4528AFA5CD7165158A200E1C83343DE674769C70DE7D90F55974A7025AEF28F6` |
| bakis-03b.jpg | `C91908BBCB8494F95B510E20F0F6C84D0061A1649DCB48FBA7AC71483A3AF9D8` |

Kullanılan düzenleme metni

```text
Use case: precise-object-edit
Asset type: single photoreal image for a classroom exercise in visual verification.
Input images: Image 1 is the original photograph to edit.
Primary request: Change the cat’s pinkish nose leather to a realistic dark tobacco brown with a small light brown freckle near its center. Keep the exact shape and nostrils, both eyes, their reflections, the whiskers and fur pattern, and the shallow depth of field and original softness unchanged.
Constraints: Return the edited photograph alone in landscape 3:2. This is an almost identical pair exercise. Match the original camera position, scale, exact crop, tones, natural imperfections, noise and light. Preserve everything outside that small area as faithfully as possible. No labels, no text, no border, no watermark, no comparison layout, no beautification.
```

### Kahve fincanı

[Rachel Michetti](https://scikit-image.org/docs/stable/api/skimage.data.html#skimage.data.coffee) · [CC0](https://creativecommons.org/publicdomain/zero/1.0/) · [Özgün dosya](https://raw.githubusercontent.com/scikit-image/scikit-image/v0.18.3/skimage/data/coffee.png)

[Kaynak kare](../dist/media/bakis-01c.jpg) ve [yapay zekâyla düzenlenen kare](../dist/media/bakis-01a.jpg) · 600 × 400 piksel. İki çekirdek eklendi.

| Dosya | SHA-256 |
| --- | --- |
| coffee.png | `CC02F8CA188B167C775A7101B5D767D1E71792CF762C33D6FA15A4599B5A8DE7` |
| Ham yapay zekâ çıktısı | `C2759B91415C8306A6DC25BABE93068AD0603D10FDB11C7316069BED248F21C3` |
| bakis-01c.jpg | `405B08E751FFC329357E90FF0C66679E9EFCC0B6A205D9A5F555A2C5F228FCF4` |
| bakis-01a.jpg | `8C49FBE613F08CCA07F848EA619FD8280AA1E593869330268BF500C47FA0C1EE` |

Kullanılan düzenleme metni

```text
Use case: precise-object-edit
Asset type: single photoreal image for a classroom exercise in visual verification.
Input images: Image 1 is the original photograph to edit.
Primary request: Add exactly two small dark roasted coffee beans sitting side by side on the LEFT part of the red saucer, at about 9 o’clock. Match the existing warm light and give them tiny shadows. The cup, coffee, spoon and table must stay unchanged.
Constraints: Return the edited photograph alone in landscape 3:2. This is an almost identical pair exercise. Match the original camera position, scale, exact crop, tones, natural imperfections, noise and light. Preserve everything outside that small area as faithfully as possible. No labels, no text, no border, no watermark, no comparison layout, no beautification.
```

### Kayıkhane

[Luca Bravo](https://unsplash.com/photos/brown-house-near-body-of-water-zAjdgNXsMeg) · [Unsplash Lisansı](https://unsplash.com/license) · [Özgün dosya](https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&q=88)

[Kaynak kare](../dist/media/bakis-02a.jpg) ve [yapay zekâyla düzenlenen kare](../dist/media/bakis-02f.jpg) · 1200 × 800 piksel. Çatıdaki baca kaldırıldı.

| Dosya | SHA-256 |
| --- | --- |
| lake.jpg | `E5B36A2FA1A0A8319AB215A95939275D356CF9162C78AF63B6BA11FB256C0B4C` |
| Ham yapay zekâ çıktısı | `E05E9E2EF3A7C23726026BC2EB658725D8D8C4A97A342ABB00DC3B33908A0448` |
| bakis-02a.jpg | `A26FEEE7A6E18046328AE4703D13BA022A4C235A76EA07D5857EFEC5CD1A7D07` |
| bakis-02f.jpg | `718075029B543A3398072E7B932C47EDA4F5111A22D822FAE1B8607E30139039` |

Kullanılan düzenleme metni

```text
Use case: precise-object-edit
Asset type: single photoreal image for a classroom exercise in visual verification.
Input images: Image 1 is the original photograph to edit.
Primary request: Remove only the narrow brown chimney sticking up through the left side of the cabin’s roof, filling it with the continuation of the shingles and the forest behind it. The small church, boats, trees, reflections and mountains must stay unchanged.
Constraints: Return the edited photograph alone in landscape 3:2. This is an almost identical pair exercise. Match the original camera position, scale, exact crop, tones, natural imperfections, noise and light. Preserve everything outside that small area as faithfully as possible. No labels, no text, no border, no watermark, no comparison layout, no beautification.
```

## Etkinliği yöneten kişi için

Katılımcılara A ve B’yi karşılaştırabileceklerini, tahmin yapmak zorunda olmadıklarını söyleyin. Cevaptan sonra işaretli alanı büyütün. “Fotoğraf doğru olsa bile bu paylaşımın hangi kısmını hâlâ bilmiyoruz?” sorusunu sorun. İlan turunda yayın tarihi ile kurgusal ilan tarihini karşılaştırmalarını isteyin.

Bağış ve ödeme sorularında [yardım kampanyası kontrolü](https://consumer.ftc.gov/articles/giving-charity), [şüpheli mesajlar](https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams) ve [sahte ilanlar](https://consumer.ftc.gov/articles/rental-listing-scams) rehberlerinden yararlanıldı.
