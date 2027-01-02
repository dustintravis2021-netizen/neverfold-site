import { useEffect, useId, useMemo, useRef, useState, type CSSProperties } from "react";
import Matter from "matter-js";
import type { DirectoryLink } from "@/components/navigation/site-directory";
import "./FolderFloat.css";

type Point = { x: number; y: number; r: number };
type Props = {
  items: DirectoryLink[];
  label: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  physics?: boolean;
};
const ROW = 48;

/** Typed site-link adaptation of the user-supplied FolderFloat design and physics. */
export default function FolderFloat({ items, label, open, onOpenChange, physics = true }: Props) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const anchor = useRef<HTMLDivElement>(null);
  const drag = useRef<{
    body: Matter.Body;
    id: number;
    startX: number;
    startY: number;
    dx: number;
    dy: number;
  } | null>(null);
  const dragged = useRef(false);
  const bodies = useRef<Matter.Body[]>([]);
  const [live, setLive] = useState(false);
  const [animate, setAnimate] = useState(false);
  const [sizes, setSizes] = useState<number[]>([]);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 800px) and (hover: hover) and (pointer: fine)");
    const sync = () => setAnimate(!motion.matches && desktop.matches);
    sync();
    motion.addEventListener("change", sync);
    desktop.addEventListener("change", sync);
    return () => {
      motion.removeEventListener("change", sync);
      desktop.removeEventListener("change", sync);
    };
  }, []);
  useEffect(() => {
    let disposed = false;
    const measure = () => {
      if (!disposed)
        setSizes((previous) => {
          const next = links.current.map((link) => link?.offsetWidth || 150);
          return previous.length === next.length &&
            previous.every((value, index) => value === next[index])
            ? previous
            : next;
        });
    };
    measure();
    void document.fonts.ready.then(measure);
    const observer = new ResizeObserver(measure);
    if (anchor.current?.parentElement) observer.observe(anchor.current.parentElement);
    return () => {
      disposed = true;
      observer.disconnect();
    };
  }, [items]);

  useEffect(() => {
    let inView = false;
    const sync = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    if (root.current) observer.observe(root.current);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  const positions = useMemo(() => {
    const rows: { index: number; width: number }[][] = [];
    let row: { index: number; width: number }[] = [],
      width = 0;
    items.forEach((item, index) => {
      const next = sizes[index] || Math.min(210, 30 + item.label.length * 6.6);
      if (row.length && width + 12 + next > 290) {
        rows.push(row);
        row = [];
        width = 0;
      }
      row.push({ index, width: next });
      width += next + (row.length > 1 ? 12 : 0);
    });
    if (row.length) rows.push(row);
    const result: Point[] = [];
    rows.forEach((cells, rowIndex) => {
      let x = -(cells.reduce((sum, cell) => sum + cell.width, 0) + (cells.length - 1) * 12) / 2;
      cells.forEach((cell) => {
        result[cell.index] = {
          x: x + cell.width / 2,
          y: -34 - rowIndex * ROW,
          r: ((cell.index % 3) - 1) * 3,
        };
        x += cell.width + 12;
      });
    });
    return result;
  }, [items, sizes]);
  const cloudHeight = Math.max(...positions.map((point) => -point.y), 34) + 54;

  useEffect(() => {
    setLive(false);
    if (!open || !physics || !animate || !visible) return;
    const elements = links.current.slice();
    let raf = 0,
      last = 0;
    let engine: Matter.Engine | undefined;
    const timer = window.setTimeout(() => {
      engine = Matter.Engine.create({ gravity: { x: 0, y: 0 } });
      bodies.current = items.map((_, index) =>
        Matter.Bodies.rectangle(
          positions[index].x,
          positions[index].y + 20,
          sizes[index] || 150,
          40,
          { restitution: 0.4, frictionAir: 0.12, inertia: Infinity },
        ),
      );
      const left = -153,
        right = 153,
        top = -cloudHeight + 12,
        bottom = 24,
        thick = 60;
      const walls = [
        Matter.Bodies.rectangle(0, top - thick / 2, 420, thick, { isStatic: true }),
        Matter.Bodies.rectangle(0, bottom + thick / 2, 420, thick, { isStatic: true }),
        Matter.Bodies.rectangle(left - thick / 2, (top + bottom) / 2, thick, 600, {
          isStatic: true,
        }),
        Matter.Bodies.rectangle(right + thick / 2, (top + bottom) / 2, thick, 600, {
          isStatic: true,
        }),
      ];
      Matter.Composite.add(engine.world, [...bodies.current, ...walls]);
      setLive(true);
      const tick = (now: number) => {
        if (!engine) return;
        const elapsed = last ? Math.min(32, now - last) : 16;
        last = now;
        bodies.current.forEach((body, index) => {
          if (drag.current?.body !== body)
            Matter.Body.applyForce(body, body.position, {
              x: Math.sin(now / 1400 + index) * 0.000012 * body.mass,
              y: Math.cos(now / 1700 + index) * 0.000009 * body.mass,
            });
        });
        Matter.Engine.update(engine, elapsed);
        bodies.current.forEach((body, index) => {
          const link = links.current[index];
          if (link) {
            link.style.setProperty("--x", `${body.position.x}px`);
            link.style.setProperty("--y", `${body.position.y - 20}px`);
          }
        });
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, 850);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      drag.current = null;
      if (engine) {
        Matter.Composite.clear(engine.world, false);
        Matter.Engine.clear(engine);
      }
      bodies.current = [];
      elements.forEach((link, index) => {
        if (link && positions[index]) {
          link.style.setProperty("--x", `${positions[index].x}px`);
          link.style.setProperty("--y", `${positions[index].y}px`);
        }
      });
    };
  }, [open, physics, animate, visible, items, positions, sizes, cloudHeight]);

  return (
    <div
      ref={root}
      className="folder-float"
      data-open={open ? "" : undefined}
      data-live={live ? "" : undefined}
      data-physics={physics ? "" : undefined}
      data-static={!animate ? "" : undefined}
      style={
        {
          "--ff-n": items.length,
          "--ff-back": "#482125",
          "--ff-front": "#782d34",
          "--ff-item": "#f0e9e3",
          "--ff-item-ink": "#211819",
          "--ff-label": "#fff3ef",
          "--ff-r": "12px",
          "--ff-spread": "145px",
          "--ff-lift": "34px",
          "--ff-cloud": `${cloudHeight}px`,
        } as CSSProperties
      }
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.stopPropagation();
          onOpenChange(false);
          trigger.current?.focus();
        }
        if (event.target === trigger.current && event.key === "ArrowDown") {
          event.preventDefault();
          onOpenChange(true);
          requestAnimationFrame(() => links.current[0]?.focus());
        }
      }}
    >
      <div className="folder-float__folder">
        <span className="folder-float__back" aria-hidden="true" />
        <span className="folder-float__paper" aria-hidden="true" />
        <span className="folder-float__front" aria-hidden="true">
          <span className="folder-float__label">{label}</span>
          <span className="folder-float__sub">
            {items.length} destinations · {open ? "close folder" : "open folder"}
          </span>
        </span>
        <button
          ref={trigger}
          className="folder-float__trigger"
          type="button"
          aria-label={`${label}, ${items.length} destinations`}
          aria-expanded={open}
          aria-controls={id}
          onClick={() => onOpenChange(!open)}
        />
      </div>
      <div id={id} ref={anchor} className="folder-float__items" inert={!open} aria-hidden={!open}>
        {items.map((item, index) => (
          <a
            key={item.value}
            href={item.value}
            ref={(element) => {
              links.current[index] = element;
            }}
            className="folder-float__item"
            tabIndex={open ? 0 : -1}
            style={
              {
                "--i": index,
                "--x": `${positions[index].x}px`,
                "--y": `${positions[index].y}px`,
                "--r": `${positions[index].r}deg`,
              } as CSSProperties
            }
            onPointerDown={(event) => {
              dragged.current = false;
              const body = bodies.current[index],
                rect = anchor.current?.getBoundingClientRect();
              if (!live || !body || !rect || event.button !== 0 || event.pointerType !== "mouse")
                return;
              drag.current = {
                body,
                id: event.pointerId,
                startX: event.clientX,
                startY: event.clientY,
                dx: body.position.x - (event.clientX - rect.left),
                dy: body.position.y - (event.clientY - rect.top),
              };
            }}
            onPointerMove={(event) => {
              if (event.buttons !== 1) {
                drag.current = null;
                return;
              }
              const current = drag.current,
                rect = anchor.current?.getBoundingClientRect();
              if (
                !current ||
                current.body !== bodies.current[index] ||
                current.id !== event.pointerId ||
                !rect
              )
                return;
              if (
                Math.hypot(event.clientX - current.startX, event.clientY - current.startY) < 5 &&
                !dragged.current
              )
                return;
              dragged.current = true;
              event.currentTarget.setPointerCapture(event.pointerId);
              const half = (sizes[index] || 150) / 2;
              Matter.Body.setPosition(current.body, {
                x: Math.max(
                  -145 + half,
                  Math.min(145 - half, event.clientX - rect.left + current.dx),
                ),
                y: Math.max(-cloudHeight + 38, Math.min(-4, event.clientY - rect.top + current.dy)),
              });
              Matter.Body.setVelocity(current.body, { x: 0, y: 0 });
            }}
            onPointerUp={(event) => {
              drag.current = null;
              if (event.currentTarget.hasPointerCapture(event.pointerId))
                event.currentTarget.releasePointerCapture(event.pointerId);
            }}
            onPointerCancel={() => {
              drag.current = null;
            }}
            onClick={(event) => {
              if (dragged.current && event.detail !== 0) {
                event.preventDefault();
                dragged.current = false;
              }
            }}
          >
            <span className="folder-float__drift">{item.label}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
