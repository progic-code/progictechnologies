import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, MapPin, Star, X } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { MotionReveal } from "@/components/MotionReveal";
import { useSiteData } from "@/components/SiteProvider";
import { MEDIA_CATEGORIES, type MediaItem } from "@/lib/types";

export default function HighlightsPage() {
  const { mediaItems } = useSiteData();
  const [category, setCategory] = useState<string>("All");
  const [activeItem, setActiveItem] = useState<MediaItem | null>(null);

  const highlights = mediaItems.filter(
    (item) => item.kind === "highlight" || item.kind === "both"
  );
  const filtered =
    category === "All"
      ? highlights
      : highlights.filter((item) => item.category === category);

  return (
    <div>
      <PageHeader
        eyebrow="Key Milestones"
        title="Highlights & Achievements"
        subtitle="Curated meetings with senior leadership, public outreach programs, and milestone initiatives — updated regularly from the Admin Panel."
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {["All", ...MEDIA_CATEGORIES].map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-sm px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? "bg-saffron text-white shadow-sm"
                    : "border border-sand bg-white text-ink/75 hover:border-saffron hover:text-saffron-deep"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Highlights Grid */}
        {filtered.length === 0 ? (
          <div className="surface-card mt-10 rounded-md p-12 text-center text-sm text-slate-muted">
            No highlights found for this category yet. Upload one from the Admin Panel.
          </div>
        ) : (
          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => (
              <MotionReveal key={item.id} delay={idx * 0.05}>
                <article
                  onClick={() => setActiveItem(item)}
                  className="surface-card group flex h-full cursor-pointer flex-col overflow-hidden rounded-md transition-all hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-ivory-warm">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                     />
                    <div className="absolute left-4 top-4 flex items-center gap-2">
                      <span className="rounded-sm bg-white/95 px-3 py-1 text-xs font-semibold text-saffron-deep">
                        {item.category}
                      </span>
                      {item.featured && (
                        <span className="inline-flex items-center gap-1 rounded-sm bg-bjp-green px-2.5 py-1 text-[11px] font-semibold text-white">
                          <Star className="h-3 w-3 fill-current" /> Featured
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-muted">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-saffron" />
                        {item.date || "Recent"}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-bjp-green" />
                        {item.location || "Field"}
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-xl font-bold text-ink">
                      {item.title}
                    </h2>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-muted">
                      {item.description}
                    </p>
                    <span className="mt-auto pt-5 text-xs font-semibold uppercase tracking-wider text-saffron-deep">
                      Read full description →
                    </span>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        )}
      </section>

      {/* Detail Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-md bg-ivory shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Close modal"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-sm bg-white/90 text-ink shadow-md hover:bg-white"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="relative aspect-[16/9] w-full bg-ivory-warm">
                <img
                  src={activeItem.imageUrl}
                  alt={activeItem.title}
                  className="h-full w-full object-cover"
                 />
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                  <span className="rounded-sm bg-saffron-soft px-3 py-1 text-saffron-deep">
                    {activeItem.category}
                  </span>
                  <span className="text-slate-muted">{activeItem.date}</span>
                  <span className="text-slate-muted">• {activeItem.location}</span>
                </div>
                <h2 className="mt-4 font-display text-2xl font-bold text-ink sm:text-3xl">
                  {activeItem.title}
                </h2>
                <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-muted sm:text-base">
                  {activeItem.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
