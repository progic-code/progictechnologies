import { Link, useLocation } from "react-router-dom";
import { Lock, Mail, MapPin, Phone } from "lucide-react";
import { useSiteData } from "./SiteProvider";

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/highlights", label: "Highlights" },
  { href: "/gallery", label: "Gallery" },
  { href: "/media", label: "Press & Media" },
  { href: "/initiatives", label: "Initiatives" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  const { pathname } = useLocation();
  const { profile } = useSiteData();

  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="mt-20 border-t border-white/75 bg-white/40 backdrop-blur-xl">
      <div className="tricolor-bar h-[3px] w-full" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-saffron-bright to-saffron-deep font-display text-lg font-bold text-white shadow-sm">
                D
              </div>
              <div>
                <div className="font-display text-xl font-bold text-ink">{profile.name}</div>
                <div className="text-xs font-medium uppercase tracking-[0.12em] text-bjp-green-deep">
                  {profile.party}
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-muted">
              {profile.tagline}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {Object.entries(profile.social).map(([key, url]) => (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-sand bg-white px-3.5 py-1.5 text-xs font-medium capitalize text-ink/80 transition-colors hover:border-saffron hover:text-saffron-deep"
                >
                  {key === "twitter" ? "X (Twitter)" : key}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink">
              Explore
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 text-sm">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-slate-muted transition-colors hover:text-saffron-deep"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink">
              Public Office
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-muted">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-saffron" />
                <span>{profile.officeAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-bjp-green" />
                <span>{profile.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-saffron" />
                <span>{profile.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-sand pt-6 text-xs text-slate-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {profile.name}. Official Public Portfolio.</p>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-white px-3 py-1.5 font-medium text-slate-muted transition-colors hover:border-saffron hover:text-saffron-deep"
          >
            <Lock className="h-3 w-3" />
            Admin Panel
          </Link>
        </div>
      </div>
    </footer>
  );
}
