export function addDays(dateStr: string, days: number): Date | null {
  if (!dateStr) return null;
  const d = new Date(`${dateStr}T12:00:00`);
  if (Number.isNaN(d.getTime())) return null;
  d.setDate(d.getDate() + days);
  return d;
}

export function addBusinessDays(dateStr: string, count: number): Date | null {
  if (!dateStr) return null;
  const d = new Date(`${dateStr}T12:00:00`);
  if (Number.isNaN(d.getTime())) return null;
  let added = 0;
  while (added < count) {
    d.setDate(d.getDate() + 1);
    const day = d.getDay();
    if (day !== 0 && day !== 6) added += 1;
  }
  return d;
}

/** Monday next after the expiration of 20 days. If day 20 is Monday, the following Monday. */
export function mondayAfter20(dateStr: string): Date | null {
  const base = addDays(dateStr, 20);
  if (!base) return null;
  const dow = base.getDay();
  const daysToMon = dow === 1 ? 7 : (8 - dow) % 7;
  base.setDate(base.getDate() + daysToMon);
  base.setHours(10, 0, 0, 0);
  return base;
}

export function fmtDate(d: Date | null) {
  if (!d) return "—";
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function todayIso() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export function splitRemain(target: Date | null, now: number) {
  if (!target) return null;
  const diff = target.getTime() - now;
  const sign = diff >= 0 ? 1 : -1;
  const abs = Math.abs(diff);
  const days = Math.floor(abs / 86400000);
  const hours = Math.floor((abs % 86400000) / 3600000);
  const mins = Math.floor((abs % 3600000) / 60000);
  const secs = Math.floor((abs % 60000) / 1000);
  return { sign, days, hours, mins, secs, past: diff < 0 };
}

export function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function scrub(input: string) {
  return input
    .replace(/\b[\w.+-]+@[\w.-]+\.[a-z]{2,}\b/gi, "[email]")
    .replace(/\b\d{3}[-.\s]?\d{2}[-.\s]?\d{4}\b/g, "[id]")
    .replace(/\b(?:\+?1[-.\s]?)?\(?\d{3}\)?[-.\s]\d{3}[-.\s]\d{4}\b/g, "[phone]");
}

export function maskEmail(email: string) {
  const [user, domain] = email.split("@");
  if (!user || !domain) return "";
  return `${user.slice(0, 1)}***@${domain}`;
}
