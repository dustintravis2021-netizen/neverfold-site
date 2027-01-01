import type { MissionId } from "./catalog";

// Preparation prompts only: no new deadlines, eligibility rules or legal conclusions.
export const PREPARATION: Record<MissionId, { intro: string; items: readonly string[] }> = {
  dwi: {
    intro: "Start with the notice, not your memory of the date.",
    items: [
      "Find the license or hearing notice you received.",
      "Locate the dates printed on the notice.",
      "Write down questions to check with a lawyer or the issuing agency.",
    ],
  },
  criminal: {
    intro: "Put the booking papers and bond information side by side.",
    items: [
      "Gather the booking or charging papers available to you.",
      "Find the bond paperwork and any court-setting notices.",
      "List missing documents and questions for counsel.",
    ],
  },
  family: {
    intro: "Keep the notices, contacts and your questions together.",
    items: [
      "Gather the notices or court orders you have received.",
      "Locate the hearing dates and agency or court contact details.",
      "Write down what you need clarified by a lawyer.",
    ],
  },
  debt: {
    intro: "Find the court and the service information on the actual papers.",
    items: [
      "Gather the citation and any attached lawsuit papers.",
      "Locate the court name and record when you received the papers.",
      "List unfamiliar claims and questions about the citation's instructions.",
    ],
  },
  eviction: {
    intro: "Start by identifying which paper you are looking at.",
    items: [
      "Gather the notice, citation or judgment you have received.",
      "Locate the court name and any dates written on the papers.",
      "List questions to ask promptly about your particular notice or judgment.",
    ],
  },
  seized: {
    intro: "Keep the receipt and any court papers in the same folder.",
    items: [
      "Find the property receipt or seizure paperwork.",
      "Gather any citation and locate the service and seizure dates.",
      "List missing records and questions for a lawyer.",
    ],
  },
  probate: {
    intro: "Take an inventory before trying to make every decision.",
    items: [
      "List the estate-related papers already available to you.",
      "Locate any will and existing court correspondence, if available.",
      "Write down questions about the papers before signing anything.",
    ],
  },
};

export function preparationText(
  title: string,
  items: readonly string[],
  checked: readonly boolean[],
) {
  return [
    "NEVER FOLD MEDIA / YOUR PREPARATION CARD",
    title,
    "",
    ...items.map((item, index) => `${checked[index] ? "[x]" : "[ ]"} ${item}`),
    "",
    "This is a preparation checklist, not a filing, deadline confirmation or legal advice.",
    "Checking every item does not mean your case is ready. Check your original papers with a qualified professional.",
  ].join("\n");
}
