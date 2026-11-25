import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import {
  FiActivity,
  FiDatabase,
  FiExternalLink,
  FiLock,
  FiLogOut,
  FiRefreshCw,
  FiShield,
  FiTrash2,
  FiUser,
  FiUsers,
} from "react-icons/fi";
import {
  API_BASE_URL,
  authHeaders,
  ensureCsrfToken,
  getBackendBaseOrigin,
} from "../config/api";
import "./Portal.css";

const EMPTY_ADMIN_DATA = {
  contacts: [],
  applications: [],
  reviews: [],
  users: [],
  auditLogs: [],
  overview: null,
};

export default function Portal() {
  const [user, setUser] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [mode, setMode] = useState("login");

  const [authForm, setAuthForm] = useState({
    username: "",
    email: "",
    password: "",
    first_name: "",
    last_name: "",
  });
  const [authMsg, setAuthMsg] = useState({ type: "", text: "" });
  const [submitting, setSubmitting] = useState(false);

  const [myApps, setMyApps] = useState([]);
  const [adminData, setAdminData] = useState(EMPTY_ADMIN_DATA);
  const [adminTab, setAdminTab] = useState("overview");
  const [contactFilter, setContactFilter] = useState("all");
  const [adminNotice, setAdminNotice] = useState({ type: "", text: "" });
  const [refreshingAdmin, setRefreshingAdmin] = useState(false);

  const backendOrigin = getBackendBaseOrigin();

  const loadAuthenticatedData = useCallback(async (currentUser) => {
    if (!currentUser) return;
    try {
      const appsResp = await axios.get(`${API_BASE_URL}/api/my/applications/`, {
        withCredentials: true,
      });
      setMyApps(appsResp.data?.applications || []);
    } catch {
      setMyApps([]);
    }

    if (currentUser.isStaff) {
      setRefreshingAdmin(true);
      try {
        const [
          contactsResp,
          allAppsResp,
          reviewsResp,
          overviewResp,
          usersResp,
        ] = await Promise.all([
          axios
            .get(`${API_BASE_URL}/api/admin/contacts/`, { withCredentials: true })
            .catch(() => ({ data: {} })),
          axios
            .get(`${API_BASE_URL}/api/admin/applications/`, { withCredentials: true })
            .catch(() => ({ data: {} })),
          axios
            .get(`${API_BASE_URL}/api/admin/reviews/`, { withCredentials: true })
            .catch(() => ({ data: {} })),
          axios
            .get(`${API_BASE_URL}/api/admin/overview/`, { withCredentials: true })
            .catch(() => ({ data: {} })),
          axios
            .get(`${API_BASE_URL}/api/admin/users/`, { withCredentials: true })
            .catch(() => ({ data: {} })),
        ]);
        setAdminData({
          contacts: contactsResp.data?.contacts || [],
          applications: allAppsResp.data?.applications || [],
          reviews: reviewsResp.data?.reviews || [],
          users: usersResp.data?.users || [],
          auditLogs: overviewResp.data?.auditLogs || [],
          overview: overviewResp.data?.metrics ? overviewResp.data : null,
        });
      } finally {
        setRefreshingAdmin(false);
      }
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function init() {
      try {
        await ensureCsrfToken();
        const me = await axios.get(`${API_BASE_URL}/api/auth/me/`, {
          withCredentials: true,
        });
        if (!active) return;
        const currentUser = me.data?.user || null;
        setUser(currentUser);
        if (currentUser) {
          await loadAuthenticatedData(currentUser);
        }
      } catch {
        if (active) setUser(null);
      } finally {
        if (active) setLoadingAuth(false);
      }
    }
    init();
    return () => {
      active = false;
    };
  }, [loadAuthenticatedData]);

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setAuthMsg({ type: "", text: "" });

    try {
      await ensureCsrfToken();
      const endpoint =
        mode === "register" ? "/api/auth/register/" : "/api/auth/login/";
      const payload =
        mode === "register"
          ? {
              username: authForm.username.trim(),
              email: authForm.email.trim(),
              password: authForm.password,
              first_name: authForm.first_name.trim(),
              last_name: authForm.last_name.trim(),
            }
          : {
              username: authForm.username.trim(),
              password: authForm.password,
            };

      const resp = await axios.post(`${API_BASE_URL}${endpoint}`, payload, {
        withCredentials: true,
        headers: authHeaders(),
      });

      const loggedUser = resp.data?.user || null;
      setUser(loggedUser);
      setAuthForm({
        username: "",
        email: "",
        password: "",
        first_name: "",
        last_name: "",
      });
      await loadAuthenticatedData(loggedUser);
    } catch (err) {
      setAuthMsg({
        type: "error",
        text:
          err.response?.data?.error ||
          "Authentication failed. Please check credentials.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    try {
      await ensureCsrfToken();
      await axios.post(
        `${API_BASE_URL}/api/auth/logout/`,
        {},
        { withCredentials: true, headers: authHeaders() }
      );
    } finally {
      setUser(null);
      setMyApps([]);
      setAdminData(EMPTY_ADMIN_DATA);
      setAdminNotice({ type: "", text: "" });
    }
  };

  const runAdminMutation = async (requestFn, successText) => {
    setAdminNotice({ type: "", text: "" });
    try {
      await ensureCsrfToken();
      await requestFn();
      await loadAuthenticatedData(user);
      if (successText) {
        setAdminNotice({ type: "success", text: successText });
      }
    } catch (err) {
      setAdminNotice({
        type: "error",
        text: err.response?.data?.error || "Operation failed. Please try again.",
      });
    }
  };

  const updateContactStatus = (contactId, nextStatus) =>
    runAdminMutation(
      () =>
        axios.patch(
          `${API_BASE_URL}/api/admin/contacts/${contactId}/`,
          { status: nextStatus },
          { withCredentials: true, headers: authHeaders() }
        ),
      "Inquiry status updated."
    );

  const deleteContact = (contactId) =>
    runAdminMutation(
      () =>
        axios.delete(`${API_BASE_URL}/api/admin/contacts/${contactId}/`, {
          withCredentials: true,
          headers: authHeaders(),
        }),
      "Contact inquiry deleted."
    );

  const deleteApplication = (applicationId) =>
    runAdminMutation(
      () =>
        axios.delete(
          `${API_BASE_URL}/api/admin/applications/${applicationId}/`,
          { withCredentials: true, headers: authHeaders() }
        ),
      "Application removed."
    );

  const toggleReviewApproval = (reviewId, currentApproved) =>
    runAdminMutation(
      () =>
        axios.patch(
          `${API_BASE_URL}/api/admin/reviews/${reviewId}/`,
          { is_approved: !currentApproved },
          { withCredentials: true, headers: authHeaders() }
        ),
      currentApproved ? "Review hidden from public page." : "Review approved and published."
    );

  const deleteReview = (reviewId) =>
    runAdminMutation(
      () =>
        axios.delete(`${API_BASE_URL}/api/admin/reviews/${reviewId}/`, {
          withCredentials: true,
          headers: authHeaders(),
        }),
      "Review permanently deleted."
    );

  const updateUserAccess = (userId, patchPayload, message) =>
    runAdminMutation(
      () =>
        axios.patch(`${API_BASE_URL}/api/admin/users/${userId}/`, patchPayload, {
          withCredentials: true,
          headers: authHeaders(),
        }),
      message
    );

  const filteredContacts = adminData.contacts.filter((c) =>
    contactFilter === "all" ? true : c.status === contactFilter
  );

  const metrics = adminData.overview?.metrics || {
    contacts: {
      total: adminData.contacts.length,
      new: adminData.contacts.filter((c) => c.status === "new").length,
      inReview: adminData.contacts.filter((c) => c.status === "in_review").length,
      resolved: adminData.contacts.filter((c) => c.status === "resolved").length,
    },
    applications: { total: adminData.applications.length },
    reviews: {
      total: adminData.reviews.length,
      approved: adminData.reviews.filter((r) => r.isApproved).length,
      hidden: adminData.reviews.filter((r) => !r.isApproved).length,
    },
    users: {
      total: adminData.users.length,
      staff: adminData.users.filter((u) => u.isStaff).length,
    },
  };

  const systemInfo = adminData.overview?.system;

  return (
    <div className="portal-page">
      <section className="portal-banner">
        <div className="container">
          <h1>Client Portal &amp; Backend Control</h1>
          <p>
            Manage client inquiries, job applications, review moderation, user
            permissions, and live API health under strict session &amp; CSRF security.
          </p>
        </div>
      </section>

      <section className="portal-body container">
        {loadingAuth ? (
          <div className="portal-card">Checking session status...</div>
        ) : !user ? (
          <div className="portal-auth-card">
            <div className="portal-auth-tabs">
              <button
                type="button"
                className={mode === "login" ? "active" : ""}
                onClick={() => {
                  setMode("login");
                  setAuthMsg({ type: "", text: "" });
                }}
              >
                <FiLock /> Sign In
              </button>
              <button
                type="button"
                className={mode === "register" ? "active" : ""}
                onClick={() => {
                  setMode("register");
                  setAuthMsg({ type: "", text: "" });
                }}
              >
                <FiUser /> Create Account
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="portal-form">
              {authMsg.text && (
                <div className="portal-alert-err" role="alert">
                  {authMsg.text}
                </div>
              )}

              <label htmlFor="portal-username">Username *</label>
              <input
                id="portal-username"
                value={authForm.username}
                onChange={(e) =>
                  setAuthForm({ ...authForm, username: e.target.value })
                }
                required
              />

              {mode === "register" && (
                <>
                  <label htmlFor="portal-email">Email *</label>
                  <input
                    id="portal-email"
                    type="email"
                    value={authForm.email}
                    onChange={(e) =>
                      setAuthForm({ ...authForm, email: e.target.value })
                    }
                    required
                  />
                  <div className="portal-name-row">
                    <div>
                      <label htmlFor="portal-first">First Name</label>
                      <input
                        id="portal-first"
                        value={authForm.first_name}
                        onChange={(e) =>
                          setAuthForm({ ...authForm, first_name: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label htmlFor="portal-last">Last Name</label>
                      <input
                        id="portal-last"
                        value={authForm.last_name}
                        onChange={(e) =>
                          setAuthForm({ ...authForm, last_name: e.target.value })
                        }
                      />
                    </div>
                  </div>
                </>
              )}

              <label htmlFor="portal-password">Password *</label>
              <input
                id="portal-password"
                type="password"
                value={authForm.password}
                onChange={(e) =>
                  setAuthForm({ ...authForm, password: e.target.value })
                }
                minLength={8}
                required
              />

              <button type="submit" className="portal-submit-btn" disabled={submitting}>
                {submitting
                  ? "Authenticating..."
                  : mode === "register"
                  ? "Register & Sign In"
                  : "Sign In"}
              </button>
            </form>
          </div>
        ) : (
          <div className="portal-dashboard">
            <div className="portal-user-bar">
              <div>
                <h2>Welcome, {user.firstName || user.username}</h2>
                <p>
                  {user.email} · Role:{" "}
                  <strong>
                    {user.isSuperuser
                      ? "Superuser Admin"
                      : user.isStaff
                      ? "Staff Admin"
                      : "Standard User"}
                  </strong>
                </p>
              </div>
              <div className="portal-user-actions">
                {user.isStaff && (
                  <button
                    type="button"
                    className="portal-refresh-btn"
                    onClick={() => loadAuthenticatedData(user)}
                    disabled={refreshingAdmin}
                  >
                    <FiRefreshCw /> {refreshingAdmin ? "Syncing..." : "Refresh Data"}
                  </button>
                )}
                <button
                  type="button"
                  className="portal-logout-btn"
                  onClick={handleLogout}
                >
                  <FiLogOut /> Sign Out
                </button>
              </div>
            </div>

            {user.isStaff && (
              <div className="portal-admin-section">
                <div className="portal-admin-top">
                  <div className="portal-admin-banner">
                    <FiShield /> Backend Control &amp; Operations Console
                  </div>

                  <div className="portal-quick-links">
                    <a
                      href={`${backendOrigin}/admin/`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="portal-ext-link"
                    >
                      Django Admin <FiExternalLink />
                    </a>
                    <a
                      href={`${backendOrigin}/api/`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="portal-ext-link secondary"
                    >
                      API Explorer <FiExternalLink />
                    </a>
                    <a
                      href={`${backendOrigin}/ready`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="portal-ext-link secondary"
                    >
                      Readiness Probe <FiExternalLink />
                    </a>
                  </div>
                </div>

                {adminNotice.text && (
                  <div
                    className={
                      adminNotice.type === "error"
                        ? "portal-alert-err"
                        : "portal-alert-ok"
                    }
                    role={adminNotice.type === "error" ? "alert" : "status"}
                  >
                    {adminNotice.text}
                  </div>
                )}

                {systemInfo?.ephemeralStorageWarning && (
                  <div className="portal-alert-warn">
                    Serverless SQLite mode is active in temporary storage. Attach a
                    PostgreSQL <code>DATABASE_URL</code> environment variable for
                    permanent persistence across cold starts.
                  </div>
                )}

                <div className="portal-metrics-grid">
                  <div className="portal-metric-card">
                    <span className="metric-label">Contact Inquiries</span>
                    <strong>{metrics.contacts.total}</strong>
                    <small>{metrics.contacts.new} new · {metrics.contacts.inReview} in review</small>
                  </div>
                  <div className="portal-metric-card">
                    <span className="metric-label">Job Applications</span>
                    <strong>{metrics.applications.total}</strong>
                    <small>Private PDF vault storage</small>
                  </div>
                  <div className="portal-metric-card">
                    <span className="metric-label">Client Reviews</span>
                    <strong>{metrics.reviews.total}</strong>
                    <small>{metrics.reviews.approved} live · {metrics.reviews.hidden} hidden</small>
                  </div>
                  <div className="portal-metric-card">
                    <span className="metric-label">Portal Accounts</span>
                    <strong>{metrics.users.total}</strong>
                    <small>{metrics.users.staff} staff admins</small>
                  </div>
                </div>

                <div className="portal-tabs" role="tablist" aria-label="Backend control sections">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={adminTab === "overview"}
                    className={adminTab === "overview" ? "active" : ""}
                    onClick={() => setAdminTab("overview")}
                  >
                    <FiActivity /> System Health
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={adminTab === "contacts"}
                    className={adminTab === "contacts" ? "active" : ""}
                    onClick={() => setAdminTab("contacts")}
                  >
                    Inquiries ({adminData.contacts.length})
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={adminTab === "applications"}
                    className={adminTab === "applications" ? "active" : ""}
                    onClick={() => setAdminTab("applications")}
                  >
                    Applications ({adminData.applications.length})
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={adminTab === "reviews"}
                    className={adminTab === "reviews" ? "active" : ""}
                    onClick={() => setAdminTab("reviews")}
                  >
                    Reviews ({adminData.reviews.length})
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={adminTab === "users"}
                    className={adminTab === "users" ? "active" : ""}
                    onClick={() => setAdminTab("users")}
                  >
                    <FiUsers /> Users ({adminData.users.length})
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={adminTab === "audit"}
                    className={adminTab === "audit" ? "active" : ""}
                    onClick={() => setAdminTab("audit")}
                  >
                    Audit Logs ({adminData.auditLogs.length})
                  </button>
                </div>

                {adminTab === "overview" && (
                  <div className="portal-card">
                    <h3>
                      <FiDatabase /> Backend Runtime &amp; Controls
                    </h3>
                    <div className="portal-sys-grid">
                      <div className="portal-sys-item">
                        <span>Database Engine</span>
                        <strong>{systemInfo?.databaseEngine || "Connected"}</strong>
                      </div>
                      <div className="portal-sys-item">
                        <span>Cache Layer</span>
                        <strong>{systemInfo?.cacheStatus || "ok"}</strong>
                      </div>
                      <div className="portal-sys-item">
                        <span>Rate Limiting</span>
                        <strong>
                          {systemInfo?.rateLimitEnabled === false ? "Disabled" : "Active"}
                        </strong>
                      </div>
                      <div className="portal-sys-item">
                        <span>Environment Mode</span>
                        <strong>{systemInfo?.debugMode ? "Development" : "Production"}</strong>
                      </div>
                    </div>
                  </div>
                )}

                {(adminTab === "contacts" || adminTab === "overview") && (
                  <div className="portal-card">
                    <div className="portal-card-head">
                      <h3>Contact Inquiries ({filteredContacts.length})</h3>
                      <div className="portal-filter-pills">
                        {["all", "new", "in_review", "resolved"].map((st) => (
                          <button
                            key={st}
                            type="button"
                            className={contactFilter === st ? "active" : ""}
                            onClick={() => setContactFilter(st)}
                          >
                            {st === "all"
                              ? "All"
                              : st === "in_review"
                              ? "In Review"
                              : st.charAt(0).toUpperCase() + st.slice(1)}
                          </button>
                        ))}
                      </div>
                    </div>

                    {filteredContacts.length === 0 ? (
                      <p className="portal-muted">No contact inquiries match this filter.</p>
                    ) : (
                      <div className="portal-list">
                        {filteredContacts.map((c) => (
                          <div key={c.id} className="portal-item admin">
                            <div className="portal-item-body">
                              <strong>{c.name}</strong> ({c.email} · {c.phone}) —{" "}
                              {c.subject || "Inquiry"}
                              <p>{c.message}</p>
                            </div>
                            <div className="portal-item-actions">
                              <select
                                aria-label={`Status for ${c.name}`}
                                value={c.status}
                                onChange={(e) =>
                                  updateContactStatus(c.id, e.target.value)
                                }
                              >
                                <option value="new">New</option>
                                <option value="in_review">In Review</option>
                                <option value="resolved">Resolved</option>
                              </select>
                              <button
                                type="button"
                                className="portal-del-btn"
                                aria-label={`Delete inquiry from ${c.name}`}
                                onClick={() => deleteContact(c.id)}
                              >
                                <FiTrash2 />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {(adminTab === "applications" || adminTab === "overview") && (
                  <div className="portal-card">
                    <h3>All Applications ({adminData.applications.length})</h3>
                    {adminData.applications.length === 0 ? (
                      <p className="portal-muted">No candidate applications submitted yet.</p>
                    ) : (
                      <div className="portal-list">
                        {adminData.applications.map((app) => (
                          <div key={app.id} className="portal-item admin">
                            <div className="portal-item-body">
                              <strong>{app.fullName}</strong> → {app.jobTitle} ({app.jobCode})
                              <p>
                                {app.email} · {app.phone}
                                {app.experienceYears != null
                                  ? ` · ${app.experienceYears} yrs exp`
                                  : ""}
                                {app.currentLocation ? ` · ${app.currentLocation}` : ""}
                              </p>
                              {app.message && <p>{app.message}</p>}
                            </div>
                            <div className="portal-item-actions">
                              <a
                                href={`${API_BASE_URL}/api/admin/applications/${app.id}/resume/`}
                                className="portal-download-btn"
                              >
                                Download PDF
                              </a>
                              <button
                                type="button"
                                className="portal-del-btn"
                                aria-label={`Delete application from ${app.fullName}`}
                                onClick={() => deleteApplication(app.id)}
                              >
                                <FiTrash2 />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {(adminTab === "reviews" || adminTab === "overview") && (
                  <div className="portal-card">
                    <h3>Review Moderation ({adminData.reviews.length})</h3>
                    {adminData.reviews.length === 0 ? (
                      <p className="portal-muted">No client reviews yet.</p>
                    ) : (
                      <div className="portal-list">
                        {adminData.reviews.map((rev) => (
                          <div key={rev.id} className="portal-item admin">
                            <div className="portal-item-body">
                              <strong>{rev.authorName}</strong> ({rev.rating}/5 ·{" "}
                              {rev.serviceUsed}) ·{" "}
                              <span
                                className={`portal-status-pill ${
                                  rev.isApproved ? "ok" : "muted"
                                }`}
                              >
                                {rev.isApproved ? "Live" : "Hidden"}
                              </span>
                              <p>{rev.comment}</p>
                            </div>
                            <div className="portal-item-actions">
                              <button
                                type="button"
                                className="portal-mod-btn"
                                onClick={() =>
                                  toggleReviewApproval(rev.id, rev.isApproved)
                                }
                              >
                                {rev.isApproved ? "Hide Review" : "Approve Review"}
                              </button>
                              <button
                                type="button"
                                className="portal-del-btn"
                                aria-label={`Delete review from ${rev.authorName}`}
                                onClick={() => deleteReview(rev.id)}
                              >
                                <FiTrash2 />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {adminTab === "users" && (
                  <div className="portal-card">
                    <h3>Users &amp; RBAC Access ({adminData.users.length})</h3>
                    {adminData.users.length === 0 ? (
                      <p className="portal-muted">No registered portal users found.</p>
                    ) : (
                      <div className="portal-list">
                        {adminData.users.map((u) => (
                          <div key={u.id} className="portal-item admin">
                            <div className="portal-item-body">
                              <strong>{u.username}</strong> ({u.email})
                              <p>
                                Role:{" "}
                                {u.isSuperuser
                                  ? "Superuser"
                                  : u.isStaff
                                  ? "Staff Admin"
                                  : "Standard User"}{" "}
                                · Status: {u.isActive ? "Active" : "Disabled"}
                              </p>
                            </div>
                            {user.isSuperuser && u.id !== user.id && (
                              <div className="portal-item-actions">
                                <button
                                  type="button"
                                  className="portal-mod-btn"
                                  onClick={() =>
                                    updateUserAccess(
                                      u.id,
                                      { is_staff: !u.isStaff },
                                      `Updated staff role for ${u.username}.`
                                    )
                                  }
                                >
                                  {u.isStaff ? "Revoke Staff" : "Make Staff"}
                                </button>
                                {!u.isSuperuser && (
                                  <button
                                    type="button"
                                    className="portal-secondary-btn"
                                    onClick={() =>
                                      updateUserAccess(
                                        u.id,
                                        { is_active: !u.isActive },
                                        `${u.isActive ? "Disabled" : "Enabled"} account ${u.username}.`
                                      )
                                    }
                                  >
                                    {u.isActive ? "Disable" : "Enable"}
                                  </button>
                                )}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {adminTab === "audit" && (
                  <div className="portal-card">
                    <h3>Security Audit Trail ({adminData.auditLogs.length})</h3>
                    {adminData.auditLogs.length === 0 ? (
                      <p className="portal-muted">No admin security actions logged yet.</p>
                    ) : (
                      <div className="portal-list">
                        {adminData.auditLogs.map((log) => (
                          <div key={log.id} className="portal-item admin">
                            <div className="portal-item-body">
                              <strong>{log.action}</strong> by {log.actorUsername} →{" "}
                              {log.targetType}#{log.targetId}
                              <p>
                                {log.details ? `${log.details} · ` : ""}
                                Request ID: {log.requestId || "n/a"} ·{" "}
                                {new Date(log.createdAt).toLocaleString()}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            <div className="portal-card">
              <h3>My Job Applications</h3>
              {myApps.length === 0 ? (
                <p className="portal-muted">
                  No applications linked to your account email ({user.email}) yet.
                </p>
              ) : (
                <div className="portal-list">
                  {myApps.map((app) => (
                    <div key={app.id} className="portal-item">
                      <strong>
                        {app.jobTitle} ({app.jobCode})
                      </strong>
                      <span>
                        Resume: {app.resumeName} · Submitted:{" "}
                        {new Date(app.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
