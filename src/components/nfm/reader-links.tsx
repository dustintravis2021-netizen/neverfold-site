import { useState } from "react";
import { useNfm } from "@/lib/nfm/state";
import { Link } from "@tanstack/react-router";

export function ReaderLinks() {
  const { ready } = useNfm();
  const [message, setMessage] = useState("");
  const [copyUrl, setCopyUrl] = useState("");
  const share = async () => {
    const url = new URL("/", window.location.origin).toString();
    setMessage("");
    try {
      if (navigator.share) {
        await navigator.share({
          title: "Never Fold Media",
          text: "Books, Texas reference tools and published public records from Never Fold Media.",
          url,
        });
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        setMessage("Site link copied. Share it with someone who could use it.");
      } else {
        setCopyUrl(url);
        setMessage("Copy the site address below.");
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setCopyUrl(url);
      setMessage("Sharing wasn’t available. You can copy the address below.");
    }
  };

  return (
    <section className="reader-links" aria-labelledby="reader-links-heading">
      <div className="eyebrow">More than a book shelf</div>
      <h2 className="display" id="reader-links-heading">
        Follow the paper. Pass it on.
      </h2>
      <p>
        Come for the books. Explore the loaded Odessa and Ector County records, or keep a useful
        tool close by. This is a publication archive—not a live or complete court docket.
      </p>
      <nav className="reader-link-grid" aria-label="Explore Never Fold">
        <Link to="/records" search={{ view: "BLOTTER" }}>
          <strong>Odessa blotter</strong>
          <span>Browse loaded entries and original city PDFs ↗</span>
        </Link>
        <Link to="/records" search={{ view: "ROLL", kind: "DISPOSITION" }}>
          <strong>Felony outcomes</strong>
          <span>Read published dispositions with their sources ↗</span>
        </Link>
        <Link to="/records" search={{ view: "ROLL", kind: "INDICTMENT" }}>
          <strong>Felony indictments</strong>
          <span>Published accusations—not findings of guilt ↗</span>
        </Link>
        <Link to="/records" search={{ view: "FORFEITURE" }}>
          <strong>Seizure filings</strong>
          <span>Explore published civil forfeiture actions ↗</span>
        </Link>
      </nav>
      <div className="row">
        <button
          type="button"
          disabled={!ready}
          className="btn btn-amber"
          onClick={() => void share()}
        >
          Share Never Fold ↗
        </button>
        <Link className="btn" to="/tools" search={{ tool: "checklist" }}>
          Open the court-folder checklist →
        </Link>
      </div>
      <p className="muted">
        Save a records page in your browser to return to that view. View and kind filters stay in
        the link; name searches stay out of it.
      </p>
      <p role="status">{message}</p>
      {copyUrl && (
        <label className="field-label">
          Site address
          <input readOnly value={copyUrl} onFocus={(event) => event.target.select()} />
        </label>
      )}
    </section>
  );
}
