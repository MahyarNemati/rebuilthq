import { NextRequest, NextResponse } from "next/server";
import { lookup } from "node:dns/promises";
import { isIP } from "node:net";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

// Quick website audit for law firms. No AI: fetches the page once and checks
// concrete, verifiable things. Scores are real, and deliberately strict.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const UA = "Mozilla/5.0 (compatible; RebuilthAudit/1.0; +https://rebuilth.com)";
const MAX_BYTES = 1_500_000;

type Check = { id: string; group: "search" | "clients" | "speed" | "trust" | "ai"; label: string; why: string; max: number; points: number; pass: boolean };

// ---------- SSRF protection: only public http(s) hosts ----------
function isPrivateIp(ip: string): boolean {
  if (isIP(ip) === 4) {
    const [a, b] = ip.split(".").map(Number);
    return a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127) || a >= 224;
  }
  const v6 = ip.toLowerCase();
  return v6 === "::1" || v6 === "::" || v6.startsWith("fc") || v6.startsWith("fd") || v6.startsWith("fe80") ||
    (v6.startsWith("::ffff:") && isPrivateIp(v6.slice(7)));
}

async function assertPublic(url: URL) {
  if (!["http:", "https:"].includes(url.protocol)) throw new Error("Only website addresses are supported.");
  if (url.port && !["80", "443"].includes(url.port)) throw new Error("That address isn't a standard website.");
  const host = url.hostname;
  if (host === "localhost" || host.endsWith(".local") || host.endsWith(".internal") || !host.includes(".")) {
    throw new Error("Enter a public website address.");
  }
  const addrs = isIP(host) ? [{ address: host }] : await lookup(host, { all: true });
  if (!addrs.length || addrs.some((a) => isPrivateIp(a.address))) throw new Error("Enter a public website address.");
}

async function safeFetch(start: URL, timeoutMs: number) {
  let url = start;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    for (let hop = 0; hop < 5; hop++) {
      await assertPublic(url);
      const res = await fetch(url, { redirect: "manual", signal: ctrl.signal, headers: { "User-Agent": UA, Accept: "text/html,*/*;q=0.8" } });
      if (res.status >= 300 && res.status < 400 && res.headers.get("location")) {
        url = new URL(res.headers.get("location")!, url);
        continue;
      }
      // read at most MAX_BYTES
      const reader = res.body?.getReader();
      const chunks: Uint8Array[] = [];
      let size = 0;
      if (reader) {
        while (size < MAX_BYTES) {
          const { done, value } = await reader.read();
          if (done || !value) break;
          chunks.push(value);
          size += value.length;
        }
        reader.cancel().catch(() => {});
      }
      const body = Buffer.concat(chunks.map((c) => Buffer.from(c))).toString("utf8");
      return { res, url, body, size };
    }
    throw new Error("That website redirects too many times.");
  } finally {
    clearTimeout(timer);
  }
}

// ---------- Google PageSpeed (free, optional): runs only when PAGESPEED_API_KEY is set ----------
async function pageSpeed(target: string): Promise<{ score: number; lcp: string } | null> {
  const key = process.env.PAGESPEED_API_KEY;
  if (!key) return null;
  const api = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(target)}&strategy=mobile&category=performance&key=${encodeURIComponent(key)}`;
  try {
    const r = await fetch(api, { signal: AbortSignal.timeout(40_000) });
    if (!r.ok) return null;
    const j = await r.json();
    const s = j?.lighthouseResult?.categories?.performance?.score;
    if (typeof s !== "number") return null;
    return { score: Math.round(s * 100), lcp: String(j.lighthouseResult.audits?.["largest-contentful-paint"]?.displayValue ?? "").replace(/\u00a0/g, " ") };
  } catch {
    return null;
  }
}

// ---------- tiny HTML helpers (regex is enough for these checks) ----------
const decode = (s: string) =>
  s.replace(/&amp;/g, "&").replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n))).replace(/\s+/g, " ").trim();

function meta(html: string, key: string) {
  const re = new RegExp(`<meta[^>]+(?:name|property)=["']${key}["'][^>]*>`, "i");
  const tag = html.match(re)?.[0];
  return tag ? decode(tag.match(/content=["']([^"']*)["']/i)?.[1] ?? "") : "";
}

function detectPlatform(html: string) {
  const gen = meta(html, "generator").toLowerCase();
  if (gen.includes("wordpress") || /wp-content|wp-includes/i.test(html)) return "WordPress";
  if (gen.includes("wix") || /static\.wixstatic\.com|_wixCIDX/i.test(html)) return "Wix";
  if (gen.includes("squarespace") || /squarespace/i.test(html)) return "Squarespace";
  if (/godaddy|websites\.godaddy|img1\.wsimg\.com/i.test(html)) return "GoDaddy Website Builder";
  if (gen.includes("webflow") || /webflow/i.test(html)) return "Webflow";
  if (/weebly/i.test(html)) return "Weebly";
  if (/duda|dudamobile|multiscreensite/i.test(html)) return "Duda";
  if (/__next|_next\/static/i.test(html)) return "Next.js";
  return "";
}

function brandName(html: string, host: string) {
  const site = meta(html, "og:site_name");
  if (site) return site;
  const title = decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "");
  const part = title.split(/\s[|\-–—:·]\s/)[0]?.trim();
  if (part && part.length <= 60) return part;
  return host.replace(/^www\./, "");
}

export async function POST(req: NextRequest) {
  const { allowed } = rateLimit(`audit:${getClientIp(req)}`, 6, 60_000);
  if (!allowed) return NextResponse.json({ ok: false, error: "Too many audits in a row. Wait a minute and try again." }, { status: 429 });

  let input = "";
  try { input = String((await req.json())?.url ?? "").trim(); } catch { /* empty */ }
  if (!input || input.length > 300) return NextResponse.json({ ok: false, error: "Enter your website address, like yourfirm.com." }, { status: 400 });

  let start: URL;
  try { start = new URL(/^https?:\/\//i.test(input) ? input : `https://${input}`); }
  catch { return NextResponse.json({ ok: false, error: "That doesn't look like a website address." }, { status: 400 }); }

  let page: Awaited<ReturnType<typeof safeFetch>>;
  const t0 = Date.now();
  try {
    page = await safeFetch(start, 10_000).catch(async (err) => {
      // some sites only answer on http
      if (start.protocol === "https:" && !/^https:/i.test(input)) {
        return safeFetch(new URL(start.href.replace(/^https:/, "http:")), 8_000);
      }
      throw err;
    });
  } catch (err) {
    const msg = err instanceof Error && !/fetch failed|aborted|ENOTFOUND/i.test(err.message) ? err.message : "We couldn't reach that website. Check the address and try again.";
    return NextResponse.json({ ok: false, error: msg }, { status: 422 });
  }
  const loadMs = Date.now() - t0;
  const { res, url, body: html } = page;
  const psiPromise = pageSpeed(url.href);

  if (!res.ok) {
    return NextResponse.json({ ok: false, error: `That website answered with an error (${res.status}). Check the address and try again.` }, { status: 422 });
  }

  // robots.txt, llms.txt and sitemap, for search and AI readiness
  const origin = new URL(url.origin);
  const [robots, llms, sitemapFile, psi] = await Promise.all([
    safeFetch(new URL("/robots.txt", origin), 4_000).then((r) => (r.res.ok ? r.body : "")).catch(() => ""),
    safeFetch(new URL("/llms.txt", origin), 4_000).then((r) => r.res.ok && !/<html/i.test(r.body.slice(0, 500))).catch(() => false),
    safeFetch(new URL("/sitemap.xml", origin), 4_000).then((r) => r.res.ok && /<(urlset|sitemapindex)/i.test(r.body)).catch(() => false),
    psiPromise,
  ]);

  const title = decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "");
  const description = meta(html, "description");
  const jsonLd = (html.match(/<script[^>]+application\/ld\+json[^>]*>[\s\S]*?<\/script>/gi) ?? []).join(" ");
  const imgs = html.match(/<img\b[^>]*>/gi) ?? [];
  const imgsWithAlt = imgs.filter((t) => /\balt=["'][^"']+["']/i.test(t)).length;
  const modernImgs = imgs.filter((t) => /\.(webp|avif)\b|_next\/image|format=(webp|avif|auto)|srcset=/i.test(t)).length;
  const telLink = html.match(/href=["']tel:([^"']+)["']/i)?.[1];
  const text = decode(html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " "));
  const words = text.split(" ").filter((w) => /[a-z]/i.test(w)).length;
  const phoneText = text.match(/\(?\b\d{3}\)?[\s.\-]\d{3}[\s.\-]\d{4}\b/)?.[0];
  const links = Array.from(html.matchAll(/<a\b[^>]*href=["']([^"'#][^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi)).map((m) => ({
    href: m[1].toLowerCase(),
    text: decode(m[2].replace(/<[^>]+>/g, " ")).toLowerCase(),
  }));
  const internal = links.filter((l) => l.href.startsWith("/") || l.href.includes(url.hostname.replace(/^www\./, "")));
  const linkMatches = (re: RegExp, list = links) => list.filter((l) => re.test(l.href) || re.test(l.text));
  const practiceLinks = new Set(linkMatches(/practice|injur|accident|divorce|custody|family|criminal|\bdui\b|\bdwi\b|defen[cs]e|immigra|visa|estate|wills?\b|trust|probate|business|corporate|employ|real.?estate|bankrupt|workers|landlord|tenant|litigation|tax/i, internal).map((l) => l.href)).size;
  const year = new Date().getFullYear();
  const copyrightYear = Number(text.match(/(?:©|copyright)\s*(?:\d{4}\s*[-–]\s*)?(\d{4})/i)?.[1] ?? 0);
  const hsts = Boolean(res.headers.get("strict-transport-security"));

  const blocksAi = (() => {
    if (!robots) return false;
    const groups = robots.split(/\n(?=\s*user-agent)/i);
    return groups.some((g) => /user-agent:\s*(gptbot|oai-searchbot|perplexitybot|claudebot|\*)\s*$/im.test(g) && /^\s*disallow:\s*\/\s*$/im.test(g));
  })();

  const legalSchema = /"@type"\s*:\s*\[?[^\]]*"(LegalService|Attorney|LawFirm)"/i.test(jsonLd);
  const anySchema = /"@type"\s*:\s*\[?[^\]]*"(LocalBusiness|ProfessionalService|Organization)"/i.test(jsonLd);

  // Each check is a real, verifiable test. Weights reflect how much it matters to a law firm.
  const checks: Check[] = [
    // Found on Google
    { id: "title", group: "search", label: "Page title names your practice", why: "Your title is the headline clients see in Google. It should say lawyer or attorney and what you do, in under 65 characters.", max: 4, points: 0, pass: title.length >= 15 && title.length <= 65 && /lawyer|attorney|\blaw\b|legal|abogad|advogad/i.test(title) },
    { id: "desc", group: "search", label: "Search description", why: "A written description of 70 to 160 characters controls the summary Google shows under your name.", max: 3, points: 0, pass: description.length >= 70 && description.length <= 160 },
    { id: "h1", group: "search", label: "One clear main headline", why: "Exactly one main headline tells visitors and search engines what the page is about.", max: 3, points: 0, pass: (html.match(/<h1[\s>]/gi) ?? []).length === 1 },
    { id: "canonical", group: "search", label: "Canonical address set", why: "Without it, Google can split your ranking across duplicate versions of the same page.", max: 2, points: 0, pass: /<link[^>]+rel=["']canonical["']/i.test(html) },
    { id: "sitemap", group: "search", label: "Sitemap for search engines", why: "A sitemap lists every page so Google finds your practice area pages quickly.", max: 3, points: 0, pass: Boolean(sitemapFile) || /^\s*sitemap:/im.test(robots) },
    { id: "schema", group: "search", label: "Marked up as a law firm", why: "Law firm structured data tells Google and AI assistants your practice areas, location and hours.", max: 8, points: 0, pass: legalSchema },
    { id: "schemaContact", group: "search", label: "Address and phone in structured data", why: "Search engines trust a firm more when its address and phone are stated in a form they can read exactly.", max: 4, points: 0, pass: /"telephone"/i.test(jsonLd) && /"(address|streetAddress)"/i.test(jsonLd) },
    { id: "address", group: "search", label: "Office address on the page", why: "Local searches favor firms that show a clear street address that matches their Google profile.", max: 3, points: 0, pass: /"streetAddress"/i.test(jsonLd) || /\b\d{2,6}\s+(?:[A-Z0-9][\w.']*\s+){1,5}(?:Street|St|Avenue|Ave|Boulevard|Blvd|Road|Rd|Drive|Dr|Lane|Ln|Way|Parkway|Pkwy|Highway|Hwy|Plaza|Court|Ct|Place|Pl|Suite|Ste)\b/.test(text) },
    { id: "maps", group: "search", label: "Linked to Google Maps", why: "Linking your Google Business Profile helps clients find your office and your reviews.", max: 3, points: 0, pass: /google\.[a-z.]+\/maps|maps\.google|goo\.gl\/maps|maps\.app\.goo\.gl|g\.page/i.test(html) },
    { id: "content", group: "search", label: "Enough helpful content", why: `We found about ${words} words on your homepage. Strong firm homepages explain who you help and how in 500 words or more.`, max: 4, points: 0, pass: words >= 500 },
    { id: "practice", group: "search", label: "A page for each practice area", why: "Separate pages for each practice area are how firms rank for each type of case. We found links to fewer than three.", max: 5, points: 0, pass: practiceLinks >= 3 },

    // Turns visitors into clients
    { id: "call", group: "clients", label: "Tap to call", why: "Clients on phones should be able to call you with one tap.", max: 6, points: 0, pass: Boolean(telLink) },
    { id: "form", group: "clients", label: "Contact form on the homepage", why: "Clients shouldn't have to hunt for a way to reach you. A short form on the homepage catches people who are ready to act, even after hours.", max: 4, points: 0, pass: /<form[\s\S]*?<(input|textarea)/i.test(html) || /calendly|typeform|jotform|hubspot|wpforms|formspree|gravityforms|ninja-forms|wufoo|cognitoforms/i.test(html) },
    { id: "booking", group: "clients", label: "Online booking", why: "Letting clients pick a consultation time themselves turns late night visitors into booked appointments.", max: 4, points: 0, pass: /calendly\.com|acuityscheduling|clio\.com|lawmatics|setmore|squareup\.com\/appointments|youcanbook|cal\.com\/|appointlet|savvycal|meetings\.hubspot/i.test(html) || linkMatches(/\b(book|schedule)\b.{0,20}\b(consult|appointment|call|meeting)/i).length > 0 },
    { id: "chat", group: "clients", label: "Answers after hours", why: "Live chat or an answering service catches clients who visit at night and on weekends, when most people search.", max: 3, points: 0, pass: /intercom|drift\.com|livechat|tawk\.to|crisp\.chat|ngage|apexchat|smith\.ai|olark|zopim|zendesk|tidio|leadconnector|podium|juvo|freshchat|chatbot/i.test(html) },
    { id: "cta", group: "clients", label: "Clear next step for clients", why: "Every visitor should see an obvious invitation, like a free consultation or case review.", max: 3, points: 0, pass: /free (consultation|case (review|evaluation))|schedule (a|your)|book (a|your)|request (a|your) (consultation|call)/i.test(text) },

    // Fast and works on phones
    { id: "https", group: "speed", label: "Secure connection (HTTPS)", why: "Browsers warn visitors away from sites that aren't secure.", max: 5, points: 0, pass: url.protocol === "https:" },
    { id: "mobile", group: "speed", label: "Built for phones", why: "Most people looking for a lawyer search on a phone.", max: 5, points: 0, pass: /<meta[^>]+name=["']viewport["'][^>]*width=device-width/i.test(html) },
    { id: "speed", group: "speed", label: "Responds quickly", why: `Your page took ${(loadMs / 1000).toFixed(1)} seconds to reach us. Under 0.8 seconds is the standard Google recommends.`, max: 6, points: 0, pass: loadMs < 800 },
    { id: "images", group: "speed", label: "Optimized images", why: "Modern, compressed image formats keep pages fast on phone connections.", max: 3, points: 0, pass: imgs.length === 0 || /type=["']image\/(webp|avif)/i.test(html) || modernImgs / imgs.length >= 0.5 },
    { id: "a11y", group: "speed", label: "Accessible to every visitor", why: "Page language and descriptions on at least 90% of images help screen readers and search engines.", max: 3, points: 0, pass: /<html[^>]+lang=["'][a-z]/i.test(html) && (imgs.length === 0 || imgsWithAlt / imgs.length >= 0.9) },
    { id: "hsts", group: "speed", label: "Security headers", why: "A strict security header stops browsers from ever loading your site over an insecure connection.", max: 2, points: 0, pass: hsts },

    // Builds trust
    { id: "reviews", group: "trust", label: "Client reviews on the homepage", why: "Reviews on your own homepage are often what convinces a visitor to call.", max: 4, points: 0, pass: /aggregateRating|testimonial|client reviews|what (our )?clients (are )?say|google reviews|birdeye|trustindex|elfsight|reviewsonmywebsite/i.test(html) },
    { id: "attorneys", group: "trust", label: "Attorney profiles", why: "Clients hire people. A page about each attorney with a photo and background builds trust fast.", max: 3, points: 0, pass: linkMatches(/attorneys?\b|lawyers?\b|our.?team|\bteam\b|profile|\bbio\b|\bmeet\b/i, internal).length > 0 },
    { id: "privacy", group: "trust", label: "Privacy policy", why: "Collecting client details through a form calls for a privacy policy.", max: 2, points: 0, pass: linkMatches(/privacy/i).length > 0 },
    { id: "disclaimer", group: "trust", label: "Legal disclaimer", why: "Most state bars expect a disclaimer that the website is not legal advice and creates no attorney client relationship.", max: 2, points: 0, pass: /disclaimer|attorney advertising|attorney.client relationship|not legal advice|does not (create|constitute|establish)/i.test(text) || linkMatches(/disclaimer/i).length > 0 },
    { id: "fresh", group: "trust", label: "Kept up to date", why: copyrightYear ? `Your footer says ${copyrightYear}. An old year tells visitors nobody is minding the site.` : "We couldn't find a current copyright year. An undated site looks unattended.", max: 2, points: 0, pass: copyrightYear >= year - 1 },
    { id: "social", group: "trust", label: "Preview when shared", why: "Without share tags, links to your site look blank in texts and social posts.", max: 2, points: 0, pass: Boolean(meta(html, "og:title")) && Boolean(meta(html, "og:image")) },

    // Ready for AI search
    { id: "aiAccess", group: "ai", label: "Open to AI assistants", why: "Your robots file blocks AI assistants like ChatGPT from reading your site, so they can't recommend you.", max: 3, points: 0, pass: !blocksAi },
    { id: "llms", group: "ai", label: "AI summary file (llms.txt)", why: "A short summary file tells AI assistants exactly who you are, what you do and where.", max: 3, points: 0, pass: Boolean(llms) },
    { id: "faq", group: "ai", label: "Answers common questions", why: "AI assistants and Google quote pages that answer real client questions in plain language.", max: 3, points: 0, pass: /FAQPage/.test(jsonLd) || /frequently asked|\bFAQs?\b/i.test(text) },
    { id: "lang", group: "ai", label: "Speaks your clients' languages", why: "Pages in Spanish, Chinese and other languages reach clients that English only firms never see.", max: 3, points: 0, pass: /hreflang=/i.test(html) || linkMatches(/español|espanol|português|中文|tagalog|tiếng việt|한국어|kreyòl|русский|français|\/(es|pt|zh|tl|vi|ko|ht|ru|fr)(\/|$)/i).length > 0 },
  ];
  if (psi) {
    checks.splice(checks.findIndex((c) => c.id === "images"), 0, {
      id: "mobileSpeed", group: "speed", label: "Google mobile speed score",
      why: `Google's PageSpeed test scored your homepage ${psi.score} out of 100 on a phone${psi.lcp ? `, with the main content appearing after ${psi.lcp}` : ""}. Google considers 90 or more good.`,
      max: 10, points: 0, pass: psi.score >= 90,
    });
  }
  for (const c of checks) c.points = c.pass ? c.max : 0;
  const mobileSpeed = checks.find((c) => c.id === "mobileSpeed");
  if (mobileSpeed && psi && !mobileSpeed.pass) mobileSpeed.points = Math.round((psi.score / 100) * 10 * 0.8);
  // partial credit where it's fair
  const speed = checks.find((c) => c.id === "speed")!;
  if (!speed.pass && loadMs < 1800) speed.points = 3;
  const schema = checks.find((c) => c.id === "schema")!;
  if (!schema.pass && anySchema) schema.points = 3;

  const total = checks.reduce((s, c) => s + c.max, 0);
  const score = Math.round((checks.reduce((s, c) => s + c.points, 0) / total) * 100);

  return NextResponse.json({
    ok: true,
    url: url.href,
    host: url.hostname.replace(/^www\./, ""),
    brand: brandName(html, url.hostname),
    title,
    platform: detectPlatform(html),
    phone: telLink ? decodeURIComponent(telLink).replace(/^\+?1/, "") : phoneText ?? "",
    loadSeconds: Number((loadMs / 1000).toFixed(1)),
    score,
    checks,
  });
}
