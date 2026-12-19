import { Link } from "react-router-dom";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Award,
  Calendar,
  Camera,
  CheckCircle2,
  MapPin,
  Newspaper,
  Sparkles,
  Target,
} from "lucide-react";
import { useRef, type MouseEvent } from "react";
import { useSiteData } from "@/components/SiteProvider";
import { LotusWatermark } from "@/components/LotusWatermark";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { MotionReveal } from "@/components/MotionReveal";
import { trackEvent } from "@/components/GoogleAnalytics";

export default function HomePage() {
  const { profile, mediaItems, events, pressItems, initiatives } = useSiteData();
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const watermarkY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 32]);

  // 3D Cursor-Tilt values for Hero Portrait
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 200,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 200,
    damping: 24,
  });

  function handlePortraitMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handlePortraitLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  const featured = mediaItems.filter((item) => item.featured).slice(0, 3);
  const highlightCards =
    featured.length > 0 ? featured : mediaItems.slice(0, 3);
  const marqueeSource =
    mediaItems.length >= 4
      ? mediaItems
      : [...mediaItems, ...mediaItems].slice(0, 6);
  const marqueeRow = [...marqueeSource, ...marqueeSource];
  const upcomingEvents = events.filter((e) => e.status === "upcoming").slice(0, 2);

  return (
    <div className="overflow-x-clip">
      {/* HERO SECTION */}
      <section
        ref={heroRef}
        className="hero-mesh relative overflow-hidden border-b border-white/70 pb-16 pt-10 sm:pb-24 sm:pt-14"
      >
        <div className="editorial-grid-bg pointer-events-none absolute inset-0 opacity-45" />
        <motion.div
          style={{ y: watermarkY }}
          className="pointer-events-none absolute -right-28 top-6 opacity-80"
        >
          <LotusWatermark className="h-[420px] w-[420px] text-saffron/15" animate />
        </motion.div>
        <div className="pointer-events-none absolute -left-24 bottom-0 opacity-50">
          <LotusWatermark className="h-64 w-64 text-bjp-green/15" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-saffron-deep"
            >
              <span className="h-2 w-2 rounded-full bg-bjp-green" />
              {profile.party}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="mt-6 font-display text-5xl font-bold leading-[1.06] tracking-tight text-ink sm:text-6xl lg:text-7xl"
            >
              {profile.name}
              <span className="mt-2 block text-2xl font-medium tracking-normal text-saffron-deep sm:text-3xl">
                {profile.title}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-muted sm:text-lg"
            >
              {profile.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-ink/75"
            >
              <MapPin className="h-4 w-4 text-bjp-green" />
              {profile.constituency}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/highlights"
                onClick={() => trackEvent("hero_cta_click", { target: "highlights" })}
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-saffron to-saffron-deep px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg"
              >
                Explore Highlights
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/gallery"
                className="glass-pill inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-ink transition-all hover:border-saffron/45 hover:text-saffron-deep"
              >
                <Camera className="h-4 w-4 text-saffron" />
                Photo Gallery
              </Link>
            </motion.div>

            {/* Senior Leadership Briefing Strip */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.36 }}
              className="surface-card mt-9 grid grid-cols-2 gap-4 rounded-2xl p-4 sm:grid-cols-3"
            >
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-saffron-deep">
                  Leadership Dossier
                </div>
                <div className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-ink">
                  <CheckCircle2 className="h-3.5 w-3.5 text-bjp-green" />
                  Verified Field Record
                </div>
              </div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-bjp-green-deep">
                  Active Focus
                </div>
                <div className="mt-1 text-xs font-semibold text-ink">
                  Grassroots & Youth Welfare
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-muted">
                  Recent Updates
                </div>
                <div className="mt-1 text-xs font-semibold text-ink">
                  {mediaItems.length} Media · {initiatives.length} Initiatives
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right 3D Cursor-Tilt Portrait Frame */}
          <motion.div
            style={{ y: portraitY, perspective: 1000 }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            onMouseMove={handlePortraitMove}
            onMouseLeave={handlePortraitLeave}
            className="relative mx-auto w-full max-w-md lg:col-span-5"
          >
            <motion.div
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="relative"
            >
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-saffron-bright/35 via-transparent to-bjp-green/28 blur-xl"
              />
              <div className="surface-card relative overflow-hidden rounded-[2rem] p-2.5">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem] bg-ivory-warm">
                  <img
                    src={profile.heroImageUrl}
                    alt={`${profile.name} portrait`}
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/60 via-ink/15 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-white/80">
                        Public Service
                      </p>
                      <p className="font-display text-lg font-semibold">{profile.name}</p>
                    </div>
                    <span className="rounded-full bg-white/25 px-3 py-1 text-[11px] font-semibold backdrop-blur-md">
                      BJP
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Credential Badge */}
              <div
                style={{ transform: "translateZ(26px)" }}
                className="animate-float-slow surface-card absolute -bottom-5 -left-4 hidden items-center gap-3 rounded-2xl px-4 py-3 sm:flex"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-bjp-green-soft text-bjp-green-deep">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-ink">Leadership Portfolio</div>
                  <div className="text-[11px] text-slate-muted">Verified Milestones & Media</div>
                </div>
              </div>

              <div
                style={{ transform: "translateZ(20px)" }}
                className="surface-card absolute -right-3 top-6 hidden items-center gap-2 rounded-full px-3.5 py-2 sm:flex"
              >
                <Sparkles className="h-3.5 w-3.5 text-saffron" />
                <span className="text-xs font-semibold text-ink">Updated via Admin</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ANIMATED IMPACT STATS */}
      <section className="relative z-10 mx-auto -mt-8 max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="surface-card grid grid-cols-2 divide-x divide-y divide-white/70 overflow-hidden rounded-3xl md:grid-cols-4 md:divide-y-0">
            {profile.stats.map((stat, idx) => (
              <div key={stat.label} className="p-6 text-center sm:p-8">
                <div
                  className={`font-display text-3xl font-bold sm:text-4xl ${
                    idx % 2 === 0 ? "text-saffron-deep" : "text-bjp-green-deep"
                  }`}
                >
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-2 text-xs font-medium uppercase tracking-[0.12em] text-slate-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </MotionReveal>
      </section>

      {/* FEATURED HIGHLIGHTS BENTO */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <MotionReveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-saffron-deep">
              Featured Moments
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Key Political Highlights
            </h2>
          </div>
          <Link
            to="/highlights"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-saffron-deep hover:text-saffron"
          >
            View all highlights
            <ArrowRight className="h-4 w-4" />
          </Link>
        </MotionReveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {highlightCards.map((item, idx) => {
            const isHeroCard = idx === 0;
            return (
              <MotionReveal
                key={item.id}
                delay={idx * 0.08}
                className={isHeroCard ? "lg:col-span-7" : "lg:col-span-5"}
              >
                <article className="surface-card group flex h-full flex-col overflow-hidden rounded-3xl transition-all hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative aspect-[16/10] overflow-hidden bg-ivory-warm">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="glass-pill absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold text-saffron-deep">
                      {item.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-muted">
                      <span>{item.date}</span>
                      <span>•</span>
                      <span>{item.location}</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-xl font-bold text-ink sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-muted">
                      {item.description}
                    </p>
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </section>

      {/* LEADERSHIP QUOTE */}
      <section className="relative mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-gradient-to-br from-saffron-soft/75 via-white/55 to-bjp-green-soft/75 px-6 py-14 text-center shadow-[0_20px_50px_-24px_rgba(26,31,44,0.2)] backdrop-blur-2xl sm:px-14">
            <div className="pointer-events-none absolute -left-16 -top-16 opacity-60">
              <LotusWatermark className="h-56 w-56 text-saffron/20" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bjp-green-deep">
              Guiding Vision
            </p>
            <blockquote className="relative mx-auto mt-4 max-w-3xl font-display text-2xl font-medium italic leading-relaxed text-ink sm:text-3xl">
              &ldquo;{profile.quote}&rdquo;
            </blockquote>
            <p className="mt-5 text-sm font-semibold text-saffron-deep">— {profile.name}</p>
          </div>
        </MotionReveal>
      </section>

      {/* DUAL-ROW SMOOTH GALLERY MARQUEE */}
      <section className="pt-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-end sm:px-6 lg:px-8">
          <MotionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bjp-green-deep">
              Photo Archive
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Field & Outreach Stream
            </h2>
          </MotionReveal>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-bjp-green-deep hover:text-bjp-green"
          >
            Open full gallery
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="marquee-group mt-10 space-y-5 overflow-hidden py-2">
          {/* Row 1 */}
          <div className="flex w-max gap-5 animate-marquee">
            {marqueeRow.map((item, idx) => (
              <Link
                key={`r1-${item.id}-${idx}`}
                to="/gallery"
                className="surface-card group relative block h-56 w-80 shrink-0 overflow-hidden rounded-3xl p-2"
              >
                <div className="relative h-full w-full overflow-hidden rounded-2xl">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-saffron-bright">
                      {item.category}
                    </span>
                    <p className="mt-0.5 line-clamp-1 text-sm font-semibold">
                      {item.title}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Row 2 (Reverse) */}
          <div className="flex w-max gap-5 animate-marquee-reverse">
            {[...marqueeRow].reverse().map((item, idx) => (
              <Link
                key={`r2-${item.id}-${idx}`}
                to="/gallery"
                className="surface-card group relative block h-48 w-72 shrink-0 overflow-hidden rounded-3xl p-2"
              >
                <div className="relative h-full w-full overflow-hidden rounded-2xl">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-bjp-green-soft">
                      {item.location || item.date}
                    </span>
                    <p className="mt-0.5 line-clamp-1 text-sm font-semibold">
                      {item.title}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* THREE-COLUMN EXPLORE BAND: PRESS, INITIATIVES, EVENTS */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Press */}
          <MotionReveal>
            <div className="surface-card flex h-full flex-col rounded-3xl p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-saffron-soft text-saffron-deep">
                <Newspaper className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-ink">Press & Media</h3>
              <p className="mt-1.5 text-sm text-slate-muted">
                {pressItems.length} featured news stories, interviews, and statements.
              </p>
              <div className="mt-5 space-y-3 border-t border-white/70 pt-4 text-sm">
                {pressItems.slice(0, 2).map((p) => (
                  <div key={p.id}>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-saffron-deep">
                      {p.outlet}
                    </div>
                    <div className="line-clamp-1 font-medium text-ink">{p.title}</div>
                  </div>
                ))}
              </div>
              <Link
                to="/media"
                className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-saffron-deep hover:text-saffron"
              >
                Explore Press & Media <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </MotionReveal>

          {/* Initiatives */}
          <MotionReveal delay={0.08}>
            <div className="surface-card flex h-full flex-col rounded-3xl p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-bjp-green-soft text-bjp-green-deep">
                <Target className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-ink">Key Initiatives</h3>
              <p className="mt-1.5 text-sm text-slate-muted">
                Ongoing welfare, healthcare, youth, and civic development programs.
              </p>
              <div className="mt-5 space-y-3 border-t border-white/70 pt-4 text-sm">
                {initiatives.slice(0, 2).map((init) => (
                  <div key={init.id}>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-bjp-green-deep">
                      {init.impactMetric}
                    </div>
                    <div className="line-clamp-1 font-medium text-ink">{init.title}</div>
                  </div>
                ))}
              </div>
              <Link
                to="/initiatives"
                className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-bjp-green-deep hover:text-bjp-green"
              >
                View Initiatives <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </MotionReveal>

          {/* Events */}
          <MotionReveal delay={0.14}>
            <div className="surface-card flex h-full flex-col rounded-3xl p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-saffron-soft text-saffron-deep">
                <Calendar className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-ink">Upcoming Events</h3>
              <p className="mt-1.5 text-sm text-slate-muted">
                Public gatherings, organizational meets, and weekly Jan Sunwai.
              </p>
              <div className="mt-5 space-y-3 border-t border-white/70 pt-4 text-sm">
                {upcomingEvents.map((ev) => (
                  <div key={ev.id}>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-saffron-deep">
                      {ev.date} · {ev.time}
                    </div>
                    <div className="line-clamp-1 font-medium text-ink">{ev.title}</div>
                  </div>
                ))}
              </div>
              <Link
                to="/events"
                className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-saffron-deep hover:text-saffron"
              >
                See Full Schedule <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-white/20 bg-gradient-to-r from-ink/88 via-[#222938]/85 to-[#1f2c27]/88 p-8 text-white shadow-2xl backdrop-blur-2xl sm:p-12 md:flex-row md:items-center">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-saffron-bright">
                Connect & Collaborate
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
                Reach Out to the Public Office
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                For official invitations, community concerns, media requests, or senior leadership coordination.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-saffron-bright to-saffron px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5"
            >
              Send a Message
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </MotionReveal>
      </section>
    </div>
  );
}
