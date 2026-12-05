import { motion } from "framer-motion";
import { CalendarCheck, Sparkles, UserRound, Users } from "lucide-react";
import { calendly } from "../../lib/siteConfig";
import useCalendly from "../../hooks/useCalendly";
import Button from "../Button";
import Parallax, { Float } from "../Parallax";
import { Burst, Dots, Squiggle, Star, Blob } from "../Doodles";

// Everything on the hero is hidden at first and flies in from a different side.
const fromLeft = (delay) => ({ initial: { opacity: 0, x: -120 }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] } });
const fromTop = (delay) => ({ initial: { opacity: 0, y: -100 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] } });
const fromRight = (delay) => ({ initial: { opacity: 0, x: 120 }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] } });
const pop = (delay) => ({ initial: { opacity: 0, scale: 0.4 }, animate: { opacity: 1, scale: 1 }, transition: { type: "spring", stiffness: 200, damping: 14, delay } });

export default function Hero() {
  const { open } = useCalendly();
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-mist to-white pb-20 pt-32 lg:pt-36">
      <Blob className="absolute -left-24 bottom-0 h-80 w-80 text-brand-purple/10" />
      <Parallax speed={80} className="absolute left-[44%] top-32 hidden lg:block"><Dots /></Parallax>

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-2">
        {/* Text */}
        <div>
          <motion.span {...fromLeft(0.1)} className="pill"><Sparkles size={14} /> Coaching, Mentorship &amp; Training</motion.span>
          <motion.h1 {...fromLeft(0.25)} className="mt-5 text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">
            Rebuild Your <span className="text-gradient">Purpose,</span> Lead With Power
          </motion.h1>
          <motion.p {...fromLeft(0.4)} className="mt-6 max-w-xl text-lg text-brand-ink/70">
            Virtual and in-person training, one-on-one coaching, consultations and counseling with Doris, for corporates, students and individuals ready for real change.
          </motion.p>
          <motion.div {...fromTop(0.55)} className="mt-8 flex flex-wrap gap-4">
            <Button onClick={() => open(calendly.general)}><CalendarCheck size={18} /> Book a Session</Button>
            <Button to="/what-we-do" variant="outline">Explore What We Do</Button>
          </motion.div>
        </div>

        {/* Visual */}
        <div className="relative mx-auto h-[460px] w-full max-w-md sm:h-[540px]">
          <motion.div {...fromRight(0.3)} className="absolute inset-x-6 bottom-0 top-8 overflow-hidden rounded-t-[200px] rounded-b-[40px] bg-brand-gradient shadow-card">
            <div className="grid h-full place-items-center text-white/90">
              <div className="text-center">
                <UserRound size={140} strokeWidth={1.2} className="mx-auto" />
                <p className="mt-3 text-sm font-bold uppercase tracking-widest">Doris's photo here</p>
              </div>
            </div>
          </motion.div>

          <motion.div {...fromTop(0.9)} className="absolute -left-2 top-24 sm:-left-10">
            <Float duration={4}>
              <div className="rounded-2xl bg-white p-4 shadow-card">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-pink-soft text-brand-pink"><Users size={20} /></span>
                <p className="mt-2 text-xs text-brand-ink/60">Lives Impacted</p>
                <p className="font-display text-2xl font-extrabold">2.5K+</p>
              </div>
            </Float>
          </motion.div>
          <motion.div {...fromRight(1.1)} className="absolute -right-2 bottom-20 sm:-right-8">
            <Float duration={5} delay={0.6}>
              <div className="rounded-2xl bg-brand-black p-4 text-white shadow-card">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-purple"><Sparkles size={20} /></span>
                <p className="mt-2 text-xs text-white/60">Years Coaching</p>
                <p className="font-display text-2xl font-extrabold">10+</p>
              </div>
            </Float>
          </motion.div>

          <motion.div {...pop(1.3)} className="absolute right-0 top-0"><Parallax speed={40}><Star /></Parallax></motion.div>
          <motion.div {...pop(1.4)} className="absolute -left-4 bottom-10"><Parallax speed={-40}><Squiggle /></Parallax></motion.div>
          <motion.div {...pop(1.5)} className="absolute left-1/3 -top-2"><Float><Burst /></Float></motion.div>
        </div>
      </div>
    </section>
  );
}
