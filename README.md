# Talha Anıl Ateş

Talha Anıl Ateş’in Türkçe ve İngilizce bireysel avukatlık sitesi. Site, sahibi tarafından sağlanan klasik Avrupa/antetli kâğıt estetiğindeki tasarım referansının mevcut Astro mimarisine aktarımıdır.

## Teknik yapı

- Astro 7, statik çıktı (`dist/`)
- TypeScript strict mode
- Tailwind CSS 4 ve merkezi global CSS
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

Cloudflare Pages:

- Build command: `npm run build`
- Output directory: `dist`
- Root directory: depo kökü
- Node: `22.23.4` veya desteklenen daha yeni çift sürüm

## Sayfalar ve içerik

Türkçe rota `/`, İngilizce rota `/en/` adresindedir. Her rota ayrı statik HTML üretir; canonical ve `hreflang` bağlantıları bulunur.

Sayfa sırası:

1. Hero
2. Hakkımda / About
3. Çalışma Alanları / Practice Areas
4. Yaklaşım / Approach
5. İletişim / Contact

Tüm görünür metinler `src/data/tr.ts` ve `src/data/en.ts` dosyalarındadır. Ortak ad, e-posta ve portre `src/data/identity.ts` içinde tutulur. İletişim yalnızca e-posta ile sağlanır; telefon verisi bulunmaz.

## Portre ve fontlar

Geçici portre `public/images/portrait-reference.webp` dosyasıdır. Yeni orijinal portre geldiğinde yalnızca bu dosya ve gerekirse `src/data/identity.ts` içindeki boyutlar değiştirilmelidir.

Yerel fontlarda Cormorant Garamond’ın yalnızca normal 500 ağırlığı vardır. Referanstaki italik kullanım tarayıcı senteziyle karşılanır; özgün italik görünüm için daha sonra lisanslı yerel italik dosyası eklenmelidir.

## Heceleme ve yayın

Türkçe metni değiştirerek soft hyphen ekleyen JavaScript kullanılmaz. Paragraflarda dil etiketine bağlı CSS `hyphens: auto` ve kontrollü satır kırma uygulanır; başlık, özel ad ve e-posta kapsam dışıdır.

Tasarım onay sürümü `robots.txt`, metadata ve `public/_headers` ile indekslemeye kapalıdır. Portre ile hukuki bilgilendirme ve çalışma alanı ifadeleri onaylanmadan bu ayarlar değiştirilmemelidir.
