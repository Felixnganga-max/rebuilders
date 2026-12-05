import { motion } from "framer-motion";

const offsets = {
  up: { y: 60, x: 0 },
  down: { y: -60, x: 0 },
  left: { x: -80, y: 0 },
  right: { x: 80, y: 0 },
  none: { x: 0, y: 0 },
};

/**
 * Scroll reveal. Re-triggers every time the element enters the viewport,
 * so it animates when scrolling down AND when scrolling back up.
 */
export default function Reveal({
  children,
  from = "up",
  delay = 0,
  duration = 0.7,
  amount = 0.2,
  className = "",
  as = "div",
}) {
  const Tag = motion[as] || motion.div;
  const o = offsets[from] || offsets.up;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, ...o }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: false, amount }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}

/** Stagger container: children use <RevealItem />. */
export function Stagger({ children, className = "", gap = 0.12 }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.15 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({ children, className = "", from = "up" }) {
  const o = offsets[from] || offsets.up;
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, ...o },
        show: { opacity: 1, x: 0, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
      }}
    >
      {children}
    </motion.div>
  );
}
