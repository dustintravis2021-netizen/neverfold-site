export type Desk = "sentence" | "appeal" | "unit" | "vote" | "warrant";

export const DESKS: { id: Desk; title: string; line: string; move: string }[] = [
  {
    id: "sentence",
    title: "The judge just spoke",
    line: "The sentence was said out loud. The clock started that minute.",
    move: "Do not wait on the lawyer to 'get to it.' The notice of appeal is 30 days from the day sentence was imposed in open court. A motion for new trial, filed in those same 30 days, moves the notice to 90. Both go to the district clerk. In Ector County that is 432-498-4290, not the court of appeals in El Paso.",
  },
  {
    id: "appeal",
    title: "An appeal is open",
    line: "A notice is on file. Someone is supposed to be writing the brief.",
    move: "Write the lawyer three questions and keep the copy: Did you file the notice? Did you request the reporter's record? What issues are you raising? If a letter arrives that says the appeal is frivolous, that is an Anders brief. You get to file your own. Do not throw that letter away.",
  },
  {
    id: "unit",
    title: "They're on a unit",
    line: "TDCJ has them. The county jail rules no longer apply.",
    move: "Get the TDCJ number off the inmate search before you call anybody. A grievance is 15 days, and only the person inside can file it. You write the Ombudsman. Money goes through the deposit method TDCJ publishes. A stranger who says they can put it on the books cheaper is the theft.",
  },
  {
    id: "vote",
    title: "A vote came back",
    line: "The letter is a code, not a yes or a no.",
    move: "Read the code on this page before you celebrate or panic. FI means the panel is for release, usually after a program or a date. It is not 'out tonight.' NR is a denial with the next review set somewhere from one year to under five. The numbers after it, 1D through 11D, are the reasons. They are on this page too.",
  },
  {
    id: "warrant",
    title: "A warrant came",
    line: "Parole or mandatory supervision is trying to take the street time back.",
    move: "The new criminal charge and the blue warrant are two different holds. A bond on the new case does not lift the warrant. Do not waive the hearing in a hallway because someone said it would be faster. Ask for the allegations in writing. If you are contesting them and you cannot pay a lawyer, ask for counsel at the hearing.",
  },
];

export const APPEAL_CLOCK = [
  { rule: "21.4", title: "Motion for new trial", body: "30 days from the day sentence is imposed or suspended in open court. This is the one chance to put facts in the record that were not in the trial: a lawyer who did not investigate, a juror, a witness nobody called." },
  { rule: "21.6", title: "Present it. Filing is not enough.", body: "The motion has to be presented to the judge within 10 days after you file it, unless the court allows longer. A motion that sits in a folder can die without a hearing." },
  { rule: "26.2", title: "Notice of appeal", body: "30 days from sentence in open court. 90 days if a motion for new trial was filed on time. File it with the trial court clerk. Ector County cases are read later by the 8th Court of Appeals in El Paso. You do not mail the notice to El Paso first." },
  { rule: "26.3", title: "The 15-day grace", body: "For 15 days after the notice deadline, you can still file the notice in the trial court and a motion to extend in the court of appeals. Both. After that, the direct appeal does not come back except through a writ." },
  { rule: "68.2", title: "Petition for discretionary review", body: "After the court of appeals decides, you have 30 days to ask the Court of Criminal Appeals to take the case. They do not have to. This is not a second appeal you are owed." },
  { rule: "71.1", title: "A death sentence", body: "Goes straight to the Court of Criminal Appeals. The habeas work on a death case is a separate track under article 11.071, with its own counsel. Do not use the felony form." },
];

export const WRITS = [
  { rule: "11.07", title: "Final felony. You are in TDCJ or you did the time.", body: "Filed with the convicting court's clerk, on the form the Court of Criminal Appeals requires. The clerk gives that form free. The trial judge writes findings. The Court of Criminal Appeals decides. There is no deadline printed on the statute. Waiting still kills cases, and the federal one-year clock can be running underneath." },
  { rule: "11.072", title: "Probation or deferred. Not prison.", body: "Filed in the court that put you on community supervision. That judge decides by written order. You can appeal the order. Do not file an 11.07 if you are still on probation." },
  { rule: "Out of time", title: "The notice never got filed.", body: "If the appeal died because a lawyer did not file the notice after being told to, the fix is an 11.07 asking for an out-of-time appeal. It is not a letter to the court of appeals six months later." },
];

export const PAROLE_MATH = [
  { rule: "508.145(f)", title: "The ordinary case. One fourth.", body: "Calendar time plus good conduct time equals one fourth of the sentence, or 15 years, whichever is less. Good time counts toward the date. The date is when the file can be voted. It is not a release date." },
  { rule: "508.145(d)", title: "The half-time list. No good time.", body: "Offenses described by article 42A.054, a deadly-weapon finding, and certain organized-crime offenses: one half the sentence in real days, or 30 calendar years, whichever is less, and never less than two years. Good conduct time does not move this date." },
  { rule: "508.145(a)", title: "Never.", body: "Death, life without parole, and certain offenses the statute names are not eligible. A continuous sexual abuse sentence under Penal Code 21.02 is in that group. Do not let anyone sell a parole packet for a case the statute barred." },
  { rule: "State jail", title: "No parole board.", body: "A state-jail felony is day for day, with the credit the statute allows for participation. It is not a Board of Pardons and Paroles vote. Do not wait on a letter that is not coming." },
  { rule: "508.149", title: "Mandatory supervision is the other door.", body: "On many non-aggravated cases, when calendar time plus good time equals the sentence, release to mandatory supervision is presumed unless the Board finds the person is still a danger. People on the 508.149(a) list do not get that presumption. A 'serve all' vote can still lose to this date if the law says they are eligible." },
];

export const VOTES: { code: string; kind: "Release" | "Denial"; line: string }[] = [
  { code: "FI-1", kind: "Release", line: "Release when eligible." },
  { code: "FI-2", kind: "Release", line: "Release on a future month and year the panel writes down." },
  { code: "FI-3R", kind: "Release", line: "Transfer to a TDCJ rehabilitation program. Parole only after the program is finished." },
  { code: "FI-4R", kind: "Release", line: "Sex Offender Education Program. Not earlier than four months from the date they name." },
  { code: "FI-5", kind: "Release", line: "In-Prison Therapeutic Community. Release to aftercare only after that program." },
  { code: "FI-6", kind: "Release", line: "DWI program, then a continuum of care." },
  { code: "FI-6R", kind: "Release", line: "A rehab tier such as the pre-release therapeutic community or a substance program. Not earlier than six months." },
  { code: "FI-7R", kind: "Release", line: "Serious and Violent Offender Reentry Initiative. Not earlier than seven months." },
  { code: "FI-9R", kind: "Release", line: "Sex Offender Treatment Program. Not earlier than nine months." },
  { code: "FI-18R", kind: "Release", line: "Sex Offender Treatment Program. Not earlier than eighteen months." },
  { code: "CU/FI", kind: "Release", line: "Consecutive sentences. The panel sets the date the person would have been eligible if it had been one sentence, inside a three-year window." },
  { code: "RMS", kind: "Release", line: "Release to mandatory supervision." },
  { code: "NR", kind: "Denial", line: "Denied. Next review is set after the first anniversary and before the fifth. On the drug offenses the Board lists, the next review starts as soon as practicable after that first year." },
  { code: "SA", kind: "Denial", line: "Serve the balance, unless mandatory supervision comes first. The Board is not supposed to use this if the projected release is more than five years out, or more than one year out on the drug offenses it names." },
  { code: "CU/NR", kind: "Denial", line: "Consecutive case. Denied, with the next review at least one year out and inside five years." },
  { code: "CU/SA", kind: "Denial", line: "Consecutive case. Serve-all, with the same outer limits as SA." },
  { code: "DMS", kind: "Denial", line: "Mandatory supervision denied. The next review is one year from the decision." },
];

export const REASONS = [
  { n: "1", title: "Criminal history", d: "Repeated criminal episodes. The panel thinks the pattern will continue outside." },
  { n: "2", title: "Nature of the offense", d: "Brutality, violence, or a victim chosen for being vulnerable. They called it a continuing threat." },
  { n: "3", title: "Drugs or alcohol", d: "The record shows excessive substance use." },
  { n: "4", title: "Institutional adjustment", d: "The disciplinary record on the unit was not satisfactory." },
  { n: "5", title: "Prior supervision", d: "Probation, parole, or mandatory supervision failed before, and it ended in incarceration." },
  { n: "6", title: "Programs", d: "They refused the treatment plan, or they quit it on purpose." },
  { n: "7", title: "Time served", d: "The time done does not match the offense and the history, in the panel's view." },
  { n: "8", title: "A felony while locked up", d: "Charged, indicted, or convicted of a felony committed while incarcerated." },
  { n: "9", title: "Mandatory supervision, two findings", d: "A denial here needs both: good time does not reflect rehabilitation, and release would endanger the public." },
  { n: "10", title: "Gang", d: "Confirmed member of a security threat group TDCJ has designated." },
  { n: "11", title: "Other", d: "They were required to write the reason in words. If the letter is blank, that is the thing to ask about." },
];

export const REVOKE = [
  { rule: "Two holds", title: "The new case is not the warrant.", body: "A new arrest has its own bond. The pre-revocation warrant is the Board's hold. Paying one does not clear the other. Ask the jail, in writing, which hold is which." },
  { rule: "Allegations", title: "Get the violations on paper.", body: "A hearing on 'you know what you did' is not a hearing. The paper should say which condition and which date. If it does not, say so on the record." },
  { rule: "Hearing", title: "Preliminary, then revocation.", body: "The preliminary hearing is probable cause. The revocation hearing is the one where the allegation is proved or it isn't. Waiving either one is a decision, not a favor you do to get out of the county jail faster." },
  { rule: "Counsel", title: "Ask, out loud, if you are contesting it.", body: "A lawyer is not automatic the way it is at a felony trial. If you cannot pay and you are fighting the allegation, ask the hearing officer for counsel. State Counsel for Offenders, 936-539-6802, is a different office. They take indigent TDCJ cases on a short list: a felony alleged to have happened while locked up, some writs, civil commitment, and detainers. They are not the lawyer on the original appeal, and they are not the ordinary revocation lawyer." },
  { rule: "508.283", title: "Street time is not yours until the statute says so.", body: "If the offense is on the 508.149(a) list, a revocation means the days on the street do not count. If it is not on that list, the warrant date decides how much of that street time is lost. The time sheet from Classification is the document. A guess on a phone is not." },
  { rule: "Sanction", title: "Revocation is not the only vote.", body: "A panel can continue supervision, change the conditions, or revoke. An intermediate sanction facility is a thing they use. It is not a right you can demand, and it is not 'almost nothing.'" },
];

export const UNIT = [
  { rule: "15 days", title: "Step 1. Form I-127.", body: "Only the person inside files it, with the unit grievance investigator, within 15 calendar days of the incident. Informal first. One grievance every seven days, unless it is disciplinary, medical, or an emergency." },
  { rule: "15 more", title: "Step 2. Form I-128.", body: "15 calendar days from the day the Step 1 answer was handed back. Send the original. A copy they didn't ask for gets returned, and the clock does not care." },
  { rule: "Ombudsman", title: "The family door.", body: "Office of the Independent Ombudsman, 936-437-5620. Non-criminal problems. They expect the grievance to be used unless someone is in danger right now. Say that plainly if they are." },
  { rule: "PREA", title: "Sexual abuse is not a Step 1 you wait on.", body: "Prison Rape Elimination Act ombudsman, 936-437-5570. A report of sexual abuse does not go in the ordinary pile." },
  { rule: "OIG", title: "A crime by staff.", body: "The Office of the Inspector General investigates criminal conduct. A late tray is a grievance. An assault by a guard is a report. Use the door that matches the thing." },
];

export const PHONES = [
  { who: "Inmate search", what: "TDCJ number, unit, and sentence, before you call anyone else.", phone: "", url: "https://inmate.tdcj.texas.gov/InmateSearch/" },
  { who: "Board status line", what: "Where the parole vote actually is.", phone: "844-512-0461", url: "https://www.tdcj.texas.gov/bpp/" },
  { who: "Parole status", what: "Supervision status once they are in the parole system.", phone: "512-406-5202", url: "https://www.tdcj.texas.gov/divisions/pd/index.html" },
  { who: "Parole client line", what: "The person on supervision, not the family rumor.", phone: "833-482-0039", url: "https://www.tdcj.texas.gov/divisions/pd/index.html" },
  { who: "Ombudsman", what: "Family complaints about non-criminal unit problems.", phone: "936-437-5620", url: "https://www.tdcj.texas.gov/tbcj/oio/index.html" },
  { who: "State Counsel for Offenders", what: "Felonies alleged while locked up, some writs, civil commitment, detainers. Not the original appeal and not an ordinary revocation.", phone: "936-539-6802", url: "https://www.tdcj.texas.gov/documents/Annual_Review_2024.html" },
  { who: "PREA ombudsman", what: "Sexual abuse in a TDCJ facility.", phone: "936-437-5570", url: "https://www.tdcj.texas.gov/tbcj/prea/index.html" },
  { who: "Ector district clerk", what: "Notice of appeal, motion for new trial, and the 11.07 form.", phone: "432-498-4290", url: "https://www.ectorcountytx.gov/243/District-Clerk" },
  { who: "Vote options, the Board's page", what: "The language on this desk, dated August 26, 2026.", phone: "", url: "https://www.tdcj.texas.gov/bpp/what_is_parole/vote-options.htm" },
];
