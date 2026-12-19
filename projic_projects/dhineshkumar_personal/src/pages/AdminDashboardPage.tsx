import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { onAuthStateChanged, signOut, type User } from "firebase/auth";
import {
  Calendar,
  CheckCircle2,
  ExternalLink,
  ImagePlus,
  Inbox,
  LayoutGrid,
  LogOut,
  MailOpen,
  Newspaper,
  Save,
  Settings,
  Star,
  Target,
  Trash2,
  UploadCloud,
} from "lucide-react";
import { getFirebaseAuth, isFirebaseConfigured } from "@/lib/firebase";
import {
  isLocalAdminAuthenticated,
  LOCAL_ADMIN_EMAIL,
  logoutLocalAdmin,
} from "@/lib/localDemo";
import {
  createEvent,
  createInitiative,
  createMediaItem,
  createPressItem,
  deleteEvent,
  deleteInitiative,
  deleteMediaItem,
  deleteMessage,
  deletePressItem,
  fetchEventsLive,
  fetchInitiativesLive,
  fetchMediaItemsLive,
  fetchMessagesLive,
  fetchPressItemsLive,
  fetchSiteProfile,
  markMessageRead,
  saveSiteProfile,
  updateMediaItem,
  uploadMediaImage,
} from "@/lib/repository";
import { DEFAULT_PROFILE } from "@/lib/seed";
import {
  MEDIA_CATEGORIES,
  type ContactMessage,
  type EventItem,
  type InitiativeItem,
  type MediaCategory,
  type MediaItem,
  type MediaKind,
  type PressItem,
  type SiteProfile,
} from "@/lib/types";
import { useSiteData } from "@/components/SiteProvider";

type AdminTab =
  | "upload"
  | "manage"
  | "events"
  | "press"
  | "initiatives"
  | "profile"
  | "inbox";

const TABS: { id: AdminTab; label: string; icon: typeof UploadCloud }[] = [
  { id: "upload", label: "Upload Photo", icon: UploadCloud },
  { id: "manage", label: "Manage Media", icon: LayoutGrid },
  { id: "events", label: "Events", icon: Calendar },
  { id: "press", label: "Press & Media", icon: Newspaper },
  { id: "initiatives", label: "Initiatives", icon: Target },
  { id: "profile", label: "Profile & Stats", icon: Settings },
  { id: "inbox", label: "Inbox", icon: Inbox },
];

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const { refreshAll } = useSiteData();
  const [user, setUser] = useState<User | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [tab, setTab] = useState<AdminTab>("upload");
  const [statusMessage, setStatusMessage] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  // Live collections
  const [mediaList, setMediaList] = useState<MediaItem[]>([]);
  const [eventList, setEventList] = useState<EventItem[]>([]);
  const [pressList, setPressList] = useState<PressItem[]>([]);
  const [initiativeList, setInitiativeList] = useState<InitiativeItem[]>([]);
  const [messageList, setMessageList] = useState<ContactMessage[]>([]);
  const [profileForm, setProfileForm] = useState<SiteProfile>(DEFAULT_PROFILE);

  // Upload Photo form state
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<MediaCategory>("Senior Leaders");
  const [kind, setKind] = useState<MediaKind>("both");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [location, setLocation] = useState("");
  const [featured, setFeatured] = useState(false);
  const [uploading, setUploading] = useState(false);

  // Edit media inline
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  // Event form
  const [eventForm, setEventForm] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    location: "",
    category: "Public Hearing",
    status: "upcoming" as "upcoming" | "completed",
  });

  // Press form
  const [pressForm, setPressForm] = useState({
    title: "",
    outlet: "",
    summary: "",
    date: "",
    type: "News" as PressItem["type"],
    url: "",
  });

  // Initiative form
  const [initForm, setInitForm] = useState({
    title: "",
    category: "",
    summary: "",
    impactMetric: "",
    status: "Ongoing" as InitiativeItem["status"],
  });

  const flash = useCallback((type: "ok" | "err", text: string) => {
    setStatusMessage({ type, text });
    window.setTimeout(() => setStatusMessage(null), 5000);
  }, []);

  const loadLiveCollections = useCallback(async () => {
    try {
      const [m, e, p, i, msgs, prof] = await Promise.all([
        fetchMediaItemsLive(),
        fetchEventsLive(),
        fetchPressItemsLive(),
        fetchInitiativesLive(),
        fetchMessagesLive(),
        fetchSiteProfile(),
      ]);
      setMediaList(m);
      setEventList(e);
      setPressList(p);
      setInitiativeList(i);
      setMessageList(msgs);
      setProfileForm(prof);
    } catch (err) {
      flash(
        "err",
        err instanceof Error
          ? err.message
          : "Could not load Firestore collections. Ensure your UID is listed in admins/."
      );
    }
  }, [flash]);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      if (!isLocalAdminAuthenticated()) {
        navigate("/admin/login", { replace: true });
        return;
      }
      setCheckingAuth(false);
      void loadLiveCollections();
      return;
    }
    const auth = getFirebaseAuth();
    if (!auth) {
      navigate("/admin/login", { replace: true });
      return;
    }
    return onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        navigate("/admin/login", { replace: true });
        return;
      }
      setUser(currentUser);
      setCheckingAuth(false);
      void loadLiveCollections();
    });
  }, [navigate, loadLiveCollections]);

  function handleFileChange(nextFile: File | null) {
    setFile(nextFile);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    if (nextFile) {
      setPreviewUrl(URL.createObjectURL(nextFile));
    } else {
      setPreviewUrl(null);
    }
  }

  async function handleUploadSubmit(e: FormEvent) {
    e.preventDefault();
    if (!file) {
      flash("err", "Please select a photo to upload.");
      return;
    }
    setUploading(true);
    try {
      const { imageUrl, storagePath } = await uploadMediaImage(file);
      await createMediaItem({
        title: title.trim(),
        description: description.trim(),
        imageUrl,
        storagePath,
        category,
        kind,
        date,
        location: location.trim(),
        featured,
      });
      setTitle("");
      setDescription("");
      setLocation("");
      setFeatured(false);
      handleFileChange(null);
      await loadLiveCollections();
      await refreshAll();
      flash("ok", "Photo uploaded and published successfully!");
      setTab("manage");
    } catch (err) {
      flash("err", err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSaveEdit(id: string) {
    try {
      await updateMediaItem(id, {
        title: editTitle.trim(),
        description: editDescription.trim(),
      });
      setEditingId(null);
      await loadLiveCollections();
      await refreshAll();
      flash("ok", "Item updated.");
    } catch (err) {
      flash("err", err instanceof Error ? err.message : "Update failed.");
    }
  }

  async function handleToggleFeatured(item: MediaItem) {
    try {
      await updateMediaItem(item.id, { featured: !item.featured });
      await loadLiveCollections();
      await refreshAll();
    } catch (err) {
      flash("err", err instanceof Error ? err.message : "Could not toggle featured.");
    }
  }

  async function handleDeleteMedia(item: MediaItem) {
    if (!window.confirm(`Delete "${item.title}"?`)) return;
    try {
      await deleteMediaItem(item.id, item.storagePath);
      await loadLiveCollections();
      await refreshAll();
      flash("ok", "Item deleted.");
    } catch (err) {
      flash("err", err instanceof Error ? err.message : "Delete failed.");
    }
  }

  async function handleCreateEvent(e: FormEvent) {
    e.preventDefault();
    try {
      await createEvent(eventForm);
      setEventForm({
        title: "",
        description: "",
        date: "",
        time: "",
        location: "",
        category: "Public Hearing",
        status: "upcoming",
      });
      await loadLiveCollections();
      await refreshAll();
      flash("ok", "Event added.");
    } catch (err) {
      flash("err", err instanceof Error ? err.message : "Could not add event.");
    }
  }

  async function handleCreatePress(e: FormEvent) {
    e.preventDefault();
    try {
      await createPressItem(pressForm);
      setPressForm({
        title: "",
        outlet: "",
        summary: "",
        date: "",
        type: "News",
        url: "",
      });
      await loadLiveCollections();
      await refreshAll();
      flash("ok", "Press item added.");
    } catch (err) {
      flash("err", err instanceof Error ? err.message : "Could not add press item.");
    }
  }

  async function handleCreateInitiative(e: FormEvent) {
    e.preventDefault();
    try {
      await createInitiative(initForm);
      setInitForm({
        title: "",
        category: "",
        summary: "",
        impactMetric: "",
        status: "Ongoing",
      });
      await loadLiveCollections();
      await refreshAll();
      flash("ok", "Initiative added.");
    } catch (err) {
      flash("err", err instanceof Error ? err.message : "Could not add initiative.");
    }
  }

  async function handleSaveProfile(e: FormEvent) {
    e.preventDefault();
    try {
      await saveSiteProfile(profileForm);
      await refreshAll();
      flash("ok", "Profile & stats saved!");
    } catch (err) {
      flash("err", err instanceof Error ? err.message : "Could not save profile.");
    }
  }

  async function handleLogout() {
    if (!isFirebaseConfigured) {
      logoutLocalAdmin();
      navigate("/admin/login", { replace: true });
      return;
    }
    const auth = getFirebaseAuth();
    if (auth) await signOut(auth);
    navigate("/admin/login", { replace: true });
  }

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory text-sm text-slate-muted">
        Checking admin session...
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      {/* Top Bar */}
      <header className="surface-glass sticky top-0 z-30">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-gradient-to-br from-saffron-bright to-saffron-deep font-display font-bold text-white">
              D
            </div>
            <div>
              <div className="text-sm font-bold text-ink">Admin Dashboard</div>
              <div className="text-[11px] text-slate-muted">
                {user?.email ?? `${LOCAL_ADMIN_EMAIL} (Local Demo)`}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-sm border border-sand bg-white px-3.5 py-2 text-xs font-semibold text-ink hover:border-saffron hover:text-saffron-deep"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-sm border border-sand bg-white px-3.5 py-2 text-xs font-semibold text-ink hover:border-red-300 hover:text-red-700"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {/* Flash message */}
        {statusMessage && (
          <div
            className={`mb-6 flex items-center gap-2 rounded-sm border px-4 py-3 text-sm font-medium ${
              statusMessage.type === "ok"
                ? "border-bjp-green/30 bg-bjp-green-soft text-bjp-green-deep"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {statusMessage.text}
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            const unreadCount =
              t.id === "inbox"
                ? messageList.filter((m) => !m.read).length
                : 0;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-sm px-4 py-2.5 text-xs font-semibold transition-all ${
                  active
                    ? "bg-saffron text-white shadow-sm"
                    : "border border-sand bg-white text-ink/80 hover:border-saffron hover:text-saffron-deep"
                }`}
              >
                <Icon className="h-4 w-4" />
                {t.label}
                {unreadCount > 0 && (
                  <span className="rounded-sm bg-bjp-green px-1.5 py-0.5 text-[10px] text-white">
                    {unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* UPLOAD PHOTO TAB WITH LIVE CARD PREVIEW */}
        {tab === "upload" && (
          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleUploadSubmit}
              className="surface-card space-y-5 rounded-3xl p-6 sm:p-8 lg:col-span-7"
            >
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink">
                  Select Photo *
                </label>
                <label className="relative mt-2 flex aspect-[16/9] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-sand bg-white/40 text-center transition hover:border-saffron">
                  {previewUrl ? (
                    <img
                      src={previewUrl}
                      alt="Preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="p-6">
                      <ImagePlus className="mx-auto h-10 w-10 text-saffron" />
                      <p className="mt-3 text-sm font-semibold text-ink">
                        Tap or click to choose a photo
                      </p>
                      <p className="mt-1 text-xs text-slate-muted">
                        JPG, PNG, or WebP (max 10 MB)
                      </p>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
                  />
                </label>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Public Outreach Program in Ward 12"
                  className="glass-input mt-1.5 w-full rounded-xl px-4 py-3 text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink">
                  Description *
                </label>
                <textarea
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the event, key takeaway, or senior leaders met..."
                  className="glass-input mt-1.5 w-full resize-none rounded-xl px-4 py-3 text-sm outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as MediaCategory)}
                    className="glass-input mt-1.5 w-full rounded-xl px-4 py-3 text-sm outline-none"
                  >
                    {MEDIA_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink">
                    Show In
                  </label>
                  <select
                    value={kind}
                    onChange={(e) => setKind(e.target.value as MediaKind)}
                    className="glass-input mt-1.5 w-full rounded-xl px-4 py-3 text-sm outline-none"
                  >
                    <option value="both">Gallery & Highlights</option>
                    <option value="gallery">Gallery Only</option>
                    <option value="highlight">Highlights Only</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink">
                    Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="glass-input mt-1.5 w-full rounded-xl px-4 py-3 text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink">
                    Location
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="City / Venue"
                    className="glass-input mt-1.5 w-full rounded-xl px-4 py-3 text-sm outline-none"
                  />
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-2.5 pt-1 text-sm font-medium text-ink">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="h-4 w-4 accent-saffron"
                />
                Feature on Home Page Highlights
              </label>

              <button
                type="submit"
                disabled={uploading}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-saffron to-saffron-deep px-8 py-3.5 text-sm font-semibold text-white shadow-md transition hover:shadow-lg disabled:opacity-60"
              >
                <UploadCloud className="h-4 w-4" />
                {uploading ? "Uploading..." : "Publish Photo & Description"}
              </button>
            </form>

            {/* Live Card Preview */}
            <div className="lg:col-span-5">
              <div className="sticky top-24 space-y-3">
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-saffron-deep">
                    Live Card Preview
                  </span>
                  <span className="text-[11px] text-slate-muted">
                    How it appears on the site
                  </span>
                </div>
                <article className="surface-card overflow-hidden rounded-3xl">
                  <div className="relative aspect-[16/10] bg-ivory-warm">
                    {previewUrl ? (
                      <img
                        src={previewUrl}
                        alt="Live preview"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-xs text-slate-muted">
                        Select a photo to preview
                      </div>
                    )}
                    <div className="absolute left-4 top-4 flex items-center gap-2">
                      <span className="glass-pill rounded-full px-3 py-1 text-xs font-semibold text-saffron-deep">
                        {category}
                      </span>
                      {featured && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-bjp-green px-2.5 py-1 text-[11px] font-semibold text-white">
                          <Star className="h-3 w-3 fill-current" /> Featured
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-muted">
                      <span>{date || "YYYY-MM-DD"}</span>
                      <span>•</span>
                      <span>{location || "Location"}</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-xl font-bold text-ink">
                      {title || "Your Highlight / Photo Title"}
                    </h3>
                    <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-slate-muted">
                      {description ||
                        "Your event description or senior leadership milestone summary will appear here."}
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        )}

        {/* MANAGE MEDIA TAB */}
        {tab === "manage" && (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {mediaList.length === 0 ? (
              <div className="surface-card col-span-full rounded-md p-12 text-center text-sm text-slate-muted">
                No uploaded photos yet in Firestore. Use the Upload Photo tab to publish your first photo.
              </div>
            ) : (
              mediaList.map((item) => (
                <div
                  key={item.id}
                  className="surface-card overflow-hidden rounded-md"
                >
                  <div className="relative aspect-[16/10] bg-ivory-warm">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-full w-full object-cover"
                     />
                  </div>
                  <div className="p-5">
                    {editingId === item.id ? (
                      <div className="space-y-3">
                        <input
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          className="w-full rounded-lg border border-sand bg-ivory px-3 py-2 text-sm"
                        />
                        <textarea
                          rows={3}
                          value={editDescription}
                          onChange={(e) => setEditDescription(e.target.value)}
                          className="w-full rounded-lg border border-sand bg-ivory px-3 py-2 text-sm"
                        />
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => void handleSaveEdit(item.id)}
                            className="rounded-sm bg-bjp-green-deep px-4 py-1.5 text-xs font-semibold text-white"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="rounded-sm border border-sand px-4 py-1.5 text-xs font-semibold"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                          <span className="text-saffron-deep">{item.category}</span>
                          <span className="text-slate-muted">{item.date}</span>
                        </div>
                        <h3 className="mt-1.5 font-display text-lg font-bold text-ink">
                          {item.title}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-xs text-slate-muted">
                          {item.description}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingId(item.id);
                              setEditTitle(item.title);
                              setEditDescription(item.description);
                            }}
                            className="rounded-sm border border-sand bg-white px-3 py-1.5 text-xs font-semibold hover:border-saffron"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleToggleFeatured(item)}
                            className={`inline-flex items-center gap-1 rounded-sm px-3 py-1.5 text-xs font-semibold ${
                              item.featured
                                ? "bg-bjp-green-soft text-bjp-green-deep"
                                : "border border-sand bg-white text-slate-muted"
                            }`}
                          >
                            <Star className="h-3 w-3" />
                            {item.featured ? "Featured" : "Feature"}
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDeleteMedia(item)}
                            className="ml-auto inline-flex items-center gap-1 rounded-sm border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* EVENTS TAB */}
        {tab === "events" && (
          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleCreateEvent}
              className="surface-card space-y-4 rounded-md p-6 lg:col-span-5"
            >
              <h2 className="font-display text-xl font-bold text-ink">Add Event</h2>
              <input
                required
                placeholder="Event title"
                value={eventForm.title}
                onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                className="glass-input w-full rounded-sm px-4 py-2.5 text-sm outline-none"
              />
              <textarea
                rows={3}
                required
                placeholder="Description"
                value={eventForm.description}
                onChange={(e) =>
                  setEventForm({ ...eventForm, description: e.target.value })
                }
                className="glass-input w-full rounded-sm px-4 py-2.5 text-sm outline-none"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="date"
                  required
                  value={eventForm.date}
                  onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                  className="glass-input w-full rounded-sm px-3 py-2.5 text-sm outline-none"
                />
                <input
                  placeholder="Time (e.g. 10 AM)"
                  value={eventForm.time}
                  onChange={(e) => setEventForm({ ...eventForm, time: e.target.value })}
                  className="glass-input w-full rounded-sm px-3 py-2.5 text-sm outline-none"
                />
              </div>
              <input
                placeholder="Location"
                value={eventForm.location}
                onChange={(e) =>
                  setEventForm({ ...eventForm, location: e.target.value })
                }
                className="glass-input w-full rounded-sm px-4 py-2.5 text-sm outline-none"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="Category"
                  value={eventForm.category}
                  onChange={(e) =>
                    setEventForm({ ...eventForm, category: e.target.value })
                  }
                  className="glass-input w-full rounded-sm px-3 py-2.5 text-sm outline-none"
                />
                <select
                  value={eventForm.status}
                  onChange={(e) =>
                    setEventForm({
                      ...eventForm,
                      status: e.target.value as "upcoming" | "completed",
                    })
                  }
                  className="glass-input w-full rounded-sm px-3 py-2.5 text-sm outline-none"
                >
                  <option value="upcoming">Upcoming</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <button
                type="submit"
                className="rounded-sm bg-saffron px-6 py-2.5 text-sm font-semibold text-white"
              >
                Add Event
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {eventList.map((ev) => (
                <div
                  key={ev.id}
                  className="surface-card flex items-start justify-between gap-4 rounded-sm p-5"
                >
                  <div>
                    <div className="text-xs font-semibold text-saffron-deep">
                      {ev.date} · {ev.status}
                    </div>
                    <h3 className="font-semibold text-ink">{ev.title}</h3>
                    <p className="mt-1 text-xs text-slate-muted">{ev.location}</p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await deleteEvent(ev.id);
                      await loadLiveCollections();
                      await refreshAll();
                    }}
                    className="rounded-sm p-2 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PRESS TAB */}
        {tab === "press" && (
          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleCreatePress}
              className="surface-card space-y-4 rounded-md p-6 lg:col-span-5"
            >
              <h2 className="font-display text-xl font-bold text-ink">
                Add Press / Media Item
              </h2>
              <input
                required
                placeholder="Headline"
                value={pressForm.title}
                onChange={(e) => setPressForm({ ...pressForm, title: e.target.value })}
                className="glass-input w-full rounded-sm px-4 py-2.5 text-sm outline-none"
              />
              <input
                required
                placeholder="Outlet / Newspaper / Channel"
                value={pressForm.outlet}
                onChange={(e) => setPressForm({ ...pressForm, outlet: e.target.value })}
                className="glass-input w-full rounded-sm px-4 py-2.5 text-sm outline-none"
              />
              <textarea
                rows={3}
                required
                placeholder="Summary"
                value={pressForm.summary}
                onChange={(e) =>
                  setPressForm({ ...pressForm, summary: e.target.value })
                }
                className="glass-input w-full rounded-sm px-4 py-2.5 text-sm outline-none"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="date"
                  value={pressForm.date}
                  onChange={(e) => setPressForm({ ...pressForm, date: e.target.value })}
                  className="glass-input w-full rounded-sm px-3 py-2.5 text-sm outline-none"
                />
                <select
                  value={pressForm.type}
                  onChange={(e) =>
                    setPressForm({
                      ...pressForm,
                      type: e.target.value as PressItem["type"],
                    })
                  }
                  className="glass-input w-full rounded-sm px-3 py-2.5 text-sm outline-none"
                >
                  <option value="News">News</option>
                  <option value="Interview">Interview</option>
                  <option value="Speech">Speech</option>
                  <option value="Press Release">Press Release</option>
                </select>
              </div>
              <input
                placeholder="Optional link (https://...)"
                value={pressForm.url}
                onChange={(e) => setPressForm({ ...pressForm, url: e.target.value })}
                className="glass-input w-full rounded-sm px-4 py-2.5 text-sm outline-none"
              />
              <button
                type="submit"
                className="rounded-sm bg-saffron px-6 py-2.5 text-sm font-semibold text-white"
              >
                Add Press Item
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {pressList.map((p) => (
                <div
                  key={p.id}
                  className="surface-card flex items-start justify-between gap-4 rounded-sm p-5"
                >
                  <div>
                    <div className="text-xs font-semibold text-bjp-green-deep">
                      {p.type} · {p.outlet}
                    </div>
                    <h3 className="font-semibold text-ink">{p.title}</h3>
                    <p className="mt-1 text-xs text-slate-muted">{p.date}</p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await deletePressItem(p.id);
                      await loadLiveCollections();
                      await refreshAll();
                    }}
                    className="rounded-sm p-2 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* INITIATIVES TAB */}
        {tab === "initiatives" && (
          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleCreateInitiative}
              className="surface-card space-y-4 rounded-md p-6 lg:col-span-5"
            >
              <h2 className="font-display text-xl font-bold text-ink">
                Add Initiative
              </h2>
              <input
                required
                placeholder="Initiative title"
                value={initForm.title}
                onChange={(e) => setInitForm({ ...initForm, title: e.target.value })}
                className="glass-input w-full rounded-sm px-4 py-2.5 text-sm outline-none"
              />
              <input
                required
                placeholder="Category (e.g. Healthcare)"
                value={initForm.category}
                onChange={(e) =>
                  setInitForm({ ...initForm, category: e.target.value })
                }
                className="glass-input w-full rounded-sm px-4 py-2.5 text-sm outline-none"
              />
              <textarea
                rows={3}
                required
                placeholder="Summary"
                value={initForm.summary}
                onChange={(e) =>
                  setInitForm({ ...initForm, summary: e.target.value })
                }
                className="glass-input w-full rounded-sm px-4 py-2.5 text-sm outline-none"
              />
              <input
                required
                placeholder="Impact metric (e.g. 1,000+ Beneficiaries)"
                value={initForm.impactMetric}
                onChange={(e) =>
                  setInitForm({ ...initForm, impactMetric: e.target.value })
                }
                className="glass-input w-full rounded-sm px-4 py-2.5 text-sm outline-none"
              />
              <select
                value={initForm.status}
                onChange={(e) =>
                  setInitForm({
                    ...initForm,
                    status: e.target.value as InitiativeItem["status"],
                  })
                }
                className="glass-input w-full rounded-sm px-3 py-2.5 text-sm outline-none"
              >
                <option value="Ongoing">Ongoing</option>
                <option value="Completed">Completed</option>
                <option value="Planned">Planned</option>
              </select>
              <button
                type="submit"
                className="rounded-sm bg-bjp-green-deep px-6 py-2.5 text-sm font-semibold text-white"
              >
                Add Initiative
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {initiativeList.map((init) => (
                <div
                  key={init.id}
                  className="surface-card flex items-start justify-between gap-4 rounded-sm p-5"
                >
                  <div>
                    <div className="text-xs font-semibold text-bjp-green-deep">
                      {init.status} · {init.impactMetric}
                    </div>
                    <h3 className="font-semibold text-ink">{init.title}</h3>
                    <p className="mt-1 text-xs text-slate-muted">{init.category}</p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await deleteInitiative(init.id);
                      await loadLiveCollections();
                      await refreshAll();
                    }}
                    className="rounded-sm p-2 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PROFILE & STATS TAB */}
        {tab === "profile" && (
          <form
            onSubmit={handleSaveProfile}
            className="surface-card mt-6 space-y-5 rounded-md p-6 sm:p-8"
          >
            <h2 className="font-display text-2xl font-bold text-ink">
              Profile & Public Office Details
            </h2>
            <p className="text-sm text-slate-muted">
              Replace any masked placeholder text below whenever you are ready to go live.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                value={profileForm.name}
                onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                placeholder="Leader Name"
                className="glass-input rounded-sm px-4 py-3 text-sm outline-none"
              />
              <input
                value={profileForm.title}
                onChange={(e) => setProfileForm({ ...profileForm, title: e.target.value })}
                placeholder="Party Role / Designation"
                className="glass-input rounded-sm px-4 py-3 text-sm outline-none"
              />
              <input
                value={profileForm.constituency}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, constituency: e.target.value })
                }
                placeholder="Constituency / District, State"
                className="glass-input rounded-sm px-4 py-3 text-sm outline-none"
              />
              <input
                value={profileForm.email}
                onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                placeholder="Official Email"
                className="glass-input rounded-sm px-4 py-3 text-sm outline-none"
              />
              <input
                value={profileForm.phone}
                onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                placeholder="Phone"
                className="glass-input rounded-sm px-4 py-3 text-sm outline-none"
              />
              <input
                value={profileForm.officeAddress}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, officeAddress: e.target.value })
                }
                placeholder="Office Address"
                className="glass-input rounded-sm px-4 py-3 text-sm outline-none"
              />
            </div>
            <input
              value={profileForm.tagline}
              onChange={(e) =>
                setProfileForm({ ...profileForm, tagline: e.target.value })
              }
              placeholder="Hero Tagline"
              className="glass-input w-full rounded-sm px-4 py-3 text-sm outline-none"
            />
            <textarea
              rows={4}
              value={profileForm.fullBio}
              onChange={(e) =>
                setProfileForm({ ...profileForm, fullBio: e.target.value })
              }
              placeholder="Full Biography"
              className="glass-input w-full rounded-sm px-4 py-3 text-sm outline-none"
            />
            <input
              value={profileForm.mapEmbedUrl}
              onChange={(e) =>
                setProfileForm({ ...profileForm, mapEmbedUrl: e.target.value })
              }
              placeholder="Optional Google Maps Embed URL"
              className="glass-input w-full rounded-sm px-4 py-3 text-sm outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-sm bg-gradient-to-r from-saffron to-saffron-deep px-7 py-3 text-sm font-semibold text-white shadow-md"
            >
              <Save className="h-4 w-4" />
              Save Profile Settings
            </button>
          </form>
        )}

        {/* INBOX TAB */}
        {tab === "inbox" && (
          <div className="mt-6 space-y-4">
            {messageList.length === 0 ? (
              <div className="surface-card rounded-md p-12 text-center text-sm text-slate-muted">
                No messages received yet.
              </div>
            ) : (
              messageList.map((msg) => (
                <div
                  key={msg.id}
                  className={`surface-card rounded-sm p-6 ${
                    !msg.read ? "border-l-4 border-l-saffron" : ""
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-ink">{msg.subject}</h3>
                        {!msg.read && (
                          <span className="rounded-sm bg-saffron-soft px-2 py-0.5 text-[10px] font-bold text-saffron-deep">
                            New
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-slate-muted">
                        From {msg.name} · {msg.email} {msg.phone ? `· ${msg.phone}` : ""}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={async () => {
                          await markMessageRead(msg.id, !msg.read);
                          await loadLiveCollections();
                        }}
                        className="inline-flex items-center gap-1 rounded-sm border border-sand bg-white px-3 py-1.5 text-xs font-semibold hover:border-bjp-green"
                      >
                        <MailOpen className="h-3.5 w-3.5" />
                        {msg.read ? "Mark Unread" : "Mark Read"}
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await deleteMessage(msg.id);
                          await loadLiveCollections();
                        }}
                        className="rounded-sm p-2 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <p className="mt-3 whitespace-pre-line text-sm text-ink/85">
                    {msg.message}
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
