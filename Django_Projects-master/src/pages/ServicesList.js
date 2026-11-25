import "./ServicesList.css";
import { Link } from "react-router-dom";
import { applyFallbackImage } from "../utils/imageFallback";

export default function ServicesList() {
  const services = [
    {
      title: "SAP Services",
      desc: "Modernize ERP operations with SAP consulting, SAP UI5/Fiori apps, NetWeaver, and seamless integrations.",
      path: "/services/sap-services",
      img: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&fm=webp&q=65",
    },
    {
      title: "Salesforce",
      desc: "Accelerate sales and support with Sales, Service & Experience Cloud customization, Apex, LWC, and CRM integration.",
      path: "/services/salesforce",
      img: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1400&fm=webp&q=65",
    },
    {
      title: "Data Sciences",
      desc: "Turn raw data into executive BI dashboards, automated ETL pipelines, and reliable predictive intelligence.",
      path: "/services/data-sciences",
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&fm=webp&q=65",
    },
    {
      title: "Internet of Things (IoT)",
      desc: "Monitor assets live with secure sensor connectivity, streaming telemetry, edge computing, and predictive maintenance.",
      path: "/services/iot",
      img: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&w=1400&fm=webp&q=65",
    },
    {
      title: "Cloud Computing",
      desc: "Achieve high uptime and controlled spend through AWS/Azure/GCP migration, Kubernetes, CI/CD, and cloud security.",
      path: "/services/cloud-computing",
      img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&fm=webp&q=65",
    },
    {
      title: "Artificial Intelligence",
      desc: "Eliminate manual bottlenecks with RPA process automation, smart assistants, document OCR, and vision.",
      path: "/services/artificial-intelligence",
      img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&fm=webp&q=65",
    },
    {
      title: "Machine Learning",
      desc: "Forecast demand, detect anomalies early, and personalize experiences using production ML and MLOps.",
      path: "/services/machine-learning",
      img: "https://images.unsplash.com/photo-1507149833265-60c372daea22?auto=format&fit=crop&w=1400&fm=webp&q=65",
    },
  ];

  return (
    <div className="services-list-page">
      {/* Banner */}
      <section className="services-banner">
        <div className="services-banner-overlay">
          <h1>Our Services</h1>
          <p>
            Select any specialized practice below to see business outcomes,
            capabilities, and our delivery approach
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-list-section container">
        <h2 className="section-title">All Services</h2>
        <p className="section-subtitle">
          Click any service field to explore full details
        </p>

        <div className="services-grid">
          {services.map((service) => (
            <Link to={service.path} className="service-box" key={service.path}>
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
