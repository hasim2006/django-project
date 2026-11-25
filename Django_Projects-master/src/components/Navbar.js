import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "./Navbar.css";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FiChevronDown, FiMenu, FiX } from "react-icons/fi";
import { SITE_INFO } from "../config/siteConfig";

const SERVICE_MENU_ITEMS = [
  { label: "All Services", to: "/services" },
  { label: "SAP Services", to: "/services/sap-services" },
  { label: "Salesforce", to: "/services/salesforce" },
  { label: "Data Sciences", to: "/services/data-sciences" },
  { label: "Internet of Things", to: "/services/iot" },
  { label: "Cloud Computing", to: "/services/cloud-computing" },
  { label: "Artificial Intelligence", to: "/services/artificial-intelligence" },
  { label: "Machine Learning", to: "/services/machine-learning" },
];

export default function Navbar() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMobileMenuOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMenus = () => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  };

  const isServicesActive = pathname.startsWith("/services");

  return (
    <nav className="nav" ref={navRef}>
      <Link to="/" className="logo-link" onClick={closeMenus}>
        <h2 className="logo">{SITE_INFO.companyName}</h2>
      </Link>

      <div className={`links ${mobileMenuOpen ? "open" : ""}`}>
        <NavLink
          className={({ isActive }) => `link ${isActive ? "active" : ""}`}
          to="/about"
          onClick={closeMenus}
        >
          About
        </NavLink>

        <div
          className={`dropdown ${servicesOpen ? "open" : ""}`}
          ref={dropdownRef}
          onMouseEnter={() => {
            if (window.innerWidth > 960) setServicesOpen(true);
          }}
          onMouseLeave={() => {
            if (window.innerWidth > 960) setServicesOpen(false);
          }}
        >
          <button
            type="button"
            className={`link dropdown-title ${isServicesActive ? "active" : ""}`}
            aria-expanded={servicesOpen}
            aria-haspopup="true"
            onClick={() => setServicesOpen((prev) => !prev)}
          >
            Services <FiChevronDown className="nav-chevron" aria-hidden="true" />
          </button>

          <div className="dropdown-menu">
            {SERVICE_MENU_ITEMS.map((item) => (
              <Link
                key={item.to}
                className="dropdown-item"
                to={item.to}
                onClick={closeMenus}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <NavLink
          className={({ isActive }) => `link ${isActive ? "active" : ""}`}
          to="/domains"
          onClick={closeMenus}
        >
          Domains
        </NavLink>
        <NavLink
          className={({ isActive }) => `link ${isActive ? "active" : ""}`}
          to="/careers"
          onClick={closeMenus}
        >
          Careers
        </NavLink>
        <NavLink
          className={({ isActive }) => `link ${isActive ? "active" : ""}`}
          to="/contact"
          onClick={closeMenus}
        >
          Contact
        </NavLink>
        <NavLink
          className={({ isActive }) => `link nav-portal-link ${isActive ? "active" : ""}`}
          to="/portal"
          onClick={closeMenus}
        >
          Portal
        </NavLink>
      </div>

      <div className="nav-right-controls">
        <div className="social-icons">
          <a
            href={SITE_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="SSGI Analytics on Facebook"
            title="Visit us on Facebook"
          >
            <FaFacebookF />
          </a>

          <a
            href={SITE_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="SSGI Analytics on LinkedIn"
            title="Connect on LinkedIn"
          >
            <FaLinkedinIn />
          </a>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </nav>
  );
}
