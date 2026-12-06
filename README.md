# Talha Anıl Ateş

Talha Anıl Ateş için hazırlanmış kişisel web sitesi. Statik bir ön yüzdür. Metinler verilen Türkçe ve İngilizce özgeçmişlerden alınır. Arama motorlarına kapalıdır.

Sitenin amacı mesleki kimliği sade biçimde göstermektir. Müvekkil yorumu, başarı iddiası veya iş getiren bir pazarlama metni yoktur. Avukat sicil numarası 95759’dur. Açık adres yoktur; konum Şişli, İstanbul’dur.

## Teknolojiler

- [Astro](https://astro.build) 7 — statik üretim (`output: "static"`)
- TypeScript — `strict`
- Tailwind CSS 4 — `@tailwindcss/vite`
- Lucide — `lucide-static` üzerinden derleme anında gömülen SVG ikonlar
- Yerel WOFF2 fontlar: Cormorant Garamond 500, Manrope 400–500

Cloudflare adapter, sunucu çalışması, React, CMS, form, analitik veya üçüncü taraf izleme betiği yoktur. `npm run build` çıktısı `dist/` klasörüdür.

## Gereksinimler

Node.js `22.23.4` veya daha yeni bir çift sürüm (22 veya 24). Astro 7, Node 20 ve 23 gibi tek sayılı sürümleri desteklemez. Bu depoda `.nvmrc` ve `.node-version` dosyaları `24` değerindedir.

```bash
nvm use
npm install
```

## Komutlar

```bash
npm run dev       # yerelde önizleme, varsayılan http://localhost:4321
npm run check     # Astro ve TypeScript denetimi
npm run build     # dist/ üretir
npm run preview   # üretim çıktısını yerelde sunar
```

## Cloudflare Pages

Depo `main` dalına bağlandığında her push’ta otomatik derleme beklenir.

| Ayar | Değer |
| --- | --- |
| Framework | Astro veya None |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | depo kökü |
| Node | `NODE_VERSION=22.23.4` veya daha yeni çift sürüm (`24` uygun) |

Adapter eklenmez. SSR veya sunucu işlevi yoktur.

## Diller

İki statik sayfa vardır. Türkçe `/`, İngilizce `/en`. Dil seçimi gerçek bağlantıdır; istemci tarafında bir dil çerçevesi yoktur. Başlıkta `lang` ve `hreflang` vardır. Metinler `src/data/tr.ts` ve `src/data/en.ts` içindedir. İki dilde ortak olan ad, e-posta, telefon ve portre `src/data/identity.ts` dosyasındadır.

## İçeriği güncelleme

Görünen metinler bileşenlerin içine yazılmaz. Kaynaklar:

- `src/data/identity.ts` — ad, e-posta, telefon, portre
- `src/data/tr.ts` — Türkçe sayfa metni
- `src/data/en.ts` — İngilizce sayfa metni
- `src/data/site.ts` — `noindex` ve tema rengi

Özgeçmişte olmayan bir bilgi eklenmez. Sicil numarası sahip tarafından verilmiştir: 95759. Sokak adresi yoktur; konum Şişli, İstanbul olarak kalır. E-posta `mailto:`, telefon `tel:` bağlantısıdır. Konum satırında bağlantı yoktur. Çok satırlı bir değer için metnin içine `\n` konur.

## Görseller

Portre yolu `src/data/identity.ts` içindeki `portrait` alanındadır. Şu anki dosya `public/images/portrait.jpg`. Gri stüdyo zemini sayfanın fildişi rengine çekilmiştir. Başka bir fotoğraf geldiğinde:

1. Dosyayı `public/images/` altına koyun. WebP, yaklaşık 3:4 oran ve uzun kenarı 1600 piksel civarı yeterlidir.
2. `src`, `width` ve `height` değerlerini yeni dosyaya göre güncelleyin.
3. `src/data/tr.ts` ve `src/data/en.ts` içindeki `portraitAlt` metnini fotoğrafı tarif edecek şekilde güncelleyin.

Başka birinin stok portresi kullanılmaz. Hero görseli lazy-load edilmez. Sayfanın alt kısmına eklenecek sonraki görseller `loading="lazy"` almalıdır.

## Fontlar

Dosyalar `public/fonts/` içindedir. Latin ve Latin Extended alt kümeleri birlikte Türkçe karakterleri (`ı İ ğ Ğ ş Ş ö Ö ü Ü ç Ç`) karşılar. Ağırlıklar yalnız kullanılanlarla sınırlıdır: Cormorant Garamond 500, Manrope 400 ve 500.

`src/styles/global.css` içindeki `@font-face` kuralları bu dosyaları unicode aralığıyla bağlar. Yeni bir ağırlık ancak gerçekten kullanılacaksa eklenir. SIL Open Font License metinleri aynı klasördedir: `CormorantGaramond-OFL.txt`, `Manrope-OFL.txt`.

## Arama motorları

Tasarım onayı sürümü indekslenmez:

- `public/robots.txt` tüm taramayı kapatır
- sayfa başlığında `noindex, nofollow` vardır
- `public/_headers` Cloudflare için `X-Robots-Tag` gönderir

Yayından önce gerçek bilgiler ve meslek kurallarına uygunluk kontrol edildikten sonra bu üç yer birlikte gözden geçirilir.
