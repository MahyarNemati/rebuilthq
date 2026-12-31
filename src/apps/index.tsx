import type { IndustryKey } from "@/lib/industries";
import AccountsApp from "./AccountsApp";
import BayApp from "./BayApp";
import CaseApp from "./CaseApp";
import ClinicApp from "./ClinicApp";
import CrewApp from "./CrewApp";
import DiaryApp from "./DiaryApp";
import HostApp from "./HostApp";

export function AppDemo({ id }: { id: IndustryKey }) {
  switch (id) {
    case "law": return <CaseApp />;
    case "renovation": return <DiaryApp />;
    case "restaurant": return <HostApp />;
    case "auto": return <BayApp />;
    case "tech": return <AccountsApp />;
    case "dental": case "medspa": return <ClinicApp kind={id} />;
    default: return <CrewApp trade={id} />;
  }
}
