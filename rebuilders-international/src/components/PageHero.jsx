import { motion } from "framer-motion";
import { Squiggle, Star, Dots } from "./Doodles";
import Parallax from "./Parallax";
import Photo from "./Photo";

/** Compact dark hero used at the top of inner pages. */
export default function PageHero({ pill, title, highlight, text, image }) {
  return (
    <section className="relative overflow-hidden bg-brand-black pb-20 pt-36 text-white">
      {image && (
        <>
          <Photo src={image} alt="" className="absolute inset-0" />
          <div className="absolute inset-0 bg-brand-black/75" />
        </>
      )}
      <Parallax speed={50} className="absolute right-[8%] top-28 hidden md:block"><Star /></Parallax>
      <Parallax speed={-40} className="absolute left-[6%] bottom-10 hidden md:block"><Squiggle /></Parallax>
      <Parallax speed={30} className="absolute right-[30%] bottom-6 hidden lg:block opacity-60"><Dots /></Parallax>
      <div className="container-x relative">
        <motion.span initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="pill !bg-white/10 !text-brand-purple-light">
          {pill}
        </motion.span>
        <motion.h1 initial={{ opacity: 0, x: -80 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
          {title} {highlight && <span className="text-brand-purple-light">{highlight}</span>}
        </motion.h1>
        {text && (
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-5 max-w-2xl text-lg text-white/70">
            {text}
          </motion.p>
        )}
      </div>
    </section>
  );
}
