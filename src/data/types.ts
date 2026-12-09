export type Locale = "tr" | "en";

export interface NavItem {
  id: string;
  href: string;
  label: string;
}

export interface PracticeArea {
  id: string;
  title: string;
  description: string;
  featured?: boolean;
}

export interface Fact {
  label: string;
  lines: readonly string[];
}

export interface Principle {
  title: string;
  description: string;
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
  navLabel: string;
  languageLabel: string;
  portraitAlt: string;
  notFoundTitle: string;
  notFoundDescription: string;
  notFoundHeading: string;
  notFoundBody: string;
  notFoundLink: string;
  profile: {
    name: string;
    tagline: string;
    statement: string;
    aboutLinkLabel: string;
  };
  navigation: readonly NavItem[];
  articles: {
    label: string;
    heading: string;
    description: string;
    listPath: string;
    empty: string;
    read: string;
    back: string;
    paginationLabel: string;
    previous: string;
    next: string;
    pageStatus: string;
    unavailableTitle: string;
    unavailableDescription: string;
    unavailableHeading: string;
    unavailableBody: string;
  };
  about: {
    id: string;
    title: string;
    paragraphs: readonly [string, string, string, string];
    facts: readonly Fact[];
  };
  practice: {
    id: string;
    label: string;
    title: string;
    introStart: string;
    introEmphasis: string;
    introEnd: string;
    areas: readonly PracticeArea[];
  };
  approach: {
    id: string;
    label: string;
    title: string;
    leadStart: string;
    leadEmphasis: string;
    leadEnd: string;
    body: string;
    principles: readonly Principle[];
  };
  contact: {
    id: string;
    label: string;
    title: string;
    intro: string;
    emailLabel: string;
    requestLabel: string;
    requestHref: string;
  };
  footer: {
    name: string;
    legal: string;
  };
}
