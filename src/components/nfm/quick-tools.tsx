import { Link } from "@tanstack/react-router";

export function QuickTools() {
  return (
    <nav id="quick-access" className="quick-tools" aria-label="Important tools">
      <div className="quick-tools-title">
        <span>QUICK ACCESS</span>
        <strong>Skip straight to the tool.</strong>
      </div>
      <div className="quick-tools-grid">
        <Link to="/tools" search={{ tool: "parole" }}>
          <strong>
            Parole calculator <span aria-hidden="true">→</span>
          </strong>
          <span>Eligibility sketch and sentence timing</span>
        </Link>
        <a href="/parole.html#packet">
          <strong>
            Parole packet maker <span aria-hidden="true">→</span>
          </strong>
          <span>Open the existing packet draft builder</span>
        </a>
        <Link to="/cost">
          <strong>
            What will my charge cost? <span aria-hidden="true">→</span>
          </strong>
          <span>Bond, fines, fees and lawyer-cost estimates</span>
        </Link>
        <Link to="/tools" search={{ tool: "setoff" }}>
          <strong>
            FI decoder &amp; set-off clock <span aria-hidden="true">→</span>
          </strong>
          <span>Understand the vote letter and review dates</span>
        </Link>
        <Link to="/jaildays">
          <strong>
            Jail days counter <span aria-hidden="true">→</span>
          </strong>
          <span>Track days held and release-clock questions</span>
        </Link>
        <Link to="/jail-help">
          <strong>
            Ector County jail help <span aria-hidden="true">→</span>
          </strong>
          <span>Visits, mail, legal help and family support</span>
        </Link>
      </div>
      <p>
        Educational tools—not legal advice, a release promise, or a substitute for case-specific
        court orders.
      </p>
    </nav>
  );
}
