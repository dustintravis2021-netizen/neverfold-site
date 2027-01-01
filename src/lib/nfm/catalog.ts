import { SHELF } from "@/lib/nfm/shelf";

export type MissionId =
  | "dwi"
  | "criminal"
  | "family"
  | "debt"
  | "eviction"
  | "seized"
  | "probate";

export type Sku = {
  id: string;
  type: "SINGLE" | "BUNDLE" | "DATA";
  title: string;
  price: number;
  tag: string;
  url: string;
  live?: boolean;
  desc?: string;
  room?: string;
};

export type ToolDef = {
  id: string;
  group: string;
  label: string;
  sku: string;
  cta: string;
};

export const GUMROAD = "https://neverfoldmedia.gumroad.com/";

export const MEMBERSHIPS = [
  { id: "DOCKET-PRO", title: "UNREPRESENTED Docket Watch Pro", price: 14, period: "mo", url: "https://neverfoldmedia.gumroad.com/l/dqvkl", desc: "Weekly Texas docket watch: settings, resets, capias and warrant movement, deadline traps." },
  { id: "WAR-ROOM", title: "UNREPRESENTED War Room Elite", price: 39, period: "mo", url: "https://neverfoldmedia.gumroad.com/l/luuxjb", desc: "Docket Watch Pro plus motion drops, hearing scripts, and priority War Room sessions." },
];

export const SKUS: Sku[] = [
  ...SHELF.map((b) => ({
    id: b.sku,
    type: (b.room === "BUNDLE" ? "BUNDLE" : "SINGLE") as Sku["type"],
    title: b.title,
    price: b.price,
    tag: b.room,
    url: b.live ? GUMROAD + "l/" + b.slug : "",
    live: !!b.live,
    desc: b.desc,
    room: b.room,
  })),
  {
    id: "PORTAL-01",
    type: "SINGLE",
    title: "Case Portal — one matter, full workup",
    price: 49,
    tag: "PORTAL",
    url: "",
    desc: "Dates, missing paper, and pro se against appointed against a lawyer you pay. One matter.",
    room: "PORTAL",
  },
];

export const TOOLS: ToolDef[] = [
  { id: "rights-card", group: "01 · The stop", label: "What to say, and how to record", sku: "TX-02", cta: "Texas Criminal & Traffic → TX-02 ($29)" },
  { id: "alr15", group: "02 · The clock", label: "ALR 15-day DWI clock", sku: "TX-02", cta: "Texas Criminal & Traffic → TX-02 ($29)" },
  { id: "art17151", group: "02 · The clock", label: "Art. 17.151 bond clock", sku: "TX-02", cta: "Texas Criminal & Traffic → TX-02 ($29)" },
  { id: "trcp99b", group: "02 · The clock", label: "TRCP 99(b) answer", sku: "TX-04", cta: "Texas Civil & Debt → TX-04 ($29)" },
  { id: "pia10", group: "02 · The clock", label: "Texas PIA 10-day clock", sku: "TX-01", cta: "Texas Flagship → TX-01 ($29)" },
  { id: "bond-cost", group: "03 · The money", label: "Bond cost", sku: "TX-02", cta: "Texas Criminal & Traffic → TX-02 ($29)" },
  { id: "enhancement", group: "03 · The money", label: "§ 12.42 enhancement", sku: "TX-02", cta: "Texas Criminal & Traffic → TX-02 ($29)" },
  { id: "sol", group: "03 · The money", label: "Limitations", sku: "BND-TX", cta: "Full Texas Docket Arsenal → BND-TX ($149)" },
  { id: "case-locker", group: "04 · The paper", label: "Case locker", sku: "VLT-01", cta: "Motion Vault: Criminal & Bond → VLT-01 ($39)" },
  { id: "pia-letter", group: "04 · The paper", label: "PIA letter", sku: "TX-01", cta: "Texas Flagship → TX-01 ($29)" },
  { id: "templates", group: "04 · The paper", label: "Blank filings", sku: "VLT-03", cta: "Motion Vault: Civil & Discovery → VLT-03 ($39)" },
  { id: "etiquette", group: "05 · The courtroom", label: "When your name is called", sku: "TX-01", cta: "Texas Flagship → TX-01 ($29)" },
  { id: "checklist", group: "05 · The courtroom", label: "What is in the folder", sku: "TX-01", cta: "Texas Flagship → TX-01 ($29)" },
  { id: "parole", group: "06 · After the sentence", label: "Parole eligibility sketch", sku: "TX-07", cta: "Inside Edition — parole, back-time, writs → TX-07 ($29)" },
  { id: "traffic", group: "01 · The stop", label: "Speeding & traffic tickets", sku: "TX-02", cta: "Texas Criminal & Traffic → TX-02 ($29)" },
];

export function skuById(id: string) {
  return SKUS.find((s) => s.id === id);
}

export function toolById(id: string) {
  return TOOLS.find((t) => t.id === id) ?? TOOLS[2];
}

export const MISSIONS: {
  id: MissionId;
  code: string;
  kicker: string;
  title: string;
  line: string;
  edge: string;
  tools: string[];
  sku: string;
  clock: string;
}[] = [
  {
    id: "dwi",
    code: "DWI",
    kicker: "License",
    title: "DWI",
    line: "Have your license notice ready. Check the hearing-request date and the next steps.",
    edge: "edge-olive",
    tools: ["alr15"],
    sku: "TX-02",
    clock: "ALR day 15",
  },
  {
    id: "criminal",
    code: "CRIM",
    kicker: "Jail or bond",
    title: "Criminal",
    line: "For someone in custody or on bond: organize the booking date, bond and questions for counsel.",
    edge: "edge-crimson",
    tools: ["art17151", "bond-cost"],
    sku: "TX-02",
    clock: "Art. 17.151",
  },
  {
    id: "family",
    code: "FAM",
    kicker: "The knock",
    title: "Family",
    line: "For a CPS or custody matter: keep notices, hearing dates and contact details together.",
    edge: "edge-slate",
    tools: [],
    sku: "TX-03",
    clock: "Family",
  },
  {
    id: "debt",
    code: "DEBT",
    kicker: "You're being sued",
    title: "Debt",
    line: "Received a debt lawsuit? Start with the court, service date and instructions on the citation.",
    edge: "edge-amber",
    tools: ["trcp99b"],
    sku: "TX-04",
    clock: "Answer due",
  },
  {
    id: "eviction",
    code: "EVICT",
    kicker: "The house",
    title: "Eviction",
    line: "Have the judgment and the date it was signed ready. Review the appeal information promptly.",
    edge: "edge-crimson",
    tools: [],
    sku: "TX-04",
    clock: "5-day appeal",
  },
  {
    id: "seized",
    code: "SEIZE",
    kicker: "Car, cash, gun",
    title: "Seized property",
    line: "Keep the seizure receipt and citation. Service and seizure dates may start different clocks.",
    edge: "edge-amber",
    tools: ["trcp99b"],
    sku: "TX-04",
    clock: "Answer due",
  },
  {
    id: "probate",
    code: "EST",
    kicker: "A death",
    title: "Probate",
    line: "After a death, gather the papers and list questions about the estate before signing anything.",
    edge: "edge-slate",
    tools: [],
    sku: "TX-01",
    clock: "Day 30",
  },
];

export const RECORDS = [
  { case_number: "26-1410-CR", court: "358th Dist.", charge: "Possession of Controlled Substance PG 1 (4g–200g)", charge_category: "DRUG_OFFENSE", disposition: "CONVICTED", years: 4.5, quarantined: false, sku: "TX-02" },
  { case_number: "26-1399-CR", court: "161st Dist.", charge: "Unlawful Possession of Firearm by Felon", charge_category: "WEAPONS_FIREARM", disposition: "PENDING", years: null, quarantined: false, sku: "TX-01" },
  { case_number: "26-1372-CR", court: "70th Dist.", charge: "Possession of Stolen Property / Theft", charge_category: "PROPERTY_THEFT", disposition: "ACQUITTED", years: 0, quarantined: false, sku: "TX-02" },
  { case_number: "26-1350-CR", court: "244th Dist.", charge: "Aggravated Sexual Assault (Ch. 22)", charge_category: "SEX_OFFENSE", disposition: "CONVICTED", years: 25, quarantined: true, sku: null },
  { case_number: "26-1315-CR", court: "358th Dist.", charge: "Aggravated Assault Family Violence", charge_category: "VIOLENT_HOMICIDE", disposition: "DISMISSED", years: 0, quarantined: false, sku: "TX-01" },
  { case_number: "26-1290-CR", court: "446th Dist.", charge: "Tampering with Government Record / Fraud", charge_category: "FRAUD_MISCONDUCT", disposition: "DEFERRED", years: 3, quarantined: false, sku: "TX-03" },
] as const;

export const RANGE_DATA = {
  "TO-DATE": { drug: 4.2, sex: 22.5 },
  RECENT: { drug: 3.8, sex: 19 },
  "12WKS": { drug: 4.6, sex: 24 },
} as const;

export const CIVIL_ROWS = [
  { type: "FORECLOSURE", county: "Ector County", id: "NT-2026-0412", summary: "Sample Trustee Sale Notice — Odessa TX", date: "2027-01-05", note: "Tex. Prop. Code § 51.002 (21-day notice / 1st Tue)", sku: "TX-05" },
  { type: "BANKRUPTCY", county: "W.D. Tex. (Midland-Odessa)", id: "7:26-bk-70114", summary: "Sample Ch. 13 Voluntary Petition", date: "2026-12-21", note: "11 U.S.C. § 362 Automatic Stay", sku: "TX-04" },
  { type: "EVICTION", county: "Ector JP Pct. 2", id: "JP2-26-0881", summary: "Sample Forcible Detainer Filing", date: "2026-12-19", note: "Tex. Prop. Code Ch. 24 / 5-day appeal", sku: "TX-04" },
  { type: "CH59", county: "Ector County", id: "26-CV-0912", summary: "Sample Ch. 59 Seized Currency Notice", date: "2026-12-15", note: "TRCP 99(b) Monday-after-20-days answer", sku: "TX-04" },
] as const;

export const MOVES = [
  { caseNo: "26-1410-CR", kind: "BOND CHANGE", detail: "Sample diff · bond figure moved. Not a live clerk feed.", at: "2026-12-22" },
  { caseNo: "26-1315-CR", kind: "DISMISSAL", detail: "Sample diff · nolle / no-bill kept separate from acquittal.", at: "2026-12-18" },
  { caseNo: "26-1372-CR", kind: "ACQUITTAL", detail: "Sample diff · not guilty is not a dismissal.", at: "2026-12-12" },
  { caseNo: "NT-2026-0412", kind: "NOTICE", detail: "Sample civil distress · trustee sale notice dated.", at: "2026-12-26" },
] as const;

export const ENHANCE: Record<string, string[]> = {
  SJF: ["180d–2y", "2–10y (F3)", "2–20y (F2)"],
  F3: ["2–10y", "2–20y (F2)", "25–99y / Life"],
  F2: ["2–20y", "5–99y / Life (F1)", "25–99y / Life"],
  F1: ["5–99y / Life", "15–99y / Life", "25–99y / Life"],
};

export const STATUTORY = [
  { level: "Class B", range: "0–180 days · fine ≤ $2,000" },
  { level: "Class A", range: "0–1 year · fine ≤ $4,000" },
  { level: "State jail", range: "180 days–2 years · fine ≤ $10,000" },
  { level: "3rd degree", range: "2–10 years · fine ≤ $10,000" },
  { level: "2nd degree", range: "2–20 years · fine ≤ $10,000" },
  { level: "1st degree", range: "5–99 years or life · fine ≤ $10,000" },
];

export function discountPct(count: number) {
  if (count >= 5) return 0.25;
  if (count >= 3) return 0.15;
  if (count >= 2) return 0.1;
  return 0;
}
