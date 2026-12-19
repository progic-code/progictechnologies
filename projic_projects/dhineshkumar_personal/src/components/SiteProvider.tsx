import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_PROFILE,
  SEED_EVENTS,
  SEED_INITIATIVES,
  SEED_MEDIA_ITEMS,
  SEED_PRESS,
} from "@/lib/seed";
import {
  fetchEvents,
  fetchInitiatives,
  fetchMediaItems,
  fetchPressItems,
  fetchSiteProfile,
} from "@/lib/repository";
import { isFirebaseConfigured } from "@/lib/firebase";
import type {
  EventItem,
  InitiativeItem,
  MediaItem,
  PressItem,
  SiteProfile,
} from "@/lib/types";

interface SiteContextValue {
  profile: SiteProfile;
  mediaItems: MediaItem[];
  events: EventItem[];
  pressItems: PressItem[];
  initiatives: InitiativeItem[];
  loading: boolean;
  isLiveFirebase: boolean;
  refreshAll: () => Promise<void>;
}

const SiteContext = createContext<SiteContextValue>({
  profile: DEFAULT_PROFILE,
  mediaItems: SEED_MEDIA_ITEMS,
  events: SEED_EVENTS,
  pressItems: SEED_PRESS,
  initiatives: SEED_INITIATIVES,
  loading: false,
  isLiveFirebase: false,
  refreshAll: async () => {},
});

export function SiteProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<SiteProfile>(DEFAULT_PROFILE);
  const [mediaItems, setMediaItems] = useState<MediaItem[]>(SEED_MEDIA_ITEMS);
  const [events, setEvents] = useState<EventItem[]>(SEED_EVENTS);
  const [pressItems, setPressItems] = useState<PressItem[]>(SEED_PRESS);
  const [initiatives, setInitiatives] = useState<InitiativeItem[]>(SEED_INITIATIVES);
  const [loading, setLoading] = useState<boolean>(true);

  const refreshAll = useCallback(async () => {
    try {
      const [nextProfile, nextMedia, nextEvents, nextPress, nextInitiatives] =
        await Promise.all([
          fetchSiteProfile(),
          fetchMediaItems(),
          fetchEvents(),
          fetchPressItems(),
          fetchInitiatives(),
        ]);
      setProfile(nextProfile);
      setMediaItems(nextMedia);
      setEvents(nextEvents);
      setPressItems(nextPress);
      setInitiatives(nextInitiatives);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetchSiteProfile(),
      fetchMediaItems(),
      fetchEvents(),
      fetchPressItems(),
      fetchInitiatives(),
    ])
      .then(([nextProfile, nextMedia, nextEvents, nextPress, nextInitiatives]) => {
        if (!active) return;
        setProfile(nextProfile);
        setMediaItems(nextMedia);
        setEvents(nextEvents);
        setPressItems(nextPress);
        setInitiatives(nextInitiatives);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <SiteContext.Provider
      value={{
        profile,
        mediaItems,
        events,
        pressItems,
        initiatives,
        loading,
        isLiveFirebase: isFirebaseConfigured,
        refreshAll,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSiteData() {
  return useContext(SiteContext);
}
