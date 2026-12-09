# Talha Anıl Ateş

Talha Anıl Ateş’in Türkçe ve İngilizce bireysel avukatlık sitesi. Site, sahibi tarafından sağlanan klasik Avrupa/antetli kâğıt estetiğindeki tasarım referansının mevcut Astro mimarisine aktarımıdır.

## Teknik yapı

- Astro 7, statik çıktı (`dist/`)
- TypeScript strict mode
- Tailwind CSS 4 ve merkezi global CSS
- Yerel Cormorant Garamond 500 ve Manrope 400–500 fontları
- Cloudflare Pages uyumlu, adaptersiz yapı

İletişim formu, analitik, istemci framework’ü veya üçüncü taraf izleme betiği yoktur. Ana sayfalar statiktir. Yayımlanmış yazılar Cloudflare Pages Functions ile, her istekte Supabase’den okunarak ilk HTML yanıtına yerleştirilir. Astro adapter’ı veya Cloudflare Workers platformuna geçiş yoktur.

## Kurulum ve komutlar

Node.js `22.23.4` veya daha yeni desteklenen çift sürüm gerekir. `.nvmrc` ve `.node-version` dosyaları `24` değerindedir.

```bash
nvm use
npm install
npm run dev
npm run test
npm run check
npm run build
npm run preview
```

`npm run dev` yalnızca statik Astro sayfalarını açar; yazı fonksiyonlarını çalıştırmaz. Fonksiyonları yerel olarak denemek için:

```bash
cp .dev.vars.example .dev.vars
npm run build
npm run pages:dev
```

`.dev.vars` Git’e girmez. İçine yalnızca mevcut Supabase projesinin URL’si ve publishable key yazılır:

```dotenv
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_PUBLISHABLE_KEY=sb_publishable_your-key
```

Secret veya `service_role` key yazılmamalıdır. Uygulama bu tür bir anahtarı kullanmadan önce reddeder.

Cloudflare Pages:

- Build command: `npm run build`
- Output directory: `dist`
- Root directory: depo kökü
- Node: `22.23.4` veya desteklenen daha yeni çift sürüm
- Functions dizini depo kökündeki `/functions` klasörüdür; ayrıca bir adapter kurulmaz

Production ve preview ortamlarına şu değişkenler eklenir:

- `SUPABASE_URL`
- `SUPABASE_PUBLISHABLE_KEY`

Bu değişkenler Pages Functions ortam değişkenidir. `PUBLIC_` önekiyle veya istemci kodunda tanımlanmazlar. Secret ve `service_role` key eklenmez.

Yazı ve görsel okuma politikası SQL Editor’da, uygulama tarafından değil, şu sırayla uygulanır:

1. [supabase/checks/20261209190000_public_published_articles_precheck.sql](supabase/checks/20261209190000_public_published_articles_precheck.sql) yalnızca okunur. `storage.allow_only_operation(text)` yoksa durulur; operation kontrolü olmayan bir anonim SELECT yazılmaz.
2. [supabase/migrations/20261209190000_public_published_articles.sql](supabase/migrations/20261209190000_public_published_articles.sql) yayımlanmış yazıları anonim seçmeye açar ve görsel iznini yayımlanmış bir kapağa veya Tiptap `storagePath` değerine bağlar.
3. [supabase/migrations/20261209223000_article_image_download_operation.sql](supabase/migrations/20261209223000_article_image_download_operation.sql) anonim role `storage.operation()` yürütme izni verir ve görsel politikasını doğrudan indirme ile ona eşlik eden nesne bilgisi okumasıyla sınırlar.

İki migration da yönetici politikalarını değiştirmez, anonim yazma vermez ve `article-images` bucket’ını public yapmaz. Listeleme ve signed URL kapalı kalır. Bu projede her iki dosya da bu sırayla uygulanmıştır.

## Sayfalar ve içerik

Türkçe ana sayfa `/`, İngilizce ana sayfa `/en/` adresindedir. Yazı listeleri `/yazilar/` ve `/en/articles/`, yazı sayfaları `/yazilar/{slug}/` ve `/en/articles/{slug}/` adresindedir. Ana sayfalar statik HTML üretir. Yazı sayfaları her istekte yayımlanmış kayıtlardan üretilir; canonical, `hreflang` ve sitemap için yeni bir build gerekmez.

Yalnızca `status = published` ve `published_at <= now()` olan yazılar listelenir, detayda açılır, sitemap’e girer ve görsel verebilir. Taslak, ileri tarihli ve yayın tarihi boş yazılar ile yalnız onlara ait görseller anonim değildir. Taslak bir çeviri dil değiştirince açılmaz; ziyaretçi o dilin yazı listesine gider. Olmayan veya yayımlanmamış bir slug gerçek HTTP 404 döndürür. Supabase yanıt vermezse sayfa boş liste gibi davranmaz; sade bir uyarıyla HTTP 503 döner.

Görseller private `article-images` bucket’ında kalır. Site yalnızca yayımlanmış bir yazının kapak yolu veya Tiptap `storagePath` değeri olarak referans verdiği dosyayı `/gorseller/articles/{uuid}/{uuid}.webp|png|jpg` adresinden sunar. Süreli Storage adresi kullanılmaz ve yanıtlar uzun süreli önbelleğe alınmaz.

`/sitemap.xml` yayımlanmış yazıları ve sabit sayfaları her istekte üretir. Onay sürümünde `robots.txt` taramayı kapalı tutar ve bulunduğu hostun sitemap adresini ekler.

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
