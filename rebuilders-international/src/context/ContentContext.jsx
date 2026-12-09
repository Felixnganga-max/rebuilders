import { createContext, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { api, getToken } from "../lib/api";
import {
  calendly as seedCalendly,
  counselingDetails as seedCounselingInfo,
  payment as seedPayment,
  site as seedSite,
  socials as seedSocials,
} from "../lib/siteConfig";

export const ContentContext = createContext(null);

const seed = () => ({
  programs: [],
  consultations: [],
  counseling: [],
  books: [],
  posts: [],
  testimonials: [],
  banners: [],
  settings: {
    site: seedSite,
    calendly: seedCalendly,
    socials: seedSocials,
    payment: seedPayment,
    counseling: seedCounselingInfo,
  },
});

/**
 * Content store for everything the dashboard manages, backed by the API.
 * Starts empty and fills from the server. Every change below calls the API first and
 * only updates the screen with what the server returns. The functions return
 * promises and throw Error(message) on failure, so callers should try/catch.
 */
export function ContentProvider({ children }) {
  const [data, setData] = useState(seed);
  const [status, setStatus] = useState("loading"); // loading | online | offline
  const initial = useRef(null);

  const load = useCallback(async () => {
    try {
      const c = await api("/content");
      setData((d) => ({ ...d, ...c, settings: { ...d.settings, ...c.settings } }));
      setStatus("online");
    } catch {
      setStatus("offline");
    }
  }, []);

  useEffect(() => {
    initial.current = load();
  }, [load]);

  // The public /content call only returns the live banner. The dashboard needs all of them.
  const refreshBanners = useCallback(async () => {
    const banners = await api("/banners");
    setData((d) => ({ ...d, banners }));
  }, []);
  const loadAdmin = useCallback(async () => {
    if (!getToken()) return;
    await initial.current;
    try {
      await refreshBanners();
    } catch {
      /* not an admin, or offline: the public data stays */
    }
  }, [refreshBanners]);

  const addItem = useCallback(async (key, item) => {
    const created = await api(`/${key}`, { method: "POST", body: item });
    setData((d) => ({ ...d, [key]: [created, ...d[key]] }));
    return created;
  }, []);
  const updateItem = useCallback(async (key, id, patch) => {
    const updated = await api(`/${key}/${id}`, { method: "PUT", body: patch });
    setData((d) => ({ ...d, [key]: d[key].map((x) => (x.id === id ? updated : x)) }));
    return updated;
  }, []);
  const removeItem = useCallback(async (key, id) => {
    await api(`/${key}/${id}`, { method: "DELETE" });
    setData((d) => ({ ...d, [key]: d[key].filter((x) => x.id !== id) }));
  }, []);

  const updateSettings = useCallback(async (section, value) => {
    const settings = await api(`/settings/${section}`, { method: "PUT", body: value });
    setData((d) => ({ ...d, settings: { ...d.settings, ...settings } }));
  }, []);

  const resetAll = useCallback(async () => {
    await api("/admin/reset-sample", { method: "POST", body: { confirm: true } });
    await load();
    await refreshBanners().catch(() => {});
  }, [load, refreshBanners]);

  // Only one banner floats at a time: the server turns the others off and returns the full list.
  const toggleBanner = useCallback(async (id) => {
    const banners = await api(`/banners/${id}/toggle`, { method: "PATCH", body: {} });
    setData((d) => ({ ...d, banners }));
  }, []);

  const addPost = useCallback((p) => addItem("posts", p), [addItem]);
  const removePost = useCallback((id) => removeItem("posts", id), [removeItem]);
  const addBanner = useCallback(
    async (b) => {
      const created = await api("/banners", { method: "POST", body: { active: true, href: "/", ...b } });
      await refreshBanners(); // creating a live banner switches the others off
      return created;
    },
    [refreshBanners]
  );
  const removeBanner = useCallback((id) => removeItem("banners", id), [removeItem]);

  const value = useMemo(
    () => ({
      ...data,
      status,
      loadAdmin,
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
    [data, status, loadAdmin, addItem, updateItem, removeItem, updateSettings, resetAll, toggleBanner, addPost, removePost, addBanner, removeBanner]
  );
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}
