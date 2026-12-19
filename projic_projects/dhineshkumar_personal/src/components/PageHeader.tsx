import { LotusWatermark } from "./LotusWatermark";
import { MotionReveal } from "./MotionReveal";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export function PageHeader({ eyebrow, title, subtitle }: PageHeaderProps) {
  return (
    <section className="hero-mesh relative overflow-hidden border-b border-white/70 py-16 sm:py-20">
      <div className="editorial-grid-bg pointer-events-none absolute inset-0 opacity-45" />
      <div className="pointer-events-none absolute -right-20 -top-20 opacity-75">
        <LotusWatermark className="h-64 w-64 text-saffron/20" animate />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-saffron-deep">
            <span className="h-1.5 w-1.5 rounded-full bg-bjp-green" />
            {eyebrow}
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-muted sm:text-lg">
            {subtitle}
          </p>
        </MotionReveal>
      </div>
    </section>
  );
}
