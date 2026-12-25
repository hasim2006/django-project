export const SITE_INFO = {
  companyName: "SSGI Analytics",
  phoneDisplay: "+91 9113059121",
  phoneHref: "tel:+919113059121",
  email: "info@ssgianalytics.com",
  emailHref: "mailto:info@ssgianalytics.com",
  supportHours: "Mon – Sat, 9:30 AM – 6:30 PM IST",
  officeTitle: "Head Office (Bengaluru, India)",
  officeAddress: "#402, 4th Floor, ECC Road, WhiteField, Bangalore, 560066",
  facebookUrl:
    process.env.REACT_APP_FACEBOOK_URL || "https://www.facebook.com/",
  linkedinUrl:
    process.env.REACT_APP_LINKEDIN_URL || "https://www.linkedin.com/",
  web3formsKey: (process.env.REACT_APP_WEB3FORMS_KEY || "").trim(),
  formspreeEndpoint: (process.env.REACT_APP_FORMSPREE_ENDPOINT || "").trim(),
  careersFormspreeEndpoint: (
    process.env.REACT_APP_CAREERS_FORMSPREE_ENDPOINT || ""
  ).trim(),
};
