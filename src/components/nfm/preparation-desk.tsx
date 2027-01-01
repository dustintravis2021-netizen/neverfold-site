import { useState } from "react";
import type { MissionId } from "@/lib/nfm/catalog";
import { PREPARATION, preparationText } from "@/lib/nfm/preparation";

export function PreparationDesk({ missionId, title }: { missionId: MissionId; title: string }) {
  const preparation = PREPARATION[missionId];
  const [checked, setChecked] = useState<boolean[]>(() => preparation.items.map(() => false));
  const count = checked.filter(Boolean).length;
  const text = preparationText(title, preparation.items, checked);

  return (
    <section className="preparation-desk" aria-labelledby="preparation-title">
      <div className="preparation-tab">Your working folder / {title}</div>
      <div className="preparation-body">
        <div className="preparation-copy">
          <div className="eyebrow">First, get your bearings</div>
          <h3 id="preparation-title">Three small things. One place to start.</h3>
          <p>{preparation.intro}</p>
          <p className="preparation-limit">
            A preparation list, not a legal assessment. Checking these items does not confirm a
            deadline or mean your case is ready.
          </p>
        </div>
        <div>
          <fieldset className="preparation-checks" aria-describedby="preparation-storage">
            <legend className="sr-only">What you have gathered for {title}</legend>
            {preparation.items.map((item, index) => (
              <label key={item} className={checked[index] ? "gather-item gathered" : "gather-item"}>
                <input
                  type="checkbox"
                  checked={checked[index]}
                  onChange={(event) => {
                    const value = event.target.checked;
                    setChecked((previous) =>
                      previous.map((current, i) => (i === index ? value : current)),
                    );
                  }}
                />
                <span>{item}</span>
              </label>
            ))}
          </fieldset>
          <div className="preparation-actions">
            <span role="status" className="preparation-count">
              {count} of 3 gathered
            </span>
            <a
              className="btn"
              href={`data:text/plain;charset=utf-8,${encodeURIComponent(text)}`}
              download={`never-fold-${missionId}-preparation.txt`}
            >
              Save my preparation card ↓
            </a>
          </div>
          <p id="preparation-storage" className="preparation-storage">
            No documents are uploaded. Marks reset when you change situation or reload. Save the
            card to keep a text copy on your device.
          </p>
        </div>
      </div>
      <a className="preparation-next" href="#free-tools-heading">
        Next / Explore your free tools & guidance <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}
