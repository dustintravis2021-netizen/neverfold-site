import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";
import {
  Download04Icon,
  Layers01Icon,
  Settings02Icon,
  TextFontIcon,
} from "@hugeicons/core-free-icons";
import BranchedMenu, { type BranchSection } from "./BranchedMenu";

const sections: BranchSection[] = [
  {
    label: "Start here",
    children: [
      { label: "Homepage", value: "/" },
      { label: "Choose a case desk", value: "/desks" },
    ],
  },
  {
    label: "Tools & calculators",
    children: [
      { label: "All free tools", value: "/tools?tool=rights-card", icon: Settings02Icon },
      { label: "Parole calculator", value: "/tools?tool=parole" },
      { label: "FI decoder & set-off clock", value: "/tools?tool=setoff" },
      { label: "Parole packet maker", value: "/parole.html#packet", icon: Download04Icon },
      { label: "Charge-cost estimator", value: "/cost" },
      { label: "Jail days counter", value: "/jaildays" },
      { label: "Seized property deadlines", value: "/seized" },
      { label: "Preserve bodycam footage", value: "/bodycam" },
      { label: "Plea offer board", value: "/plea" },
    ],
  },
  {
    label: "Public records",
    children: [
      { label: "Indictments & dispositions", value: "/records", icon: Layers01Icon },
      { label: "Name timeline", value: "/name" },
      { label: "Courthouse directory", value: "/intel" },
    ],
  },
  {
    label: "Family & prison help",
    children: [
      { label: "Family court support", value: "/family" },
      { label: "Prison, appeals & parole", value: "/inside" },
    ],
  },
  {
    label: "Books & casework",
    children: [
      { label: "Books & manuals", value: "/store", icon: TextFontIcon },
      { label: "Case worksheet", value: "/portal" },
    ],
  },
];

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
        <BranchedMenu items={sections} active={active} defaultOpen={[0, 1]} />
      </div>
    </details>
  );
}
