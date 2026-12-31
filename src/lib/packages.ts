// What each package contains. This is the one place to change it: the homepage, the pricing page and the booking notes read from here.

export const PRICE = "Priced after your free call";

export const PACKAGES = [
  {
    name: "First site", fit: "For a business with no website, or one that needs replacing.",
    points: ["Up to five pages, written for you", "A design drawn for your business", "Tap to call and a contact form", "Google Business Profile set up", "Launched on your own domain"],
    choose: "You need to look real, be found and be easy to call.",
    plan: ["Up to five pages, written for you", "A design drawn for your business", "Tap to call and a contact form", "Google Business Profile set up"],
  },
  {
    name: "Full site", fit: "For a business that wants a page for every job it wants more of.",
    points: ["Everything in First site", "A page for every service", "One useful tool made for your trade", "Booking that reaches your phone", "Every call and form tracked"],
    choose: "You want calls for particular jobs, not just any call.",
    plan: ["A page for every service, written for you", "A design drawn for your business", "Tap to call and a contact form", "Google Business Profile set up", "Every call and form tracked", "Old addresses moved to new pages"],
  },
  {
    name: "Site and app", fit: "For a business that runs on text messages and whiteboards.",
    points: ["Everything in Full site", "An app for your crew, or a portal for your clients", "A sign in for each person", "Connected to software you use, where it allows it", "A support plan in writing"],
    choose: "Customers already find you. Keeping up with them is the hard part.",
    plan: ["A page for every service, written for you", "A design drawn for your business", "Tap to call and a contact form", "Google Business Profile set up", "Every call and form tracked", "Old addresses moved to new pages", "A support plan in writing"],
  },
];

// `from` is the first package that already includes the extra. 3 means none of them does.
export const EXTRAS = [
  { name: "More pages", from: 1, line: "Extra pages beyond the first five", silent: true }, // packages that include it already say so
  { name: "One useful tool", from: 1, line: "One useful tool made for your trade" },
  { name: "Online booking", from: 1, line: "Booking that reaches your phone" },
  { name: "Pages for your ads", from: 3, line: "A landing page for each ad" },
  { name: "Another language", from: 3, line: "Every page in a second language" },
  { name: "An app or a portal", from: 2, line: "An app for your crew, or a portal for your clients" },
];

type Cell = boolean | string;
const all: Cell[] = [true, true, true], two: Cell[] = [false, true, true], top: Cell[] = [false, false, true];

export const COMPARE: { title: string; rows: [string, Cell[]][] }[] = [
  { title: "Planning and words", rows: [["A written plan with one price", all], ["An interview, then every page written for you", all], ["Pages", ["Up to 5", "One per service", "One per service"]], ["Sites and colours you like, used as a starting point", all]] },
  { title: "Design and build", rows: [["A design drawn from an empty page", all], ["Built for phones first, then desktop", all], ["Works with a keyboard and a screen reader", all], ["Photos chosen and corrected", all], ["One useful tool made for your trade", two]] },
  { title: "Being found", rows: [["Google Business Profile completed", all], ["A page title written for every search", all], ["Listings matched on Google, Bing and Apple Maps", two], ["Old addresses sent to the new pages", two]] },
  { title: "Turning visits into calls", rows: [["Tap to call and a contact form", all], ["Online booking", two], ["Tracking for every call and form", two]] },
  { title: "The app", rows: [["An app for your crew, or a portal for clients", top], ["A sign in for each person", top], ["Connected to software you use, where it allows it", top]] },
  { title: "After launch", rows: [["Domain, site and accounts in your name", all], ["We show you how to edit prices, hours and team", all], ["A support plan in writing", top]] },
];
