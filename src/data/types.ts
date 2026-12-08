export type Locale = "tr" | "en";

export interface NavItem {
  id: string;
  href: string;
  label: string;
}

export interface PracticeArea {
  id: string;
  title: string;
  description?: string;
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
    wordmark: string;
    roleLine: string;
    statement: string;
    heroLinkLabel: string;
  };
  navigation: readonly NavItem[];
  practice: {
    index: string;
    id: string;
    title: string;
    intro: string;
    emptyState: string;
    areas: readonly PracticeArea[];
  };
  approach: {
    index: string;
    id: string;
    title: string;
    lead: string;
    body: string;
  };
  contact: {
    index: string;
    id: string;
    title: string;
    intro: string;
    requestLabel: string;
    requestHref: string;
    urgentNote: string;
    privacyNote: string;
    channels: readonly ContactChannel[];
  };
}
