import { useState } from "react";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FiMail, FiMapPin, FiMessageSquare, FiPhone } from "react-icons/fi";
import { SITE_INFO } from "../config/siteConfig";
import { isValidEmail, isValidPhone, submitStaticInquiry } from "../utils/staticForms";
import contactBanner from "../images/contact-banner.jpg";
import "./Contact.css";

const SERVICE_OPTIONS = [
  "General Inquiry",
  "SAP Services",
  "Salesforce",
  "Data Sciences",
  "Internet of Things (IoT)",
  "Cloud Computing",
  "Artificial Intelligence",
  "Machine Learning",
  "Careers / Partnership",
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceInterest: "General Inquiry",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    if (status.text) setStatus({ type: "", text: "" });
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    if (formData.name.trim().length < 2) {
      return "Please enter your name (at least 2 characters).";
    }
    if (!isValidEmail(formData.email)) {
      return "Please enter a valid email address.";
    }
    if (!isValidPhone(formData.phone.trim())) {
      return "Please enter a valid phone number (7–15 digits).";
    }
    if (formData.message.trim().length < 5) {
      return "Please enter a message (at least 5 characters).";
    }
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationError = validateForm();
    if (validationError) {
      setStatus({ type: "error", text: validationError });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "", text: "" });

    const cleanSubject = formData.subject.trim();
    const effectiveSubject = cleanSubject
      ? `[${formData.serviceInterest}] ${cleanSubject}`
      : formData.serviceInterest;

    try {
      const result = await submitStaticInquiry({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: effectiveSubject,
        message: formData.message,
      });

      if (result.deliveredBy === "mailto") {
        setStatus({
          type: "success",
          text: "Your inquiry is ready! Click 'Open Email App' below to send it directly to our team.",
          mailtoHref: result.mailtoHref,
        });
      } else {
        setStatus({
          type: "success",
          text: "Message sent successfully! Our team will respond within 1 business day.",
        });
      }
      setFormData({
        name: "",
        email: "",
        phone: "",
        serviceInterest: "General Inquiry",
        subject: "",
        message: "",
      });
    } catch (err) {
      setStatus({
        type: "error",
        text:
          err.response?.data?.message ||
          err.message ||
          "Unable to send message right now. Please email info@ssgianalytics.com or call our helpline.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const openSupportChatbot = () => {
    window.dispatchEvent(new CustomEvent("open-ssgi-chatbot"));
  };

  return (
    <div className="contact-page">
      {/* Custom Architectural Banner */}
      <section className="contact-banner">
        <div
          className="contact-banner-bg"
          style={{ backgroundImage: `url(${contactBanner})` }}
          aria-hidden="true"
        />
        <div className="contact-banner-overlay hero-blur-enter">
          <h1>Contact SSGI Analytics</h1>
          <p>
            Talk with our engineering specialists, call our customer helpline, or
            send us a message directly below.
          </p>
        </div>
      </section>

      {/* Send Us a Message + Helpline Section */}
      <section className="leave-message container" id="send-message">
        <div className="message-left">
          <span className="contact-eyebrow">Direct Communication</span>
          <h2>Send Us a Message</h2>
          <p className="subtext">
            Tell us about your project, SAP/Salesforce workflow, cloud migration,
            or analytics goal. We respond within one business day.
          </p>

          <div className="contact-mini">
            <h4>Customer Helpline &amp; Desk</h4>
            <p>
              <a href={SITE_INFO.phoneHref}>
                <FiPhone aria-hidden="true" /> {SITE_INFO.phoneDisplay}
              </a>
            </p>
            <p>
              <a href={SITE_INFO.emailHref}>
                <FiMail aria-hidden="true" /> {SITE_INFO.email}
              </a>
            </p>
            <p className="contact-hours-note">Hours: {SITE_INFO.supportHours}</p>
          </div>

          <div className="contact-faq-box">
            <h4>What Happens Next</h4>
            <ul>
              <li>1. A senior engineer reviews your inquiry directly.</li>
              <li>2. We schedule a focused 20-minute scoping call.</li>
              <li>3. You receive clear milestones, timeline, and architecture notes.</li>
            </ul>
            <button
              type="button"
              className="contact-chat-trigger"
              onClick={openSupportChatbot}
            >
              <FiMessageSquare aria-hidden="true" /> Open Live Help Chatbot
            </button>
          </div>
        </div>

        <div className="message-right">
          <div className="message-form-header">
            <h2>Project &amp; Support Inquiry</h2>
            <p>Validated inquiries delivered straight to our engineering desk.</p>
          </div>

          <form onSubmit={handleSubmit} className="contact-form" noValidate>
            {status.text && (
              <div
                className={
                  status.type === "success" ? "contact-success" : "contact-error"
                }
                role={status.type === "success" ? "status" : "alert"}
              >
                <span>{status.text}</span>
                {status.mailtoHref && (
                  <a href={status.mailtoHref} className="contact-mailto-btn">
                    <FiMail aria-hidden="true" /> Open Email App
                  </a>
                )}
              </div>
            )}

            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-name">Full Name *</label>
                <input
                  id="contact-name"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  maxLength={100}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Work Email *</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  maxLength={150}
                  required
                />
              </div>
            </div>

            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-phone">Phone Number *</label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  maxLength={25}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-service">Service / Area</label>
                <select
                  id="contact-service"
                  name="serviceInterest"
                  value={formData.serviceInterest}
                  onChange={handleChange}
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                maxLength={150}
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Project Details / Message *</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
                maxLength={2000}
                required
              />
            </div>

            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </section>

      {/* Office Info & Direct Channels (Google Maps removed per design spec) */}
      <section className="contact-location-band">
        <div className="container">
          <div className="contact-cards">
            <div className="contact-card">
              <span className="contact-card-badge">{"// "}Head Office</span>
              <h3>{SITE_INFO.officeTitle}</h3>
              <p>
                <FiMapPin aria-hidden="true" /> {SITE_INFO.officeAddress}
              </p>
              <p className="contact-office-meta">
                Support Window: {SITE_INFO.supportHours}
              </p>
            </div>

            <div className="contact-card">
              <span className="contact-card-badge">{"// "}Connect &amp; Social</span>
              <h3>Email &amp; Social Profiles</h3>
              <p className="highlight">
                <a href={SITE_INFO.emailHref} className="contact-inline-link">
                  {SITE_INFO.email}
                </a>
              </p>
              <p>Connect with SSGI Analytics for updates and consulting inquiries.</p>
              <div className="contact-social-row">
                <a
                  href={SITE_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-btn"
                  aria-label="SSGI Analytics on Facebook"
                >
                  <FaFacebookF /> Facebook
                </a>
                <a
                  href={SITE_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-btn"
                  aria-label="SSGI Analytics on LinkedIn"
                >
                  <FaLinkedinIn /> LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
