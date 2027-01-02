import { useEffect, useId, useRef, useState, type ComponentProps, type CSSProperties } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown01Icon } from "@hugeicons/core-free-icons";
import "./BranchedMenu.css";

type MenuIcon = ComponentProps<typeof HugeiconsIcon>["icon"];
export type BranchLink = { label: string; value: string; icon?: MenuIcon };
export type BranchSection = { label: string; children: BranchLink[] };
type Props = {
  items: BranchSection[];
  active?: string;
  defaultOpen?: number[];
  onSelect?: () => void;
  className?: string;
};

/** Adapted from the user-supplied React Bits BranchedMenu. Real anchors preserve browser navigation. */
export default function BranchedMenu({
  items,
  active = "",
  defaultOpen = [0],
  onSelect,
  className = "",
}: Props) {
  const selectedSection = items.findIndex((item) =>
    item.children.some((link) => link.value === active),
  );
  const [open, setOpen] = useState(
    () => new Set(selectedSection >= 0 ? [selectedSection] : defaultOpen),
  );
  const navRef = useRef<HTMLElement>(null);
  const heads = useRef<(HTMLButtonElement | null)[]>([]);
  const markerRef = useRef<HTMLSpanElement>(null);
  const id = useId();

  useEffect(() => {
    if (selectedSection >= 0)
      setOpen((previous) =>
        previous.has(selectedSection) ? previous : new Set([...previous, selectedSection]),
      );
  }, [selectedSection]);

  const markerShown = selectedSection >= 0 && open.has(selectedSection);
  useEffect(() => {
    const place = () => {
      const marker = markerRef.current;
      const head = heads.current[selectedSection];
      if (!marker) return;
      if (markerShown && head)
        marker.style.top = `${head.offsetTop + (head.offsetHeight - 16) / 2}px`;
      marker.toggleAttribute("data-on", Boolean(markerShown && head));
    };
    place();
    const observer = new ResizeObserver(place);
    if (navRef.current) observer.observe(navRef.current);
    return () => observer.disconnect();
  }, [selectedSection, markerShown]);

  const rowHeight = 46,
    indent = 32,
    trunk = 10,
    radius = 8,
    pad = 6;
  const rowY = (index: number) => pad + index * rowHeight + rowHeight / 2;
  const reach = (index: number) =>
    `M ${trunk} 0 V ${rowY(index) - radius} A ${radius} ${radius} 0 0 0 ${trunk + radius} ${rowY(index)} H ${indent - 6}`;
  const length = (index: number) =>
    rowY(index) - radius + (Math.PI * radius) / 2 + indent - 6 - trunk - radius;
  return (
    <nav ref={navRef} className={`branched-menu ${className}`} aria-label="Site sections">
      <span ref={markerRef} className="branched-menu__marker" aria-hidden="true" />
      {items.map((section, index) => {
        const isOpen = open.has(index);
        const bodyHeight = pad * 2 + section.children.length * rowHeight;
        return (
          <div
            key={section.label}
            className="branched-menu__section"
            data-open={isOpen ? "" : undefined}
          >
            <button
              ref={(element) => {
                heads.current[index] = element;
              }}
              id={`${id}-head-${index}`}
              aria-controls={`${id}-body-${index}`}
              aria-expanded={isOpen}
              className="branched-menu__head"
              type="button"
              onClick={() =>
                setOpen((previous) => {
                  const next = new Set(previous);
                  if (next.has(index)) next.delete(index);
                  else next.add(index);
                  return next;
                })
              }
            >
              {section.label}
              <span className="branched-menu__chevron" aria-hidden="true">
                <HugeiconsIcon icon={ArrowDown01Icon} size={16} />
              </span>
            </button>
            <div
              id={`${id}-body-${index}`}
              className="branched-menu__body"
              aria-labelledby={`${id}-head-${index}`}
              inert={!isOpen}
              aria-hidden={!isOpen}
            >
              <div className="branched-menu__fold">
                <div className="branched-menu__tree" style={{ height: bodyHeight }}>
                  <svg
                    className="branched-menu__lines"
                    width={indent}
                    height={bodyHeight}
                    aria-hidden="true"
                  >
                    <path
                      className="branched-menu__base"
                      d={`M ${trunk} 0 V ${rowY(section.children.length - 1) - radius}`}
                    />
                    {section.children.map((link, childIndex) => (
                      <g key={link.value}>
                        <path
                          className="branched-menu__base"
                          d={`M ${trunk} ${rowY(childIndex) - radius} A ${radius} ${radius} 0 0 0 ${trunk + radius} ${rowY(childIndex)} H ${indent - 6}`}
                        />
                        <path
                          className="branched-menu__reach"
                          d={reach(childIndex)}
                          style={{
                            strokeDasharray: length(childIndex),
                            strokeDashoffset: link.value === active ? 0 : length(childIndex),
                          }}
                        />
                      </g>
                    ))}
                  </svg>
                  {section.children.map((link) => (
                    <a
                      key={link.value}
                      href={link.value}
                      onClick={onSelect}
                      className="branched-menu__item"
                      aria-current={active === link.value ? "page" : undefined}
                      data-active={active === link.value ? "" : undefined}
                      tabIndex={isOpen ? 0 : -1}
                      style={
                        {
                          "--bm-row": `${rowHeight}px`,
                          "--bm-indent": `${indent}px`,
                        } as CSSProperties
                      }
                    >
                      {link.icon && (
                        <span className="branched-menu__icon" aria-hidden="true">
                          <HugeiconsIcon icon={link.icon} size={16} strokeWidth={1.8} />
                        </span>
                      )}
                      <span className="branched-menu__label">{link.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </nav>
  );
}
