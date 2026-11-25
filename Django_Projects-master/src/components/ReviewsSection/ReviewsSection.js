import { useEffect, useState } from "react";
import axios from "axios";
import { FiStar } from "react-icons/fi";
import { API_BASE_URL, authHeaders, ensureCsrfToken } from "../../config/api";
import "./ReviewsSection.css";

const SERVICE_CHOICES = [
  "SAP Services",
  "Salesforce",
  "Data Sciences",
  "Internet of Things (IoT)",
  "Cloud Computing",
  "Artificial Intelligence",
  "Machine Learning",
  "General Services",
];

export default function ReviewsSection() {
  const [reviews, setReviews] = useState([]);
  const [stats, setStats] = useState({ averageRating: null, totalCount: 0 });
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    author_name: "",
    company_role: "",
    service_used: "Data Sciences",
    rating: 5,
    comment: "",
  });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [submitting, setSubmitting] = useState(false);

  const fetchReviews = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/reviews/`);
      setReviews(res.data?.reviews || []);
      setStats({
        averageRating: res.data?.averageRating ?? null,
        totalCount: res.data?.totalCount ?? 0,
      });
    } catch {
      // Fail quietly when backend is offline so the rest of Home remains usable
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleChange = (e) => {
    if (status.text) setStatus({ type: "", text: "" });
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    if (formData.author_name.trim().length < 2) {
      setStatus({ type: "error", text: "Please enter your name (at least 2 characters)." });
      return;
    }
    if (formData.comment.trim().length < 8) {
      setStatus({ type: "error", text: "Please share at least 8 characters of feedback." });
      return;
    }

    setSubmitting(true);
    setStatus({ type: "", text: "" });

    try {
      await ensureCsrfToken();
      await axios.post(
        `${API_BASE_URL}/api/reviews/`,
        {
          author_name: formData.author_name.trim(),
          company_role: formData.company_role.trim(),
          service_used: formData.service_used,
          rating: Number(formData.rating),
          comment: formData.comment.trim(),
        },
        {
          withCredentials: true,
          headers: authHeaders(),
        }
      );

      setStatus({
        type: "success",
        text: "Thank you — your review has been saved and published.",
      });
      setFormData({
        author_name: "",
        company_role: "",
        service_used: "Data Sciences",
        rating: 5,
        comment: "",
      });
      await fetchReviews();
    } catch (err) {
      const apiMsg = err.response?.data?.error;
      setStatus({
        type: "error",
        text: apiMsg || "Unable to submit review right now. Please make sure the Django backend is running.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="reviews-section" id="client-reviews">
      <div className="container">
        <div className="reviews-header">
          <div>
            <span className="reviews-eyebrow">Client Feedback</span>
            <h2>Verified Reviews &amp; Experience Sharing</h2>
            <p>
              Real feedback stored in our backend database—share how your project
              or engagement went with SSGI Analytics.
            </p>
          </div>
          {stats.totalCount > 0 && (
            <div className="reviews-summary-pill">
              <FiStar className="star-filled" />
              <strong>{stats.averageRating} / 5.0</strong>
              <span>({stats.totalCount} {stats.totalCount === 1 ? "review" : "reviews"})</span>
            </div>
          )}
        </div>

        <div className="reviews-layout">
          <div className="reviews-list-col">
            {loading ? (
              <div className="review-empty-card">Loading feedback...</div>
            ) : reviews.length === 0 ? (
              <div className="review-empty-card">
                <h3>Be the First to Share Feedback</h3>
                <p>
                  No reviews have been submitted yet. Share your experience with
                  our team using the feedback form.
                </p>
              </div>
            ) : (
              <div className="reviews-cards-grid">
                {reviews.map((rev) => (
                  <article className="review-card" key={rev.id}>
                    <div className="review-card-top">
                      <div className="review-stars" aria-label={`${rev.rating} out of 5 stars`}>
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <FiStar
                            key={idx}
                            className={idx < rev.rating ? "star-filled" : "star-muted"}
                          />
                        ))}
                      </div>
                      <span className="review-service-tag">{rev.serviceUsed}</span>
                    </div>
                    <p className="review-comment">“{rev.comment}”</p>
                    <div className="review-author">
                      <strong>{rev.authorName}</strong>
                      {rev.companyRole && <span>{rev.companyRole}</span>}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          <div className="review-form-card">
            <h3>Submit a Review</h3>
            <p className="review-form-sub">
              Worked with us or tested our solutions? Leave your honest rating.
            </p>

            <form onSubmit={handleSubmit} className="review-form" noValidate>
              {status.text && (
                <div
                  className={status.type === "success" ? "review-alert-ok" : "review-alert-err"}
                  role={status.type === "success" ? "status" : "alert"}
                >
                  {status.text}
                </div>
              )}

              <label htmlFor="review-author">Your Name *</label>
              <input
                id="review-author"
                name="author_name"
                placeholder="e.g. Ananya Sharma"
                value={formData.author_name}
                onChange={handleChange}
                maxLength={100}
                required
              />

              <label htmlFor="review-company">Company / Role (Optional)</label>
              <input
                id="review-company"
                name="company_role"
                placeholder="e.g. Product Lead, FinCore"
                value={formData.company_role}
                onChange={handleChange}
                maxLength={120}
              />

              <label htmlFor="review-service">Service Used</label>
              <select
                id="review-service"
                name="service_used"
                value={formData.service_used}
                onChange={handleChange}
              >
                {SERVICE_CHOICES.map((svc) => (
                  <option key={svc} value={svc}>
                    {svc}
                  </option>
                ))}
              </select>

              <span className="rating-label">Rating</span>
              <div className="rating-picker" role="radiogroup" aria-label="Rating">
                {[1, 2, 3, 4, 5].map((val) => (
                  <button
                    key={val}
                    type="button"
                    className={`rating-star-btn ${val <= formData.rating ? "selected" : ""}`}
                    onClick={() => setFormData({ ...formData, rating: val })}
                    aria-label={`${val} star${val > 1 ? "s" : ""}`}
                    aria-checked={formData.rating === val}
                    role="radio"
                  >
                    <FiStar />
                    <span>{val}</span>
                  </button>
                ))}
              </div>

              <label htmlFor="review-comment">Your Review / Feedback *</label>
              <textarea
                id="review-comment"
                name="comment"
                placeholder="Share what worked well or what we built together..."
                value={formData.comment}
                onChange={handleChange}
                maxLength={1200}
                required
              />

              <button type="submit" className="review-submit-btn" disabled={submitting}>
                {submitting ? "Submitting..." : "Publish Feedback"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
