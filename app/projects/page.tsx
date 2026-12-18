import type { Metadata } from "next";
import { ProjectArchive } from "@/components/project-archive";

export const metadata: Metadata = {
  title: "Projects",
  description: "Engineering projects from university: tracking, mechanisms, structures, and automation.",
};

export default function ProjectsPage() {
  return (
    <main>
      <ProjectArchive />
    </main>
  );
}
