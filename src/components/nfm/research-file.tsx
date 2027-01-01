import { useState } from "react";
import { Link } from "@tanstack/react-router";

const FILES = [
  {
    code: "01 / THE PAPER",
    title: "Start with what’s missing.",
    summary: "The notice is a starting point. The underlying paperwork is another place to look.",
    annotation: "Research note / Separate what the document says from what you still need to ask.",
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
    title: "Read the date. Then the rule.",
    summary:
      "A date by itself is not the whole story. Start with the actual notice and the court named on it.",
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
    title: "Build a record of your own.",
    summary:
      "Before the next conversation, put the cause number, setting notice and filed papers in one place.",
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
        <span>NF / RESEARCH ARCHIVE</span>
        <span>OPEN INDEX</span>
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
        <span>PUBLIC MATERIAL. CLOSER READING.</span>
        <span aria-hidden="true">NF</span>
      </div>
    </aside>
  );
}
