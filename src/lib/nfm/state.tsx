import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { SKUS, skuById, type MissionId, type Sku } from "@/lib/nfm/catalog";
import { productCode, restorePack } from "@/lib/nfm/checkout";
import { mondayAfter20, addDays, maskEmail, scrub } from "@/lib/nfm/dates";

export type Fight = {
  mission: MissionId | null;
  detentionStart: string;
  level: "90" | "30" | "15";
  servedDate: string;
  evictDate: string;
  deathDate: string;
  alrDate: string;
  piaDate: string;
  piaAgency: string;
  piaName: string;
  piaCase: string;
  piaIncident: string;
  bondAmt: string;
  bondPct: string;
  bondTouched: boolean;
  letterCopied: boolean;
  alrAck: boolean;
};

export type CaseItem = { num: string; court: string; date: string };
export type WatchItem = { caseNum: string; court: string; email: string; at: string };
export type CommsItem = { id: string; body: string; at: string };

const EMPTY: Fight = {
  mission: null,
  detentionStart: "",
  level: "90",
  servedDate: "",
  evictDate: "",
  deathDate: "",
  alrDate: "",
  piaDate: "",
  piaAgency: "Odessa Police Dept.",
  piaName: "",
  piaCase: "",
  piaIncident: "",
  bondAmt: "15000",
  bondPct: "10",
  bondTouched: false,
  letterCopied: false,
  alrAck: false,
};

type Drawer = null | "pack" | "comms" | "takedown" | "csv" | "sponsor" | "bug";

type Store = {
  ready: boolean;
  theme: "dark" | "light";
  fight: Fight;
  pack: Sku[];
  cases: CaseItem[];
  watches: WatchItem[];
  comms: CommsItem[];
  marks: string[];
  drawer: Drawer;
  toast: string | null;
  setTheme: (t: "dark" | "light") => void;
  toggleTheme: () => void;
  patchFight: (p: Partial<Fight>) => void;
  armMission: (id: MissionId, today: string) => void;
  clearMission: () => void;
  addSku: (id: string) => void;
  removeSku: (id: string) => void;
  saveCase: (c: CaseItem) => void;
  removeCase: (index: number) => void;
  addWatch: (w: Omit<WatchItem, "email" | "at"> & { email?: string }) => void;
  postComms: (body: string) => void;
  toggleMark: (id: string) => void;
  setDrawer: (d: Drawer) => void;
  ping: (msg: string) => void;
  packMath: { subtotal: number; pct: number; disc: number; total: number };
};

const KEY = "nfm_fight_v1";
const Ctx = createContext<Store | null>(null);

const SEED_COMMS: CommsItem[] = [
  {
    id: "c1",
    body: "ALR is calendar days, not business days. Day 15 is the request deadline, not the hearing date.",
    at: "Desk",
  },
  {
    id: "c2",
    body: "TRCP 99(b): answer is due 10:00 a.m. on the Monday after 20 days. Day 20 itself is not the setting.",
    at: "Desk",
  },
];

export function deadlineOf(fight: Fight): Date | null {
  if (fight.mission === "criminal") {
    const d = addDays(fight.detentionStart, Number(fight.level));
    if (d) d.setHours(23, 59, 0, 0);
    return d;
  }
  if (fight.mission === "seized") return mondayAfter20(fight.servedDate);
  if (fight.mission === "debt") {
    const d = addDays(fight.servedDate, 14);
    if (d) d.setHours(23, 59, 0, 0);
    return d;
  }
  if (fight.mission === "dwi") {
    const d = addDays(fight.alrDate, 15);
    if (d) d.setHours(23, 59, 0, 0);
    return d;
  }
  if (fight.mission === "eviction") {
    const d = addDays(fight.evictDate, 5);
    if (d) d.setHours(23, 59, 0, 0);
    return d;
  }
  if (fight.mission === "probate") {
    const d = addDays(fight.deathDate, 30);
    if (d) d.setHours(23, 59, 0, 0);
    return d;
  }
  return null;
}

const LEGACY_MISSION: Record<string, MissionId> = {
  arrested: "criminal",
  alr: "dwi",
  evidence: "criminal",
};

function cleanMission(id: unknown): MissionId | null {
  if (typeof id !== "string") return null;
  if (id in LEGACY_MISSION) return LEGACY_MISSION[id];
  const known: MissionId[] = ["dwi", "criminal", "family", "debt", "eviction", "seized", "probate"];
  return known.includes(id as MissionId) ? (id as MissionId) : null;
}

export function NfmProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [theme, setThemeState] = useState<"dark" | "light">("dark");
  const [fight, setFight] = useState<Fight>(EMPTY);
  const [pack, setPack] = useState<Sku[]>([]);
  const [cases, setCases] = useState<CaseItem[]>([]);
  const [watches, setWatches] = useState<WatchItem[]>([]);
  const [comms, setComms] = useState<CommsItem[]>(SEED_COMMS);
  const [marks, setMarks] = useState<string[]>([]);
  const [drawer, setDrawer] = useState<Drawer>(null);
  const [toast, setToast] = useState<string | null>(null);

  const touched = useRef(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw && !touched.current) {
        const data = JSON.parse(raw) as Partial<{
          theme: "dark" | "light";
          fight: Fight;
          pack: Sku[];
          cases: CaseItem[];
          watches: WatchItem[];
          comms: CommsItem[];
          marks: string[];
        }>;
        if (data.theme) setThemeState(data.theme);
        if (data.fight) {
          setFight({
            ...EMPTY,
            ...data.fight,
            mission: cleanMission(data.fight.mission),
          });
        }
        if (data.pack) setPack(restorePack(data.pack, SKUS));
        if (data.cases) setCases(data.cases);
        if (data.watches) setWatches(data.watches);
        if (data.comms?.length) setComms(data.comms);
        if (data.marks) setMarks(data.marks);
      }
    } catch {
      /* ignore broken local vault */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(
        KEY,
        JSON.stringify({ theme, fight, pack, cases, watches, comms, marks }),
      );
    } catch {
      // A blocked or full browser store must not break the current session's cart.
    }
  }, [ready, theme, fight, pack, cases, watches, comms, marks]);

  const ping = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2400);
  }, []);

  const patchFight = useCallback((p: Partial<Fight>) => {
    touched.current = true;
    setFight((f) => ({ ...f, ...p }));
  }, []);

  const armMission = useCallback((id: MissionId, today: string) => {
    touched.current = true;
    setFight((f) => ({
      ...f,
      mission: id,
      detentionStart: f.detentionStart || today,
      servedDate: f.servedDate || today,
      evictDate: f.evictDate || today,
      deathDate: f.deathDate || today,
      alrDate: f.alrDate || today,
      piaDate: f.piaDate || today,
      piaIncident: f.piaIncident || today,
    }));
  }, []);

  const addSku = useCallback(
    (id: string) => {
      const sku = skuById(id);
      if (!sku) return;
      if (!productCode(sku)) {
        ping("This title is not available for checkout yet. Browse available books in the store.");
        return;
      }
      touched.current = true;
      setPack((prev) => (prev.some((p) => p.id === id) ? prev : [...prev, sku]));
      setDrawer("pack");
      ping(`${sku.id} is in your cart`);
    },
    [ping],
  );

  const value = useMemo<Store>(() => {
    const subtotal = pack.reduce((n, s) => n + s.price, 0);
    const pct = 0;
    const disc = subtotal * pct;
    return {
      ready,
      theme,
      fight,
      pack,
      cases,
      watches,
      comms,
      marks,
      drawer,
      toast,
      setTheme: setThemeState,
      toggleTheme: () => setThemeState((t) => (t === "dark" ? "light" : "dark")),
      patchFight,
      armMission,
      clearMission: () => setFight((f) => ({ ...f, mission: null })),
      addSku,
      removeSku: (id) => setPack((prev) => prev.filter((p) => p.id !== id)),
      saveCase: (c) => setCases((prev) => [c, ...prev.filter((x) => x.num !== c.num)]),
      removeCase: (index) => setCases((prev) => prev.filter((_, i) => i !== index)),
      addWatch: (w) =>
        setWatches((prev) => [
          {
            caseNum: w.caseNum,
            court: w.court,
            email: w.email ? maskEmail(w.email) : "",
            at: new Date().toISOString(),
          },
          ...prev,
        ]),
      postComms: (body) => {
        const clean = scrub(body).trim();
        if (!clean) return;
        setComms((prev) => [{ id: String(Date.now()), body: clean, at: "You" }, ...prev]);
      },
      toggleMark: (id) =>
        setMarks((prev) => (prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id])),
      setDrawer,
      ping,
      packMath: { subtotal, pct, disc, total: subtotal - disc },
    };
  }, [
    ready,
    theme,
    fight,
    pack,
    cases,
    watches,
    comms,
    marks,
    drawer,
    toast,
    patchFight,
    armMission,
    addSku,
    ping,
  ]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useNfm() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useNfm outside provider");
  return ctx;
}
