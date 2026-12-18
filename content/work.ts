import type { WorkSlug, WorkStudy } from "@/lib/types";

export const studies: WorkStudy[] = [
  {
    slug: "optimus",
    number: "01",
    title: "Optimus",
    summary:
      "Supporting aluminium production planning through MRP checks and accurate master data.",
    role: "SAP Consultant",
    employer: "Capgemini",
    meta: "SAP Consultant · Capgemini",
    industry: "Aluminium manufacturing",
    image: "/images/optimus.jpg",
    imageAlt:
      "Illustrative close view of a silver aluminium coil. Not a photograph of a client site.",
    width: 2400,
    height: 1200,
    objectPosition: "32% 58%",
    layout: "feature",
    context:
      "Aluminium production depends on a plan that can see material, capacity, and the master data those checks use. My work supported that planning in SAP PP, and the quality and plant-maintenance steps where they changed the order.",
    challenge:
      "An MRP exception can come from stock, a bill of materials, a routing, or master data that no longer matches the plant. The task was to help trace the exception, and to support incidents within the agreed service levels.",
    contributions: [
      "Reviewed MRP exceptions and the master data behind them for aluminium production planning.",
      "Followed a material exception from the planning signal to the bill of materials, routing, and work centre it depends on.",
      "Supported incident resolution within the service levels agreed for the engagement.",
      "Tested enhancements before they were passed back to the manufacturing process.",
      "Worked through capacity and detailed-scheduling questions where they changed what a planner could release.",
    ],
    diagram: [
      { label: "Exception", accent: true },
      { label: "Master data" },
      { label: "BOM and routing" },
      { label: "Capacity" },
      { label: "Planner check" },
    ],
    tools: ["SAP PP", "SAP QM", "SAP PM", "MRP", "Master data"],
    outcomes: [
      "A material exception could be followed back to the master data, the bill of materials, the routing, or the capacity limit the planner had to check.",
      "Enhancements were tested before a change returned to the manufacturing process.",
    ],
    next: "vistara",
  },
  {
    slug: "vistara",
    number: "02",
    title: "Vistara",
    summary: "Connecting production orders and quality checks in food packaging.",
    role: "SAP Consultant",
    employer: "Capgemini",
    meta: "SAP Consultant · Capgemini",
    industry: "Food packaging",
    image: "/images/vistara.jpg",
    imageAlt:
      "Illustrative close view of warm paper. Not a photograph of a client site.",
    width: 1600,
    height: 1000,
    objectPosition: "center center",
    layout: "pair",
    context:
      "The packaging range covers paper cups, tubs, lids, and containers. Each one needs a production version, a routing, and a work centre before an order can run.",
    challenge:
      "The production order and the quality check have to refer to the same version of the product. A change in the routing or the work centre has to stay visible to the people planning the run and the people inspecting it.",
    contributions: [
      "Supported production versions, routings, and work centres for paper cups, tubs, lids, and containers.",
      "Supported MRP runs that read those versions.",
      "Supported the PP and QM connection at the inspection checkpoint.",
    ],
    diagram: [
      { label: "Production version" },
      { label: "Routing" },
      { label: "Work centre" },
      { label: "MRP" },
      { label: "Inspection", accent: true },
    ],
    tools: ["SAP PP", "SAP QM", "MRP", "Production versions", "Routings", "Work centres"],
    outcomes: [
      "The inspection checkpoint stayed tied to the production version, routing, and work centre used to plan the order.",
    ],
    next: "aequs",
  },
  {
    slug: "aequs",
    number: "03",
    title: "Aequs",
    summary: "Planning materials for aircraft structural assemblies.",
    role: "Supply Chain Analyst",
    employer: "Aequs",
    meta: "Supply Chain Analyst · Aequs",
    industry: "Aerospace structures",
    image: "/images/aequs.jpg",
    imageAlt:
      "Illustrative photograph of steel process equipment in graphite and blue. Not a photograph of a client site.",
    width: 1600,
    height: 1000,
    objectPosition: "42% center",
    layout: "pair",
    context:
      "Aerostructure components have to be available for assembly. That takes a forecast, a view of stock, and a path from a shortage to a purchase order and a delivery.",
    challenge:
      "A part can be late because the forecast moved, the stock record was wrong, or a supplier date slipped. Planning had to show which of those it was, early enough for procurement and the warehouse to act.",
    contributions: [
      "Reviewed demand forecasts against stock for aerostructure components.",
      "Recommended a reorder when the available quantity would not cover the assembly need.",
      "Tracked purchase orders through to delivery.",
      "Coordinated with suppliers, engineering, quality, and the warehouse so the part, the revision, and the receiving plan matched.",
      "Kept the planning record in the ERP system and in Excel.",
    ],
    diagram: [
      { label: "Forecast" },
      { label: "Inventory", accent: true },
      { label: "Reorder" },
      { label: "Purchase order" },
      { label: "Delivery" },
    ],
    tools: ["ERP", "Excel"],
    outcomes: [
      "A component could be followed from the forecast to stock, a reorder, the purchase order, and delivery.",
      "Supplier, engineering, quality, and warehouse questions used the same planning record.",
    ],
    next: "optimus",
  },
];

export function getStudy(slug: string) {
  return studies.find((study) => study.slug === slug);
}

export function studyPath(slug: WorkSlug) {
  return `/work/${slug}`;
}
