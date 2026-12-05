import { createContext, useCallback, useMemo, useState } from "react";
import { initialBanners, posts as seedPosts } from "../lib/mockData";

export const ContentContext = createContext(null);

/**
 * In-memory content store for blog posts and ad banners, so the dashboard
 * works in the mockup. Swap these for API calls in hooks/ when the backend exists.
 * Changes reset on page refresh by design.
 */
export function ContentProvider({ children }) {
  const [posts, setPosts] = useState(seedPosts);
  const [banners, setBanners] = useState(initialBanners);

  const addPost = useCallback((p) => {
    setPosts((prev) => [
      { id: `post-${Date.now()}`, date: new Date().toISOString().slice(0, 10), readTime: "3 min read", category: "General", ...p },
      ...prev,
    ]);
  }, []);
  const removePost = useCallback((id) => setPosts((prev) => prev.filter((p) => p.id !== id)), []);

  const addBanner = useCallback((b) => {
    setBanners((prev) => [{ id: `ad-${Date.now()}`, active: true, href: "/", ...b }, ...prev]);
  }, []);
  const removeBanner = useCallback((id) => setBanners((prev) => prev.filter((b) => b.id !== id)), []);
  // Only one banner floats at a time: activating one deactivates the rest.
  const toggleBanner = useCallback(
    (id) =>
      setBanners((prev) => {
        const target = prev.find((b) => b.id === id);
        if (!target) return prev;
        const next = !target.active;
        return prev.map((b) => (b.id === id ? { ...b, active: next } : next ? { ...b, active: false } : b));
      }),
    []
  );

  const value = useMemo(
    () => ({ posts, addPost, removePost, banners, addBanner, removeBanner, toggleBanner }),
    [posts, addPost, removePost, banners, addBanner, removeBanner, toggleBanner]
  );
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}
