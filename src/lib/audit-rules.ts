// What the free audit looks for in each industry, so a plumber is not marked down for missing attorney profiles.

export type AuditRules = {
  trade: string;   // "It should name ..."
  kind: string;    // "Marked up as ..."
  service: string; // "A page for each ..."
  title: RegExp;
  schema: RegExp;
  services: RegExp;
  proof: { label: string; why: string; test: RegExp };
};

const schema = (types: string) => new RegExp(`"@type"\\s*:\\s*\\[?[^\\]]*"(${types})"`, "i");
const LICENSE = {
  label: "License and insurance shown",
  why: "People check that you're licensed and insured before they let you into their home. Say it on the homepage, with your license number.",
  test: /licen[sc]ed?\b|\binsured\b|\bbonded\b|\bwsib\b/i,
};

export const AUDIT_RULES: Record<string, AuditRules> = {
  law: {
    trade: "lawyer or attorney and what you handle", kind: "a law firm", service: "practice area",
    title: /lawyer|attorney|\blaw\b|legal|abogad|advogad|avocat/i,
    schema: schema("LegalService|Attorney|LawFirm"),
    services: /practice|injur|accident|divorce|custody|family|criminal|\bdui\b|\bdwi\b|defen[cs]e|immigra|visa|estate|wills?\b|trust|probate|business|corporate|employ|real.?estate|bankrupt|workers|landlord|tenant|litigation|tax/i,
    proof: { label: "Attorney profiles", why: "Clients hire people. A page about each attorney with a photo and background builds trust fast.", test: /attorneys?\b|lawyers?\b|our.?team|\bteam\b|profile|\bbio\b/i },
  },
  renovation: {
    trade: "renovation or remodeling and your area", kind: "a contractor", service: "type of project",
    title: /renovat|remodel|contractor|kitchen|bath|basement|construction|builder|\bbuild\b/i,
    schema: schema("GeneralContractor|HomeAndConstructionBusiness"),
    services: /kitchen|bath|basement|addition|renovat|remodel|floor|deck|roof|paint|permit|garage|attic/i,
    proof: { label: "Finished projects", why: "Homeowners choose a renovator by the work. Show finished projects, with the scope and the town.", test: /projects?\b|portfolio|gallery|our work|before (and|&) after/i },
  },
  plumbing: {
    trade: "plumber or plumbing and your area", kind: "a plumber", service: "job",
    title: /plumb|drain|sewer|water heater/i,
    schema: schema("Plumber"),
    services: /drain|sewer|water.?heater|tankless|leak|pipe|repip|toilet|faucet|fixture|emergency|sump|gas.?line|backflow|water.?treatment|softener/i,
    proof: LICENSE,
  },
  electrical: {
    trade: "electrician and your area", kind: "an electrician", service: "job",
    title: /electric/i,
    schema: schema("Electrician"),
    services: /panel|ev.?charg|charger|rewir|wiring|lighting|outlet|generator|commercial|residential|surge|troubleshoot|knob|breaker|hot.?tub/i,
    proof: LICENSE,
  },
  hvac: {
    trade: "heating, cooling or HVAC and your area", kind: "an HVAC business", service: "service",
    title: /hvac|heating|cooling|air condition|furnace|heat pump/i,
    schema: schema("HVACBusiness"),
    services: /furnace|heat.?pump|air.?condition|\bac\b|cooling|heating|duct|boiler|thermostat|maintenance|tune.?up|indoor.?air|mini.?split|rebate|financ/i,
    proof: LICENSE,
  },
  landscaping: {
    trade: "landscaping or garden design and your area", kind: "a landscaping business", service: "service",
    title: /landscap|garden|lawn|hardscap|patio|tree/i,
    schema: schema("LandscapingBusiness|LandscapeArchitect|HomeAndConstructionBusiness"),
    services: /patio|stone|hardscap|lawn|garden|design|plant|irrigat|drain|snow|mainten|tree|deck|fence|light|sod|grading/i,
    proof: { label: "Finished gardens", why: "People hire a landscaper after seeing a garden they like. Show finished projects, with a photo a year later.", test: /projects?\b|portfolio|gallery|our work|before (and|&) after/i },
  },
  other: {
    trade: "what you do and where", kind: "a local business", service: "service",
    title: /\S+\s+\S+/,
    schema: schema("LocalBusiness|ProfessionalService|[A-Za-z]*Business|Store|Restaurant|Dentist|Physician"),
    services: /service|repair|install|clean|design|consult|treatment|class|menu|pricing/i,
    proof: { label: "The people behind it", why: "People hire people. A page about who you are, with names and photos, builds trust fast.", test: /about|our.?team|\bteam\b|our story|who we are/i },
  },
};
