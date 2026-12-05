# Anıl Ateş

İstanbul Barosu’na kayıtlı avukat Anıl Ateş için hazırlanmış kişisel web sitesi. Bu sürüm tasarım onayı içindir: statik bir ön yüz, gerçek mesleki bilgilerin yerini tutan açık işaretli alanlar ve arama motorlarına kapalı bir yayın.

Sitenin amacı mesleki kimliği sade biçimde göstermektir. Müvekkil yorumu, başarı iddiası veya iş getiren bir pazarlama metni yoktur.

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

## İçeriği güncelleme

Görünen metinler bileşenlerin içine yazılmaz. Kaynaklar:

- `src/data/profile.ts` — ad, baro cümlesi, portre, hakkında alanları, iletişim
- `src/data/navigation.ts` — bölüm kimlikleri ve menü
- `src/data/practice-areas.ts` — faaliyet alanları
- `src/data/site.ts` — sayfa başlığı, açıklama, `noindex`

Henüz bilinmeyen bir alan `placeholder: true` kalır ve sayfada “Yer tutucu” olarak işaretlenir. Gerçek bilgi geldiğinde değer değiştirilir ve `placeholder` `false` yapılır. Sicil numarası, eğitim, mesleğe başlama tarihi, dil ve iletişim bilgisi uydurulmaz.

İletişim satırı bağlantı olmasın diye yer tutucularda `href` yoktur. Gerçek e-posta veya telefon eklenirken `placeholder` kapatılır ve adres yazılır:

```ts
{
  id: "email",
  label: "E-posta",
  value: "ad@alanadi.com",
  href: "mailto:ad@alanadi.com",
  placeholder: false,
}
```

Telefon için `href` değeri `tel:+90...` biçimindedir. Adreste satır kırmak için metnin içine `\n` konur.

## Görseller

Portre yolu `src/data/profile.ts` içindeki `portrait` alanındadır. Şu anki dosya `public/images/portrait.svg` plakasıdır. Gerçek fotoğraf geldiğinde:

1. Dosyayı `public/images/` altına koyun. WebP, yaklaşık 3:4 oran ve uzun kenarı 1600 piksel civarı yeterlidir.
2. `src`, `width` ve `height` değerlerini yeni dosyaya göre güncelleyin.
3. `alt` metnini fotoğrafı tarif edecek şekilde yazın. Yer tutucu kalkınca `caption` boş bırakılabilir.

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
