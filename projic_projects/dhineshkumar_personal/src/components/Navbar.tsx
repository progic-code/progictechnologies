import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { useSiteData } from "./SiteProvider";

const PRIMARY_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/highlights", label: "Highlights" },
  { href: "/gallery", label: "Gallery" },
];

const MORE_LINKS = [
  { href: "/media", label: "Press & Media", desc: "News, interviews & speeches" },
  { href: "/initiatives", label: "Initiatives", desc: "Community & welfare programs" },
  { href: "/events", label: "Events", desc: "Upcoming meets & Jan Sunwai" },
];

const ALL_PAGES = [
  ...PRIMARY_LINKS,
  ...MORE_LINKS.map(({ href, label }) => ({ href, label })),
  { href: "/contact", label: "Contact Public Office" },
];

export function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { mediaItems, events, pressItems, initiatives } = useSiteData();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const isAdminRoute = pathname.startsWith("/admin");

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    }
    function handleShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (event.key === "Escape") {
        setSearchOpen(false);
        setMoreOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleShortcut);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleShortcut);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 40);
    } else {
      setQuery("");
    }
  }, [searchOpen]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pageMatches = ALL_PAGES.filter((p) =>
      !q ? true : p.label.toLowerCase().includes(q)
    ).map((p) => ({ title: p.label, kind: "Page", href: p.href }));

    if (!q) return pageMatches.slice(0, 6);

    const mediaMatches = mediaItems
      .filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.category.toLowerCase().includes(q) ||
          m.description.toLowerCase().includes(q)
      )
      .slice(0, 4)
      .map((m) => ({
        title: m.title,
        kind: m.category,
        href: m.kind === "highlight" ? "/highlights" : "/gallery",
      }));

    const eventMatches = events
      .filter((e) => e.title.toLowerCase().includes(q))
      .slice(0, 3)
      .map((e) => ({ title: e.title, kind: "Event", href: "/events" }));

    const pressMatches = pressItems
      .filter((p) => p.title.toLowerCase().includes(q) || p.outlet.toLowerCase().includes(q))
      .slice(0, 3)
      .map((p) => ({ title: p.title, kind: "Press", href: "/media" }));

    const initMatches = initiatives
      .filter((i) => i.title.toLowerCase().includes(q))
      .slice(0, 3)
      .map((i) => ({ title: i.title, kind: "Initiative", href: "/initiatives" }));

    return [...pageMatches, ...mediaMatches, ...eventMatches, ...pressMatches, ...initMatches].slice(
      0,
      8
    );
  }, [query, mediaItems, events, pressItems, initiatives]);

  if (isAdminRoute) return null;

  const isMoreActive = MORE_LINKS.some((l) => pathname === l.href);

  return (
    <>
      <header className="sticky top-3 z-40 px-3 sm:px-6">
        <div className="surface-card mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full px-3.5 sm:px-5">
          {/* Brand */}
          <Link to="/" className="group flex items-center gap-2.5 pl-1">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-saffron-bright via-saffron to-saffron-deep text-white shadow-sm ring-2 ring-saffron/20 transition-transform group-hover:scale-105">
              <span className="font-display text-base font-bold tracking-tight">D</span>
              <span
                aria-hidden="true"
                className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-bjp-green"
              />
            </div>
            <div className="leading-tight">
              <div className="font-display text-base font-bold tracking-tight text-ink sm:text-lg">
                Dineshkumar
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-saffron-deep">
                Portfolio · BJP
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-0.5 md:flex" aria-label="Primary">
            {PRIMARY_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    active ? "text-saffron-deep" : "text-ink/80 hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-saffron-soft/90 ring-1 ring-saffron/25"
                    />
                  )}
                  {link.label}
                </Link>
              );
            })}

            {/* More Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setMoreOpen((prev) => !prev)}
                aria-expanded={moreOpen}
                className={`flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  isMoreActive
                    ? "bg-saffron-soft/90 text-saffron-deep ring-1 ring-saffron/25"
                    : "text-ink/80 hover:text-ink"
                }`}
              >
                More
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${moreOpen ? "rotate-180" : ""}`}
                />
              </button>

              <AnimatePresence>
                {moreOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.16 }}
                    className="surface-card absolute right-0 top-12 w-64 rounded-2xl p-2"
                  >
                    {MORE_LINKS.map((item) => {
                      const active = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          to={item.href}
                          onClick={() => setMoreOpen(false)}
                          className={`block rounded-xl px-3.5 py-2.5 transition-colors ${
                            active
                              ? "bg-saffron-soft text-saffron-deep"
                              : "hover:bg-white/70"
                          }`}
                        >
                          <div className="text-sm font-semibold">{item.label}</div>
                          <div className="text-xs text-slate-muted">{item.desc}</div>
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Quick search"
              className="glass-pill hidden items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-slate-muted transition hover:text-saffron-deep sm:inline-flex"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden lg:inline">Quick Jump</span>
              <kbd className="rounded bg-white/80 px-1.5 py-0.5 text-[10px] font-semibold text-ink/70">
                ⌘K
              </kbd>
            </button>

            <Link
              to="/contact"
              className={`hidden rounded-full px-5 py-2 text-sm font-semibold transition-all md:inline-flex ${
                pathname === "/contact"
                  ? "bg-bjp-green-deep text-white shadow-sm"
                  : "bg-gradient-to-r from-saffron to-saffron-deep text-white shadow-sm hover:-translate-y-0.5 hover:shadow-md"
              }`}
            >
              Contact
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="glass-pill inline-flex h-9 w-9 items-center justify-center rounded-full text-ink md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0, y: -6 }}
              animate={{ height: "auto", opacity: 1, y: 8 }}
              exit={{ height: 0, opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="surface-card mx-auto max-w-6xl overflow-hidden rounded-3xl md:hidden"
            >
              <nav className="flex flex-col gap-1 p-3">
                {[...PRIMARY_LINKS, ...MORE_LINKS, { href: "/contact", label: "Contact" }].map(
                  (item) => {
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        to={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${
                          active
                            ? "bg-saffron-soft text-saffron-deep"
                            : "text-ink/85 hover:bg-white/70"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  }
                )}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Spotlight Quick-Jump Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 z-50 flex items-start justify-center bg-ink/45 p-4 pt-20 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              onClick={(e) => e.stopPropagation()}
              className="surface-card w-full max-w-lg overflow-hidden rounded-3xl"
            >
              <div className="flex items-center gap-3 border-b border-white/70 px-5 py-4">
                <Search className="h-4 w-4 text-saffron" />
                <input
                  ref={searchInputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Jump to page, highlight, event, or initiative..."
                  className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-slate-muted"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="rounded-full px-2 py-1 text-[11px] font-semibold text-slate-muted hover:text-ink"
                >
                  ESC
                </button>
              </div>
              <div className="max-h-80 overflow-y-auto p-2.5">
                {searchResults.length === 0 ? (
                  <p className="p-6 text-center text-sm text-slate-muted">
                    No matching items found.
                  </p>
                ) : (
                  searchResults.map((res, idx) => (
                    <button
                      type="button"
                      key={res.href + res.title + idx}
                      onClick={() => {
                        setSearchOpen(false);
                        navigate(res.href);
                      }}
                      className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition hover:bg-white/75"
                    >
                      <div>
                        <div className="text-sm font-semibold text-ink">{res.title}</div>
                        <div className="text-[11px] font-medium text-saffron-deep">
                          {res.kind}
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-muted" />
                    </button>
                  ))
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
