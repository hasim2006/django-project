import { useState } from "react";
import "./Careers.css";
import careersBannerImg from "../images/slides/hero-enterprise-core.jpg";
import ApplyModal from "./ApplyModal";
import { jobsData } from "../data/careersData";
import { useScrollReveal } from "../utils/useScrollReveal";

export default function Careers() {
  const [openJobIndex, setOpenJobIndex] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);
  useScrollReveal([]);

  const toggleJob = (index) => {
    setOpenJobIndex(openJobIndex === index ? null : index);
  };

  return (
    <div className="careers-page">
      {/* Banner */}
      <section className="careers-banner">
        <div
          className="careers-banner-bg"
          style={{ backgroundImage: `url(${careersBannerImg})` }}
          aria-hidden="true"
        />
        <div className="careers-banner-overlay hero-blur-enter">
          <h1>Careers at SSGI Analytics</h1>
          <p>
            Build production AI, cloud infrastructure, and enterprise ERP
            systems alongside engineers who value craft and ownership.
          </p>
        </div>
      </section>

      {/* Grounded Engineering Intro (Fixed Tagline) */}
      <section className="careers-intro container">
        <span className="careers-eyebrow">Engineering &amp; Consulting Roles</span>
        <h2>Solve Real Enterprise Engineering Problems</h2>
        <p>
          At <strong>SSGI Analytics</strong>, small senior-led teams design and
          ship production systems across SAP, Salesforce, Data Engineering, and
          Cloud Infrastructure—with clear technical ownership and zero
          unnecessary bureaucracy.
        </p>
        <p>
          Review open positions below and submit your resume directly in PDF
          format. Every application is stored securely and reviewed by our
          hiring leads.
        </p>
      </section>

      {/* Job List */}
      <section className="jobs-section container">
        {jobsData.map((job, index) => (
          <div className="job-card" key={job.code}>
            <button
              type="button"
              className="job-header"
              aria-expanded={openJobIndex === index}
              onClick={() => toggleJob(index)}
            >
              <h3>{job.title}</h3>
              <span className="toggle-btn" aria-hidden="true">
                {openJobIndex === index ? "−" : "+"}
              </span>
            </button>

            <div className="job-meta">
              <p><b>Designation:</b> {job.title}</p>
              <p><b>Job code:</b> {job.code}</p>
              <p><b>Experience:</b> {job.exp}</p>
              <p><b>Location:</b> {job.location}</p>
              {job.domain && <p><b>Domain:</b> {job.domain}</p>}
            </div>

            {openJobIndex === index && (
              <div className="job-description">
                <h4>Role Requirements</h4>
                <ul>
                  {job.description.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="apply-btn"
                  onClick={() => setSelectedJob(job)}
                >
                  Apply Now
                </button>
              </div>
            )}
          </div>
        ))}
      </section>

      {selectedJob && (
        <ApplyModal job={selectedJob} onClose={() => setSelectedJob(null)} />
      )}
    </div>
  );
}
