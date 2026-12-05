/**
 * Public identity and contact copy.
 * Do not invent bar registration numbers, education, dates, languages, or contact details.
 * Keep `placeholder: true` until the value is a fact supplied by Anıl Ateş.
 */

export interface ProfileFact {
  id: string;
  label: string;
  value: string;
  placeholder: boolean;
}

export interface ContactChannel {
  id: string;
  label: string;
  value: string;
  /**
   * Add only when `placeholder` is false.
   * Examples: "mailto:name@domain.com", "tel:+902120000000"
   */
  href?: string;
  placeholder: boolean;
}

export const profile = {
  name: "Anıl Ateş",
  givenName: "Anıl",
  familyName: "Ateş",
  role: "Avukat",
  city: "İstanbul",
  roleLine: "Avukat · İstanbul",
  barAssociation: "İstanbul Barosu",
  barStatement: "İstanbul Barosu'na kayıtlı avukat.",
  metaDescription: "İstanbul Barosu'na kayıtlı avukat Anıl Ateş.",
  heroLinkLabel: "Mesleki bilgiler",
  portrait: {
    src: "/images/portrait.svg",
    width: 900,
    height: 1200,
    alt: "",
    caption: "Portre görseli daha sonra eklenecektir.",
  },
} as const;

export const about = {
  index: "01",
  title: "Hakkında",
  intro:
    "İstanbul Barosu'na kayıtlı avukat. Sicil, eğitim ve mesleki geçmiş bu bölümde yer alacaktır.",
  fields: [
    {
      id: "bar",
      label: "Baro",
      value: "İstanbul Barosu",
      placeholder: false,
    },
    {
      id: "registration",
      label: "Sicil numarası",
      value: "Eklenecek",
      placeholder: true,
    },
    {
      id: "education",
      label: "Eğitim",
      value: "Eklenecek",
      placeholder: true,
    },
    {
      id: "practice-start",
      label: "Mesleğe başlama tarihi",
      value: "Eklenecek",
      placeholder: true,
    },
    {
      id: "languages",
      label: "Yabancı diller",
      value: "Eklenecek",
      placeholder: true,
    },
  ] satisfies readonly ProfileFact[],
} as const;

const contactChannels: readonly ContactChannel[] = [
  {
    id: "email",
    label: "E-posta",
    value: "ornek@example.com",
    placeholder: true,
  },
  {
    id: "phone",
    label: "Telefon",
    value: "+90 000 000 00 00",
    placeholder: true,
  },
  {
    id: "address",
    label: "Büro adresi",
    value: "Örnek Mahallesi\nÖrnek Sokak No: 0\nİstanbul",
    placeholder: true,
  },
];

export const contact = {
  index: "03",
  title: "İletişim",
  intro:
    "İletişim bilgileri henüz eklenmemiştir. Aşağıdaki satırlar yer tutucudur.",
  channels: contactChannels,
} as const;
