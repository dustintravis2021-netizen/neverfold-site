import { useState } from "react";
import { Link } from "@tanstack/react-router";

const FILES = [
  {
    code: "01 / THE PAPER",
    title: "Read past the front page.",
    summary:
      "A summary is not the whole file. Start with the notice, list what it refers to, and identify what you still need to ask for.",
    annotation: "Work the paper / What does it say? What does it leave unanswered?",
    items: [
      "Incident reports & supplements",
      "Dispatch logs & available recordings",
      "Agency names & reference numbers",
    ],
    tool: "pia-letter",
    action: "Open the records-request drafting tool",
    limit: "Drafting aid only. Records may be exempt or unavailable; nothing is submitted for you.",
  },
  {
    code: "02 / THE CLOCK",
    title: "Dates. Not guesswork.",
    summary:
      "Put the actual notice on the table. Name the court. Record when and how you received it. Don’t let a guess become your working deadline.",
    annotation: "Research note / A calculator is a working aid, not confirmation of your deadline.",
    items: [
      "The original citation or notice",
      "The date and manner of service",
      "Questions for the court or counsel",
    ],
    tool: "trcp99b",
    action: "Open the answer-date working tool",
    limit:
      "Existing educational calculator. Exceptions and case-specific facts may change the result.",
  },
  {
    code: "03 / THE FILE",
    title: "A claim needs a record.",
    summary:
      "Write the date. Keep the copy. Log the response. Build a file that separates what happened from what you think happened.",
    annotation: "Research note / Keep original sources separate from your notes and assumptions.",
    items: [
      "Court & cause number",
      "Notices & file-stamped copies",
      "A written list of unanswered questions",
    ],
    tool: "checklist",
    action: "Open the court-folder checklist",
    limit:
      "Preparation guidance, not a legal assessment or a guarantee that your file is complete.",
  },
] as const;

export function ResearchFile() {
  const [selected, setSelected] = useState(0);
  const file = FILES[selected];
  return (
    <aside className="research-file" aria-label="Research archive preview">
      <div className="research-file-masthead">
        <span>NF / THE PAPERWORK DESK</span>
        <span>FACTS / DATES / COPIES</span>
      </div>
      <div className="research-file-choices" role="group" aria-label="Research files">
        {FILES.map((item, index) => (
          <button
            key={item.code}
            type="button"
            aria-pressed={index === selected}
            aria-controls="research-file-content"
            onClick={() => setSelected(index)}
          >
            {item.code}
          </button>
        ))}
      </div>
      <div id="research-file-content" className="research-file-content">
        <div className="research-file-label">Reading room / {file.code}</div>
        <h2>{file.title}</h2>
        <p>{file.summary}</p>
        <ul>
          {file.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="research-annotation">{file.annotation}</p>
        <Link to="/tools" search={{ tool: file.tool }} className="research-file-action">
          {file.action} <span aria-hidden="true">↗</span>
        </Link>
        <p className="research-file-limit">{file.limit}</p>
      </div>
      <div className="research-file-footer">
        <span>DISCIPLINE. PAPER. STRATEGY.</span>
        <span aria-hidden="true">NF</span>
      </div>
    </aside>
  );
}
