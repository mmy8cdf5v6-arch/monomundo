# Monomundo — Sprint 1 Prototype

Monomundo is an AI Decision Engine for travel. It is designed to help people make better travel decisions in less time rather than simply returning search results.

## Purpose

This prototype demonstrates the first complete product flow:

1. Capture a travel decision in natural language.
2. Show a brief, honest understanding state.
3. Present a primary recommendation, alternatives, transparent scoring, and local deterministic refinement.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality checks

```bash
npm run lint
npm run test
npm run build
npm run format
```

## Current limitations

- No AI model or external API is connected.
- No live travel, weather, pricing, booking, or map data is used.
- Refinement recognizes a deliberately small set of local keywords.
- Recommendations do not adapt beyond the included deterministic demo behavior.

All destinations, explanations, confidence labels, rankings, and Decision Scores are mock data created solely for this prototype. They must not be treated as scientific certainty or current travel advice.

---

# İktisat — bilim ve tarih uygulaması (`/iktisat`)

Aynı Next.js projesi içinde, `/iktisat` yolunda çalışan bağımsız bir öğrenme
uygulaması. iPhone ve iPad'de Safari üzerinden **Ana Ekrana Ekle** ile tam ekran,
çevrimdışı çalışan bir uygulama (PWA) olarak kullanılmak üzere tasarlandı.

## İçerik

- **28 ders**, üç modül: Temel İktisat (8), Makroiktisat (7), İktisat Tarihi (13).
- Her derste anlatım, örnek, formül ve alıntı bölümleri; sonunda 3 soruluk sınav.
- **Zaman çizelgesi**: MÖ 350'den bugüne 38 dönüm noktası, döneme göre filtrelenebilir.
- **24 düşünür** kartı: katkılar, yaşam tarihleri, alıntılar ve ilgili ders bağlantısı.
- **59 kavramlık sözlük**, Türkçe karakter kullanmadan da arayabilen arama.
- **Aralıklı tekrar kartları** (Leitner): doğru bilinen kart 1, 3, 7, 21 gün sonra döner.
  Oturum başına en fazla 15 kart sorulur.

İçerik veri dosyalarında durur: `src/data/iktisat/`. Yeni ders eklemek için ilgili
modül dosyasına bir `Lesson` nesnesi eklemek yeterlidir; sayfa, sıralama, ilerleme
ve statik üretim otomatik olarak güncellenir.

## Çalıştırma

```bash
npm install
npm run dev      # http://localhost:3000/iktisat
```

Service worker yalnızca üretim derlemesinde kaydolur:

```bash
npm run build && npm start
```

## iPhone / iPad'e kurmak

1. Uygulamayı bir yere yayımla (Vercel vb.) ya da aynı Wi-Fi ağında
   `npm run build && npm start -- -H 0.0.0.0` ile çalıştır.
2. iPhone/iPad'de Safari ile `.../iktisat` adresini aç.
3. Paylaş menüsü → **Ana Ekrana Ekle**.

Ana ekrandan açıldığında tarayıcı çubuğu olmadan tam ekran çalışır, simgesi ve
açılış rengi `public/manifest.webmanifest` dosyasından gelir. Bir kez açılan
sayfalar `public/sw.js` sayesinde çevrimdışı da açılır.

İlerleme (okunan dersler, sınav puanları, kart tekrar takvimi) yalnızca cihazın
`localStorage`ında tutulur; hiçbir yere gönderilmez. Sözlük sayfasının altındaki
**İlerlemeyi sıfırla** düğmesiyle temizlenebilir.

## Simgeler

Uygulama simgeleri bağımlılıksız bir betikle üretilir:

```bash
npm run icons    # public/icons/*.png
```

## Kalite kontrolleri

```bash
npm run lint
npm run test     # ilerleme, aralıklı tekrar, arama ve içerik bütünlüğü testleri
npm run build
```

## Sınırlar

- İçerik giriş düzeyinde bir derstir; akademik kaynak ya da yatırım tavsiyesi değildir.
- Sayısal örnekler kavramı anlatmak için seçilmiştir, güncel veri içermez.
- Tarih bölümü ana hatları verir; tartışmalı yorumlar kısaca belirtilir, derinleştirilmez.
