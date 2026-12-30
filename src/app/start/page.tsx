import { AdPage } from "@/components/site/AdPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Start a Project | Rebuilth", "Tell us about your business and we'll call you about your website or app.", "/start", false);

export default function Start() {
  return <AdPage source="Start page" h1="A website or app built around how you work." sub="Tell us what you do. We'll call you, listen and send a written plan with one price." points={["Written, designed and built for you", "Set up on Google, with calls and forms tracked", "You own the domain, the site and every inquiry"]} />;
}
