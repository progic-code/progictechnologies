import {
  DEFAULT_PROFILE,
  SEED_EVENTS,
  SEED_INITIATIVES,
  SEED_MEDIA_ITEMS,
  SEED_PRESS,
} from "./seed";
import type {
  ContactMessage,
  EventItem,
  InitiativeItem,
  MediaItem,
  PressItem,
  SiteProfile,
} from "./types";

export const LOCAL_ADMIN_EMAIL = "admin@dineshkumar.local";
export const LOCAL_ADMIN_PASSWORD = "Admin@2026";

const SESSION_KEY = "dk_local_admin_session";
const KEYS = {
  profile: "dk_demo_profile",
  media: "dk_demo_media",
  events: "dk_demo_events",
  press: "dk_demo_press",
  initiatives: "dk_demo_initiatives",
  messages: "dk_demo_messages",
} as const;

function hasStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function readList<T>(key: string, fallback: T[]): T[] {
  if (!hasStorage()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : fallback;
  } catch {
    return fallback;
  }
}

function writeList<T>(key: string, list: T[]) {
  if (!hasStorage()) return;
  window.localStorage.setItem(key, JSON.stringify(list));
}

export function isLocalAdminAuthenticated(): boolean {
  if (!hasStorage()) return false;
  return window.localStorage.getItem(SESSION_KEY) === "1";
}

export function loginLocalAdmin(email: string, password: string): boolean {
  if (
    email.trim().toLowerCase() === LOCAL_ADMIN_EMAIL &&
    password === LOCAL_ADMIN_PASSWORD
  ) {
    if (hasStorage()) {
      window.localStorage.setItem(SESSION_KEY, "1");
    }
    return true;
  }
  return false;
}

export function logoutLocalAdmin() {
  if (hasStorage()) {
    window.localStorage.removeItem(SESSION_KEY);
  }
}

export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.readAsDataURL(file);
  });
}

/* Profile */
export function getLocalProfile(): SiteProfile {
  if (!hasStorage()) return DEFAULT_PROFILE;
  try {
    const raw = window.localStorage.getItem(KEYS.profile);
    if (!raw) return DEFAULT_PROFILE;
    return { ...DEFAULT_PROFILE, ...(JSON.parse(raw) as Partial<SiteProfile>) };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveLocalProfile(profile: SiteProfile) {
  if (!hasStorage()) return;
  window.localStorage.setItem(KEYS.profile, JSON.stringify(profile));
}

/* Media */
export function getLocalMedia(): MediaItem[] {
  return readList(KEYS.media, SEED_MEDIA_ITEMS);
}

export function addLocalMedia(item: Omit<MediaItem, "id" | "createdAt">): string {
  const id = `local-${Date.now()}`;
  const current = getLocalMedia();
  writeList(KEYS.media, [{ ...item, id, createdAt: Date.now() }, ...current]);
  return id;
}

export function updateLocalMedia(
  id: string,
  patch: Partial<Omit<MediaItem, "id" | "createdAt">>
) {
  const next = getLocalMedia().map((m) =>
    m.id === id ? { ...m, ...patch, updatedAt: Date.now() } : m
  );
  writeList(KEYS.media, next);
}

export function deleteLocalMedia(id: string) {
  writeList(
    KEYS.media,
    getLocalMedia().filter((m) => m.id !== id)
  );
}

/* Events */
export function getLocalEvents(): EventItem[] {
  return readList(KEYS.events, SEED_EVENTS);
}

export function addLocalEvent(item: Omit<EventItem, "id" | "createdAt">): string {
  const id = `evt-${Date.now()}`;
  writeList(KEYS.events, [{ ...item, id, createdAt: Date.now() }, ...getLocalEvents()]);
  return id;
}

export function deleteLocalEvent(id: string) {
  writeList(
    KEYS.events,
    getLocalEvents().filter((e) => e.id !== id)
  );
}

/* Press */
export function getLocalPress(): PressItem[] {
  return readList(KEYS.press, SEED_PRESS);
}

export function addLocalPress(item: Omit<PressItem, "id" | "createdAt">): string {
  const id = `press-${Date.now()}`;
  writeList(KEYS.press, [{ ...item, id, createdAt: Date.now() }, ...getLocalPress()]);
  return id;
}

export function deleteLocalPress(id: string) {
  writeList(
    KEYS.press,
    getLocalPress().filter((p) => p.id !== id)
  );
}

/* Initiatives */
export function getLocalInitiatives(): InitiativeItem[] {
  return readList(KEYS.initiatives, SEED_INITIATIVES);
}

export function addLocalInitiative(
  item: Omit<InitiativeItem, "id" | "createdAt">
): string {
  const id = `init-${Date.now()}`;
  writeList(KEYS.initiatives, [
    { ...item, id, createdAt: Date.now() },
    ...getLocalInitiatives(),
  ]);
  return id;
}

export function deleteLocalInitiative(id: string) {
  writeList(
    KEYS.initiatives,
    getLocalInitiatives().filter((i) => i.id !== id)
  );
}

/* Messages */
export function getLocalMessages(): ContactMessage[] {
  return readList<ContactMessage>(KEYS.messages, []);
}

export function addLocalMessage(
  msg: Omit<ContactMessage, "id" | "read" | "createdAt">
) {
  const current = getLocalMessages();
  writeList(KEYS.messages, [
    { ...msg, id: `msg-${Date.now()}`, read: false, createdAt: Date.now() },
    ...current,
  ]);
}

export function markLocalMessageRead(id: string, read: boolean) {
  writeList(
    KEYS.messages,
    getLocalMessages().map((m) => (m.id === id ? { ...m, read } : m))
  );
}

export function deleteLocalMessage(id: string) {
  writeList(
    KEYS.messages,
    getLocalMessages().filter((m) => m.id !== id)
  );
}
