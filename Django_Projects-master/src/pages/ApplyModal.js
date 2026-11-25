import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FiX } from "react-icons/fi";
import { API_BASE_URL, authHeaders, ensureCsrfToken } from "../config/api";
import "./ApplyModal.css";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_RESUME_SIZE_BYTES = 5 * 1024 * 1024;

function isValidPhone(phone) {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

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
    if (!EMAIL_REGEX.test(formData.email.trim())) {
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
      await ensureCsrfToken();
      const data = new FormData();
      data.append("job_title", formData.job_title);
      data.append("job_code", formData.job_code);
      data.append("full_name", formData.full_name.trim());
      data.append("email", formData.email.trim());
      data.append("phone", formData.phone.trim());
      if (formData.experience_years !== "") {
        data.append("experience_years", formData.experience_years.trim());
      }
      if (formData.current_location.trim()) {
        data.append("current_location", formData.current_location.trim());
      }
      if (formData.message.trim()) {
        data.append("message", formData.message.trim());
      }
      data.append("resume", resumeFile);

      await axios.post(`${API_BASE_URL}/api/apply/`, data, {
        withCredentials: true,
        headers: authHeaders(),
      });

      onClose();
      navigate("/thank-you");
    } catch (err) {
      if (err.response && err.response.status >= 400 && err.response.status < 500) {
        setErrorMsg(
          err.response.data?.error || "Please check your application details and try again."
        );
      } else {
        setErrorMsg(
          "Unable to submit application right now. Please make sure the Django backend server is running and try again."
        );
      }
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
