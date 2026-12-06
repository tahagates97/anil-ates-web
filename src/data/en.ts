import { identity } from "./identity";
import type { PageContent } from "./types";

const home = "/en";

export const en = {
  locale: "en",
  htmlLang: "en",
  ogLocale: "en_US",
  title: `${identity.name} — Attorney`,
  description:
    "Talha Anıl Ateş. Şişli, Istanbul. Attorney and contract specialist.",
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
    heroLines: identity.heroLines,
    roleLine: "Attorney · Istanbul",
    statement: "Şişli, Istanbul. Attorney and contract specialist.",
    heroLinkLabel: "Professional background",
  },
  navigation: [
    { id: "about", href: `${home}#about`, label: "About" },
    { id: "experience", href: `${home}#experience`, label: "Experience" },
    { id: "education", href: `${home}#education`, label: "Education" },
    { id: "contact", href: `${home}#contact`, label: "Contact" },
  ],
  about: {
    index: "01",
    id: "about",
    title: "About",
    intro:
      "Graduate of Kocaeli University Faculty of Law. Currently studying for a master’s degree in private law at Altınbaş University. Professional experience covers legal practice and contract work in international clinical research.",
    facts: [
      { id: "location", label: "Location", value: "Şişli, Istanbul" },
      { id: "registration", label: "Registration no.", value: "95759" },
      {
        id: "role",
        label: "Current role",
        value: "Contract Specialist\nMedpace Turkey",
        compact: true,
      },
      {
        id: "education",
        label: "Education",
        value:
          "Kocaeli University Faculty of Law, 2019–2023\nAltınbaş University, LL.M. in Private Law, 2025–present",
        compact: true,
      },
      {
        id: "languages",
        label: "Languages",
        value:
          "English — working proficiency\nLegal English, Istanbul Bar Association; Business English, British Council\nJapanese — intermediate\nGerman — beginner",
        compact: true,
      },
    ],
  },
  experience: {
    index: "02",
    id: "experience",
    title: "Experience",
    intro: "Professional experience and internships, beginning with the most recent.",
    detailsLabel: "Details",
    groups: [
      {
        title: "Professional experience",
        roles: [
          {
            organization: "Medpace Turkey Clinical Research Organization",
            location: "İstanbul, Türkiye / Remote",
            title: "Contract Specialist",
            period: "July 2026 – Present",
            summary:
              "Handled site contracts, budgets and correspondence for international clinical trials.",
            points: [
              "Handled site contract and budget processes for international clinical trials at a US-based global contract research organization (CRO), gaining corporate work experience in a multinational structure.",
              "Prepared, reviewed and revised clinical trial agreements and related contract documents with hospitals, universities and research centers across Türkiye.",
              "Conducted contract and budget negotiations with institutions, taking part in the start-up, maintenance and oversight stages of clinical trials.",
              "Carried out budget management by preparing, updating and tracking trial budgets.",
              "Liaised with universities across Türkiye and handled official correspondence with administrative bodies.",
              "Gained sector experience in the technical aspects of the clinical research process.",
            ],
          },
          {
            organization: "Kepekçi & Sepetçi Law Office",
            location: "Sarıyer / İstanbul",
            title: "Attorney at Law",
            period: "January 2025 – July 2026",
            summary: "Advised corporate clients and followed contract, litigation and enforcement work.",
            points: [
              "Provided ongoing legal counsel to corporate clients across sectors, including advertising agencies, architecture firms and holding companies.",
              "Worked with the individual companies within holding and group structures, following each company’s legal matters separately.",
              "Managed client companies’ internal legal processes and served as their direct point of contact on day-to-day legal matters.",
              "Drafted, reviewed and negotiated commercial contracts with a focus on risk assessment and compliance.",
              "Managed litigation in labor, rental, family and commercial law, from case preparation to court representation and procedural follow-up.",
              "Conducted enforcement proceedings and legal work on concordat applications.",
              "Prepared detailed reports based on company analyses and provided strategic advice to clients.",
              "Contributed to office management, workflow improvement and process coordination.",
            ],
          },
        ],
      },
      {
        title: "Legal internship",
        roles: [
          {
            organization: "Bulutsüerdem Law Firm",
            location: "Şişli / İstanbul",
            title: "Legal Intern",
            period: "March 2024 – December 2024",
            summary: "Took part in litigation, advisory, reporting and mediation work.",
            points: [
              "Took part in litigation, advisory, reporting and mediation work for clients.",
              "Worked on labor law files for both employers and employees; drafted petitions and managed case files.",
              "Drafted legal documents, conducted research and attended hearings in rental law matters.",
              "Followed enforcement files and collection procedures.",
              "Prepared blog articles and presentations, and carried out site inspections to support case strategy.",
            ],
          },
          {
            organization: "Gündüz & Hanoğlu Law Office",
            location: "Nişantaşı / İstanbul",
            title: "Legal Intern",
            period: "February 2024 – June 2024",
            summary: "Drafted petitions in labor, inheritance, family and company matters.",
            points: [
              "Worked on compensation claims, employee receivables and amendment petitions.",
              "Prepared petitions on unlawful possession, property rights and the transfer of an estate in inheritance law.",
              "Drafted divorce and alimony petitions and followed proceedings in family law.",
              "Drafted appellate and cassation petitions.",
              "Carried out contract analysis and contract-related calculations in company law.",
            ],
          },
        ],
      },
      {
        title: "Undergraduate internship",
        roles: [
          {
            organization: "HNA Law Office",
            location: "Şişli / İstanbul",
            title: "Trainee (volunteer)",
            period: "October 2023 – January 2024",
            summary:
              "Carried out enforcement work and drafted petitions in criminal, family and inheritance law.",
            points: [
              "Carried out enforcement, seizure and eviction procedures for clients and followed work at notaries, consulates, courts and the migration authority.",
              "Drafted petitions in criminal, family and inheritance law and conducted legal research for ongoing cases.",
            ],
          },
          {
            organization: "Erol Law & Consultancy",
            location: "Şişli / İstanbul",
            title: "Trainee (volunteer)",
            period: "June 2022 – August 2022",
            summary: "Worked on women’s rights and family law, and attended hearings.",
            points: [
              "Worked on women’s rights and gender-based violence, and reviewed applications to the European Court of Human Rights.",
              "Attended hearings with Attorney Sibel Erol, drafted family law petitions and used UYAP.",
            ],
          },
        ],
      },
    ],
  },
  education: {
    index: "03",
    id: "education",
    title: "Education",
    degrees: [
      {
        level: "Master’s degree",
        school: "Altınbaş University",
        detail: "Private Law, Istanbul",
        period: "2025 – Present",
      },
      {
        level: "Bachelor’s degree",
        school: "Kocaeli University Faculty of Law",
        detail: "Kocaeli",
        period: "2019–2023",
      },
    ],
    certificatesTitle: "Certificates and training",
    certificates: [
      {
        title: "Human Rights Career Day Training",
        detail: "Human Rights Academy",
      },
      {
        title: "Local Governments School Training",
        detail: "Social Democracy Foundation",
      },
      {
        title: "Rule of Law Academy",
        detail: "Freedom Research Association",
      },
      {
        title: "Freedom of Expression Training for Young Lawyers",
        detail: "Freedom of Expression Association",
      },
      {
        title: "Refugee Rights Training",
        detail: "Amnesty International Turkey",
      },
      {
        title:
          "Combating Sexual Crimes Against Children and the Child Protection Mechanism under International Conventions",
        detail: "Amnesty International Turkey",
      },
      {
        title:
          "Right to be Forgotten, Uncontested Divorce, Application of Law No. 6284, European Data Protection Day",
        detail: "Legal Education",
      },
      {
        title: "Personal Data Breach Management (KVKK)",
        detail: "Data Privacy Turkey",
      },
      {
        title: "Information Law and Cybersecurity",
        detail: "Badi Events",
      },
      {
        title: "Competition Law Practices",
        detail: "Istanbul Bar Association",
      },
    ],
    volunteerTitle: "Volunteer activities",
    volunteer: [
      { title: "National Student Symposium", detail: "Participant" },
      {
        title: "SODEV Young, Law Committee",
        detail: "Project participant, Social Democracy Foundation",
      },
      {
        title: "Students’ Affairs Commission",
        detail: "Member, Kocaeli University Ombudsman Council team",
      },
    ],
    skillsTitle: "Skills",
    skills:
      "UYAP (National Judiciary Informatics System), MS Office, file management, contract analysis, budget review, legal research, monitoring legislation and case law, client consultation, teamwork, crisis management.",
  },
  contact: {
    index: "04",
    id: "contact",
    title: "Contact",
    intro: "",
    channels: [
      {
        id: "email",
        label: "Email",
        value: identity.email,
        href: identity.emailHref,
      },
      {
        id: "phone",
        label: "Phone",
        value: identity.phone,
        href: identity.phoneHref,
      },
      {
        id: "location",
        label: "Location",
        value: "Şişli, Istanbul",
      },
    ],
  },
} as const satisfies PageContent;
