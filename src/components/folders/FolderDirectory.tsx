import { useState } from "react";
import { SITE_DIRECTORY } from "@/components/navigation/site-directory";
import Folder from "@/components/Folder";

export function FolderDirectory() {
  const [opened, setOpened] = useState<string | null>(null);
  const [plain, setPlain] = useState(false);

  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const groups = SITE_DIRECTORY.map((group) => ({
    ...group,
    children: group.children.filter((link) =>
      `${group.label} ${link.label}`.toLowerCase().includes(needle),
    ),
  })).filter((group) => group.children.length);
  return (
    <section
      id="site-folders"
      className="folder-directory"
      aria-labelledby="folder-directory-heading"
    >
      <header className="folder-directory__heading">
        <div>
          <span className="eyebrow">YOUR DIRECTORY / PICK A CATEGORY</span>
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
              <>
                <Folder
                  items={group.children.map((link) => ({ title: link.label }))}
                  label={group.label}
                  open={opened === group.id}
                  onOpenChange={(open) => setOpened(open ? group.id : null)}
                  onItemClick={(_item, index) => {
                    window.location.assign(group.children[index].value);
                  }}
                  color="#a62b35"
                  variant="matte"
                  mode="flap"
                  layout="stack"
                  zoomOnClick={false}
                  closeOnOutsideClick={false}
                  draggable={false}
                  intro={false}
                  tilt={0}
                  size={0.78}
                />
                {opened === group.id && (
                  <nav className="open-folder-links" aria-label={`${group.label} links`}>
                    {group.children.map((link) => (
                      <a href={link.value} key={link.value}>
                        {link.label} →
                      </a>
                    ))}
                  </nav>
                )}
              </>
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
