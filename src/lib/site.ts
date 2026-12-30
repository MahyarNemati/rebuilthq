// House style for visible copy: plain sentences, no dashes or hyphens.

// Set NEXT_PUBLIC_CONTACT_EMAIL in Vercel to show an email address on the site.
// Until then every contact path goes through the project form.
export const SITE = {
  name: "Rebuilth",
  url: "https://rebuilth.com",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  tagline: "Websites and apps for law firms, contractors and the trades",
  description:
    "Rebuilth designs and builds websites and apps for law firms, renovation companies, plumbers, electricians, HVAC and landscaping businesses. Type your business name and see it rebuilt.",
};

export const NAV = [
  { href: "/websites", label: "Websites" },
  { href: "/apps", label: "Apps" },
  { href: "/work", label: "Work" },
  { href: "/audit", label: "Free audit" },
];
