import type { ExpertiseGroup } from "@/lib/types";

export const expertise: ExpertiseGroup[] = [
  {
    id: "sap",
    label: "SAP consulting",
    experience:
      "Production planning, quality, and plant maintenance: material planning, production orders, bills of materials, routing, and work centres. The consulting work covers PP, QM, and PM in support of manufacturing operations.",
    listed:
      "Profile-listed technologies, not engagements I led end to end: MM, S/4HANA, and PP/DS.",
    training: "SAP PP Level 1 and Level 2, and the Ocean SAP PP Level 1 course.",
    related: [
      { href: "/work/optimus", label: "Optimus" },
      { href: "/work/vistara", label: "Vistara" },
    ],
  },
  {
    id: "supply",
    label: "Supply chain",
    experience:
      "Forecasting, inventory, supplier coordination, logistics, procurement support, and planning in an ERP. At Aequs this was the work of keeping aerostructure components available for assembly.",
    related: [{ href: "/work/aequs", label: "Aequs" }],
  },
  {
    id: "engineering",
    label: "Engineering",
    experience:
      "Mechanical engineering training in product design, analysis, and automation. Tools used across that work include AutoCAD, CATIA, SolidWorks, ANSYS, HyperMesh, and MATLAB, including finite element analysis.",
    training: "OptiStruct examinations in size, free-size, and topography optimisation.",
    related: [{ href: "/projects", label: "Engineering archive" }],
  },
  {
    id: "technology",
    label: "Technology and training",
    experience:
      "Excel, Java, C, and HTML, plus Arduino. Excel and C are also recorded as separate LinkedIn assessments.",
    training: "ADAPT courses in Java Full Stack, data engineering, Agile, and generative AI.",
    related: [{ href: "/#certifications", label: "Learning" }],
  },
];
