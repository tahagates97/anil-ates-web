import { identity } from "./identity";
import type { PageContent } from "./types";

const home = "/";

export const tr = {
  locale: "tr",
  htmlLang: "tr",
  ogLocale: "tr_TR",
  title: `${identity.name} — Avukat`,
  description: "Talha Anıl Ateş’in İstanbul’daki hukuki danışmanlık ve avukatlık faaliyetleri.",
  homePath: home,
  alternatePath: "/en",
  skipLink: "İçeriğe geç",
  menuOpen: "Menü",
  menuClose: "Menüyü kapat",
  homeAria: "ana sayfa",
  navLabel: "Sayfa bölümleri",
  footerNavLabel: "Alt bilgi",
  languageLabel: "Dil",
  portraitAlt: "Talha Anıl Ateş’in portresi",
  notFoundTitle: `Sayfa bulunamadı — ${identity.name}`,
  notFoundDescription: "Aradığınız sayfa mevcut değil.",
  notFoundHeading: "Sayfa bulunamadı",
  notFoundBody: "Bu adreste bir sayfa yok.",
  notFoundLink: "Ana sayfaya dön",
  profile: {
    name: identity.name,
    wordmark: "T. A. Ateş",
    roleLine: "Avukat · İstanbul",
    statement: "İstanbul’da hukuki danışmanlık ve avukatlık faaliyetleri.",
    heroLinkLabel: "Görüşme talebi",
  },
  navigation: [
    { id: "ana-sayfa", href: home, label: "Ana Sayfa" },
    { id: "calisma-alanlari", href: `${home}#calisma-alanlari`, label: "Çalışma Alanları" },
    { id: "yaklasim", href: `${home}#yaklasim`, label: "Yaklaşım" },
    { id: "iletisim", href: `${home}#iletisim`, label: "İletişim" },
  ],
  practice: {
    index: "01",
    id: "calisma-alanlari",
    title: "Çalışma Alanları",
    intro: "Sunulan hukuki hizmetlerin kapsamı, her konunun özellikleri ve ihtiyaçları doğrultusunda belirlenir.",
    emptyState: "Çalışma alanları, site sahibinin onayının ardından burada yayımlanacaktır.",
    areas: [],
  },
  approach: {
    index: "02",
    id: "yaklasim",
    title: "Yaklaşım",
    lead: "Her hukuki konu, kendi koşulları içinde ve açık bir iletişimle ele alınır.",
    body: "Çalışma sürecinde mesleki gizlilik, dikkatli değerlendirme ve ölçülü hareket etme ilkeleri gözetilir. Sürecin kapsamı ve olası adımları, anlaşılır bir dille paylaşılır.",
  },
  contact: {
    index: "03",
    id: "iletisim",
    title: "İletişim",
    intro: "Bir görüşme talebi iletmek veya iletişim kurmak için e-posta ya da telefon kullanılabilir.",
    requestLabel: "E-posta ile görüşme talebi",
    requestHref: `${identity.emailHref}?subject=${encodeURIComponent("Görüşme talebi")}`,
    urgentNote: "Acil nitelikteki konular için telefon yoluyla iletişim kurulabilir.",
    privacyNote: "İlk iletişimde hassas hukuki bilgi veya belge paylaşmamanız önerilir.",
    channels: [
      { id: "email", label: "E-posta", value: identity.email, href: identity.emailHref },
      { id: "phone", label: "Telefon", value: identity.phone, href: identity.phoneHref },
    ],
  },
} as const satisfies PageContent;
