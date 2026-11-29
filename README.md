# elifozgur.com

Klinik Psikolog Elif Özgür Önal'ın web sitesi. [Astro](https://astro.build) ile yapılmış statik bir sitedir; Cloudflare üzerinden yayınlanır ve içerikler [Pages CMS](https://pagescms.org) ile düzenlenir (`.pages.yml`).

## Komutlar

| Komut             | Açıklama                                   |
| ----------------- | ------------------------------------------ |
| `npm install`     | Bağımlılıkları kurar                       |
| `npm run dev`     | Yerel geliştirme sunucusu (`localhost:4321`) |
| `npm run build`   | Siteyi `dist/` klasörüne derler            |
| `npm run preview` | Derlenen siteyi yerelde önizler            |

## Yapı

- `src/pages/` – Sayfalar. `calisma-alanlari/[alan].astro` her çalışma alanı için ayrı sayfa üretir.
- `src/components/` – Header, Footer, SEO etiketleri (`SEOHead.astro`), SSS ve görüşme seçenekleri.
- `src/data/` – CMS'ten düzenlenen içerikler (JSON) ve `schema.js` (Google için yapılandırılmış veri).
  - `calisma-alanlari/*.json` – Her çalışma alanı. `icerik` alanı doluysa `/calisma-alanlari/<dosya-adı>/` sayfası oluşur.
  - `egitimler-sabit.js` – Eğitimler sayfasının içeriği (CMS'ten değil, koddan düzenlenir).
- `src/pages/llms.txt.ts` – Yapay zekâ sistemleri için `/llms.txt` özetini site verilerinden üretir.
- `public/` – Görseller (`uploads/`), `robots.txt`, `_headers`, favicon/ikonlar, Google doğrulama dosyası ve IndexNow anahtarı (`<anahtar>.txt`).
- `.github/workflows/indexnow.yml` – `main` dalına her push sonrası site haritasındaki adresleri IndexNow (Bing, Yandex) ile bildirir.
