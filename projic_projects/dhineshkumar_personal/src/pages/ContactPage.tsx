import { useState, type FormEvent } from "react";
import { z } from "zod";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { MotionReveal } from "@/components/MotionReveal";
import { useSiteData } from "@/components/SiteProvider";
import { submitContactMessage } from "@/lib/repository";
import { trackEvent } from "@/components/GoogleAnalytics";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  phone: z.string().trim().max(30),
  subject: z.string().trim().min(2, "Please enter a subject.").max(160),
  message: z.string().trim().min(8, "Please enter a brief message.").max(2000),
});

export default function ContactPage() {
  const { profile, isLiveFirebase } = useSiteData();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your inputs.");
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitContactMessage(parsed.data);
      trackEvent("contact_form_submit", { savedToFirebase: result.savedToFirebase });
      setSuccessMsg(
        result.savedToFirebase
          ? "Thank you! Your message has been sent to the office inbox."
          : "Form validated! Connect Firebase keys in .env.local to store live submissions in the Admin Inbox."
      );
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send message.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <PageHeader
        eyebrow="Get in Touch"
        title="Contact Public Office"
        subtitle="Reach out for official invitations, public grievance requests, media coordination, or volunteer inquiries."
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Office Card */}
          <MotionReveal className="space-y-6 lg:col-span-5">
            <div className="surface-card rounded-md p-7">
              <h2 className="font-display text-2xl font-bold text-ink">
                Office Details
              </h2>
              <p className="mt-1 text-sm text-slate-muted">
                All contact info below is masked in preview mode and editable in the Admin Panel.
              </p>

              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-saffron-soft text-saffron-deep">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-semibold text-ink">Address</div>
                    <div className="mt-0.5 text-slate-muted">{profile.officeAddress}</div>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-bjp-green-soft text-bjp-green-deep">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-semibold text-ink">Phone / WhatsApp</div>
                    <div className="mt-0.5 text-slate-muted">{profile.phone}</div>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-saffron-soft text-saffron-deep">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-semibold text-ink">Email</div>
                    <div className="mt-0.5 text-slate-muted">{profile.email}</div>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-bjp-green-soft text-bjp-green-deep">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-semibold text-ink">Office Hours</div>
                    <div className="mt-0.5 text-slate-muted">{profile.officeHours}</div>
                  </div>
                </li>
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${profile.whatsapp.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm bg-bjp-green-deep px-5 py-2.5 text-xs font-semibold text-white hover:bg-bjp-green"
                >
                  <MessageSquare className="h-4 w-4" />
                  WhatsApp Office
                </a>
              </div>
            </div>

            {profile.mapEmbedUrl ? (
              <div className="surface-card overflow-hidden rounded-md">
                <iframe
                  src={profile.mapEmbedUrl}
                  title="Office Location"
                  className="h-60 w-full border-0"
                  loading="lazy"
                />
              </div>
            ) : (
              <div className="surface-card flex h-48 items-center justify-center rounded-md bg-ivory-warm/70 p-6 text-center text-sm text-slate-muted">
                <div>
                  <MapPin className="mx-auto mb-2 h-6 w-6 text-saffron" />
                  <p className="font-medium text-ink">Map Location Masked</p>
                  <p className="mt-1 text-xs">
                    Paste a Google Maps embed URL inside Admin → Profile Settings to display the live map.
                  </p>
                </div>
              </div>
            )}
          </MotionReveal>

          {/* Inquiry Form */}
          <MotionReveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="surface-card rounded-md p-7 sm:p-9"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-2xl font-bold text-ink">
                  Send a Message
                </h2>
                <span
                  className={`rounded-sm px-3 py-1 text-[11px] font-semibold ${
                    isLiveFirebase
                      ? "bg-bjp-green-soft text-bjp-green-deep"
                      : "bg-saffron-soft text-saffron-deep"
                  }`}
                >
                  {isLiveFirebase ? "Connected to Firebase" : "Demo Preview Mode"}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-slate-muted">
                Share your concern, invitation, or inquiry directly with the office team.
              </p>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="glass-input mt-2 w-full rounded-sm px-4 py-3 text-sm text-ink outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="glass-input mt-2 w-full rounded-sm px-4 py-3 text-sm text-ink outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 XXXXX XXXXX"
                    className="glass-input mt-2 w-full rounded-sm px-4 py-3 text-sm text-ink outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink">
                    Subject *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Invitation / Inquiry / Suggestion"
                    className="glass-input mt-2 w-full rounded-sm px-4 py-3 text-sm text-ink outline-none transition"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink">
                  Message *
                </label>
                <textarea
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your message here..."
                  className="glass-input mt-2 w-full resize-none rounded-sm px-4 py-3 text-sm text-ink outline-none transition"
                />
              </div>

              {error && (
                <div className="mt-5 rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              {successMsg && (
                <div className="mt-5 flex items-start gap-2.5 rounded-sm border border-bjp-green/25 bg-bjp-green-soft px-4 py-3 text-sm text-bjp-green-deep">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-7 inline-flex items-center gap-2 rounded-sm bg-gradient-to-r from-saffron to-saffron-deep px-8 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {submitting ? "Sending..." : "Submit Message"}
              </button>
            </form>
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}
