import { useState } from "react";
import { Calendar, ExternalLink, Mic, Newspaper, FileText, Video } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { MotionReveal } from "@/components/MotionReveal";
import { useSiteData } from "@/components/SiteProvider";

const TYPES = ["All", "News", "Interview", "Speech", "Press Release"] as const;

function typeIcon(type: string) {
  switch (type) {
    case "Interview":
      return Video;
    case "Speech":
      return Mic;
    case "Press Release":
      return FileText;
    default:
      return Newspaper;
  }
}

export default function MediaPage() {
  const { pressItems } = useSiteData();
  const [filter, setFilter] = useState<string>("All");

  const filtered =
    filter === "All"
      ? pressItems
      : pressItems.filter((item) => item.type === filter);

  return (
    <div>
      <PageHeader
        eyebrow="Media Presence"
        title="Press & Media Coverage"
        subtitle="Newspaper features, broadcast interviews, keynote speeches, and official press statements documenting public outreach and organizational work."
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2">
          {TYPES.map((type) => {
            const active = filter === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setFilter(type)}
                className={`rounded-sm px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? "bg-saffron text-white shadow-sm"
                    : "border border-sand bg-white text-ink/75 hover:border-saffron hover:text-saffron-deep"
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filtered.map((item, idx) => {
            const Icon = typeIcon(item.type);
            return (
              <MotionReveal key={item.id} delay={idx * 0.05}>
                <article className="surface-card flex h-full flex-col overflow-hidden rounded-md transition-all hover:-translate-y-0.5 hover:shadow-lg sm:flex-row">
                  {item.imageUrl && (
                    <div className="relative aspect-[16/10] shrink-0 bg-ivory-warm sm:aspect-auto sm:w-44">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="h-full w-full object-cover"
                       />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-sm bg-saffron-soft px-3 py-1 text-[11px] font-semibold text-saffron-deep">
                        <Icon className="h-3.5 w-3.5" />
                        {item.type}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-slate-muted">
                        <Calendar className="h-3.5 w-3.5 text-bjp-green" />
                        {item.date}
                      </span>
                    </div>
                    <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-bjp-green-deep">
                      {item.outlet}
                    </p>
                    <h2 className="mt-1 font-display text-xl font-bold text-ink">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                      {item.summary}
                    </p>
                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-semibold uppercase tracking-wider text-saffron-deep hover:text-saffron"
                      >
                        Open Coverage <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
