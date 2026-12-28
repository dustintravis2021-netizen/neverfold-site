/** Public rolls printed by the Odessa American from the Ector County District Clerk. Names are as published. */

export type RollKind = "INDICTMENT" | "DISPOSITION";

export type RollLine = {
  name: string;
  detail: string;
  kind: RollKind;
  edition: string;
  source: string;
};

const SEX =
  /sexual|sex offender|indecency|child porn|solicitation of a minor|rape|online solicitation/i;

function line(
  name: string,
  detail: string,
  kind: RollKind,
  edition: string,
  source: string,
): RollLine {
  return { name, detail, kind, edition, source };
}

const DEC11 = "https://www.oaoa.com/local-news/ector-county-felony-indictments-december-11-2026/";
const NOV13 = "https://www.oaoa.com/local-news/ector-county-felony-dispositions-indictments-november-13-2026/";
const NOV6 = "https://www.oaoa.com/local-news/ector-county-felony-dispositions-november-6-2026/";
const OCT30 = "https://www.oaoa.com/local-news/ector-county-felony-dispositions-indictments-october-30-2026/";

export const ROLL: RollLine[] = [
  line("Armin Sanchez Aguilar", "Possession of a controlled substance.", "INDICTMENT", "December 11, 2026", DEC11),
  line("Vincent Arredondo", "Possession of a controlled substance.", "INDICTMENT", "December 11, 2026", DEC11),
  line("Demetria Bell", "Manufacture/delivery of a controlled substance.", "INDICTMENT", "December 11, 2026", DEC11),
  line("Miguez Perez Campos", "Sexual assault of a child.", "INDICTMENT", "December 11, 2026", DEC11),
  line("Zamorion Cooper", "Manufacture/delivery of a controlled substance.", "INDICTMENT", "December 11, 2026", DEC11),
  line("Jordan Rashad Dalton", "Aggravated assault with a deadly weapon.", "INDICTMENT", "December 11, 2026", DEC11),
  line("Fabian Falcon", "Engaging in organized criminal activity. Manufacture/delivery of a controlled substance. Two counts.", "INDICTMENT", "December 11, 2026", DEC11),
  line("Christian Gonzales", "Engaging in organized criminal activity. Manufacture/delivery of a controlled substance.", "INDICTMENT", "December 11, 2026", DEC11),
  line("Roberto Gonzalez", "Possession of a controlled substance.", "INDICTMENT", "December 11, 2026", DEC11),
  line("Andy Edgar Huerta", "Engaging in organized criminal activity. Manufacture/delivery of a controlled substance.", "INDICTMENT", "December 11, 2026", DEC11),
  line("Giovanni Leyva", "Engaging in organized criminal activity. Manufacture/delivery of a controlled substance.", "INDICTMENT", "December 11, 2026", DEC11),
  line("Maximiliano Esquivel Lozano", "Sexual assault.", "INDICTMENT", "December 11, 2026", DEC11),
  line("Sonia Martinez", "Possession of a controlled substance. Two counts.", "INDICTMENT", "December 11, 2026", DEC11),
  line("Augustine Baeza Ortiz", "Manufacture/delivery of a controlled substance.", "INDICTMENT", "December 11, 2026", DEC11),
  line("Adrian Maurice Thomas", "Manufacture/delivery of a controlled substance.", "INDICTMENT", "December 11, 2026", DEC11),
  line("Adam Viera", "Possession of a controlled substance.", "INDICTMENT", "December 11, 2026", DEC11),
  line("Thalia Vollaire", "Aggravated sexual assault of a child.", "INDICTMENT", "December 11, 2026", DEC11),

  line("David Horn", "Aggravated assault with a deadly weapon. Dismissed. Pleaded guilty to deadly conduct and unlawful possession of a firearm by a felon. Six years probation. 360 hours community service.", "DISPOSITION", "November 13, 2026", NOV13),
  line("Zachery Madrid", "Manufacture/delivery of a controlled substance. Dismissed. Prosecutorial discretion.", "DISPOSITION", "November 13, 2026", NOV13),
  line("Nathaniel Venegas", "Aggravated assault with a deadly weapon. Dismissed. Pleaded guilty to intoxication assault with vehicle causing serious bodily injury. 10 years Texas Department of Corrections.", "DISPOSITION", "November 13, 2026", NOV13),
  line("Anakin Acosta", "Manufacture/delivery of a controlled substance.", "INDICTMENT", "November 13, 2026", NOV13),
  line("Brayan Perez Avila", "Engaging in organized criminal activity. Theft of property.", "INDICTMENT", "November 13, 2026", NOV13),
  line("Marco Bravo", "Engaging in organized criminal activity.", "INDICTMENT", "November 13, 2026", NOV13),
  line("Tracee Bynum", "Aggravated assault with a deadly weapon.", "INDICTMENT", "November 13, 2026", NOV13),
  line("Charles Garner", "Burglary of a habitation. Engaging in organized criminal activity.", "INDICTMENT", "November 13, 2026", NOV13),
  line("Ruben Gonzalez", "Manufacture/delivery of a controlled substance.", "INDICTMENT", "November 13, 2026", NOV13),
  line("Joseph Hopson", "Engaging in organized criminal activity.", "INDICTMENT", "November 13, 2026", NOV13),
  line("Elijuwon Johnson", "Manufacture/delivery of a controlled substance.", "INDICTMENT", "November 13, 2026", NOV13),
  line("Joshua Martinez", "Aggravated assault with a deadly weapon.", "INDICTMENT", "November 13, 2026", NOV13),
  line("Jessie McCafferty", "Sexual assault.", "INDICTMENT", "November 13, 2026", NOV13),
  line("Kiera Muniz", "Possession of a controlled substance.", "INDICTMENT", "November 13, 2026", NOV13),
  line("Coby Salcido", "Burglary of a habitation. Engaging in organized criminal activity.", "INDICTMENT", "November 13, 2026", NOV13),
  line("Ruetavius Taylor", "Aggravated assault with a deadly weapon. Two counts. Unlawful carrying of a weapon by a felon.", "INDICTMENT", "November 13, 2026", NOV13),
  line("William Yancey", "Engaging in organized criminal activity.", "INDICTMENT", "November 13, 2026", NOV13),

  line("Hernan Salgado Hernandez", "Aggravated assault with a deadly weapon. Two counts. Guilty plea. Four years Texas Department of Corrections.", "DISPOSITION", "November 6, 2026", NOV6),
  line("Brandi Levario", "Possession of a controlled substance. Guilty plea. Five years Texas Department of Corrections.", "DISPOSITION", "November 6, 2026", NOV6),
  line("Chance Marichalar", "Aggravated assault with a deadly weapon. Acquitted by jury.", "DISPOSITION", "November 6, 2026", NOV6),
  line("Brandon Mondragon", "Possession of child pornography. Guilty plea. 18 years Texas Department of Corrections.", "DISPOSITION", "November 6, 2026", NOV6),
  line("Albaro Porras", "Aggravated sexual assault of a child. Guilty plea. 20 years Texas Department of Corrections.", "DISPOSITION", "November 6, 2026", NOV6),

  line("Connor Bond", "Aggravated assault with a deadly weapon. Two counts. Guilty plea. Three years deferred adjudication. 180 hours community service.", "DISPOSITION", "October 30, 2026", OCT30),
  line("Tammy Lee-James", "Aggravated assault with a deadly weapon. Guilty plea. Three years probation. 180 hours community service.", "DISPOSITION", "October 30, 2026", OCT30),
  line("Randy McCoy", "Online solicitation of a minor. Jury conviction. 15 years Texas Department of Corrections.", "DISPOSITION", "October 30, 2026", OCT30),
  line("Luis Torres", "Aggravated assault with a deadly weapon. Two counts. Dismissed. Unable to locate victim.", "DISPOSITION", "October 30, 2026", OCT30),
  line("Gabriel Tovar", "Assault of a peace officer. Guilty plea. Four years Texas Department of Corrections.", "DISPOSITION", "October 30, 2026", OCT30),
  line("Andrew Trejo", "Manufacture/delivery of a controlled substance. Racing on highway causing bodily injury. Guilty plea. 10 years probation. 600 hours community service.", "DISPOSITION", "October 30, 2026", OCT30),
  line("Ananius Williams", "Aggravated assault with a deadly weapon. Dismissed. Defendant is in federal prison.", "DISPOSITION", "October 30, 2026", OCT30),
];

export function isQuarantined(detail: string) {
  return SEX.test(detail);
}
