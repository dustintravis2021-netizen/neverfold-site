# UNREPRESENTED tools drop-in

Six fully functional, client-side tools. No backend, no new dependencies, no secrets.
Drop the files in, build, deploy. Nothing here pushes or deploys by itself.

## Files

| Route | File | What it does |
|---|---|---|
| `/name?q=` | `src/routes/name.tsx` | Name Page / Case Timeline. Searches the existing `ROLL` (indictments + dispositions in `src/lib/nfm/wire.ts`) grouped by exact published name, shows arrest → indictment → bond → disposition stages (arrest/bond honestly marked "not in public roll yet"), source link per line. Also searches `BLOTTER` (`src/lib/nfm/blotter.ts`) by street/offense/incident # — city blotter has no names and none are invented. Shareable via `?q=`. |
| `/seized` | `src/routes/seized.tsx` | Seized Asset Clock. Seizure date + service date + asset/agency → State-file estimate (seizure + 30, Tex. Code Crim. Proc. art. 59.04(a)), answer estimates (service + 30 and citation-style Monday-after-20; earlier date highlighted), claim checklist, copyable answer outline, print. |
| `/cost` | `src/routes/cost.tsx` | What Will This Cost Me? Charge-class picker (C/B/A/SJF/3rd/2nd/1st) → bond range, bondsman-vs-cash, statutory fine max, court-cost estimate, lawyer flat-fee estimate, probation fees, jail exposure, license impact, total planning range, copyable share summary. Ranges labeled estimates. |
| `/bodycam` | `src/routes/bodycam.tsx` | Bodycam Delete Clock. Incident date + retention picker (30/60/90/180/365d) → estimated auto-delete date + countdown, preservation + Texas PIA (Gov't Code ch. 552; Occ. Code §1701.661) letter generator with copy/print. |
| `/jaildays` | `src/routes/jaildays.tsx` | Jail Days Counter. Booked date/time + charge class → days/hours held, Art. 17.151 clocks (felony 90d; misdemeanor >180d jail 30d; ≤180d 15d), progress bar, copyable family share card. |
| `/plea` | `src/routes/plea.tsx` | Plea Offer Board. Anonymous localStorage entries (charge, court, county, offer, probation months, fine, jail days, outcome), filter, median stats, delete-own. Seed rows are labeled EXAMPLE — not real offers. Local-only; see backend TODO. |
| — | `src/components/nfm/dropin-ui.tsx` | Shared guardrail banner, copy button (clipboard + fallback), money/date helpers. |
| — | `src/components/nfm/shell.tsx` | NAV entries added: Timeline, Seized, Cost, Bodycam, Jail Days, Plea (desktop nav + mobile dock both render from `NAV`). Note: 14 dock items is crowded on small phones — consider grouping under Tools later. |

Every page carries guardrail copy: presumed innocent, public record only, educational
information not legal advice, verify dates against your own papers.

## Install / verify

```bash
# from repo root, after copying the files above into place
npm install --omit=dev --no-audit --no-fund   # existing deploy install command
npx tsc --noEmit                               # typecheck (devDeps needed locally: npm install)
npm run build                                  # vite build + db:migrate (migrate skips without DATABASE_URL)
```

Then click through `/name`, `/seized`, `/cost`, `/bodycam`, `/jaildays`, `/plea` on a phone
width. TanStack Router regenerates `src/routeTree.gen.ts` on dev/build — commit the
regenerated file with the new routes.

## Daily blotter / indictment data — where the feed plugs in

Today the data is hand-loaded constants. That is the seam to automate:

- **Indictments/dispositions:** append `RollLine` rows to `ROLL` in `src/lib/nfm/wire.ts`
  (`name`, `detail`, `kind: "INDICTMENT" | "DISPOSITION"`, `edition`, `source` URL).
  `/records` and `/name` pick them up automatically. Source of record: Ector County District
  Clerk felony lists as printed by the Odessa American (oaoa.com) — keep the source URL on
  every line, exactly as published, no edits to names/charges.
- **Blotter:** prepend a `BlotterDay` to `BLOTTER` in `src/lib/nfm/blotter.ts`
  (`label`, city PDF `source`, `hits[]`). Source: Odessa PD daily blotter PDFs,
  https://www.odessa-tx.gov/975/Daily-Police-Blotter-NIBRS-Reports — these files print no
  suspect/victim names; never add names from another source to a blotter line.
- **Automation sketch (not built):** a scheduled job (Vercel Cron → `src/routes/api/...`)
  fetches the city blotter index + new OAOA felony lists, parses to the shapes above, and
  writes to a `quarantine` table/file. A human (or a strict parser diff) approves before rows
  move into `ROLL`/`BLOTTER` or a DB table the routes read. Do not auto-publish parsed names.

## Quarantine guardrails (non-negotiable)

1. **Quarantine first, publish last.** Unverified names, screenshots, scanner chatter, and
   second-hand claims never enter `ROLL`/`BLOTTER` as fact. Sex-offense lines keep the
   existing `isQuarantined` / `blotterIsSex` flagging and crimson treatment; home addresses
   are never copied (link the DPS registry instead, as `/records` already does).
2. **Presumed innocent** on every name surface. Indictment ≠ conviction. Dispositions,
   dismissals, acquittals, no-bills get added with the same prominence as the charge.
3. **No invented data.** No arrest/bond dates, mugshots, or plea offers that are not in a
   cited public record. Example/seed data must stay labeled EXAMPLE.
4. **Not for screening.** Not for tenant, job, credit, or insurance screening (footer copy).
5. **Takedown / correction path:** footer "Correction" drawer is the intake. On proof of
   dismissal/acquittal/expunction/nondisclosure or a publishing error: add the disposition
   line, or remove the name entirely for expunction/nondisclosure/error, and note the change.
   Expunged records must come down — Tex. Code Crim. Proc. ch. 55A. Respond fast; keep a log.

## Backend TODO (plea board + feeds)

- Plea board: replace localStorage with a moderated table (`charge, court, county, offer,
  probation_months, fine, jail_days, outcome, created_at`, no names/cause numbers), spam/
  abuse filter, quarantine queue before publish, aggregate medians server-side.
- Name page: arrest/bond stages need a lawful public source (jail roster / clerk docket)
  with the same quarantine + takedown rules before those stages show real data.
- Seized/cost/bodycam/jaildays are pure calculators — no backend needed. Review the
  estimate ranges and statutory cites with a Texas lawyer before promoting them hard.
