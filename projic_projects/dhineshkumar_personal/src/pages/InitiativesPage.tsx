import { CheckCircle2, Clock, Sparkles, TrendingUp } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { MotionReveal } from "@/components/MotionReveal";
import { useSiteData } from "@/components/SiteProvider";

function statusStyle(status: string) {
  switch (status) {
    case "Completed":
      return {
        bg: "bg-bjp-green-soft text-bjp-green-deep",
        icon: CheckCircle2,
      };
    case "Planned":
      return {
        bg: "bg-ivory-warm text-ink",
        icon: Clock,
      };
    default:
      return {
        bg: "bg-saffron-soft text-saffron-deep",
        icon: Sparkles,
      };
  }
}

export default function InitiativesPage() {
  const { initiatives } = useSiteData();

  return (
    <div>
      <PageHeader
        eyebrow="Impact & Welfare"
        title="Community Initiatives"
        subtitle="Focused grassroots programs advancing welfare access, preventive healthcare, youth empowerment, and cleaner neighborhoods."
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-7 md:grid-cols-2">
          {initiatives.map((item, idx) => {
            const st = statusStyle(item.status);
            const StatusIcon = st.icon;
            return (
              <MotionReveal key={item.id} delay={idx * 0.06}>
                <article className="surface-card group flex h-full flex-col overflow-hidden rounded-md transition-all hover:-translate-y-1 hover:shadow-xl">
                  {item.imageUrl && (
                    <div className="relative aspect-[16/9] overflow-hidden bg-ivory-warm">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                       />
                      <span
                        className={`absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-sm px-3 py-1 text-xs font-semibold shadow-xs ${st.bg}`}
                      >
                        <StatusIcon className="h-3.5 w-3.5" />
                        {item.status}
                      </span>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-bjp-green-deep">
                      {item.category}
                    </span>
                    <h2 className="mt-2 font-display text-2xl font-bold text-ink">
                      {item.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-muted">
                      {item.summary}
                    </p>
                    <div className="mt-auto pt-6">
                      <div className="inline-flex items-center gap-2 rounded-sm border border-saffron/20 bg-saffron-soft/70 px-4 py-2.5 text-sm font-semibold text-saffron-deep">
                        <TrendingUp className="h-4 w-4" />
                        {item.impactMetric}
                      </div>
                    </div>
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
