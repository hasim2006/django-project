import aboutBanner from "../images/about-banner.jpg";
import mlLocalImg from "../images/machine_learning.jpg";
import robotLocalImg from "../images/robot.jpg";

const IMG = {
  analytics: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&fm=webp&q=75",
  codePipeline: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1200&fm=webp&q=75",
  teamDashboard: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&fm=webp&q=75",
  securityNet: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&fm=webp&q=75",
  cloudGlobe: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&fm=webp&q=75",
  mlLab: "https://images.unsplash.com/photo-1507149833265-60c372daea22?auto=format&fit=crop&w=1200&fm=webp&q=75",
  aiNeural: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&fm=webp&q=75",
  iotCircuit: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&w=1200&fm=webp&q=75",
  enterpriseMeet: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&fm=webp&q=75",
  devCollab: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&fm=webp&q=75",
  teamWork: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&fm=webp&q=75",
  strategy: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&fm=webp&q=75",
  automationLab: "https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=1200&fm=webp&q=75",
  futureTech: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=1200&fm=webp&q=75",
  mlLocal: mlLocalImg,
  robotLocal: robotLocalImg,
  bannerLocal: aboutBanner,
};

function makeOffering({
  slug,
  title,
  desc,
  image,
  imageCaption,
  overview,
  businessValue,
  deliverables,
  useCases,
}) {
  return {
    slug,
    title,
    desc,
    image,
    imageAlt: `${title} visual overview`,
    imageCaption,
    overview,
    businessValue,
    deliverables,
    useCases,
  };
}

export const servicesCatalog = {
  "data-sciences": {
    slug: "data-sciences",
    title: "Data Sciences",
    subtitle:
      "Replace spreadsheet guesswork with trusted data pipelines, predictive insights, and live dashboards",
    bannerImage:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&fm=webp&q=65",
    introTitle: "Data Science Services by SSGI Analytics",
    introText:
      "Most organizations sit on valuable operational data locked inside silos and manual reports. We unify, clean, and model your data so leadership and frontline teams get accurate answers, early risk alerts, and clear KPI visibility in minutes instead of days.",
    customerOutcomes: [
      {
        title: "One Trusted Source of Truth",
        desc: "Automated ETL pipelines and data quality checks eliminate conflicting numbers across departments.",
      },
      {
        title: "Spot Trends & Risks Early",
        desc: "Predictive analytics highlights demand shifts, churn risks, and revenue leaks before they hurt margins.",
      },
      {
        title: "Self-Service Executive Clarity",
        desc: "Interactive PowerBI and Tableau dashboards empower decision-makers without waiting on manual SQL pulls.",
      },
    ],
    offeringsTitle: "Our Data Science Offerings",
    offeringsSubtitle:
      "Click any offering below to explore how it works, visuals, deliverables, and business use cases",
    offerings: [
      makeOffering({
        slug: "business-kpi-analytics",
        title: "Business & KPI Analytics",
        desc: "Actionable operational dashboards tailored to leadership, finance, and growth teams.",
        image: IMG.analytics,
        imageCaption: "Live executive KPI tracking across revenue, operations, and retention metrics.",
        overview: [
          "Business leaders lose valuable hours every week reconciling conflicting spreadsheets from sales, finance, and operations. Our Business & KPI Analytics practice establishes unified metric definitions so everyone reviews the exact same performance picture.",
          "We design role-specific views—from board-level margin and growth scorecards to daily operational bottleneck trackers—so managers can drill straight from high-level trends down to the root transaction.",
        ],
        businessValue: [
          "Eliminate manual Monday-morning report compilation across departments",
          "Align sales, finance, and operations around standardized KPI definitions",
          "Spot margin drops, regional slowdowns, and SLA breaches early",
        ],
        deliverables: [
          "KPI dictionary and metric ownership matrix",
          "Automated SQL/warehouse views with scheduled refreshes",
          "Role-based executive, manager, and operations scorecards",
          "Drill-down anomaly alerts sent to email or collaboration channels",
        ],
        useCases: [
          "Daily branch & regional sales performance monitoring in BFSI and Retail",
          "Real-time SLA turnaround tracking for Telecom and Healthcare teams",
          "Working capital, receivables aging, and cash-flow forecasting reviews",
        ],
      }),
      makeOffering({
        slug: "data-engineering-etl",
        title: "Data Engineering & ETL",
        desc: "Reliable automated pipelines unifying databases, APIs, and cloud data warehouses.",
        image: IMG.codePipeline,
        imageCaption: "Automated Extract-Transform-Load pipelines connecting ERPs, CRMs, and analytics warehouses.",
        overview: [
          "Analytics and AI fail when underlying data sits fragmented across PostgreSQL, MySQL, MS SQL, Salesforce, SAP, and third-party SaaS APIs. We engineer fault-tolerant ETL/ELT pipelines that extract, standardize, and load data reliably on schedule.",
          "Every pipeline is built with schema validation, retry handling, incremental updates, and observability so broken upstream feeds are caught immediately instead of corrupting downstream reports.",
        ],
        businessValue: [
          "Replace fragile manual CSV exports with automated scheduled syncs",
          "Scale effortlessly as transaction volumes grow without slowing production DBs",
          "Maintain clear audit trails of every transformation applied to source records",
        ],
        deliverables: [
          "End-to-end ETL/ELT pipelines connecting databases, ERPs, and REST APIs",
          "Normalized analytical warehouse schema (PostgreSQL / cloud warehouse)",
          "Automated failure alerting, idempotent retries, and run-history logs",
          "Pipeline documentation and operational handover runbooks",
        ],
        useCases: [
          "Unifying SAP ERP billing records with Salesforce CRM pipeline history",
          "Consolidating multi-store E-Commerce orders, inventory, and refund streams",
          "Building near-real-time event ingestion for high-volume Telecom systems",
        ],
      }),
      makeOffering({
        slug: "predictive-modeling",
        title: "Predictive Modeling",
        desc: "Demand forecasting, customer churn scoring, and segmentation models.",
        image: IMG.mlLocal,
        imageCaption: "Predictive analytics and statistical modeling built to perform on real business data.",
        overview: [
          "Historical reports tell you what happened last quarter; predictive modeling helps your teams act before it happens next month. Using fractal-science principles and modern statistical learning, we build models that deliver strong precision even when datasets are lean.",
          "Rather than handing over abstract scores, we translate predictions into clear business triggers—such as which customers need proactive retention outreach or which SKUs need replenishment ahead of seasonal spikes.",
        ],
        businessValue: [
          "Reduce customer churn by identifying at-risk accounts weeks in advance",
          "Lower inventory holding costs and stockouts with demand forecasting",
          "Prioritize high-converting sales leads and collection workflows automatically",
        ],
        deliverables: [
          "Feature engineering pipeline and clean historical training dataset",
          "Benchmarked predictive models with explainable driver breakdowns",
          "Confidence thresholds and decision rules calibrated to your business costs",
          "Interactive forecast comparison reports against historical baselines",
        ],
        useCases: [
          "Customer churn prediction and cross-sell propensity in Banking & Telecom",
          "Seasonal demand and occupancy forecasting for Travel & E-Commerce",
          "Risk and credit scoring with transparent feature attribution",
        ],
      }),
      makeOffering({
        slug: "bi-dashboards",
        title: "BI Dashboards (PowerBI / Tableau)",
        desc: "Clear visual storytelling designed for fast everyday business reviews.",
        image: IMG.teamDashboard,
        imageCaption: "Interactive PowerBI and Tableau dashboards designed for effortless everyday decisions.",
        overview: [
          "Dashboards fail when they are cluttered with charts nobody understands. We design PowerBI and Tableau workbooks around the exact questions your leaders and operations teams ask every day—prioritizing speed, visual hierarchy, and mobile readability.",
          "With row-level security built in, regional managers see their territory automatically while executives view the full company roll-up from the same single workbook.",
        ],
        businessValue: [
          "Give non-technical teams self-service filtering and instant slice-and-dice views",
          "Enforce row-level access controls so sensitive data stays compartmented",
          "Cut ad-hoc reporting requests to engineering and analyst teams dramatically",
        ],
        deliverables: [
          "Custom PowerBI / Tableau workbooks with clean, cohesive visual hierarchy",
          "Optimized semantic data models and DAX / calculated fields",
          "Row-level security (RLS) configuration aligned to organizational roles",
          "Scheduled refresh setup and team walkthrough training",
        ],
        useCases: [
          "Executive P&L, margin, and revenue-by-channel interactive cockpits",
          "Store, territory, and sales-rep leaderboard dashboards",
          "Hospital bed utilization, supply chain, and vendor SLA tracking portals",
        ],
      }),
      makeOffering({
        slug: "data-quality-governance",
        title: "Data Quality & Governance",
        desc: "Automated validation, cleansing, lineage tracking, and access governance.",
        image: IMG.securityNet,
        imageCaption: "Automated validation rules, data lineage, and access governance protecting enterprise truth.",
        overview: [
          "Duplicate customer profiles, missing timestamps, and inconsistent country or product codes quietly break analytics and erode executive trust. Our Data Quality & Governance practice embeds automated checks right where data enters your ecosystem.",
          "We also establish clear data ownership, PII masking, and access governance so teams gain fast analytical access while staying compliant with internal audit and privacy standards.",
        ],
        businessValue: [
          "Catch broken, duplicate, or out-of-range records before they hit executive reports",
          "Protect sensitive customer PII with column masking and role-based permissions",
          "Speed up compliance audits with clear lineage from dashboard back to source",
        ],
        deliverables: [
          "Automated data quality rule suite (completeness, uniqueness, freshness, range)",
          "Entity resolution and deduplication logic for customer/vendor master data",
          "PII classification, masking policies, and role-based access controls",
          "Data catalog and end-to-end lineage documentation",
        ],
        useCases: [
          "Customer master deduplication across legacy banking and CRM systems",
          "Automated reconciliation checks between order gateways and ERP ledgers",
          "Compliance-ready PII governance for Healthcare and BFSI analytics",
        ],
      }),
      makeOffering({
        slug: "production-model-deployment",
        title: "Production Model Deployment",
        desc: "Expose insights directly inside your business apps via fast APIs and scheduled jobs.",
        image: IMG.cloudGlobe,
        imageCaption: "Production REST APIs and automated batch scoring connecting models to live apps.",
        overview: [
          "A great model sitting inside a data scientist's laptop creates zero business value. We package and deploy your analytics and predictive models behind secure, low-latency REST APIs or automated batch scoring pipelines integrated directly into your web portals, CRM, or ERP.",
          "Every deployment includes health probes, input validation, prediction logging, and accuracy monitoring so your engineering and business teams always know how models perform in the real world.",
        ],
        businessValue: [
          "Embed real-time predictions directly inside customer checkout or agent screens",
          "Scale cleanly under traffic spikes with containerized serving and caching",
          "Detect data drift early with automated alerts and scheduled retraining triggers",
        ],
        deliverables: [
          "Containerized scoring microservice (FastAPI / Django REST / batch worker)",
          "Strict input/output validation schemas and authentication controls",
          "Latency, error-rate, and prediction-drift monitoring dashboards",
          "Automated CI/CD deployment workflow and rollback strategy",
        ],
        useCases: [
          "Real-time fraud or risk score lookup during customer onboarding",
          "Nightly CRM lead propensity scoring pushed straight into Salesforce",
          "Dynamic pricing and personalized product recommendations via API",
        ],
      }),
    ],
    whyTitle: "Why Customers Choose SSGI Analytics",
    whyPoints: [
      "Deep expertise across PostgreSQL, MySQL, MS SQL, and modern cloud warehouses",
      "Algorithms engineered for strong accuracy even with lean historical datasets",
      "Business-first KPI framing—no vanity metrics or unmaintainable notebooks",
      "Ongoing monitoring, data drift checks, and model retraining support",
    ],
    ctaTitle: "Want clearer visibility into your business numbers?",
    ctaText:
      "Let’s review your current data sources and build a practical analytics roadmap.",
    processTitle: "Our Delivery Process",
    processSteps: [
      { title: "1. KPI & Source Audit", desc: "Define the business questions that matter and audit source data." },
      { title: "2. Pipeline & Cleansing", desc: "Unify, clean, and validate data into a reliable analytical layer." },
      { title: "3. Dashboards & Models", desc: "Build interactive BI views and predictive models with business teams." },
      { title: "4. Operationalize", desc: "Automate refreshes, monitor quality, and refine insights over time." },
    ],
  },

  "sap-services": {
    slug: "sap-services",
    title: "SAP Services",
    subtitle:
      "Modernize your SAP landscape, accelerate ERP workflows, and simplify user adoption",
    bannerImage:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&fm=webp&q=65",
    introTitle: "SAP Consulting & Modernization by SSGI Analytics",
    introText:
      "Your ERP is the backbone of finance, supply chain, and operations. We help enterprises get faster turnaround from SAP by replacing clunky legacy screens with SAP UI5/Fiori apps, automating repetitive approvals, and integrating SAP smoothly with CRM, e-commerce, and analytics platforms.",
    customerOutcomes: [
      {
        title: "Faster Team Adoption",
        desc: "Clean SAP Fiori and UI5 interfaces reduce training time and data-entry errors across departments.",
      },
      {
        title: "Connected Enterprise Data",
        desc: "Eliminate manual CSV exports by integrating SAP directly with Salesforce, billing, and BI tools.",
      },
      {
        title: "Predictable Operations",
        desc: "Proactive monitoring, optimization, and hypercare keep critical finance and supply workflows running smoothly.",
      },
    ],
    offeringsTitle: "Our SAP Offerings",
    offeringsSubtitle:
      "Click any SAP capability below to view details, visual architecture, and business outcomes",
    offerings: [
      makeOffering({
        slug: "sap-consulting-roadmap",
        title: "SAP Consulting & Roadmap",
        desc: "Process audits, functional specifications, and practical modernization planning.",
        image: IMG.strategy,
        imageCaption: "Structured SAP process mapping and phased modernization roadmaps.",
        overview: [
          "Before writing code or changing ERP configurations, your leadership needs clarity on scope, risk, and ROI. Our SAP consultants audit existing business workflows, statutory compliance rules, and custom bottlenecks to produce a clear implementation blueprint.",
          "Whether planning statutory ledger configurations for multi-region finance or prioritizing legacy screen modernization, we deliver clear Functional Design Documents (FDDs) business stakeholders can review easily.",
        ],
        businessValue: [
          "Prevent costly scope creep with detailed functional & technical blueprints",
          "Align finance, procurement, and IT teams on realistic cutover milestones",
          "Uncover quick-win automations inside existing SAP licenses",
        ],
        deliverables: [
          "As-is vs. to-be business process mapping",
          "Functional Design Documents (FDDs) and effort estimates",
          "Statutory ledger and multi-region compliance gap analysis",
          "Phased modernization and risk-mitigation roadmap",
        ],
        useCases: [
          "Oracle/SAP finance module consolidation and statutory UK/Europe ledger setup",
          "Pre-migration assessment ahead of Fiori UX modernization",
          "Cross-department ERP bottleneck and approval delay audit",
        ],
      }),
      makeOffering({
        slug: "sap-implementation-rollout",
        title: "SAP Implementation & Rollout",
        desc: "End-to-end module configuration, statutory ledger setup, and production go-live support.",
        image: IMG.enterpriseMeet,
        imageCaption: "Guided SAP module implementation and multi-site rollout execution.",
        overview: [
          "Rolling out SAP modules across plants, branches, or international entities requires disciplined configuration, data migration accuracy, and thorough user acceptance testing. We manage the technical and functional execution from sandbox through production cutover.",
          "Our focus is on minimal disruption to live billing, procurement, and closing cycles while ensuring users are trained and confident from day one.",
        ],
        businessValue: [
          "Confident go-lives backed by dry-run cutovers and data reconciliation",
          "Consistent accounting, tax, and procurement controls across locations",
          "Smooth user transition with structured UAT and training guides",
        ],
        deliverables: [
          "Module configuration and master/transactional data migration scripts",
          "End-to-end integration and UAT test scenarios",
          "Production cutover checklist and validation sign-off",
          "Dedicated post-go-live hypercare coverage",
        ],
        useCases: [
          "Multi-location ERP rollout across manufacturing plants and offices",
          "New entity onboarding with localized tax and statutory reporting",
          "Core finance (AP, GL, FA, Tax) process standardization",
        ],
      }),
      makeOffering({
        slug: "sap-integration-odata-rest",
        title: "SAP Integration (OData / REST)",
        desc: "Connect SAP seamlessly with external CRMs, payment gateways, and enterprise web apps.",
        image: IMG.codePipeline,
        imageCaption: "Secure OData, REST, and SOAP integrations synchronizing SAP with modern apps.",
        overview: [
          "When SAP operates in isolation, teams end up re-keying orders, invoices, and customer updates between systems. We build secure, reliable OData, REST, and SOAP interfaces that keep SAP synchronized with Salesforce, e-commerce storefronts, payment gateways, and analytics warehouses.",
          "Every interface includes idempotent retry logic, payload validation, and detailed failure logs so no order or invoice is silently lost.",
        ],
        businessValue: [
          "Eliminate double data entry between CRM, storefronts, and SAP",
          "Real-time inventory, pricing, and invoice status visibility for customer-facing teams",
          "Clean error tracking and automated recovery for failed sync events",
        ],
        deliverables: [
          "OData / REST / SOAP service design and SAP gateway exposure",
          "Bi-directional sync connectors with Salesforce, web portals, or mobile apps",
          "Authentication, rate-limiting, and payload validation guardrails",
          "Integration monitoring logs and alert notifications",
        ],
        useCases: [
          "Syncing closed Salesforce opportunities directly into SAP sales orders",
          "Real-time stock and order tracking between SAP and B2B customer portals",
          "Automated vendor invoice and payment status feeds",
        ],
      }),
      makeOffering({
        slug: "sap-ui5-fiori",
        title: "SAP UI5 & Fiori Development",
        desc: "Modern, responsive role-based web and mobile apps built for business users.",
        image: IMG.devCollab,
        imageCaption: "Clean, mobile-friendly SAP UI5 and Fiori applications built for daily speed.",
        overview: [
          "Complex legacy SAP GUI transactions slow down approvals and intimidate occasional users. We build clean, responsive SAP UI5 and Fiori applications tailored to each employee's exact role—usable smoothly on desktop, tablet, or mobile.",
          "By simplifying multi-screen tasks into guided Fiori workflows connected via OData services, teams complete requisitions, approvals, and inspections in a fraction of the time.",
        ],
        businessValue: [
          "Dramatically faster task completion for approvals, procurement, and field updates",
          "Lower onboarding effort for new employees with intuitive web UX",
          "Mobile-ready Fiori Launchpad access for managers on the move",
        ],
        deliverables: [
          "Custom SAP UI5 / Fiori applications following SAP UX guidelines",
          "OData backend consumption and responsive cross-device layouts",
          "Fiori Launchpad tile configuration and role-based authorization",
          "Unit-tested frontend codebase and deployment package",
        ],
        useCases: [
          "One-click mobile purchase order and leave approval dashboards",
          "Simplified warehouse goods receipt and inventory lookup apps",
          "Role-tailored customer order and billing management portals",
        ],
      }),
      makeOffering({
        slug: "sap-netweaver-jco-jca",
        title: "SAP NetWeaver & JCo/JCA",
        desc: "Enterprise Java Web Dynpro maintenance, upgrades, and backend service integrations.",
        image: IMG.securityNet,
        imageCaption: "Enterprise-grade SAP NetWeaver, Java Web Dynpro, and JCo/JCA reliability.",
        overview: [
          "Many mature enterprises run mission-critical portal workflows on SAP NetWeaver and Java Web Dynpro. We provide specialist engineering to maintain, troubleshoot, optimize, and bridge these applications with modern REST APIs and UI5 interfaces.",
          "Our engineers work fluently across NetWeaver Developer Studio (NWDS), JCo/JCA connectors, SQL tuning, and RFC interfaces to keep mission-critical systems fast and stable.",
        ],
        businessValue: [
          "Extend the reliable life and performance of existing NetWeaver investments",
          "Bridge legacy Java Web Dynpro portals with modern cloud/mobile APIs",
          "Resolve stubborn performance bottlenecks and integration timeouts",
        ],
        deliverables: [
          "Java Web Dynpro enhancement, bug resolution, and performance tuning",
          "JCo / JCA and RFC integration maintenance and monitoring",
          "API wrapper services exposing legacy portal data cleanly",
          "Technical architecture documentation and upgrade readiness review",
        ],
        useCases: [
          "Telecom and enterprise employee/vendor self-service portal maintenance",
          "High-throughput JCo data exchange between Java apps and SAP ECC/S4",
          "Gradual strangler-pattern migration from Web Dynpro to SAP UI5",
        ],
      }),
      makeOffering({
        slug: "sap-automation-support",
        title: "SAP Automation & Support",
        desc: "Automate repetitive approvals and rely on responsive issue resolution and hypercare.",
        image: IMG.automationLab,
        imageCaption: "Automated SAP workflows paired with proactive monitoring and support SLAs.",
        overview: [
          "Post-launch stability determines whether an ERP transformation succeeds. We provide continuous functional and technical SAP support—handling ticket resolution, batch job monitoring, and workflow automation to keep finance and supply chains running smoothly.",
          "Whenever recurring manual steps show up in support logs, we automate them cleanly so your team spends less time firefighting and more time on strategic initiatives.",
        ],
        businessValue: [
          "Rapid SLA-backed resolution for critical month-end or operational incidents",
          "Automated detection of failed batch jobs, IDocs, or sync queues",
          "Continuous backlog of small UX and workflow improvements",
        ],
        deliverables: [
          "L2/L3 functional and technical incident & enhancement support",
          "Automated IDoc / batch job failure alerting and retry workflows",
          "Periodic performance tuning and security patch validation",
          "Monthly ticket root-cause trends and automation recommendations",
        ],
        useCases: [
          "Month-end financial close hypercare and reconciliation support",
          "Automated exception handling for stalled procurement workflows",
          "Dedicated managed services for growing SAP UI5/Fiori estates",
        ],
      }),
    ],
    whyTitle: "Why Customers Choose SSGI Analytics for SAP",
    whyPoints: [
      "Hands-on expertise across SAP UI5, Fiori, NetWeaver, and OData services",
      "Zero-disruption integration with external business applications",
      "Clear functional documentation and security-first governance",
      "Dedicated hypercare and long-term support after go-live",
    ],
    ctaTitle: "Want faster workflows and better ROI from SAP?",
    ctaText:
      "Share your SAP roadmap with us—our specialists will help scope a clear, low-risk delivery plan.",
    processTitle: "Our Delivery Process",
    processSteps: [
      { title: "1. Business Discovery", desc: "Map current bottlenecks, compliance needs, and user pain points." },
      { title: "2. Solution Architecture", desc: "Design SAP modules, Fiori UX, and API integration blueprints." },
      { title: "3. Build & Integration", desc: "Configure, develop UI5/Fiori apps, and test end-to-end with your teams." },
      { title: "4. Go-Live & Hypercare", desc: "Smooth production cutover with monitoring and ongoing ERP support." },
    ],
  },

  "salesforce": {
    slug: "salesforce",
    title: "Salesforce",
    subtitle:
      "Turn your CRM into a revenue engine tailored to how your sales and support teams actually work",
    bannerImage:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1400&fm=webp&q=65",
    introTitle: "Salesforce Services by SSGI Analytics",
    introText:
      "Off-the-shelf CRM setups rarely match real sales pipelines or service SLAs. We customize, integrate, and automate Salesforce across Sales Cloud, Service Cloud, and Experience Cloud so your teams spend less time updating fields and more time closing deals and helping customers.",
    customerOutcomes: [
      {
        title: "Higher Sales Productivity",
        desc: "Automated lead routing, clean pipeline stages, and live forecast dashboards keep reps focused on selling.",
      },
      {
        title: "Faster Customer Resolution",
        desc: "Unified case management, knowledge bases, and automated escalations shorten support response times.",
      },
      {
        title: "360° Customer Visibility",
        desc: "Sync Salesforce with your ERP, billing, and marketing tools so every team works from one source of truth.",
      },
    ],
    offeringsTitle: "Our Salesforce Offerings",
    offeringsSubtitle:
      "Click any Salesforce offering below to see visuals, deliverables, and customer outcomes",
    offerings: [
      makeOffering({
        slug: "sales-cloud",
        title: "Sales Cloud",
        desc: "Streamline lead-to-cash with opportunity tracking, forecasting, and executive pipeline dashboards.",
        image: IMG.analytics,
        imageCaption: "Structured lead-to-cash pipelines and real-time revenue forecasting in Sales Cloud.",
        overview: [
          "When CRM stages don't match how deals actually close, sales reps abandon Salesforce and revert to spreadsheets. We configure Sales Cloud around your real qualification milestones, approval hierarchies, and territory rules.",
          "Automated lead scoring, activity reminders, and clean forecast roll-ups give sales leaders accurate pipeline visibility every day of the quarter.",
        ],
        businessValue: [
          "Shorten sales cycles with automated lead assignment and quote approvals",
          "Eliminate manual forecast spreadsheets with reliable stage probability tracking",
          "Increase rep adoption through streamlined page layouts and quick actions",
        ],
        deliverables: [
          "Customized Lead, Account, Contact, and Opportunity workflows",
          "Automated lead routing, approval processes, and validation rules",
          "Executive pipeline, win-rate, and rep-activity dashboards",
          "Sales team onboarding guides and admin playbook",
        ],
        useCases: [
          "B2B multi-stage enterprise deal tracking and discount approvals",
          "Territory-based inside sales lead distribution",
          "Automated renewal reminders and upsell pipeline management",
        ],
      }),
      makeOffering({
        slug: "service-cloud",
        title: "Service Cloud",
        desc: "Deliver responsive support using omni-channel case routing, SLAs, knowledge base, and automation.",
        image: IMG.teamWork,
        imageCaption: "Unified Service Cloud agent console with SLA tracking and automated case routing.",
        overview: [
          "Customers expect fast, consistent answers whether they reach out via email, web form, or phone. We set up Service Cloud with smart omni-channel case routing, entitlement SLAs, and searchable knowledge articles so agents solve tickets on the first touch.",
          "Automated escalation alerts ensure high-priority enterprise SLAs are never missed.",
        ],
        businessValue: [
          "Cut first-response and resolution times with skill-based case routing",
          "Empower agents with unified customer history and knowledge suggestions",
          "Track SLA compliance, CSAT, and deflection metrics in real time",
        ],
        deliverables: [
          "Omni-channel case queues, assignment rules, and SLA milestones",
          "Lightning Service Console customization with macros and quick text",
          "Structured Knowledge Base setup and categorization",
          "CSAT, backlog, and SLA breach operational dashboards",
        ],
        useCases: [
          "Multi-tier customer support desks for Telecom and SaaS organizations",
          "Automated warranty, return, and billing dispute case tracking",
          "Internal IT and HR employee helpdesks built on Service Cloud",
        ],
      }),
      makeOffering({
        slug: "experience-cloud",
        title: "Experience Cloud",
        desc: "Launch secure self-service customer and partner portals integrated directly with your CRM records.",
        image: IMG.devCollab,
        imageCaption: "Branded customer and partner self-service portals synced live with Salesforce.",
        overview: [
          "Give customers, dealers, and partners a branded portal where they can submit requests, track order status, download documents, and register deals 24/7 without emailing your support inbox.",
          "Built directly on Experience Cloud with strict sharing rules, every portal user sees only their own account data while updates flow immediately to your internal teams.",
        ],
        businessValue: [
          "Deflect repetitive status-check tickets with 24/7 self-service tracking",
          "Accelerate partner deal registration and co-selling collaboration",
          "Maintain strict external sharing and data-isolation governance",
        ],
        deliverables: [
          "Branded Experience Cloud portal with responsive Lightning components",
          "Secure external user authentication and strict record sharing sets",
          "Self-service case submission, knowledge search, and document upload",
          "Partner deal registration and onboarding workflows",
        ],
        useCases: [
          "B2B customer support & invoice tracking self-service portal",
          "Channel partner lead sharing and deal-registration hub",
          "Vendor onboarding and compliance document portal",
        ],
      }),
      makeOffering({
        slug: "salesforce-integration",
        title: "Salesforce Integration",
        desc: "Connect Salesforce with SAP, payment gateways, analytics warehouses, and internal APIs.",
        image: IMG.codePipeline,
        imageCaption: "Reliable REST/Platform Event integrations bridging Salesforce with ERP and billing.",
        overview: [
          "Sales and support teams work blind when order status, invoices, or product telemetry live outside Salesforce. We engineer resilient REST, SOAP, and Platform Event integrations connecting Salesforce seamlessly with SAP, custom Django/REST backends, payment gateways, and BI warehouses.",
          "With proper retry queues and error logging, synchronization stays dependable even during high-volume updates or downstream maintenance windows.",
        ],
        businessValue: [
          "Keep customer, order, and billing records automatically in sync across systems",
          "Remove manual copy-pasting between CRM and ERP finance teams",
          "Trigger downstream provisioning or onboarding automatically on Closed-Won",
        ],
        deliverables: [
          "Named Credentials / OAuth 2.0 secure external API integrations",
          "Apex callouts, Platform Events, or middleware sync orchestration",
          "Idempotent sync mapping and error-retry logging object",
          "Integration specification and monitoring documentation",
        ],
        useCases: [
          "Syncing closed deals in Salesforce with SAP order fulfillment",
          "Pulling live subscription, invoice, and payment history into Account views",
          "Webhook notifications connecting web inquiry forms directly to Leads",
        ],
      }),
      makeOffering({
        slug: "apex-lwc-development",
        title: "Apex & LWC Development",
        desc: "Build fast Lightning Web Components, bulk-safe triggers, batch jobs, and automated Flows.",
        image: IMG.futureTech,
        imageCaption: "Clean Lightning Web Components and governor-safe Apex automation.",
        overview: [
          "When declarative Flows reach their limits, clean custom engineering keeps your Salesforce org fast and maintainable. Our certified developers build modern Lightning Web Components (LWC), bulk-safe Apex triggers, and Queueable/Batch Apex jobs that respect Salesforce governor limits.",
          "We prioritize declarative Flows wherever appropriate and reserve custom Apex for complex business logic—keeping future admin maintenance easy.",
        ],
        businessValue: [
          "Build custom interactive UIs directly inside Lightning record pages",
          "Eliminate governor-limit errors on bulk data imports and updates",
          "Achieve high automated test coverage for smooth Salesforce seasonal releases",
        ],
        deliverables: [
          "Custom Lightning Web Components (LWC) with Jest unit tests",
          "Trigger-framework-based Apex classes with >=85% test coverage",
          "Scheduled and Batch Apex jobs for heavy nightly processing",
          "Record-triggered and Screen Flows following clean modular patterns",
        ],
        useCases: [
          "Custom multi-step CPQ quote builders and calculators in LWC",
          "Automated commission, territory, or SLA calculations via Batch Apex",
          "Interactive external API lookup widgets inside Service Console",
        ],
      }),
      makeOffering({
        slug: "org-health-maintenance",
        title: "Org Health & Maintenance",
        desc: "Ongoing enhancements, governor-limit optimization, release testing, and admin support.",
        image: IMG.strategy,
        imageCaption: "Continuous Salesforce org optimization, security audits, and release readiness.",
        overview: [
          "Growing Salesforce orgs accumulate duplicate fields, slow triggers, outdated Profiles, and technical debt over time. Our managed support keeps your org clean, secure, and ready for every tri-annual Salesforce release.",
          "We audit field utilization, migrate legacy Workflow Rules/Process Builders to modern Flows, tighten permission sets, and deliver a steady cadence of business enhancements.",
        ],
        businessValue: [
          "Speed up slow record page loads and eliminate intermittent trigger errors",
          "Tighten data security with least-privilege Permission Set reviews",
          "Get predictable monthly capacity for new reports, Flows, and enhancements",
        ],
        deliverables: [
          "Comprehensive Salesforce org health, security, and limit audit",
          "Process Builder / Workflow Rule migration to modular Flows",
          "Tri-annual release regression checks in sandbox prior to production",
          "Dedicated admin & developer backlog support",
        ],
        useCases: [
          "Cleaning up legacy multi-year Salesforce orgs with slow triggers",
          "Security review of external sharing and user profile permissions",
          "Ongoing agile CRM enhancement support without full-time hiring overhead",
        ],
      }),
    ],
    whyTitle: "Why Customers Choose SSGI Analytics",
    whyPoints: [
      "Certified Salesforce developers skilled in Apex, Visualforce, and LWC",
      "Clean, governor-limit-safe architecture built to scale with your org",
      "Secure bi-directional integrations with ERP and internal tools",
      "Fast sprint delivery with clear user adoption support",
    ],
    ctaTitle: "Ready to simplify and scale your Salesforce org?",
    ctaText:
      "Tell us where your CRM slows teams down—we’ll help automate and align it around your workflow.",
    processTitle: "Our Delivery Process",
    processSteps: [
      { title: "1. Workflow Discovery", desc: "Understand your sales funnel, support SLAs, and reporting gaps." },
      { title: "2. Org & Data Design", desc: "Plan objects, security permissions, Flows, and external integrations." },
      { title: "3. Custom Build & UAT", desc: "Implement Apex, LWC, and automations with hands-on user testing." },
      { title: "4. Release & Support", desc: "Deploy safely to production with admin training and ongoing care." },
    ],
  },

  "iot": {
    slug: "iot",
    title: "Internet of Things (IoT)",
    subtitle:
      "See every connected asset in real time, prevent unexpected downtime, and automate field alerts",
    bannerImage:
      "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&w=1400&fm=webp&q=65",
    introTitle: "IoT Solutions by SSGI Analytics",
    introText:
      "Physical equipment and distributed operations shouldn't be blind spots. We design end-to-end IoT platforms—connecting sensors, edge gateways, and cloud dashboards—so your operations team can monitor health live, catch anomalies early, and prevent costly unplanned downtime.",
    customerOutcomes: [
      {
        title: "Prevent Costly Downtime",
        desc: "Predictive maintenance signals alert technicians before critical machinery or field equipment fails.",
      },
      {
        title: "Real-Time Fleet & Site Visibility",
        desc: "Track telemetry, energy usage, temperature, or utilization across locations from one unified dashboard.",
      },
      {
        title: "Secure Device-to-Cloud Scale",
        desc: "Authenticated device onboarding and encrypted telemetry protect operational infrastructure from tampering.",
      },
    ],
    offeringsTitle: "Our IoT Offerings",
    offeringsSubtitle:
      "Click any IoT offering below to inspect architecture visuals, deliverables, and field use cases",
    offerings: [
      makeOffering({
        slug: "sensor-device-connectivity",
        title: "Sensor & Device Connectivity",
        desc: "Reliable ingestion from field sensors and gateways over secure industry protocols.",
        image: IMG.iotCircuit,
        imageCaption: "Secure device-to-gateway connectivity built for noisy real-world field environments.",
        overview: [
          "Industrial sensors and field devices often operate over unreliable cellular or factory networks. We implement resilient MQTT, CoAP, and HTTPS ingestion gateways that buffer readings locally during brief outages and sync seamlessly once connectivity resumes.",
          "Standardized payload schemas ensure new sensor models can be onboarded without rewriting downstream analytics.",
        ],
        businessValue: [
          "Prevent telemetry loss during temporary field network dropouts",
          "Onboard diverse sensor hardware into one unified data format",
          "Optimize device battery and bandwidth usage with lightweight protocols",
        ],
        deliverables: [
          "MQTT / HTTPS device ingestion broker and gateway integration",
          "Device shadow / digital twin state synchronization",
          "Standardized telemetry schema and offline-buffering strategy",
          "Device provisioning & lifecycle registry",
        ],
        useCases: [
          "Cold-chain temperature & humidity monitoring across warehouses and trucks",
          "Smart energy meter and HVAC sensor connectivity in commercial buildings",
          "Factory PLC and machine telemetry ingestion",
        ],
      }),
      makeOffering({
        slug: "streaming-telemetry-platforms",
        title: "Streaming Telemetry Platforms",
        desc: "High-throughput event pipelines built to handle continuous real-time device data.",
        image: IMG.cloudGlobe,
        imageCaption: "Scalable event-streaming pipelines processing thousands of device readings per second.",
        overview: [
          "Thousands of sensors reporting every few seconds quickly overwhelm traditional databases. We architect scalable streaming ingestion pipelines and time-series storage tiers that keep live queries instantaneous while compressing historical archives economically.",
          "Backpressure handling and dead-letter queues protect your platform during sudden event bursts.",
        ],
        businessValue: [
          "Query live asset state in milliseconds even across large device fleets",
          "Keep storage bills predictable with smart downsampling and retention tiers",
          "Scale cleanly from pilot (50 devices) to enterprise rollout (50,000+ devices)",
        ],
        deliverables: [
          "Event-driven ingestion pipeline with message queuing and backpressure",
          "Time-series database setup with hot/warm/cold retention rules",
          "Automated schema validation and malformed-packet quarantine",
          "Throughput benchmarks and horizontal scaling configuration",
        ],
        useCases: [
          "Connected fleet GPS and diagnostics streaming across thousands of vehicles",
          "Telecom tower power, battery, and environmental telemetry",
          "Continuous utility grid load and sub-station monitoring",
        ],
      }),
      makeOffering({
        slug: "live-dashboards-rule-alerts",
        title: "Live Dashboards & Rule Alerts",
        desc: "Instant threshold alerts via SMS/email/webhooks and clear operational views.",
        image: IMG.analytics,
        imageCaption: "Real-time operational maps, live gauges, and threshold alerting dashboards.",
        overview: [
          "Operations teams shouldn't have to stare at screens waiting for something to break. We build clean web dashboards showing live fleet status alongside configurable alert engines that trigger SMS, email, or service tickets the moment thresholds are crossed.",
          "Alert deduplication and escalation windows prevent notification fatigue for on-call engineers.",
        ],
        businessValue: [
          "Respond to temperature spikes, leaks, or power faults in seconds",
          "Monitor all sites and geographic regions from a single live command view",
          "Eliminate alert spam with smart cooldowns and severity routing",
        ],
        deliverables: [
          "Real-time operational web dashboard with map and trend views",
          "Configurable rule engine (static thresholds, rate-of-change, offline heartbeat)",
          "Multi-channel alert delivery (Email, SMS, Webhook, Service Cloud/ticketing)",
          "Historical incident log and acknowledgment audit trail",
        ],
        useCases: [
          "Pharma & food cold-storage excursion alerting",
          "Server room and industrial generator fuel/temperature alerts",
          "Water treatment pressure and flow-rate anomaly notifications",
        ],
      }),
      makeOffering({
        slug: "edge-computing",
        title: "Edge Computing",
        desc: "Local filtering and low-latency processing near devices when bandwidth is limited.",
        image: IMG.mlLab,
        imageCaption: "Low-latency edge processing handling local inference and bandwidth filtering.",
        overview: [
          "Sending every raw vibration wave or video frame to the cloud wastes bandwidth and introduces delay. We deploy lightweight edge logic on local gateways so critical decisions happen in milliseconds right on-site—even if the internet drops completely.",
          "Only summarized metrics, alerts, and flagged anomalies are transmitted upstream to the cloud.",
        ],
        businessValue: [
          "Cut cellular and cloud data-transfer costs dramatically",
          "Ensure local safety and control logic works even without internet connectivity",
          "Run vision or anomaly models at sub-second latency on factory floors",
        ],
        deliverables: [
          "Containerized edge gateway service for local aggregation and filtering",
          "Store-and-forward offline sync when cloud connectivity restores",
          "Lightweight on-device inference runtime integration",
          "Remote OTA configuration and health heartbeat reporting",
        ],
        useCases: [
          "On-site machine vibration pre-processing in remote mining or factories",
          "Local camera defect inspection without streaming raw HD video to cloud",
          "Retail branch gateway aggregation over limited cellular links",
        ],
      }),
      makeOffering({
        slug: "iot-security-onboarding",
        title: "IoT Security & Onboarding",
        desc: "Device identity, TLS encryption, key rotation, and zero-trust access control.",
        image: IMG.securityNet,
        imageCaption: "End-to-end mTLS device identity, encrypted channels, and zero-trust IoT security.",
        overview: [
          "Every unsecured IoT device is a potential entry point into your corporate network. We enforce defense-in-depth from manufacturing provisioning onward—using unique per-device certificates (mTLS), encrypted payloads, strict topic authorization, and automated credential revocation.",
          "Secure onboarding flows make it simple for field technicians to activate replacements without sharing global passwords.",
        ],
        businessValue: [
          "Protect operational technology (OT) and customer data from spoofed devices",
          "Isolate compromised hardware immediately via certificate revocation",
          "Meet enterprise IT security reviews with audited zero-trust design",
        ],
        deliverables: [
          "Per-device X.509 certificate / token identity architecture (mTLS)",
          "Least-privilege broker ACLs isolating tenant and device topics",
          "Secure technician onboarding workflow and key rotation policy",
          "Security posture review and penetration checklist",
        ],
        useCases: [
          "Healthcare connected diagnostic devices requiring strict HIPAA-grade isolation",
          "Multi-tenant smart building platforms separating customer sites",
          "Remote industrial gateways exposed over public cellular networks",
        ],
      }),
      makeOffering({
        slug: "predictive-maintenance",
        title: "Predictive Maintenance",
        desc: "Detect vibration, thermal, or usage anomalies early using applied ML models.",
        image: IMG.automationLab,
        imageCaption: "Machine learning early-warning signals preventing unexpected equipment breakdown.",
        overview: [
          "Fixed calendar maintenance replaces parts too early—while reactive maintenance stops production unexpectedly. We combine continuous sensor telemetry with ML anomaly detection to spot early signs of bearing wear, overheating, or power draw drift days before failure.",
          "Maintenance teams receive actionable health scores so repairs are scheduled neatly during planned downtime.",
        ],
        businessValue: [
          "Minimize costly unplanned factory or fleet stoppages",
          "Extend equipment lifespan and reduce emergency spare-parts rush shipping",
          "Shift maintenance teams from reactive firefighting to planned scheduling",
        ],
        deliverables: [
          "Telemetry feature extraction (rolling trends, frequency/thermal baselines)",
          "Anomaly & Remaining Useful Life (RUL) scoring models",
          "Asset health scorecard integrated into live IoT dashboards",
          "Automated maintenance ticket triggers in ERP/CMMS systems",
        ],
        useCases: [
          "Motor, pump, and HVAC compressor early failure detection",
          "Telecom backup battery degradation prediction across remote sites",
          "Fleet engine health and preventive service scheduling",
        ],
      }),
    ],
    whyTitle: "Why Customers Choose SSGI Analytics",
    whyPoints: [
      "End-to-end ownership from device ingestion to user-friendly web dashboards",
      "Security-hardened architecture protecting edge devices and cloud APIs",
      "Hybrid edge + cloud designs for low latency and high resilience",
      "Built-in alerting and observability so operations teams act immediately",
    ],
    ctaTitle: "Looking to connect equipment or launch an IoT platform?",
    ctaText:
      "Tell us about your devices and monitoring goals—we’ll architect a reliable pilot-to-production plan.",
    processTitle: "Our Delivery Process",
    processSteps: [
      { title: "1. Device & Scale Audit", desc: "Assess sensors, connectivity constraints, and alert SLAs." },
      { title: "2. Edge-Cloud Blueprint", desc: "Design secure ingestion, storage, and failure-recovery architecture." },
      { title: "3. Platform Build", desc: "Develop telemetry pipelines, live dashboards, and automated alert rules." },
      { title: "4. Rollout & Monitor", desc: "Onboard fleets smoothly with 24/7 health monitoring and tuning." },
    ],
  },

  "cloud-computing": {
    slug: "cloud-computing",
    title: "Cloud Computing",
    subtitle:
      "Scale faster with high availability, automated deployments, and controlled cloud costs",
    bannerImage:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&fm=webp&q=65",
    introTitle: "Cloud & DevOps Services by SSGI Analytics",
    introText:
      "Slow deployments, unexpected server outages, and rising cloud bills directly impact customer trust and margins. We help businesses migrate cleanly to hybrid or public clouds, automate CI/CD releases, and run resilient Kubernetes infrastructure that scales with traffic.",
    customerOutcomes: [
      {
        title: "99.9%+ Uptime Mindset",
        desc: "High-availability architectures, health probes, and disaster recovery keep your customer apps online.",
      },
      {
        title: "Faster Feature Releases",
        desc: "Automated CI/CD pipelines let engineering teams ship updates safely without manual release stress.",
      },
      {
        title: "Lower Monthly Cloud Bills",
        desc: "Right-sizing, autoscaling policies, and resource cleanup cut wasted infrastructure spend.",
      },
    ],
    offeringsTitle: "Our Cloud Offerings",
    offeringsSubtitle:
      "Click any Cloud & DevOps offering below to explore visuals, deliverables, and architecture benefits",
    offerings: [
      makeOffering({
        slug: "zero-stress-cloud-migration",
        title: "Zero-Stress Cloud Migration",
        desc: "Move applications and databases to AWS, Azure, or GCP with minimal downtime.",
        image: IMG.cloudGlobe,
        imageCaption: "Phased application and database migrations to AWS, Azure, GCP, or hybrid clouds.",
        overview: [
          "Migrating live customer systems off aging on-premise servers feels risky without careful sequencing. We design phased cloud migration plans—starting with non-critical workloads, rehearsing database syncs, and executing low-downtime cutovers with verified rollback safety.",
          "We also align hybrid cloud topologies when compliance or latency requires keeping select workloads local.",
        ],
        businessValue: [
          "Retire costly legacy hardware without interrupting customer operations",
          "Gain elastic scaling and regional failover immediately after cutover",
          "Keep sensitive workloads compliant with hybrid cloud flexibility",
        ],
        deliverables: [
          "Application dependency map and TCO cloud cost forecast",
          "Infrastructure-as-Code (Terraform) cloud landing zone setup",
          "Rehearsed database migration & low-downtime DNS cutover plan",
          "Post-migration validation and fallback runbook",
        ],
        useCases: [
          "Moving legacy Django/React/Java enterprise apps from VPS or on-prem to AWS/Azure",
          "Database modernization with managed PostgreSQL & automated backups",
          "Hybrid cloud setup linking on-prem ERP with cloud customer portals",
        ],
      }),
      makeOffering({
        slug: "kubernetes-containers",
        title: "Kubernetes & Containers",
        desc: "Dockerization, Helm charts, auto-scaling, and resilient cluster management.",
        image: IMG.codePipeline,
        imageCaption: "Containerized microservices orchestrated reliably with Kubernetes and Helm.",
        overview: [
          "Works-on-my-laptop bugs and fragile manual server setups slow down growing engineering teams. We containerize your services cleanly with hardened non-root Docker images and orchestrate them on Kubernetes with readiness probes, rolling updates, and Horizontal Pod Autoscaling.",
          "Traffic spikes scale out smoothly while zero-downtime deployments keep users uninterrupted.",
        ],
        businessValue: [
          "Eliminate environment drift across development, staging, and production",
          "Automatic self-healing restarts failed containers and scales under peak load",
          "Ship updates mid-day with zero-downtime rolling deployments",
        ],
        deliverables: [
          "Hardened multi-stage Dockerfiles (non-root, slim base images)",
          "Production Helm charts / Kubernetes manifests with resource limits",
          "Liveness (`/healthz`) and readiness (`/ready`) probes + HPA autoscaling",
          "Ingress TLS routing and secret management configuration",
        ],
        useCases: [
          "Scaling SaaS web APIs, background workers, and ML inference pods",
          "Consolidating fragmented VMs onto a cleanly managed Kubernetes cluster",
          "High-availability multi-zone deployments for e-commerce peaks",
        ],
      }),
      makeOffering({
        slug: "cicd-pipeline-automation",
        title: "CI/CD Pipeline Automation",
        desc: "Automated testing, security checks, and one-click production deployments.",
        image: IMG.devCollab,
        imageCaption: "Automated test, security scan, build, and release pipelines shipping code safely.",
        overview: [
          "Manual FTP uploads or error-prone late-night deployment checklists drain team morale and invite outages. We build automated CI/CD pipelines that lint, test, scan dependencies, build artifacts, and deploy consistently on every approved merge.",
          "Staging preview environments and instant rollbacks give product teams complete confidence to release frequently.",
        ],
        businessValue: [
          "Ship fixes and features in minutes instead of waiting for manual release windows",
          "Catch broken tests or security vulnerabilities automatically before production",
          "Achieve repeatable, auditable deployments with instant one-click rollback",
        ],
        deliverables: [
          "Automated CI workflows (build, unit/integration tests, lint, SAST scan)",
          "Container registry push and immutable release tagging",
          "Environment-promoted CD pipelines (Staging -> Approval -> Production)",
          "Deployment notification hooks and rollback documentation",
        ],
        useCases: [
          "Automating React frontend + Django backend full-stack releases",
          "Enforcing pull-request quality gates across distributed dev teams",
          "Scheduled nightly security dependency scans",
        ],
      }),
      makeOffering({
        slug: "monitoring-logging",
        title: "Monitoring & Logging",
        desc: "Centralized metrics, alerts, and request tracing to spot issues before users notice.",
        image: IMG.analytics,
        imageCaption: "Unified metrics, structured logs, and proactive latency alerting.",
        overview: [
          "Finding out about an outage from angry customer emails hurts brand credibility. We implement full-stack observability—structured JSON logging with correlation request IDs, CPU/memory/latency dashboards, and actionable uptime alerts.",
          "When something slows down, your engineers trace the exact root cause in seconds rather than grepping across multiple servers.",
        ],
        businessValue: [
          "Detect memory leaks, slow DB queries, and 5xx spikes before customers notice",
          "Cut Mean Time to Resolution (MTTR) with searchable centralized logs",
          "Track real p95/p99 API latency and SLO compliance continuously",
        ],
        deliverables: [
          "Centralized structured logging with request correlation IDs",
          "System, database, and application latency dashboards",
          "Actionable alerting rules routed to Slack/Teams/Email/Pager",
          "Uptime probes and synthetic endpoint checks",
        ],
        useCases: [
          "Monitoring high-traffic checkout and payment APIs",
          "Diagnosing intermittent database connection pool exhaustion",
          "Unified log retention for enterprise compliance audits",
        ],
      }),
      makeOffering({
        slug: "cloud-security-hardening",
        title: "Cloud Security Hardening",
        desc: "Least-privilege IAM, secret management, vulnerability scanning, and SSL enforcement.",
        image: IMG.securityNet,
        imageCaption: "Defense-in-depth cloud IAM, VPC isolation, encrypted secrets, and HTTPS enforcement.",
        overview: [
          "Over-permissive IAM roles, public storage buckets, and hardcoded `.env` secrets are the #1 cause of cloud breaches. We audit and harden your cloud perimeter—enforcing least-privilege IAM, private VPC subnets for databases, automated SSL/TLS, and centralized secret vaults.",
          "Security checks become automatic guardrails rather than an afterthought before launch.",
        ],
        businessValue: [
          "Eliminate accidental public exposure of databases, backups, or object storage",
          "Protect API keys and database credentials inside managed secret vaults",
          "Pass enterprise customer security questionnaires with confidence",
        ],
        deliverables: [
          "Cloud IAM, VPC firewall, and storage bucket security audit & remediation",
          "Managed Secrets Manager / KMS encryption setup",
          "HTTPS / HSTS, reverse-proxy trust, and WAF rate-limiting rules",
          "Automated container & dependency vulnerability scanning",
        ],
        useCases: [
          "Pre-launch production hardening for fintech and healthcare apps",
          "Securing multi-environment AWS/Azure accounts with strict IAM roles",
          "Stopping brute-force and DDoS spikes with edge rate limiting",
        ],
      }),
      makeOffering({
        slug: "cloud-cost-optimization",
        title: "Cloud Cost Optimization",
        desc: "Eliminate idle compute, tune storage tiers, and align capacity to real demand.",
        image: IMG.strategy,
        imageCaption: "FinOps visibility, right-sizing, and autoscaling policies lowering monthly cloud bills.",
        overview: [
          "Cloud bills often creep upward quietly due to oversized instances, forgotten staging clusters, unattached storage volumes, and missing lifecycle rules. We perform a detailed FinOps audit and implement practical optimizations without sacrificing performance.",
          "Clear cost allocation tags let leadership see exact spend per product, customer tier, or environment.",
        ],
        businessValue: [
          "Immediate savings by shutting down idle non-prod resources and orphaned disks",
          "Right-size compute & databases based on actual CPU/memory telemetry",
          "Predictable budget alerts before unexpected usage spikes turn into surprise invoices",
        ],
        deliverables: [
          "Cloud billing breakdown and waste-identification report",
          "Compute right-sizing, spot/reserved capacity, and autoscaling tuning",
          "Automated non-production start/stop schedules and S3/blob lifecycle policies",
          "Departmental tagging standards and budget threshold alerts",
        ],
        useCases: [
          "Reducing runaway AWS/Azure bills for scaling SaaS platforms",
          "Optimizing heavy analytics storage and backup snapshot costs",
          "Setting automated staging shutdown outside working hours",
        ],
      }),
    ],
    whyTitle: "Why Customers Choose SSGI Analytics",
    whyPoints: [
      "Proven expertise across hybrid cloud, Kubernetes, and modern DevOps tooling",
      "Security-by-design IAM and automated vulnerability checks in every pipeline",
      "Built-in disaster recovery and backup verification",
      "Clear cost visibility and ongoing performance tuning",
    ],
    ctaTitle: "Want faster deployments or lower cloud infrastructure costs?",
    ctaText:
      "Let’s review your current setup and map a safe, cost-effective cloud strategy.",
    processTitle: "Our Delivery Process",
    processSteps: [
      { title: "1. Infra Assessment", desc: "Audit current uptime risks, bottlenecks, and cloud spend." },
      { title: "2. Target Architecture", desc: "Design scalable, secure cloud and failover topology." },
      { title: "3. Migrate & Automate", desc: "Containerize workloads, automate CI/CD, and migrate cleanly." },
      { title: "4. Monitor & Optimize", desc: "Track SLOs, tune scaling rules, and optimize monthly bills." },
    ],
  },

  "artificial-intelligence": {
    slug: "artificial-intelligence",
    title: "Artificial Intelligence",
    subtitle:
      "Automate high-volume business processes, document work, and customer support with practical AI",
    bannerImage:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&fm=webp&q=65",
    introTitle: "Applied AI & Process Automation by SSGI Analytics",
    introText:
      "AI shouldn't stay stuck in experimental demos—it should save your teams hours every week. We build practical AI and Robotic Process Automation (RPA) systems that handle document extraction, customer inquiries, and complex multi-step workflows reliably inside your existing tools.",
    customerOutcomes: [
      {
        title: "Automate Full Business Processes",
        desc: "Move beyond isolated scripts—streamline end-to-end approvals, onboarding, and back-office operations.",
      },
      {
        title: "Instant Answers for Users & Staff",
        desc: "AI assistants resolve routine customer and employee requests 24/7 while escalating complex cases cleanly.",
      },
      {
        title: "Eliminate Manual Document Entry",
        desc: "Extract, classify, and validate invoices, forms, and PDFs accurately in seconds.",
      },
    ],
    offeringsTitle: "Our AI & Automation Offerings",
    offeringsSubtitle:
      "Click any AI offering below to view visuals, deliverables, and practical automation examples",
    offerings: [
      makeOffering({
        slug: "process-rpa-automation",
        title: "Process & RPA Automation",
        desc: "Automate repetitive back-office workflows while cutting manual errors and delays.",
        image: IMG.robotLocal,
        imageCaption: "End-to-end Robotic Process Automation (RPA) reducing manual errors and turnaround time.",
        overview: [
          "Staff spending hours copying data between emails, PDFs, portals, and ERPs limits growth and introduces costly human typos. We implement end-to-end Process Automation and RPA frameworks that execute entire multi-step workflows reliably with full exception logging.",
          "Human reviewers only step in on genuine edge cases, freeing skilled teams for higher-value customer work.",
        ],
        businessValue: [
          "Cut repetitive operational processing time from hours to seconds",
          "Eliminate copy-paste data-entry errors in billing and onboarding",
          "Maintain complete audit logs of every automated action taken",
        ],
        deliverables: [
          "End-to-end process discovery and automation ROI blueprint",
          "Resilient RPA / API workflow bots with exception-handling queues",
          "Human-in-the-loop review screen for low-confidence exceptions",
          "Execution metrics dashboard and error alert hooks",
        ],
        useCases: [
          "Automated invoice verification and ERP posting in finance",
          "Employee & vendor onboarding checks across multiple internal portals",
          "Automated claims intake and policy validation in Insurance/BFSI",
        ],
      }),
      makeOffering({
        slug: "ai-assistants-chatbots",
        title: "AI Assistants & Chatbots",
        desc: "Context-aware support bots and internal knowledge assistants with safe guardrails.",
        image: IMG.aiNeural,
        imageCaption: "Grounded enterprise AI assistants delivering accurate 24/7 support with safe escalation.",
        overview: [
          "Generic chatbots frustrate customers when they guess answers or loop endlessly. We build grounded AI assistants connected strictly to your approved policies, product docs, and order APIs—with clear citation boundaries and instant handoff to live human agents when needed.",
          "Internal knowledge assistants also help employees look up HR policies, SOPs, or technical guides in seconds.",
        ],
        businessValue: [
          "Resolve routine customer questions 24/7 without growing support headcount",
          "Prevent hallucinations with retrieval-grounded answers and strict guardrails",
          "Seamless ticket creation and context handoff to human support agents",
        ],
        deliverables: [
          "Retrieval-Augmented Generation (RAG) knowledge index over approved docs",
          "Custom conversational web widget or CRM/Slack/WhatsApp integration",
          "Guardrails, PII redaction, and confidence-based human escalation",
          "Conversation quality analytics and unanswered-query feedback loop",
        ],
        useCases: [
          "24/7 customer order, policy, and FAQ resolution assistant",
          "Internal employee SOP, IT helpdesk, and sales enablement copilot",
          "Guided lead qualification and appointment scheduling assistant",
        ],
      }),
      makeOffering({
        slug: "document-intelligence-ocr",
        title: "Document Intelligence (OCR)",
        desc: "Automated extraction and validation from invoices, resumes, KYC forms, and contracts.",
        image: IMG.codePipeline,
        imageCaption: "Structured JSON extraction and cross-check validation from scanned PDFs and forms.",
        overview: [
          "Invoices, purchase orders, KYC packets, and PDF resumes come in dozens of messy layouts. Our Document Intelligence pipelines combine OCR with intelligent layout understanding to extract structured fields, validate totals automatically, and push verified data straight into your database or ERP.",
          "Low-confidence fields are flagged visually for fast one-click human verification.",
        ],
        businessValue: [
          "Process vendor invoices, KYC docs, and resumes dramatically faster",
          "Cross-check line items, tax amounts, and totals automatically",
          "Turn unstructured PDF archives into searchable structured records",
        ],
        deliverables: [
          "Document classification & OCR extraction pipeline (PDF, scan, image)",
          "Strict schema validation (line items, dates, GST/tax, totals)",
          "Exception review queue highlighting low-confidence fields",
          "REST API integration directly into ERP, CRM, or HRMS",
        ],
        useCases: [
          "Automated accounts payable invoice matching against POs",
          "Instant KYC identity and bank-statement verification in BFSI",
          "Structured candidate profile parsing for HR & recruitment workflows",
        ],
      }),
      makeOffering({
        slug: "computer-vision",
        title: "Computer Vision",
        desc: "Automated inspection, defect detection, and visual verification workflows.",
        image: IMG.automationLab,
        imageCaption: "High-accuracy computer vision models automating visual quality inspection.",
        overview: [
          "Manual visual inspection fatigues quickly and misses subtle defects at line speed. We build custom Computer Vision models for object detection, defect classification, safety-gear compliance, and visual counting—running in the cloud or directly on local edge cameras.",
          "Explainable heatmaps (Grad-CAM) show operators exactly why a frame was flagged.",
        ],
        businessValue: [
          "Catch surface defects and packaging errors consistently at production speed",
          "Improve workplace safety monitoring with automated zone & PPE alerts",
          "Verify inventory counts and shelf compliance automatically from photos",
        ],
        deliverables: [
          "Curated visual dataset labeling guidelines and augmentation pipeline",
          "Trained detection/classification model optimized for target FPS",
          "Edge or cloud inference service with Grad-CAM visual explainability",
          "Alert integration and accuracy drift tracking",
        ],
        useCases: [
          "Manufacturing assembly-line scratch, crack, and label inspection",
          "Warehouse pallet counting and dock safety compliance",
          "Retail shelf-stock verification from field rep mobile photos",
        ],
      }),
      makeOffering({
        slug: "smart-recommendations",
        title: "Smart Recommendations",
        desc: "Personalized product, content, and next-best-action suggestions that lift engagement.",
        image: IMG.teamDashboard,
        imageCaption: "Personalized product and next-best-action recommendations driving conversion.",
        overview: [
          "Static catalogs force customers to hunt for what they need. We engineer context-aware recommendation engines that learn from browsing behavior, purchase combinations, and user profiles to surface genuinely relevant products, courses, or service actions.",
          "Built with cold-start fallbacks and business merchandising rules, recommendations stay relevant even for first-time visitors.",
        ],
        businessValue: [
          "Increase average order value (AOV) with smart cross-sell & bundle suggestions",
          "Boost user engagement and retention across content or learning portals",
          "Equip sales & support reps with 'next-best-offer' prompts inside CRM",
        ],
        deliverables: [
          "Hybrid collaborative + content-based recommendation engine",
          "Business-rule filters (in-stock only, margin weighting, exclusions)",
          "Low-latency cached recommendation API endpoint",
          "A/B click-through and conversion measurement framework",
        ],
        useCases: [
          "E-Commerce 'frequently bought together' and personalized homepages",
          "EdTech course and skill-path recommendations for learners",
          "BFSI next-best financial product suggestions for relationship managers",
        ],
      }),
      makeOffering({
        slug: "enterprise-ai-api-integration",
        title: "Enterprise API Integration",
        desc: "Embed AI capabilities cleanly into your web apps, ERP, or CRM systems.",
        image: IMG.futureTech,
        imageCaption: "Secure, rate-limited AI service layers integrated cleanly into enterprise software.",
        overview: [
          "Adopting AI safely across an enterprise requires more than calling an external API—it requires cost caps, prompt-injection defense, PII scrubbing, caching, and graceful fallbacks when upstream providers throttle. We engineer clean middleware layers that embed AI safely inside your existing software.",
          "Your product teams get simple, typed internal endpoints while IT retains full governance over usage, latency, and spend.",
        ],
        businessValue: [
          "Protect proprietary company data and control AI API spend with hard limits",
          "Ensure apps keep working smoothly even when external AI models experience latency",
          "Enforce structured JSON outputs so downstream software never crashes",
        ],
        deliverables: [
          "Hardened AI orchestration gateway with schema validation (Zod/Pydantic)",
          "Response caching, token rate-limiting, and circuit-breaker fallbacks",
          "PII sanitization and prompt-injection safety checks",
          "Audit logging of usage, latency, and cost per workflow",
        ],
        useCases: [
          "Adding smart ticket summarization inside Service Cloud or custom helpdesks",
          "Automated natural-language search over internal enterprise portals",
          "Safe multi-model AI routing with predictable monthly budgets",
        ],
      }),
    ],
    whyTitle: "Why Customers Choose SSGI Analytics",
    whyPoints: [
      "Focused on real ROI and measurable time savings, not hype",
      "Privacy-conscious deployments with strict access and data controls",
      "Human-in-the-loop fallbacks for high-stakes business decisions",
      "Continuous accuracy monitoring and prompt/model refinement",
    ],
    ctaTitle: "Have a manual workflow that slows your team down?",
    ctaText:
      "Tell us about your bottleneck—we’ll help identify high-ROI AI and automation wins.",
    processTitle: "Our Delivery Process",
    processSteps: [
      { title: "1. High-ROI Discovery", desc: "Identify repetitive processes with clear time and cost savings." },
      { title: "2. Feasibility & Guardrails", desc: "Validate data readiness, privacy bounds, and accuracy targets." },
      { title: "3. Build & Integrate", desc: "Develop AI workflows and connect them directly to your business systems." },
      { title: "4. Launch & Monitor", desc: "Roll out safely with quality tracking and continuous improvement." },
    ],
  },

  "machine-learning": {
    slug: "machine-learning",
    title: "Machine Learning",
    subtitle:
      "Forecast demand, catch anomalies early, and personalize customer experiences with reliable ML",
    bannerImage:
      "https://images.unsplash.com/photo-1507149833265-60c372daea22?auto=format&fit=crop&w=1400&fm=webp&q=65",
    introTitle: "Machine Learning Services by SSGI Analytics",
    introText:
      "Your historical business data holds patterns that help predict demand, prevent fraud, and improve retention. We design, train, and deploy production-grade Machine Learning models built for real-world reliability—even when your historical datasets are compact.",
    customerOutcomes: [
      {
        title: "Smarter Inventory & Capacity Planning",
        desc: "Time-series forecasting reduces stockouts, over-provisioning, and last-minute operational firefighting.",
      },
      {
        title: "Earlier Fraud & Risk Detection",
        desc: "Anomaly detection flags suspicious transactions and equipment risks in real time.",
      },
      {
        title: "Models That Stay Accurate",
        desc: "Built-in MLOps drift tracking ensures predictions don't quietly degrade as customer behavior shifts.",
      },
    ],
    offeringsTitle: "Our Machine Learning Offerings",
    offeringsSubtitle:
      "Click any Machine Learning offering below to explore visuals, architecture, and business outcomes",
    offerings: [
      makeOffering({
        slug: "demand-revenue-forecasting",
        title: "Demand & Revenue Forecasting",
        desc: "Accurate time-series models for inventory, staffing, and financial planning.",
        image: IMG.analytics,
        imageCaption: "Time-series forecasting models aligning inventory, staffing, and budgets with demand.",
        overview: [
          "Guessing next month's demand causes either empty shelves and missed sales or capital tied up in excess stock. We build multi-horizon time-series forecasting models that factor in seasonality, promotions, holidays, and regional trends.",
          "Planners receive confidence intervals (upper/lower bounds) alongside point forecasts so supply decisions account for real uncertainty.",
        ],
        businessValue: [
          "Reduce stockouts while freeing working capital locked in slow-moving inventory",
          "Plan support, warehouse, and clinical staffing levels weeks ahead",
          "Improve revenue & cash-flow forecast accuracy across business units",
        ],
        deliverables: [
          "Automated calendar, promo, and lag feature-engineering pipeline",
          "Benchmarked forecasting models with prediction intervals",
          "Forecast vs. actual accuracy tracking dashboard (MAPE/WAPE)",
          "Scheduled weekly or daily forecast export into ERP/BI",
        ],
        useCases: [
          "SKU-level retail and e-commerce inventory replenishment",
          "Travel booking volume and dynamic capacity forecasting",
          "Call-center & hospital shift volume planning",
        ],
      }),
      makeOffering({
        slug: "classification-risk-scoring",
        title: "Classification & Risk Scoring",
        desc: "Credit scoring, churn prediction, lead prioritization, and automated triage.",
        image: IMG.mlLocal,
        imageCaption: "Explainable classification and risk scoring tuned to minimize false positives.",
        overview: [
          "Every business makes thousands of yes/no or priority decisions each month—which loan deserves deeper underwriting, which customer is about to cancel, or which inbound lead is sales-ready. We train calibrated classification models tuned directly to your business cost of false positives vs. missed catches.",
          "Feature attribution explains the top reasons behind each score so underwriters and managers understand every decision.",
        ],
        businessValue: [
          "Approve qualified applications faster while flagging high-risk profiles accurately",
          "Focus retention budgets on customers actually at risk of churning",
          "Provide clear reason codes alongside every automated score",
        ],
        deliverables: [
          "Calibrated classification pipeline handling class imbalance cleanly",
          "SHAP / feature-importance explanation payload per prediction",
          "Threshold tuning report matched to business precision/recall goals",
          "Scoring API and batch integration into CRM or underwriting tools",
        ],
        useCases: [
          "BFSI credit risk scoring and loan default early warning",
          "Telecom & SaaS subscription churn risk scoring",
          "Automated support ticket priority and department routing",
        ],
      }),
      makeOffering({
        slug: "recommendation-engines",
        title: "Recommendation Engines",
        desc: "Deliver tailored product and service matches that improve conversion and retention.",
        image: IMG.teamDashboard,
        imageCaption: "Machine learning personalization matching buyers to relevant products and services.",
        overview: [
          "Relevance drives conversion. We design scalable collaborative filtering, embedding similarity, and ranking models that adapt dynamically as customer preferences evolve—balancing discovery of new items with proven favorites.",
          "Fast vector lookups and Redis caching keep recommendations sub-50ms so pages stay snappy.",
        ],
        businessValue: [
          "Lift conversion rates and repeat purchase frequency organically",
          "Surface long-tail catalog items users wouldn't find via search alone",
          "Respect real-time stock, pricing, and margin constraints automatically",
        ],
        deliverables: [
          "Two-stage candidate retrieval + ranking ML pipeline",
          "Cold-start rules for new users and newly launched products",
          "Low-latency cached API serving personalized lists",
          "Online A/B evaluation metrics and feedback tracking",
        ],
        useCases: [
          "E-Commerce personalized storefront carousels and checkout upsells",
          "Media, catalog, and B2B distributor reorder suggestions",
          "Tailored insurance or financial plan matching",
        ],
      }),
      makeOffering({
        slug: "anomaly-detection",
        title: "Anomaly Detection",
        desc: "Spot unusual financial, operational, or system patterns before losses compound.",
        image: IMG.securityNet,
        imageCaption: "Real-time outlier and anomaly detection flagging fraud and operational faults.",
        overview: [
          "Frauds, billing leaks, and system failures rarely look identical to past incidents—static rule thresholds miss novel attacks and fire too many false alarms. We deploy unsupervised and semi-supervised anomaly detection models that learn normal behavior across transactions, usage, or telemetry and highlight genuine outliers.",
          "Teams receive clear anomaly severity scores and contributing signals for rapid investigation.",
        ],
        businessValue: [
          "Catch suspicious financial transactions or account takeovers in real time",
          "Spot sudden drops in conversion, billing failures, or sensor drift automatically",
          "Dramatically cut false alerts compared to rigid manual rule scripts",
        ],
        deliverables: [
          "Normal-baseline behavioral profiling & outlier scoring model",
          "Real-time streaming or near-real-time batch anomaly scanner",
          "Alert triage payload showing which features deviated from normal",
          "Feedback loop allowing analysts to label false positives cleanly",
        ],
        useCases: [
          "Payment fraud and unusual withdrawal detection in Banking & Finance",
          "Telecom call-detail-record (CDR) and network traffic anomaly detection",
          "Manufacturing equipment sensor outlier monitoring",
        ],
      }),
      makeOffering({
        slug: "mlops-model-cicd",
        title: "MLOps & Model CI/CD",
        desc: "Versioned pipelines, automated testing, reproducible training, and low-latency APIs.",
        image: IMG.codePipeline,
        imageCaption: "Reproducible MLOps pipelines automating model versioning, validation, and rollout.",
        overview: [
          "Without MLOps, updating a machine learning model becomes risky guesswork—nobody knows which data version trained which artifact. We establish clean, reproducible MLOps pipelines tracking dataset snapshots, hyperparameters, evaluation metrics, and model artifacts automatically.",
          "Automated validation gates ensure a newly trained model only promotes to production when it beats the live baseline.",
        ],
        businessValue: [
          "Retrain and roll out improved models safely with one-click rollback",
          "Guarantee full reproducibility for regulated finance and healthcare audits",
          "Eliminate handoff friction between data scientists and DevOps engineers",
        ],
        deliverables: [
          "Experiment tracking and centralized model registry",
          "Reproducible training pipeline with automated data/metric validation gates",
          "Canary / shadow deployment workflow with instant rollback",
          "Scheduled drift checks and automated retraining triggers",
        ],
        useCases: [
          "Multi-model ML platforms requiring monthly scheduled refreshes",
          "Regulated BFSI models needing full lineage & validation audit trails",
          "Standardizing ML delivery across multiple product engineering squads",
        ],
      }),
      makeOffering({
        slug: "model-tuning-optimization",
        title: "Model Tuning & Optimization",
        desc: "Improve prediction precision while keeping inference fast and compute costs low.",
        image: IMG.mlLab,
        imageCaption: "Inference latency reduction, quantization, and hyperparameter optimization.",
        overview: [
          "Heavy models that take seconds to respond or require expensive GPU clusters erode unit economics. We profile and optimize existing ML models—improving signal quality through feature selection, hyperparameter tuning, distillation, or ONNX quantization—so inference runs blazingly fast even on standard CPU or edge hardware.",
          "You get both sharper business accuracy and lower monthly serving bills.",
        ],
        businessValue: [
          "Cut inference latency by orders of magnitude for real-time user experiences",
          "Run models efficiently on cost-effective CPU containers or edge devices",
          "Re-calibrate older models whose accuracy has drifted over time",
        ],
        deliverables: [
          "Latency, memory, and error-slice diagnostic benchmark report",
          "Hyperparameter optimization and leakage/overfitting audit",
          "ONNX / quantized model export for fast air-gapped or CPU inference",
          "Before-and-after accuracy, p95 latency, and cost comparison",
        ],
        useCases: [
          "Speeding up slow real-time fraud or search ranking endpoints",
          "Compressing vision models for offline or edge deployment",
          "Reviving underperforming legacy predictive models",
        ],
      }),
    ],
    whyTitle: "Why Customers Choose SSGI Analytics",
    whyPoints: [
      "Designed to deliver strong accuracy even on minimal or noisy datasets",
      "Explainable feature importance so business teams trust model outputs",
      "Production-grade API serving with latency and cost optimization",
      "Scheduled drift monitoring and retraining pipelines",
    ],
    ctaTitle: "Want to turn historical business data into accurate predictions?",
    ctaText:
      "Share your forecasting or scoring goal—we’ll assess feasibility and build a clear roadmap.",
    processTitle: "Our Delivery Process",
    processSteps: [
      { title: "1. Business Goal Alignment", desc: "Tie model predictions directly to measurable KPIs and actions." },
      { title: "2. Feature Engineering", desc: "Clean, enrich, and validate historical signals for training." },
      { title: "3. Train & Validate", desc: "Benchmark models rigorously against realistic business baselines." },
      { title: "4. Deploy & Retrain", desc: "Serve in production with live drift alerts and scheduled retraining." },
    ],
  },
};
