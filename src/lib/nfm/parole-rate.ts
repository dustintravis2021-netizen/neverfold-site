/** Texas Board of Pardons and Paroles, Parole Guidelines Annual Report FY 2025 (published January 2026). Guideline-scored cases only. */

export const PAROLE_FY = {
  year: "FY 2025",
  source: "https://www.tdcj.texas.gov/bpp/publications/PG_AR_2025.pdf",
  sourceLabel: "Parole Guidelines Annual Report FY 2025",
  considered: 68694,
  approved: 27473,
  rate: "39.99%",
  note: "Total parole considerations that year were 68,697. Three MRIS cases were approved without a guidelines score and are not in this table.",
  levels: [
    { level: 1, considered: 146, approved: 12, rate: "8.22%", band: "0%–20%" },
    { level: 2, considered: 5224, approved: 1245, rate: "23.83%", band: "15%–35%" },
    { level: 3, considered: 12662, approved: 3570, rate: "28.19%", band: "25%–40%" },
    { level: 4, considered: 17033, approved: 5835, rate: "34.26%", band: "30%–45%" },
    { level: 5, considered: 14954, approved: 6082, rate: "40.67%", band: "35%–50%" },
    { level: 6, considered: 15590, approved: 8317, rate: "53.35%", band: "45%–70%" },
    { level: 7, considered: 3085, approved: 2412, rate: "78.18%", band: "65%–100%" },
  ],
};
