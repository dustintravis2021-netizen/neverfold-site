export type PaperStatus = "in the file" | "not in what you gave us";

export type Workup = {
  quarantined: boolean;
  lanes: string[];
  dates: string[];
  papers: { name: string; why: string; status: PaperStatus }[];
  endings: { title: string; what: string }[];
  paths: { id: string; title: string; money: string; leverage: string; failure: string; moves: string[] }[];
  gameplan: { when: string; do: string }[];
  books: { id: string; why: string }[];
};

const SEX =
  /\b(sexual assault|indecency with a child|child porn|possession of child|solicitation of a minor|aggravated sexual|sex offender|indecent exposure)\b/i;

const DATE_RE =
  /\b(?:\d{1,2}[/-]\d{1,2}[/-]\d{2,4}|(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\.?\s+\d{1,2},?\s+\d{4})\b/gi;

function present(text: string, re: RegExp) {
  const global = new RegExp(re.source, re.flags.includes("g") ? re.flags : `${re.flags}g`);
  let match: RegExpExecArray | null;
  while ((match = global.exec(text))) {
    const before = text.slice(Math.max(0, match.index - 40), match.index);
    const clause = before.split(/[.\n;]/).pop() ?? before;
    if (!/\b(no|not|without|missing|absent|none|didn't|did not|don't|zero)\b/i.test(clause)) return true;
  }
  return false;
}

export function analyzeCase(raw: string): Workup {
  const text = raw.replace(/\s+/g, " ").trim();
  if (SEX.test(text)) {
    return {
      quarantined: true,
      lanes: [],
      dates: [],
      papers: [],
      endings: [],
      paths: [],
      gameplan: [],
      books: [],
    };
  }

  const lanes: string[] = [];
  if (present(text, /\b(dwi|driving while intoxicated|breath|intoxilyzer|blood draw|alr|dic-?24|open container)\b/i)) lanes.push("DWI / license");
  if (present(text, /\b(cps|dfps|conservatorship|custody|possession order|family court)\b/i)) lanes.push("Family / CPS");
  if (present(text, /\b(evict|forcible detainer|writ of possession)\b/i)) lanes.push("Eviction");
  if (present(text, /\b(probate|decedent|heirship|letters testamentary|death certificate)\b/i)) lanes.push("Probate");
  if (present(text, /\b(debt|collector|credit card|sworn account)\b/i)) lanes.push("Debt");
  if (present(text, /\b(forfeiture|seized|seizure|chapter 59)\b/i)) lanes.push("Seizure");
  if (present(text, /\b(bond|indictment|felony|misdemeanor|jail|arrest|complaint|probation|plea)\b/i)) lanes.push("Criminal");
  if (lanes.length === 0) lanes.push("Unsorted paper");

  const dates = [...new Set((text.match(DATE_RE) ?? []).map((d) => d.trim()))].slice(0, 8);

  const catalog: { name: string; why: string; re: RegExp; lanes?: string[] }[] = [
    { name: "Offense report", why: "The story they will testify to. Line it up against the video.", re: /offense report|incident report|police report/i, lanes: ["Criminal", "DWI / license"] },
    { name: "Body cam / dash cam / jail video", why: "Reports contradict video. If it is not in the stack, it is the first demand.", re: /body.?cam|dash.?cam|in car video|bwc|watchguard|jail video/i, lanes: ["Criminal", "DWI / license"] },
    { name: "Witness and officer list", why: "Art. 39.14. Names, not a speech at the window.", re: /witness list|officer list|39\.14/i, lanes: ["Criminal", "DWI / license"] },
    { name: "911, CAD, and dispatch", why: "The call is often thinner than the report.", re: /\b911\b|cad |dispatch/i, lanes: ["Criminal", "DWI / license"] },
    { name: "Lab, blood, or instrument certificate", why: "A number without the certification is just a number.", re: /intoxilyzer|blood kit|toxicology|certificate of analysis|gas chromat/i, lanes: ["DWI / license"] },
    { name: "DIC-24 / ALR notice", why: "The license case is a different case. Day 15 includes Saturday.", re: /dic-?24|alr|administrative license/i, lanes: ["DWI / license"] },
    { name: "Complaint, information, or indictment", why: "The charging paper is the fence. You cannot fight a charge you have not read.", re: /indictment|information|complaint|charging/i, lanes: ["Criminal", "DWI / license"] },
    { name: "Brady / Giglio note", why: "Deals, discipline, and anything that cuts against their witness.", re: /brady|giglio|impeach/i, lanes: ["Criminal", "DWI / license"] },
    { name: "Bond paperwork", why: "Fee, refund, and who keeps it if the case dies.", re: /\bbond\b|surety|pr bond/i, lanes: ["Criminal", "DWI / license"] },
    { name: "CPS affidavit and petition", why: "The first thing the judge reads. Go sentence by sentence.", re: /affidavit|petition|safety plan/i, lanes: ["Family / CPS"] },
    { name: "Citation and the court named on it", why: "Justice court and district court do not share a deadline.", re: /citation|petition|cause no/i, lanes: ["Debt", "Eviction", "Seizure"] },
    { name: "Judgment and the date it was signed", why: "Eviction appeal runs from the signature, not from the hearing.", re: /judgment|judgement/i, lanes: ["Eviction", "Debt"] },
    { name: "Will, death certificate, account list", why: "Do not pay, do not sign as yourself, do not move property.", re: /will|death certificate|heir/i, lanes: ["Probate"] },
  ];

  const papers = catalog
    .filter((item) => !item.lanes || item.lanes.some((l) => lanes.includes(l)))
    .map((item) => ({
      name: item.name,
      why: item.why,
      status: (present(text, item.re) ? "in the file" : "not in what you gave us") as PaperStatus,
    }));

  const endings = endingsFor(lanes);
  const paths = threePaths(lanes);
  const gameplan = planFor(lanes, papers, dates);
  const books = booksFor(lanes);

  return { quarantined: false, lanes, dates, papers, endings, paths, gameplan, books };
}

function endingsFor(lanes: string[]): { title: string; what: string }[] {
  const out: { title: string; what: string }[] = [];
  if (lanes.includes("DWI / license")) {
    out.push(
      { title: "License case dies on day 15", what: "You never request the ALR hearing. The suspension goes through even if the criminal case is still alive. This is the most common loss, and it is a calendar loss." },
      { title: "Plea on the criminal case", what: "Fine, classes, probation, a license blow, and a conviction or a deferred that still follows you. This is the product the docket is built to sell. Read what the plea does to the license before you say guilty." },
      { title: "The stop or the video fails", what: "The report says one thing, the recording says another, or the stop never gets explained. That only matters if somebody files the request and makes them play it. Not a promise. A hole." },
      { title: "Trial", what: "They have to bring the officer, the video, and the number. You, or a lawyer you are paying to actually try it, make them do that in the room." },
    );
  }
  if (lanes.includes("Criminal")) {
    out.push(
      { title: "Plea without the paper", what: "You take a deal before the video, the witnesses, and the lab are in your hand. Weak cases convict this way. The book is blunt about it." },
      { title: "Bond keeps you in, or keeps billing you", what: "You pay a fee you never get back, or you sit because nobody put the Art. 17.151 date on a calendar." },
      { title: "Suppression or a dismissed charging instrument", what: "The stop, the search, the warrant, or the charging paper does not hold. Somebody has to say it on the record. A folder in a stack of forty does not say it." },
      { title: "Trial or a better offer once you look ready", what: "The machine fears work. A defendant who has the paper and a setting for a hearing is more expensive than a plea. That is leverage. It is not an acquittal." },
    );
  }
  if (lanes.includes("Family / CPS")) {
    out.push(
      { title: "You sign on the porch", what: "The safety plan becomes the file. The first agreement has a clock on it. People sign because they are scared and there is no paper of their own." },
      { title: "Their affidavit is the whole story", what: "A caseworker who just met you writes the first thing the judge reads. If you do not have the affidavit, you are answering a story you have not seen." },
      { title: "You build the other file", what: "Name, ID, card, dates, what was asked, what you refused, what you completed. Paper beats passion. A lawyer who will fight is still the right call on a removal. The book is how you walk in with a record either way." },
    );
  }
  if (lanes.includes("Debt")) {
    out.push(
      { title: "You never answer", what: "They bought the account for pennies and bet on a default. Absence is the business model." },
      { title: "You answer in the wrong court on the wrong day", what: "Justice court and district court do not use the same clock. The citation says which building." },
      { title: "You make them prove they own it", what: "The debt, the assignment, the amount. Showing up is the move. It is not a speech about fairness." },
    );
  }
  if (lanes.includes("Eviction")) {
    out.push(
      { title: "Five days pass", what: "The appeal runs from the day the justice court signed the judgment. Miss it and you are explaining it from the curb." },
      { title: "You appeal with the bond, the cash, or the inability statement", what: "TRCP 510. The paper has to be in the justice court, not in a text to the landlord." },
    );
  }
  if (lanes.includes("Probate")) {
    out.push(
      { title: "You sign as yourself", what: "Funeral homes, banks, and collectors hand you a 'responsible party' line while you are grieving. Their debts are not automatically yours." },
      { title: "You pay the machine for a lane you did not need", what: "A lot of assets never go through court. Some lanes will not let you serve as executor without a lawyer. The book is which door is which, so you buy the smallest slice of lawyer instead of the whole pound." },
    );
  }
  if (lanes.includes("Seizure")) {
    out.push(
      { title: "You miss the Monday", what: "A civil forfeiture answer is 10:00 a.m. on the Monday after 20 days, not on day 20. The car or the cash is gone while the criminal case is still pending." },
      { title: "You answer and make them prove the connection", what: "Forfeiture is a civil case with its own paper. The criminal plea does not drive it unless you let it." },
    );
  }
  if (out.length === 0) {
    out.push({
      title: "You stay confused",
      what: "The paper you uploaded did not name a lane. Add the charge, the court, and the date on the first page, and run it again.",
    });
  }
  return out;
}

function threePaths(lanes: string[]): Workup["paths"] {
  const family = lanes.includes("Family / CPS") || lanes.includes("Probate");
  return [
    {
      id: "appointed",
      title: family ? "Whoever the court appoints" : "Court-appointed",
      money: "No retainer. The price is the plea, the fees after, and a lawyer who already has a stack. You still pay fines, probation, classes, and bond.",
      leverage: "Low, unless you make them work. One folder in a day of forty pleas does not get the video watched.",
      failure: "You think 'I have a lawyer' means somebody is fighting. The docket assumes you will take the deal at the next setting.",
      moves: [
        "Ask, in writing, whether they have watched the video and requested the offense report.",
        "Ask what the plea does to your license, your record, and your money. Get the answer before you say guilty.",
        "If they cannot tell you the next date and the paper they still do not have, they are processing you, not defending you.",
      ],
    },
    {
      id: "retained",
      title: "A lawyer you pay",
      money: "Get three numbers in the engagement letter before you pay: the retainer, the trial fee, and whether a plea is included. A flat fee that cannot be refunded is how people buy a private version of the same plea.",
      leverage: "Only if the letter says who shows up, what they will file, and how fast you get the discovery. You are the client. Act like it.",
      failure: "You hire a familiar face who tries the case the way the room always tries it. Familiarity is not a defense.",
      moves: [
        "The letter names the lawyer who will stand up, not 'the firm.'",
        "You get a copy of everything the State sends. Not a summary.",
        "If they will not put the trial price in writing, do not hire them.",
      ],
    },
    {
      id: "prose",
      title: "Pro se, with the paper",
      money: "The manual, the filing fees, and your time. No one to blame if you miss a rule. In some probate lanes the court will not let you serve without a lawyer. Do not buy a fantasy on those.",
      leverage: "You have one case. They have a docket. A prepared defendant is more work than a plea, and work is what the machine avoids.",
      failure: "You argue feelings, you miss a Monday, or you talk about the facts on a recorded jail call. Passion is not a filing.",
      moves: [
        "Calendar every date tonight. The license case, the criminal case, and the civil case are not the same date.",
        "Demand the missing paper in writing. Keep the copy.",
        "Walk in with a script, two copies, and a record of what you asked for. Then stop talking.",
      ],
    },
  ];
}

function planFor(lanes: string[], papers: Workup["papers"], dates: string[]): Workup["gameplan"] {
  const missing = papers.filter((p) => p.status === "not in what you gave us").map((p) => p.name);
  const steps: Workup["gameplan"] = [
    {
      when: "Tonight",
      do: dates.length
        ? `Write these dates on paper, not in your head: ${dates.join("; ")}. Add what each date is. A notice date and a court date are not the same thing.`
        : "The upload did not contain a readable date. Type the date on the notice, the arrest date, and the next court date, and run it again.",
    },
    {
      when: "Do not do this",
      do: "Do not explain the facts to make it 'make sense.' Not to the officer, not on the jail phone, not in a text. Every explanation becomes a sentence in their file.",
    },
  ];
  if (missing.length) {
    steps.push({
      when: "The missing paper",
      do: `Not in what you gave us: ${missing.join("; ")}. That is the demand list. Art. 39.14 on a criminal case. A written request, a copy kept, a date on it.`,
    });
  }
  if (lanes.includes("DWI / license")) {
    steps.push({
      when: "The license, separate from the crime",
      do: "Count 15 calendar days from the notice, Saturday included. If you want a hearing, the request has to be in before that day dies. The criminal setting does not save the license.",
    });
  }
  if (lanes.includes("Criminal") || lanes.includes("DWI / license")) {
    steps.push({
      when: "The bond",
      do: "Write the fee, whether it is refundable, and who keeps it if the case is dismissed or you are no-billed. Then put the Art. 17.151 date on the same page if you are still in custody.",
    });
  }
  if (lanes.includes("Family / CPS")) {
    steps.push({
      when: "The knock",
      do: "Name, agency ID, and a card. Allegation in writing. Do not sign a safety plan on the first visit. The book walks the 30-day and 90-day rules. Call a lawyer who will fight before you sign anything.",
    });
  }
  if (lanes.includes("Debt")) {
    steps.push({
      when: "The answer",
      do: "Read the caption. Justice court debt claims are generally a 14-day answer. District and county citations use the Monday-at-10:00 rule. Answer in the court that issued the paper.",
    });
  }
  if (lanes.includes("Eviction")) {
    steps.push({
      when: "Day 5",
      do: "From the date the justice court signed the judgment, not from the hearing. Bond, cash deposit, or inability statement, filed in that justice court.",
    });
  }
  if (lanes.includes("Probate")) {
    steps.push({
      when: "The first 30 days",
      do: "Do not pay their credit cards from your account. Do not sign as yourself. Do not use their debit card. Death certificates, the original will, a list of accounts. Then pick the door. Some doors require a lawyer. Buy the slice, not the pound.",
    });
  }
  if (lanes.includes("Seizure")) {
    steps.push({
      when: "The Monday",
      do: "Forfeiture is civil. The answer is 10:00 a.m. on the Monday after 20 days. Day 20 itself is the trap.",
    });
  }
  steps.push({
    when: "The hearing",
    do: "Two copies of everything. A one-page script: what you are asking for, the rule, the date. Speak it. Stop. If you are pro se, you are also the record. If you have a lawyer, hand them this list and ask which line they already did.",
  });
  return steps;
}

function booksFor(lanes: string[]): { id: string; why: string }[] {
  const books: { id: string; why: string }[] = [
    { id: "TX-01", why: "The Texas flagship. The rules, the filings, the machine." },
    { id: "TX-07", why: "The Inside Edition, if somebody is in a county jail or TDCJ." },
  ];
  if (lanes.includes("DWI / license") || lanes.includes("Criminal")) {
    books.push({ id: "TX-02", why: "Criminal and traffic. The bond clock, the stop, the ticket." });
    books.push({ id: "VLT-01", why: "The criminal and bond motions, editable." });
  }
  if (lanes.includes("Family / CPS")) {
    books.push({ id: "TX-03", why: "Family, custody, SAPCR." });
    books.push({ id: "VLT-02", why: "The family motion vault." });
  }
  if (lanes.includes("Debt") || lanes.includes("Eviction") || lanes.includes("Seizure")) {
    books.push({ id: "TX-04", why: "Civil and debt. Make them prove it." });
  }
  if (lanes.includes("Seizure")) books.push({ id: "TX-05", why: "Foreclosure and the property clock, if the paper is a sale notice." });
  return books;
}

export async function fileToText(file: File): Promise<string> {
  const buf = new Uint8Array(await file.arrayBuffer());
  const raw = new TextDecoder("latin1").decode(buf);
  const bits: string[] = [];
  const re = /\((?:\\[nrtbf()\\]|\\[0-7]{1,3}|[^\\)]){4,}\)/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(raw))) {
    const decoded = match[0]
      .slice(1, -1)
      .replace(/\\n/g, "\n")
      .replace(/\\r/g, " ")
      .replace(/\\t/g, " ")
      .replace(/\\([()\\])/g, "$1")
      .replace(/\\[0-7]{1,3}/g, " ");
    if (/[A-Za-z]{3,}/.test(decoded)) bits.push(decoded);
  }
  const joined = bits.join("\n");
  if (joined.length > 80) return joined.slice(0, 80000);
  const plain = raw.replace(/[^\x09\x0A\x0D\x20-\x7E]/g, " ").replace(/[ ]{2,}/g, " ");
  return plain.slice(0, 80000);
}
