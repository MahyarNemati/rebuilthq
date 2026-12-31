// House style for visible copy: plain sentences, no dashes or hyphens.

// Set NEXT_PUBLIC_CONTACT_EMAIL in Vercel to show an email address on the site.
// Until then every contact path goes through the project form.
// The phone, address and Google Maps link work the same way: real details only, hidden until set.
const phone = process.env.NEXT_PUBLIC_CONTACT_PHONE || "";
export const SITE = {
  name: "Rebuilth",
  url: "https://rebuilth.com",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  phone,
  tel: phone && `tel:${phone.replace(/[^\d+]/g, "")}`, // the tap to call link
  address: process.env.NEXT_PUBLIC_CONTACT_ADDRESS || "",
  maps: process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL || "",
  tagline: "Websites and apps for local businesses, clinics and tech companies",
  description:
    "Rebuilth designs and builds websites and apps for law firms, clinics, restaurants, tech companies and trades. Type your name and see yours rebuilt.",
};

// The menu in the header.
export const NAV = [
  { href: "/work", label: "Work" },
  { href: "/#steps", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/#faq", label: "Questions" },
];

// Every page about the company, listed in the footer.
export const PAGES = [
  { href: "/websites", label: "Websites" },
  { href: "/apps", label: "Apps" },
  { href: "/work", label: "Work" },
  { href: "/pricing", label: "Pricing" },
  { href: "/audit", label: "Free audit" },
];
