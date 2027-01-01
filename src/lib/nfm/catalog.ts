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
    title: "Case Portal \u2014 one matter, full workup",
    price: 49,
    tag: "PORTAL",
    url: "",
    desc: "Dates, missing paper, and pro se against appointed against a lawyer you pay. One matter.",
    room: "PORTAL",
  },
];

export const TOOLS: ToolDef[] = [
  { id: "rights-card", group: "01 \u00b7 The stop", label: "What to say, and how to record", sku: "TX-02", cta: "Texas Criminal & Traffic \u2192 TX-02 ($29)" },
  { id: "alr15", group: "02 \u00b7 The clock", label: "ALR 15-day DWI clock", sku: "TX-02", cta: "Texas Criminal & Traffic \u2192 TX-02 ($29)" },
  { id: "art17151", group: "02 \u00b7 The clock", label: "Art. 17.151 bond clock", sku: "TX-02", cta: "Texas Criminal & Traffic \u2192 TX-02 ($29)" },
  { id: "trcp99b", group: "02 \u00b7 The clock", label: "TRCP 99(b) answer", sku: "TX-04", cta: "Texas Civil & Debt \u2192 TX-04 ($29)" },
  { id: "pia10", group: "02 \u00b7 The clock", label: "Texas PIA 10-day clock", sku: "TX-01", cta: "Texas Flagship \u2192 TX-01 ($29)" },
  { id: "bond-cost", group: "03 \u00b7 The money", label: "Bond cost", sku: "TX-02", cta: "Texas Criminal & Traffic \u2192 TX-02 ($29)" },
  { id: "enhancement", group: "03 \u00b7 The money", label: "\u00a7 12.42 enhancement", sku: "TX-02", cta: "Texas Criminal & Traffic \u2192 TX-02 ($29)" },
  { id: "sol", group: "03 \u00b7 The money", label: "Limitations", sku: "BND-TX", cta: "Full Texas Docket Arsenal \u2192 BND-TX ($149)" },
  { id: "case-locker", group: "04 \u00b7 The paper", label: "Case locker", sku: "VLT-01", cta: "Motion Vault: Criminal & Bond \u2192 VLT-01 ($39)" },
  { id: "pia-letter", group: "04 \u00b7 The paper", label: "PIA letter", sku: "TX-01", cta: "Texas Flagship \u2192 TX-01 ($29)" },
  { id: "templates", group: "04 \u00b7 The paper", label: "Blank filings", sku: "VLT-03", cta: "Motion Vault: Civil & Discovery \u2192 VLT-03 ($39)" },
  { id: "etiquette", group: "05 \u00b7 The courtroom", label: "When your name is called", sku: "TX-01", cta: "Texas Flagship \u2192 TX-01 ($29)" },
  { id: "checklist", group: "05 \u00b7 The courtroom", label: "What is in the folder", sku: "TX-01", cta: "Texas Flagship \u2192 TX-01 ($29)" },
  { id: "parole", group: "06 \u00b7 After the sentence", label: "Parole eligibility sketch", sku: "TX-07", cta: "Inside Edition \u2014 parole, back-time, writs \u2192 TX-07 ($29)" },
  { id: "setoff", group: "06 \u00b7 After the sentence", label: "FI decoder and set-off clock", sku: "TX-07", cta: "Inside Edition \u2014 parole, back-time, writs \u2192 TX-07 ($29)" },
];

export function skuById(id: string) {
  return SKUS.find((s) => s.id === id);
}

export function toolById(id: string) {
  return TOOLS.find((t) => t.id === id) ?? TOOLS[2];
}
