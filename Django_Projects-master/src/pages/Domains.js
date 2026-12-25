import { Link } from "react-router-dom";
import domainsBannerImg from "../images/about-banner.jpg";
import heroIotImg from "../images/slides/hero-iot-telemetry.jpg";
import heroEnterpriseImg from "../images/slides/hero-enterprise-core.jpg";
import { applyFallbackImage } from "../utils/imageFallback";
import { useScrollReveal } from "../utils/useScrollReveal";
import "./Domains.css";

const DOMAINS = [
  {
    title: "Banking & Finance",
    desc: "Secure core banking integrations, fraud anomaly detection, and regulatory reporting pipelines.",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=85",
    alt: "Financial data analytics and banking dashboards",
  },
  {
    title: "Healthcare",
    desc: "HIPAA-conscious data platforms, patient workflow automation, and hospital operations insights.",
    image:
      "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=1200&q=85",
    alt: "Healthcare digital diagnostics and hospital technology",
  },
  {
    title: "E-Commerce",
    desc: "High-traffic online storefronts, payment workflows, demand forecasting, and recommendation engines.",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=85",
    alt: "E-commerce digital commerce architecture and recommendations",
  },
  {
    title: "Education",
    desc: "Learning management portals, student analytics, and automated enrollment workflows.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85",
    alt: "Collaborative digital education and learning platform",
  },
  {
    title: "Travel & Tourism",
    desc: "Booking engines, OTA API integrations, occupancy forecasting, and automated itinerary support.",
    image:
      "https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?auto=format&fit=crop&w=1200&q=85",
    alt: "Global aviation and travel booking infrastructure",
  },
  {
    title: "Manufacturing",
    desc: "Industrial IoT telemetry, predictive machine maintenance, and SAP supply-chain optimization.",
    image: heroIotImg,
    alt: "Automated smart manufacturing precision robotics",
  },
  {
    title: "Telecom",
    desc: "Operations support systems, tower telemetry monitoring, churn prediction, and SAP NetWeaver portals.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85",
    alt: "Telecom network monoliths and enterprise connectivity",
  },
  {
    title: "IT & Software",
    desc: "Cloud-native architecture, Kubernetes orchestration, CI/CD automation, and API security hardening.",
    image: heroEnterpriseImg,
    alt: "Software engineering and cloud architecture",
  },
];

export default function Domains() {
  useScrollReveal([]);
  return (
    <div className="domains-page">
      {/* Banner */}
      <section className="domains-banner">
        <div
          className="domains-banner-bg"
          style={{ backgroundImage: `url(${domainsBannerImg})` }}
          aria-hidden="true"
        />
        <div className="domains-banner-overlay hero-blur-enter">
          <h1>Industry Domains</h1>
          <p>
            Domain-grounded technology solutions tailored to real regulatory,
            operational, and scale requirements
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="domains-intro container">
        <span className="domains-eyebrow">{"// "}Sector Expertise</span>
        <h2>Our Expertise Across Core Industries</h2>
        <p>
          At <strong>SSGI Analytics</strong>, we adapt engineering architecture to the realities of each industry—combining data governance, ERP/CRM integration, and cloud resilience across eight core sectors.
        </p>
      </section>

      {/* Domain Cards with Cohesive Dark Visuals */}
      <section className="domains-grid-section">
        <div className="container">
          <div className="domains-grid">
            {DOMAINS.map((domain, idx) => (
              <article
                key={domain.title}
                className={`domain-card reveal-blur reveal-delay-${(idx % 4) + 1}`}
              >
                <div className="domain-media">
                  <img
                    src={domain.image}
                    alt={domain.alt}
                    loading="lazy"
                    onError={applyFallbackImage}
                  />
                </div>
                <div className="domain-body">
                  <h3>{domain.title}</h3>
                  <p>{domain.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="domains-cta">
        <div className="container">
          <h2>Building Something Specific to Your Industry?</h2>
          <p>
            Share your compliance, integration, or automation requirements with our specialists.
          </p>
          <Link className="cta-btn" to="/contact#send-message">
            Send Us a Message
          </Link>
        </div>
      </section>
    </div>
  );
}
