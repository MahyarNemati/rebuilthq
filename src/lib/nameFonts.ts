import { Besley, Big_Shoulders, Bricolage_Grotesque, Caprasimo, Familjen_Grotesk, Fredoka, Lexend, Saira, Schibsted_Grotesk, Tenor_Sans, Young_Serif } from "next/font/google";
import type { IndustryKey } from "./industries";

// The typeface each concept site sets its name in. A file is only downloaded once a name is drawn with it.
const law = Besley({ subsets: ["latin"], display: "swap", preload: false });
const dental = Fredoka({ subsets: ["latin"], display: "swap", preload: false });
const medspa = Tenor_Sans({ subsets: ["latin"], weight: "400", display: "swap", preload: false });
const restaurant = Caprasimo({ subsets: ["latin"], weight: "400", display: "swap", preload: false });
const tech = Schibsted_Grotesk({ subsets: ["latin"], display: "swap", preload: false });
const auto = Saira({ subsets: ["latin"], axes: ["wdth"], display: "swap", preload: false });
const renovation = Familjen_Grotesk({ subsets: ["latin"], display: "swap", preload: false });
const plumbing = Bricolage_Grotesque({ subsets: ["latin"], axes: ["wdth"], display: "swap", preload: false });
const electrical = Big_Shoulders({ subsets: ["latin"], display: "swap", preload: false });
const hvac = Lexend({ subsets: ["latin"], display: "swap", preload: false });
const landscaping = Young_Serif({ subsets: ["latin"], weight: "400", display: "swap", preload: false });

const face = (font: { style: { fontFamily: string } }, fontWeight: number) => ({ fontFamily: font.style.fontFamily, fontWeight });

export const NAME_FONTS: Record<IndustryKey, { fontFamily: string; fontWeight: number }> = {
  law: face(law, 800), dental: face(dental, 600), medspa: face(medspa, 400), restaurant: face(restaurant, 400), tech: face(tech, 800), auto: face(auto, 800),
  renovation: face(renovation, 700), plumbing: face(plumbing, 800), electrical: face(electrical, 900), hvac: face(hvac, 700), landscaping: face(landscaping, 400),
};

// How each feeling on the booking page looks in the sketch. The faces are borrowed from the concept sites.
export const FEEL_LOOKS = [
  { ...face(law, 800), letterSpacing: "-0.04em", lineHeight: 0.96, radius: 4 },
  { ...face(medspa, 400), letterSpacing: "-0.01em", lineHeight: 1.06, radius: 0 },
  { fontFamily: "var(--font-sans)", fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 0.94, radius: 10 },
  { ...face(dental, 600), letterSpacing: "-0.02em", lineHeight: 1, radius: 28 },
];
