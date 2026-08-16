# İktisat Defteri

Türkçe iktisat öğrenme uygulaması: ders metinleri, interaktif grafikler, aralıklı
tekrar kartları, deneme sınavı ve iktisadi düşünce tarihi çizelgesi.

Yayımlanan sürüm: <https://claude.ai/code/artifact/146b673d-2a5e-404e-b425-c35bf7f6c955>

> Bu klasör, monomundo (seyahat karar motoru) uygulamasından bağımsızdır ve onunla
> hiçbir kod paylaşmaz. Yalnızca kaynağı bir arada tutmak için burada durur; kök
> dizindeki Next.js derlemesine dahil değildir, lint ve format denetimlerinin
> dışında bırakılmıştır.

## İçindekiler

| | |
|---|---|
| Modül | 4 |
| Ders | 35 |
| Sınav sorusu | 105 |
| İnteraktif grafik | 21 |
| Sözlük kavramı | 90 |
| Düşünür | 39 |
| Zaman çizelgesi olayı | 55 |

## Yapı

```
iktisat-defteri/
├─ build.py                 içerik + kaynak → dist/iktisat-defteri.html
├─ content/                 tüm metin ve veri (kod içermez)
│  ├─ modules.json          modül tanımları ve renk anahtarları
│  ├─ lessons.json          dersler: bölümler + sınav soruları
│  ├─ glossary.json         sözlük kavramları
│  ├─ thinkers.json         düşünürler
│  ├─ timeline.json         zaman çizelgesi olayları
│  └─ eras.json             dönem etiketleri
├─ src/
│  ├─ styles.css            token tabanlı tema (açık/koyu), tüm bileşen stilleri
│  ├─ app-core.js           durum, yönlendirme, ana ekran, dersler, ders içi sınav
│  ├─ app-charts.js         SVG grafik motoru + 21 grafiğin tanımı
│  └─ app-study.js          kartlar, deneme sınavı, istatistik, ayarlar, arama
├─ test/smoke.mjs           Playwright duman testi
└─ dist/iktisat-defteri.html  derlenmiş çıktı (yayımlanan dosya)
```

`src/` içindeki üç JS dosyası tek bir IIFE'nin ardışık parçalarıdır; ayrı ayrı
çalıştırılamaz, yalnızca `build.py` tarafından bu sırayla birleştirilir.

## Derleme

```bash
python3 build.py           # dist/iktisat-defteri.html üretir
python3 build.py --check   # yazmadan doğrular; dist güncel değilse hata verir
```

`build.py` yalnızca birleştirmez, doğrular da: yinelenen kimlikler, kırık ders /
düşünür / dönem bağlantıları, geçersiz `answerIndex`, modül içinde boşluklu ders
sırası, bilinmeyen bölüm türü ve tanımsız `chartId` derlemeyi durdurur.

Çıktı, claude.ai artifact olarak yayımlanmak üzere tasarlandığı için `<!doctype>`,
`<html>`, `<head>`, `<body>` etiketlerini içermez — bunları yayın katmanı sarar.

## Test

```bash
python3 build.py
node test/smoke.mjs                 # Playwright kurulu ve çözülebilir olmalı
node test/smoke.mjs --shots         # test/shots/ altına ekran görüntüleri
```

Playwright ya da Chromium standart yerde değilse:

```bash
PLAYWRIGHT_MODULE=/yol/playwright/index.mjs CHROMIUM=/yol/chrome node test/smoke.mjs
```

Test 390×844 mobil görünümde şunları denetler: sekme yapısı ve kök dilin `tr`
olması (Türkçe büyük harf dönüşümü buna bağlı), 21 grafiğin tamamının çizilmesi ve
her kaydırıcının okuma metnini gerçekten değiştirmesi, ders tamamlama, kart akışı,
yazarak cevaplamanın aksansız girdiyi kabul etmesi, sınav sonucu, istatistikler,
yedekleme, aksansız arama, yeniden yüklemede ilerlemenin korunması, koyu tema ve
320/390/768 px'te yatay taşma olmaması.

## Nasıl değiştirilir

**Ders eklemek** — `content/lessons.json` içine bir nesne ekle: `id`, `moduleId`,
`order` (modül içinde kesintisiz 1..n), `title`, `subtitle`, `minutes`,
`keyTerms`, `sections`, `quiz`. Bölüm türleri:

| `kind` | alanlar |
|---|---|
| `text` | `title` (isteğe bağlı), `body` |
| `list` | `title`, `items[]` |
| `formula` | `title`, `expression`, `note` |
| `example` | `title`, `body` |
| `quote` | `text`, `source` |
| `chart` | `chartId` |

**Grafik eklemek** — `src/app-charts.js` içindeki `CHARTS` sözlüğüne, girintisi
dört boşluk olan `"kimlik": {` satırıyla başlayan bir kayıt ekle (`build.py` grafik
kimliklerini bu kalıpla tarar). Kayıt şu alanları taşır:

```js
"kimlik": {
  title: "Başlık",
  note: "Grafiğin altındaki açıklama.",
  controls: [
    { key: "x", label: "Etiket", min: 0, max: 100, step: 5, def: 50, fmt: v => "%" + v },
    { key: "y", type: "choice", label: "Seçim", def: "a", options: [["a", "A"], ["b", "B"]] }
  ],
  draw: function (p) { return { svg: "...", text: "canlı okuma metni" }; }
}
```

`draw`, denetimlerin güncel değerlerini alır ve SVG dizesi ile bir okuma cümlesi
döndürür. Koordinatlar 0–1 birim uzayındadır; `frame()`, `gLine()`, `gPoly()`,
`gArea()`, `gRect()`, `gDot()`, `gTxt()`, `curve()` yardımcıları bunu piksel
uzayına çevirir. Renkler daima CSS değişkenlerinden alınır (`var(--accent)`,
`var(--makro)`, `var(--no)`, `var(--tarih)`) — böylece grafikler koyu temada da
doğru çalışır. Okuma metni erişilebilirlik için SVG'nin `aria-label` değerine de
yazılır, bu yüzden grafiği kelimelerle anlatmalıdır.

**Tema değiştirmek** — renkler yalnızca `styles.css`'in üç blokunda tanımlıdır:
`:root` (açık), `@media (prefers-color-scheme: dark) :root:not([data-theme="light"])`
ve `:root[data-theme="dark"]`. Bir rengi yalnızca bu bloklardan birinde tanımlamak,
diğer temada okunmaz sayfaya yol açar.

## Veri saklama

İlerleme yalnızca tarayıcının `localStorage`'ında, `iktisat-defteri-v1` anahtarında
tutulur; sunucu yoktur. Kayıt şu alanları taşır: `lessons` (okundu / en iyi skor),
`cards` (Leitner kutusu ve tekrar tarihi), `days` ve `streak` (çalışma geçmişi),
`wrong` ve `qstats` (soru bazlı doğru-yanlış), `exams`, `custom` (kullanıcının
kendi kartları), `prefs`. Uygulama içindeki **Çalış → Ayarlar** bölümünden bu kayıt
metin olarak dışa aktarılıp geri yüklenebilir.

## Yayımlama

`dist/iktisat-defteri.html` dosyasını yukarıdaki artifact adresine, aynı URL'yi
koruyacak biçimde yeniden yayımla. Bağlantıyı paylaşılan sürüm ayrı sabitlenir:
yeni sürümün izleyicilere görünmesi için artifact sayfasındaki paylaşım menüsünden
güncel sürüme geçirmek gerekir.
