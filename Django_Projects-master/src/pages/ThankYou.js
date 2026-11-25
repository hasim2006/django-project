import { Link } from "react-router-dom";
import { FiCheckCircle } from "react-icons/fi";
import "./ThankYou.css";

export default function ThankYou() {
  return (
    <div className="thankyou-page">
      <div className="thankyou-box">
        <div className="thankyou-icon" aria-hidden="true">
          <FiCheckCircle />
        </div>
        <h1>Thank You!</h1>
        <p>Your application has been submitted and saved securely.</p>
        <p>Our hiring team will review your resume and reach out soon.</p>

        <div className="thankyou-actions">
          <Link className="btn" to="/">Go to Home</Link>
          <Link className="btn outline" to="/careers">Back to Careers</Link>
        </div>
      </div>
    </div>
  );
}
