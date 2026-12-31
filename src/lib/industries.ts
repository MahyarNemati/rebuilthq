// One entry per industry page. Every page carries its own substance (how those customers
// search, which pages the site needs, which app helps), so these are not template pages
// with the trade name swapped. Keep it that way when adding a new one.

export type IndustryKey = "law" | "renovation" | "plumbing" | "electrical" | "hvac" | "landscaping" | "dental" | "medspa" | "restaurant" | "tech" | "auto";

export type Industry = {
  key: IndustryKey;
  slug: string;
  name: string;        // Law firms
  tab: string;         // Law
  noun: string;        // law firm
  line: string;        // one line for the industry index
  meta: { title: string; description: string };
  h1: string;
  sub: string;
  ad: { h1: string; sub: string; points: string[] };
  before: { title: string; items: { t: string; b: string }[] };
  searches: { title: string; intro: string; rows: { q: string; page: string; job: string; win: string }[] }; // win: the work that page is built to bring in
  feature: { title: string; body: string };
  app: { title: string; body: string; points: string[] };
  faqs: { q: string; a: string }[];
};

export const INDUSTRIES: Industry[] = [
  {
    key: "law",
    slug: "law-firm-websites",
    name: "Law firms",
    tab: "Law",
    noun: "law firm",
    line: "Pages that answer a frightened person's first question.",
    meta: {
      title: "Law Firm Website Design for Attorneys | Rebuilth",
      description: "Law firm websites written, designed and launched for you, with a page for each practice area, client intake and attorney advertising rules in mind.",
    },
    h1: "Law firm websites that answer the first question.",
    sub: "People look for a lawyer on one of the worst days of their life. We write, design and launch a site that tells them what to do next, then makes it easy to reach you.",
    ad: {
      h1: "A new website for your law firm, written and built for you.",
      sub: "Practice area pages, client intake and your Google profile, handled in one project. You review and approve every page.",
      points: ["We interview you for about an hour, then write every page", "Written with attorney advertising rules in mind", "You own the domain, the site and every inquiry"],
    },
    before: {
      title: "What a client does before they call a lawyer",
      items: [
        { t: "They describe what happened", b: "Nobody in trouble thinks in practice areas. They think “I was hit by a truck” or “my landlord locked me out.” Your site should be organized around those words and lead to the right practice area from there." },
        { t: "They look you up by name", b: "Even a referral gets checked. If the search finds a thin directory listing, the next firm gets the call. Attorney profiles with a real background do more here than any slogan." },
        { t: "They worry about the bill", b: "Cost stops more people from calling than anything else. Saying plainly how you charge, and that the first conversation is free if it is, removes the biggest reason to wait." },
        { t: "They reach out after hours", b: "Evenings and weekends are when people have time to deal with it. A short intake form that lands on your phone holds the conversation until morning." },
      ],
    },
    searches: {
      title: "The searches your site should answer",
      intro: "Each of these deserves its own page. One general page called Services cannot answer all of them well.",
      rows: [
        { q: "what to do after a car accident", page: "Car accidents", job: "Give the first steps, then offer a free case review", win: "A case review request" },
        { q: "how much does a divorce cost", page: "Divorce and separation", job: "Explain your fees and what makes a case simple or complex", win: "A first consultation" },
        { q: "do I need a will or a trust", page: "Wills and trusts", job: "Answer it honestly, with a short comparison", win: "An estate planning client" },
        { q: "arrested for the first time", page: "Criminal defense", job: "Show a phone number first, everything else second", win: "The first call they make" },
        { q: "abogado de inmigración cerca de mí", page: "Immigration, in Spanish", job: "A full page in the client's language, not a machine translation", win: "An inquiry in Spanish" },
      ],
    },
    feature: {
      title: "Try it: tell the firm what happened",
      body: "This firm opens with a question instead of a slogan. Choose a situation and the page answers with first steps, what to bring and how fees work.",
    },
    app: {
      title: "A client portal that cuts down the “any news?” calls",
      body: "Most calls to a law office ask the same thing: what is happening with my case? A private app answers it before the phone rings.",
      points: ["A plain language timeline of the case", "Documents to read and sign from a phone", "Messages kept in one place, attached to the matter"],
    },
    faqs: [
      { q: "Is the website compliant with attorney advertising rules?", a: "We write with bar advertising rules in mind: no guaranteed outcomes, no misleading claims, no specialist language unless you are certified, and the disclaimers your state requires. Nothing goes live without your approval, and final compliance responsibility stays with your firm." },
      { q: "How much of my time does this take?", a: "Plan on one conversation of about an hour so we can write your pages, then a review of the draft before launch. We do the writing, design, setup and technical work." },
      { q: "Do you work with my practice area?", a: "Yes. We build for solo attorneys and firms in personal injury, criminal defense, family law, immigration, estate planning, business law, employment, real estate, bankruptcy and workers' compensation." },
      { q: "Can the site be in another language too?", a: "Yes. If you serve clients in Spanish, Portuguese, Chinese, Tagalog or another language, we build full pages in that language, written or reviewed by native speakers." },
      { q: "Do you set up legal directories?", a: "Yes. We make sure your details match on your Google Business Profile, Avvo, Justia, Bing Places and Apple Maps, so every source agrees about your firm." },
    ],
  },
  {
    key: "dental",
    slug: "dental-websites",
    name: "Dental clinics",
    tab: "Dental",
    noun: "dental clinic",
    line: "Tell a nervous person what it is, what it costs and when you can see them.",
    meta: {
      title: "Dental Website Design for Clinics | Rebuilth",
      description: "Dental websites that answer pain, cost and fear before the first call, with a page per treatment and online booking.",
    },
    h1: "Dental websites for people who have been putting it off.",
    sub: "Most new patients arrive worried about the pain, the bill or both. We build sites that answer those two questions plainly, then offer a time.",
    ad: {
      h1: "A dental website that fills the chairs you have open.",
      sub: "Treatment pages, plain prices and booking that knows the difference between a toothache and a cleaning.",
      points: ["A page for every treatment you want more of", "Urgent and routine visits booked separately", "You own the domain, the site and every inquiry"],
    },
    before: {
      title: "What a patient does before they book",
      items: [
        { t: "They wait, then it hurts", b: "People put off the dentist until a tooth decides for them. A page that says how urgent it is, and what helps tonight, is the first one they trust." },
        { t: "They worry about the bill", b: "Dental prices feel like a secret. A starting price, and what a typical plan leaves for the patient to pay, removes the biggest reason to keep waiting." },
        { t: "They look for a kind face", b: "Fear is common and rarely mentioned. Say how you numb, whether you stop when asked and who they'll meet. It does more than a photo of the chair." },
        { t: "They book at night", b: "Phones are off when people finally decide. Real open times on the page turn that decision into an appointment before they change their mind." },
      ],
    },
    searches: {
      title: "The searches your site should answer",
      intro: "Someone in pain and someone choosing implants need different pages. Each of these deserves its own.",
      rows: [
        { q: "tooth hurts when I bite down", page: "Emergency visits", job: "Say how urgent it is, then show today's open times", win: "A same day patient" },
        { q: "dental implant cost", page: "Dental implants", job: "Explain the stages, the price of each and how to spread it", win: "An implant consultation" },
        { q: "dentist for nervous adults", page: "Nervous patients", job: "Describe the first visit minute by minute", win: "A patient who stays for years" },
        { q: "how much is a cleaning without insurance", page: "Prices", job: "One table, no phone call needed", win: "A new patient cleaning" },
        { q: "clear aligners for crowded teeth", page: "Clear aligners", job: "Show who they suit and who they don't", win: "An aligner consultation" },
      ],
    },
    feature: {
      title: "Try it: point to the tooth that hurts",
      body: "Press a tooth and say what it feels like. The clinic tells you how soon to come in, what helps tonight and what you'd pay with your own coverage, then offers real open times.",
    },
    app: {
      title: "Fewer empty chairs, fewer phone calls",
      body: "Most calls to a front desk are about moving a visit. A small app lets patients do it themselves and offers the gap to someone who's waiting.",
      points: ["Patients move their own visit from their phone", "Aftercare for each day, not one sheet of paper", "A waiting list that fills a cancelled hour"],
    },
    faqs: [
      { q: "Can patients book straight into our practice software?", a: "Often, yes. It depends on the system you use and what it allows. We check that before we quote, and if a direct link isn't possible we build a request form your desk confirms." },
      { q: "How do you handle health information in forms?", a: "We keep the public forms short and ask only for what's needed to book. Anything medical belongs in a system built for it, so we connect to yours or recommend one, with the privacy law where you practice in mind." },
      { q: "Should we publish prices?", a: "We recommend starting prices with a note on what changes them. Patients who can see a number call with better questions, and your desk spends less time on the phone." },
      { q: "Can we show before and after photos?", a: "Where your regulator allows it and the patient has agreed in writing. We design the page so photos can be added, labeled and removed easily." },
    ],
  },
  {
    key: "medspa",
    slug: "med-spa-websites",
    name: "Med spas",
    tab: "Med spa",
    noun: "med spa",
    line: "Sell the right treatment at the right time, not the biggest menu.",
    meta: {
      title: "Med Spa Website Design for Aesthetic Clinics | Rebuilth",
      description: "Med spa websites with honest treatment pages, downtime, prices and online booking. Try a live example that plans treatments backward from a date.",
    },
    h1: "Med spa websites that know when the wedding is.",
    sub: "New med spas keep opening, and most of their menus look the same. We build sites that help a client choose well, plan the timing and come back.",
    ad: {
      h1: "A med spa website that books the right treatment.",
      sub: "Clear treatment pages, real downtime and online booking that turns first visits into plans.",
      points: ["Treatment pages in plain words, with downtime and price", "Booking and memberships on the site", "You own the domain, the site and every inquiry"],
    },
    before: {
      title: "What a client wants to know first",
      items: [
        { t: "Will I look like myself?", b: "The biggest fear is looking done. Say how you decide on an amount, what you refuse to do and who holds the needle, with their training." },
        { t: "How long will I look red?", b: "Downtime decides the booking. A clear answer for each treatment, in days, saves a bad surprise the week before something important." },
        { t: "What does it cost?", b: "Hidden prices send people to the clinic that shows them. A starting price per treatment, and what a full course adds up to, is enough." },
        { t: "When should I start?", b: "Most good results need weeks. A site that counts back from the date sells a plan, and a plan brings the client back." },
      ],
    },
    searches: {
      title: "The searches your site should answer",
      intro: "People research for weeks before they book. Meet them with answers, one treatment per page.",
      rows: [
        { q: "how long before a wedding should I get botox", page: "Event planning", job: "Count back from the date and offer the first visit", win: "A client with a full plan" },
        { q: "chemical peel downtime", page: "Peels", job: "Show day by day what to expect", win: "A peel booking" },
        { q: "microneedling price", page: "Microneedling", job: "One visit, a full course and what each includes", win: "A course of three" },
        { q: "laser hair removal how many sessions", page: "Laser hair removal", job: "Explain the spacing and why it can't be rushed", win: "A six visit package" },
        { q: "first time filler what to ask", page: "First visit", job: "List the questions, then answer them yourself", win: "A first consultation" },
      ],
    },
    feature: {
      title: "Try it: start with the date",
      body: "Pick the day you want to look your best. The studio works backward, shows which treatments still have time and removes the ones that aren't safe for you.",
    },
    app: {
      title: "A plan clients can follow between visits",
      body: "Results depend on what happens at home. An app for your clients keeps the next visit, the aftercare and the questions in one place.",
      points: ["Aftercare for today, not a leaflet", "The next visit booked at the right interval", "Questions to the nurse in one thread"],
    },
    faqs: [
      { q: "Do you know the advertising rules for treatments?", a: "We write with them in mind: no promised results, no pressure, and brand names only where they're allowed. The rules differ by state and province, so nothing goes live without your approval and your medical director's." },
      { q: "Can clients buy a package or membership online?", a: "Yes. They can pay a deposit, buy a course or join a membership by card. Treatments that need an assessment stay behind a consultation." },
      { q: "Will it work with our booking system?", a: "Usually. We check what your current system allows and tell you before we quote if something can't be connected." },
      { q: "We only have a few client photos. Is that a problem?", a: "No. A few honest photos with the treatment, the number of visits and the time between them do more than a wall of close ups." },
    ],
  },
  {
    key: "restaurant",
    slug: "restaurant-websites",
    name: "Restaurants",
    tab: "Restaurants",
    noun: "restaurant",
    line: "The menu, the hours and a table, before they open another app.",
    meta: {
      title: "Restaurant Website Design and Booking | Rebuilth",
      description: "Restaurant websites with a menu people can read on a phone, table booking and direct orders. Try a live example that answers every diet at the table.",
    },
    h1: "Restaurant websites that settle where to eat.",
    sub: "Someone is standing on a sidewalk with a phone and three hungry friends. We build sites that give them the menu, the answer about the nut allergy and a table.",
    ad: {
      h1: "A restaurant website that books tables and takes orders.",
      sub: "A real menu, your own booking and direct orders, on a page that opens fast on a phone.",
      points: ["A menu you can change in a minute", "Bookings and orders that come straight to you", "You own the domain, the site and every inquiry"],
    },
    before: {
      title: "How a table gets decided",
      items: [
        { t: "They want the menu, not a file", b: "A PDF on a phone means pinching and squinting. A menu that is part of the page can be read, searched, translated and found on Google." },
        { t: "One person has an allergy", b: "Groups choose the place that can answer for everyone. If your site shows what each guest can eat, you're the easy choice." },
        { t: "They check if you're open", b: "Holiday hours that are wrong cost you the visit and the next one. Hours should live in one place and match your Google profile." },
        { t: "They book late", b: "Many tables are booked the same day or the day before. Show what's open tonight, and let people cancel without calling." },
      ],
    },
    searches: {
      title: "The searches your site should answer",
      intro: "People don't search for a restaurant. They search for tonight's situation.",
      rows: [
        { q: "gluten free pasta near me", page: "Menu by diet", job: "Show the dishes, and how the kitchen keeps them apart", win: "A table of four" },
        { q: "restaurants open now", page: "Hours and tonight", job: "Say if you're open, until when, and what's still free", win: "A walk in tonight" },
        { q: "private dining room for 20", page: "Private dining", job: "Photos, set menus, a price per person and open dates", win: "A booked event" },
        { q: "order takeout direct", page: "Takeout", job: "Your own order page, with a pickup time", win: "An order with no app fee" },
        { q: "office lunch catering", page: "Catering", job: "Trays by headcount, with how early to order", win: "A weekly catering client" },
      ],
    },
    feature: {
      title: "Try it: seat your friends",
      body: "Add the people coming and what each of them can't eat. The menu answers for the whole table, and the booking carries the note to the kitchen.",
    },
    app: {
      title: "Tonight's book, on the host's phone",
      body: "Paper books and sticky notes go wrong at seven thirty. A small app shows who is coming, who is late and who can't have nuts.",
      points: ["Allergies shown before the table sits down", "A waiting list that texts people when it's time", "Take a dish off the menu everywhere at once"],
    },
    faqs: [
      { q: "Can we change the menu ourselves?", a: "Yes. Dishes, prices, allergens and sold out items are fields you edit on a phone. The change shows on the site right away." },
      { q: "We use OpenTable, Resy or Toast. Do we have to leave?", a: "No. We can place your current booking or ordering on the site. If the fees bother you, we'll show you what your own version would take." },
      { q: "Can we take takeout orders without a delivery app?", a: "Yes. People order and pay on your page and pick a time. You can keep the delivery apps for new customers and send regulars to your own page." },
      { q: "Is the allergy information safe to rely on?", a: "The page shows what you enter for each dish and always tells guests to speak with staff. Your kitchen stays responsible for what's in the food, so we make the information easy to keep current." },
    ],
  },
  {
    key: "tech",
    slug: "tech-company-websites",
    name: "Tech companies",
    tab: "Tech",
    noun: "tech company",
    line: "Let people use the product before you ask for a meeting.",
    meta: {
      title: "Website Design for Tech and SaaS Companies | Rebuilth",
      description: "Websites for software and tech companies that say what the product does, show it working and publish the price. Try a live example you can use on your own data.",
    },
    h1: "Tech company websites that show the product working.",
    sub: "Buyers read three sites in ten minutes and can't tell them apart. We build ones that say what you do in a sentence and let people try it on the spot.",
    ad: {
      h1: "A website for your tech company that people understand.",
      sub: "A clear first sentence, a product they can touch and a price they can find.",
      points: ["We interview your team and your customers, then write it", "A working piece of your product on the homepage", "You own the domain, the site and every inquiry"],
    },
    before: {
      title: "What a buyer does before they book a demo",
      items: [
        { t: "They try to work out what you do", b: "“An intelligent platform for modern teams” could be anything. The first line should name the job, who has it and what changes." },
        { t: "They look for proof it works", b: "A video is a claim. Something they can press, with their own numbers or their own file, is proof." },
        { t: "They hunt for the price", b: "When there's no price, people assume it's too high and leave quietly. A range or a calculator keeps the right ones reading." },
        { t: "They forward it to someone", b: "The person who finds you rarely signs. Give them a security page, an integrations page and one short page they can send to their boss." },
      ],
    },
    searches: {
      title: "The searches your site should answer",
      intro: "Buyers search for the problem first and the category later. AI assistants quote whoever explained it best.",
      rows: [
        { q: "how to remove duplicate customers in a spreadsheet", page: "Free tool", job: "Solve it on the page, then mention the product", win: "A trial with real data" },
        { q: "best alternative to our current software", page: "Honest comparison", job: "Say who each one suits, including when it isn't you", win: "A buyer ready to switch" },
        { q: "does it work with Salesforce", page: "Integrations", job: "One page for each, with what syncs and how often", win: "A qualified demo" },
        { q: "software pricing per user", page: "Pricing", job: "Show the number, or a calculator that does", win: "A signup without a call" },
        { q: "is my data safe with this vendor", page: "Security", job: "Plain answers, with documents to download", win: "A yes from their IT team" },
      ],
    },
    feature: {
      title: "Try it: clean a real customer list",
      body: "This company sells one thing, finding duplicate customers, so the homepage does it. Edit the sample or paste your own list. It runs in your browser and gives you the clean file.",
    },
    app: {
      title: "See which customers need a call today",
      body: "Churn rarely comes as a surprise to everyone. A small internal app puts the quiet accounts, the open problems and the renewals on one screen.",
      points: ["Accounts sorted by who needs attention", "The reason next to the name, not a score", "The next step assigned before the meeting ends"],
    },
    faqs: [
      { q: "Can you build with the tools our team already uses?", a: "Yes. If your marketing team needs to publish without engineers, we set up editing for them. If your engineers want the code in your own repository, it goes there." },
      { q: "Our product is hard to explain. Can you write it?", a: "Yes, and that's most of the work. We interview your team and, if you agree, a few customers. The words usually come from the customers." },
      { q: "Can part of our product run on the site?", a: "Often. We pick the smallest useful piece, limit what it can touch and keep it separate from your live systems. Your engineers review it before launch." },
      { q: "Do you work with IT services and agencies too?", a: "Yes. For service firms the proof is different: response times, who answers, what a month includes and what it costs for a team of a given size." },
    ],
  },
  {
    key: "auto",
    slug: "auto-repair-websites",
    name: "Auto repair",
    tab: "Auto repair",
    noun: "auto repair shop",
    line: "Name the noise and the price, and the car comes to you.",
    meta: {
      title: "Auto Repair Shop Website Design | Rebuilth",
      description: "Websites for auto repair shops that explain the problem, show fair prices and book the drop off. Try a live example where you match the sound your car makes.",
    },
    h1: "Auto repair websites for people who expect to be ripped off.",
    sub: "Drivers arrive suspicious. We build sites that explain the likely problem, show the price before the visit and book the drop off, so trust starts before the keys change hands.",
    ad: {
      h1: "A website for your repair shop that earns the first visit.",
      sub: "Clear prices, honest explanations and online drop off for the jobs you want more of.",
      points: ["A page for every repair, with a price range", "Drop off times booked online", "You own the domain, the site and every inquiry"],
    },
    before: {
      title: "What a driver does before they pick a shop",
      items: [
        { t: "They describe a noise", b: "Nobody searches for a wheel bearing. They search for “humming that gets louder with speed.” Pages written that way bring in people your competitors miss." },
        { t: "They ask if it's safe to drive", b: "It's the first question and it's rarely answered. A plain yes, no or not far earns more trust than a coupon." },
        { t: "They check the price twice", b: "A range for the common jobs, with parts and labor shown apart, makes the estimate at the counter feel fair." },
        { t: "They need the car tomorrow", b: "Say how long it takes, whether you have a loaner and when they can leave the key. Those three lines decide it for people who work." },
      ],
    },
    searches: {
      title: "The searches your site should answer",
      intro: "Symptoms come first, repairs second. Your site needs both.",
      rows: [
        { q: "squealing when I brake", page: "Brakes", job: "Explain what it means and how long they have", win: "A brake job" },
        { q: "check engine light on what to do", page: "Warning lights", job: "Steady or flashing, and what each one costs to read", win: "A diagnostic visit" },
        { q: "is it safe to drive with a bad wheel bearing", page: "Wheels and bearings", job: "Answer it in the first line", win: "A tow to your shop" },
        { q: "oil change near me open saturday", page: "Oil and service", job: "Price, hours and a time to come in", win: "A regular customer" },
        { q: "mechanic second opinion", page: "Second opinions", job: "Say what you check and that you'll put it in writing", win: "The repair another shop quoted" },
      ],
    },
    feature: {
      title: "Try it: play the noise your car makes",
      body: "Press a sound and say when you hear it. The shop tells you the likely cause, whether to keep driving and what it costs for your kind of car.",
    },
    app: {
      title: "Approvals without the phone tag",
      body: "Cars sit on lifts while someone tries to reach the owner. An app sends the finding with a photo and a price, and gets a yes or no in minutes.",
      points: ["Each finding with a photo and a plain reason", "The driver approves the work line by line", "A written record of who agreed to what"],
    },
    faqs: [
      { q: "Won't prices on the site scare people off?", a: "Ranges bring in the people you want. Those who only want the cheapest will call around anyway, and the rest are relieved that someone finally said a number." },
      { q: "Can people book a drop off online?", a: "Yes. You choose the hours, how many cars a day and which jobs can be booked. Bigger problems go to a diagnostic visit first." },
      { q: "We have no website, only a Google listing. Where do we start?", a: "With five pages: what you fix, prices, hours and location, warning signs and a way to book. We connect your listing on the same day." },
      { q: "Does it connect to our shop software?", a: "In many cases. We check what your system allows before we quote, and tell you plainly if something has to stay separate." },
    ],
  },
  {
    key: "renovation",
    slug: "renovation-contractor-websites",
    name: "Renovation",
    tab: "Renovation",
    noun: "renovation company",
    line: "Let homeowners picture the job and the price before the site visit.",
    meta: {
      title: "Website Design for Renovation Contractors | Rebuilth",
      description: "Websites for renovation and remodeling contractors with project galleries, budget estimators and a client app for approvals. Try a live kitchen planner.",
    },
    h1: "Renovation websites that sell the job before the site visit.",
    sub: "A renovation is a long, expensive decision. We build sites that show your work properly, set the budget early and send you homeowners who are ready to talk.",
    ad: {
      h1: "A website for your renovation company that brings better leads.",
      sub: "Show your projects, set honest budgets and stop driving to quotes that were never going to happen.",
      points: ["Project pages for every job you are proud of", "A budget guide or estimator that filters out poor fits", "You own the domain, the site and every inquiry"],
    },
    before: {
      title: "How a homeowner chooses a renovator",
      items: [
        { t: "They collect pictures for months", b: "Kitchens and bathrooms get planned long before anyone calls. Project pages with the scope, the budget range and the before photos are what bring those people back." },
        { t: "They have no idea what it costs", b: "Most homeowners guess low. An honest range on the page spares you the site visit where the budget turns out to be a third of the real price." },
        { t: "They fear a job that never ends", b: "Everyone has heard the story. Showing how you schedule, how changes get approved and who is on site each day answers a worry they may not say out loud." },
        { t: "They compare three quotes", b: "The quote rarely explains itself. A site that shows what is included, down to demolition and disposal, lets a higher number make sense." },
      ],
    },
    searches: {
      title: "The searches your site should answer",
      intro: "Renovation searches start early and get specific. These pages meet people at each stage.",
      rows: [
        { q: "kitchen renovation cost", page: "Kitchen renovations", job: "Give real ranges by size and finish", win: "A lead who knows the budget" },
        { q: "small bathroom layout ideas", page: "Bathroom projects", job: "Show finished rooms with their floor plans", win: "A bathroom inquiry" },
        { q: "do I need a permit to finish my basement", page: "Basements and permits", job: "Explain what you handle with the city", win: "A basement project" },
        { q: "how long does a home addition take", page: "Additions", job: "Lay out the stages and typical weeks for each", win: "A serious addition inquiry" },
        { q: "renovation contractor near me", page: "Service area", job: "Name the towns you truly work in, with projects from each", win: "A site visit worth the drive" },
      ],
    },
    feature: {
      title: "Try it: choose a kitchen, watch the budget move",
      body: "This renovator lets visitors pick cabinets, counters and tile on a drawing of the room. The estimate changes as they go, and the choices arrive with the inquiry.",
    },
    app: {
      title: "A site diary your clients can open on their phone",
      body: "Renovations go wrong in text messages. A simple client app keeps progress, decisions and extra costs in one place, with a date on each.",
      points: ["Progress by room, with photos from the crew", "Decisions waiting for the client, with a deadline", "Change orders approved in writing before work starts"],
    },
    faqs: [
      { q: "We only have phone photos of our jobs. Is that enough?", a: "Often, yes. We choose the strongest ones, correct light and perspective, and design the project pages around what you have. For your best projects we can tell you exactly which photos are worth taking again." },
      { q: "Should we show prices?", a: "We recommend ranges with a clear explanation of what moves them. Homeowners who can't meet the range don't call, and the ones who do already know what to expect." },
      { q: "Is the estimator accurate?", a: "It uses the numbers you give us and always shows a range, never a quote. You can change the figures whenever your costs change." },
      { q: "Can the site handle several services and towns?", a: "Yes. Each service gets a real page. We only build town pages where you have projects to show, because thin copies of the same page hurt your ranking on Google." },
    ],
  },
  {
    key: "plumbing",
    slug: "plumber-websites",
    name: "Plumbing",
    tab: "Plumbing",
    noun: "plumbing company",
    line: "Water is on the floor. Your number has to be on the screen.",
    meta: {
      title: "Plumber Website Design That Gets the Call | Rebuilth",
      description: "Websites for plumbers with tap to call on every page, a page for each job, online booking and an app for your crew. Try a live plumbing website example.",
    },
    h1: "Plumber websites built for water on the floor.",
    sub: "Half your customers are in a hurry and holding a towel. The other half are pricing a water heater. We build sites that serve both, on a phone, in seconds.",
    ad: {
      h1: "A plumbing website that turns searches into calls.",
      sub: "Tap to call on every screen, a page for every job you want and online booking for the ones that can wait.",
      points: ["Your phone number is always one tap away", "Separate pages for emergencies and planned work", "You own the domain, the site and every inquiry"],
    },
    before: {
      title: "Two very different customers, one website",
      items: [
        { t: "The emergency wants a person", b: "They will not read. They need a number, your hours and whether you cover their street. All three belong at the top of the screen, on every page." },
        { t: "The planned job wants a price", b: "Water heaters, repiping and bathroom rough ins get compared over days. A starting price and a clear list of what is included wins these." },
        { t: "Both check that you're real", b: "License number, insurance and a photo of your actual van do more than a stock picture of a wrench. We put them where people look for them." },
        { t: "Some can wait until Thursday", b: "A dripping tap doesn't need a phone call. Letting people pick a time window fills quiet afternoons without tying up whoever answers the phone." },
      ],
    },
    searches: {
      title: "The searches your site should answer",
      intro: "Urgent and planned searches need different pages. Sending both to the homepage wastes the click.",
      rows: [
        { q: "burst pipe what to do", page: "Burst pipes and leaks", job: "Say where the shutoff is, then show the number", win: "The emergency call" },
        { q: "no hot water", page: "Water heaters", job: "Cover repair and replacement with starting prices", win: "A water heater job" },
        { q: "drain keeps clogging", page: "Drains and sewers", job: "Explain why it returns and what a camera inspection finds", win: "A camera inspection" },
        { q: "toilet running all night", page: "Fixtures and repairs", job: "Offer a booking window, no call needed", win: "A booking with no phone call" },
        { q: "24 hour plumber near me", page: "Emergency plumbing", job: "Nothing but hours, area and a call button", win: "The after hours call" },
      ],
    },
    feature: {
      title: "Try it: point to the problem",
      body: "This plumber shows a house with the walls off. Press any fixture to trace its pipe, see what to shut off and get a starting price and a time.",
    },
    app: {
      title: "The day's jobs on your crew's phones",
      body: "Addresses in texts, notes on paper and invoices at night. A small app built around how you already work puts all of it in one place.",
      points: ["Jobs in order, with directions and gate codes", "The customer is told when you're on the way", "Invoice and payment before you leave the driveway"],
    },
    faqs: [
      { q: "Can customers book online?", a: "Yes. You choose which jobs can be booked, which hours are open and how far you travel. Emergencies always go to the phone." },
      { q: "We already use Jobber, Housecall Pro or ServiceTitan. Will it connect?", a: "In most cases we can connect your booking form to the software you already use. We check your plan and its limits before we quote." },
      { q: "Will this work with Google Ads?", a: "Yes. Every job page can be used as the landing page for an ad about that job, so the ad and the page say the same thing. We also set up tracking for calls and forms." },
      { q: "Do you help with our Google Business Profile?", a: "Yes. For most plumbers the map listing brings as many calls as the website. We complete the profile, match your hours and services, and make it easy to ask customers for a review." },
    ],
  },
  {
    key: "electrical",
    slug: "electrician-websites",
    name: "Electrical",
    tab: "Electrical",
    noun: "electrical company",
    line: "Explain the panel upgrade before you have to on the driveway.",
    meta: {
      title: "Electrician Website Design for Contractors | Rebuilth",
      description: "Websites for electricians that explain panel upgrades, EV chargers and service calls, show your license and bring in planned work. Try a live load calculator.",
    },
    h1: "Electrician websites that explain the work.",
    sub: "Homeowners know they want a car charger. They don't know why it needs a new panel. We build sites that explain it clearly, so they call you already convinced.",
    ad: {
      h1: "An electrician website that brings in bigger jobs.",
      sub: "Clear pages for panels, chargers and rewiring, with your license on every screen and a call button that never scrolls away.",
      points: ["Pages for the profitable work you want more of", "License and insurance shown where people look", "You own the domain, the site and every inquiry"],
    },
    before: {
      title: "What people need to know before they call",
      items: [
        { t: "Is this dangerous?", b: "Flickering lights and warm outlets scare people. A page that says which signs mean call now, and which can wait, earns trust before you've said a word." },
        { t: "Why does it cost that much?", b: "A panel upgrade is invisible once it's done. Explaining permits, the utility and the inspection in plain words makes the price reasonable." },
        { t: "Are you licensed?", b: "This matters more for electricians than almost any other trade. Your license number belongs in the header, not hidden in a footer." },
        { t: "Do you do homes or businesses?", b: "A shop owner and a homeowner need different proof. Splitting the two early keeps both from leaving." },
      ],
    },
    searches: {
      title: "The searches your site should answer",
      intro: "The searches with the best jobs behind them are questions. Answer them better than anyone nearby.",
      rows: [
        { q: "ev charger installation cost", page: "EV chargers", job: "List what changes the price: distance, panel, permit", win: "A charger installation" },
        { q: "do I need a 200 amp panel", page: "Panel upgrades", job: "Let them check their own load, then offer a visit", win: "A panel upgrade visit" },
        { q: "breaker keeps tripping", page: "Troubleshooting", job: "Say what's safe to try and when to stop", win: "A service call" },
        { q: "knob and tube wiring insurance", page: "Rewiring older homes", job: "Speak to the insurance problem directly", win: "A rewiring job" },
        { q: "commercial electrician near me", page: "Commercial work", job: "Show the types of buildings and the certificates", win: "A commercial account" },
      ],
    },
    feature: {
      title: "Try it: switch on the house",
      body: "This electrician put a breaker panel on the homepage. Turn circuits on, watch the house light up and see when 100 amps stops being enough.",
    },
    app: {
      title: "Permits, photos and panel labels in one app",
      body: "Electrical jobs come with paperwork. An app made for your crew collects it while they're standing in front of the panel.",
      points: ["Photos saved to the job, before and after", "Inspection dates with reminders", "Quotes built on site from your own price list"],
    },
    faqs: [
      { q: "Is the load calculator a real code calculation?", a: "No, and the page says so. It's an estimate that helps a homeowner understand the question. The proper calculation stays with you, on site." },
      { q: "We want fewer small calls and more panels. Can the site do that?", a: "It can lean that way. We give the work you want its own pages, more space and its own ads, and send small jobs to a booking form with a clear minimum charge." },
      { q: "Can we show commercial and residential work together?", a: "Yes, with a clear split near the top. Each side gets its own proof, its own services and its own way to get in touch." },
      { q: "Do you write the technical content?", a: "We write it from a conversation with you, then you check it. You know the code, we make it readable." },
    ],
  },
  {
    key: "hvac",
    slug: "hvac-websites",
    name: "Heating and cooling",
    tab: "HVAC",
    noun: "heating and cooling company",
    line: "Busy in July, quiet in October. The site should work in both.",
    meta: {
      title: "HVAC Website Design for Heating and Cooling Companies | Rebuilth",
      description: "HVAC websites that handle the summer rush and fill the quiet months, with service pages, maintenance plans and online booking. Try a live example.",
    },
    h1: "HVAC websites for the rush and the quiet months.",
    sub: "The first heat wave fills your phone. The mild weeks don't. We build sites that move fast when it's urgent and sell maintenance when it isn't.",
    ad: {
      h1: "An HVAC website that keeps the schedule full all year.",
      sub: "Fast repair booking in peak season, maintenance plans and replacements the rest of the time.",
      points: ["A homepage that changes with the season", "Maintenance plans people can join online", "You own the domain, the site and every inquiry"],
    },
    before: {
      title: "The same customer, three times",
      items: [
        { t: "When it breaks", b: "It's 95 outside and the air is warm. They call the first company that clearly says it can come today. Speed and availability are the entire page." },
        { t: "When it's old", b: "A replacement costs thousands and gets researched for weeks. Sizes, efficiency, rebates and financing explained in one calm place wins the visit." },
        { t: "When nothing is wrong", b: "This is the maintenance plan. It keeps crews working in spring and fall, and it's the easiest sale to make online if the page is clear about what is included." },
        { t: "When a room is never right", b: "The cold bedroom or the hot office is a real search. A page about uneven temperatures brings in ductwork and zoning jobs your competitors don't mention." },
      ],
    },
    searches: {
      title: "The searches your site should answer",
      intro: "Demand swings with the weather, so the pages have to be ready before the forecast is.",
      rows: [
        { q: "ac not blowing cold", page: "AC repair", job: "Two things to check, then book the first slot", win: "A repair booking" },
        { q: "furnace replacement cost", page: "Furnace installation", job: "Ranges by home size, with financing explained", win: "A replacement quote" },
        { q: "heat pump rebates", page: "Heat pumps", job: "Keep current programs listed and dated", win: "A heat pump installation" },
        { q: "furnace tune up", page: "Maintenance plans", job: "What's checked, the price and a sign up button", win: "A new plan member" },
        { q: "one room always cold", page: "Uneven temperatures", job: "Explain ducts, zones and what a visit finds out", win: "A ductwork job" },
      ],
    },
    feature: {
      title: "Try it: turn the thermostat",
      body: "This company's homepage responds to the temperature. Turn the dial and the page changes from furnace repair to tune ups to air conditioning, with times to book.",
    },
    app: {
      title: "Maintenance plans that renew themselves",
      body: "A plan only pays if visits get booked. An app for your members and your crew keeps the calendar full without someone calling down a list.",
      points: ["Members pick their spring and fall visits", "Filter sizes and equipment history on file", "Technicians see the last visit before they knock"],
    },
    faqs: [
      { q: "Can the homepage change with the season?", a: "Yes. You can switch the main message and offer yourself, or have it change on dates you set." },
      { q: "Can customers join a maintenance plan online?", a: "Yes. They choose a plan, pay by card and pick a first visit. Renewals can be automatic." },
      { q: "How do you handle rebates that keep changing?", a: "We build one page you can edit easily, with a visible last updated date. That page also tends to earn links and search traffic of its own." },
      { q: "Do you connect to our dispatch software?", a: "In most cases, yes. We check what your current software allows before we quote, and tell you if something can't be connected." },
    ],
  },
  {
    key: "landscaping",
    slug: "landscaping-websites",
    name: "Landscaping",
    tab: "Landscaping",
    noun: "landscaping company",
    line: "Show the garden in October, not only in June.",
    meta: {
      title: "Landscaping Website Design for Design and Build Firms | Rebuilth",
      description: "Websites for landscapers and garden designers that show projects through the seasons, separate design from maintenance and book spring early. See an example.",
    },
    h1: "Landscaping websites that sell every season.",
    sub: "Your best work changes every month. We build sites that show it, split design projects from weekly maintenance and start filling spring while it's still snowing.",
    ad: {
      h1: "A landscaping website that books spring early.",
      sub: "Project pages people linger on, clear maintenance plans and a waiting list for the busy season.",
      points: ["Design work and maintenance kept separate", "A spring booking page that opens in winter", "You own the domain, the site and every inquiry"],
    },
    before: {
      title: "What makes someone hire a landscaper",
      items: [
        { t: "They saw a garden they liked", b: "Taste comes first for design work. Large project pages with a plan, a plant list and photos a year later show skill that a grid of small pictures can't." },
        { t: "They're tired of mowing", b: "Maintenance customers want a price, a day of the week and a start date. They shouldn't have to scroll through patios to find it." },
        { t: "They call too late", b: "Everyone rings in April. A page that opens the spring list in January, with the number of places left, moves that work forward." },
        { t: "They don't know what will survive", b: "Shade, clay, dogs, no time to water. Pages that solve one of these problems bring in people who are glad someone finally answered." },
      ],
    },
    searches: {
      title: "The searches your site should answer",
      intro: "Design and maintenance customers search differently. Each group gets its own path.",
      rows: [
        { q: "backyard patio ideas", page: "Patios and stone", job: "Show finished projects with materials named", win: "A patio project" },
        { q: "landscape design cost", page: "Garden design", job: "Explain the design fee and what it covers", win: "A paid design" },
        { q: "weekly lawn care prices", page: "Maintenance plans", job: "Price by lot size with a start date", win: "A weekly client" },
        { q: "low maintenance front yard", page: "Easy care planting", job: "A real plant list for your climate", win: "A planting job" },
        { q: "yard floods when it rains", page: "Drainage and grading", job: "Explain the fix and show one you've done", win: "A drainage job" },
      ],
    },
    feature: {
      title: "Try it: move through the year",
      body: "This garden designer shows a planting plan that changes with the seasons. Pick a season to see what flowers, what turns and what holds up in winter.",
    },
    app: {
      title: "Routes and visits without the whiteboard",
      body: "Weekly work is a routing problem. An app for your crews keeps the order, the notes and the photos together, and tells the client when you've been.",
      points: ["Routes sorted by day and neighborhood", "A photo to the client after each visit", "Rain days moved in one step"],
    },
    faqs: [
      { q: "Our photos are all from summer. Is that a problem?", a: "Not to start. We design project pages so you can add photos as the seasons change, and we'll suggest which gardens to photograph next." },
      { q: "Can we stop getting mowing calls and get design work instead?", a: "Yes. We can lead with design, give maintenance its own page and set a minimum, or leave it off entirely." },
      { q: "Can people join a waiting list for spring?", a: "Yes. A simple form opens on the date you choose and closes when you're full. You get the list with addresses and notes." },
      { q: "Can we update projects ourselves?", a: "Yes. We set it up so adding a project is a matter of photos and a few fields, and we'll show you how." },
    ],
  },
];

export const byKey = Object.fromEntries(INDUSTRIES.map((i) => [i.key, i])) as Record<IndustryKey, Industry>;
export const aNoun = (noun: string) => `${/^[aeiou]/i.test(noun) ? "an" : "a"} ${noun}`;        // an electrical company
export const plural = (noun: string) => (noun.endsWith("y") ? `${noun.slice(0, -1)}ies` : `${noun}s`); // plumbing companies
export const bySlug = (slug: string) => INDUSTRIES.find((i) => i.slug === slug);

// The fictional businesses behind the concept sites. Invented for demonstration.
export const CONCEPTS: Record<IndustryKey, { name: string; domain: string; what: string; why: string }> = {
  law: {
    name: "Halden & Osei", domain: "haldenosei.example",
    what: "A two partner firm covering injury, family, estates and criminal defense.",
    why: "The homepage is a question, set in a Clarendon typeface borrowed from old legal notices. No gavel, no columns, no skyline.",
  },
  dental: {
    name: "Plumcourt Dental", domain: "plumcourtdental.example",
    what: "A neighborhood dental clinic with two dentists and same day visits.",
    why: "Pain, cost and fear keep people away. The page takes them in that order, starting with the tooth.",
  },
  medspa: {
    name: "Ondine Skin Studio", domain: "ondineskin.example",
    what: "A med spa led by a nurse practitioner, with a short list of treatments.",
    why: "Booking the wrong thing too late is the usual regret, so the site starts with the date and says no when it should.",
  },
  restaurant: {
    name: "Robin & Rye", domain: "robinandrye.example",
    what: "A forty seat neighborhood restaurant with a short menu.",
    why: "Groups pick the place that can feed everyone. The table is drawn first and the menu answers to it.",
  },
  tech: {
    name: "Samefold", domain: "samefold.example",
    what: "Software that finds and merges duplicate customers.",
    why: "No video and no meeting. The homepage is the product, and it works on your own list.",
  },
  auto: {
    name: "Ninepin Auto", domain: "ninepinauto.example",
    what: "A four bay repair shop that explains the bill.",
    why: "Drivers know the sound, not the part. So the site plays the sounds and works back to the price.",
  },
  renovation: {
    name: "Brae & Joist", domain: "braejoist.example",
    what: "A kitchen and bathroom renovator working in older homes.",
    why: "The product is the room, so the room is the interface. The drawing doubles as the inquiry form.",
  },
  plumbing: {
    name: "Pennywhistle Plumbing", domain: "pennywhistle.example",
    what: "A family plumbing company with four vans.",
    why: "People can point at a problem faster than they can name it. The house with its walls off does the asking.",
  },
  electrical: {
    name: "Halfmoon Electric", domain: "halfmoonelectric.example",
    what: "A residential electrician focused on panels and car chargers.",
    why: "The hardest thing to sell is the panel upgrade. Here the visitor discovers they need one by themselves.",
  },
  hvac: {
    name: "Evenkeel Air", domain: "evenkeelair.example",
    what: "A heating and cooling company that sells comfort plans.",
    why: "One control, the thermostat, decides what the page talks about. The whole screen warms and cools with it.",
  },
  landscaping: {
    name: "Moss & Meridian", domain: "mossmeridian.example",
    what: "A garden design studio with its own planting crew.",
    why: "Drawn as a planting plan rather than a gallery, because what this studio sells is the plan.",
  },
};
