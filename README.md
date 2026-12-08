# Talha Anıl Ateş

Talha Anıl Ateş’in Türkçe ve İngilizce bireysel avukatlık sitesi. Editorial, sade ve statik bir ön yüzdür; CV veya ekip/büro sitesi değildir. Tasarım onay sürümü arama motorlarına kapalıdır.

## Teknik yapı

- Astro 7, statik çıktı (`dist/`)
- TypeScript strict mode
- Tailwind CSS 4
- Yerel Cormorant Garamond 500 ve Manrope 400–500 fontları
- Cloudflare Pages uyumlu, adaptersiz yapı

Backend, iletişim formu, CMS, analitik, istemci framework’ü veya üçüncü taraf izleme betiği yoktur.

## Kurulum ve komutlar

Node.js `22.23.4` veya daha yeni desteklenen çift sürüm gerekir. `.nvmrc` ve `.node-version` dosyaları `24` değerindedir.

```bash
nvm use
npm install
npm run dev
npm run check
npm run build
npm run preview
```

Cloudflare Pages ayarları:

- Build command: `npm run build`
- Output directory: `dist`
- Root directory: depo kökü
- Node: `22.23.4` veya desteklenen daha yeni çift sürüm

## Sayfalar ve içerik

Türkçe rota `/`, İngilizce rota `/en` adresindedir. Dil seçimi gerçek bağlantılar ve `hreflang` ile çalışır.

Sayfa sırası:

1. Hero
2. Çalışma Alanları / Practice Areas
3. Yaklaşım / Approach
4. İletişim / Contact

Tüm görünür metinler `src/data/tr.ts` ve `src/data/en.ts` dosyalarındadır. Ortak doğrulanmış ad, e-posta, telefon ve portre `src/data/identity.ts` içinde tutulur.

Çalışma alanları henüz onaylanmadığı için `practice.areas` dizileri boştur. Alanlar site sahibi tarafından onaylandıktan sonra iki dilde bu dizilere eklenmelidir. Yaklaşım metinleri de yayımdan önce site sahibince onaylanmalıdır.

## Görsel

Mevcut portre `public/images/portrait.jpg` dosyasıdır. Projede doğal arka planı korunmuş ayrı bir orijinal bulunmadığından görsel yalnızca CSS ile düşük doygunluklu sunulur; kişi veya arka plan yapay olarak üretilmez.

Yeni bir orijinal fotoğraf geldiğinde dosya `public/images/` altına eklenmeli; `src/data/identity.ts` içindeki yol ve boyutlar ile iki dildeki `portraitAlt` güncellenmelidir.

## Yayın öncesi

`robots.txt`, sayfa metadata’sı ve `public/_headers` birlikte indekslemeyi engeller. Portre, çalışma alanları, yaklaşım metni ve meslek kurallarına uygunluk onaylanmadan bu ayarlar değiştirilmemelidir.
