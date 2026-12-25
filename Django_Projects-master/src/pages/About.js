import { Link } from "react-router-dom";
import aboutBanner from "../images/about-banner.jpg";
import { applyFallbackImage } from "../utils/imageFallback";
import { useScrollReveal } from "../utils/useScrollReveal";
import "./About.css";

const ABOUT_REAL_PHOTOS = {
  teamCollab:
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=85",
  commitmentConsulting:
    "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1400&q=85",
};

const keyHighlights = [
  "Cut repetitive manual work with end-to-end process automation",
  "Turn scattered operational data into clear, real-time business decisions",
  "Run resilient cloud and IoT systems with high uptime and predictable costs",
  "Get specialized consulting across Salesforce CRM and SAP enterprise platforms",
];

const objectiveCards = [
  {
    title: "Simplify Complex Operations",
    desc: "Replace disconnected spreadsheets and manual handoffs with streamlined, reliable workflows your team can trust daily.",
  },
  {
    title: "Protect Existing Investments",
    desc: "Integrate smoothly with your current ERPs, CRMs, and databases without forcing disruptive ground-up rewrites.",
  },
  {
    title: "Deliver Measurable ROI Fast",
    desc: "Focus on high-impact milestones first so your organization sees tangible time savings and clarity early.",
  },
];

const pillars = [
  {
    step: "01",
    title: "Your Business Goal First",
    desc: "We align on your KPIs, bottlenecks, and team workflows before selecting any model, tool, or cloud stack.",
  },
  {
    step: "02",
    title: "Built for Everyday Users",
    desc: "Clean dashboards and intuitive interfaces ensure faster team adoption with minimal training overhead.",
  },
  {
    step: "03",
    title: "Security & Compliance Ready",
    desc: "Role-based access controls, encrypted APIs, and audit-friendly engineering protect sensitive enterprise data.",
  },
  {
    step: "04",
    title: "Dedicated Post-Launch Care",
    desc: "Continuous monitoring, performance tuning, and long-term support keep your systems reliable as you grow.",
  },
];

const serviceFields = [
  {
    title: "SAP Services",
    desc: "Streamline core finance, supply chain, and operations with SAP consulting, SAP UI5/Fiori apps, NetWeaver, and seamless ERP integrations.",
    to: "/services/sap-services",
    cta: "Explore SAP Services",
  },
  {
    title: "Salesforce",
    desc: "Boost sales velocity and customer satisfaction with tailored Sales, Service & Experience Cloud workflows, Apex, and LWC.",
    to: "/services/salesforce",
    cta: "Explore Salesforce",
  },
  {
    title: "Data Sciences",
    desc: "Eliminate guesswork using automated ETL pipelines, data governance, predictive models, and executive PowerBI/Tableau dashboards.",
    to: "/services/data-sciences",
    cta: "Explore Data Sciences",
  },
  {
    title: "Internet of Things (IoT)",
    desc: "Monitor equipment and remote assets in real time with secure sensor connectivity, live alerts, edge computing, and predictive maintenance.",
    to: "/services/iot",
    cta: "Explore IoT Solutions",
  },
  {
    title: "Cloud Computing",
    desc: "Reduce infrastructure downtime and cloud spend with AWS/Azure/GCP migration, Kubernetes scaling, and automated CI/CD.",
    to: "/services/cloud-computing",
    cta: "Explore Cloud Computing",
  },
  {
    title: "Artificial Intelligence",
    desc: "Speed up customer service and internal operations with intelligent workflow automation, AI assistants, document OCR, and vision.",
    to: "/services/artificial-intelligence",
    cta: "Explore AI Solutions",
  },
  {
    title: "Machine Learning",
    desc: "Anticipate demand, catch fraud early, and personalize customer experiences with production-ready ML and MLOps pipelines.",
    to: "/services/machine-learning",
    cta: "Explore Machine Learning",
  },
];

export default function About() {
  useScrollReveal([]);
  return (
    <div className="about-page">
      {/* Banner */}
      <section className="about-banner">
        <div
          className="about-banner-bg"
          style={{ backgroundImage: `url(${aboutBanner})` }}
          aria-hidden="true"
        />
        <div className="about-banner-overlay hero-blur-enter">
          <h1>About SSGI Analytics</h1>
          <p>
            Helping enterprises automate workflows, gain real-time data
            clarity, and scale securely on modern cloud and ERP platforms.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="about-section container">
        <div className="about-left">
          <span className="about-eyebrow">Who We Are</span>
          <h2>Practical Technology Built Around Customer Outcomes</h2>
          <p>
            Headquartered in Whitefield, Bengaluru,{" "}
            <strong>SSGI Analytics</strong> is a technology consulting and
            engineering partner focused on helping businesses work smarter,
            faster, and with greater confidence.
          </p>
          <p>
            Instead of pushing generic software, we listen to your operational
            challenges first and deliver tailored systems across AI, Data
            Sciences, Cloud, IoT, Salesforce, and SAP—built for real users and
            measurable business impact.
          </p>

          <ul className="about-highlights">
            {keyHighlights.map((item, idx) => (
              <li key={idx}>
                <span className="highlight-check" aria-hidden="true">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="about-right">
          <img
            src={ABOUT_REAL_PHOTOS.teamCollab}
            alt="SSGI Analytics engineering command studio"
            loading="lazy"
            onError={applyFallbackImage}
          />
        </div>
      </section>

      {/* Clear Objective & Mission */}
      <section className="about-objective">
        <div className="container">
          <div className="objective-header">
            <span className="about-eyebrow">Our Objective &amp; Mission</span>
            <h2>
              Clear Objective: Less Operational Friction, Stronger Business ROI
            </h2>
            <p>
              Our objective is to bridge human intelligence with reliable
              technology so organizations across Banking &amp; Finance (BFSI),
              Healthcare, Telecom, E-Commerce, Travel, Education, and
              Manufacturing can scale without technical roadblocks.
            </p>
          </div>

          <div className="objective-grid">
            {objectiveCards.map((item) => (
              <div className="objective-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer-Focused Pillars */}
      <section className="about-pillars">
        <div className="container">
          <div className="pillars-header">
            <span className="about-eyebrow light">Why Customers Choose Us</span>
            <h2>Designed for Clarity, Speed &amp; Long-Term Reliability</h2>
          </div>

          <div className="pillars-grid">
            {pillars.map((pillar) => (
              <div className="pillar-card" key={pillar.step}>
                <span className="pillar-step">{pillar.step}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section container">
        <div className="mission-left">
          <img
            src={ABOUT_REAL_PHOTOS.commitmentConsulting}
            alt="SSGI Analytics modular enterprise system architecture"
            loading="lazy"
            onError={applyFallbackImage}
          />
        </div>

        <div className="mission-right">
          <span className="about-eyebrow">Our Commitment</span>
          <h2>Partnering With You From Strategy to Everyday Operations</h2>
          <p>
            Technology only creates value when your teams actually enjoy using
            it. That is why every SSGI Analytics solution is engineered for
            clarity, reliability, and smooth integration with your existing
            business processes.
          </p>
          <p>
            Whether you are modernizing SAP workflows, connecting industrial IoT
            sensors, launching predictive analytics, or scaling cloud
            infrastructure, our team stays accountable for quality, security,
            and timely delivery.
          </p>
        </div>
      </section>

      {/* Separate Service Fields */}
      <section className="services-preview">
        <div className="container">
          <h2>Our Specialized Service Fields</h2>
          <p className="services-subtitle">
            Click any practice below to view capabilities, business benefits,
            and how we deliver it for your organization
          </p>

          <div className="services-grid">
            {serviceFields.map((field) => (
              <Link to={field.to} className="service-card" key={field.title}>
                <div>
                  <h3>{field.title}</h3>
                  <p>{field.desc}</p>
                </div>
                <span className="service-card-link">{field.cta} →</span>
              </Link>
            ))}
          </div>

          <div className="about-cta-actions">
            <Link to="/services" className="about-cta-btn primary">
              Compare All Services
            </Link>
            <Link to="/contact#send-message" className="about-cta-btn secondary">
              Send Us a Message
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
