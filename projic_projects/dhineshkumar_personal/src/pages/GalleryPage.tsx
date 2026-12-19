import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { useSiteData } from "@/components/SiteProvider";
import { MEDIA_CATEGORIES } from "@/lib/types";
import { trackEvent } from "@/components/GoogleAnalytics";

export default function GalleryPage() {
  const { mediaItems } = useSiteData();
  const [category, setCategory] = useState<string>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const galleryItems = mediaItems.filter(
    (item) => item.kind === "gallery" || item.kind === "both"
  );
  const filtered =
    category === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === category);

  useEffect(() => {
    if (selectedIndex === null) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, filtered.length]);

  const currentItem =
    selectedIndex !== null && filtered[selectedIndex] ? filtered[selectedIndex] : null;

  return (
    <div>
      <PageHeader
        eyebrow="Visual Archive"
        title="Photo Gallery"
        subtitle="Browse moments from senior leader meetings, public rallies, community camps, and civic events. Click any photo to view full details."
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
                onClick={() => {
                  setCategory(cat);
                  setSelectedIndex(null);
                }}
                className={`rounded-sm px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? "bg-bjp-green-deep text-white shadow-sm"
                    : "border border-sand bg-white text-ink/75 hover:border-bjp-green hover:text-bjp-green-deep"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="surface-card mt-10 rounded-md p-12 text-center text-sm text-slate-muted">
            No photos in this category yet. Upload new photos via the Admin Panel.
          </div>
        ) : (
          <motion.div
            layout
            className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((item, idx) => (
              <motion.button
                layout
                type="button"
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                onClick={() => {
                  setSelectedIndex(idx);
                  trackEvent("gallery_photo_open", {
                    title: item.title,
                    category: item.category,
                  });
                }}
                className="surface-card group overflow-hidden rounded-md text-left transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-ivory-warm">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                   />
                  <span className="absolute left-3.5 top-3.5 rounded-sm bg-white/90 px-3 py-1 text-[11px] font-semibold text-saffron-deep backdrop-blur-sm">
                    {item.category}
                  </span>
                </div>
                <div className="p-5">
                  <h2 className="font-display text-lg font-bold text-ink">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-sm text-slate-muted">
                    {item.description}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-muted">
                    {item.date && <span>{item.date}</span>}
                    {item.location && <span>• {item.location}</span>}
                  </div>
                </div>
              </motion.button>
            ))}
          </motion.div>
        )}
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {currentItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close lightbox"
              className="fixed right-5 top-5 z-50 flex h-11 w-11 items-center justify-center rounded-sm bg-white/15 text-white hover:bg-white/25"
            >
              <X className="h-5 w-5" />
            </button>

            {filtered.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedIndex(
                      (selectedIndex - 1 + filtered.length) % filtered.length
                    );
                  }}
                  aria-label="Previous photo"
                  className="fixed left-4 top-1/2 z-50 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-sm bg-white/15 text-white hover:bg-white/25"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedIndex((selectedIndex + 1) % filtered.length);
                  }}
                  aria-label="Next photo"
                  className="fixed right-4 top-1/2 z-50 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-sm bg-white/15 text-white hover:bg-white/25"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            <motion.div
              key={currentItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl overflow-hidden rounded-md bg-ivory shadow-2xl"
            >
              <div className="relative aspect-[16/10] w-full bg-ink">
                <img
                  src={currentItem.imageUrl}
                  alt={currentItem.title}
                  className="h-full w-full object-contain"
                 />
              </div>
              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                  <span className="rounded-sm bg-saffron-soft px-3 py-1 text-saffron-deep">
                    {currentItem.category}
                  </span>
                  {currentItem.date && (
                    <span className="inline-flex items-center gap-1 text-slate-muted">
                      <Calendar className="h-3.5 w-3.5 text-saffron" />
                      {currentItem.date}
                    </span>
                  )}
                  {currentItem.location && (
                    <span className="inline-flex items-center gap-1 text-slate-muted">
                      <MapPin className="h-3.5 w-3.5 text-bjp-green" />
                      {currentItem.location}
                    </span>
                  )}
                </div>
                <h2 className="mt-3 font-display text-2xl font-bold text-ink">
                  {currentItem.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-muted sm:text-base">
                  {currentItem.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
