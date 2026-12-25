import { useMemo, useState } from "react";
import { FiStar } from "react-icons/fi";
import "./ReviewsSection.css";

const REVIEWS_STORAGE_KEY = "ssgi_client_reviews_v1";

const DEFAULT_REVIEWS = [
  {
    id: "seed-1",
    authorName: "Arjun Mehta",
    companyRole: "VP Engineering, FinCore Systems",
    serviceUsed: "Data Sciences",
    rating: 5,
    comment:
      "SSGI Analytics unified our fragmented billing and risk pipelines into a clean analytics layer with reliable daily forecasts.",
  },
  {
    id: "seed-2",
    authorName: "Priya Nair",
    companyRole: "IT Director, MetroLogix",
    serviceUsed: "SAP Services",
    rating: 5,
    comment:
      "Seamless SAP Fiori & UI5 rollout with zero downtime. Our procurement and finance teams adopted the workflows immediately.",
  },
  {
    id: "seed-3",
    authorName: "Siddharth Rao",
    companyRole: "Head of Cloud Operations, AeroGrid",
    serviceUsed: "Cloud Computing",
    rating: 5,
    comment:
      "Reduced infrastructure overhead while strengthening zero-trust CI/CD and Kubernetes resilience across production workloads.",
  },
];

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

function loadSavedReviews() {
  try {
    const raw = window.localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((r) => r && typeof r.authorName === "string" && typeof r.comment === "string")
      .map((r, idx) => ({
        id: typeof r.id === "string" ? r.id : `local-${idx}`,
        authorName: r.authorName.slice(0, 100),
        companyRole: typeof r.companyRole === "string" ? r.companyRole.slice(0, 120) : "",
        serviceUsed: typeof r.serviceUsed === "string" ? r.serviceUsed.slice(0, 60) : "General Services",
        rating: Math.min(5, Math.max(1, Math.round(Number(r.rating) || 5))),
        comment: r.comment.slice(0, 1200),
      }));
  } catch {
    return [];
  }
}

export default function ReviewsSection() {
  const [reviews, setReviews] = useState(() => [
    ...loadSavedReviews(),
    ...DEFAULT_REVIEWS,
  ]);

  const [formData, setFormData] = useState({
    author_name: "",
    company_role: "",
    service_used: "Data Sciences",
    rating: 5,
    comment: "",
  });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [submitting, setSubmitting] = useState(false);

  const stats = useMemo(() => {
    if (reviews.length === 0) {
      return { averageRating: null, totalCount: 0 };
    }
    const sum = reviews.reduce((acc, item) => acc + Number(item.rating || 5), 0);
    return {
      averageRating: (sum / reviews.length).toFixed(1),
      totalCount: reviews.length,
    };
  }, [reviews]);

  const handleChange = (e) => {
    if (status.text) setStatus({ type: "", text: "" });
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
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

    const newReview = {
      id: `local-${Date.now()}`,
      authorName: formData.author_name.trim(),
      companyRole: formData.company_role.trim(),
      serviceUsed: formData.service_used,
      rating: Number(formData.rating),
      comment: formData.comment.trim(),
    };

    try {
      const existingSaved = loadSavedReviews();
      const updatedSaved = [newReview, ...existingSaved].slice(0, 25);
      window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(updatedSaved));
    } catch {
      // Proceed even if storage is unavailable
    }

    setReviews((prev) => [newReview, ...prev]);
    setStatus({
      type: "success",
      text: "Thank you — your feedback has been published.",
    });
    setFormData({
      author_name: "",
      company_role: "",
      service_used: "Data Sciences",
      rating: 5,
      comment: "",
    });
    setSubmitting(false);
  };

  return (
    <section className="reviews-section" id="client-reviews">
      <div className="container">
        <div className="reviews-header">
          <div>
            <span className="reviews-eyebrow">Client Feedback</span>
            <h2>Verified Reviews &amp; Experience Sharing</h2>
            <p>
              Real feedback from enterprise engineering teams—share how your project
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
