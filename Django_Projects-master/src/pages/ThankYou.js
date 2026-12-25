import { Link, useLocation } from "react-router-dom";
import { FiCheckCircle, FiMail } from "react-icons/fi";
import "./ThankYou.css";

export default function ThankYou() {
  const { state } = useLocation();
  const applicantName = state?.applicantName || "";
  const jobTitle = state?.jobTitle || "";
  const mailtoHref = state?.mailtoHref || "";
  const resumeName = state?.resumeName || "";

  return (
    <div className="thankyou-page">
      <div className="thankyou-box">
        <div className="thankyou-icon" aria-hidden="true">
          <FiCheckCircle />
        </div>
        <h1>Thank You!</h1>
        <p>
          {applicantName
            ? `${applicantName}, your application${jobTitle ? ` for ${jobTitle}` : ""} has been received.`
            : "Your application details have been recorded successfully."}
        </p>
        <p>
          {mailtoHref
            ? `If you want to send your PDF resume (${resumeName || "resume.pdf"}) directly to our hiring inbox, click below.`
            : "Our hiring team will review your resume and reach out soon."}
        </p>

        <div className="thankyou-actions">
          {mailtoHref && (
            <a className="btn" href={mailtoHref}>
              <FiMail aria-hidden="true" /> Send Resume PDF via Email
            </a>
          )}
          <Link className="btn" to="/">Go to Home</Link>
          <Link className="btn outline" to="/careers">Back to Careers</Link>
        </div>
      </div>
    </div>
  );
}
