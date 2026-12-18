export type WorkSlug = "optimus" | "vistara" | "aequs";

export type DiagramStep = {
  label: string;
  accent?: boolean;
};

export type WorkStudy = {
  slug: WorkSlug;
  number: string;
  title: string;
  summary: string;
  role: string;
  employer: string;
  meta: string;
  industry: string;
  image: string;
  imageAlt: string;
  width: number;
  height: number;
  objectPosition: string;
  layout: "feature" | "pair";
  context: string;
  challenge: string;
  contributions: string[];
  diagram: DiagramStep[];
  tools: string[];
  outcomes: string[];
  next: WorkSlug;
};

export type ProcessStage = {
  id: string;
  number: string;
  label: string;
  purpose: string;
  sap: string;
  orderNote: string;
  related: { href: string; label: string }[];
};

export type ExpertiseGroup = {
  id: string;
  label: string;
  experience: string;
  listed?: string;
  training?: string;
  related: { href: string; label: string }[];
};

export type JourneyEntry = {
  id: string;
  period: string;
  title: string;
  role: string;
  focus: string;
  kind: "experience" | "education";
};

export type ArchiveProject = {
  slug: string;
  title: string;
  dates: string;
  yearLabel: string;
  summary: string;
  category: "ERP" | "Mechanism" | "Structures" | "Automation";
  problem: string;
  principle: string;
  tools?: string[];
};

export type Certification = {
  group: string;
  name: string;
};
