import { identity } from "./identity";
import type { PageContent } from "./types";

const home = "/";

export const tr = {
  locale: "tr",
  htmlLang: "tr",
  ogLocale: "tr_TR",
  title: `${identity.name} — Avukat`,
  description:
    "Talha Anıl Ateş. Şişli, İstanbul. Avukat ve sözleşme uzmanı.",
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
    heroLines: identity.heroLines,
    roleLine: "Avukat · İstanbul",
    statement: "Şişli, İstanbul. Avukat ve sözleşme uzmanı.",
    heroLinkLabel: "Mesleki geçmiş",
  },
  navigation: [
    { id: "hakkinda", href: `${home}#hakkinda`, label: "Hakkında" },
    { id: "deneyim", href: `${home}#deneyim`, label: "Deneyim" },
    { id: "egitim", href: `${home}#egitim`, label: "Eğitim" },
    { id: "iletisim", href: `${home}#iletisim`, label: "İletişim" },
  ],
  about: {
    index: "01",
    id: "hakkinda",
    title: "Hakkında",
    intro:
      "Kocaeli Üniversitesi Hukuk Fakültesi mezunu. Altınbaş Üniversitesi’nde özel hukuk yüksek lisansına devam ediyor. Mesleki geçmişi avukatlık ile uluslararası klinik araştırmalarda sözleşme çalışmasını kapsar.",
    facts: [
      { id: "location", label: "Konum", value: "Şişli, İstanbul" },
      { id: "registration", label: "Sicil no", value: "95759" },
      {
        id: "role",
        label: "Güncel görev",
        value: "Sözleşme Uzmanı\nMedpace Turkey",
        compact: true,
      },
      {
        id: "education",
        label: "Eğitim",
        value:
          "Kocaeli Üniversitesi Hukuk Fakültesi, 2019–2023\nAltınbaş Üniversitesi, Özel Hukuk yüksek lisansı, 2025–devam ediyor",
        compact: true,
      },
      {
        id: "languages",
        label: "Yabancı diller",
        value:
          "İngilizce — mesleki yeterlilik\nHukuk İngilizcesi, İstanbul Barosu; İş İngilizcesi, British Council\nJaponca — orta düzey\nAlmanca — başlangıç düzeyi",
        compact: true,
      },
    ],
  },
  experience: {
    index: "02",
    id: "deneyim",
    title: "Deneyim",
    intro: "Mesleki deneyim ve stajlar, yakın tarihten başlayarak.",
    detailsLabel: "Ayrıntılar",
    groups: [
      {
        title: "Profesyonel deneyim",
        roles: [
          {
            organization: "Medpace Turkey Klinik Araştırma Ltd. Şti.",
            location: "İstanbul, Türkiye / Uzaktan",
            title: "Sözleşme Uzmanı",
            period: "Temmuz 2026 – Devam ediyor",
            summary:
              "Uluslararası klinik araştırmalarda merkez sözleşmesi, bütçe ve yazışma işlerini yürüttü.",
            points: [
              "Amerika merkezli küresel bir sözleşmeli araştırma kuruluşunda (CRO), uluslararası klinik araştırmaların merkez sözleşmesi ve bütçe süreçlerini yürüttü; çok uluslu bir yapıda kurumsal iş deneyimi edindi.",
              "Türkiye’deki hastaneler, üniversiteler ve araştırma merkezleriyle yapılan klinik araştırma sözleşmelerini ve ilgili sözleşme belgelerini hazırladı, inceledi ve revize etti.",
              "Kurumlarla sözleşme ve bütçe müzakerelerini yürüterek klinik araştırmaların başlatılma, devam ve kontrol süreçlerinde yer aldı.",
              "Araştırma bütçelerini hazırlayarak, güncelleyerek ve takip ederek bütçe yönetimini gerçekleştirdi.",
              "Türkiye’deki üniversitelerle iletişimi yürüttü ve idari kurumlarla resmî yazışmaları yaptı.",
              "Klinik araştırma sürecinin teknik yönlerinde yeni bir sektör deneyimi kazandı.",
            ],
          },
          {
            organization: "Kepekçi & Sepetçi Hukuk Bürosu",
            location: "Sarıyer / İstanbul",
            title: "Avukat",
            period: "Ocak 2025 – Temmuz 2026",
            summary: "Kurumsal müvekkillere danışmanlık verdi; sözleşme, dava ve icra işlerini takip etti.",
            points: [
              "Reklam ajansları, mimarlık ofisleri ve holdingler başta olmak üzere farklı sektörlerdeki kurumsal müvekkillere sürekli hukuki danışmanlık verdi.",
              "Holding ve grup şirketlerinin her biriyle birebir çalıştı; hukuki işlerini ayrı ayrı takip etti.",
              "Müvekkil şirketlerin iç hukuki süreçlerini yönetti; günlük hukuki konularda doğrudan muhatap oldu.",
              "Risk değerlendirmesi ve uyum odağında ticari sözleşmeleri hazırladı, inceledi ve müzakere etti.",
              "İş, kira, aile ve ticaret hukuku alanlarında dava hazırlığından duruşmalarda temsile ve usul işlemlerinin takibine kadar dava süreçlerini yönetti.",
              "İcra takiplerini ve konkordato başvurularına ilişkin hukuki süreçleri yürüttü.",
              "Şirket analizlerine dayanan ayrıntılı raporlar hazırladı ve müvekkillere stratejik danışmanlık sağladı.",
              "Büro yönetimine, iş akışlarının iyileştirilmesine ve süreç koordinasyonuna katkı sağladı.",
            ],
          },
        ],
      },
      {
        title: "Yasal staj",
        roles: [
          {
            organization: "Bulutsüerdem Hukuk Bürosu",
            location: "Şişli / İstanbul",
            title: "Stajyer Avukat",
            period: "Mart 2024 – Aralık 2024",
            summary: "Dava, danışmanlık, raporlama ve arabuluculuk işlerinde yer aldı.",
            points: [
              "Müvekkillerin dava, danışmanlık, raporlama ve arabuluculuk işlerinde yer aldı.",
              "İş hukukunda hem işveren hem işçi tarafındaki dosyalarda çalıştı; dilekçe hazırlayıp dosyaları yönetti.",
              "Kira hukukunda hukuki belgeler hazırladı, araştırma yaptı ve duruşmalara katıldı.",
              "İcra dosyalarını ve tahsilat işlemlerini takip etti.",
              "Blog yazıları ve sunumlar hazırladı; dava stratejisini desteklemek üzere yerinde inceleme yaptı.",
            ],
          },
          {
            organization: "Gündüz & Hanoğlu Hukuk Bürosu",
            location: "Nişantaşı / İstanbul",
            title: "Stajyer Avukat",
            period: "Şubat 2024 – Haziran 2024",
            summary: "İş, miras, aile ve şirket hukuku dosyalarında dilekçe hazırladı.",
            points: [
              "Tazminat talepleri, işçilik alacakları ve ıslah dilekçeleri üzerinde çalıştı.",
              "Miras hukukunda haksız işgal, mülkiyet hakkı ve mirasın intikaline ilişkin dilekçeler hazırladı.",
              "Aile hukukunda boşanma ve nafaka dilekçeleri hazırladı ve dava süreçlerini takip etti.",
              "İstinaf ve temyiz dilekçeleri hazırladı.",
              "Şirketler hukukunda sözleşme analizi ve sözleşmeye bağlı hesaplamalar yaptı.",
            ],
          },
        ],
      },
      {
        title: "Lisans dönemi stajı",
        roles: [
          {
            organization: "HNA Hukuk Bürosu",
            location: "Şişli / İstanbul",
            title: "Stajyer (gönüllü)",
            period: "Ekim 2023 – Ocak 2024",
            summary: "İcra, haciz ve tahliye işlemlerini yürüttü; ceza, aile ve miras dilekçeleri hazırladı.",
            points: [
              "Müvekkiller adına icra takibi, haciz ve tahliye işlemlerini yürüttü; noter, konsolosluk, mahkeme ve göç idaresindeki işlemleri takip etti.",
              "Ceza, aile ve miras hukukunda dilekçeler hazırladı ve devam eden davalar için hukuki araştırma yaptı.",
            ],
          },
          {
            organization: "Erol Hukuk & Danışmanlık",
            location: "Şişli / İstanbul",
            title: "Stajyer (gönüllü)",
            period: "Haziran 2022 – Ağustos 2022",
            summary: "Kadın hakları ve aile hukuku işlerinde yer aldı; duruşmalara katıldı.",
            points: [
              "Kadın hakları ve toplumsal cinsiyete dayalı şiddetle mücadele alanında çalıştı; Avrupa İnsan Hakları Mahkemesi başvuru dilekçelerini inceledi.",
              "Av. Sibel Erol ile duruşmalara katıldı, aile hukuku dilekçeleri hazırladı ve UYAP kullandı.",
            ],
          },
        ],
      },
    ],
  },
  education: {
    index: "03",
    id: "egitim",
    title: "Eğitim",
    degrees: [
      {
        level: "Yüksek lisans",
        school: "Altınbaş Üniversitesi",
        detail: "Özel Hukuk, İstanbul",
        period: "2025 – Devam ediyor",
      },
      {
        level: "Lisans",
        school: "Kocaeli Üniversitesi Hukuk Fakültesi",
        detail: "Kocaeli",
        period: "2019–2023",
      },
    ],
    certificatesTitle: "Sertifikalar ve eğitimler",
    certificates: [
      {
        title: "İnsan Hakları Kariyer Günü Eğitimi",
        detail: "İnsan Hakları Akademisi",
      },
      {
        title: "Yerel Yönetimler Okulu Eğitimi",
        detail: "Sosyal Demokrasi Vakfı",
      },
      {
        title: "Hukukun Üstünlüğü Akademisi",
        detail: "Özgürlük Araştırmaları Derneği",
      },
      {
        title: "Genç Avukatlar için İfade Özgürlüğü Eğitimi",
        detail: "İfade Özgürlüğü Derneği",
      },
      {
        title: "Mülteci Hakları Eğitimi",
        detail: "Uluslararası Af Örgütü Türkiye",
      },
      {
        title:
          "Çocuklara Karşı Cinsel Suçlarla Mücadele ve Uluslararası Sözleşmeler Kapsamında Çocuk Koruma Mekanizması",
        detail: "Uluslararası Af Örgütü Türkiye",
      },
      {
        title:
          "Unutulma Hakkı, Anlaşmalı Boşanma, 6284 sayılı Kanun’un uygulanması, Avrupa Veri Koruma Günü",
        detail: "Legal Education",
      },
      {
        title: "Kişisel Veri İhlali Yönetimi (KVKK)",
        detail: "Data Privacy Turkey",
      },
      {
        title: "Bilişim Hukuku ve Siber Güvenlik",
        detail: "Badi Events",
      },
      {
        title: "Rekabet Hukuku Uygulamaları",
        detail: "İstanbul Barosu",
      },
    ],
    volunteerTitle: "Gönüllü faaliyetler",
    volunteer: [
      { title: "Ulusal Öğrenci Sempozyumu", detail: "Katılımcı" },
      {
        title: "SODEV Genç, Hukuk Komisyonu Grubu",
        detail: "Proje katılımcısı, Sosyal Demokrasi Vakfı",
      },
      {
        title: "Öğrenci İşleri Komisyonu",
        detail: "Üye, Kocaeli Üniversitesi Ombudsmanlık Kurulu ekibi",
      },
    ],
    skillsTitle: "Beceriler",
    skills:
      "UYAP (Ulusal Yargı Ağı Bilişim Sistemi), MS Office, dosya yönetimi, sözleşme analizi, bütçe incelemesi, hukuki araştırma, mevzuat ve içtihat takibi, müvekkil danışmanlığı, takım çalışması, kriz yönetimi.",
  },
  contact: {
    index: "04",
    id: "iletisim",
    title: "İletişim",
    intro: "",
    channels: [
      {
        id: "email",
        label: "E-posta",
        value: identity.email,
        href: identity.emailHref,
      },
      {
        id: "phone",
        label: "Telefon",
        value: identity.phone,
        href: identity.phoneHref,
      },
      {
        id: "location",
        label: "Konum",
        value: "Şişli, İstanbul",
      },
    ],
  },
} as const satisfies PageContent;
