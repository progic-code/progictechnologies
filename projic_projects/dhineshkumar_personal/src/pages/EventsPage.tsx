import { useState } from "react";
import { Calendar, CheckCircle2, Clock, MapPin } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { MotionReveal } from "@/components/MotionReveal";
import { useSiteData } from "@/components/SiteProvider";

export default function EventsPage() {
  const { events } = useSiteData();
  const [tab, setTab] = useState<"upcoming" | "completed" | "all">("upcoming");

  const filtered =
    tab === "all" ? events : events.filter((e) => e.status === tab);

  return (
    <div>
      <PageHeader
        eyebrow="Schedule & Outreach"
        title="Events & Jan Sunwai"
        subtitle="Stay updated on upcoming public grievance hearings, organizational meets, youth forums, and past community drives."
      />

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="inline-flex rounded-sm border border-sand bg-white p-1 shadow-xs">
          {(["upcoming", "completed", "all"] as const).map((key) => {
            const active = tab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`rounded-sm px-5 py-2 text-xs font-semibold capitalize transition-all ${
                  active ? "bg-saffron text-white shadow-sm" : "text-ink/75 hover:text-ink"
                }`}
              >
                {key}
              </button>
            );
          })}
        </div>

        <div className="mt-10 space-y-5">
          {filtered.length === 0 ? (
            <div className="surface-card rounded-md p-12 text-center text-sm text-slate-muted">
              No {tab} events listed right now. Add events from the Admin Panel.
            </div>
          ) : (
            filtered.map((event, idx) => (
              <MotionReveal key={event.id} delay={idx * 0.05}>
                <article className="surface-card flex flex-col gap-6 rounded-md p-6 sm:flex-row sm:items-center sm:p-7">
                  {/* Date Tile */}
                  <div className="flex shrink-0 flex-row items-center gap-3 rounded-sm border border-saffron/20 bg-saffron-soft/75 px-5 py-4 text-center sm:w-32 sm:flex-col sm:gap-1">
                    <Calendar className="h-5 w-5 text-saffron-deep" />
                    <span className="text-sm font-bold text-ink">{event.date}</span>
                    <span className="text-[11px] font-medium text-saffron-deep">
                      {event.category}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-sm px-3 py-1 text-[11px] font-semibold ${
                          event.status === "upcoming"
                            ? "bg-bjp-green-soft text-bjp-green-deep"
                            : "bg-ivory-warm text-slate-muted"
                        }`}
                      >
                        {event.status === "completed" ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : (
                          <Clock className="h-3 w-3" />
                        )}
                        {event.status === "upcoming" ? "Upcoming" : "Completed"}
                      </span>
                    </div>
                    <h2 className="mt-2.5 font-display text-2xl font-bold text-ink">
                      {event.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                      {event.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-4 text-xs font-medium text-ink/80">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-saffron" />
                        {event.time}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-bjp-green" />
                        {event.location}
                      </span>
                    </div>
                  </div>
                </article>
              </MotionReveal>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
