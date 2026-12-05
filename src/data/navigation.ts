export interface SectionLink {
  id: string;
  href: string;
  label: string;
}

export const sections = {
  about: {
    id: "hakkinda",
    href: "/#hakkinda",
    label: "Hakkında",
  },
  practice: {
    id: "faaliyet-alanlari",
    href: "/#faaliyet-alanlari",
    label: "Faaliyet Alanları",
  },
  contact: {
    id: "iletisim",
    href: "/#iletisim",
    label: "İletişim",
  },
} as const satisfies Record<string, SectionLink>;

export const navigation = [
  sections.about,
  sections.practice,
  sections.contact,
] as const;
