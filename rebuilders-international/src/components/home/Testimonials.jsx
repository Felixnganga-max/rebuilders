import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote } from "lucide-react";
import useContent from "../../hooks/useContent";
import Photo from "../Photo";
import Parallax from "../Parallax";
import Reveal from "../Reveal";
import { Burst, Star } from "../Doodles";
import { assets } from "../../assets/assets";
export default function Testimonials() {
  const { testimonials } = useContent();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (testimonials.length < 2) return;
    const t = setInterval(() => setI((n) => (n + 1) % testimonials.length), 6000);
    return () => clearInterval(t);
  }, [testimonials.length]);
  const t = testimonials[i % Math.max(testimonials.length, 1)];
  if (!t) return null;
  return (
    <section className="relative overflow-hidden bg-brand-black py-24 text-white">
      <Parallax speed={60} className="absolute left-[8%] top-16"><Star /></Parallax>
      <Parallax speed={-40} className="absolute right-[10%] bottom-16"><Burst /></Parallax>
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-2">
        <Reveal from="left" className="mx-auto">
          <div className="border-8 border-brand-purple">
            <Photo src={assets.st} alt="Client portrait" className="h-80 w-72 sm:h-[28rem] sm:w-96" />
          </div>
        </Reveal>
        <Reveal from="right">
          <h2 className="section-title">What Our <span className="text-brand-purple-light">Clients</span> Say</h2>
          <Quote size={48} className="mt-8 text-brand-purple-light" />
          <div className="min-h-[190px]">
            <AnimatePresence mode="wait">
              <motion.div key={t.id} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.4 }}>
                <p className="mt-2 text-xl leading-relaxed text-white/90">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-5 h-1 w-14 bg-brand-pink" />
                <p className="mt-4 text-lg font-extrabold">{t.name}</p>
                <p className="text-white/60">{t.role}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mt-6 flex gap-2">
            {testimonials.map((x, idx) => (
              <button key={x.id} aria-label={`Show testimonial ${idx + 1}`} onClick={() => setI(idx)}
                className={`h-2.5 transition-all ${idx === i ? "w-8 bg-brand-pink" : "w-2.5 bg-white/30"}`} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
