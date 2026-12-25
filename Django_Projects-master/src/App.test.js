import { render, screen, fireEvent, within } from "@testing-library/react";
import { SITE_INFO } from "./config/siteConfig";
import App from "./App";

describe("SSGI Analytics Static Website", () => {
  const originalWeb3FormsKey = SITE_INFO.web3formsKey;
  const originalFetch = global.fetch;

  beforeEach(() => {
    window.history.pushState({}, "", "/");
    window.localStorage.clear();
    SITE_INFO.web3formsKey = originalWeb3FormsKey;
    global.fetch = jest.fn(() =>
      Promise.resolve({ ok: true, json: () => Promise.resolve({ success: true }) })
    );
    Element.prototype.scrollIntoView = jest.fn();
  });

  afterAll(() => {
    SITE_INFO.web3formsKey = originalWeb3FormsKey;
    global.fetch = originalFetch;
  });

  test("renders Home page with slider, trust pillars, curated reviews, and static navbar", () => {
    render(<App />);
    const nav = screen.getByRole("navigation");
    expect(within(nav).getByRole("link", { name: /^About$/i })).toBeInTheDocument();
    expect(within(nav).getByRole("button", { name: /Services/i })).toBeInTheDocument();
    expect(within(nav).getByRole("link", { name: /^Domains$/i })).toBeInTheDocument();
    expect(within(nav).getByRole("link", { name: /^Careers$/i })).toBeInTheDocument();
    expect(within(nav).getByRole("link", { name: /^Contact$/i })).toBeInTheDocument();
    expect(within(nav).queryByRole("link", { name: /^Portal$/i })).not.toBeInTheDocument();

    expect(screen.getByAltText("SSGI Analytics enterprise core architecture")).toBeInTheDocument();
    expect(screen.getByAltText("SSGI Analytics neural optical lattice")).toBeInTheDocument();
    expect(screen.getByAltText("SSGI Analytics IoT sensor telemetry array")).toBeInTheDocument();
    expect(screen.queryByText(/Pause Slides/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/video reel/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/\/\/\s*WHITEFIELD, BENGALURU/i)).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Why Organizations Trust SSGI Analytics/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /Cloud & Data/i }));
    expect(
      screen.getByRole("heading", { name: /Unified ETL Warehouses, Kubernetes & Zero-Trust Cloud/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/Arjun Mehta/i)).toBeInTheDocument();
  });

  test("Home review submission validates inputs and saves feedback locally", () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText(/Your Name/i), { target: { value: "Rohan Verma" } });
    fireEvent.change(screen.getByLabelText(/Your Review \/ Feedback/i), {
      target: { value: "Clear ETL delivery and reliable dashboards." },
    });
    fireEvent.click(screen.getByRole("button", { name: /Publish Feedback/i }));

    expect(screen.getByRole("status")).toHaveTextContent(/Thank you — your feedback has been published/i);
    expect(screen.getByText(/Rohan Verma/i)).toBeInTheDocument();
    expect(JSON.parse(window.localStorage.getItem("ssgi_client_reviews_v1"))).toHaveLength(1);
  });

  test("Domains page displays domain photography and links CTA to Contact message section", () => {
    window.history.pushState({}, "", "/domains");
    render(<App />);
    expect(screen.getByRole("heading", { name: /Our Expertise Across Core Industries/i })).toBeInTheDocument();
    expect(screen.getByAltText("Financial data analytics and banking dashboards")).toBeInTheDocument();
    expect(screen.getByAltText("Healthcare digital diagnostics and hospital technology")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Send Us a Message/i })).toHaveAttribute(
      "href",
      "/contact#send-message"
    );
  });

  test("unknown and removed routes recover cleanly to Home", () => {
    window.history.pushState({}, "", "/portal");
    render(<App />);
    expect(screen.queryByText(/Page Not Found/i)).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Why Organizations Trust SSGI Analytics/i })).toBeInTheDocument();

    window.history.pushState({}, "", "/non-existent-route");
    render(<App />);
    expect(screen.queryByText(/Page Not Found/i)).not.toBeInTheDocument();
  });

  test("Contact page validates form and submits via Web3Forms when configured", async () => {
    SITE_INFO.web3formsKey = "test-web3forms-key";
    window.history.pushState({}, "", "/contact");
    render(<App />);

    expect(screen.queryByTitle(/SSGI Analytics Bengaluru Head Office Location Map/i)).not.toBeInTheDocument();
    expect(screen.getAllByText(/ECC Road, Whitefield/i).length).toBeGreaterThanOrEqual(1);

    fireEvent.change(screen.getByPlaceholderText("Your Name"), { target: { value: "Hasim" } });
    fireEvent.change(screen.getByPlaceholderText("Your Email"), { target: { value: "invalid-email" } });
    fireEvent.change(screen.getByPlaceholderText("Phone Number"), { target: { value: "9113059121" } });
    fireEvent.change(screen.getByPlaceholderText("Message"), { target: { value: "Need SAP Fiori guidance." } });

    fireEvent.click(screen.getByRole("button", { name: /Send Message/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(/valid email/i);
    expect(global.fetch).not.toHaveBeenCalled();

    fireEvent.change(screen.getByPlaceholderText("Your Email"), { target: { value: "hasim@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: /Send Message/i }));

    const successAlert = await screen.findByRole("status");
    expect(global.fetch).toHaveBeenCalledWith(
      "https://api.web3forms.com/submit",
      expect.objectContaining({ method: "POST" })
    );
    expect(successAlert).toHaveTextContent(/Message sent successfully/i);
  });

  test("Contact page provides mailto fallback when no form endpoint key is configured", async () => {
    SITE_INFO.web3formsKey = "";
    window.history.pushState({}, "", "/contact");
    render(<App />);

    fireEvent.change(screen.getByPlaceholderText("Your Name"), { target: { value: "Hasim" } });
    fireEvent.change(screen.getByPlaceholderText("Your Email"), { target: { value: "hasim@example.com" } });
    fireEvent.change(screen.getByPlaceholderText("Phone Number"), { target: { value: "9113059121" } });
    fireEvent.change(screen.getByPlaceholderText("Message"), { target: { value: "Static inquiry test." } });

    fireEvent.click(screen.getByRole("button", { name: /Send Message/i }));
    const status = await screen.findByRole("status");
    expect(within(status).getByRole("link", { name: /Open Email App/i })).toHaveAttribute(
      "href",
      expect.stringContaining("mailto:info@ssgianalytics.com")
    );
  });

  test("Service delivery process and offering detail pages render cleanly", () => {
    window.history.pushState({}, "", "/services/data-sciences");
    render(<App />);
    expect(screen.getByRole("tabpanel")).toHaveTextContent(/Key Activities/i);
    fireEvent.click(screen.getByRole("tab", { name: /2\. Pipeline & Cleansing/i }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent(/2\. Pipeline & Cleansing/i);

    fireEvent.click(screen.getByRole("link", { name: /Business & KPI Analytics/i }));
    expect(screen.getByRole("heading", { level: 1, name: /Business & KPI Analytics/i })).toBeInTheDocument();
  });

  test("Careers validates PDF resume and navigates cleanly to Thank You page", async () => {
    window.history.pushState({}, "", "/careers");
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: /SAP UI5 \(Front end\) Developer/i }));
    fireEvent.click(screen.getByRole("button", { name: /Apply Now/i }));

    const fileInput = screen.getByLabelText(/Upload Resume/i);
    fireEvent.change(fileInput, {
      target: { files: [new File(["text"], "notes.txt", { type: "text/plain" })] },
    });
    expect(screen.getByRole("alert")).toHaveTextContent(/valid PDF/i);

    fireEvent.change(fileInput, {
      target: { files: [new File(["%PDF-1.4"], "resume.pdf", { type: "application/pdf" })] },
    });
    fireEvent.change(screen.getByPlaceholderText("Full Name"), { target: { value: "Hasim Khan" } });
    fireEvent.change(screen.getByPlaceholderText("Email"), { target: { value: "hasim@example.com" } });
    fireEvent.change(screen.getByPlaceholderText("Phone"), { target: { value: "9113059121" } });
    fireEvent.click(screen.getByRole("button", { name: /Submit Application/i }));

    expect(await screen.findByRole("heading", { name: /Thank You!/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Send Resume PDF via Email/i })).toBeInTheDocument();
  });

  test("Navbar social links, Chatbot, and Cookie consent banner work properly", () => {
    render(<App />);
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
    const dialog = screen.getByRole("dialog", { name: /SSGI Analytics Support Assistant/i });
    expect(dialog).toHaveTextContent("+91 9113059121");

    fireEvent.change(screen.getByLabelText(/Ask SSGI Analytics Assistant/i), {
      target: { value: "Tell me about SAP Services" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Send chat message/i }));
    expect(dialog).toHaveTextContent(/SAP Consulting/i);

    fireEvent.click(screen.getByRole("button", { name: /Accept Cookies/i }));
    expect(window.localStorage.getItem("ssgi_cookie_consent")).toBe("accepted");
  });
});
