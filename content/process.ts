import type { ProcessStage } from "@/lib/types";

export const illustrativeOrder = {
  id: "CU-1000",
  product: "Paper cups",
  quantity: "1,000",
  line: "CU-1000 · Paper cups · 1,000",
  disclaimer: "Illustrative order for 1,000 paper cups. Not a client record.",
};

export const stages: ProcessStage[] = [
  {
    id: "demand",
    number: "01",
    label: "Demand planning",
    purpose: "A forecast is the first signal that material will be needed.",
    sap: "Demand becomes the independent requirement that a later MRP run reads. No stock has been compared yet.",
    orderNote:
      "The forecast asks for 1,000 paper cups. The shortage is not visible until stock is checked.",
    related: [{ href: "/work/aequs", label: "Aequs" }],
  },
  {
    id: "mrp",
    number: "02",
    label: "Material requirements planning",
    purpose: "MRP compares what is required with stock and with quantity already on order.",
    sap: "The run reads the material master, stock, and existing supply, then raises a shortage where the balance is not enough.",
    orderNote:
      "Cup blanks are short by 400. Lids cover the full 1,000. The shortage passes into the production order.",
    related: [
      { href: "/work/aequs", label: "Aequs" },
      { href: "/work/optimus", label: "Optimus" },
    ],
  },
  {
    id: "order",
    number: "03",
    label: "Production order",
    purpose: "The order fixes a quantity, a bill of materials, a routing, and the work centres.",
    sap: "The bill of materials says which components are issued. The routing and work centres say where the cups are formed.",
    orderNote:
      "The order is opened for 1,000. Cup blanks on hand cover 600, so the balance waits on material.",
    related: [
      { href: "/work/optimus", label: "Optimus" },
      { href: "/work/vistara", label: "Vistara" },
    ],
  },
  {
    id: "manufacturing",
    number: "04",
    label: "Manufacturing",
    purpose: "Capacity decides whether the covered quantity can be scheduled.",
    sap: "Work-centre capacity and the routing times limit how much of the available material can run.",
    orderNote:
      "The 600 covered cups fit the open capacity. The remaining 400 stay unscheduled until the blanks arrive.",
    related: [{ href: "/work/optimus", label: "Optimus" }],
  },
  {
    id: "inspection",
    number: "05",
    label: "Quality inspection",
    purpose: "An inspection plan tells the line which checks to make before anything is received.",
    sap: "Quality management holds the inspection against the production order. Only a recorded result can release quantity.",
    orderNote:
      "The cups that were produced are checked. Rejected pieces do not move on. This example does not invent a pass rate.",
    related: [{ href: "/work/vistara", label: "Vistara" }],
  },
  {
    id: "receipt",
    number: "06",
    label: "Goods receipt",
    purpose: "Accepted quantity is posted to stock. The open shortage stays until the balance is made and accepted.",
    sap: "The goods receipt writes the accepted quantity back to stock and closes that portion of the order.",
    orderNote:
      "Only accepted cups enter stock. The shortage of cup blanks is still open.",
    related: [],
  },
];
