import { About } from "@/components/about";
import { Certifications } from "@/components/certifications";
import { EarlierWork } from "@/components/earlier-work";
import { Expertise } from "@/components/expertise";
import { Hero } from "@/components/hero";
import { Journey } from "@/components/journey";
import { ProcessExplorer } from "@/components/process-explorer";
import { SelectedWork } from "@/components/selected-work";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <SelectedWork />
      <ProcessExplorer />
      <Expertise />
      <Journey />
      <EarlierWork />
      <About />
      <Certifications />
    </main>
  );
}
