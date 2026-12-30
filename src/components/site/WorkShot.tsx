import Image from "next/image";
import Link from "next/link";
import { byKey, CONCEPTS, type IndustryKey } from "@/lib/industries";

export function WorkShot({ id, eager, phone }: { id: IndustryKey; eager?: boolean; phone?: boolean }) {
  return (
    <Link href={`/live/${id}`} className="work-shot" style={{ "--row": byKey[id].color } as React.CSSProperties}>
      <Image src={`/work/${id}${phone ? "-phone" : ""}.webp`} width={phone ? 780 : 1600} height={phone ? 1040 : 1000} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"}
        alt={`${CONCEPTS[id].name}, a concept website for a ${byKey[id].noun}. Opens the working example.`} />
    </Link>
  );
}
