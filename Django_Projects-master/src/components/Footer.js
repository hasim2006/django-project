import { Link } from "react-router-dom";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { SITE_INFO } from "../config/siteConfig";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <h3>{SITE_INFO.companyName}</h3>
          <p>{SITE_INFO.officeAddress}</p>
          <p>
            Helpline:{" "}
            <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneDisplay}</a> ·{" "}
            <a href={SITE_INFO.emailHref}>{SITE_INFO.email}</a>
          </p>
        </div>

        <div className="footer-links">
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/domains">Domains</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/contact#send-message">Contact</Link>
          <Link to="/portal">Portal</Link>
        </div>

        <div className="footer-social">
          <a
            href={SITE_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="SSGI Analytics on Facebook"
            className="footer-social-btn"
          >
            <FaFacebookF />
          </a>
          <a
            href={SITE_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="SSGI Analytics on LinkedIn"
            className="footer-social-btn"
          >
            <FaLinkedinIn />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© All Rights Reserved {SITE_INFO.companyName} {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
