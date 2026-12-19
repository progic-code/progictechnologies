import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytes,
} from "firebase/storage";
import { getFirebaseDb, getFirebaseStorage, isFirebaseConfigured } from "./firebase";
import {
  DEFAULT_PROFILE,
  SEED_EVENTS,
  SEED_INITIATIVES,
  SEED_MEDIA_ITEMS,
  SEED_PRESS,
} from "./seed";
import {
  addLocalEvent,
  addLocalInitiative,
  addLocalMedia,
  addLocalMessage,
  addLocalPress,
  deleteLocalEvent,
  deleteLocalInitiative,
  deleteLocalMedia,
  deleteLocalMessage,
  deleteLocalPress,
  fileToDataUrl,
  getLocalEvents,
  getLocalInitiatives,
  getLocalMedia,
  getLocalMessages,
  getLocalPress,
  getLocalProfile,
  markLocalMessageRead,
  saveLocalProfile,
  updateLocalMedia,
} from "./localDemo";
import type {
  ContactMessage,
  EventItem,
  InitiativeItem,
  MediaItem,
  PressItem,
  SiteProfile,
} from "./types";

function requireDb() {
  const db = getFirebaseDb();
  if (!db) {
    throw new Error("Firebase is not configured.");
  }
  return db;
}

function sanitizeFileName(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9._-]/g, "-");
}

export async function uploadMediaImage(file: File): Promise<{
  imageUrl: string;
  storagePath: string;
}> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Only image files are allowed.");
  }
  if (file.size > 10 * 1024 * 1024) {
    throw new Error("Image must be smaller than 10 MB.");
  }

  if (!isFirebaseConfigured) {
    const dataUrl = await fileToDataUrl(file);
    return { imageUrl: dataUrl, storagePath: "" };
  }

  const storage = getFirebaseStorage();
  if (!storage) {
    throw new Error("Firebase Storage is not initialized.");
  }

  const storagePath = `media/${Date.now()}-${sanitizeFileName(file.name)}`;
  const storageRef = ref(storage, storagePath);
  await uploadBytes(storageRef, file, { contentType: file.type });
  const imageUrl = await getDownloadURL(storageRef);
  return { imageUrl, storagePath };
}

export async function deleteMediaFile(storagePath?: string) {
  if (!storagePath || !isFirebaseConfigured) return;
  const storage = getFirebaseStorage();
  if (!storage) return;
  try {
    await deleteObject(ref(storage, storagePath));
  } catch {
    // Ignore missing object errors during cleanup
  }
}

/* ---------- Profile / Settings ---------- */

export async function fetchSiteProfile(): Promise<SiteProfile> {
  if (!isFirebaseConfigured) return getLocalProfile();
  const db = getFirebaseDb();
  if (!db) return DEFAULT_PROFILE;
  try {
    const snap = await getDoc(doc(db, "settings", "profile"));
    if (!snap.exists()) return DEFAULT_PROFILE;
    const data = snap.data() as Partial<SiteProfile>;
    return {
      ...DEFAULT_PROFILE,
      ...data,
      social: { ...DEFAULT_PROFILE.social, ...(data.social ?? {}) },
      stats: Array.isArray(data.stats) && data.stats.length > 0 ? data.stats : DEFAULT_PROFILE.stats,
      timeline:
        Array.isArray(data.timeline) && data.timeline.length > 0
          ? data.timeline
          : DEFAULT_PROFILE.timeline,
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export async function saveSiteProfile(profile: SiteProfile): Promise<void> {
  if (!isFirebaseConfigured) {
    saveLocalProfile(profile);
    return;
  }
  const db = requireDb();
  await setDoc(
    doc(db, "settings", "profile"),
    { ...profile, updatedAt: Date.now() },
    { merge: true }
  );
}

/* ---------- Media Items (Gallery & Highlights) ---------- */

export async function fetchMediaItems(): Promise<MediaItem[]> {
  if (!isFirebaseConfigured) return getLocalMedia();
  const db = getFirebaseDb();
  if (!db) return SEED_MEDIA_ITEMS;
  try {
    const q = query(collection(db, "mediaItems"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    if (snap.empty) return SEED_MEDIA_ITEMS;
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<MediaItem, "id">),
    }));
  } catch {
    return SEED_MEDIA_ITEMS;
  }
}

export async function fetchMediaItemsLive(): Promise<MediaItem[]> {
  if (!isFirebaseConfigured) return getLocalMedia();
  const db = requireDb();
  const q = query(collection(db, "mediaItems"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<MediaItem, "id">),
  }));
}

export async function createMediaItem(
  payload: Omit<MediaItem, "id" | "createdAt">
): Promise<string> {
  if (!isFirebaseConfigured) return addLocalMedia(payload);
  const db = requireDb();
  const docRef = await addDoc(collection(db, "mediaItems"), {
    ...payload,
    createdAt: Date.now(),
  });
  return docRef.id;
}

export async function updateMediaItem(
  id: string,
  payload: Partial<Omit<MediaItem, "id" | "createdAt">>
): Promise<void> {
  if (!isFirebaseConfigured) {
    updateLocalMedia(id, payload);
    return;
  }
  const db = requireDb();
  await updateDoc(doc(db, "mediaItems", id), {
    ...payload,
    updatedAt: Date.now(),
  });
}

export async function deleteMediaItem(id: string, storagePath?: string): Promise<void> {
  if (!isFirebaseConfigured) {
    deleteLocalMedia(id);
    return;
  }
  const db = requireDb();
  await deleteDoc(doc(db, "mediaItems", id));
  await deleteMediaFile(storagePath);
}

/* ---------- Events ---------- */

export async function fetchEvents(): Promise<EventItem[]> {
  if (!isFirebaseConfigured) return getLocalEvents();
  const db = getFirebaseDb();
  if (!db) return SEED_EVENTS;
  try {
    const q = query(collection(db, "events"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    if (snap.empty) return SEED_EVENTS;
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<EventItem, "id">),
    }));
  } catch {
    return SEED_EVENTS;
  }
}

export async function fetchEventsLive(): Promise<EventItem[]> {
  if (!isFirebaseConfigured) return getLocalEvents();
  const db = requireDb();
  const q = query(collection(db, "events"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<EventItem, "id">),
  }));
}

export async function createEvent(
  payload: Omit<EventItem, "id" | "createdAt">
): Promise<string> {
  if (!isFirebaseConfigured) return addLocalEvent(payload);
  const db = requireDb();
  const docRef = await addDoc(collection(db, "events"), {
    ...payload,
    createdAt: Date.now(),
  });
  return docRef.id;
}

export async function deleteEvent(id: string): Promise<void> {
  if (!isFirebaseConfigured) {
    deleteLocalEvent(id);
    return;
  }
  const db = requireDb();
  await deleteDoc(doc(db, "events", id));
}

/* ---------- Press & Media ---------- */

export async function fetchPressItems(): Promise<PressItem[]> {
  if (!isFirebaseConfigured) return getLocalPress();
  const db = getFirebaseDb();
  if (!db) return SEED_PRESS;
  try {
    const q = query(collection(db, "pressItems"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    if (snap.empty) return SEED_PRESS;
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<PressItem, "id">),
    }));
  } catch {
    return SEED_PRESS;
  }
}

export async function fetchPressItemsLive(): Promise<PressItem[]> {
  if (!isFirebaseConfigured) return getLocalPress();
  const db = requireDb();
  const q = query(collection(db, "pressItems"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<PressItem, "id">),
  }));
}

export async function createPressItem(
  payload: Omit<PressItem, "id" | "createdAt">
): Promise<string> {
  if (!isFirebaseConfigured) return addLocalPress(payload);
  const db = requireDb();
  const docRef = await addDoc(collection(db, "pressItems"), {
    ...payload,
    createdAt: Date.now(),
  });
  return docRef.id;
}

export async function deletePressItem(id: string): Promise<void> {
  if (!isFirebaseConfigured) {
    deleteLocalPress(id);
    return;
  }
  const db = requireDb();
  await deleteDoc(doc(db, "pressItems", id));
}

/* ---------- Initiatives ---------- */

export async function fetchInitiatives(): Promise<InitiativeItem[]> {
  if (!isFirebaseConfigured) return getLocalInitiatives();
  const db = getFirebaseDb();
  if (!db) return SEED_INITIATIVES;
  try {
    const q = query(collection(db, "initiatives"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    if (snap.empty) return SEED_INITIATIVES;
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<InitiativeItem, "id">),
    }));
  } catch {
    return SEED_INITIATIVES;
  }
}

export async function fetchInitiativesLive(): Promise<InitiativeItem[]> {
  if (!isFirebaseConfigured) return getLocalInitiatives();
  const db = requireDb();
  const q = query(collection(db, "initiatives"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<InitiativeItem, "id">),
  }));
}

export async function createInitiative(
  payload: Omit<InitiativeItem, "id" | "createdAt">
): Promise<string> {
  if (!isFirebaseConfigured) return addLocalInitiative(payload);
  const db = requireDb();
  const docRef = await addDoc(collection(db, "initiatives"), {
    ...payload,
    createdAt: Date.now(),
  });
  return docRef.id;
}

export async function deleteInitiative(id: string): Promise<void> {
  if (!isFirebaseConfigured) {
    deleteLocalInitiative(id);
    return;
  }
  const db = requireDb();
  await deleteDoc(doc(db, "initiatives", id));
}

/* ---------- Contact Messages ---------- */

export async function submitContactMessage(
  payload: Omit<ContactMessage, "id" | "read" | "createdAt">
): Promise<{ savedToFirebase: boolean }> {
  if (!isFirebaseConfigured) {
    addLocalMessage(payload);
    return { savedToFirebase: false };
  }
  const db = requireDb();
  await addDoc(collection(db, "messages"), {
    ...payload,
    read: false,
    createdAt: Date.now(),
  });
  return { savedToFirebase: true };
}

export async function fetchMessagesLive(): Promise<ContactMessage[]> {
  if (!isFirebaseConfigured) return getLocalMessages();
  const db = requireDb();
  const q = query(collection(db, "messages"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<ContactMessage, "id">),
  }));
}

export async function markMessageRead(id: string, read: boolean): Promise<void> {
  if (!isFirebaseConfigured) {
    markLocalMessageRead(id, read);
    return;
  }
  const db = requireDb();
  await updateDoc(doc(db, "messages", id), { read });
}

export async function deleteMessage(id: string): Promise<void> {
  if (!isFirebaseConfigured) {
    deleteLocalMessage(id);
    return;
  }
  const db = requireDb();
  await deleteDoc(doc(db, "messages", id));
}
