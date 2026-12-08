import { identity } from "./identity";
import type { PageContent } from "./types";

const home = "/";

export const tr = {
  locale: "tr",
  htmlLang: "tr",
  ogLocale: "tr_TR",
  title: `Av. ${identity.name}`,
  description: "Talha Anıl Ateş’in hakkımda, çalışma alanları, yaklaşım ve iletişim bilgilerini içeren kişisel avukatlık sitesi.",
  homePath: home,
  alternatePath: "/en/",
  skipLink: "İçeriğe geç",
  navLabel: "Ana menü",
  languageLabel: "Dil",
  portraitAlt: "Av. Talha Anıl Ateş portresi",
  notFoundTitle: `Sayfa bulunamadı — ${identity.name}`,
  notFoundDescription: "Aradığınız sayfa mevcut değil.",
  notFoundHeading: "Sayfa bulunamadı",
  notFoundBody: "Bu adreste bir sayfa yok.",
  notFoundLink: "Ana sayfaya dön",
  profile: {
    name: identity.name,
    tagline: "Hukuka genç ve dinamik bir bakış açısı.",
    statement: "Her hukuki konu, kendine özgü koşulları içinde, dikkatle ve açık bir iletişimle ele alınır.",
    aboutLinkLabel: "Hakkımda",
  },
  navigation: [
    { id: "home", href: `${home}#home`, label: "Ana Sayfa" },
    { id: "hakkimda", href: `${home}#hakkimda`, label: "Hakkımda" },
    { id: "alanlar", href: `${home}#alanlar`, label: "Çalışma Alanları" },
    { id: "yaklasim", href: `${home}#yaklasim`, label: "Yaklaşım" },
    { id: "iletisim", href: `${home}#iletisim`, label: "İletişim" },
  ],
  about: {
    id: "hakkimda",
    title: "Hakkımda",
    paragraphs: [
      "Hukuk, benim için bir meslekten önce bir tutku. Her yeni konuda doğru soruyu sormanın ve en uygun çözümü aramanın heyecanını ilk günkü gibi taşıyorum.",
      "Lisans eğitimim boyunca gönüllü stajlarla icra dairelerinden duruşma salonlarına, dilekçe yazımından insan hakları başvurularına uzanan geniş bir alanda çalıştım. Okulu ve çalışma hayatını bir arada yürütmek; yoğun bir tempoda öncelik belirlemeyi, zor koşullar altında soğukkanlı kalmayı ve değişen şartlara hızla uyum sağlamayı erken yaşta öğretti.",
      "Avukatlık stajım ve sonrasındaki meslek hayatımda farklı sektörlerden kurumsal yapılara sürekli danışmanlık verirken; ticari sözleşmelerin hazırlanmasından müzakere masasına, dava dosyalarından icra ve konkordato süreçlerine kadar mesleğin pek çok yönünü yakından deneyimledim.",
      "Uluslararası klinik araştırma sözleşmeleri ve bütçe süreçlerinde edindiğim deneyim ise sözleşmelere yalnızca hukuki değil, ticari ve operasyonel bir gözle de bakmamı sağladı. Bugün Altınbaş Üniversitesi’nde Özel Hukuk yüksek lisansıma devam ederken, öğrenmeyi mesleğin ayrılmaz bir parçası olarak görmeye devam ediyorum.",
    ],
    facts: [
      { label: "Eğitim", lines: ["LL.M. Özel Hukuk (devam ediyor)", "Hukuk Fakültesi Lisans"] },
      { label: "Diller", lines: ["Türkçe, İngilizce", "Japonca (orta düzey)"] },
      { label: "İlgi Alanları", lines: ["Sözleşmeler, KVKK, İş Hukuku, Şirketler Hukuku"] },
    ],
  },
  practice: {
    id: "alanlar",
    label: "Hizmet Kapsamı",
    title: "Çalışma Alanları",
    introStart: "Sözleşme müzakere süreçlerinize destek başta olmak üzere, ",
    introEmphasis: "her konuya özel",
    introEnd: " hukuki danışmanlık.",
    areas: [
      {
        id: "sozlesmeler",
        title: "Sözleşme Hazırlama ve Müzakere Süreçleri",
        description: "Ticari sözleşmelerin hazırlanması, incelenmesi ve revizyonu; müzakere sürecinin her aşamasında destek ve risk değerlendirmesi.",
        featured: true,
      },
      {
        id: "sirket-danismanligi",
        title: "Şirketlere Hukuki Danışmanlık",
        description: "Günlük hukuki konularda sürekli danışmanlık, iç süreçlerin ve uyum gerekliliklerinin takibi.",
      },
      {
        id: "is-hukuku",
        title: "İş Hukuku",
        description: "İşveren ve çalışan tarafında danışmanlık, işçilik alacakları ve dava süreçleri.",
      },
      {
        id: "kira-gayrimenkul",
        title: "Kira ve Gayrimenkul Hukuku",
        description: "Kira sözleşmeleri, tahliye ve kira bedeline ilişkin uyuşmazlıklar.",
      },
      {
        id: "aile-hukuku",
        title: "Aile Hukuku",
        description: "Boşanma, nafaka ve velayet süreçleri.",
      },
      {
        id: "icra-tahsilat",
        title: "İcra ve Tahsilat",
        description: "İcra takipleri, tahsilat işlemleri ve konkordato süreçleri.",
      },
    ],
  },
  approach: {
    id: "yaklasim",
    label: "Çalışma Anlayışı",
    title: "Yaklaşım",
    leadStart: "Genç, yenilikçi ve ",
    leadEmphasis: "açık bir iletişimle;",
    leadEnd: " her hukuki konu kendi koşulları içinde ele alınır.",
    body: "Çalışma sürecinde mesleki gizlilik, dikkatli değerlendirme ve ölçülü hareket etme ilkeleri gözetilir. Sürecin kapsamı ve olası adımları, anlaşılır bir dille paylaşılır.",
    principles: [
      { title: "Gizlilik", description: "Paylaşılan her bilgi, meslek kuralları çerçevesinde özenle korunur." },
      { title: "Şeffaflık", description: "Süreç, olası seçenekler ve adımlar açıkça paylaşılır." },
      { title: "Güncellik", description: "Mevzuat ve içtihattaki gelişmeler yakından takip edilir." },
    ],
  },
  contact: {
    id: "iletisim",
    label: "Görüşme Talebi",
    title: "İletişim",
    intro: "Bir görüşme talebi iletmek veya iletişim kurmak için e-posta adresi kullanılabilir.",
    emailLabel: "E-posta",
    requestLabel: "E-posta ile görüşme talebi",
    requestHref: `${identity.emailHref}?subject=${encodeURIComponent("Görüşme Talebi")}`,
  },
  footer: {
    name: `Av. ${identity.name}`,
    legal: "Bu internet sitesi, Avukatlık Kanunu ve Türkiye Barolar Birliği meslek kurallarına uygun olarak yalnızca bilgilendirme amacıyla hazırlanmıştır. Sitedeki içerikler hukuki görüş veya tavsiye niteliği taşımaz.",
  },
} as const satisfies PageContent;
