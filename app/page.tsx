import { About } from "@/components/about";
import { Certifications } from "@/components/certifications";
import { EarlierWork } from "@/components/earlier-work";
import { Expertise } from "@/components/expertise";
import { Hero } from "@/components/hero";
import { Journey } from "@/components/journey";
import { ProcessExplorer } from "@/components/process-explorer";
import { Reveal } from "@/components/reveal";
import { SelectedWork } from "@/components/selected-work";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <SelectedWork />
      <Reveal>
        <ProcessExplorer />
      </Reveal>
      <Reveal>
        <Expertise />
      </Reveal>
      <Reveal>
        <Journey />
      </Reveal>
      <Reveal>
        <EarlierWork />
      </Reveal>
      <Reveal>
        <About />
      </Reveal>
      <Reveal>
        <Certifications />
      </Reveal>
    </main>
  );
}
