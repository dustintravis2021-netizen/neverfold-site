import { Link } from "@tanstack/react-router";

export function CourtroomLobby() {
  return (
    <section className="noir-lobby" aria-labelledby="noir-title">
      <img
        className="noir-scene"
        src="/courtroom-noir.svg"
        alt="Original noir illustration: a person seen from behind facing the judge in a shadowed courtroom"
        width="1600"
        height="1000"
        fetchPriority="high"
      />
      <div className="noir-film" aria-hidden="true" />
      <header className="noir-heading">
        <span>NEVER FOLD MEDIA / ECTOR COUNTY, TEXAS</span>
        <h1 id="noir-title">
          UNREPRESENTED<span>.</span>
        </h1>
        <p>The other side knows the system. You should too.</p>
      </header>
      <nav className="courtroom-destinations" aria-label="Choose your courtroom destination">
        <Link className="court-destination bench" to="/judges">
          <span>01 / THE BENCH</span>
          <strong>Know the judge</strong>
          <small>Court profiles &amp; source records →</small>
        </Link>
        <Link className="court-destination defense" to="/tools" search={{ tool: "parole" }}>
          <span>02 / DEFENSE TABLE</span>
          <strong>Tools &amp; calculators</strong>
          <small>Parole, deadlines &amp; case preparation →</small>
        </Link>
        <a className="court-destination files" href="#public-record-feeds">
          <span>03 / THE CASE FILES</span>
          <strong>Read the record</strong>
          <small>Blotter, recent arrests &amp; dispositions →</small>
        </a>
        <Link className="court-destination gallery" to="/jail-help">
          <span>04 / THE GALLERY</span>
          <strong>Help someone inside</strong>
          <small>Ector jail &amp; family resources →</small>
        </Link>
        <Link className="court-destination briefcase" to="/store">
          <span>05 / THE BRIEFCASE</span>
          <strong>Books &amp; manuals</strong>
          <small>Read beyond the paperwork →</small>
        </Link>
      </nav>
      <div className="noir-caption">
        <span>BUILT FOR THE ONES NOBODY EXPLAINED IT TO.</span>
        <a href="#quick-access">Prefer a simple menu? Open quick tools ↓</a>
      </div>
    </section>
  );
}
