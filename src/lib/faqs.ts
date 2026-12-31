export type Question = { q: string; a: string; points?: { t: string; b: string }[] };

// `a` is the short answer, shown large. `points` are the details under it.
export const FAQS: Question[] = [
  { q: "What does it cost?", a: "One price, in writing, before any work starts.", points: [
    { t: "What moves it", b: "How many pages you need, whether there's an app, and what has to connect to software you already use." },
    { t: "When you know it", b: "After the first call you get a written plan with the price on it." },
    { t: "When work starts", b: "Only when you approve that plan." },
  ] },
  { q: "How long does it take?", a: "A website usually launches within a few weeks.", points: [
    { t: "What decides it", b: "The number of pages, and how quickly you can review the draft." },
    { t: "If there's an app", b: "It takes longer. The written plan gives you the dates." },
  ] },
  { q: "How much of my time will it take?", a: "About an hour to talk, then a look at the draft.", points: [
    { t: "You", b: "One good conversation, then a review before launch." },
    { t: "Us", b: "The writing, the design, the setup and the technical work." },
  ] },
  { q: "Who owns the website?", a: "You do, from the first day.", points: [
    { t: "In your name", b: "The domain, the hosting, the words and the accounts." },
    { t: "Every inquiry", b: "Goes straight to you. We never sit in between." },
    { t: "If you leave", b: "You take all of it with you." },
  ] },
  { q: "Can I send you sites I like?", a: "Yes, and it helps. It's optional.", points: [
    { t: "Send up to three", b: "A link is enough. A line about what you like in it is even better." },
    { t: "Pick some colours", b: "Choose a theme when you book, or send your logo and we'll match it." },
    { t: "Nothing in mind?", b: "Then we start from your business and your customers." },
  ] },
  { q: "Can I change the site myself?", a: "Yes. We set up editing for the parts that change.", points: [
    { t: "You change", b: "Prices, hours, projects and team. We show you how." },
    { t: "We change", b: "Anything bigger. Send us a note." },
  ] },
  { q: "Will I be first on Google?", a: "Nobody honest can promise that.", points: [
    { t: "What we build", b: "Fast pages, one clear page for each service, correct business details and a complete Google Business Profile." },
    { t: "What you see", b: "We show you where you appear, so you can judge the work yourself." },
  ] },
  { q: "Will I lose the ranking I have?", a: "Not if the move is done carefully.", points: [
    { t: "Before", b: "We list every address on your old site." },
    { t: "At launch", b: "Each one is sent to its new page, so links and rankings carry over." },
  ] },
  { q: "Do I need good photos?", a: "They help. You can start without them.", points: [
    { t: "If you have some", b: "We choose the strongest and correct the light." },
    { t: "If you have none", b: "We design around drawings, type and useful tools, as the examples show." },
  ] },
  { q: "My trade isn't on the list. Can you help?", a: "Probably, yes.", points: [
    { t: "The test", b: "If your customers search before they call, the same approach works." },
    { t: "What to do", b: "Book a call and tell us what you do." },
  ] },
];

const asked = (q: string) => FAQS.find((f) => f.q === q)!;

export const PRICING_FAQS: Question[] = [
  { q: "Which package should I choose?", a: "Start with the one that fixes today's problem.", points: [
    { t: "First site", b: "You have no website, or you're embarrassed by the one you have." },
    { t: "Full site", b: "You want calls for particular jobs, and each one needs its own page." },
    { t: "Site and app", b: "Customers already find you. Keeping up with them is the hard part." },
  ] },
  asked("What does it cost?"),
  { q: "What happens after launch?", a: "We agree on it in writing before we launch.", points: [
    { t: "Websites", b: "You can edit the parts that change. For anything bigger, send us a note." },
    { t: "Apps", b: "Phones and browsers change, so apps need care. The support plan says what's covered." },
    { t: "If you'd rather leave", b: "The site, the code and the accounts are yours." },
  ] },
  { q: "Why not just buy software that exists?", a: "Often you should, and we'll say so.", points: [
    { t: "When to buy", b: "The software already fits how you work." },
    { t: "When to build", b: "You pay for a big system to use a tenth of it, or the way you work is why customers choose you." },
  ] },
  asked("How long does it take?"),
  asked("Who owns the website?"),
];
