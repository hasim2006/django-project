import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiX } from "react-icons/fi";
import { isValidEmail, isValidPhone, submitStaticApplication } from "../utils/staticForms";
import "./ApplyModal.css";

const MAX_RESUME_SIZE_BYTES = 5 * 1024 * 1024;

function isPdfFile(file) {
  const lowerName = file.name ? file.name.toLowerCase() : "";
  return file.type === "application/pdf" || lowerName.endsWith(".pdf");
}

export default function ApplyModal({ job, onClose }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    job_title: job.title,
    job_code: job.code,
    full_name: "",
    email: "",
    phone: "",
    experience_years: "",
    current_location: "",
    message: "",
  });

  const [resumeFile, setResumeFile] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      job_title: job.title,
      job_code: job.code,
    }));
  }, [job.title, job.code]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && !isSubmitting) {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose, isSubmitting]);

  const handleChange = (e) => {
    if (errorMsg) setErrorMsg("");
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) {
      setResumeFile(null);
      return;
    }

    if (!isPdfFile(file)) {
      setResumeFile(null);
      e.target.value = "";
      setErrorMsg("Please upload a valid PDF resume (.pdf).");
      return;
    }

    if (file.size > MAX_RESUME_SIZE_BYTES) {
      setResumeFile(null);
      e.target.value = "";
      setErrorMsg("Resume file size must be 5 MB or less.");
      return;
    }

    setErrorMsg("");
    setResumeFile(file);
  };

  const validateForm = () => {
    if (formData.full_name.trim().length < 2) {
      return "Please enter your full name (at least 2 characters).";
    }
    if (!isValidEmail(formData.email)) {
      return "Please enter a valid email address.";
    }
    if (!isValidPhone(formData.phone.trim())) {
      return "Please enter a valid phone number (7–15 digits).";
    }
    if (formData.experience_years !== "") {
      const years = Number(formData.experience_years);
      if (Number.isNaN(years) || years < 0 || years > 60) {
        return "Experience must be a number between 0 and 60 years.";
      }
    }
    if (!resumeFile) {
      return "Please attach your resume in PDF format.";
    }
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationError = validateForm();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const result = await submitStaticApplication({
        jobTitle: formData.job_title,
        jobCode: formData.job_code,
        fullName: formData.full_name,
        email: formData.email,
        phone: formData.phone,
        experienceYears: formData.experience_years,
        currentLocation: formData.current_location,
        message: formData.message,
        resumeFile,
      });

      onClose();
      navigate("/thank-you", {
        state: {
          applicantName: formData.full_name.trim(),
          jobTitle: formData.job_title,
          deliveredBy: result.deliveredBy,
          mailtoHref: result.mailtoHref || "",
          resumeName: result.resumeName || "",
        },
      });
    } catch (err) {
      setErrorMsg(
        err.response?.data?.message ||
          err.message ||
          "Unable to submit application right now. Please try again or email info@ssgianalytics.com."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isSubmitting) {
          onClose();
        }
      }}
    >
      <div
        className="modal-box"
        role="dialog"
        aria-modal="true"
        aria-labelledby="apply-modal-title"
      >
        <div className="modal-header">
          <h2 id="apply-modal-title">Apply for {job.title}</h2>
          <button
            type="button"
            className="close-btn"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close application modal"
          >
            <FiX />
          </button>
        </div>

        <form className="apply-form" onSubmit={handleSubmit} noValidate>
          {errorMsg && (
            <div className="apply-error" role="alert">
              {errorMsg}
            </div>
          )}

          <input
            name="full_name"
            placeholder="Full Name"
            value={formData.full_name}
            onChange={handleChange}
            maxLength={100}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            maxLength={150}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            maxLength={25}
            required
          />

          <input
            type="number"
            min="0"
            max="60"
            step="0.5"
            name="experience_years"
            placeholder="Experience (Years)"
            value={formData.experience_years}
            onChange={handleChange}
          />

          <input
            name="current_location"
            placeholder="Current Location"
            value={formData.current_location}
            onChange={handleChange}
            maxLength={120}
          />

          <label className="resume-label" htmlFor="resume-upload">
            Upload Resume (PDF, max 5 MB):
          </label>
          <input
            id="resume-upload"
            type="file"
            accept="application/pdf,.pdf"
            onChange={handleFileChange}
            required
          />

          <textarea
            name="message"
            placeholder="Message"
            value={formData.message}
            onChange={handleChange}
            maxLength={1500}
          />

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit Application"}
          </button>
        </form>
      </div>
    </div>
  );
}
