/** Odessa PD daily blotter, read off the city PDFs. No names are in these files. */

export type BlotterHit = {
  num: string;
  when: string;
  where: string;
  offenses: string[];
  ages: number[];
};

export type BlotterDay = {
  label: string;
  source: string;
  hits: BlotterHit[];
};

export const BLOTTER_PAGE = "https://www.odessa-tx.gov/975/Daily-Police-Blotter-NIBRS-Reports";

export { BLOTTER } from "./blotter-data";

const SEX =
  /11[A-D] - |36[AB] - |370 - |40[A-C] - |sexual|indecent|porn|rape|prostitut|solicitation of a minor/i;

export function blotterIsSex(hit: BlotterHit) {
  return SEX.test(hit.offenses.join(" "));
}
