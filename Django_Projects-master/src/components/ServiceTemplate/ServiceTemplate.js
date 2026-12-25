import { useState } from "react";
import { Link } from "react-router-dom";
import { FiCheck } from "react-icons/fi";
import { useScrollReveal } from "../../utils/useScrollReveal";
import "./ServiceTemplate.css";

const allServiceLinks = [
  { label: "SAP Services", to: "/services/sap-services" },
  { label: "Salesforce", to: "/services/salesforce" },
  { label: "Data Sciences", to: "/services/data-sciences" },
  { label: "Internet of Things (IoT)", to: "/services/iot" },
  { label: "Cloud Computing", to: "/services/cloud-computing" },
  { label: "Artificial Intelligence", to: "/services/artificial-intelligence" },
  { label: "Machine Learning", to: "/services/machine-learning" },
];

const DEFAULT_PHASE_DETAILS = [
  {
    activities: [
      "Stakeholder interviews to map bottlenecks, compliance constraints, and current workflows.",
      "Audit existing databases, APIs, user permissions, and latency/throughput targets.",
    ],
    deliverables: "Scope Definition, KPI Baseline, and Functional Design Document (FDD)",
    checkpoint: "Client sign-off on target outcomes, milestones, and acceptance criteria.",
  },
  {
    activities: [
      "Design clean data schemas, indexed queries, caching layers, and API contracts.",
      "Establish role-based access rules, secret isolation, and failover architecture.",
    ],
    deliverables: "System Architecture Diagram, Data Model Spec, and Security Checklist",
    checkpoint: "Technical architecture walkthrough and approval before sprint execution.",
  },
  {
    activities: [
      "Iterative engineering sprints with automated unit, integration, and security smoke tests.",
      "Weekly staging previews so your business users verify real screens early.",
    ],
    deliverables: "Tested Codebase, CI/CD Pipelines, API Docs, and Staging Preview",
    checkpoint: "End-to-end User Acceptance Testing (UAT) sign-off by business owners.",
  },
  {
    activities: [
      "Zero-downtime production rollout backed by `/healthz` and `/ready` readiness checks.",
      "Knowledge handover, team training, and structured hypercare monitoring.",
    ],
    deliverables: "Production Release, Monitoring Alerts, Runbooks, and SLA Support",
    checkpoint: "Post-launch stability review and ongoing optimization cadence.",
  },
];

export default function ServiceTemplate({
  slug,
  title,
  subtitle,
  bannerImage,
  introTitle,
  introText,
  customerOutcomes,
  offeringsTitle,
  offeringsSubtitle,
  offerings,
  whyTitle,
  whyPoints,
  ctaTitle,
  ctaText,
  processTitle,
  processSteps,
}) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  useScrollReveal([slug]);
  const activeStep = processSteps[activeStepIdx] || processSteps[0];
  const activeDetail =
    (activeStep && activeStep.details) ||
    DEFAULT_PHASE_DETAILS[activeStepIdx] ||
    DEFAULT_PHASE_DETAILS[0];

  return (
    <div className="service-template-page">
      {/* Banner */}
      <section className="st-banner">
        <div
          className="st-banner-bg"
          style={{ backgroundImage: `url(${bannerImage})` }}
          aria-hidden="true"
        />
        <div className="st-banner-overlay hero-blur-enter">
          <Link to="/services" className="st-breadcrumb">
            ← All Services
          </Link>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
      </section>

      {/* Intro */}
      <section className="st-intro container">
        <h2>{introTitle}</h2>
        <p>{introText}</p>
      </section>

      {/* Customer Outcomes */}
      {customerOutcomes && customerOutcomes.length > 0 && (
        <section className="st-outcomes container">
          <h3 className="st-outcomes-heading">
            What This Delivers For Your Business
          </h3>
          <div className="st-outcomes-grid">
            {customerOutcomes.map((item, i) => (
              <div key={i} className="st-outcome-card">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Offerings */}
      <section className="st-offerings">
        <div className="container">
          <h2 className="st-section-title">{offeringsTitle}</h2>
          <p className="st-section-subtitle">{offeringsSubtitle}</p>

          <div className="st-grid">
            {offerings.map((item, i) =>
              slug && item.slug ? (
                <Link
                  key={item.slug}
                  to={`/services/${slug}/${item.slug}`}
                  className="st-card st-card-link"
                >
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                  <span className="st-card-more">View details &amp; visual →</span>
                </Link>
              ) : (
                <div key={i} className="st-card">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Why Choose + CTA */}
      <section className="st-why container">
        <div className="st-why-box">
          <div>
            <h2>{whyTitle}</h2>
            <ul>
              {whyPoints.map((p, i) => (
                <li key={i}>
                  <span className="st-check-badge" aria-hidden="true">
                    <FiCheck />
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="st-cta">
            <h3>{ctaTitle}</h3>
            <p>{ctaText}</p>
            <Link to="/contact#send-message" className="st-btn">
              Send Us a Message
            </Link>
          </div>
        </div>
      </section>

      {/* Inline Interactive Delivery Process (details right underneath on same page) */}
      <section className="st-process">
        <div className="container">
          <h2 className="st-section-title">{processTitle}</h2>
          <p className="st-section-subtitle">
            Select any phase below to inspect activities, deliverables, and sign-off milestones directly underneath
          </p>

          <div className="st-process-grid" role="tablist" aria-label={processTitle}>
            {processSteps.map((step, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={activeStepIdx === i}
                className={`st-process-card ${activeStepIdx === i ? "active" : ""}`}
                onClick={() => setActiveStepIdx(i)}
              >
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
                <span className="st-process-cue">
                  {activeStepIdx === i ? "Showing details below" : "View phase details ↓"}
                </span>
              </button>
            ))}
          </div>

          {activeStep && (
            <div className="st-process-detail" role="tabpanel">
              <div className="st-process-detail-header">
                <span className="st-phase-badge">Phase Breakdown</span>
                <h3>{activeStep.title}</h3>
                <p>{activeStep.desc}</p>
              </div>

              <div className="st-process-detail-grid">
                <div className="st-phase-block">
                  <h4>Key Activities</h4>
                  <ul>
                    {activeDetail.activities.map((act, idx) => (
                      <li key={idx}>
                        <FiCheck aria-hidden="true" /> <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="st-phase-block">
                  <h4>What You Receive</h4>
                  <p>{activeDetail.deliverables}</p>
                  <h4 className="st-phase-subheading">Client Approval Gate</h4>
                  <p>{activeDetail.checkpoint}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Explore Other Services */}
      <section className="st-other-services">
        <div className="container">
          <h3>Explore Other Service Fields</h3>
          <div className="st-service-pills">
            {allServiceLinks.map((item) => (
              <Link key={item.to} to={item.to} className="st-service-pill">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
