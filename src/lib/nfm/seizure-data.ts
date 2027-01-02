/** Forfeiture-fund and seizure notes from the Jan 1, 2027 source check. */

export const DOJ_SHARING = [
  {
    year: "FY2025",
    agency: "Ector County Sheriff's Office",
    cash: "$25,764",
    sales: "$0",
    total: "$25,764",
    note: "No Odessa PD row and no Ector County DA row in the Texas file.",
    source: "https://www.justice.gov/afp/media/1424691/dl?inline",
    index: "https://www.justice.gov/afp/fy2025-equitable-sharing-payment-cash-and-sales-proceeds-recipient-agency-state",
  },
  {
    year: "FY2024",
    agency: "Ector County Sheriff's Office",
    cash: "$10,730",
    sales: "$0",
    total: "$10,730",
    note: "No Odessa PD row in the Texas file.",
    source: "https://www.justice.gov/afp/media/1386896/dl?inline",
    index: "https://www.justice.gov/afp/fy2024-equitable-sharing-payment-cash-and-sales-proceeds-recipient-agency-state",
  },
];

export const DOJ_FY2026 =
  "https://www.justice.gov/afp/fy2026-equitable-sharing-payment-cash-and-sales-proceeds-recipient-agency-state";

export const CITY_DRUG_FUND = {
  source: "https://www.odessa-tx.gov/DocumentCenter/View/21806/Adopted-Budget-Book-FY-2026---2027",
  page: "Adopted Budget FY2026–27, Drug Forfeiture Fund, page 106",
  rows: [
    ["Beginning balance, audited 2024-25", "$1,054,195"],
    ["State funds, 2025-26 estimated", "$46,870"],
    ["Federal funds / Treasury, 2025-26 estimated", "$760"],
    ["Federal funds / Justice, 2025-26 estimated", "$3,374"],
    ["Revenue total, 2025-26 estimated", "$51,004"],
    ["Supplies, 2025-26 estimated", "$239,285"],
    ["Capital outlay, 2025-26 estimated", "$33,833"],
    ["Ending balance, 2025-26 estimated", "$712,695"],
    ["Ending balance, 2026-27 budget", "$254,695"],
  ],
};

export const CITY_ACFR =
  "https://www.odessa-tx.gov/DocumentCenter/View/19349/Comprehensive-Annual-Financial-Report-of-the-Year-Ending-September-30-2025";

export const COUNTY_FUNDS = {
  source: "https://www.ectorcountytx.gov/Archive.aspx?ADID=299",
  year: "Year ended September 30, 2025",
  rows: [
    {
      fund: "District Attorney Criminal Forfeiture Fund",
      detail:
        "Additions held for others $434,053; recipient payments $379,265; ending net position $278,899.",
    },
    {
      fund: "Sheriff's Criminal Forfeiture Fund",
      detail: "Additions $41,177; recipient payments $148,535; ending net position $95,674.",
    },
    {
      fund: "County Attorney Criminal Forfeiture",
      detail: "Additions $48; ending net position $1,639.",
    },
  ],
};

export const COMMISSIONERS_ITEM = {
  source: "https://www.ectorcountytx.gov/AgendaCenter/ViewFile/Agenda/_01072027-141",
  detail:
    "January 7, 2027 Commissioners Court agenda, item 17: budget amendment to DA Forfeiture Fund, Subscriptions, 082-120-5207 from Unreserved Fund Balance, 082-3310 for $15,000.00.",
};

export const AG_FORFEITURE_REPORT = {
  source:
    "https://www.texasattorneygeneral.gov/sites/default/files/files/divisions/criminal-justice/Annual-Report-of-Forfeited-Funds-for-2025-pdf.pdf",
  detail:
    "The 2025 Texas AG Annual Report of Forfeited Funds gives statewide totals only. All agencies total $42,384,292. It has no agency breakdown.",
  earlier: "https://www.texasattorneygeneral.gov/open-government/open-reports-and-publications",
};

export const CHAPTER_59 = {
  forms: "https://www.texasattorneygeneral.gov/divisions/law-enforcement/forms-and-reports",
  portal: "https://oag.my.site.com/cjrs/login",
  detail:
    "Agency Chapter 59 reports are filed in the Criminal Justice Reporting System, which requires a login. No public search of agency-level Chapter 59 reports was found.",
};

export const SEIZURE_NEWS = [
  {
    when: "October 1, 2026",
    title: "ECSO and DEA seizure on Monahans Street",
    detail:
      "ECSO special investigations and DEA seized 72 grams of cocaine on Monahans Street on September 25.",
    source: "https://www.oaoa.com/local-news/detectives-seize-72-grams-of-cocaine/",
    scope: "Ector County",
  },
  {
    when: "March 2026",
    title: "OPD detectives seize fentanyl, cocaine, and heroin",
    detail: "OPD detectives seized 466 grams of fentanyl, 103 grams of cocaine, 20 grams of heroin, and more.",
    source: "https://www.oaoa.com/local-news/detectives-seize-466-grams-of-fentanyl-make-arrests/",
    scope: "Odessa",
  },
  {
    when: "August 26, 2026",
    title: "DPS oilfield-theft operation",
    detail:
      "DPS CID oilfield-theft operation with asset seizures. The warrants were in Reeves, Rockwall, Kaufman, and Hunt counties and Oklahoma, not Ector. Regional only.",
    source:
      "https://www.oaoa.com/local-news/dps-operation-targets-organized-oilfield-theft-enterprise-millions-of-dollars-in-assets-seized/",
    scope: "Regional, not an Ector warrant",
  },
];

export const CONTRABAND_2025 = {
  source: "https://www.tcole.texas.gov/document/racial-profiling-public-2.xlsx",
  index: "https://www.tcole.texas.gov/content/racial-profiling-reports",
  note: "These are traffic-stop contraband counts, not asset-forfeiture totals.",
  rows: [
    { agency: "Odessa Police Department", drugs: "390", currency: "1", weapons: "31" },
    { agency: "Ector County Sheriff's Office", drugs: "13", currency: "not listed in the source check", weapons: "3" },
  ],
};

export const COMPTROLLER_NOTE = {
  source:
    "https://comptroller.texas.gov/about/media-center/news/20261223-comptroller-huffines-adds-civil-asset-forfeiture-ban-to-grants-1798035538684",
  detail:
    "On December 23, 2026, the Comptroller added a civil-forfeiture ban to its grants. This is policy news, not a local seizure count.",
};
