import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import {
  books as seedBooks,
  consultationTopics as seedConsultations,
  counselingDetails as seedCounselingInfo,
  counselingTopics as seedCounseling,
  initialBanners,
  posts as seedPosts,
  programs as seedPrograms,
  testimonials as seedTestimonials,
} from "../lib/mockData";
import { calendly as seedCalendly, payment as seedPayment, site as seedSite, socials as seedSocials } from "../lib/siteConfig";

export const ContentContext = createContext(null);

const STORAGE_KEY = "rebuilders-content-v2";

const seed = () => ({
  programs: seedPrograms,
  consultations: seedConsultations,
  counseling: seedCounseling,
  books: seedBooks,
  posts: seedPosts,
  testimonials: seedTestimonials,
  banners: initialBanners,
  settings: {
    site: seedSite,
    calendly: seedCalendly,
    socials: seedSocials,
    payment: seedPayment,
    counseling: seedCounselingInfo,
  },
});

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      const base = seed();
      // merge so new keys added in later versions still appear
      return { ...base, ...saved, settings: { ...base.settings, ...(saved.settings || {}) } };
    }
  } catch {
    /* storage unavailable or corrupt: fall back to seed data */
  }
  return seed();
}

/**
 * Content store for everything the dashboard can manage. For the mockup it
 * lives in React state and is mirrored to localStorage so changes survive a
 * refresh. When the backend exists, replace the bodies of the functions below
 * with API calls (the shape of the data and the hooks stay the same).
 */
export function ContentProvider({ children }) {
  const [data, setData] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* quota exceeded (large uploaded images) or blocked: keep working in memory */
    }
  }, [data]);

  // Generic CRUD used by the dashboard for every list.
  const addItem = useCallback(
    (key, item) => setData((d) => ({ ...d, [key]: [{ id: `${key}-${Date.now()}`, ...item }, ...d[key]] })),
    []
  );
  const updateItem = useCallback(
    (key, id, patch) => setData((d) => ({ ...d, [key]: d[key].map((x) => (x.id === id ? { ...x, ...patch } : x)) })),
    []
  );
  const removeItem = useCallback((key, id) => setData((d) => ({ ...d, [key]: d[key].filter((x) => x.id !== id) })), []);

  const updateSettings = useCallback(
    (section, value) => setData((d) => ({ ...d, settings: { ...d.settings, [section]: value } })),
    []
  );
  const resetAll = useCallback(() => setData(seed()), []);

  // Only one banner floats at a time: activating one deactivates the rest.
  const toggleBanner = useCallback(
    (id) =>
      setData((d) => {
        const target = d.banners.find((b) => b.id === id);
        if (!target) return d;
        const next = !target.active;
        return {
          ...d,
          banners: d.banners.map((b) => (b.id === id ? { ...b, active: next } : next ? { ...b, active: false } : b)),
        };
      }),
    []
  );

  // Shortcuts kept for the public pages.
  const addPost = useCallback(
    (p) =>
      addItem("posts", { date: new Date().toISOString().slice(0, 10), readTime: "3 min read", category: "General", ...p }),
    [addItem]
  );
  const removePost = useCallback((id) => removeItem("posts", id), [removeItem]);
  const addBanner = useCallback((b) => addItem("banners", { active: true, href: "/", ...b }), [addItem]);
  const removeBanner = useCallback((id) => removeItem("banners", id), [removeItem]);

  const value = useMemo(
    () => ({
      ...data,
      addItem,
      updateItem,
      removeItem,
      updateSettings,
      resetAll,
      toggleBanner,
      addPost,
      removePost,
      addBanner,
      removeBanner,
    }),
    [data, addItem, updateItem, removeItem, updateSettings, resetAll, toggleBanner, addPost, removePost, addBanner, removeBanner]
  );
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}
