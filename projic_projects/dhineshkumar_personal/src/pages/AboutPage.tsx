import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  HeartHandshake,
  ShieldCheck,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { MotionReveal } from "@/components/MotionReveal";
import { useSiteData } from "@/components/SiteProvider";

const PILLARS = [
  {
    icon: Users,
    title: "Grassroots Connect",
    desc: "Direct engagement with families, booth workers, and youth across every ward.",
  },
  {
    icon: HeartHandshake,
    title: "Welfare Delivery",
    desc: "Bridging the gap between government schemes and eligible citizens efficiently.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Service",
    desc: "Accountable public representation grounded in discipline and integrity.",
  },
  {
    icon: Compass,
    title: "Long-Term Vision",
    desc: "Aligned with sustainable regional development and inclusive national progress.",
  },
];

export default function AboutPage() {
  const { profile } = useSiteData();
  const [activeIndex, setActiveIndex] = useState(0);
  const timeline = profile.timeline;
  const activeEntry = timeline[activeIndex] ?? timeline[0];

  return (
    <div>
      <PageHeader
        eyebrow="Profile & Journey"
        title={`About ${profile.name}`}
        subtitle={`${profile.title} · ${profile.party} · ${profile.constituency}`}
      />

      {/* Bio Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <MotionReveal className="lg:col-span-5">
            <div className="surface-card overflow-hidden rounded-[2rem] p-2.5">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem] bg-ivory-warm">
                <img
                  src={profile.heroImageUrl}
                  alt={profile.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.08} className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-saffron-deep">
              Biography
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
              Service Rooted in Dedication
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-muted">
              {profile.fullBio.split("\n\n").map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="surface-card rounded-2xl p-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-saffron-soft text-saffron-deep">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-3 font-semibold text-ink">{pillar.title}</h3>
                    <p className="mt-1 text-sm text-slate-muted">{pillar.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/highlights"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-saffron to-saffron-deep px-6 py-3 text-sm font-semibold text-white shadow-sm"
              >
                View Highlights <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/initiatives"
                className="glass-pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-ink hover:border-bjp-green hover:text-bjp-green-deep"
              >
                Community Initiatives
              </Link>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* Interactive Horizontal Milestone Scrubber */}
      <section className="mx-auto max-w-5xl px-4 pb-12 sm:px-6 lg:px-8">
        <MotionReveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bjp-green-deep">
            Interactive Career Scrubber
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
            Journey & Responsibilities
          </h2>
        </MotionReveal>

        <div className="surface-card mt-10 rounded-[2rem] p-6 sm:p-10">
          {/* Progress Track & Nodes */}
          <div className="relative">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/70">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-saffron-bright via-saffron to-bjp-green"
                animate={{
                  width: `${
                    timeline.length > 1
                      ? (activeIndex / (timeline.length - 1)) * 100
                      : 100
                  }%`,
                }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {timeline.map((entry, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    type="button"
                    key={entry.role + idx}
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-2xl p-3 text-left transition-all ${
                      active
                        ? "bg-saffron text-white shadow-md"
                        : "glass-pill text-ink hover:border-saffron/40"
                    }`}
                  >
                    <div
                      className={`text-[11px] font-semibold uppercase tracking-wider ${
                        active ? "text-white/85" : "text-saffron-deep"
                      }`}
                    >
                      {entry.year}
                    </div>
                    <div className="mt-1 line-clamp-1 text-xs font-bold sm:text-sm">
                      {entry.role}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Milestone Card */}
          {activeEntry && (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="mt-8 rounded-2xl border border-white/80 bg-white/60 p-6 backdrop-blur-md sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full bg-saffron-soft px-3.5 py-1 text-xs font-semibold text-saffron-deep">
                    {activeEntry.year}
                  </span>
                  <span className="text-xs font-semibold text-slate-muted">
                    Milestone {activeIndex + 1} of {timeline.length}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-ink sm:text-3xl">
                  {activeEntry.role}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-muted sm:text-base">
                  {activeEntry.description}
                </p>
              </motion.div>
            </AnimatePresence>
          )}

          {/* Scrubber Controls */}
          <div className="mt-6 flex items-center justify-between">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
              className="glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-ink disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Previous
            </button>
            <button
              type="button"
              disabled={activeIndex >= timeline.length - 1}
              onClick={() => setActiveIndex((i) => Math.min(timeline.length - 1, i + 1))}
              className="glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-ink disabled:opacity-40"
            >
              Next <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
