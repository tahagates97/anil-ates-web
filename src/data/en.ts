import { identity } from "./identity";
import type { PageContent } from "./types";

const home = "/en";

export const en = {
  locale: "en",
  htmlLang: "en",
  ogLocale: "en_US",
  title: `${identity.name} — Attorney at Law`,
  description: "Legal counsel and legal practice by Talha Anıl Ateş in Istanbul.",
  homePath: home,
  alternatePath: "/",
  skipLink: "Skip to content",
  menuOpen: "Menu",
  menuClose: "Close menu",
  homeAria: "home",
  navLabel: "Page sections",
  footerNavLabel: "Footer",
  languageLabel: "Language",
  portraitAlt: "Portrait of Talha Anıl Ateş",
  notFoundTitle: `Page not found — ${identity.name}`,
  notFoundDescription: "The page you requested does not exist.",
  notFoundHeading: "Page not found",
  notFoundBody: "There is no page at this address.",
  notFoundLink: "Back to the English page",
  profile: {
    name: identity.name,
    wordmark: "T. A. Ateş",
    roleLine: "Attorney at Law · Istanbul",
    statement: "Legal counsel and legal practice in Istanbul.",
    heroLinkLabel: "Request a meeting",
  },
  navigation: [
    { id: "home", href: home, label: "Home" },
    { id: "practice-areas", href: `${home}#practice-areas`, label: "Practice Areas" },
    { id: "approach", href: `${home}#approach`, label: "Approach" },
    { id: "contact", href: `${home}#contact`, label: "Contact" },
  ],
  practice: {
    index: "01",
    id: "practice-areas",
    title: "Practice Areas",
    intro: "The scope of legal services is determined in view of the circumstances and needs of each matter.",
    emptyState: "Practice areas will be published here following the site owner’s approval.",
    areas: [],
  },
  approach: {
    index: "02",
    id: "approach",
    title: "Approach",
    lead: "Each legal matter is considered on its own circumstances and through clear communication.",
    body: "Professional confidentiality, careful assessment and a measured manner of working guide the process. Its scope and possible next steps are communicated in clear language.",
  },
  contact: {
    index: "03",
    id: "contact",
    title: "Contact",
    intro: "To request a meeting or make contact, you may use email or telephone.",
    requestLabel: "Request a meeting by email",
    requestHref: `${identity.emailHref}?subject=${encodeURIComponent("Meeting request")}`,
    urgentNote: "For urgent matters, contact may be made by telephone.",
    privacyNote: "Please avoid sharing sensitive legal information or documents in your initial message.",
    channels: [
      { id: "email", label: "Email", value: identity.email, href: identity.emailHref },
      { id: "phone", label: "Phone", value: identity.phone, href: identity.phoneHref },
    ],
  },
} as const satisfies PageContent;
