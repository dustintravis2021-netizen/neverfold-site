/** Organized from the live Never Fold repo. Titles, prices, and courthouse rows are theirs. */

export type ShelfRoom = "INSIDE" | "TEXAS" | "NATIONAL" | "VAULT" | "BUNDLE";

export type ShelfBook = {
  sku: string;
  room: ShelfRoom;
  title: string;
  desc: string;
  price: number;
  slug: string;
  live?: boolean;
};

export const SHELF: ShelfBook[] = [
  { sku: "TX-01", room: "TEXAS", title: "UNREPRESENTED: Texas Flagship", desc: "Complete Texas pro se litigation manual — TRCP, TCCP and the filing playbook.", price: 29, slug: "tx-01-texas" },
  { sku: "TX-02", room: "TEXAS", title: "UNREPRESENTED: Texas Criminal & Traffic", desc: "Arrests, traffic jury demands, Art. 17.151 and motions to suppress.", price: 29, slug: "tx-02-criminal" },
  { sku: "TX-03", room: "TEXAS", title: "UNREPRESENTED: Texas Family", desc: "Texas family court: custody, divorce, SAPCR filings, temporary orders and enforcement.", price: 34, slug: "tx-03-family", live: true },
  { sku: "TX-04", room: "TEXAS", title: "UNREPRESENTED: Texas Civil & Debt", desc: "Debt buyers, TRCP 99(b), TRE 803(6) and summary judgment.", price: 29, slug: "tx-04-civil" },
  { sku: "TX-05", room: "TEXAS", title: "UNREPRESENTED: Foreclosure Defense", desc: "Tex. Prop. Code § 51.002, TRO filings and mortgage audits.", price: 34, slug: "tx-05-foreclosure" },
  { sku: "TX-06", room: "TEXAS", title: "UNREPRESENTED: Civil Rights (§ 1983)", desc: "42 U.S.C. § 1983 claims, qualified immunity and federal pleading.", price: 34, slug: "tx-06-civil-rights" },
  { sku: "TX-07", room: "INSIDE", title: "UNREPRESENTED: The Inside Edition", desc: "Texas county jail and TDCJ deskbook. Parole, back-time and writs. Mailed in from the publisher.", price: 29, slug: "tx-07-inside" },
  { sku: "NAT-CA", room: "NATIONAL", title: "UNREPRESENTED: California", desc: "California CCP, CRC and Judicial Council pro se execution.", price: 29, slug: "nat-ca" },
  { sku: "NAT-FL", room: "NATIONAL", title: "UNREPRESENTED: Florida", desc: "Florida Rules of Civil Procedure and circuit court execution.", price: 29, slug: "nat-fl" },
  { sku: "NAT-NY", room: "NATIONAL", title: "UNREPRESENTED: New York", desc: "NY CPLR, NYSCEF e-filing and courtroom execution.", price: 29, slug: "nat-ny" },
  { sku: "VLT-01", room: "VAULT", title: "Motion Vault: Criminal & Bond", desc: "Editable pleadings, Art. 17.151 bond and discovery motions.", price: 39, slug: "vlt-01-criminal" },
  { sku: "VLT-02", room: "VAULT", title: "Motion Vault: Family & SAPCR", desc: "Editable custody, temporary orders and hearing checklists.", price: 49, slug: "vlt-02-family" },
  { sku: "VLT-03", room: "VAULT", title: "Motion Vault: Civil & Discovery", desc: "Editable answers, verified denials and TRCP 145 waivers.", price: 39, slug: "vlt-03-civil" },
  { sku: "BND-TX", room: "BUNDLE", title: "Full Texas Docket Arsenal Bundle", desc: "All 7 Texas editions plus all 3 motion vaults.", price: 149, slug: "bundle-texas-all" },
  { sku: "BND-FAM", room: "BUNDLE", title: "Texas Family Court War Pack", desc: "TX-03 manual, VLT-02 motion vault, and hearing scripts.", price: 69, slug: "bundle-tx-family" },
  { sku: "TX-08", room: "TEXAS", title: "UNREPRESENTED: Texas Debt", desc: "Sued over a debt? Answer deadlines, debt-buyer proof, and fighting the claim in Texas court.", price: 29, slug: "tx-08-debt", live: true },
  { sku: "TX-09", room: "TEXAS", title: "UNREPRESENTED: Texas Probate", desc: "Texas probate after a death: wills, executors, heirship, deadlines and estate paper.", price: 29, slug: "tx-09-probate", live: true },
  { sku: "LAW-TX", room: "TEXAS", title: "Law Outlaw: Texas Edition", desc: "Texas pro se legal procedure manual by Dustin Anthony Travis, published by Never Fold Media.", price: 29, slug: "law-outlaw-texas", live: true },
  { sku: "OSD-01", room: "VAULT", title: "Open Source Dopamine", desc: "Never Fold Media edition, available now on Gumroad.", price: 39.99, slug: "alsusj", live: true },
];

export const ROOMS: { id: ShelfRoom | "ALL"; label: string }[] = [
  { id: "ALL", label: "All" },
  { id: "INSIDE", label: "Inside" },
  { id: "TEXAS", label: "Texas" },
  { id: "NATIONAL", label: "Outside TX" },
  { id: "VAULT", label: "Vaults" },
  { id: "BUNDLE", label: "Bundles" },
];

export type Hub = {
  id: string;
  city: string;
  county: string;
  group: "PERMIAN" | "METRO";
  featured?: boolean;
  coa: string;
  address: string;
  phone: string;
  courts: string;
  portal: string;
};

export const HUBS: Hub[] = [
  { id: "ector", city: "Odessa", county: "Ector County", group: "PERMIAN", featured: true, coa: "11th Court of Appeals (Eastland)", address: "District Clerk: 300 N Grant Ave Rm 301, Odessa, TX 79761", phone: "(432) 498-4290", courts: "70th, 161st, 244th, 358th, 446th", portal: "https://www.ectorcountytx.gov/246/Information-Public-Portal-to-Court-Recor" },
  { id: "midland", city: "Midland", county: "Midland County", group: "PERMIAN", featured: true, coa: "11th Court of Appeals (Eastland)", address: "500 N Loraine St Ste 300, Midland, TX 79702", phone: "(432) 688-4500", courts: "142nd, 238th, 318th, 385th, 441st", portal: "https://www.co.midland.tx.us/199/District-Clerk" },
  { id: "andrews", city: "Andrews", county: "Andrews County", group: "PERMIAN", coa: "8th Court of Appeals (El Paso)", address: "201 N Main St, Andrews, TX 79714", phone: "(432) 524-1417", courts: "109th Judicial District", portal: "https://www.co.andrews.tx.us/" },
  { id: "howard", city: "Big Spring", county: "Howard County", group: "PERMIAN", coa: "11th Court of Appeals (Eastland)", address: "300 S Main St, Big Spring, TX 79720", phone: "(432) 264-2223", courts: "118th Judicial District", portal: "https://www.co.howard.tx.us/" },
  { id: "ward", city: "Monahans", county: "Ward County", group: "PERMIAN", coa: "8th Court of Appeals (El Paso)", address: "400 S Allen Ave, Monahans, TX 79756", phone: "(432) 943-2751", courts: "143rd Judicial District", portal: "https://www.co.ward.tx.us/" },
  { id: "winkler", city: "Kermit", county: "Winkler County", group: "PERMIAN", coa: "8th Court of Appeals (El Paso)", address: "100 E Winkler St, Kermit, TX 79745", phone: "(432) 586-3359", courts: "109th Judicial District", portal: "https://www.co.winkler.tx.us/" },
  { id: "crane", city: "Crane", county: "Crane County", group: "PERMIAN", coa: "8th Court of Appeals (El Paso)", address: "201 W 6th St, Crane, TX 79731", phone: "(432) 558-3581", courts: "109th Judicial District", portal: "https://www.co.crane.tx.us/" },
  { id: "pecos", city: "Fort Stockton", county: "Pecos County", group: "PERMIAN", coa: "8th Court of Appeals (El Paso)", address: "400 S Nelson St, Fort Stockton, TX 79735", phone: "(432) 336-3503", courts: "83rd & 112th Districts", portal: "https://www.co.pecos.tx.us/" },
  { id: "reeves", city: "Pecos", county: "Reeves County", group: "PERMIAN", coa: "8th Court of Appeals (El Paso)", address: "100 E 4th St, Pecos, TX 79772", phone: "(432) 287-0222", courts: "143rd Judicial District", portal: "https://www.reevescounty.org/" },
  { id: "martin", city: "Stanton", county: "Martin County", group: "PERMIAN", coa: "11th Court of Appeals (Eastland)", address: "301 N St Peter St, Stanton, TX 79782", phone: "(432) 756-3412", courts: "118th Judicial District", portal: "https://www.co.martin.tx.us/" },
  { id: "gaines", city: "Seminole", county: "Gaines County", group: "PERMIAN", coa: "11th Court of Appeals (Eastland)", address: "101 S Main St, Seminole, TX 79360", phone: "(432) 758-4013", courts: "106th Judicial District", portal: "https://www.co.gaines.tx.us/" },
  { id: "dawson", city: "Lamesa", county: "Dawson County", group: "PERMIAN", coa: "11th Court of Appeals (Eastland)", address: "400 S 1st St, Lamesa, TX 79331", phone: "(806) 872-7373", courts: "106th Judicial District", portal: "https://www.co.dawson.tx.us/" },
  { id: "upton", city: "Rankin", county: "Upton County", group: "PERMIAN", coa: "8th Court of Appeals (El Paso)", address: "205 E 10th St, Rankin, TX 79778", phone: "(432) 693-2861", courts: "83rd & 112th Districts", portal: "https://www.co.upton.tx.us/" },
  { id: "glasscock", city: "Garden City", county: "Glasscock County", group: "PERMIAN", coa: "11th Court of Appeals (Eastland)", address: "117 E Currie St, Garden City, TX 79739", phone: "(432) 354-2371", courts: "118th Judicial District", portal: "https://www.co.glasscock.tx.us/" },
  { id: "borden", city: "Gail", county: "Borden County", group: "PERMIAN", coa: "11th Court of Appeals (Eastland)", address: "117 E Wasson Ave, Gail, TX 79738", phone: "(806) 756-4312", courts: "132nd Judicial District", portal: "https://www.co.borden.tx.us/" },
  { id: "loving", city: "Mentone", county: "Loving County", group: "PERMIAN", coa: "8th Court of Appeals (El Paso)", address: "100 Bell St, Mentone, TX 79754", phone: "(432) 377-2441", courts: "143rd Judicial District", portal: "https://www.co.loving.tx.us/" },
  { id: "terrell", city: "Sanderson", county: "Terrell County", group: "PERMIAN", coa: "8th Court of Appeals (El Paso)", address: "105 E Hackberry St, Sanderson, TX 79848", phone: "(432) 345-2391", courts: "83rd Judicial District", portal: "https://www.co.terrell.tx.us/" },
  { id: "harris", city: "Houston", county: "Harris County", group: "METRO", coa: "1st & 14th Courts of Appeals", address: "201 Caroline St, Houston, TX 77002", phone: "(832) 927-5800", courts: "Civil, Family & Criminal District Courts", portal: "https://www.hcdistrictclerk.com/" },
  { id: "dallas", city: "Dallas", county: "Dallas County", group: "METRO", coa: "5th Court of Appeals (Dallas)", address: "600 Commerce St, Dallas, TX 75202", phone: "(214) 653-7301", courts: "District Courts", portal: "https://www.dallascounty.org/government/district-clerk/" },
  { id: "tarrant", city: "Fort Worth", county: "Tarrant County", group: "METRO", coa: "2nd Court of Appeals", address: "100 N Calhoun St, Fort Worth, TX 76196", phone: "(817) 884-1574", courts: "District Courts", portal: "https://www.tarrantcountytx.gov/en/district-clerk.html" },
  { id: "bexar", city: "San Antonio", county: "Bexar County", group: "METRO", coa: "4th Court of Appeals", address: "101 W Nueva St Ste 217, San Antonio, TX 78205", phone: "(210) 335-2611", courts: "District Courts", portal: "https://www.bexar.org/2988/District-Clerk" },
  { id: "travis", city: "Austin", county: "Travis County", group: "METRO", coa: "3rd Court of Appeals", address: "1700 Guadalupe St, Austin, TX 78701", phone: "(512) 854-9457", courts: "District Courts", portal: "https://www.traviscountytx.gov/district-clerk" },
  { id: "elpaso", city: "El Paso", county: "El Paso County", group: "METRO", coa: "8th Court of Appeals", address: "500 E San Antonio Ave, El Paso, TX 79901", phone: "(915) 546-2021", courts: "District Courts", portal: "https://www.epcounty.com/districtclerk/" },
  { id: "collin", city: "Plano / McKinney", county: "Collin County", group: "METRO", coa: "5th Court of Appeals", address: "2100 Bloomdale Rd, McKinney, TX 75071", phone: "(972) 548-4320", courts: "District & CCL", portal: "https://www.collincountytx.gov/district_clerk" },
  { id: "denton", city: "Denton", county: "Denton County", group: "METRO", coa: "2nd Court of Appeals", address: "1450 E McKinney St, Denton, TX 76209", phone: "(940) 349-2200", courts: "District & CCL", portal: "https://www.dentoncounty.gov/527/District-Clerk" },
  { id: "fortbend", city: "Sugar Land / Richmond", county: "Fort Bend County", group: "METRO", coa: "1st & 14th Courts of Appeals", address: "1422 Eugene Heimann Cir, Richmond, TX 77469", phone: "(281) 341-4509", courts: "District & CCL", portal: "https://www.fortbendcountytx.gov/government/departments/district-clerk" },
  { id: "hidalgo", city: "McAllen / Edinburg", county: "Hidalgo County", group: "METRO", coa: "13th Court of Appeals", address: "100 N Closner Blvd, Edinburg, TX 78539", phone: "(956) 318-2200", courts: "District & CCL", portal: "https://www.hidalgocounty.us/154/District-Clerk" },
  { id: "lubbock", city: "Lubbock", county: "Lubbock County", group: "METRO", coa: "7th Court of Appeals", address: "904 Broadway St Rm 105, Lubbock, TX 79401", phone: "(806) 775-1311", courts: "District Courts", portal: "https://www.lubbockcounty.gov/" },
  { id: "nueces", city: "Corpus Christi", county: "Nueces County", group: "METRO", coa: "13th Court of Appeals", address: "901 Leopard St, Corpus Christi, TX 78401", phone: "(361) 888-0450", courts: "District & CCL", portal: "https://www.nuecesco.com/county-services/district-clerk" },
];

export const TRAFFIC = [
  { id: "speed15", label: "Speeding 1–15 over", fine: "$185–$240", insurance: "$1,100–$1,800 over 3 years", move: "Request DSC or deferred disposition if you want it off the record." },
  { id: "speed16", label: "Speeding 16+ over", fine: "$240–$320", insurance: "$1,500–$2,600 over 3 years", move: "Plead not guilty. Ask for the radar log. Then talk deferred." },
  { id: "fmfr", label: "No insurance", fine: "$275–$380", insurance: "$1,800–$3,000 plus SR-22", move: "A valid policy on the stop date is a mandatory dismissal under § 601.193." },
  { id: "stopsign", label: "Stop sign", fine: "$200–$265", insurance: "$1,200–$1,900 over 3 years", move: "Ask for the dashcam. The angle is the case." },
  { id: "expired", label: "Expired registration", fine: "$150–$220", insurance: "$0–$400", move: "Renew within 20 working days. § 502.407 is a dismissal, not a favor." },
];

export const PAROLE_CODES = [
  ["FI-1", "Release when eligible."],
  ["FI-2", "Release on a future date the panel names."],
  ["FI-6", "DWI program, then a continuum of care."],
  ["FI-6R", "A rehab tier. Not earlier than six months."],
  ["FI-9R", "Sex offender treatment, nine months, then release."],
  ["FI-18R", "Sex offender treatment, eighteen months, then release."],
  ["NR", "Denied. Next review is set from one year to under five."],
  ["SA", "Serve the rest, unless mandatory supervision comes sooner. The Board cannot use this if that date is too far out."],
  ["RMS", "Release to mandatory supervision."],
];

export const HEARING_SCRIPTS = [
  ["Preserve the record", "Your Honor, to preserve the record under TRAP 33.1, I request a ruling on Art. 39.14 compliance."],
  ["Lead with the defect", "Given the missing chain of assignment and the TRE 803(6) defect, I move to dismiss."],
  ["The pause", "Officer, do you have today's calibration log in court? Then stop talking."],
  ["Page one", "Every motion opens with three bullets: the relief you want. Nothing else above that."],
  ["Day 14", "Serve the answer and the request for production on day 14. That is how a default dies."],
  ["Lock the claim", "So you say notice was mailed on the 4th. Do you have the certified receipt?"],
];

export const DRUG_RANGES = [
  { label: "PG 1 / 1-B under 1g", degree: "State jail", range: "180 days–2 years", parole: "Day-for-day. No standard parole." },
  { label: "PG 1 / 1-B 1g to under 4g", degree: "3rd degree", range: "2–10 years", parole: "25% including good time." },
  { label: "PG 1 / 1-B 4g to under 200g", degree: "2nd degree", range: "2–20 years", parole: "25% including good time." },
  { label: "PG 1 / 1-B 200g to under 400g", degree: "1st degree", range: "5–99 years or life", parole: "25% including good time." },
  { label: "PG 1 / 1-B 400g or more", degree: "Enhanced 1st", range: "10–99 years or life", parole: "25% including good time. Fine up to $100,000." },
];

export const SEX_RANGES = [
  { label: "Continuous sexual abuse § 21.02", range: "25–99 or life", note: "No parole eligibility under § 508.145(a)." },
  { label: "Aggravated sexual assault, child under 6 or under 14 with a weapon", range: "25–99", note: "Strict flat-time limits." },
  { label: "Aggravated sexual assault § 22.021", range: "5–99", note: "50% flat-time, 30-year cap." },
  { label: "Sexual assault / indecency with a child", range: "2–20", note: "50% flat-time." },
  { label: "Indecent exposure", range: "Up to 180 days", note: "Class B misdemeanor." },
  { label: "Public lewdness", range: "Up to 1 year", note: "Class A misdemeanor." },
];

export const DIRECTORY = [
  { name: "Ector County District Clerk", where: "Odessa", kind: "Court records", phone: "432-498-4290", url: "https://www.ectorcountytx.gov/243/District-Clerk", what: "Felony docket, civil and Chapter 59 filings, indictments." },
  { name: "Midland County District Clerk", where: "Midland", kind: "Court records", phone: "432-688-4500", url: "https://www.co.midland.tx.us/199/District-Clerk", what: "Felony indictments, civil and Chapter 59, expunctions." },
  { name: "Ector County Commissioners Court", where: "Odessa", kind: "Oversight", phone: "432-498-4000", url: "https://www.ectorcountytx.gov/166/Commissioners-Court", what: "Agendas, minutes, budgets." },
  { name: "Texas Commission on Jail Standards", where: "Statewide", kind: "Complaint", phone: "", url: "https://www.tcjs.state.tx.us/jail-complaints-inquiries/", what: "County jail conditions and inmate complaints." },
  { name: "State Commission on Judicial Conduct", where: "Statewide", kind: "Complaint", phone: "", url: "https://scjc.texas.gov/", what: "Judicial misconduct. An accusation is not a finding." },
  { name: "Texas Attorney General — Public Information Act", where: "Statewide", kind: "Open records", phone: "877-673-6839", url: "https://www.texasattorneygeneral.gov/open-government", what: "PIA rulings and the open-government hotline." },
  { name: "Texas Ethics Commission", where: "Statewide", kind: "Open records", phone: "", url: "https://www.ethics.texas.gov/", what: "Campaign money, lobby filings, ethics complaints." },
];
