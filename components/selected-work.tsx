import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { studies } from "@/content/work";
import { MediaFrame } from "@/components/media-frame";

export function SelectedWork() {
  const [feature, ...rest] = studies;

  if (!feature) return null;

  return (
    <section id="work" className="work anchor" data-reveal="">
      <div className="container">
        <h2 className="sr-only">Selected work</h2>
        <WorkModule study={feature} priority index={0} />
        <div className="work-grid">
          {rest.map((study, index) => (
            <WorkModule key={study.slug} study={study} index={index + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkModule({
  study,
  priority = false,
  index = 0,
}: {
  study: (typeof studies)[number];
  priority?: boolean;
  index?: number;
}) {
  return (
    <Link
      href={`/work/${study.slug}`}
      className={`work-module work-${study.layout}`}
      style={{ ["--i" as string]: index }}
    >
      <MediaFrame
        src={study.image}
        alt={study.imageAlt}
        width={study.width}
        height={study.height}
        objectPosition={study.objectPosition}
        priority={priority}
      />
      <div className="work-caption">
        <p className="kicker work-kicker">{study.number}</p>
        <p className="work-copy">
          <span className="work-name">{study.title}</span>{" "}
          <span className="work-desc">{study.summary}</span>
        </p>
        <p className="work-meta">
          {study.meta}
          <ArrowRight className="work-arrow" size={16} strokeWidth={1.5} aria-hidden="true" />
        </p>
      </div>
    </Link>
  );
}
