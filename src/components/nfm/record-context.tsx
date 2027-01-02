import { Link } from "@tanstack/react-router";
import type { RollLine } from "@/lib/nfm/wire";
import { recordContext } from "@/lib/nfm/record-context";

export function RecordContext({ row }: { row: RollLine }) {
  const context = recordContext(row);
  return (
    <div className="record-context">
      <span>{context.county}</span>
      <span>{context.judgeLabel}</span>
      {context.judge && (
        <a href={context.judge.source} target="_blank" rel="noreferrer">
          {context.judge.court} · case document {context.judge.documentDate}
        </a>
      )}
      <Link to="/judges">Judge data sheets →</Link>
    </div>
  );
}
