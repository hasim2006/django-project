import { useRef, useState } from "react";
import "./Home.css";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiCheckCircle,
  FiLock,
  FiCode,
  FiClock,
} from "react-icons/fi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

import heroCorePoster from "../images/slides/hero-enterprise-core.jpg";
import heroSapPoster from "../images/slides/hero-sap-crm.jpg";
import heroAiPoster from "../images/slides/hero-ai-agents.jpg";
import heroIotPoster from "../images/slides/hero-iot-telemetry.jpg";
import heroCoreVideo from "../images/slides/hero-core.mp4";
import heroSapVideo from "../images/slides/hero-sap.mp4";
import heroAiVideo from "../images/slides/hero-ai.mp4";
import heroIotVideo from "../images/slides/hero-iot.mp4";

import { applyFallbackImage } from "../utils/imageFallback";
import { useScrollReveal } from "../utils/useScrollReveal";
import ReviewsSection from "../components/ReviewsSection/ReviewsSection";

const REAL_PHOTOS = {
  cloudRacks:
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=85",
  dataDashboards:
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=85",
  aiAutomation:
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1600&q=85",
  aiEngineering:
    "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1600&q=85",
  engineeringTeam:
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=85",
  circuitMacro:
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=85",
  processCollab:
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=85",
  businessUsers:
    "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1600&q=85",
  roboticsLab:
    "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1600&q=85",
};

const HERO_SLIDES = [
  {
    type: "video",
    tag: "01",
    shortLabel: "Overview",
    category: "Enterprise Platform",
    headlineLead: "Engineering Intelligent ",
    headlineAccent: "AI, Automation",
    headlineTail: " & Enterprise Systems",
    headline: "Engineering Intelligent AI, Automation & Enterprise Systems",
    subcopy:
      "Whitefield, Bengaluru • Practical enterprise architecture engineered for measurable speed, reliability, and ROI.",
    ctaText: "Send Us a Message",
    ctaTo: "/contact#send-message",
    video: heroCoreVideo,
    image: heroCorePoster,
    alt: "SSGI Analytics enterprise core architecture",
  },
  {
    type: "image",
    tag: "02",
    shortLabel: "Cloud & DevOps",
    category: "Cloud Infrastructure",
    headlineLead: "Scale Faster With ",
    headlineAccent: "Hybrid Cloud,",
    headlineTail: " Kubernetes & Zero-Trust DevOps",
    headline: "Scale Faster With Hybrid Cloud, Kubernetes & Zero-Trust DevOps",
    subcopy:
      "Zero-downtime migrations, resilient container orchestration, automated CI/CD pipelines, and predictable spend.",
    ctaText: "Explore Cloud Services",
    ctaTo: "/services/cloud-computing",
    image: REAL_PHOTOS.cloudRacks,
    alt: "Resilient cloud server clusters and distributed network mesh",
  },
  {
    type: "video",
    tag: "03",
    shortLabel: "SAP & CRM",
    category: "Enterprise Systems",
    headlineLead: "SAP UI5/Fiori, ",
    headlineAccent: "Salesforce CRM",
    headlineTail: " & Data Sciences Built for Scale",
    headline: "SAP UI5/Fiori, Salesforce CRM & Data Sciences Built for Scale",
    subcopy:
      "Connecting core enterprise platforms seamlessly with real-time BI dashboards and automated workflows.",
    ctaText: "Explore All Services",
    ctaTo: "/services",
    video: heroSapVideo,
    image: heroSapPoster,
    alt: "SSGI Analytics SAP and CRM enterprise architecture",
  },
  {
    type: "video",
    tag: "04",
    shortLabel: "AI & Agents",
    category: "AI & Automation",
    headlineLead: "Workflow Automation, ",
    headlineAccent: "OCR Intelligence",
    headlineTail: " & Production AI Systems",
    headline: "Workflow Automation, OCR Intelligence & Production AI Systems",
    subcopy:
      "Replace brittle manual handoffs with observable RPA, enterprise assistants, and guarded cloud APIs.",
    ctaText: "Explore Cloud & AI",
    ctaTo: "/services/artificial-intelligence",
    video: heroAiVideo,
    image: heroAiPoster,
    alt: "SSGI Analytics neural optical lattice",
  },
  {
    type: "video",
    tag: "05",
    shortLabel: "IoT Telemetry",
    category: "Connected Operations",
    headlineLead: "Connected ",
    headlineAccent: "IoT Telemetry",
    headlineTail: " & Predictive Machine Learning at Scale",
    headline: "Connected IoT Telemetry & Predictive Machine Learning at Scale",
    subcopy:
      "Live edge sensor ingestion, anomaly detection models, and predictive maintenance alerts across operations.",
    ctaText: "Explore IoT Platforms",
    ctaTo: "/services/iot",
    video: heroIotVideo,
    image: heroIotPoster,
    alt: "SSGI Analytics IoT sensor telemetry array",
  },
  {
    type: "image",
    tag: "06",
    shortLabel: "Data Sciences",
    category: "Predictive Models",
    headlineLead: "Turn Scattered Data Into ",
    headlineAccent: "Predictive Decisions",
    headlineTail: " With Real-Time Clarity",
    headline: "Turn Scattered Data Into Predictive Decisions With Real-Time Clarity",
    subcopy:
      "Automated ETL warehouses, strict schema governance, and executive forecasting models ready on day one.",
    ctaText: "Explore Data Sciences",
    ctaTo: "/services/data-sciences",
    image: REAL_PHOTOS.dataDashboards,
    alt: "Enterprise predictive neural topology and data analytics",
  },
];

const AUDIENCE_TABS = [
  {
    id: "ai",
    label: "AI & Automation",
    eyebrow: "// INTELLIGENT WORKFLOWS",
    title: "Production AI, RPA & Predictive Modeling Without Hype",
    desc: "We deploy deterministic automation workflows, document OCR pipelines, and explainable ML models designed around real SLA compliance and human-in-the-loop oversight.",
    highlights: [
      "End-to-end Robotic Process Automation (RPA)",
      "Explainable demand, risk & fraud forecasting",
      "MLOps telemetry and automated drift checks",
    ],
    ctaText: "Explore AI Solutions",
    ctaTo: "/services/artificial-intelligence",
    image: REAL_PHOTOS.aiAutomation,
    imageAlt: "Engineer operating automated robotics and telemetry systems",
  },
  {
    id: "cloud",
    label: "Cloud & Data",
    eyebrow: "// DATA PLATFORMS & INFRASTRUCTURE",
    title: "Unified ETL Warehouses, Kubernetes & Zero-Trust Cloud",
    desc: "Consolidate fragmented databases and SaaS feeds into reliable data pipelines backed by multi-region Kubernetes clusters, automated CI/CD, and strict RBAC access.",
    highlights: [
      "Automated multi-source ETL/ELT data engineering",
      "AWS, Azure & GCP migrations with zero downtime",
      "Executive PowerBI & Tableau KPI visibility",
    ],
    ctaText: "Explore Cloud & Data",
    ctaTo: "/services/cloud-computing",
    image: REAL_PHOTOS.cloudRacks,
    imageAlt: "High-density enterprise data center server racks",
  },
  {
    id: "erp",
    label: "ERP & CRM",
    eyebrow: "// ENTERPRISE PLATFORMS",
    title: "Modernize SAP Fiori/UI5 & Salesforce Operations Smoothly",
    desc: "Extend core SAP NetWeaver, S/4HANA, and Salesforce clouds with fast mobile-ready interfaces, custom Apex/LWC modules, and clean REST/OData integrations.",
    highlights: [
      "Custom SAP UI5 & Fiori applications built for daily teams",
      "Salesforce Sales, Service & Experience Cloud architecture",
      "Unified ERP-to-CRM billing and order sync",
    ],
    ctaText: "Explore SAP Services",
    ctaTo: "/services/sap-services",
    image: heroSapPoster,
    imageAlt: "Enterprise SAP and Salesforce consulting workshop",
  },
];

const MARQUEE_STACKS = [
  "SAP S/4HANA & FIORI UI5",
  "SALESFORCE CLOUD & APEX",
  "DATA SCIENCES & ETL",
  "KUBERNETES & DEVOPS",
  "ROBOTIC PROCESS AUTOMATION",
  "PREDICTIVE MACHINE LEARNING",
  "INDUSTRIAL IOT TELEMETRY",
  "ZERO-TRUST SECURITY",
];

const TRUST_PILLARS = [
  {
    code: "01",
    icon: <FiCode />,
    title: "Full Code & Architecture Ownership",
    desc: "Clean, versioned repositories, Functional Design Documents, and runbooks delivered directly to your team—zero vendor lock-in.",
  },
  {
    code: "02",
    icon: <FiClock />,
    title: "Milestone-First Transparency",
    desc: "Every engagement begins with clear scope, measurable KPIs, and sprint checkpoints so delivery stays predictable.",
  },
  {
    code: "03",
    icon: <FiLock />,
    title: "Security & Privacy by Design",
    desc: "Strict RBAC permissions, server-side Pydantic validation, encrypted transit, and isolated storage built into every system.",
  },
  {
    code: "04",
    icon: <FiCheckCircle />,
    title: "Direct Senior Engineers & SLAs",
    desc: "Collaborate directly with the specialists designing your AI, cloud, SAP, or Salesforce systems—plus structured post-launch care.",
  },
];

export default function Home() {
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [activeTabId, setActiveTabId] = useState("ai");
  const swiperRef = useRef(null);

  useScrollReveal([]);

  const activeSlide = HERO_SLIDES[activeSlideIdx] || HERO_SLIDES[0];
  const activeTab = AUDIENCE_TABS.find((t) => t.id === activeTabId) || AUDIENCE_TABS[0];

  const handleSelectSlide = (idx) => {
    setActiveSlideIdx(idx);
    if (swiperRef.current && typeof swiperRef.current.slideToLoop === "function") {
      swiperRef.current.slideToLoop(idx);
    }
  };

  return (
    <div className="home-page">
      {/* FULL-BLEED BREATHING HERO CANVAS */}
      <section className="hero-section">
        <div className="hero-backdrop-slider" aria-hidden="false">
          <Swiper
            modules={[Autoplay, EffectFade, Pagination]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            speed={850}
            autoplay={{ delay: 5600, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            loop={true}
            onSwiper={(instance) => {
              swiperRef.current = instance;
            }}
            onSlideChange={(instance) => {
              setActiveSlideIdx(instance.realIndex ?? 0);
            }}
            className="mySwiper"
          >
            {HERO_SLIDES.map((slide, idx) => (
              <SwiperSlide key={idx}>
                <div className="slide">
                  <div className="slide-media-frame">
                    {slide.type === "video" ? (
                      <>
                        <video
                          className="slide-bg-media hero-depth-motion"
                          autoPlay
                          loop
                          muted
                          playsInline
                          poster={slide.image}
                          aria-label={slide.alt}
                        >
                          <source src={slide.video} type="video/mp4" />
                        </video>
                        <img
                          src={slide.image}
                          alt={slide.alt}
                          className="slide-fallback-img hero-depth-motion"
                          onError={applyFallbackImage}
                        />
                      </>
                    ) : (
                      <img
                        src={slide.image}
                        alt={slide.alt}
                        className="slide-bg-media hero-depth-motion"
                        onError={applyFallbackImage}
                      />
                    )}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="hero-scrim-overlay" aria-hidden="true" />
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />

        <div className="container hero-layout">
          <div key={activeSlide.tag} className="hero-copy-col hero-blur-enter">
            <span className="hero-kicker">
              {activeSlide.tag} · {activeSlide.category}
            </span>
            <h1 className="hero-title">
              {activeSlide.headlineLead}
              <em className="hero-title-serif">{activeSlide.headlineAccent}</em>
              {activeSlide.headlineTail}
            </h1>

            <p className="hero-subcopy hero-blur-enter-delay-1">{activeSlide.subcopy}</p>

            <div className="hero-actions hero-blur-enter-delay-2">
              <Link to={activeSlide.ctaTo} className="hero-btn-primary">
                {activeSlide.ctaText} <FiArrowRight className="btn-arrow" aria-hidden="true" />
              </Link>
              <Link to="/services" className="hero-btn-secondary">
                View All Practices
              </Link>
            </div>

            <div className="hero-slide-selector" role="tablist" aria-label="Featured capabilities">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.tag}
                  type="button"
                  role="tab"
                  aria-selected={activeSlideIdx === idx}
                  className={`hero-selector-pill ${activeSlideIdx === idx ? "active" : ""}`}
                  onClick={() => handleSelectSlide(idx)}
                >
                  <span>{s.tag}</span> {s.shortLabel}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Continuous Capabilities Marquee */}
        <div className="hero-marquee" aria-hidden="true">
          <div className="hero-marquee-track">
            {[...MARQUEE_STACKS, ...MARQUEE_STACKS].map((item, idx) => (
              <span className="hero-marquee-item" key={idx}>
                <span className="marquee-dot" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Architectural Stat Ribbon */}
        <div className="hero-metrics-strip">
          <div className="container hero-metrics-grid">
            <div className="hero-metric-item">
              <strong>07</strong>
              <span>Specialized Engineering Practices</span>
            </div>
            <div className="hero-metric-item">
              <strong>42+</strong>
              <span>Production Service Offerings</span>
            </div>
            <div className="hero-metric-item">
              <strong>08</strong>
              <span>Core Enterprise Industry Domains</span>
            </div>
            <div className="hero-metric-item">
              <strong>100%</strong>
              <span>Code &amp; Architecture Ownership</span>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE PLATFORM TAB SHOWCASE */}
      <section className="platform-switcher-section">
        <div className="container">
          <div className="section-header-editorial reveal-blur">
            <span className="section-eyebrow">{"// "}BUILT FOR EVERY ENTERPRISE STAGE</span>
            <h2 className="section-title">
              Architect. Automate. <span className="editorial-accent">Evaluate.</span> One Partner Across Your Stack.
            </h2>
          </div>

          <div className="platform-tabs reveal-blur reveal-delay-1" role="tablist" aria-label="Engineering pillars">
            {AUDIENCE_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTabId === tab.id}
                className={`platform-tab-btn ${activeTabId === tab.id ? "active" : ""}`}
                onClick={() => setActiveTabId(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div key={activeTab.id} className="platform-panel tab-blur-animate" role="tabpanel">
            <div className="platform-panel-copy">
              <span className="panel-eyebrow">{activeTab.eyebrow}</span>
              <h3>{activeTab.title}</h3>
              <p>{activeTab.desc}</p>
              <ul className="panel-highlights">
                {activeTab.highlights.map((item) => (
                  <li key={item}>
                    <FiCheckCircle aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link to={activeTab.ctaTo} className="panel-cta-link">
                {activeTab.ctaText} <FiArrowRight className="btn-arrow" aria-hidden="true" />
              </Link>
            </div>

            <div className="platform-panel-visual">
              <img
                src={activeTab.image}
                alt={activeTab.imageAlt}
                loading="lazy"
                onError={applyFallbackImage}
              />
            </div>
          </div>
        </div>
      </section>

      {/* OUR SERVICES */}
      <section className="services-section">
        <div className="container">
          <div className="section-header-editorial reveal-blur">
            <span className="section-eyebrow">{"// "}CORE CAPABILITIES</span>
            <h2 className="section-title">Our Services</h2>
            <p className="section-subtitle">
              Seven specialized engineering practices designed around measurable business outcomes
            </p>
          </div>

          <div className="service-grid">
            <Link
              to="/services/artificial-intelligence"
              className="service-card-dark service-card-link-box reveal-blur reveal-delay-1"
            >
              <div className="service-icon">
                <img
                  src={REAL_PHOTOS.roboticsLab}
                  alt="Robotic Process Automation"
                  loading="lazy"
                  onError={applyFallbackImage}
                />
              </div>
              <div className="service-card-body">
                <h3>Robotic Process Automation (RPA)</h3>
                <p>
                  Automate end-to-end business workflows to eliminate manual data entry errors, improve compliance, and accelerate turnaround time.
                </p>
                <span className="service-card-more">Explore AI &amp; Automation →</span>
              </div>
            </Link>

            <Link
              to="/services/machine-learning"
              className="service-card-dark service-card-link-box reveal-blur reveal-delay-2"
            >
              <div className="service-icon">
                <img
                  src={REAL_PHOTOS.dataDashboards}
                  alt="Machine Learning"
                  loading="lazy"
                  onError={applyFallbackImage}
                />
              </div>
              <div className="service-card-body">
                <h3>Machine Learning</h3>
                <p>
                  Forecast demand, detect fraud early, and deploy explainable predictive models backed by automated MLOps monitoring.
                </p>
                <span className="service-card-more">Explore Machine Learning →</span>
              </div>
            </Link>

            <Link
              to="/services/cloud-computing"
              className="service-card-dark service-card-link-box reveal-blur reveal-delay-3"
            >
              <div className="service-icon">
                <img
                  src={REAL_PHOTOS.cloudRacks}
                  alt="Cloud Computing"
                  loading="lazy"
                  onError={applyFallbackImage}
                />
              </div>
              <div className="service-card-body">
                <h3>Cloud Computing</h3>
                <p>
                  Migrate safely to hybrid or public clouds with Kubernetes orchestration, automated CI/CD, and controlled monthly spend.
                </p>
                <span className="service-card-more">Explore Cloud Computing →</span>
              </div>
            </Link>
          </div>

          <Link to="/services" className="view-services-btn reveal-blur">
            View All Services
          </Link>

          <div className="home-service-pills reveal-blur">
            <Link to="/services/sap-services" className="home-service-pill">SAP Services</Link>
            <Link to="/services/salesforce" className="home-service-pill">Salesforce</Link>
            <Link to="/services/data-sciences" className="home-service-pill">Data Sciences</Link>
            <Link to="/services/iot" className="home-service-pill">Internet of Things (IoT)</Link>
            <Link to="/services/cloud-computing" className="home-service-pill">Cloud Computing</Link>
            <Link to="/services/artificial-intelligence" className="home-service-pill">Artificial Intelligence</Link>
            <Link to="/services/machine-learning" className="home-service-pill">Machine Learning</Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US / CLIENT TRUST */}
      <section className="trust-section">
        <div className="container">
          <div className="section-header-editorial reveal-blur">
            <span className="section-eyebrow">{"// "}ENGINEERING STANDARDS</span>
            <h2 className="section-title">Why Organizations Trust SSGI Analytics</h2>
            <p className="section-subtitle">
              Built on clear accountability, clean engineering, and measurable operational results
            </p>
          </div>

          <div className="trust-grid">
            {TRUST_PILLARS.map((item, idx) => (
              <div className={`trust-card reveal-blur reveal-delay-${(idx % 4) + 1}`} key={item.title}>
                <div className="trust-card-top">
                  <div className="trust-icon">{item.icon}</div>
                  <span className="trust-code">{item.code}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TALK TO AN EXPERT */}
      <section className="expert-section">
        <div className="container expert-box reveal-blur">
          <div>
            <span className="expert-eyebrow">{"// "}START A CONVERSATION</span>
            <h2>Talk to an Engineering Specialist</h2>
            <p>
              Share your business bottleneck or modernization goal—our team will map a practical, transparent roadmap.
            </p>
          </div>
          <Link to="/contact#send-message" className="expert-btn">
            Send Us a Message <FiArrowRight className="btn-arrow" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-home">
        <div className="container about-grid">
          <div className="about-text reveal-blur">
            <span className="section-eyebrow left">{"// "}ABOUT SSGI ANALYTICS</span>
            <h3>Engineering Clarity From Strategy to Production</h3>
            <p>
              Headquartered in Whitefield, Bengaluru, SSGI Analytics brings together AI engineers, cloud architects, and enterprise consultants focused on turning complex workflows into reliable software.
            </p>
            <p>
              We work closely with teams across Banking &amp; Finance, Healthcare, Telecom, E-Commerce, Travel, and Manufacturing—balancing engineering speed with security and long-term maintainability.
            </p>

            <Link to="/about" className="read-more-btn">
              Read More <FiArrowRight className="btn-arrow" aria-hidden="true" />
            </Link>
          </div>

          <div className="about-image reveal-blur reveal-delay-2">
            <img
              src={REAL_PHOTOS.engineeringTeam}
              alt="SSGI Analytics engineering studio"
              loading="lazy"
              onError={applyFallbackImage}
            />
          </div>
        </div>
      </section>

      {/* CREATED WITH SCIENCE */}
      <section className="science-section">
        <div className="container">
          <div className="section-header-editorial reveal-blur">
            <span className="section-eyebrow">{"// "}METHODOLOGY</span>
            <h2 className="section-title">
              Created with <span className="editorial-accent editorial-accent-dark">Science</span>, Built for Business
            </h2>
            <p className="section-subtitle">
              Practical intelligence designed for daily enterprise teams.
            </p>
          </div>

          <div className="science-grid">
            <div className="science-card reveal-blur reveal-delay-1">
              <div className="science-media">
                <img
                  src={REAL_PHOTOS.circuitMacro}
                  alt="Fractal Science geometric predictive architecture"
                  loading="lazy"
                  onError={applyFallbackImage}
                />
              </div>
              <div className="science-body">
                <h3>Powered by Fractal Science</h3>
                <p>
                  Strong predictive accuracy delivered with disciplined modeling even when historical datasets are compact.
                </p>
              </div>
            </div>

            <div className="science-card reveal-blur reveal-delay-2">
              <div className="science-media">
                <img
                  src={REAL_PHOTOS.processCollab}
                  alt="Process automation modular pipeline conduits"
                  loading="lazy"
                  onError={applyFallbackImage}
                />
              </div>
              <div className="science-body">
                <h3>Process, Not Task Automation</h3>
                <p>
                  We connect complete end-to-end operational workflows rather than fragile isolated scripts.
                </p>
              </div>
            </div>

            <div className="science-card reveal-blur reveal-delay-3">
              <div className="science-media">
                <img
                  src={REAL_PHOTOS.businessUsers}
                  alt="Built for business enterprise interface architecture"
                  loading="lazy"
                  onError={applyFallbackImage}
                />
              </div>
              <div className="science-body">
                <h3>Built for Business Users</h3>
                <p>
                  Clear interfaces, dependable permissions, and smooth onboarding so teams adopt systems right away.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE REVIEWS & FEEDBACK */}
      <ReviewsSection />
    </div>
  );
}
