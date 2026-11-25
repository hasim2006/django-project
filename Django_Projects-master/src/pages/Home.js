import "./Home.css";
import { Link } from "react-router-dom";
import {
  FiCheckCircle,
  FiLock,
  FiCode,
  FiClock,
  FiFilm,
} from "react-icons/fi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

import robotImg from "../images/robot.jpg";
import mlIcon from "../images/machine_learning.jpg";
import ccIcon from "../images/cloud_computing.png";
import aboutBanner from "../images/about-banner.jpg";
import companyIntroVideo from "../images/slides/company-intro-video.webp";
import engineeringReelVideo from "../images/slides/engineering-reel-video.webp";
import cloudAiReelVideo from "../images/slides/cloud-ai-reel-video.webp";
import iotDataReelVideo from "../images/slides/iot-data-reel-video.webp";
import { applyFallbackImage } from "../utils/imageFallback";
import ReviewsSection from "../components/ReviewsSection/ReviewsSection";

const HERO_SLIDES = [
  {
    type: "video",
    badge: "Company Video Reel",
    headline: "Engineering Intelligent AI, Automation & Enterprise Systems",
    subcopy: "Whitefield, Bengaluru • Practical technology designed around measurable ROI",
    ctaText: "Send Us a Message",
    ctaTo: "/contact#send-message",
    image: companyIntroVideo,
    alt: "SSGI Analytics animated company overview video",
  },
  {
    type: "image",
    headline: "Grow Faster With Hybrid Cloud, Kubernetes, and Resilient DevOps",
    subcopy: "Zero-downtime migrations, automated CI/CD pipelines, and controlled spend",
    ctaText: "Explore Cloud Services",
    ctaTo: "/services/cloud-computing",
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1400&fm=webp&q=70",
    alt: "Cloud engineering team collaborating",
  },
  {
    type: "video",
    badge: "Capabilities Reel",
    headline: "SAP UI5/Fiori, Salesforce CRM, and Data Sciences Built for Scale",
    subcopy: "Connecting enterprise platforms with real-time BI dashboards and forecasting",
    ctaText: "Explore All Services",
    ctaTo: "/services",
    image: engineeringReelVideo,
    alt: "SSGI Analytics capabilities animated video slide",
  },
  {
    type: "video",
    badge: "AI & Cloud Reel",
    headline: "Resilient Hybrid Cloud, Kubernetes & AI Workflow Automation",
    subcopy: "High-availability microservices, zero-trust RBAC, and automated CI/CD releases",
    ctaText: "Explore Cloud & AI",
    ctaTo: "/services/artificial-intelligence",
    image: cloudAiReelVideo,
    alt: "SSGI Analytics hybrid cloud and AI automation video reel",
  },
  {
    type: "video",
    badge: "IoT & Telemetry Reel",
    headline: "Connected IoT Telemetry & Predictive Machine Learning at Scale",
    subcopy: "Live sensor streams, anomaly detection, and predictive maintenance dashboards",
    ctaText: "Explore IoT Platforms",
    ctaTo: "/services/iot",
    image: iotDataReelVideo,
    alt: "SSGI Analytics IoT telemetry and machine learning video reel",
  },
  {
    type: "image",
    headline: "Turn Scattered Data Into Predictive Dashboards and Clear Decisions",
    subcopy: "Automated ETL pipelines, data governance, and executive PowerBI & Tableau views",
    ctaText: "Explore Data Sciences",
    ctaTo: "/services/data-sciences",
    image: aboutBanner,
    alt: "Enterprise data network and analytics",
  },
];

const TRUST_PILLARS = [
  {
    icon: <FiCode />,
    title: "Full Code & Architecture Ownership",
    desc: "Clean, versioned repositories, Functional Design Documents, and runbooks delivered directly to your team—zero vendor lock-in.",
  },
  {
    icon: <FiClock />,
    title: "Milestone-First Transparency",
    desc: "Every engagement begins with clear scope, measurable KPIs, and sprint checkpoints so delivery stays predictable.",
  },
  {
    icon: <FiLock />,
    title: "Security & Privacy by Design",
    desc: "Strict RBAC permissions, server-side Pydantic validation, encrypted transit, and isolated storage built into every system.",
  },
  {
    icon: <FiCheckCircle />,
    title: "Direct Senior Engineers & SLAs",
    desc: "Collaborate directly with the specialists designing your AI, cloud, SAP, or Salesforce systems—plus structured post-launch support.",
  },
];

export default function Home() {
  return (
    <div className="home-page">
      {/* HERO SLIDER (Photos + Looping Company Slideshow Videos) */}
      <section className="hero-slider">
        <Swiper
          modules={[Autoplay, EffectFade, Pagination]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={850}
          autoplay={{ delay: 4600, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop={true}
          className="mySwiper"
        >
          {HERO_SLIDES.map((slide, idx) => (
            <SwiperSlide key={idx}>
              <div className="slide">
                <div className="slide-media-frame">
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    className={`slide-bg-media ${
                      slide.type === "image" ? "ken-burns" : "video-motion"
                    }`}
                    onError={applyFallbackImage}
                  />
                </div>
                <div className="slide-overlay">
                  <div className="slide-content">
                    {slide.type === "video" && (
                      <span className="slide-video-badge">
                        <FiFilm aria-hidden="true" /> {slide.badge}
                      </span>
                    )}
                    <h1>{slide.headline}</h1>
                    {slide.subcopy && <p className="slide-subcopy">{slide.subcopy}</p>}
                    <Link to={slide.ctaTo} className="hero-btn">
                      {slide.ctaText}
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* OUR SERVICES */}
      <section className="services-section">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Seven specialized engineering practices designed around measurable business outcomes
          </p>

          <div className="service-grid">
            <Link
              to="/services/artificial-intelligence"
              className="service-card-dark service-card-link-box"
            >
              <div className="service-icon">
                <img src={robotImg} alt="Robotic Process Automation" />
              </div>
              <h3>Robotic Process Automation (RPA)</h3>
              <p>
                Automate end-to-end business workflows to eliminate manual data entry errors, improve compliance, and accelerate turnaround time.
              </p>
              <span className="service-card-more">Explore AI &amp; Automation →</span>
            </Link>

            <Link
              to="/services/machine-learning"
              className="service-card-dark service-card-link-box"
            >
              <div className="service-icon">
                <img src={mlIcon} alt="Machine Learning" />
              </div>
              <h3>Machine Learning</h3>
              <p>
                Forecast demand, detect fraud early, and deploy explainable predictive models backed by automated MLOps monitoring.
              </p>
              <span className="service-card-more">Explore Machine Learning →</span>
            </Link>

            <Link
              to="/services/cloud-computing"
              className="service-card-dark service-card-link-box"
            >
              <div className="service-icon">
                <img src={ccIcon} alt="Cloud Computing" />
              </div>
              <h3>Cloud Computing</h3>
              <p>
                Migrate safely to hybrid or public clouds with Kubernetes orchestration, automated CI/CD, and controlled monthly spend.
              </p>
              <span className="service-card-more">Explore Cloud Computing →</span>
            </Link>
          </div>

          <Link to="/services" className="view-services-btn">
            View All Services
          </Link>

          <div className="home-service-pills">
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
          <h2 className="section-title">Why Organizations Trust SSGI Analytics</h2>
          <p className="section-subtitle">
            Built on clear accountability, clean engineering, and measurable operational results
          </p>

          <div className="trust-grid">
            {TRUST_PILLARS.map((item) => (
              <div className="trust-card" key={item.title}>
                <div className="trust-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TALK TO AN EXPERT */}
      <section className="expert-section">
        <div className="container expert-box">
          <div>
            <h2>Talk to an Engineering Specialist</h2>
            <p>
              Share your business bottleneck or modernization goal—our team will map a practical, transparent roadmap.
            </p>
          </div>
          <Link to="/contact#send-message" className="expert-btn">
            Send Us a Message
          </Link>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-home">
        <div className="container about-grid">
          <div className="about-text">
            <h3>About SSGI Analytics</h3>
            <p>
              Headquartered in Whitefield, Bengaluru, SSGI Analytics brings together AI engineers, cloud architects, and enterprise consultants focused on turning complex workflows into reliable software.
            </p>
            <p>
              We work closely with teams across Banking &amp; Finance, Healthcare, Telecom, E-Commerce, Travel, and Manufacturing—balancing engineering speed with security and long-term maintainability.
            </p>

            <Link to="/about" className="read-more-btn">
              Read More
            </Link>
          </div>

          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&fm=webp&q=70"
              alt="SSGI Analytics engineering team"
              loading="lazy"
              onError={applyFallbackImage}
            />
          </div>
        </div>
      </section>

      {/* CREATED WITH SCIENCE */}
      <section className="science-section">
        <div className="container">
          <h2 className="section-title">Created with Science, Built for Business</h2>
          <p className="section-subtitle">Practical intelligence designed for daily enterprise teams.</p>

          <div className="science-grid">
            <div className="science-card">
              <img
                src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&fm=webp&q=75"
                alt="Fractal Science"
                loading="lazy"
                onError={applyFallbackImage}
              />
              <h3>Powered by Fractal Science</h3>
              <p>
                Strong predictive accuracy delivered with disciplined modeling even when historical datasets are compact.
              </p>
            </div>

            <div className="science-card">
              <img
                src="https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=800&fm=webp&q=75"
                alt="Process Automation"
                loading="lazy"
                onError={applyFallbackImage}
              />
              <h3>Process, Not Task Automation</h3>
              <p>
                We connect complete end-to-end operational workflows rather than fragile isolated scripts.
              </p>
            </div>

            <div className="science-card">
              <img
                src="https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=800&fm=webp&q=75"
                alt="Built for Business Users"
                loading="lazy"
                onError={applyFallbackImage}
              />
              <h3>Built for Business Users</h3>
              <p>
                Clear interfaces, dependable permissions, and smooth onboarding so teams adopt systems right away.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE REVIEWS & FEEDBACK */}
      <ReviewsSection />
    </div>
  );
}
