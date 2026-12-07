import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CalendarCheck } from "lucide-react";
import useSettings from "../../hooks/useSettings";
import useCalendly from "../../hooks/useCalendly";
import Button from "../Button";
import { assets } from "../../assets/assets";

// One entry per image. When your third image is ready, add:
// { src: assets.reb3, label: "Training", position: "center" }
// `position` is the focal point so faces don't get cropped (e.g. "center 30%").
const slides = [
  { src: assets.reb1, label: "Coaching", position: "center 30%" },
  { src: assets.reb2, label: "Mentorship", position: "center 40%" },
   { src: assets.reb3, label: "Corporate Training", position: "center 30%" },
];

const DURATION = 6000; // ms per slide
const pad = (n) => String(n).padStart(2, "0");

const rise = (delay) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  const { open } = useCalendly();
  const { calendly } = useSettings();
  const [active, setActive] = useState(0);

  // Auto-advance. Clicking a tab changes `active`, which restarts the timer.
  useEffect(() => {
    const id = setTimeout(() => setActive((i) => (i + 1) % slides.length), DURATION);
    return () => clearTimeout(id);
  }, [active]);

  return (
    <section className="bg-brand-mist px-3 pb-10 pt-24 lg:px-4 lg:pt-28">
      <div className="relative h-[620px] overflow-hidden rounded-3xl bg-brand-black md:h-[700px]">
        {/* Background images: slow crossfade with a gentle zoom-out */}
        <AnimatePresence>
          <motion.img
            key={active}
            src={slides[active].src}
            alt="Rebuilders International"
            style={{ objectPosition: slides[active].position }}
            className="absolute inset-0 h-full w-full object-cover"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
          />
        </AnimatePresence>

        {/* Soft overlay so the text stays readable */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {/* Text */}
        <div className="relative z-10 flex h-full flex-col justify-end p-6 pb-32 sm:p-10 sm:pb-36 lg:p-14 lg:pb-36">
          <motion.h1 {...rise(0.2)} className="max-w-3xl text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            Rebuild Your <span className="text-brand-purple-soft">Purpose,</span> Lead With Power
          </motion.h1>
          <motion.p {...rise(0.35)} className="mt-5 max-w-xl text-base text-white/85 sm:text-lg">
            Virtual and in-person training, one-on-one coaching, consultations and counseling with Doris, for corporates, students and individuals ready for real change.
          </motion.p>
          <motion.div {...rise(0.5)} className="mt-7 flex items-center gap-2">
            <Button onClick={() => open(calendly.general)}><CalendarCheck size={18} /> Book a Session</Button>
            <Link
              to="/what-we-do"
              aria-label="Explore What We Do"
              className="grid h-12 w-12 place-items-center rounded-full bg-white text-brand-ink transition hover:bg-brand-purple hover:text-white"
            >
              <ArrowUpRight size={20} />
            </Link>
          </motion.div>
        </div>

        {/* Vertical slide indicator */}
        <div className="absolute right-5 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-3 text-xs font-medium text-white/80 md:flex lg:right-8">
          <span>{pad(active + 1)}</span>
          <div className="relative h-24 w-px overflow-hidden bg-white/30">
            <motion.span
              key={active}
              className="absolute left-0 top-0 w-full bg-white"
              initial={{ height: "0%" }}
              animate={{ height: "100%" }}
              transition={{ duration: DURATION / 1000, ease: "linear" }}
            />
          </div>
          <span>{pad(slides.length)}</span>
        </div>

        {/* Frosted glass tabs: see-through, with a blur of the image behind */}
        <motion.div {...rise(0.7)} className="absolute inset-x-4 bottom-4 z-10 flex gap-2 sm:inset-x-8 sm:bottom-8 sm:gap-4 lg:inset-x-14">
          {slides.map((s, i) => (
            <button
              key={s.label}
              onClick={() => setActive(i)}
              className={`flex-1 rounded-2xl border px-4 py-4 text-left text-[11px] font-semibold uppercase tracking-wider backdrop-blur-md transition sm:px-6 sm:py-5 sm:text-xs ${
                active === i
                  ? "border-white bg-white/90 text-brand-ink shadow-card"
                  : "border-white/30 bg-white/15 text-white hover:bg-white/25"
              }`}
            >
              {s.label}
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}