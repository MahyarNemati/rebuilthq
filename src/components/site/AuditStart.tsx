import { INDUSTRIES } from "@/lib/industries";

// Plain form, so it works before any script loads. /audit runs the check on arrival.
export function AuditStart({ industry = "" }: { industry?: string }) {
  return (
    <form action="/audit" className="audit-form">
      <input className="input" name="url" required maxLength={300} aria-label="Your website address" placeholder="yourbusiness.com" autoComplete="url" autoCapitalize="none" spellCheck={false} inputMode="url" />
      {industry ? <input type="hidden" name="industry" value={industry} /> : (
        <select className="input" name="industry" aria-label="Your industry" defaultValue="other">
          {INDUSTRIES.map((i) => <option key={i.key} value={i.key}>{i.name}</option>)}
          <option value="other">Another industry</option>
        </select>
      )}
      <button className="btn">Check my website</button>
    </form>
  );
}
