import { identity } from "./identity";
import type { PageContent } from "./types";

const home = "/en/";

export const en = {
  locale: "en",
  htmlLang: "en",
  ogLocale: "en_US",
  title: `${identity.name} — Attorney at Law`,
  description: "The personal website of Talha Anıl Ateş, including information about his background, practice areas, approach and contact details.",
  homePath: home,
  alternatePath: "/",
  skipLink: "Skip to content",
  navLabel: "Main navigation",
  languageLabel: "Language",
  portraitAlt: "Portrait of Talha Anıl Ateş",
  notFoundTitle: `Page not found — ${identity.name}`,
  notFoundDescription: "The page you requested does not exist.",
  notFoundHeading: "Page not found",
  notFoundBody: "There is no page at this address.",
  notFoundLink: "Back to the English page",
  profile: {
    name: identity.name,
    tagline: "A young and dynamic perspective on law.",
    statement: "Every legal matter is handled within its own circumstances, with care and open communication.",
    aboutLinkLabel: "About",
  },
  navigation: [
    { id: "home", href: `${home}#home`, label: "Home" },
    { id: "about", href: `${home}#about`, label: "About" },
    { id: "practice-areas", href: `${home}#practice-areas`, label: "Practice Areas" },
    { id: "approach", href: `${home}#approach`, label: "Approach" },
    { id: "contact", href: `${home}#contact`, label: "Contact" },
  ],
  about: {
    id: "about",
    title: "About",
    paragraphs: [
      "For me, law is a passion before it is a profession. With every new matter, I still feel the same excitement of asking the right question and seeking the most fitting solution as I did on the very first day.",
      "Throughout my undergraduate studies I worked as a volunteer intern across a wide range of tasks, from enforcement offices to courtrooms and from drafting petitions to human rights applications. Balancing school and work taught me early on how to set priorities at a demanding pace, stay composed under difficult conditions and adapt quickly to changing circumstances.",
      "During my legal traineeship and the years that followed, while providing ongoing counsel to corporate clients from various sectors, I gained close experience of many sides of the profession, from drafting commercial contracts to the negotiating table, and from litigation to enforcement and concordat proceedings.",
      "My experience in contract and budget processes for international clinical research has allowed me to view contracts not only through a legal lens but also from a commercial and operational perspective. Now pursuing a master’s degree in Private Law at Altınbaş University, I continue to see learning as an inseparable part of the profession.",
    ],
    facts: [
      { label: "Education", lines: ["LL.M. Private Law (ongoing)", "LL.B., Faculty of Law"] },
      { label: "Languages", lines: ["Turkish, English", "Japanese (intermediate)"] },
      { label: "Fields of Interest", lines: ["Contracts, Data Protection (KVKK), Employment Law, Corporate Law"] },
    ],
  },
  practice: {
    id: "practice-areas",
    label: "Scope of Services",
    title: "Practice Areas",
    introStart: "Legal counsel ",
    introEmphasis: "tailored to each matter",
    introEnd: ", with particular focus on supporting your contract negotiations.",
    areas: [
      {
        id: "contracts",
        title: "Contract Drafting and Negotiation",
        description: "Drafting, review and revision of commercial contracts; support and risk assessment at every stage of negotiation.",
        featured: true,
      },
      {
        id: "corporate-counsel",
        title: "Corporate Legal Counsel",
        description: "Ongoing counsel on day-to-day legal matters, internal processes and compliance requirements.",
      },
      {
        id: "employment-law",
        title: "Employment Law",
        description: "Counsel to employers and employees, employee receivables and litigation.",
      },
      {
        id: "lease-real-estate",
        title: "Lease and Real Estate Law",
        description: "Lease agreements, eviction and rent-related disputes.",
      },
      {
        id: "family-law",
        title: "Family Law",
        description: "Divorce, alimony and custody proceedings.",
      },
      {
        id: "enforcement-collection",
        title: "Enforcement and Collection",
        description: "Enforcement proceedings, collection and concordat processes.",
      },
    ],
  },
  approach: {
    id: "approach",
    label: "Working Principles",
    title: "Approach",
    leadStart: "Young, innovative and ",
    leadEmphasis: "openly communicative;",
    leadEnd: " every legal matter is handled within its own circumstances.",
    body: "Professional confidentiality, careful assessment and measured action guide the work. The scope of the process and its possible steps are shared in plain language.",
    principles: [
      { title: "Confidentiality", description: "All information shared is carefully protected under the rules of the profession." },
      { title: "Transparency", description: "The process, available options and next steps are shared openly." },
      { title: "Currency", description: "Developments in legislation and case law are closely followed." },
    ],
  },
  contact: {
    id: "contact",
    label: "Meeting Request",
    title: "Contact",
    intro: "To request a meeting or get in touch, please use the e-mail address below.",
    emailLabel: "E-mail",
    requestLabel: "Request a meeting by e-mail",
    requestHref: `${identity.emailHref}?subject=${encodeURIComponent("Meeting Request")}`,
  },
  footer: {
    name: `Av. ${identity.name}`,
    legal: "This website has been prepared for information purposes only, in accordance with the Attorneyship Law and the professional rules of the Union of Turkish Bar Associations. Its content does not constitute legal opinion or advice.",
  },
} as const satisfies PageContent;
