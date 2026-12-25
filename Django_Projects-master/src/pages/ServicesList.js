import "./ServicesList.css";
import { Link } from "react-router-dom";
import { applyFallbackImage } from "../utils/imageFallback";
import { useScrollReveal } from "../utils/useScrollReveal";
import heroSapImg from "../images/slides/hero-sap-crm.jpg";
import heroIotImg from "../images/slides/hero-iot-telemetry.jpg";

export default function ServicesList() {
  useScrollReveal([]);
  const services = [
    {
      title: "SAP Services",
      desc: "Modernize ERP operations with SAP consulting, SAP UI5/Fiori apps, NetWeaver, and seamless integrations.",
      path: "/services/sap-services",
      img: heroSapImg,
    },
    {
      title: "Salesforce",
      desc: "Accelerate sales and support with Sales, Service & Experience Cloud customization, Apex, LWC, and CRM integration.",
      path: "/services/salesforce",
      img: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=85",
    },
    {
      title: "Data Sciences",
      desc: "Turn raw data into executive BI dashboards, automated ETL pipelines, and reliable predictive intelligence.",
      path: "/services/data-sciences",
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85",
    },
    {
      title: "Internet of Things (IoT)",
      desc: "Monitor assets live with secure sensor connectivity, streaming telemetry, edge computing, and predictive maintenance.",
      path: "/services/iot",
      img: heroIotImg,
    },
    {
      title: "Cloud Computing",
      desc: "Achieve high uptime and controlled spend through AWS/Azure/GCP migration, Kubernetes, CI/CD, and cloud security.",
      path: "/services/cloud-computing",
      img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85",
    },
    {
      title: "Artificial Intelligence",
      desc: "Eliminate manual bottlenecks with RPA process automation, smart assistants, document OCR, and vision.",
      path: "/services/artificial-intelligence",
      img: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1200&q=85",
    },
    {
      title: "Machine Learning",
      desc: "Forecast demand, detect anomalies early, and personalize experiences using production ML and MLOps.",
      path: "/services/machine-learning",
      img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=85",
    },
  ];

  return (
    <div className="services-list-page">
      {/* Banner */}
      <section className="services-banner">
        <div
          className="services-banner-bg"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85)",
          }}
          aria-hidden="true"
        />
        <div className="services-banner-overlay hero-blur-enter">
          <h1>Our Services</h1>
          <p>
            Select any specialized practice below to see business outcomes,
            capabilities, and our delivery approach
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-list-section container">
        <h2 className="section-title reveal-blur">All Services</h2>
        <p className="section-subtitle reveal-blur reveal-delay-1">
          Click any service field to explore full details
        </p>

        <div className="services-grid">
          {services.map((service, idx) => (
            <Link
              to={service.path}
              className={`service-box reveal-blur reveal-delay-${(idx % 4) + 1}`}
              key={service.path}
            >
              <img
                src={service.img}
                alt={service.title}
                loading="lazy"
                onError={applyFallbackImage}
              />
              <div className="service-box-content">
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <span className="service-box-cta">Learn more →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
