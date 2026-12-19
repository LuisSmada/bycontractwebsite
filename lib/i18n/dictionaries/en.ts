import type { Dictionary } from "./fr";

const en: Dictionary = {
  meta: {
    title: "Contract management software for SMEs and freelancers | BYCONTRACT",
    description:
      "BYCONTRACT is contract management software for freelancers, startups and SMEs: create, sign and track your contracts, and stay ahead of every deadline. 30-day free trial, no credit card required.",
    ogTitle: "BYCONTRACT | Your contracts, finally under control",
    ogDescription:
      "Create, sign and track your contracts, and anticipate deadlines. 30-day free trial, no credit card required.",
    twitterDescription:
      "From creation to expiry, stay in control of every contract. 30 days free.",
    keywords: [
      "contract management software",
      "contract lifecycle management",
      "contract deadline tracking",
      "freelance contracts",
      "SME contract management",
      "online contract signing",
      "contract templates",
      "simple CLM alternative",
    ],
    manifestDescription:
      "Contract management software for freelancers, startups and SMEs.",
  },
  jsonld: {
    subCategory: "Contract management software",
    audienceType: "Freelancers, self-employed professionals, startups and SMEs",
    offerDescription:
      "30-day free trial with no credit card, then {price} per month per organization, before tax.",
    featureList: [
      "Built-in contract editor",
      "Template library",
      "Party directory (companies and individuals)",
      "Simple signing, no account needed for the recipient",
      "Contract status tracking",
      "Deadlines: expiry, renewal, notice period",
      "Action-first dashboard",
    ],
  },
  images: {
    dashboard: "/images/dashboardImage.en.webp",
    contracts: "/images/contractPageImage.en.webp",
    editor: "/images/editContractImage.en.webp",
    deadlines: "/images/echeancesImage.en.webp",
  },
  nav: {
    ariaLabel: "Main navigation",
    logoLabel: "BYCONTRACT, back to top",
    links: {
      how: "How it works",
      features: "Features",
      pricing: "Pricing",
      faq: "FAQ",
    },
    login: "Log in",
    cta: "Try it free",
    demo: "Request a demo",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menuLabel: "Menu",
    mobileNote: "30 days free, no credit card required.",
    languageLabel: "Language",
  },
  trial: {
    label: "Try it free for 30 days",
    note: "No credit card required.",
  },
  hero: {
    badge: "Contract management software · 30 days free",
    titleStart: "Your contracts, finally",
    titleEmphasis: "under control.",
    subtitle:
      "BYCONTRACT brings the creation, signing, tracking and deadlines of your contracts into one simple workspace, built for freelancers and businesses that don’t need a complex CLM.",
    secondaryCta: "See how it works",
    dashboardAlt: "BYCONTRACT dashboard",
    statusLabel: "Status",
    statusValue: "Signed by the client",
    deadlineLabel: "Deadline",
    deadlineValue: "Notice period in 8 days",
  },
  trust: {
    ariaLabel: "Key points",
    items: [
      "No credit card",
      "Your client signs without an account",
      "Deadline alerts",
      "European hosting",
    ],
  },
  story: {
    eyebrow: "The problem",
    title: "Your contracts are everywhere. Your visibility, nowhere.",
    tools: ["Word", "PDF", "Emails", "Drive", "Excel", "Calendar"],
    questions: [
      "A contract exists somewhere… but where?",
      "Is this really the latest version?",
      "Has the client already signed?",
      "Do we still have time to cancel it?",
    ],
    answerEyebrow: "The answer",
    answerLead: "BYCONTRACT brings them together in",
    answerEmphasis: "one single workflow.",
    answerSub:
      "A contract, its parties, its status and its dates: all in one place.",
    howEyebrow: "How it works",
    howTitle: "Create, sign, track, anticipate.",
    howSubtitle:
      "A contract is not a file. It’s a commitment that lives, changes status and reaches its end date.",
    stepLabel: "Step",
    steps: [
      {
        title: "Create",
        text: "Start from a blank document or a template, write in the editor and add the parties.",
      },
      {
        title: "Sign",
        text: "Send the contract: the document is locked, and your client reviews and signs it without creating an account.",
      },
      {
        title: "Track",
        text: "Status, parties, version, dates: every contract keeps its history in one place.",
      },
      {
        title: "Anticipate",
        text: "Expiries, renewals, notice periods: you’re warned before it’s too late.",
      },
    ],
    signatureNote:
      "Built-in simple signing: consent, drawn signature, timestamp, locked document. A specialized e-signature provider is planned.",
  },
  showcase: {
    rows: [
      {
        eyebrow: "Your dashboard",
        title: "Open BYCONTRACT. Know what to do.",
        text: "No charts to decode. One block, To do, shows what deserves your attention today.",
        points: [
          "The nearest notice periods and expiries first",
          "Pending signatures, with the right button to follow up",
          "Drafts waiting to be finished",
        ],
      },
      {
        eyebrow: "Your contracts",
        title: "Every contract, its status, its next date.",
        text: "Find all your contracts in a single table. Filter by status and see at a glance what is signed, active or pending.",
        points: [
          "From draft to archive, a clear status at every step",
          "The right version, always in the same place",
          "Download the document whenever you need it",
        ],
      },
      {
        eyebrow: "Creation and templates",
        title: "Stop starting from scratch with every contract.",
        text: "Stop starting from the last Word file you found in a folder. Write in the built-in editor, from a blank document or one of your templates.",
        points: [
          "A template library: NDA, services, HR, amendment, supplier",
          "A contract created from a template becomes independent: the template stays intact",
          "Parties, status and dates visible around the document",
        ],
      },
      {
        eyebrow: "Parties",
        title: "The whole story of a relationship, in one place.",
        text: "Instantly find every contract linked to a client, supplier or colleague. A party can be a company or a person.",
        points: [
          "Contact details, contacts and legal information",
          "Every contract associated with the party",
          "The upcoming deadlines of that relationship",
        ],
      },
    ],
    contractsAlt: "Contract list in BYCONTRACT",
    editorAlt: "BYCONTRACT contract editor",
  },
  inbox: {
    ariaLabel:
      "Preview of the To do block: ACME notice period in 8 days, Vercel NDA awaiting signature, supplier contract to renew, Martin draft to finish",
    kpis: [
      { value: "12", label: "Active contracts" },
      { value: "3", label: "Awaiting signature" },
      { value: "2", label: "Deadlines within 30 days" },
      { value: "4", label: "Drafts" },
    ],
    title: "To do",
    count: "4 actions",
    tasks: [
      {
        title: "ACME notice period",
        detail: "In 8 days",
        badge: "Urgent",
        action: "View",
      },
      {
        title: "Vercel NDA",
        detail: "Signature pending for 4 days",
        badge: "Pending",
        action: "Follow up",
      },
      {
        title: "Supplier contract",
        detail: "Expires in 23 days",
        badge: "Keep an eye on",
        action: "Handle",
      },
      {
        title: "Martin contract",
        detail: "Draft for 10 days",
        badge: "Draft",
        action: "Continue",
      },
    ],
  },
  party: {
    ariaLabel:
      "Example party profile: ACME SAS, a company, with its contracts and deadlines",
    name: "ACME SAS",
    meta: "Company · Client",
    contractsLabel: "Linked contracts",
    contracts: [
      { name: "Services agreement", status: "Active" },
      { name: "Amendment no. 1", status: "Signed" },
      { name: "NDA", status: "Pending" },
    ],
    deadlinesLabel: "Linked deadlines",
    deadline: "Termination notice period",
    deadlineBadge: "In 8 days",
    note: "A party can also be a person: John Smith, a freelancer, an employee.",
  },
  deadlines: {
    eyebrow: "Deadlines",
    title: "The best time to find out about a deadline is not the day after.",
    subtitle:
      "Your contracts reach their end date. BYCONTRACT warns you before it’s too late, not after.",
    types: [
      { title: "Expiry", text: "Know when a contract comes to an end." },
      {
        title: "Renewal",
        text: "Stop being stuck with a renewal you never wanted.",
      },
      {
        title: "Notice period",
        text: "Keep the option to cancel in time.",
      },
      {
        title: "Custom deadline",
        text: "Add your own important dates.",
      },
    ],
    alt: "BYCONTRACT deadline calendar",
  },
  audience: {
    eyebrow: "Who is it for?",
    title: "Contract management for people whose job isn’t contracts.",
    items: [
      {
        title: "Freelancers and self-employed",
        scenario:
          "Add the client, draft a services contract, send it, get it signed, track its end date. No Word, no inbox.",
      },
      {
        title: "Small and medium businesses",
        scenario:
          "Client and supplier contracts, NDAs, subscriptions: one shared space, even without a lawyer on the team.",
      },
      {
        title: "Startups",
        scenario:
          "NDAs, contractors, partnerships, hiring: a modern solution, with no CLM project.",
      },
      {
        title: "HR and administration",
        scenario:
          "Employment contracts, amendments, confidentiality agreements and key dates in one place.",
      },
    ],
    compareTitle: "Contract management without the CLM project.",
    compareSubtitle:
      "We didn’t add features. We removed the unnecessary complexity.",
    columns: [
      {
        name: "Scattered tools",
        sub: "Word + Drive + emails + calendar",
        rows: [
          "Nothing links contract, party and date",
          "Signature status has to be asked by email",
          "Deadlines to remember yourself",
        ],
      },
      {
        name: "Enterprise CLM",
        sub: "Powerful, but complex",
        rows: [
          "Long setup",
          "Training often required",
          "Built for legal teams",
        ],
      },
      {
        name: "BYCONTRACT",
        sub: "The essentials, right away",
        rows: [
          "One workflow, from creation to deadline",
          "No training needed",
          "Built for freelancers and SMEs",
        ],
      },
    ],
  },
  pricing: {
    demo: "Request a demo",
    eyebrow: "Pricing",
    title: "One price. Thirty days to try it.",
    subtitle:
      "Create your account and start with your real contracts, no credit card required.",
    banner: "30 days free, no credit card required",
    perOrg: "Per organization",
    taxVat: "excl. VAT",
    taxOther: "before tax",
    billing: "per month, or {yearly} {tax} per year",
    founder: "Founder pricing for early users.",
    noCard: "No credit card required.",
    readOnly: "After the trial, your data stays accessible in read-only mode.",
    included: [
      "Up to 5 users",
      "Unlimited contracts",
      "Editor and template library",
      "Party directory",
      "Deadlines and reminders",
      "Action-first dashboard",
      "Built-in simple signing",
    ],
    securityTitle: "Your contracts are sensitive data",
    security: [
      "Encrypted data",
      "European hosting",
      "Secure authentication",
      "Access control",
      "Backups",
      "GDPR compliance",
    ],
  },
  faq: {
    title: "Frequently asked questions",
    items: [
      {
        question: "What is BYCONTRACT?",
        answer:
          "BYCONTRACT is online contract management software. It brings creation, parties, signing, status tracking and deadlines into a single workspace, without the complexity of a traditional CLM.",
      },
      {
        question: "Who is BYCONTRACT for?",
        answer:
          "Freelancers, self-employed professionals, startups, small and medium businesses, and administrative or HR teams that don’t need a complex CLM.",
      },
      {
        question: "Can I use my own templates?",
        answer:
          "Yes. You can create your templates in the library and reuse them, or start from a blank document.",
      },
      {
        question: "Can I create a contract from a template?",
        answer:
          "Yes. The contract you create is independent from the template: editing it never changes the original template.",
      },
      {
        question: "Can I manage contracts with individuals?",
        answer:
          "Yes. In the directory, a party can be a company or a natural person.",
      },
      {
        question: "Does the recipient need a BYCONTRACT account?",
        answer:
          "No. Your client or partner can review and sign the contract without creating an account.",
      },
      {
        question: "Can I track my contract deadlines?",
        answer:
          "Yes. Expiries, renewals, notice periods and custom deadlines are grouped together and ranked by urgency.",
      },
      {
        question: "Can I download my contracts?",
        answer: "Yes. You can download the document of your contracts.",
      },
      {
        question: "Does BYCONTRACT replace a lawyer?",
        answer:
          "No. BYCONTRACT helps you create, organize and track your contracts, but it does not replace the advice of a legal professional.",
      },
      {
        question: "What happens after the 30-day free trial?",
        answer:
          "The trial lasts 30 days, with no credit card. At the end, you subscribe to keep creating and editing contracts. Without a subscription, your account becomes read-only.",
      },
      {
        question: "Is my data still accessible after the trial?",
        answer:
          "Yes. After the trial, your data stays accessible in read-only mode: you can view it, but you can’t create or edit anything until you subscribe.",
      },
    ],
    roadmapTitle: "What’s available today, and what’s coming",
    availableLabel: "Available",
    available: [
      "Contract and status management",
      "Contract editor",
      "Template library",
      "Party directory",
      "Deadlines and reminders",
      "Action-first dashboard",
      "Built-in simple signing",
    ],
    upcomingLabel: "Coming soon",
    upcoming: [
      "Advanced workflows",
      "Automations",
      "Integrations (CRM, Google Workspace, Microsoft 365)",
      "E-signature through a specialized provider",
      "Intelligent contract analysis",
    ],
  },
  cta: {
    title: "Your contracts shouldn’t depend on your memory anymore.",
    subtitle:
      "Start managing them in a workspace built to tell you what matters, when it matters.",
    primary: "Start my 30 free days",
    demo: "Request a demo",
    note: "No credit card required.",
  },
  demo: {
    title: "See BYCONTRACT in action",
    subtitle:
      "Fill in these details to talk with an agent and discover how to simplify your contracts.",
    nameLabel: "Full name",
    namePlaceholder: "John Smith",
    emailLabel: "Work email",
    emailPlaceholder: "john@company.com",
    phoneLabel: "Phone number",
    phonePlaceholder: "+1 555 123 4567",
    error: "Something went wrong while sending. Please try again.",
    errorInvalid:
      "Some details look invalid. Please check your name, email and phone number.",
    errorRateLimit: "Too many requests. Please try again in a few minutes.",
    submit: "Send request",
    privacy: "Your data is secure and will never be shared.",
    close: "Close",
    successTitle: "Request confirmed!",
    successBefore: "Thank you ",
    successAfter:
      ". A BYCONTRACT expert will contact you shortly to schedule your demo.",
  },
  footer: {
    tagline:
      "Contract management software for freelancers, startups and SMEs: create, sign, track and anticipate your deadlines, without the complexity of a CLM.",
    trial: "30 days free. No credit card.",
    columns: [
      {
        title: "Product",
        links: [
          "How it works",
          "Dashboard and contracts",
          "Deadlines and reminders",
          "Contract signing",
        ],
      },
      {
        title: "Who is it for?",
        links: [
          "Freelancers and self-employed",
          "Small and medium businesses",
          "Startups",
          "HR and administration",
        ],
      },
      {
        title: "Get started",
        links: ["Pricing", "FAQ", "30-day free trial", "Log in"],
      },
    ],
    copyright:
      "© 2026 BYCONTRACT, contract management software. A product published by Groupe BEYOND.",
    disclaimer:
      "BYCONTRACT organizes and tracks your contracts; it does not replace legal advice.",
    legalLinks: { notice: "Legal notice", privacy: "Privacy" },
  },
  legal: {
    backHome: "Back to the site",
    updatedLabel: "Last updated",
    updated: "December 2026",
    contactViaForm: "through the “Request a demo” form on the site",
    contactViaEmail: "at {email}",
    notice: {
      metaTitle: "Legal notice",
      metaDescription:
        "BYCONTRACT website legal notice: publisher, publication director, hosting provider and intellectual property.",
      title: "Legal notice",
      sections: [
        {
          title: "Site publisher",
          paragraphs: [
            "The website {siteUrl} presents the BYCONTRACT software. It is published by Groupe BEYOND, based in {city}, France.",
            "Legal form, share capital and registration number: the business is currently being legally structured. This information will be published as soon as it is assigned.",
          ],
        },
        {
          title: "Publication director",
          paragraphs: ["{publisher}."],
        },
        {
          title: "Hosting provider",
          paragraphs: [
            "The site is hosted by {host}, {hostAddress}.",
            "Hosting provider website: {hostUrl}.",
          ],
        },
        {
          title: "Contact",
          paragraphs: ["For any question, contact us {contact}."],
        },
        {
          title: "Intellectual property",
          paragraphs: [
            "The BYCONTRACT brand, its logo, the texts, visuals and interface mock-ups shown on this site are protected. Any full or partial reproduction or reuse without prior written permission is prohibited.",
          ],
        },
        {
          title: "Liability",
          paragraphs: [
            "The information on this site is provided for guidance and may change. BYCONTRACT organizes and tracks your contracts; it does not replace legal advice.",
            "Links to third-party sites are provided for convenience. Groupe BEYOND is not responsible for their content.",
          ],
        },
        {
          title: "Governing law",
          paragraphs: [
            "This site is governed by French law. In the event of a dispute, French courts have jurisdiction, subject to mandatory consumer protection rules.",
          ],
        },
      ],
    },
    privacy: {
      metaTitle: "Privacy policy",
      metaDescription:
        "How BYCONTRACT handles personal data collected on its marketing website: demo requests, audience measurement, cookies and your rights.",
      title: "Privacy policy",
      sections: [
        {
          title: "Scope",
          paragraphs: [
            "This policy covers the marketing website {siteUrl}. Data processed inside the BYCONTRACT application once your account is created is governed by the application’s own terms and privacy policy.",
          ],
        },
        {
          title: "Data controller",
          paragraphs: [
            "Groupe BEYOND, {city}, France. Publication director: {publisher}. Contact: {contact}.",
          ],
        },
        {
          title: "Data collected and purposes",
          paragraphs: [
            "Demo request: the name, email address and phone number you enter in the form. They are used only to contact you to arrange the demo. Legal basis: pre-contractual steps taken at your request.",
            "Audience measurement: pages viewed, device, browser and approximate country, collected through Google Analytics to understand how the site is used and improve it. Legal basis: your consent where required.",
            "Language and currency: your browser language, the country inferred from your connection and your browser time zone are used to show the site in the right language and prices in the right currency. This information is not stored on our servers.",
          ],
        },
        {
          title: "Cookies and local storage",
          paragraphs: [
            "NEXT_LOCALE and NEXT_CURRENCY: remember your language and currency for one year. They are not used for tracking.",
            "Google Analytics cookies: audience measurement, up to 13 months. You can refuse or delete them in your browser settings.",
          ],
        },
        {
          title: "Recipients and processors",
          paragraphs: [
            "Your data is neither sold nor shared for advertising. It may be processed by our technical providers: Hostinger (site hosting), Resend (sending the emails linked to your demo request) and Google (audience measurement).",
            "Some providers are located outside the European Union. Transfers are then covered by appropriate safeguards, such as the European Commission’s standard contractual clauses.",
          ],
        },
        {
          title: "Retention",
          paragraphs: [
            "Demo requests are kept for up to 3 years after our last exchange with you. Audience measurement data is kept for up to 14 months.",
          ],
        },
        {
          title: "Your rights",
          paragraphs: [
            "You have the right to access, rectify, erase, object to, restrict and port your data. To exercise them, contact us {contact}.",
            "If you believe your rights are not respected, you can lodge a complaint with the CNIL (cnil.fr), the French data protection authority.",
          ],
        },
      ],
    },
  },
  lifecycle: {
    ariaLabel:
      "Example of a contract lifecycle: draft, sent, signed, active, to renew, archived",
    contractName: "Service agreement",
    partyName: "ACME Inc.",
    hint: "Click a step",
    nextLabel: "Next:",
    steps: [
      {
        label: "Draft",
        status: "Draft",
        detail:
          "Written from your template, with parties and dates already filled in.",
        next: "Send for signature",
      },
      {
        label: "Sent",
        status: "Pending",
        detail:
          "Sent to ACME Inc. The recipient does not need an account to sign.",
        next: "Wait for the signature, remind in one click",
      },
      {
        label: "Signed",
        status: "Signed",
        detail:
          "Signed by both parties. The document is locked and timestamped.",
        next: "The contract becomes active on its start date",
      },
      {
        label: "Active",
        status: "Active",
        detail:
          "In progress. Expiry, renewal and notice period are tracked for you.",
        next: "Reminder before the notice date",
      },
      {
        label: "To renew",
        status: "Watch",
        detail:
          "Termination notice in 8 days: you decide before a renewal is imposed on you.",
        next: "Renew, renegotiate or terminate",
      },
      {
        label: "Archived",
        status: "Ended",
        detail:
          "Contract ended. History, versions and the document remain available.",
        next: "Nothing to do, everything is easy to find",
      },
    ],
  },
};

export default en;
