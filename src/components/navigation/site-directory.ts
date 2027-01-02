export type DirectoryLink = { label: string; value: string };
export type DirectoryGroup = {
  id: string;
  label: string;
  description: string;
  children: DirectoryLink[];
};

/** Shared by the header and homepage: one inventory, no competing destinations. */
export const SITE_DIRECTORY: DirectoryGroup[] = [
  {
    id: "parole",
    label: "Parole & prison",
    description: "Eligibility, vote letters and packet preparation.",
    children: [
      { label: "Parole calculator", value: "/tools?tool=parole" },
      { label: "FI / set-off clock", value: "/tools?tool=setoff" },
      { label: "Parole packet maker", value: "/parole.html#packet" },
      { label: "Prison & appeals", value: "/inside" },
    ],
  },
  {
    id: "deadlines",
    label: "Dates & deadlines",
    description: "Start with the date on your actual paperwork.",
    children: [
      { label: "Jail days counter", value: "/jaildays" },
      { label: "DWI / ALR clock", value: "/tools?tool=alr15" },
      { label: "Bond release clock", value: "/tools?tool=art17151" },
      { label: "Civil answer date", value: "/tools?tool=trcp99b" },
      { label: "Eviction appeal", value: "/tools?tool=evict5" },
      { label: "Probate date flag", value: "/tools?tool=probate30" },
      { label: "PIA request clock", value: "/tools?tool=pia10" },
    ],
  },
  {
    id: "money",
    label: "Charges & costs",
    description: "Cost estimates, charge rules and plea comparisons.",
    children: [
      { label: "Charge-cost estimate", value: "/cost" },
      { label: "Bond cost", value: "/tools?tool=bond-cost" },
      { label: "Charge enhancements", value: "/tools?tool=enhancement" },
      { label: "Limitations", value: "/tools?tool=sol" },
      { label: "Plea offer board", value: "/plea" },
    ],
  },
  {
    id: "records",
    label: "Records & evidence",
    description: "Public records, case references and preservation.",
    children: [
      { label: "Public records", value: "/records" },
      { label: "Name timeline", value: "/name" },
      { label: "Courthouse directory", value: "/intel" },
      { label: "Bodycam preservation", value: "/bodycam" },
      { label: "Seized property", value: "/seized" },
      { label: "Public-records letter", value: "/tools?tool=pia-letter" },
    ],
  },
  {
    id: "casework",
    label: "Casework & court",
    description: "Keep the documents and prepare your next step.",
    children: [
      { label: "Case worksheet", value: "/portal" },
      { label: "Case locker", value: "/tools?tool=case-locker" },
      { label: "Blank filings", value: "/tools?tool=templates" },
      { label: "Courtroom preparation", value: "/tools?tool=etiquette" },
      { label: "Court folder checklist", value: "/tools?tool=checklist" },
      { label: "Police-stop rights", value: "/tools?tool=rights-card" },
      { label: "All case desks", value: "/desks" },
    ],
  },
  {
    id: "family",
    label: "Family & books",
    description: "Family-court help, manuals and your account.",
    children: [
      { label: "Family court support", value: "/family" },
      { label: "First-knock checklist", value: "/tools?tool=family-knock" },
      { label: "Books & manuals", value: "/store" },
      { label: "All free tools", value: "/tools?tool=rights-card" },
      { label: "Your account", value: "/login" },
      { label: "Homepage", value: "/" },
    ],
  },
];
