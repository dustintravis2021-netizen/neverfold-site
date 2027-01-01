/** Public rolls printed by the Odessa American from the Ector County District Clerk. Names are as published. */

export type RollKind = "INDICTMENT" | "DISPOSITION";

export type RollLine = {
  name: string;
  detail: string;
  kind: RollKind;
  edition: string;
  source: string;
  county?: string;
  presidingJudge?: { name: string; court: string; source: string; documentDate: string };
};

/** Civil forfeiture actions printed under the DA's Office heading. Not a criminal charge. */
export type ForfeitureLine = {
  name: string;
  amount: string;
  edition: string;
  source: string;
};

import { ROLL as ARCHIVED_ROLL } from "./roll-data";

/** This imported collection is exclusively the Ector County published roll. */
export const ROLL: RollLine[] = ARCHIVED_ROLL.map((row) => ({ ...row, county: "Ector County, Texas" }));
export { FORFEITURES } from "./forfeiture-data";

const SEX =
  /sexual|sex offender|indecency|child porn|solicitation of a minor|rape|online solicitation/i;

export function isQuarantined(detail: string) {
  return SEX.test(detail);
}
