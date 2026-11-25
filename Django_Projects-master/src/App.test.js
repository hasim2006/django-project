import { render, screen, fireEvent, within } from "@testing-library/react";
import axios from "axios";
import App from "./App";

jest.mock("axios", () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
    patch: jest.fn(),
    delete: jest.fn(),
  },
}));

function setupDefaultAxiosGet() {
  axios.get.mockImplementation((url) => {
    if (url.includes("/api/reviews/")) {
      return Promise.resolve({
        data: { reviews: [], averageRating: null, totalCount: 0 },
      });
    }
    if (url.includes("/api/auth/csrf/")) {
      return Promise.resolve({ data: { csrfToken: "test-csrf-token" } });
    }
    if (url.includes("/api/auth/me/")) {
      return Promise.resolve({ data: { user: null } });
    }
    if (url.includes("/healthz")) {
      return Promise.resolve({ data: { status: "ok" } });
    }
    if (url.includes("/ready")) {
      return Promise.resolve({
        data: { status: "ready", checks: { database: "ok", cache: "ok" } },
      });
    }
    return Promise.resolve({ data: {} });
  });
}

describe("SSGI Analytics Full-Stack Frontend", () => {
  beforeEach(() => {
    window.history.pushState({}, "", "/");
    axios.get.mockReset();
    axios.post.mockReset();
    axios.patch.mockReset();
    axios.delete.mockReset();
    setupDefaultAxiosGet();
    Element.prototype.scrollIntoView = jest.fn();
  });

  test("renders Home page with slider, trust pillars, reviews, and navbar without Pause Slides", async () => {
    render(<App />);
    const nav = screen.getByRole("navigation");
    expect(within(nav).getByRole("link", { name: /^About$/i })).toBeInTheDocument();
    expect(within(nav).getByRole("button", { name: /Services/i })).toBeInTheDocument();
    expect(within(nav).getByRole("link", { name: /^Domains$/i })).toBeInTheDocument();
    expect(within(nav).getByRole("link", { name: /^Careers$/i })).toBeInTheDocument();
    expect(within(nav).getByRole("link", { name: /^Contact$/i })).toBeInTheDocument();
    expect(within(nav).getByRole("link", { name: /^Portal$/i })).toBeInTheDocument();
    expect(
      within(nav).getByRole("button", { name: /Open navigation menu/i })
    ).toBeInTheDocument();

    expect(
      screen.getByAltText("SSGI Analytics animated company overview video")
    ).toBeInTheDocument();
    expect(
      screen.getByAltText("SSGI Analytics hybrid cloud and AI automation video reel")
    ).toBeInTheDocument();
    expect(
      screen.getByAltText("SSGI Analytics IoT telemetry and machine learning video reel")
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Pause hero slideshow/i })
    ).not.toBeInTheDocument();
    expect(screen.queryByText(/Pause Slides/i)).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Why Organizations Trust SSGI Analytics/i })
    ).toBeInTheDocument();
    expect(
      await screen.findByRole("heading", { name: /Be the First to Share Feedback/i })
    ).toBeInTheDocument();
  });

  test("Home review submission posts feedback and refreshes live reviews", async () => {
    let reviewsCallCount = 0;
    axios.post.mockResolvedValueOnce({ status: 201, data: { review: { id: 1 } } });
    axios.get.mockImplementation((url) => {
      if (url.includes("/api/reviews/")) {
        reviewsCallCount += 1;
        if (reviewsCallCount === 1) {
          return Promise.resolve({
            data: { reviews: [], averageRating: null, totalCount: 0 },
          });
        }
        return Promise.resolve({
          data: {
            reviews: [
              {
                id: 1,
                authorName: "Rohan Verma",
                companyRole: "CTO, FinCore",
                serviceUsed: "Data Sciences",
                rating: 5,
                comment: "Clear ETL delivery and reliable dashboards.",
              },
            ],
            averageRating: 5.0,
            totalCount: 1,
          },
        });
      }
      if (url.includes("/api/auth/csrf/")) {
        return Promise.resolve({ data: { csrfToken: "test-csrf" } });
      }
      return Promise.resolve({ data: {} });
    });

    render(<App />);
    await screen.findByRole("heading", { name: /Be the First to Share Feedback/i });
    fireEvent.change(screen.getByLabelText(/Your Name/i), {
      target: { value: "Rohan Verma" },
    });
    fireEvent.change(screen.getByLabelText(/Your Review \/ Feedback/i), {
      target: { value: "Clear ETL delivery and reliable dashboards." },
    });
    fireEvent.click(screen.getByRole("button", { name: /Publish Feedback/i }));

    const statusBox = await screen.findByRole("status");
    expect(statusBox).toHaveTextContent(/published/i);
    expect(await screen.findByText(/Rohan Verma/i)).toBeInTheDocument();
  });

  test("Domains page replaces emojis with domain photography and links CTA to Contact message section", () => {
    window.history.pushState({}, "", "/domains");
    render(<App />);
    expect(
      screen.getByAltText("Financial data analytics and banking dashboards")
    ).toBeInTheDocument();
    expect(
      screen.getByAltText("Healthcare digital diagnostics and hospital technology")
    ).toBeInTheDocument();
    const ctaLink = screen.getByRole("link", { name: /Send Us a Message/i });
    expect(ctaLink).toHaveAttribute("href", "/contact#send-message");
  });

  test("unknown routes never display Page Not Found error and recover cleanly", async () => {
    window.history.pushState({}, "", "/non-existent-route");
    render(<App />);
    expect(screen.queryByText(/Page Not Found/i)).not.toBeInTheDocument();
    expect(
      await screen.findByRole("heading", { name: /Why Organizations Trust SSGI Analytics/i })
    ).toBeInTheDocument();
    await screen.findByRole("heading", { name: /Be the First to Share Feedback/i });
  });

  test("Contact page embeds Google Maps and submits validated inquiry", async () => {
    axios.post.mockResolvedValueOnce({ status: 201, data: { id: 1 } });
    window.history.pushState({}, "", "/contact");
    render(<App />);

    expect(
      screen.getByTitle(/SSGI Analytics Bengaluru Head Office Location Map/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Open Directions in Google Maps/i })
    ).toHaveAttribute("href", expect.stringContaining("maps.google.com"));

    fireEvent.change(screen.getByPlaceholderText("Your Name"), {
      target: { value: "Hasim" },
    });
    fireEvent.change(screen.getByPlaceholderText("Your Email"), {
      target: { value: "invalid-email" },
    });
    fireEvent.change(screen.getByPlaceholderText("Phone Number"), {
      target: { value: "9113059121" },
    });
    fireEvent.change(screen.getByPlaceholderText("Message"), {
      target: { value: "Need SAP Fiori guidance." },
    });

    fireEvent.click(screen.getByRole("button", { name: /Send Message/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(/valid email/i);
    expect(axios.post).not.toHaveBeenCalled();

    fireEvent.change(screen.getByPlaceholderText("Your Email"), {
      target: { value: "hasim@example.com" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Send Message/i }));

    const successAlert = await screen.findByRole("status");
    expect(axios.post).toHaveBeenCalledTimes(1);
    expect(successAlert).toHaveTextContent(/Message sent successfully/i);
  });

  test("Service delivery process displays detailed phase breakdown directly underneath on the same page", () => {
    window.history.pushState({}, "", "/services/data-sciences");
    render(<App />);

    expect(screen.getByRole("tabpanel")).toHaveTextContent(/Key Activities/i);
    const phaseTwoTab = screen.getByRole("tab", { name: /2\. Pipeline & Cleansing/i });
    fireEvent.click(phaseTwoTab);
    expect(screen.getByRole("tabpanel")).toHaveTextContent(/2\. Pipeline & Cleansing/i);
  });

  test("Data Science offering opens dedicated text and visual page", () => {
    window.history.pushState({}, "", "/services/data-sciences");
    render(<App />);

    const offeringLink = screen.getByRole("link", {
      name: /Business & KPI Analytics/i,
    });
    fireEvent.click(offeringLink);

    expect(
      screen.getByRole("heading", { level: 1, name: /Business & KPI Analytics/i })
    ).toBeInTheDocument();
    expect(
      screen.getByAltText("Business & KPI Analytics visual overview")
    ).toBeInTheDocument();
  });

  test("Careers uses professional copy, opens ApplyModal, validates PDF, and submits", async () => {
    axios.post.mockResolvedValueOnce({ status: 201, data: { id: 10 } });
    window.history.pushState({}, "", "/careers");
    render(<App />);

    expect(screen.queryByText(/laugh a lot/i)).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Solve Real Enterprise Engineering Problems/i })
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: /SAP UI5 \(Front end\) Developer/i })
    );
    fireEvent.click(screen.getByRole("button", { name: /Apply Now/i }));

    const fileInput = screen.getByLabelText(/Upload Resume/i);
    const badFile = new File(["text"], "notes.txt", { type: "text/plain" });
    fireEvent.change(fileInput, { target: { files: [badFile] } });
    expect(screen.getByRole("alert")).toHaveTextContent(/valid PDF/i);

    const pdfFile = new File(["%PDF-1.4"], "resume.pdf", { type: "application/pdf" });
    fireEvent.change(fileInput, { target: { files: [pdfFile] } });

    fireEvent.change(screen.getByPlaceholderText("Full Name"), {
      target: { value: "Hasim Khan" },
    });
    fireEvent.change(screen.getByPlaceholderText("Email"), {
      target: { value: "hasim@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("Phone"), {
      target: { value: "9113059121" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Submit Application/i }));

    const thankYou = await screen.findByRole("heading", { name: /Thank You!/i });
    expect(thankYou).toBeInTheDocument();
  });

  test("Portal page renders Auth controls and removed pages are absent", async () => {
    window.history.pushState({}, "", "/portal");
    render(<App />);
    expect(
      await screen.findByRole("button", { name: /Create Account/i })
    ).toBeInTheDocument();

    window.history.pushState({}, "", "/architecture");
    render(<App />);
    expect(
      screen.queryByRole("heading", { name: /Platform Architecture & Security/i })
    ).not.toBeInTheDocument();
  });

  test("Staff Backend Control dashboard loads overview, tabs, and moderation controls", async () => {
    axios.get.mockImplementation((url) => {
      if (url.includes("/api/auth/csrf/")) {
        return Promise.resolve({ data: { csrfToken: "admin-csrf" } });
      }
      if (url.includes("/api/auth/me/")) {
        return Promise.resolve({
          data: {
            user: {
              id: 1,
              username: "ssgi_owner",
              email: "owner@ssgianalytics.com",
              firstName: "Hasim",
              isStaff: true,
              isSuperuser: true,
            },
          },
        });
      }
      if (url.includes("/api/admin/overview/")) {
        return Promise.resolve({
          data: {
            metrics: {
              contacts: { total: 1, new: 1, inReview: 0, resolved: 0 },
              applications: { total: 0 },
              reviews: { total: 1, approved: 1, hidden: 0 },
              users: { total: 1, staff: 1 },
            },
            system: {
              databaseEngine: "sqlite",
              ephemeralStorageWarning: false,
              cacheStatus: "ok",
              debugMode: true,
              rateLimitEnabled: true,
            },
            auditLogs: [
              {
                id: 1,
                actorUsername: "ssgi_owner",
                action: "update_contact_status",
                targetType: "ContactMessage",
                targetId: "1",
                details: "in_review",
                requestId: "req_abc123",
                createdAt: "2026-11-25T00:00:00Z",
              },
            ],
          },
        });
      }
      if (url.includes("/api/admin/contacts/")) {
        return Promise.resolve({
          data: {
            contacts: [
              {
                id: 1,
                name: "Client One",
                email: "client@example.com",
                phone: "9113059121",
                subject: "SAP Consultation",
                message: "Need architecture guidance",
                status: "new",
              },
            ],
          },
        });
      }
      if (url.includes("/api/admin/applications/")) {
        return Promise.resolve({ data: { applications: [] } });
      }
      if (url.includes("/api/admin/reviews/")) {
        return Promise.resolve({ data: { reviews: [] } });
      }
      if (url.includes("/api/admin/users/")) {
        return Promise.resolve({ data: { users: [] } });
      }
      if (url.includes("/api/my/applications/")) {
        return Promise.resolve({ data: { applications: [] } });
      }
      return Promise.resolve({ data: {} });
    });

    window.history.pushState({}, "", "/portal");
    render(<App />);

    expect(
      await screen.findByText(/Backend Control & Operations Console/i)
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Django Admin/i })).toBeInTheDocument();
    expect(screen.getByText(/Client One/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /Audit Logs/i }));
    expect(screen.getByText(/update_contact_status/i)).toBeInTheDocument();
  });

  test("Navbar Facebook/LinkedIn links, Services dropdown, and Chatbot work properly", async () => {
    render(<App />);
    await screen.findByRole("heading", { name: /Be the First to Share Feedback/i });
    const nav = screen.getByRole("navigation");
    expect(within(nav).getByLabelText("SSGI Analytics on Facebook")).toHaveAttribute(
      "href",
      "https://www.facebook.com/"
    );
    expect(within(nav).getByLabelText("SSGI Analytics on LinkedIn")).toHaveAttribute(
      "href",
      "https://www.linkedin.com/"
    );

    fireEvent.click(screen.getByRole("button", { name: /Open help chatbot/i }));
    const dialog = screen.getByRole("dialog", {
      name: /SSGI Analytics Support Assistant/i,
    });
    expect(dialog).toHaveTextContent("+91 9113059121");

    fireEvent.change(screen.getByLabelText(/Ask SSGI Analytics Assistant/i), {
      target: { value: "Tell me about SAP Services" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Send chat message/i }));
    expect(dialog).toHaveTextContent(/SAP Consulting/i);
  });
});
