import { Component, useState, type ReactNode } from "react";
import PaperCrumple, { type PaperCrumpleState } from "./PaperCrumple";

class PaperBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <p role="status">
        Interactive paper unavailable. <a href="/court-paper.svg">View the original illustration</a>
        .
      </p>
    ) : (
      this.props.children
    );
  }
}

export function CourtNotice() {
  const [open, setOpen] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [state, setState] = useState<PaperCrumpleState>("flat");
  const [failed, setFailed] = useState(false);
  return (
    <details className="paper-detail" onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary>Take a breath. Crumple the paperwork.</summary>
      <p>A visual interaction, not a form or filing. Nothing is submitted.</p>
      <p>
        Hold the paper to crumple it, then drag and release. It stays where you leave it. Keyboard:
        hold Space or Enter, use arrow keys to move, then release. Escape or Reset paper flattens
        it.
      </p>
      {open && (
        <PaperBoundary>
          <section aria-label="Crumple the court notice" style={{ padding: "0 0 24px" }}>
            <PaperCrumple
              src="/court-paper.svg"
              alt="UNREPRESENTED court-notice illustration"
              width={320}
              height={400}
              sceneHeight={420}
              imageFit="contain"
              releaseBehavior="stay"
              crumpleAmount={0.85}
              crumpleDuration={0.55}
              releaseDuration={0.4}
              foldCount={6}
              foldSharpness={0.6}
              wrinkleDepth={0.65}
              creaseStrength={0.18}
              paperColor="#f2efe9"
              paperTexture={0.08}
              detail={32}
              draggable
              returnToOrigin={false}
              resetKey={resetKey}
              onStateChange={setState}
              onError={() => setFailed(true)}
            />
            <div className="between">
              <button
                type="button"
                className="btn btn-sm"
                disabled={failed}
                onClick={() => {
                  setResetKey((key) => key + 1);
                  setState("flat");
                }}
              >
                Reset paper
              </button>
              <span role="status">
                {failed
                  ? "Interaction unavailable; original image shown."
                  : state === "crumpled"
                    ? "Crumpled — stays where dropped."
                    : state === "holding"
                      ? "Holding paper."
                      : "Paper is flat."}
              </span>
            </div>
          </section>
        </PaperBoundary>
      )}
    </details>
  );
}
