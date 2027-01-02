export type JudgeFact = { label: string; text: string; source: string; sourceLabel: string };
export type JudgeSheet = {
  id: string;
  name: string;
  court: string;
  phone: string;
  official: string;
  facts: JudgeFact[];
  review?: { title: string; text: string; source: string; date: string };
};

export const JUDGE_RESEARCH_DATE = "January 1, 2027";
export const ECTOR_PORTAL =
  "https://www.ectorcountytx.gov/246/Information-Public-Portal-to-Court-Recor";
const LOW_REVIEW =
  "https://www.scjc.texas.gov/media/46943/scr-22-0003-low-opinion-dissent-issued-4-26-23.pdf";
const court = (page: string) => `https://www.ectorcountytx.gov/${page}`;

/** Source-specific snapshots, not a live roster or a complete judicial-history database. */
export const JUDGES: JudgeSheet[] = [
  {
    id: "denn-whalen",
    name: "Denn Whalen",
    court: "70th District Court",
    phone: "432-498-4270",
    official: court("255/70th-District-Court"),
    facts: [
      {
        label: "Official listing",
        text: "The county court page lists Denn Whalen as judge. Office: 300 N Grant, Room 316, Odessa, TX 79761, as listed on that page. Confirm the room before visiting.",
        source: court("255/70th-District-Court"),
        sourceLabel: "Ector County · 70th court page",
      },
      {
        label: "Dockets & rules",
        text: "The court page links civil jury, criminal jury, pre-trial and plea-conference dockets, jury-trial weeks, and attorney-fee information. Dockets may change; read the current document.",
        source: court("255/70th-District-Court"),
        sourceLabel: "Ector County · docket links",
      },
      {
        label: "Historical background · secondary source",
        text: "Ballotpedia reports an undergraduate degree from UT Austin, a JD from Texas Tech, 18 years in private practice before election to the bench in 2006, and prior municipal-court service. That page warns it is not regularly updated; this is historical background, not verification of the current term.",
        source: "https://ballotpedia.org/Denn_Whalen",
        sourceLabel: "Ballotpedia · dated historical biography",
      },
    ],
  },
  {
    id: "justin-low",
    name: "Justin Low",
    court: "161st District Court",
    phone: "432-498-4260",
    official: court("251/161st-District-Court"),
    facts: [
      {
        label: "Official listing",
        text: "The county court page lists Justin Low as judge. Office: 300 North Grant, Room 316, Odessa, TX 79761.",
        source: court("251/161st-District-Court"),
        sourceLabel: "Ector County · 161st court page",
      },
      {
        label: "Court administration",
        text: "The court identifies Yadira Hernandez as court coordinator and Joel Rodriguez as official court reporter. Its transcript instructions request the cause number, style, and hearing date. Its civil-setting instructions require copying all parties; the page states no Zoom or telephonic hearings.",
        source: court("251/161st-District-Court"),
        sourceLabel: "Ector County · published procedures",
      },
      {
        label: "Historical professional background",
        text: "The April 26, 2023 review opinion records Low’s testimony that he became judge on January 1, 2021, had been an attorney since 1995, and was board-certified in criminal law. This is a historical account, not a current bar-certification check.",
        source: LOW_REVIEW,
        sourceLabel: "Special Court of Review · 2023 opinion",
      },
    ],
    review: {
      title: "2023 review: charges dismissed; not guilty in this proceeding",
      date: "April 26, 2023",
      source: LOW_REVIEW,
      text: "SCR 22-0003 / CJC 21-1145 reviewed the commission’s public admonition and education order concerning May 7, 2021 jury-prequalification remarks. The majority held that the commission did not prove a willful violation of Canons 3B(4), 3B(6), or the Texas Constitution, dismissed the sanction and education order, and found Low ‘not guilty’ of all charges in this proceeding. Justice Julie Countiss dissented and would have upheld discipline. Read both opinions; the earlier admonition must not be presented as an upheld sanction. This entry is limited to that proceeding, not a complete disciplinary history.",
    },
  },
  {
    id: "lori-ruiz-crutcher",
    name: "Lori Ruiz-Crutcher",
    court: "244th District Court",
    phone: "432-498-4240",
    official: court("252/244th-District-Court"),
    facts: [
      {
        label: "Official listing",
        text: "The county court page lists Lori Ruiz-Crutcher as judge. Office: 300 N Grant, Room 316, Odessa, TX 79761, as listed on that page. Confirm the room before visiting.",
        source: court("252/244th-District-Court"),
        sourceLabel: "Ector County · 244th court page",
      },
      {
        label: "Court administration",
        text: "Chaka Quiller is identified as court coordinator and Jordana Hodges as official court reporter. The transcript instructions request cause number, style, and hearing date.",
        source: court("252/244th-District-Court"),
        sourceLabel: "Ector County · transcript instructions",
      },
      {
        label: "Published procedures",
        text: "The civil-hearing procedure calls for an e-filed request and proposed blank setting order before requesting dates, with all parties copied on coordinator emails. The page states no Zoom or telephonic hearings. Check the official page for changes.",
        source: court("252/244th-District-Court"),
        sourceLabel: "Ector County · hearing instructions",
      },
    ],
  },
  {
    id: "john-shrode",
    name: "John Shrode",
    court: "358th District Court",
    phone: "432-498-4250",
    official: court("253/358th-District-Court"),
    facts: [
      {
        label: "Official listing",
        text: "The county court page lists John Shrode as judge. Office: 300 N Grant, Room 322, Odessa, TX 79761.",
        source: court("253/358th-District-Court"),
        sourceLabel: "Ector County · 358th court page",
      },
      {
        label: "Published court documents",
        text: "The official page links dress-code information, civil guardian-ad-litem and mediation appointment lists, and documents concerning alternative dispute resolution, court appointments, plea deadlines and shackling orders. A link’s presence is not a summary of its contents.",
        source: court("253/358th-District-Court"),
        sourceLabel: "Ector County · document index",
      },
      {
        label: "Appointment & professional history",
        text: "The governor’s December 29, 2020 announcement records his appointment and describes prior private practice, service as an Ector County prosecutor, and 11 years as an El Paso prosecutor. The term described in that announcement was historical, not the current term.",
        source:
          "https://gov.texas.gov/news/post/governor-abbott-appoints-shrode-to-358th-judicial-district-court",
        sourceLabel: "Texas Governor · December 29, 2020",
      },
      {
        label: "Education · historical official biography",
        text: "The same announcement lists a BBA in Marketing and JD from Texas Tech and an MA in Counseling from UT Permian Basin.",
        source:
          "https://gov.texas.gov/news/post/governor-abbott-appoints-shrode-to-358th-judicial-district-court",
        sourceLabel: "Texas Governor · appointment biography",
      },
    ],
  },
  {
    id: "sara-kate-shock",
    name: "Sara Kate Shock",
    court: "446th District Court",
    phone: "432-498-4393",
    official: court("254/446th-District-Court"),
    facts: [
      {
        label: "Official listing",
        text: "The current county court page names Judge Sara Kate Shock. Office: 300 N Grant, Room 109, Odessa, TX 79761. Michelle Conn is listed as court administrator.",
        source: court("254/446th-District-Court"),
        sourceLabel: "Ector County · 446th court page",
      },
      {
        label: "Name used in historical records · secondary cross-reference",
        text: "Texas State Directory identifies her as Sara Kate Billingsley Shock. Older appointment records use Sara Kate Billingsley; the current county page uses Sara Kate Shock.",
        source: "https://www.txdirectory.com/online/person/?id=52996&office=25802",
        sourceLabel: "Texas State Directory Press · updated October 1, 2026",
      },
      {
        label: "Appointment & education · historical official biography",
        text: "The August 18, 2015 governor’s announcement appointed Sara Kate Billingsley effective September 1, 2015. It describes prior service as managing partner at the Billingsley Law Firm and associate at Todd, Barron, Thomason & Hudman, a BBA from UT Permian Basin, and a JD from the University of Oklahoma. It is not a current term or employment statement.",
        source:
          "https://gov.texas.gov/news/post/governor_abbott_appoints_billingsley_judge_of_446th_judicial_district_court",
        sourceLabel: "Texas Governor · August 18, 2015",
      },
      {
        label: "Published family-court resources",
        text: "The court page provides pro se instructions, family-law orders and forms, parenting-class requirements, and a docket schedule. The schedule labels itself ‘As of May 1, 2025’ and subject to change; confirm a setting with the court. Associate judges Kathy Wilson (Title IV-D) and Tracy Scown (CPS) are separately listed.",
        source: court("254/446th-District-Court"),
        sourceLabel: "Ector County · forms and docket information",
      },
    ],
  },
];
