import Image from "next/image";
import Link from "next/link";
import { aNoun, byKey, CONCEPTS, type IndustryKey } from "@/lib/industries";

export function WorkShot({ id, eager, phone }: { id: IndustryKey; eager?: boolean; phone?: boolean }) {
  return (
    <Link href={`/live/${id}`} className="work-shot">
      <Image src={`/work/${id}${phone ? "-phone" : ""}.webp`} width={phone ? 780 : 1600} height={phone ? 1040 : 1000} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"}
        alt={`${CONCEPTS[id].name}, a concept website for ${aNoun(byKey[id].noun)}. Opens the working example.`} />
    </Link>
  );
}
