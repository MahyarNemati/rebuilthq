// Shared site content — used by the homepage and by the JSON-LD in layout.tsx,
// so search engines and AI assistants read exactly what visitors read.

export const SITE = {
  name: "RebuiltHQ",
  url: "https://rebuilth.com",
  email: "hello@rebuilthq.com",
  tagline: "Multilingual websites & AI search visibility for law firms",
  description:
    "RebuiltHQ builds multilingual law firm websites and gets attorneys found on Google, ChatGPT, Perplexity, Gemini and Google AI Overviews by clients searching in Spanish, Portuguese, Chinese, Tagalog and more.",
};

export const LANGUAGES = [
  {
    code: "es",
    name: "Spanish",
    native: "Español",
    speakers: "~42M",
    speakersNote: "speak Spanish at home in the U.S.",
    markets: ["Los Angeles", "Houston", "Miami", "New York", "Phoenix", "Dallas", "Chicago"],
    search: "abogado de accidentes cerca de mí",
    searchEn: "accident lawyer near me",
  },
  {
    code: "pt",
    name: "Portuguese",
    native: "Português",
    speakers: "Growing",
    speakersNote: "Brazilian, Portuguese & Cape Verdean communities",
    markets: ["Boston", "Framingham", "Newark", "Orlando", "Miami", "Danbury"],
    search: "advogado de imigração que fala português",
    searchEn: "immigration lawyer who speaks Portuguese",
  },
  {
    code: "zh",
    name: "Chinese",
    native: "中文",
    speakers: "~3.5M",
    speakersNote: "speak Mandarin or Cantonese at home",
    markets: ["New York (Flushing)", "San Francisco", "San Gabriel Valley", "Seattle", "Boston"],
    search: "附近会说中文的律师",
    searchEn: "Chinese-speaking lawyer nearby",
  },
  {
    code: "tl",
    name: "Filipino",
    native: "Tagalog",
    speakers: "~1.7M",
    speakersNote: "speak Tagalog or Filipino at home",
    markets: ["Los Angeles", "San Diego", "Bay Area", "Honolulu", "Las Vegas", "Jersey City"],
    search: "abogado na nagsasalita ng Tagalog",
    searchEn: "lawyer who speaks Tagalog",
  },
];

export const MORE_LANGUAGES = [
  "Tiếng Việt",
  "한국어",
  "Kreyòl Ayisyen",
  "العربية",
  "Русский",
  "Polski",
  "Français",
  "हिन्दी",
  "ਪੰਜਾਬੀ",
];

export const PRACTICE_AREAS = [
  "Immigration",
  "Personal Injury",
  "Family Law",
  "Criminal Defense",
  "Workers' Comp",
  "Employment",
  "Estate Planning",
  "Bankruptcy",
  "Real Estate",
  "Business Law",
];

export const FAQS = [
  {
    q: "Who do you work with?",
    a: "Law firms and solo attorneys who serve clients in a language other than English — Spanish, Portuguese, Chinese (Mandarin or Cantonese), Tagalog/Filipino, and others. If someone at your firm speaks your clients' language, we make sure those clients can find you.",
  },
  {
    q: "What is AI search optimization (GEO)?",
    a: "More people now ask ChatGPT, Perplexity, Gemini or Google's AI Overviews for a lawyer instead of scrolling through ten blue links. Those assistants recommend firms they can clearly understand and verify. Generative engine optimization (GEO) means structuring your website, profiles, reviews and content so AI assistants can read, trust and cite your firm — in every language you serve.",
  },
  {
    q: "Do you just run my site through Google Translate?",
    a: "No. Machine-translated pages read badly to clients and rank poorly. We build real pages for each language, written or reviewed by native speakers, with the legal terms your clients actually search for. You review and approve everything before it goes live.",
  },
  {
    q: "Can you guarantee I'll show up in ChatGPT or rank #1 on Google?",
    a: "No honest agency can guarantee rankings or AI recommendations — and lawyer advertising rules discourage those kinds of promises anyway. What we do is build every signal these systems rely on, then track where you appear each month across Google and the major AI assistants, in each language.",
  },
  {
    q: "Is this compliant with attorney advertising rules?",
    a: "We write with bar advertising rules in mind: no guaranteed outcomes, no misleading claims, no 'specialist' language unless you're certified, and the disclaimers your state requires. You stay in control — nothing publishes without your approval, and final compliance responsibility stays with your firm.",
  },
  {
    q: "How do the leads reach me?",
    a: "Calls, form submissions and after-hours intake messages go straight to you — by phone, text or email, tagged with the language and where the lead came from. You own every lead; we never share or resell them.",
  },
  {
    q: "I already have a website. Do I need a new one?",
    a: "Not always. Your free audit tells you whether we can add language sections and AI-search structure to your current site, or whether a rebuild will get you there faster. Either way, you keep your domain.",
  },
  {
    q: "How long does it take?",
    a: "A new multilingual site typically launches in a few weeks. Local and AI search visibility builds over the following months as your pages, profiles and reviews are discovered and trusted.",
  },
];
