/** Drone-program notes copied from the Jan 1, 2027 source check. No flight log was found. */

export type CitedNote = {
  when: string;
  title: string;
  detail: string;
  source: string;
  sourceLabel: string;
};

export const DRONE_TIMELINE: CitedNote[] = [
  {
    when: "August 2022",
    title: "OPD drone-as-first-responder trial",
    detail:
      "Odessa police received FAA authorization for a one-year drone-as-first-responder trial with Paladin Drones (Knighthawk), starting with five drones.",
    source: "https://nesaus.org/texas-city-to-begin-drone-as-a-first-responder-program/",
    sourceLabel: "NESA, August 2022",
  },
  {
    when: "January 9, 2024",
    title: "Axon Air quote, not a purchase record",
    detail:
      "A council work-session packet includes an Axon Enterprise quote listing AXON AIR items: DJI Matrice 300 RTK, DJI Mavic 2 Enterprise kits, Zenmuse H20T, and UAS licenses and training. The packet is a quote. It is not proof of purchase.",
    source: "https://www.odessa-tx.gov/AgendaCenter/ViewFile/ArchivedAgenda/_01092024-721",
    sourceLabel: "Odessa work-session agenda packet",
  },
  {
    when: "November 1, 2024",
    title: "ECSO drone team in oilfield-theft arrests",
    detail:
      "Yourbasin reported that the Ector County Sheriff’s Office drone team helped make arrests in oilfield-theft cases.",
    source:
      "https://www.yourbasin.com/news/ecso-k-9-drone-teams-work-together-to-thwart-crime-multiple-arrests-made/",
    sourceLabel: "Yourbasin",
  },
  {
    when: "November 21, 2024",
    title: "Sheriff’s offices described as having drone teams",
    detail: "First Alert 7 reported: “Both sheriff's offices have drone teams.”",
    source: "https://www.firstalert7.com/2024/11/21/special-report-future-local-law-enforcement/",
    sourceLabel: "First Alert 7",
  },
  {
    when: "June 26, 2025",
    title: "OPD drones and a helicopter in a drug case",
    detail:
      "The Odessa American reported that Odessa police used drones and a helicopter at 716 E. Snyder.",
    source: "https://www.oaoa.com/local-news/drones-helicopter-used-in-drug-bust/",
    sourceLabel: "Odessa American",
  },
  {
    when: "November 25, 2025",
    title: "Council work session on Fusus and DFR",
    detail:
      "Minutes record a discussion of the purchase of FUSUS and DFR for the Odessa Police Department. Chief Mike Gerke said the DFR was “five drones to work remotely,” launched for accidents and fire, at a cost of “$304,734.67 a year.”",
    source: "https://www.odessa-tx.gov/AgendaCenter/ViewFile/Minutes/_11252025-915",
    sourceLabel: "Odessa council work-session minutes",
  },
  {
    when: "November 25, 2025",
    title: "Secondary summary names Skydio",
    detail:
      "A Citizen Portal summary of the same meeting says the DFR vendor is Skydio and that council members asked about civil-liberty safeguards. This is a secondary summary, not the minutes.",
    source:
      "https://citizenportal.ai/articles/7222179/texas/ector-county/odessa/chief-outlines-purchase-of-fusus-cameraintegration-and-skydio-dfr-drones-council-raises-privacy-questions",
    sourceLabel: "Citizen Portal summary",
  },
  {
    when: "February 24, 2026",
    title: "HIDTA funds for a drone",
    detail:
      "Resolution 2026R-18 lets OPD spend an extra $19,681 from the 2024 HIDTA grant for the purchase of a drone.",
    source: "https://www.odessa-tx.gov/AgendaCenter/ViewFile/Minutes/_02242026-944",
    sourceLabel: "Odessa council minutes",
  },
];

export const DRONE_PROGRAM_NOTES: CitedNote[] = [
  {
    when: "Checked January 1, 2027",
    title: "OPD site names a drone unit and links no log",
    detail:
      "The police page says the Field Operations Bureau handles “special units like SWAT and drones.” No flight log is linked.",
    source: "https://www.odessa-tx.gov/381/Police",
    sourceLabel: "City of Odessa police page",
  },
  {
    when: "2017 inventory",
    title: "ECSO drone listed in 2017",
    detail:
      "Atlas of Surveillance, citing Bard College data, says ECSO operated one DJI Inspire as of 2017.",
    source: "https://www.atlasofsurveillance.org/a/TX0680000UAV",
    sourceLabel: "Atlas of Surveillance",
  },
];

export const FLOCK_PORTAL = {
  url: "https://transparency.flocksafety.com/odessa-tx-pd/",
  updated: "Friday, January 1, 2027",
  retention: "30 days",
  cameras: "65",
  vehicles: "1,325,128",
  searches: "303",
  hotlists: "NCIC, NCMEC Amber Alert",
  hits: "7,197",
};

export const DRONE_REPORT_LAW =
  "https://law.justia.com/codes/texas/government-code/title-4/subtitle-b/chapter-423/section-423-008/";

export const PIA_TEMPLATE =
  "All unmanned aircraft / drone flight logs, mission logs, and flight histories for [agency] from [start] to [end], including date, time, launch location, incident or call type, and purpose; any Drone as First Responder (DFR) mission reports or dashboards; the agency's written drone policies; contracts, invoices and purchase orders for drone hardware or software (including Skydio, Paladin, Axon Air, Fusus); and any report prepared under Texas Government Code §423.008 for 2023–2024 and 2025–2026.";

export const RECORDS_CONTACTS = [
  {
    agency: "City of Odessa / OPD",
    detail:
      "Public Information Request Center. Police records: Records Unit, 205 N. Grant Ave, 432-335-3306, PDRecords@odessa-tx.gov.",
    links: [
      {
        href: "https://www.odessa-tx.gov/753/Public-Information-Request-Center",
        label: "Public Information Request Center",
      },
      {
        href: "https://www.odessa-tx.gov/911/Obtaining-a-Police-Report-or-Record",
        label: "Obtaining a police report or record",
      },
    ],
  },
  {
    agency: "Ector County Sheriff’s Office",
    detail:
      "Email Lupe.Bretado@ectorcountysheriff.us, phone 432-335-3050, 2500 S U.S. Highway 385, Odessa, TX 79766. A §423.008 drone report would be requested from ECSO.",
    links: [{ href: "https://www.ectorcountytx.gov/220/Sheriff", label: "Sheriff’s Office" }],
  },
  {
    agency: "Other Ector County requests",
    detail: "Portal, or email pir@ectorcountytx.gov.",
    links: [
      { href: "https://ectortx.forms.govos.com/f/PublicInformation", label: "County records portal" },
      { href: "https://www.ectorcountytx.gov/page/ector.PIO", label: "County public information" },
    ],
  },
];
