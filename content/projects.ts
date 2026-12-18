import type { ArchiveProject } from "@/lib/types";

export const archiveIntro = "Product design, analysis, and automation.";

export const projectFilters = ["All", "ERP", "Mechanism", "Structures", "Automation"] as const;

export const projects: ArchiveProject[] = [
  {
    slug: "product-tracking",
    title: "Product Tracking and SAP Updation",
    dates: "Mar–Jul 2021",
    yearLabel: "2021",
    summary: "Track product movement through ERP, materials planning, and production flow.",
    category: "ERP",
    problem: "Follow a product as it moves through planning and production, and keep that record current.",
    principle:
      "Each movement is written back to the ERP record, so the next planning step sees the current quantity and place.",
    tools: ["ERP"],
  },
  {
    slug: "braille-embosser",
    title: "Automatic Braille Embosser",
    dates: "Aug 2019–Feb 2020",
    yearLabel: "2019–20",
    summary: "Convert alphanumeric input to Braille and emboss it on sheets.",
    category: "Mechanism",
    problem: "Turn typed characters into a line that can be read by touch.",
    principle: "Each character is mapped to a Braille cell, and that pattern is pressed into the sheet.",
  },
  {
    slug: "water-filter",
    title: "Redesign of Water Filter",
    dates: "Jan–May 2019",
    yearLabel: "2019",
    summary: "Reduce component weight and change the filtration mechanism.",
    category: "Structures",
    problem: "The filter assembly was heavier than it needed to be, and the way it filtered water had to change.",
    principle: "Weight comes out of the components, and the path of the water through the filter is redesigned.",
  },
  {
    slug: "planar-vtol",
    title: "Planar V-TOL",
    dates: "Aug–Dec 2018",
    yearLabel: "2018",
    summary: "Balance planar arms using thrust.",
    category: "Mechanism",
    problem: "A pair of planar arms has to stay level.",
    principle: "Thrust is applied so the arms hold their balance in the plane.",
  },
  {
    slug: "bottle-sorting",
    title: "Automatic Bottle Sorting Machine",
    dates: "Aug–Dec 2017",
    yearLabel: "2017",
    summary: "Sort bottles by cap colour.",
    category: "Automation",
    problem: "Mixed bottles need to be separated without sorting them by hand.",
    principle: "The cap colour decides which path the bottle takes.",
  },
];
