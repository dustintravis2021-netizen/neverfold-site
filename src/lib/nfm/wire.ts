/** Public rolls printed by the Odessa American from the Ector County District Clerk. Names are as published. */

export type RollKind = "INDICTMENT" | "DISPOSITION";

export type RollLine = {
  name: string;
  detail: string;
  kind: RollKind;
  edition: string;
  source: string;
};

/** Civil forfeiture actions printed under the DA's Office heading. Not a criminal charge. */
export type ForfeitureLine = {
  name: string;
  amount: string;
  edition: string;
  source: string;
};

export { ROLL } from "./roll-data";
export { FORFEITURES } from "./forfeiture-data";

const SEX =
  /sexual|sex offender|indecency|child porn|solicitation of a minor|rape|online solicitation/i;

export function isQuarantined(detail: string) {
  return SEX.test(detail);
}
