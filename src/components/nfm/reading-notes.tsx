import { Link } from "@tanstack/react-router";

// Plain-language help for the page in front of the reader, not generated case advice.
const NOTES = {
  "/family": {
    title: "Keep one note for the whole family.",
    body: "Write down the booking or cause number, the office you called, the person you spoke with and what they asked you to do next. A short dated note is easier to pass on than a long chain of messages.",
    question: "What should I have ready before a call?",
    answer: "The notice, the county, the next known hearing date and a short list of questions. Ask the office to spell names and explain any unfamiliar form. Confirm which office handles the issue rather than assuming every court has the same process.",
    to: "/intel", label: "Find a court office",
  },
  "/inside": {
    title: "Keep the envelope with the letter.",
    body: "Save the document and the envelope it arrived in. Note when it was received, who sent it and any date printed on it. Keep sentence, appeal, parole and revocation papers in separate groups so they do not get mixed up.",
    question: "What if I cannot tell which process this is?",
    answer: "Look for the issuing court, agency or board at the top of the page. Write down the document title exactly and ask counsel or that office where it belongs. A date on this website cannot establish which procedure applies.",
    to: "/family", label: "Resources for the person helping outside",
  },
  "/store": {
    title: "Before you spend anything.",
    body: "Check the state, subject and format on the product listing. A family manual and a criminal manual cover different needs. The free tools can help you work out which questions you still have before choosing a book.",
    question: "How do books and memberships differ?",
    answer: "The book cards show individual titles and packs. Membership cards show monthly prices and open a separate listing. Review delivery, renewal and cancellation terms on Gumroad before checking out; adding something to the pack is not a completed purchase.",
    to: "/tools", label: "Try the free tools first",
  },
  "/records": {
    title: "Read the entry with its source.",
    body: "An edition date tells you when an item was published, not necessarily when an event happened. A missing entry does not mean there is no case, and a matching name does not establish someone’s identity. Check the linked source and official docket for context.",
    question: "What if a record is wrong or has changed?",
    answer: "Keep the source URL and the edition or incident date. Use Correction in the footer to prepare the request, and read the confirmation carefully. That form saves a note only in this browser; it does not send a request to the site owner, a court or an agency.",
    to: "/intel", label: "Find the official court portal",
  },
  "/tools": {
    title: "A result is a starting point, not a filing.",
    body: "Use dates from the actual notice, not a guess or a remembered phone call. Keep a copy of your inputs beside the result so you can explain how you arrived at it. Different papers can start different clocks in the same case.",
    question: "What should I do with a generated letter?",
    answer: "Read every line, replace placeholders and confirm the recipient. Copying or printing a letter does not send it or file it. Keep proof of whatever you submit through the proper channel.",
    to: "/intel", label: "Look up the court or clerk",
  },
  "/intel": {
    title: "A few details make the call easier.",
    body: "Have the county, court name and cause number in front of you. Ask which office maintains the document you need, whether copies have a fee and how requests are accepted. Clerk staff can explain office procedures but cannot choose a legal strategy for you.",
    question: "Does saving a case watch mean I will get alerts?",
    answer: "Not necessarily. Read the form’s returned status. A local fallback only saves a note in this browser and does not send email or keep checking the docket. Continue to check the official portal and your notices.",
    to: "/desks", label: "Organize what you collect",
  },
  "/desks": {
    title: "Start with one folder, not seven.",
    body: "Choose the desk for the task you have today. A useful first folder has the notice, the latest order, a dated list of events and your unanswered questions. You can add detail as you obtain documents.",
    question: "How can I tell a fact from a note?",
    answer: "Keep the original document separate from your summary. Beside each note, write its source and date. Mark questions as questions and leave disputed or unverified details labeled that way.",
    to: "/tools", label: "Open the preparation tools",
  },
  "/portal": {
    title: "Bring the worksheet back to the documents.",
    body: "This worksheet uses built-in text rules. It can miss a date, mistake a phrase or mark a document missing even when you have it. Compare every result with the original file and use the gaps as questions, not findings about your case.",
    question: "Why did my PDF return little or no text?",
    answer: "A scanned PDF may contain pictures rather than selectable words. Try copying a short, relevant passage yourself. Remove sensitive details first, and do not treat a successful upload as proof that every page was understood.",
    to: "/desks", label: "Build a document checklist instead",
  },
  "/name": {
    title: "A matching name is only a lead.",
    body: "Spelling differences, incomplete editions and people with the same name can all affect results. Do not join records into a single person’s history without confirming identifiers in an authoritative source. Blotter matches are not name matches.",
    question: "Why is an outcome missing?",
    answer: "It may not be in the editions loaded here, or the source may use a different spelling. This search cannot establish that a matter is pending, dismissed or resolved when the supporting record is absent.",
    to: "/records", label: "Browse the source-linked records",
  },
  "/bodycam": {
    title: "Keep a record of the request itself.",
    body: "Note the incident number, agency, date, time and location you know. Save the letter you actually send, the destination and any delivery confirmation. An estimated retention date is not proof that video exists or has been deleted.",
    question: "Does this page send a preservation request?",
    answer: "No. It prepares text for you to review, copy or print. Confirm how the agency accepts requests and discuss discovery or preservation issues with counsel if a case is pending.",
    to: "/tools", label: "See the other document tools",
  },
  "/cost": {
    title: "Separate money paid from money that may be returned.",
    body: "A bond amount, a bondsman’s fee, a fine and a lawyer’s fee are different items. Keep quotes and receipts separate. This planning range cannot tell you what a judge will order or what a particular lawyer will charge.",
    question: "What should I ask before paying?",
    answer: "Ask what the payment covers, whether any part is refundable and which terms are in writing. Keep copies. If the cost is unaffordable, ask the court about available applications or assistance rather than treating this estimate as a bill.",
    to: "/family", label: "See the family preparation checklist",
  },
  "/jaildays": {
    title: "Write down where the booking date came from.",
    body: "Use a booking record when available and keep release or transfer papers with it. A counter cannot establish the State’s readiness for trial or rule out another hold. Share the result with counsel together with the underlying records.",
    question: "Does a passed date mean automatic release?",
    answer: "This tool cannot make that determination. Case-specific conditions and other holds matter. Ask counsel to review the applicable law and records rather than relying on the countdown alone.",
    to: "/inside", label: "Separate jail, sentence and parole questions",
  },
  "/seized": {
    title: "Keep the seizure and service papers separate.",
    body: "The day property was taken and the day papers were served may be different. Save the inventory, citation, envelope and proof of ownership. Entering a date here does not file an answer, request a hearing or preserve a claim.",
    question: "What if the citation and this estimate disagree?",
    answer: "Do not resolve the difference by guessing. Bring the citation and your calculation to qualified counsel promptly. Confirm filing procedures with the named court; the calculator does not know the full record.",
    to: "/intel", label: "Find the court named on the papers",
  },
  "/plea": {
    title: "Compare the conditions, not just the headline number.",
    body: "Use the notes to list questions about fees, classes, supervision, custody time and other conditions. Example rows are not evidence of what a prosecutor usually offers, and their displayed medians are not local sentencing statistics.",
    question: "Will these notes follow me to another device?",
    answer: "No. They are stored in this browser, not published to a shared board. Clearing browser data can remove them. Avoid identifying or confidential case details, especially on a shared device.",
    to: "/cost", label: "Separate the estimated costs",
  },
  "/login": {
    title: "Just looking around? You can keep reading.",
    body: "Public records and the free tools do not require an account. Signing in does not by itself submit paperwork, create an attorney-client relationship or turn local notes into a backed-up case file.",
    question: "What should I avoid on a shared device?",
    answer: "Do not enter confidential case details into local notes on a device other people use. Some site tools store information in the browser independently of account sign-in.",
    to: "/", label: "Continue without signing in",
  },
} as const;

export function ReadingNotes({ path }: { path: string }) {
  const note = NOTES[path as keyof typeof NOTES];
  if (!note) return null;
  return (
    <section className="reading-notes" aria-label="Practical notes">
      <div>
        <h2>{note.title}</h2>
        <p>{note.body}</p>
        <Link to={note.to}>{note.label} →</Link>
      </div>
      <details>
        <summary>{note.question}</summary>
        <p>{note.answer}</p>
      </details>
    </section>
  );
}
