import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Moves its children vertically at a different speed than the page scroll.
 * speed > 0 drifts down as you scroll, speed < 0 drifts up.
 */
export default function Parallax({ children, speed = 60, className = "", rotate = 0 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-speed, speed]);
  const r = useTransform(scrollYProgress, [0, 1], [-rotate, rotate]);
  return (
    <motion.div ref={ref} style={{ y, rotate: r }} className={className}>
      {children}
    </motion.div>
  );
}

/** Gentle idle float for doodles and stat cards. */
export function Float({ children, className = "", amplitude = 10, duration = 5, delay = 0 }) {
  return (
    <motion.div
      className={className}
      animate={{ y: [0, -amplitude, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}
