export type Locale = "tr" | "en";

export interface NavItem {
  id: string;
  href: string;
  label: string;
}

export interface Fact {
  id: string;
  label: string;
  value: string;
  compact?: boolean;
}

export interface Role {
  organization: string;
  location: string;
  title: string;
  period: string;
  summary: string;
  points: readonly string[];
}

export interface ExperienceGroup {
  title: string;
  roles: readonly Role[];
}

export interface Degree {
  level: string;
  school: string;
  detail: string;
  period: string;
}

export interface NamedItem {
  title: string;
  detail: string;
}

export interface ContactChannel {
  id: string;
  label: string;
  value: string;
  href?: string;
}

export interface PageContent {
  locale: Locale;
  htmlLang: "tr" | "en";
  ogLocale: "tr_TR" | "en_US";
  title: string;
  description: string;
  homePath: string;
  alternatePath: string;
  skipLink: string;
  menuOpen: string;
  menuClose: string;
  homeAria: string;
  navLabel: string;
  footerNavLabel: string;
  languageLabel: string;
  portraitAlt: string;
  notFoundTitle: string;
  notFoundDescription: string;
  notFoundHeading: string;
  notFoundBody: string;
  notFoundLink: string;
  profile: {
    name: string;
    heroLines: readonly [string, string];
    roleLine: string;
    statement: string;
    heroLinkLabel: string;
  };
  navigation: readonly NavItem[];
  about: {
    index: string;
    id: string;
    title: string;
    intro: string;
    facts: readonly Fact[];
  };
  experience: {
    index: string;
    id: string;
    title: string;
    intro: string;
    detailsLabel: string;
    groups: readonly ExperienceGroup[];
  };
  education: {
    index: string;
    id: string;
    title: string;
    degrees: readonly Degree[];
    certificatesTitle: string;
    certificates: readonly NamedItem[];
    volunteerTitle: string;
    volunteer: readonly NamedItem[];
    skillsTitle: string;
    skills: string;
  };
  contact: {
    index: string;
    id: string;
    title: string;
    intro: string;
    channels: readonly ContactChannel[];
  };
}
