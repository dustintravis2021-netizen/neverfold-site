import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CopyButton, Guardrail, daysBetween, useNow } from "@/components/nfm/dropin-ui";
import { addDays, fmtDate, todayIso } from "@/lib/nfm/dates";

export const Route = createFileRoute("/bodycam")({
  head: () => ({
    meta: [
      { title: "Bodycam Delete Clock — UNREPRESENTED" },
      {
        name: "description",
        content: "Bodycam and dashcam auto-delete. Compute the delete date and generate a preservation / public-information letter.",
      },
    ],
  }),
  component: BodycamPage,
});

const RETENTION = [30, 60, 90, 180, 365];

function BodycamPage() {
  const now = useNow();
  const [incident, setIncident] = useState(todayIso());
  const [retention, setRetention] = useState(90);
  const [agency, setAgency] = useState("");
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [officer, setOfficer] = useState("");
  const [caseNo, setCaseNo] = useState("");

  const deleteDate = useMemo(() => addDays(incident, retention), [incident, retention]);
  const left = deleteDate ? daysBetween(now, deleteDate.getTime()) : null;
  const tone = left == null ? "" : left < 0 ? "edge-crimson" : left <= 14 ? "edge-amber" : "edge-olive";

  const letter = [
    `Date: ${fmtDate(new Date())}`,
    `To: ${agency || "[Agency]"} — Records Custodian / Public Information Officer`,
    `From: ${name || "[Your full name, address, phone, email]"}`,
    "",
    "RE: Preservation demand and public information request — body-worn camera, dashcam, and related video/audio",
    "",
    `Incident date: ${incident || "[date]"}${location ? `, location: ${location}` : ""}${officer ? `, officer(s): ${officer}` : ""}${caseNo ? `, case/incident no.: ${caseNo}` : ""}.`,
    "",
    "1. PRESERVE: Do not delete, overwrite, or allow auto-deletion of any body-worn camera, in-car/dashcam, surveillance, dispatch audio, CAD logs, or reports connected to this incident. This letter puts the agency on notice that the material is evidence in a contemplated criminal/civil matter.",
    "",
    "2. PRODUCE: Under the Texas Public Information Act, Tex. Gov't Code ch. 552 (and, for body-worn camera recordings, Tex. Occ. Code § 1701.661 et seq.), I request copies of the recordings and records above. If any portion is withheld, cite the specific exception and release the rest.",
    "",
    "3. If a charge is pending against me, I also request preservation for discovery under Tex. Code Crim. Proc. art. 39.14 through counsel / the court.",
    "",
    "Please confirm receipt and preservation in writing, and tell me the cost and format for copies. If I am not the person recorded, tell me what additional information or consent you require.",
    "",
    `Signed: ${name || "[name]"}`,
  ].join("\n");

  return (
    <div className="stack">
      <div>
        <div className="eyebrow">Bodycam delete clock · preservation letter</div>
        <h1 className="display" style={{ fontSize: "clamp(40px, 10vw, 64px)", margin: 0 }}>
          Video deletes itself.
        </h1>
        <p>
          Most agencies auto-delete bodycam/dashcam video after a retention window unless it is
          flagged as evidence. Pick the incident date and the agency's retention period — if you do
          not know it, assume 30 days and send the letter today.
        </p>
        <Guardrail extra="Retention varies by agency and by whether the video was flagged. Sending the letter early is the whole point." />
      </div>

      <section className="panel">
        <div className="form-grid">
          <label className="field-label">
            Incident date
            <input type="date" value={incident} onChange={(e) => setIncident(e.target.value)} />
          </label>
          <label className="field-label">
            Agency retention (days)
            <select value={retention} onChange={(e) => setRetention(Number(e.target.value))}>
              {RETENTION.map((d) => (
                <option key={d} value={d}>{d} days{d === 30 ? " (assume this if unsure)" : ""}</option>
              ))}
            </select>
          </label>
          <label className="field-label">
            Agency
            <input value={agency} onChange={(e) => setAgency(e.target.value)} placeholder="Odessa Police Department" />
          </label>
          <label className="field-label">
            Your name
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full legal name" />
          </label>
          <label className="field-label">
            Location
            <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Street / intersection" />
          </label>
          <label className="field-label">
            Officer / badge (if known)
            <input value={officer} onChange={(e) => setOfficer(e.target.value)} />
          </label>
          <label className="field-label">
            Case / incident #
            <input value={caseNo} onChange={(e) => setCaseNo(e.target.value)} />
          </label>
        </div>
      </section>

      <section className={`panel ${tone}`}>
        <div className="eyebrow">Estimated auto-delete date</div>
        <div className="display" style={{ fontSize: "clamp(34px, 8vw, 56px)" }}>
          {fmtDate(deleteDate)}
        </div>
        <p style={{ margin: 0 }}>
          {left == null
            ? "Enter the incident date."
            : left < 0
              ? `${Math.abs(left)} day(s) past the estimate — send the letter anyway; flagged video, backups, and audit logs may still exist.`
              : left === 0
                ? "TODAY. Send the letter now, by email and certified mail if you can."
                : `${left} day(s) left on this estimate. Do not wait for day ${left}.`}
        </p>
      </section>

      <section className="panel">
        <h2 className="display" style={{ fontSize: 32, marginTop: 0 }}>Preservation / PIA letter</h2>
        <p className="muted">
          Fill the fields above, copy, and send to the agency records custodian / public information
          officer. Keep proof of sending. In a pending criminal case, also give it to your lawyer
          for art. 39.14 discovery.
        </p>
        <div className="row">
          <CopyButton text={letter} label="Copy letter" />
          <button type="button" className="btn btn-sm" onClick={() => window.print()}>
            Print this page
          </button>
        </div>
        <pre style={{ whiteSpace: "pre-wrap", marginTop: 12 }}>{letter}</pre>
      </section>
    </div>
  );
}
