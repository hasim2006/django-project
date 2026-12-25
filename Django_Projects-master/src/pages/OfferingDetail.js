import { Link, Navigate, useParams } from "react-router-dom";
import { FiCheck, FiLayers } from "react-icons/fi";
import { servicesCatalog } from "../data/servicesCatalog";
import { applyFallbackImage } from "../utils/imageFallback";
import "./OfferingDetail.css";

export default function OfferingDetail() {
  const { serviceSlug, offeringSlug } = useParams();
  const service = servicesCatalog[serviceSlug];
  const offering = service
    ? service.offerings.find((item) => item.slug === offeringSlug)
    : null;

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  if (!offering) {
    return <Navigate to={`/services/${service.slug}`} replace />;
  }

  const otherOfferings = service.offerings.filter(
    (item) => item.slug !== offering.slug
  );

  return (
    <div className="offering-detail-page">
      {/* Banner */}
      <section className="od-banner">
        <div
          className="od-banner-bg"
          style={{ backgroundImage: `url(${offering.image || service.bannerImage})` }}
          aria-hidden="true"
        />
        <div className="od-banner-overlay hero-blur-enter">
          <div className="od-breadcrumb">
            <Link to="/services">All Services</Link>
            <span aria-hidden="true">/</span>
            <Link to={`/services/${service.slug}`}>{service.title}</Link>
            <span aria-hidden="true">/</span>
            <span>{offering.title}</span>
          </div>
          <h1>{offering.title}</h1>
          <p>{offering.desc}</p>
        </div>
      </section>

      {/* Main Text + Image Section */}
      <section className="od-overview container">
        <div className="od-overview-grid">
          <div className="od-overview-text">
            <span className="od-eyebrow">{service.title} Offering</span>
            <h2>How {offering.title} Helps Your Business</h2>
            {offering.overview.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            <div className="od-value-box">
              <h3>Business Impact for Your Team</h3>
              <ul>
                {offering.businessValue.map((point, idx) => (
                  <li key={idx}>
                    <span className="od-check" aria-hidden="true">
                      ✓
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="od-overview-media">
            <figure className="od-image-card">
              <img
                src={offering.image}
                alt={offering.imageAlt}
                onError={applyFallbackImage}
              />
              <figcaption>{offering.imageCaption}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Deliverables & Use Cases */}
      <section className="od-details-section">
        <div className="container od-details-grid">
          <div className="od-detail-card">
            <h3>What We Deliver</h3>
            <ul>
              {offering.deliverables.map((item, idx) => (
                <li key={idx}>
                  <FiCheck className="od-bullet-icon" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="od-detail-card">
            <h3>Real-World Use Cases</h3>
            <ul>
              {offering.useCases.map((item, idx) => (
                <li key={idx}>
                  <FiLayers className="od-bullet-icon" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="od-cta-section container">
        <div className="od-cta-box">
          <div>
            <h2>Interested in {offering.title}?</h2>
            <p>
              Talk with an SSGI Analytics specialist to see how{" "}
              {offering.title} fits your current workflows, timeline, and budget.
            </p>
          </div>
          <div className="od-cta-actions">
            <Link to="/contact#send-message" className="od-btn light">
              Send Us a Message
            </Link>
            <Link to={`/services/${service.slug}`} className="od-btn light-outline">
              ← Back to {service.title}
            </Link>
          </div>
        </div>
      </section>

      {/* Other Offerings in Same Service */}
      <section className="od-related">
        <div className="container">
          <h3>More {service.title} Offerings</h3>
          <div className="od-related-grid">
            {otherOfferings.map((item) => (
              <Link
                key={item.slug}
                to={`/services/${service.slug}/${item.slug}`}
                className="od-related-card"
              >
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
                <span className="od-related-link">View details →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
