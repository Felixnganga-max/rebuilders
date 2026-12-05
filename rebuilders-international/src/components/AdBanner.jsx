import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import useContent from "../hooks/useContent";

const KEY = "rebuilders-ad-dismissed";

function readDismissed() {
  try { return sessionStorage.getItem(KEY); } catch { return null; }
}
function writeDismissed(id) {
  try { sessionStorage.setItem(KEY, id); } catch { /* storage unavailable */ }
}

/**
 * Floating advertisement. Uploaded banners are enforced to a 6:1 ratio in the
 * dashboard, so here the box is always aspect-[6/1] and spans the full
 * viewport width up to 1200px (phones and laptops alike).
 */
export default function AdBanner() {
  const { banners } = useContent();
  const ad = banners.find((b) => b.active);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ad || readDismissed() === ad.id) { setVisible(false); return; }
    const t = setTimeout(() => setVisible(true), 2500);
    return () => clearTimeout(t);
  }, [ad]);

  const close = () => { setVisible(false); if (ad) writeDismissed(ad.id); };

  return (
    <AnimatePresence>
      {visible && ad && (
        <motion.aside
          role="complementary"
          aria-label="Advertisement"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", stiffness: 140, damping: 18 }}
          className="fixed inset-x-0 bottom-0 z-40"
        >
          <div className="relative mx-auto aspect-[6/1] w-full max-w-[1200px] sm:rounded-t-2xl overflow-hidden shadow-[0_-10px_40px_rgba(0,0,0,0.25)]">
            <Link to={ad.href || "/"} className="block h-full w-full">
              {ad.image ? (
                <img src={ad.image} alt={ad.title} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-brand-gradient px-12 text-center">
                  <p className="font-display text-sm font-extrabold text-white sm:text-2xl lg:text-4xl">{ad.title}</p>
                </div>
              )}
            </Link>
            <button
              type="button"
              onClick={close}
              aria-label="Close advertisement"
              className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-brand-black/80 text-white transition hover:bg-brand-black sm:h-9 sm:w-9"
            >
              <X size={16} />
            </button>
            <span className="absolute left-2 top-2 rounded bg-brand-black/70 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">Ad</span>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
