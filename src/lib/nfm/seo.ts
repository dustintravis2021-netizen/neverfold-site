/** Public identity: keep aliases and preview hosts out of canonical URLs. */
export const SITE_URL = "https://neverfoldmedia.vercel.app";
export const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61597934164824";
export const SITE_NAME = "Never Fold Media";

export const PAGE_SEO = {
  "/": [
    "Texas Legal Tools & Odessa Public Records",
    "Read the Odessa police blotter and Ector County felony dispositions. Explore free Texas deadline tools and educational manuals from Never Fold Media.",
  ],
  "/records": [
    "Ector County Felony Records & Odessa Police Blotter",
    "Browse published Ector County felony indictments, dispositions, civil forfeitures and the Odessa police blotter with links to original sources.",
  ],
  "/family": [
    "Texas Family & County Jail Resources",
    "Educational resources for Texas families facing CPS, custody or a jail booking: jail standards, practical checklists and family manuals.",
  ],
  "/inside": [
    "Texas Prison, Parole & Appeal Resources",
    "Explore educational prison, parole, revocation and appeal resources, preparation checklists and manuals for people inside and their families.",
  ],
  "/tools": [
    "Free Texas Legal Deadline Tools",
    "Use free Texas deadline clocks, public-information request tools, rights cards and hearing preparation resources. Educational tools, not legal advice.",
  ],
  "/store": [
    "Texas Legal Education Books & Manuals",
    "Browse Never Fold Media educational manuals for Texas criminal, family, civil and prison matters. Compare available books and litigation packs.",
  ],
  "/intel": [
    "West Texas Courthouse Directory",
    "Find West Texas courthouse and clerk information alongside public-record sources and educational court preparation resources.",
  ],
  "/desks": [
    "Texas Case Preparation Desks",
    "Organize criminal, parole, civil and institutional records with seven Never Fold desks. Build a chronology and keep every claim tied to its source.",
  ],
  "/bodycam": [
    "Bodycam Preservation & Delete-Date Tool",
    "Estimate bodycam and dashcam retention dates and prepare a preservation or public-information letter. Educational estimates, not agency guarantees.",
  ],
  "/cost": [
    "Texas Bond & Court Cost Estimator",
    "Compare planning estimates for Texas bonds, fines, court costs and lawyer fees by charge class. These ranges are estimates, not quotes.",
  ],
  "/jaildays": [
    "Texas Jail Days & Article 17.151 Clock",
    "Count days held and explore Texas Article 17.151 release-clock estimates with a family summary. Confirm case deadlines with qualified counsel.",
  ],
  "/name": [
    "Ector County Public Felony Timeline Search",
    "Search names in published Ector County felony records and compare indictments with dispositions. An indictment is an accusation, not a conviction.",
  ],
  "/seized": [
    "Texas Seized Property & Forfeiture Clock",
    "Explore Texas seized-property deadline estimates and an educational claim checklist. Check your citation and court rules before relying on a date.",
  ],
  "/plea": [
    "Texas Plea Offer Planning Board",
    "Organize plea-offer notes locally on your device and review clearly labeled examples. Not a verified public database or a prediction of outcomes.",
  ],
  "/portal": [
    "Local Case Preparation Worksheet",
    "Review case dates and missing-paper checklists with a local educational worksheet from Never Fold Media. Not a lawyer or a prediction of your case.",
  ],
  "/login": ["Account", "Access your Never Fold Media account."],
} as const;

export function pageSeo(path: keyof typeof PAGE_SEO, search: Record<string, unknown> = {}) {
  let [title, description]: readonly [string, string] = PAGE_SEO[path];
  let canonicalPath: string = path;
  if (path === "/records") {
    if (search.view === "BLOTTER") {
      title = "Odessa Police Blotter";
      description =
        "Read the Odessa police blotter by date, search published incident lines and open original city PDFs. No suspect or victim names are invented.";
      canonicalPath += "?view=BLOTTER";
    } else if (search.view === "FORFEITURE") {
      title = "Ector County Civil Forfeiture Actions";
      description =
        "Browse published Ector County civil forfeiture actions, amounts and original Odessa American sources. These actions are not criminal charges.";
      canonicalPath += "?view=FORFEITURE";
    } else if (search.view === "SEX") {
      title = "Ector County Published Sex-Offense Records";
      description =
        "Read published Ector County sex-offense indictments and dispositions with original sources. An indictment is an accusation, not a conviction.";
      canonicalPath += "?view=SEX";
    } else if (search.kind === "DISPOSITION" || search.kind === "INDICTMENT") {
      const dispositions = search.kind === "DISPOSITION";
      title = `Ector County Felony ${dispositions ? "Dispositions" : "Indictments"}`;
      description = dispositions
        ? "Read published Ector County felony dispositions and case outcomes with links to Odessa American sources. Free to browse; no account required."
        : "Read published Ector County felony indictments with original sources. Every person is presumed innocent; an indictment is not a conviction.";
      canonicalPath += `?view=ROLL&kind=${search.kind}`;
    }
  }
  return {
    meta: [
      { title: `${title} | ${SITE_NAME}` },
      { name: "description", content: description },
      {
        name: "robots",
        content: path === "/login" ? "noindex, follow" : "index, follow, max-image-preview:large",
      },
    ],
    links: [{ rel: "canonical", href: SITE_URL + canonicalPath }],
  };
}

export const SITE_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      sameAs: [FACEBOOK_URL],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      alternateName: "UNREPRESENTED",
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-US",
    },
  ],
};
