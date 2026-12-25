import { servicesCatalog } from "./servicesCatalog";
import { jobsData } from "./careersData";
import { SITE_INFO } from "../config/siteConfig";

export const QUICK_PROMPTS = [
  "What services do you offer?",
  "Tell me about SAP Services",
  "Data Science & AI solutions",
  "Helpline & office address",
  "Current job openings",
  "How to request a quote?",
];

const DOMAINS_LIST = [
  "Banking & Finance (BFSI)",
  "Healthcare",
  "E-Commerce",
  "Education",
  "Travel & Tourism",
  "Manufacturing",
  "Telecom",
  "IT & Software",
];

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function includesAny(text, keywords) {
  return keywords.some((kw) => {
    const trimmed = kw.trim();
    if (!trimmed) return false;
    if (trimmed.includes(" ") || trimmed.includes("/") || trimmed.includes("-")) {
      return text.includes(trimmed);
    }
    return new RegExp(`\\b${escapeRegex(trimmed)}\\b`, "i").test(text);
  });
}

function formatServiceResponse(serviceKey) {
  const service = servicesCatalog[serviceKey];
  if (!service) return null;

  return {
    text: `${service.title}: ${service.introText}\n\nKey offerings under ${service.title}:`,
    links: [
      { label: `Open ${service.title} Overview`, to: `/services/${service.slug}` },
      ...service.offerings.slice(0, 4).map((o) => ({
        label: o.title,
        to: `/services/${service.slug}/${o.slug}`,
      })),
    ],
    followUps: ["Helpline & office address", "How to request a quote?"],
  };
}

export function getChatbotReply(rawQuery) {
  const query = (rawQuery || "").trim().toLowerCase();

  if (!query) {
    return {
      text: "Please type your question about SSGI Analytics—such as our services, SAP, Data Science, IoT, careers, or helpline details.",
      links: [{ label: "Explore All Services", to: "/services" }],
      followUps: QUICK_PROMPTS.slice(0, 4),
    };
  }

  // 1. Check direct offering matches across the catalog first
  for (const service of Object.values(servicesCatalog)) {
    for (const offering of service.offerings) {
      const normalizedTitle = offering.title.toLowerCase();
      if (
        query.includes(normalizedTitle) ||
        query.includes(offering.slug.replace(/-/g, " "))
      ) {
        return {
          text: `${offering.title} (${service.title}): ${offering.overview[0]}`,
          links: [
            {
              label: `View ${offering.title} (Text & Visual)`,
              to: `/services/${service.slug}/${offering.slug}`,
            },
            {
              label: `Back to ${service.title}`,
              to: `/services/${service.slug}`,
            },
          ],
          followUps: ["How to request a quote?", "Helpline & office address"],
        };
      }
    }
  }

  // 1b. Security, privacy, cookies, compliance
  if (
    includesAny(query, [
      "security",
      "secure",
      "hack",
      "privacy",
      "rbac",
      "encryption",
      "csrf",
      "cookie",
      "cookies",
      "protection",
      "safe",
    ])
  ) {
    return {
      text:
        `${SITE_INFO.companyName} is engineered with strict client & transport security headers:\n` +
        `• HSTS TLS transport, Content-Security-Policy & X-Frame-Options: DENY\n` +
        `• Strict input validation across contact & career forms\n` +
        `• Zero third-party tracking scripts and GDPR-friendly cookie consent`,
      links: [
        { label: "Explore All Services", to: "/services" },
        { label: "Send Security / Project Inquiry", to: "/contact#send-message" },
      ],
      followUps: ["What services do you offer?", "Helpline & office address"],
    };
  }

  // 2. Helpline, contact, office address, pricing/quote
  if (
    includesAny(query, [
      "helpline",
      "help line",
      "support",
      "phone",
      "call",
      "number",
      "contact",
      "email",
      "mail",
      "address",
      "location",
      "office",
      "bangalore",
      "bengaluru",
      "whitefield",
      "quote",
      "price",
      "pricing",
      "cost",
      "demo",
      "consult",
    ])
  ) {
    return {
      text:
        `You can reach the ${SITE_INFO.companyName} helpline directly:\n` +
        `• Helpline: ${SITE_INFO.phoneDisplay} (${SITE_INFO.supportHours})\n` +
        `• Email: ${SITE_INFO.email}\n` +
        `• Office: ${SITE_INFO.officeAddress}\n\n` +
        `For project quotes, demos, or consulting inquiries, submit the Contact form and our team will respond promptly.`,
      links: [
        { label: "Open Contact & Quote Form", to: "/contact#send-message" },
        { label: "Call Helpline Now", href: SITE_INFO.phoneHref },
        { label: "Email Support", href: SITE_INFO.emailHref },
      ],
      followUps: ["What services do you offer?", "Current job openings"],
    };
  }

  // 3. Specific service categories
  if (includesAny(query, ["sap", "fiori", "ui5", "netweaver", "odata", "erp"])) {
    return formatServiceResponse("sap-services");
  }
  if (includesAny(query, ["salesforce", "crm", "apex", "lwc", "sales cloud", "service cloud"])) {
    return formatServiceResponse("salesforce");
  }
  if (
    includesAny(query, [
      "data science",
      "data sciences",
      "analytics",
      "etl",
      "powerbi",
      "tableau",
      "dashboard",
      "kpi",
      "bi",
      "predictive",
      "governance",
    ])
  ) {
    return formatServiceResponse("data-sciences");
  }
  if (includesAny(query, ["iot", "internet of things", "sensor", "telemetry", "edge", "device"])) {
    return formatServiceResponse("iot");
  }
  if (
    includesAny(query, [
      "cloud",
      "aws",
      "azure",
      "gcp",
      "kubernetes",
      "docker",
      "devops",
      "ci/cd",
      "cicd",
      "migration",
    ])
  ) {
    return formatServiceResponse("cloud-computing");
  }
  if (
    includesAny(query, [
      "ai",
      "artificial intelligence",
      "rpa",
      "automation",
      "chatbot",
      "ocr",
      "document",
      "computer vision",
    ])
  ) {
    return formatServiceResponse("artificial-intelligence");
  }
  if (
    includesAny(query, [
      "ml",
      "machine learning",
      "forecast",
      "fraud",
      "anomaly",
      "recommendation",
      "mlops",
    ])
  ) {
    return formatServiceResponse("machine-learning");
  }

  // 4. General Services overview
  if (
    includesAny(query, [
      "service",
      "services",
      "offering",
      "offerings",
      "solution",
      "kya karte",
      "capabilities",
    ])
  ) {
    return {
      text: `${SITE_INFO.companyName} provides 7 core enterprise technology practices. Pick any service below to explore offerings, visuals, and business outcomes:`,
      links: Object.values(servicesCatalog).map((s) => ({
        label: s.title,
        to: `/services/${s.slug}`,
      })),
      followUps: ["Tell me about SAP Services", "Data Science & AI solutions"],
    };
  }

  // 5. Careers & jobs
  if (
    includesAny(query, [
      "career",
      "careers",
      "job",
      "jobs",
      "hiring",
      "opening",
      "openings",
      "vacancy",
      "apply",
      "resume",
      "interview",
      "oracle",
      "data analyst",
    ])
  ) {
    const rolesSummary = jobsData
      .map((j) => `• ${j.title} (Code: ${j.code} | ${j.exp} | ${j.location})`)
      .join("\n");
    return {
      text:
        `We currently have ${jobsData.length} open positions at ${SITE_INFO.companyName}:\n` +
        `${rolesSummary}\n\n` +
        `Click any job on our Careers page and upload your PDF resume (up to 5 MB) to apply.`,
      links: [{ label: "View Open Positions & Apply", to: "/careers" }],
      followUps: ["Helpline & office address", "About SSGI Analytics"],
    };
  }

  // 6. Industries / Domains
  if (
    includesAny(query, [
      "domain",
      "domains",
      "industry",
      "industries",
      "sector",
      "banking",
      "bfsi",
      "healthcare",
      "ecommerce",
      "e-commerce",
      "education",
      "travel",
      "manufacturing",
      "telecom",
    ])
  ) {
    return {
      text: `We deliver tailored solutions across ${DOMAINS_LIST.length} industry domains:\n${DOMAINS_LIST.map((d) => `• ${d}`).join("\n")}`,
      links: [
        { label: "Explore Industries & Domains", to: "/domains" },
        { label: "Discuss Your Domain Project", to: "/contact#send-message" },
      ],
      followUps: ["What services do you offer?", "How to request a quote?"],
    };
  }

  // 7. Inquiries & Career Applications
  if (includesAny(query, ["auth", "login", "sign in", "register", "portal", "account"])) {
    return {
      text:
        `You can reach the ${SITE_INFO.companyName} engineering team directly through our Contact page or browse open roles on our Careers page.`,
      links: [
        { label: "Send Us a Message", to: "/contact#send-message" },
        { label: "View Careers", to: "/careers" },
      ],
      followUps: ["What services do you offer?", "Helpline & office address"],
    };
  }

  // 8. About / Objective / Social
  if (
    includesAny(query, [
      "about ssgi",
      "about us",
      "about company",
      "about",
      "ssgi",
      "company",
      "objective",
      "mission",
      "who are you",
      "facebook",
      "linkedin",
      "social",
    ])
  ) {
    return {
      text:
        `${SITE_INFO.companyName} (Whitefield, Bengaluru) helps enterprises automate workflows, gain real-time data clarity, and scale securely across AI, Data Sciences, Cloud, IoT, Salesforce, and SAP.\n\n` +
        `Our objective is measurable ROI with minimal operational friction.`,
      links: [
        { label: "Read About SSGI Analytics", to: "/about" },
        { label: "LinkedIn", href: SITE_INFO.linkedinUrl },
        { label: "Facebook", href: SITE_INFO.facebookUrl },
      ],
      followUps: ["What services do you offer?", "Helpline & office address"],
    };
  }

  // 9. Greetings
  if (includesAny(query, ["hi", "hello", "hey", "namaste", "hii", "help", "start"])) {
    return {
      text:
        `Welcome to ${SITE_INFO.companyName}! I can help you explore our 7 service fields, individual offerings (with details & visuals), industry domains, open jobs, or connect you directly to our helpline (${SITE_INFO.phoneDisplay}). What would you like to know?`,
      links: [
        { label: "Explore All Services", to: "/services" },
        { label: "Send Us a Message", to: "/contact#send-message" },
      ],
      followUps: QUICK_PROMPTS.slice(0, 4),
    };
  }

  // 10. Graceful fallback with helpful navigation + helpline
  return {
    text:
      `I can answer questions about ${SITE_INFO.companyName}'s services (SAP, Salesforce, Data Sciences, IoT, Cloud, AI, ML), industry domains, job openings, or contact details.\n\n` +
      `For specific project discussions, please call our helpline at ${SITE_INFO.phoneDisplay} or email ${SITE_INFO.email}.`,
    links: [
      { label: "Explore All Services", to: "/services" },
      { label: "Send Us a Message", to: "/contact#send-message" },
      { label: "Call Helpline", href: SITE_INFO.phoneHref },
    ],
    followUps: QUICK_PROMPTS.slice(0, 4),
  };
}
