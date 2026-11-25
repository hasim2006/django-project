import { Link } from "react-router-dom";
import { applyFallbackImage } from "../utils/imageFallback";
import "./Domains.css";

const DOMAINS = [
  {
    title: "Banking & Finance",
    desc: "Secure core banking integrations, fraud anomaly detection, and regulatory reporting pipelines.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&fm=webp&q=75",
    alt: "Financial data analytics and banking dashboards",
  },
  {
    title: "Healthcare",
    desc: "HIPAA-conscious data platforms, patient workflow automation, and hospital operations insights.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&fm=webp&q=75",
    alt: "Healthcare digital diagnostics and hospital technology",
  },
  {
    title: "E-Commerce",
    desc: "High-traffic online storefronts, payment workflows, demand forecasting, and recommendation engines.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&fm=webp&q=75",
    alt: "E-commerce digital payments and analytics",
  },
  {
    title: "Education",
    desc: "Learning management portals, student analytics, and automated enrollment workflows.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&fm=webp&q=75",
    alt: "Collaborative digital education and learning platform",
  },
  {
    title: "Travel & Tourism",
    desc: "Booking engines, OTA API integrations, occupancy forecasting, and automated itinerary support.",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&fm=webp&q=75",
    alt: "Global aviation and travel booking infrastructure",
  },
  {
    title: "Manufacturing",
    desc: "Industrial IoT telemetry, predictive machine maintenance, and SAP supply-chain optimization.",
    image:
      "https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=900&fm=webp&q=75",
    alt: "Automated smart manufacturing engineering",
  },
  {
    title: "Telecom",
    desc: "Operations support systems, tower telemetry monitoring, churn prediction, and SAP NetWeaver portals.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&fm=webp&q=75",
    alt: "Telecom network infrastructure and connectivity",
  },
  {
    title: "IT & Software",
    desc: "Cloud-native architecture, Kubernetes orchestration, CI/CD automation, and API security hardening.",
    image:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=900&fm=webp&q=75",
    alt: "Software engineering and cloud architecture",
  },
];

export default function Domains() {
  return (
    <div className="domains-page">
      {/* Banner */}
      <section className="domains-banner">
        <div className="domains-banner-overlay">
          <h1>Industry Domains</h1>
          <p>
            Domain-grounded technology solutions tailored to real regulatory,
            operational, and scale requirements
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="domains-intro container">
        <span className="domains-eyebrow">Sector Expertise</span>
        <h2>Our Expertise Across Core Industries</h2>
        <p>
          At <strong>SSGI Analytics</strong>, we adapt engineering architecture to the realities of each industry—combining data governance, ERP/CRM integration, and cloud resilience across eight core sectors.
        </p>
      </section>

      {/* Domain Cards with Real Photography */}
      <section className="domains-grid-section">
        <div className="container">
          <div className="domains-grid">
            {DOMAINS.map((domain) => (
              <article key={domain.title} className="domain-card">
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
