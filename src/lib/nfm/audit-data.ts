/** Oversight figures and citizen-audit video metadata from the Jan 1, 2027 source check. */

export const TCOLE_2025 = {
  source: "https://www.tcole.texas.gov/document/racial-profiling-public-2.xlsx",
  index: "https://www.tcole.texas.gov/content/racial-profiling-reports",
  rows: [
    {
      agency: "Odessa Police Department",
      stops: "20,136",
      detail: "Black 1,784; White 4,646; Hispanic/Latino 13,412; searches 1,671; arrests 119.",
    },
    {
      agency: "Ector County Sheriff's Office",
      stops: "1,696",
      detail: "Black 49; White 501; Hispanic/Latino 1,133.",
    },
    { agency: "ECISD PD", stops: "3,231", detail: "" },
    { agency: "Hospital District PD", stops: "396", detail: "" },
    { agency: "Constable Pct 1", stops: "349", detail: "" },
    { agency: "Constable Pct 4", stops: "37", detail: "" },
    { agency: "Odessa College PD", stops: "42", detail: "" },
  ],
};

export const TCOLE_2024 = {
  source: "https://www.tcole.texas.gov/document/racial-profiling-comprehensive-12.xlsx",
  rows: [
    { agency: "Odessa Police Department", stops: "18,282" },
    { agency: "Ector County Sheriff's Office", stops: "1,993" },
    { agency: "ECISD PD", stops: "2,380" },
  ],
  exempt:
    "Constable Pct 2 and 3, the DA's office, and Odessa Fire filed “Exempt.”",
};

export const TCJS_NOTICE = {
  list: "https://www.tcjs.state.tx.us/non-compliant-jails/",
  pdf: "https://www.tcjs.state.tx.us/wp-content/uploads/2026/11/Ector_NC_202610.pdf",
  news: "https://www.firstalert7.com/2026/11/16/ector-county-jail-cited-noncompliance-over-faulty-inmate-intercoms/",
  detail:
    "Notice of Non-Compliance dated November 4, 2026, citing the inspection of October 26–28, 2026. Standard 275.1: “5 of the 7 seven housing units and multiple holding cells did not have functioning intercoms.”",
};

export const TCJS_PAST = {
  source:
    "https://www.texasjailproject.org/organizations/texas-commission-on-jail-standards/non-compliance-reports/ector-county-01-02-24-non-compliant-jail-report/",
  detail: "Past Ector notices listed there: January 2, 2024 (health services, dressing changes), May 29, 2023, and January 19, 2022.",
};

export const JAIL_POPULATION = {
  source: "https://www.tcjs.state.tx.us/wp-content/uploads/2026/12/PopReportCurrent.xlsx",
  detail: "Ector, December 1, 2026: capacity 1,079, total population 836, 77.5% of capacity.",
};

export const CUSTODIAL_DEATHS = {
  dataset: "https://data.texas.gov/dataset/Custodial-Deaths-Report/ypvi-69jj",
  api: "https://data.texas.gov/resource/ypvi-69jj.json?county=Ector",
  detail:
    "130 Ector rows, 60 of them current versions, covering 2005–2025. Current versions by year: 2023: 3; 2024: 2; 2025: 3. The latest current report named in the source check is ECSO 25-545-UF, dated July 6, 2025.",
};

export const OIS_RELEASE = {
  source: "https://www.odessa-tx.gov/CivicAlerts.aspx?aid=3415",
  detail:
    "December 20, 2026, 4500 block of E. University. The city release says the case was turned over to the Texas Rangers and the officer was placed on administrative leave.",
};

export const OIS_DATABASE = "https://oag.my.site.com/oisreports/apex/OISReportsPage";

export const NO_COMPLAINT_STATS = [
  {
    label: "OPD illegal profiling policy",
    href: "https://www.odessa-tx.gov/587/Illegal-Profiling-Policy",
    detail: "Policy text only. No annual report is posted there.",
  },
  {
    label: "OPD crime statistics",
    href: "https://www.odessa-tx.gov/582/Crime-Statistics",
    detail: "Says OPD sends monthly UCR data to DPS. No complaint or use-of-force statistics.",
  },
  {
    label: "County citizen complaints",
    href: "https://www.ectorcountytx.gov/223/Citizen-Complaints",
    detail: "Explains how to complain. No statistics published.",
  },
];

export type AuditVideo = {
  id: string;
  title: string;
  channel: string;
  date: string;
  location: string;
  url: string;
};

export const AUDIT_VIDEOS: AuditVideo[] = [
  {
    id: "ASanrsV7Bzk",
    title: "1st Amendment & Complaint Audit: Odessa PD",
    channel: "The Battousai",
    date: "2017-09-29",
    location: "Odessa PD",
    url: "https://www.youtube.com/watch?v=ASanrsV7Bzk",
  },
  {
    id: "GNvQpMJmIIA",
    title: "First Amendment audit on Odessa Police Department",
    channel: "crazy carl",
    date: "2018-08-25",
    location: "Odessa PD",
    url: "https://www.youtube.com/watch?v=GNvQpMJmIIA",
  },
  {
    id: "xgH4g2vFP6g",
    title: "First Amendment audit on Odessa Police Department recorded version part 2 of live stream",
    channel: "crazy carl",
    date: "2018-09-11",
    location: "Odessa PD",
    url: "https://www.youtube.com/watch?v=xgH4g2vFP6g",
  },
  {
    id: "mu9yxD3VvYs",
    title: "Odessa Police Department Audit",
    channel: "Odessa Tx Scanner",
    date: "2025-07-05",
    location: "Odessa PD",
    url: "https://www.youtube.com/watch?v=mu9yxD3VvYs",
  },
  {
    id: "KVDe6lUQ9_c",
    title: "Odessa Police Department Audit",
    channel: "Odessa Tx Scanner",
    date: "2025-07-05",
    location: "Odessa PD",
    url: "https://www.youtube.com/watch?v=KVDe6lUQ9_c",
  },
  {
    id: "4lymp0VY_oI",
    title: "We Audited the Odessa Police Department… Here's What Happened",
    channel: "Nino America",
    date: "2026-07-18",
    location: "Odessa PD",
    url: "https://www.youtube.com/watch?v=4lymp0VY_oI",
  },
  {
    id: "6qJ1bdWdaZE",
    title: "first amendment audit Ector County Sheriff Odessa TX",
    channel: "Pink Camera Magic",
    date: "2020-08-21",
    location: "ECSO and jail",
    url: "https://www.youtube.com/watch?v=6qJ1bdWdaZE",
  },
  {
    id: "L-o7PAy5Idg",
    title: "Ector County Sheriffs Audit",
    channel: "Odessa Tx Scanner",
    date: "2025-06-17",
    location: "ECSO and jail",
    url: "https://www.youtube.com/watch?v=L-o7PAy5Idg",
  },
  {
    id: "5BiVxXw4638",
    title: "Ector County Sheriffs Audit",
    channel: "Odessa Tx Scanner",
    date: "2025-06-18",
    location: "ECSO and jail",
    url: "https://www.youtube.com/watch?v=5BiVxXw4638",
  },
  {
    id: "GQ7n06i-3V0",
    title: "Ector County Sheriffs Audit FOIA request",
    channel: "Odessa Tx Scanner",
    date: "2025-06-19",
    location: "ECSO and jail",
    url: "https://www.youtube.com/watch?v=GQ7n06i-3V0",
  },
  {
    id: "NfOtq4nhOX0",
    title: "First Amendment audit on the municipal court in Odessa Texas",
    channel: "crazy carl",
    date: "2018-08-25",
    location: "Odessa Municipal Court",
    url: "https://www.youtube.com/watch?v=NfOtq4nhOX0",
  },
  {
    id: "P7JuoH_-BaA",
    title: "First Amendment audit on Odessa Municipal Court Returned number 2",
    channel: "crazy carl",
    date: "2018-09-11",
    location: "Odessa Municipal Court",
    url: "https://www.youtube.com/watch?v=P7JuoH_-BaA",
  },
  {
    id: "Xc55GsS1L6w",
    title: "Odessa Municipal Court",
    channel: "Odessa Tx Scanner",
    date: "2025-06-22",
    location: "Odessa Municipal Court",
    url: "https://www.youtube.com/watch?v=Xc55GsS1L6w",
  },
  {
    id: "-uPlTc4A1Tk",
    title: "Odessa Municipal Court visit",
    channel: "Odessa Tx Scanner",
    date: "2026-06-02",
    location: "Odessa Municipal Court",
    url: "https://www.youtube.com/watch?v=-uPlTc4A1Tk",
  },
  {
    id: "apHSr5B4oac",
    title: "New Odessa court rules target cameras",
    channel: "Odessa Tx Scanner",
    date: "2026-06-05",
    location: "Odessa courts",
    url: "https://www.youtube.com/watch?v=apHSr5B4oac",
  },
  {
    id: "c4DX8L7MBO8",
    title: "We Put the Ector County Courthouse to the Test",
    channel: "Nino America",
    date: "2026-07-17",
    location: "Ector County Courthouse",
    url: "https://www.youtube.com/watch?v=c4DX8L7MBO8",
  },
  {
    id: "noRZU-wnw0E",
    title: "We Audited Odessa City Hall… We Didn't Expect This",
    channel: "Nino America",
    date: "2026-07-22",
    location: "Odessa City Hall",
    url: "https://www.youtube.com/watch?v=noRZU-wnw0E",
  },
];

export const AUDIT_LOCATIONS = [
  "Odessa PD",
  "ECSO and jail",
  "Odessa Municipal Court",
  "Odessa courts",
  "Ector County Courthouse",
  "Odessa City Hall",
] as const;
