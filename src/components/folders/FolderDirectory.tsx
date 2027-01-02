import { useState } from "react";
import { SITE_DIRECTORY } from "@/components/navigation/site-directory";
import FolderFloat from "./FolderFloat";

export function FolderDirectory() {
  const [opened, setOpened] = useState<string | null>(null);
  const [plain, setPlain] = useState(false);
  const [physics, setPhysics] = useState(true);
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const groups = SITE_DIRECTORY.map((group) => ({
    ...group,
    children: group.children.filter((link) =>
      `${group.label} ${link.label}`.toLowerCase().includes(needle),
    ),
  })).filter((group) => group.children.length);
  return (
    <section className="folder-directory" aria-labelledby="folder-directory-heading">
      <header className="folder-directory__heading">
        <div>
          <span className="eyebrow">YOUR DIRECTORY / SIX FOLDERS</span>
          <h2 id="folder-directory-heading">Find the right folder.</h2>
          <p>One place for the tools, records and resources. Click a folder to open it.</p>
        </div>
        <div className="row">
          <button
            className="btn btn-sm"
            type="button"
            aria-pressed={plain}
            onClick={() => setPlain(!plain)}
          >
            {plain ? "Show folders" : "Show plain links"}
          </button>
          <button
            className="btn btn-sm"
            type="button"
            aria-pressed={!physics}
            onClick={() => setPhysics(!physics)}
          >
            {physics ? "Pause floating effects" : "Enable floating effects"}
          </button>
        </div>
      </header>
      <label className="folder-directory__search">
        Find a tool or page
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Parole, packet, costs, records…"
        />
      </label>
      <p role="status" className="folder-directory__status">
        {groups.length} folders ·{" "}
        {groups.reduce((total, group) => total + group.children.length, 0)} destinations
        {needle ? " matching your search" : ""}
      </p>
      <div className={plain || needle ? "folder-directory__plain" : "folder-directory__grid"}>
        {groups.map((group, index) => (
          <article key={group.id} className="folder-category">
            <header>
              <span>
                {String(index + 1).padStart(2, "0")} / {group.label}
              </span>
              <p>{group.description}</p>
            </header>
            {plain || needle ? (
              <nav aria-label={group.label}>
                {group.children.map((link) => (
                  <a href={link.value} key={link.value}>
                    {link.label} <span aria-hidden="true">→</span>
                  </a>
                ))}
              </nav>
            ) : (
              <FolderFloat
                items={group.children}
                label={group.label}
                open={opened === group.id}
                onOpenChange={(open) => setOpened(open ? group.id : null)}
                physics={physics}
              />
            )}
          </article>
        ))}
      </div>
      {!groups.length && (
        <div className="folder-directory__empty">
          <p>No matching links. Try a shorter name or clear the search.</p>
          <button type="button" className="btn" onClick={() => setQuery("")}>
            Show all folders
          </button>
        </div>
      )}
      <p className="folder-directory__note">
        Use Tab to move between controls, Enter to open, and Escape to close a folder. Floating is
        decorative; the links work without dragging. These resources are educational, not
        case-specific legal advice.
      </p>
    </section>
  );
}
