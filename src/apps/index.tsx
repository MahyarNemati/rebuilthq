import type { IndustryKey } from "@/lib/industries";
import CaseApp from "./CaseApp";
import CrewApp from "./CrewApp";
import DiaryApp from "./DiaryApp";

export function AppDemo({ id }: { id: IndustryKey }) {
  if (id === "law") return <CaseApp />;
  if (id === "renovation") return <DiaryApp />;
  return <CrewApp trade={id} />;
}
