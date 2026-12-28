/** Odessa PD daily blotter, read off the city PDFs. No names are in these files. */

export type BlotterHit = {
  num: string;
  when: string;
  where: string;
  offenses: string[];
  ages: number[];
};

export type BlotterDay = {
  label: string;
  source: string;
  hits: BlotterHit[];
};

export const BLOTTER_PAGE =
  "https://www.odessa-tx.gov/975/Daily-Police-Blotter-NIBRS-Reports";

export const BLOTTER: BlotterDay[] = [
  {
    label: "December 17, 2026",
    source: "https://www.odessa-tx.gov/DocumentCenter/View/22337/12-17-26-Blotter-PDF",
    hits: [
      { num: "26-0013279", when: "12/17/2026 22:02", where: "7048 KING RANCH RD", offenses: ["13B - Simple Assault", "90Z - All Other Offenses"], ages: [25] },
      { num: "26-0013277", when: "12/17/2026 20:23", where: "4031 MEDICAL PARK DR", offenses: ["120 - Robbery", "35A - Drug/Narcotic Violations"], ages: [17] },
      { num: "26-0013273", when: "12/17/2026 19:42", where: "520 E 6TH ST", offenses: ["13B - Simple Assault", "90Z - All Other Offenses"], ages: [41] },
      { num: "26-0013272", when: "12/17/2026 17:48", where: "800 E 7TH ST", offenses: ["40A - Prostitution", "90Z - All Other Offenses"], ages: [] },
      { num: "26-0013266", when: "12/17/2026 15:11", where: "604 E 8TH ST", offenses: ["ADMIN CANCELLED"], ages: [] },
      { num: "26-0013267", when: "12/17/2026 14:25", where: "600 S GRANDVIEW AVE", offenses: ["35A - Drug/Narcotic Violations", "35B - Drug Equipment Violations", "90J - Trespass of Real Property", "90Z - All Other Offenses"], ages: [] },
      { num: "26-0013270", when: "12/17/2026 13:00", where: "100 W UNIVERSITY BLVD", offenses: ["90Z - All Other Offenses"], ages: [] },
      { num: "26-0013261", when: "12/17/2026 11:18", where: "E UNIVERSITY BLVD & CENTER AVE", offenses: ["RECKLESS DRIVING"], ages: [] },
      { num: "26-0013257", when: "12/17/2026 9:40", where: "7600 COPPER MOON RD", offenses: ["DUTY ON STRIKING FIXTURE/HWY LANDSCAPE>=$200"], ages: [] },
      { num: "26-0013259", when: "12/17/2026 9:13", where: "701 701 MCDONALD ST", offenses: ["90Z - All Other Offenses"], ages: [] },
      { num: "26-0013256", when: "12/17/2026 8:57", where: "312 N TEXAS AVE", offenses: ["90Z - All Other Offenses"], ages: [] },
      { num: "26-0013237", when: "12/17/2026 0:00", where: "205 N GRANT AVE", offenses: ["35A - Drug/Narcotic Violations"], ages: [] },
      { num: "26-0013250", when: "12/17/2026 0:00", where: "2432 IDLEWOOD LN", offenses: ["COLLISION INVOLVING DAMAGE TO VEHICLE>=$200"], ages: [] },
      { num: "26-0013251", when: "12/17/2026 0:00", where: "10605 VAQUERO RD", offenses: ["90Z - All Other Offenses"], ages: [22] },
      { num: "26-0013252", when: "12/17/2026 0:00", where: "2755 E 21ST ST", offenses: ["90Z - All Other Offenses"], ages: [] },
      { num: "26-0013258", when: "12/17/2026 0:00", where: "W 31ST ST & ANDREWS HWY", offenses: ["35A - Drug/Narcotic Violations", "90Z - All Other Offenses", "DRIVING W/LIC INV W/PREV CONV/SUSP/W/O FIN RES"], ages: [] },
      { num: "26-0013262", when: "12/17/2026 0:00", where: "200 W 1ST ST", offenses: ["23H - All Other Larceny"], ages: [42] },
      { num: "26-0013264", when: "12/17/2026 0:00", where: "3129 N MUSKINGUM AVE", offenses: ["90Z - All Other Offenses"], ages: [] },
      { num: "26-0013278", when: "12/17/2026 0:00", where: "2120 E 42ND ST", offenses: ["COLLISION INVOLVING DAMAGE TO VEHICLE>=$200"], ages: [] },
    ],
  },
  {
    label: "December 16, 2026",
    source: "https://www.odessa-tx.gov/DocumentCenter/View/22336/12-16-26-Blotter-PDF",
    hits: [
      { num: "26-0013244", when: "12/16/2026 21:20", where: "514 WABASH AVE", offenses: ["290 - Destruction/Damage/Vandalism of Property", "90J - Trespass of Real Property"], ages: [23] },
      { num: "26-0013241", when: "12/16/2026 19:42", where: "1307 N HANCOCK AVE", offenses: ["EMERGENCY DETENTION ORDER"], ages: [26] },
      { num: "26-0013238", when: "12/16/2026 19:07", where: "8050 HWY 191 SR EB", offenses: ["35A - Drug/Narcotic Violations", "90Z - All Other Offenses"], ages: [] },
      { num: "26-0013239", when: "12/16/2026 18:46", where: "NE LOOP 338 & E 87TH ST", offenses: ["COLLISION INVOLVING DAMAGE TO VEHICLE>=$200"], ages: [] },
      { num: "26-0013232", when: "12/16/2026 18:05", where: "5075 E 52ND ST", offenses: ["MISSING PERSON"], ages: [] },
      { num: "26-0013229", when: "12/16/2026 18:02", where: "1338 S WASHINGTON AVE", offenses: ["INJURED PERSON"], ages: [42] },
      { num: "26-0013228", when: "12/16/2026 16:37", where: "E YUKON RD & STATE HWY-191  E", offenses: ["35A - Drug/Narcotic Violations"], ages: [] },
      { num: "26-0013220", when: "12/16/2026 12:52", where: "1715 E 53RD ST", offenses: ["13B - Simple Assault"], ages: [42] },
      { num: "26-0013218", when: "12/16/2026 12:10", where: "E UNIVERSITY BLVD & DAWN AVE", offenses: ["35B - Drug Equipment Violations"], ages: [] },
      { num: "26-0013214", when: "12/16/2026 8:56", where: "950 W 31ST ST", offenses: ["EMERGENCY DETENTION ORDER"], ages: [33] },
      { num: "26-0013208", when: "12/16/2026 0:00", where: "HALIFAX AVE & E UNIVERSITY BLVD", offenses: ["35A - Drug/Narcotic Violations"], ages: [] },
      { num: "26-0013209", when: "12/16/2026 0:00", where: "4001 DE MORADA DR", offenses: ["13A - Aggravated Assault", "90Z - All Other Offenses"], ages: [27] },
      { num: "26-0013213", when: "12/16/2026 0:00", where: "312 N TEXAS AVE", offenses: ["90Z - All Other Offenses"], ages: [] },
      { num: "26-0013223", when: "12/16/2026 0:00", where: "1518 S GRANT AVE", offenses: ["90Z - All Other Offenses"], ages: [] },
      { num: "26-0013224", when: "12/16/2026 0:00", where: "2001 E 11TH ST", offenses: ["90Z - All Other Offenses"], ages: [5] },
      { num: "26-0013225", when: "12/16/2026 0:00", where: "322 CARVER AVE", offenses: ["13B - Simple Assault"], ages: [27] },
      { num: "26-0013227", when: "12/16/2026 0:00", where: "1427 E 8TH ST", offenses: ["35B - Drug Equipment Violations"], ages: [] },
      { num: "26-0013230", when: "12/16/2026 0:00", where: "2752 N COUNTY RD W", offenses: ["COLLISION INVOLVING DAMAGE TO VEHICLE>=$200"], ages: [] },
      { num: "26-0013235", when: "12/16/2026 0:00", where: "1315 E 8TH ST", offenses: ["23A - Pocket-picking"], ages: [48] },
      { num: "26-0013240", when: "12/16/2026 0:00", where: "2701 ANDREWS HWY", offenses: ["90J - Trespass of Real Property"], ages: [] },
      { num: "26-0013243", when: "12/16/2026 0:00", where: "W 7TH ST & LASSETER AVE", offenses: ["90Z - All Other Offenses"], ages: [] },
      { num: "26-0013246", when: "12/16/2026 0:00", where: "915 DWAYNE ST", offenses: ["90D - Driving Under the Influence"], ages: [] },
      { num: "26-0013247", when: "12/16/2026 0:00", where: "YUKON & F M 178", offenses: ["835A - Drug/Narcotic Violations"], ages: [] },
      { num: "26-0013248", when: "12/16/2026 0:00", where: "2037 MAGILL ST", offenses: ["COLLISION INVOLVING DAMAGE TO VEHICLE>=$200"], ages: [] },
      { num: "26-0013249", when: "12/16/2026 0:00", where: "6060 W MURPHY ST", offenses: ["COLLISION INVOLVING DAMAGE TO VEHICLE>=$200"], ages: [21] },
    ],
  },
  {
    label: "December 15, 2026",
    source: "https://www.odessa-tx.gov/DocumentCenter/View/22335/12-15-26-Blotter-PDF",
    hits: [
      { num: "26-0013206", when: "12/15/2026 20:31", where: "404 CARVER AVE", offenses: ["290 - Destruction/Damage/Vandalism of Property"], ages: [60] },
      { num: "26-0013207", when: "12/15/2026 19:32", where: "501 CROCKETT ST", offenses: ["720 - Animal Cruelty"], ages: [] },
      { num: "26-0013186", when: "12/15/2026 14:03", where: "701 701 MCDONALD ST", offenses: ["90Z - All Other Offenses"], ages: [] },
      { num: "26-0012836", when: "12/15/2026 9:42", where: "5100 N DIXIE BLVD", offenses: ["ADMIN CANCELLED"], ages: [] },
      { num: "26-0013178", when: "12/15/2026 0:00", where: "4515 E UNIVERSITY BLVD", offenses: ["90Z - All Other Offenses"], ages: [] },
      { num: "26-0013179", when: "12/15/2026 0:00", where: "ORCHARD DR & N WASHINGTON AVE", offenses: ["90Z - All Other Offenses"], ages: [37] },
      { num: "26-0013183", when: "12/15/2026 0:00", where: "EVANS BLVD & CANAL ST", offenses: ["DRIVING W/LIC INV W/PREV CONV/SUSP/W/O FIN RES"], ages: [] },
      { num: "26-0013189", when: "12/15/2026 0:00", where: "103 CASA GRANDE DR", offenses: ["23H - All Other Larceny"], ages: [70] },
      { num: "26-0013191", when: "12/15/2026 0:00", where: "3500 E UNIVERSITY BLVD", offenses: ["90Z - All Other Offenses", "DRIVING W/LIC INV W/PREV CONV/SUSP/W/O FIN RES"], ages: [] },
      { num: "26-0013198", when: "12/15/2026 0:00", where: "S DIXIE BLVD & E INTERSTATE 20", offenses: ["Fail To Give Info or Render Aid and/or Provide Information", "COLLISION INVOLVING DAMAGE TO VEHICLE>=$200"], ages: [70] },
      { num: "26-0013199", when: "12/15/2026 0:00", where: "4101 E 42ND ST", offenses: ["35A - Drug/Narcotic Violations", "RECKLESS DRIVING"], ages: [] },
      { num: "26-0013201", when: "12/15/2026 0:00", where: "3632 BRENTWOOD DR", offenses: ["13B - Simple Assault", "290 - Destruction/Damage/Vandalism of Property"], ages: [17] },
      { num: "26-0013203", when: "12/15/2026 0:00", where: "1347 W UNIVERSITY BLVD", offenses: ["90Z - All Other Offenses"], ages: [] },
    ],
  },
  {
    label: "December 14, 2026",
    source: "https://www.odessa-tx.gov/DocumentCenter/View/22312/12-14-26-Blotter-PDF",
    hits: [
      { num: "26-0013176", when: "12/14/2026 23:31", where: "205 N GRANT AVE", offenses: ["35A - Drug/Narcotic Violations"], ages: [] },
      { num: "26-0013175", when: "12/14/2026 21:35", where: "5108 LOCUST AVE", offenses: ["23H - All Other Larceny"], ages: [25] },
      { num: "26-0013171", when: "12/14/2026 18:10", where: "8640 HUNTER MILLER WAY", offenses: ["13C - Intimidation"], ages: [48] },
      { num: "26-0013173", when: "12/14/2026 18:00", where: "4675 OAKWOOD DR", offenses: ["240 - Motor Vehicle Theft"], ages: [48] },
      { num: "26-0013174", when: "12/14/2026 18:00", where: "205 N GRANT AVE", offenses: ["Fail To Give Info or Render Aid and/or Provide Information"], ages: [43] },
      { num: "26-0013170", when: "12/14/2026 17:59", where: "409 W MABLE ST", offenses: ["13B - Simple Assault"], ages: [36, 38] },
      { num: "26-0013169", when: "12/14/2026 16:43", where: "W 50TH ST & ANDREWS HWY", offenses: ["35A - Drug/Narcotic Violations"], ages: [] },
      { num: "26-0013164", when: "12/14/2026 14:00", where: "2401 MARTIN LUTHER KING JR ST", offenses: ["ADMIN CANCELLED"], ages: [] },
      { num: "26-0013162", when: "12/14/2026 12:58", where: "N GRANT AVE & E 11TH ST", offenses: ["COLLISION INVOLVING DAMAGE TO VEHICLE>=$200"], ages: [19] },
      { num: "26-9000953", when: "12/14/2026 12:00", where: "6976 WEST TX-191 HIGHWAY", offenses: ["23H - All Other Larceny"], ages: [] },
      { num: "26-0013160", when: "12/14/2026 8:10", where: "7604 CACTUS WREN RD", offenses: ["RUNAWAY"], ages: [14] },
      { num: "26-0013149", when: "12/14/2026 0:00", where: "W 7TH ST & N COUNTY HIGHWAY", offenses: ["INJURED PERSON"], ages: [35] },
      { num: "26-0013155", when: "12/14/2026 0:00", where: "312 N TEXAS AVE", offenses: ["90Z - All Other Offenses"], ages: [] },
      { num: "26-0013163", when: "12/14/2026 0:00", where: "4230 N JBS PARKWAY BLVD", offenses: ["90Z - All Other Offenses"], ages: [] },
    ],
  },
  {
    label: "December 11–13, 2026",
    source: "https://www.odessa-tx.gov/DocumentCenter/View/22311/12-11-26-through-12-13-26-Blotter-PDF",
    hits: [
      { num: "26-0013146", when: "12/13/2026 21:55", where: "1402 E 6TH ST", offenses: ["13A - Aggravated Assault"], ages: [49] },
      { num: "26-0013145", when: "12/13/2026 21:35", where: "N GRANDVIEW AVE & E 52ND ST", offenses: ["90Z - All Other Offenses"], ages: [] },
      { num: "26-0013144", when: "12/13/2026 20:33", where: "6014 KAUFFMAN DR", offenses: ["DUTY ON STRIKING FIXTURE/HWY LANDSCAPE>=$200"], ages: [38] },
      { num: "26-9000949", when: "12/13/2026 20:00", where: "1000 S COUNTY RD W", offenses: ["23C - Shoplifting"], ages: [] },
      { num: "26-0013138", when: "12/13/2026 18:11", where: "1101 ALAMEDA AVE", offenses: ["DECEASED PERSON"], ages: [35] },
      { num: "26-0013139", when: "12/13/2026 18:11", where: "3023 3023 E HWY 80 SR", offenses: ["DRIVING W/LIC INV W/PREV CONV/SUSP/W/O FIN RES"], ages: [] },
      { num: "26-0013137", when: "12/13/2026 17:15", where: "905 SNYDER ST", offenses: ["290 - Destruction/Damage/Vandalism of Property"], ages: [62] },
      { num: "26-0013135", when: "12/13/2026 16:38", where: "3202 MAPLE AVE", offenses: ["13B - Simple Assault"], ages: [48] },
      { num: "26-0013132", when: "12/13/2026 15:15", where: "N JBS BLVD & E 42ND ST", offenses: ["90Z - All Other Offenses"], ages: [] },
      { num: "26-0013152", when: "12/13/2026 14:25", where: "5161 E 42ND ST", offenses: ["290 - Destruction/Damage/Vandalism of Property", "90J - Trespass of Real Property"], ages: [] },
      { num: "26-0013128", when: "12/13/2026 13:27", where: "N GRANDVIEW AVE & E 25TH ST", offenses: ["35A - Drug/Narcotic Violations", "35B - Drug Equipment Violations", "90Z - All Other Offenses"], ages: [] },
      { num: "26-0013136", when: "12/13/2026 11:00", where: "1900 SUNSET BLVD", offenses: ["23H - All Other Larceny"], ages: [58] },
      { num: "26-0013127", when: "12/13/2026 10:53", where: "2051 COAHUILA RD", offenses: ["220 - Burglary/Breaking & Entering"], ages: [59] },
      { num: "26-0013114", when: "12/13/2026 0:26", where: "1828 PETROLEUM DR", offenses: ["13B - Simple Assault"], ages: [32] },
      { num: "26-0013113", when: "12/13/2026 0:00", where: "29 CORAL DR", offenses: ["13B - Simple Assault"], ages: [68] },
      { num: "26-0013115", when: "12/13/2026 0:00", where: "2020 E 8TH ST", offenses: ["90D - Driving Under the Influence"], ages: [] },
      { num: "26-0013116", when: "12/13/2026 0:00", where: "8711 DUBLIN AVE", offenses: ["13B - Simple Assault"], ages: [50, 56] },
      { num: "26-0013117", when: "12/13/2026 0:00", where: "515 ADAMS AVE", offenses: ["13B - Simple Assault"], ages: [29, 41, 46, 52] },
      { num: "26-0013119", when: "12/13/2026 0:00", where: "3769 DUMONT DR", offenses: ["13C - Intimidation"], ages: [24] },
      { num: "26-0013120", when: "12/13/2026 0:00", where: "1310 E 8TH ST", offenses: ["90Z - All Other Offenses"], ages: [] },
      { num: "26-0013122", when: "12/13/2026 0:00", where: "105 W 42ND ST", offenses: ["90D - Driving Under the Influence"], ages: [] },
      { num: "26-0013125", when: "12/13/2026 0:00", where: "3125 EISENHOWER RD", offenses: ["13A - Aggravated Assault"], ages: [22] },
      { num: "26-0013134", when: "12/13/2026 0:00", where: "4025 BOULDER AVE", offenses: ["COLLISION INVOLVING DAMAGE TO VEHICLE>=$200"], ages: [] },
      { num: "26-0013141", when: "12/13/2026 0:00", where: "W UNIVERSITY BLVD & ANDREWS HWY", offenses: ["RACING ON HIGHWAY", "520 - Weapon Law Violations"], ages: [] },
      { num: "26-0013142", when: "12/13/2026 0:00", where: "W 47TH ST & GOLDER AVE", offenses: ["520 - Weapon Law Violations", "90D - Driving Under the Influence"], ages: [] },
      { num: "26-0013158", when: "12/13/2026 0:00", where: "1124 CLIFFORD ST", offenses: ["26A - False Pretenses/Swindle/Confidence Game"], ages: [73] },
      { num: "26-0013110", when: "12/12/2026 21:20", where: "4651 OAKWOOD DR", offenses: ["290 - Destruction/Damage/Vandalism of Property"], ages: [46] },
      { num: "26-0013109", when: "12/12/2026 21:15", where: "305 E 5TH ST", offenses: ["90J - Trespass of Real Property", "90Z - All Other Offenses"], ages: [] },
      { num: "26-0013108", when: "12/12/2026 20:34", where: "W MURPHY ST & FOSTER AVE", offenses: ["35A - Drug/Narcotic Violations", "35B - Drug Equipment Violations"], ages: [] },
    ],
  },
];

const SEX = /11[A-D] - |36[AB] - |370 - |40[A-C] - |sexual|indecent|porn|rape|prostitut|solicitation of a minor/i;

export function blotterIsSex(hit: BlotterHit) {
  return SEX.test(hit.offenses.join(" "));
}
