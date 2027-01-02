import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";
import BranchedMenu from "./BranchedMenu";
import { SITE_DIRECTORY } from "./site-directory";

export function SiteMenu() {
  const location = useRouterState({ select: (state) => state.location });
  const root = useRef<HTMLDetailsElement>(null);
  const active =
    location.pathname === "/tools"
      ? `/tools?tool=${new URLSearchParams(location.searchStr).get("tool") || "rights-card"}`
      : location.pathname;
  useEffect(() => {
    if (root.current) root.current.open = false;
  }, [location.href]);
  return (
    <details
      ref={root}
      className="site-branched-menu"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}
    >
      <summary>
        Explore the site <span aria-hidden="true">+</span>
      </summary>
      <div className="site-branched-menu__panel">
        <div className="site-branched-menu__caption">NEVER FOLD / FIND YOUR NEXT STEP</div>
        <BranchedMenu items={SITE_DIRECTORY} active={active} defaultOpen={[0, 1]} />
      </div>
    </details>
  );
}
