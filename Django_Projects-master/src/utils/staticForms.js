import { SITE_INFO } from "../config/siteConfig";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email) {
  return EMAIL_REGEX.test(String(email || "").trim());
}

export function isValidPhone(phone) {
  const digits = String(phone || "").replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export function buildMailtoHref(subject, body) {
  const params = new URLSearchParams({ subject, body });
  return `mailto:${SITE_INFO.email}?${params.toString()}`;
}

async function postForm(url, body, isJson = true) {
  const res = await fetch(url, {
    method: "POST",
    headers: isJson ? { "Content-Type": "application/json", Accept: "application/json" } : { Accept: "application/json" },
    body: isJson ? JSON.stringify(body) : body,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.success === false) {
    throw new Error(data.message || "Unable to submit right now.");
  }
}

export async function submitStaticInquiry({ name, email, phone, subject, message }) {
  const payload = {
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    subject: subject.trim(),
    message: message.trim(),
  };

  if (SITE_INFO.web3formsKey) {
    await postForm("https://api.web3forms.com/submit", {
      access_key: SITE_INFO.web3formsKey,
      from_name: SITE_INFO.companyName,
      ...payload,
      subject: `[${SITE_INFO.companyName}] ${payload.subject}`,
    });
    return { deliveredBy: "web3forms" };
  }

  if (SITE_INFO.formspreeEndpoint) {
    await postForm(SITE_INFO.formspreeEndpoint, payload);
    return { deliveredBy: "formspree" };
  }

  return {
    deliveredBy: "mailto",
    mailtoHref: buildMailtoHref(
      `[Inquiry] ${payload.subject}`,
      `Name: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone}\n\n${payload.message}`
    ),
  };
}

export async function submitStaticApplication({
  jobTitle,
  jobCode,
  fullName,
  email,
  phone,
  experienceYears,
  currentLocation,
  message,
  resumeFile,
}) {
  const endpoint = SITE_INFO.careersFormspreeEndpoint || SITE_INFO.formspreeEndpoint;
  const resumeName = resumeFile?.name || "";

  if (endpoint) {
    const data = new FormData();
    data.append("job_title", jobTitle);
    data.append("job_code", jobCode);
    data.append("full_name", fullName.trim());
    data.append("email", email.trim());
    data.append("phone", phone.trim());
    if (experienceYears !== "") data.append("experience_years", String(experienceYears).trim());
    if (currentLocation.trim()) data.append("current_location", currentLocation.trim());
    if (message.trim()) data.append("message", message.trim());
    if (resumeFile) data.append("resume", resumeFile);
    await postForm(endpoint, data, false);
    return { deliveredBy: "formspree", resumeName };
  }

  const summary =
    `Role: ${jobTitle} (${jobCode})\nCandidate: ${fullName.trim()}\nEmail: ${email.trim()}\nPhone: ${phone.trim()}` +
    (experienceYears !== "" ? `\nExperience: ${experienceYears} yrs` : "") +
    (currentLocation.trim() ? `\nLocation: ${currentLocation.trim()}` : "") +
    (resumeName ? `\nResume PDF: ${resumeName}` : "") +
    (message.trim() ? `\n\n${message.trim()}` : "");

  if (SITE_INFO.web3formsKey) {
    await postForm("https://api.web3forms.com/submit", {
      access_key: SITE_INFO.web3formsKey,
      from_name: SITE_INFO.companyName,
      subject: `[Careers] ${jobTitle} (${jobCode}) - ${fullName.trim()}`,
      name: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      message: summary,
    });
  }

  return {
    deliveredBy: SITE_INFO.web3formsKey ? "web3forms" : "mailto",
    resumeName,
    mailtoHref: buildMailtoHref(
      `Job Application: ${jobTitle} (${jobCode}) - ${fullName.trim()}`,
      `${summary}\n\nPlease attach ${resumeName || "your resume PDF"} before sending.`
    ),
  };
}
