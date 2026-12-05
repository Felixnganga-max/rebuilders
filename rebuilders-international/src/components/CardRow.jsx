import { Stagger } from "./Reveal";

/**
 * Card list that is a swipeable row on phones and a grid from `md` up.
 * Children should be <RevealItem> (or any element); they are sized by the
 * wrapper so each card takes ~80% of the screen and the next one peeks in.
 *
 * cols  - Tailwind grid-column classes used from md up, e.g. "md:grid-cols-2 lg:grid-cols-3"
 * bleed - let the row run edge to edge on phones (turn off inside padded boxes)
 */
export default function CardRow({ children, className = "", cols = "md:grid-cols-3", bleed = true }) {
  const bleedCls = bleed ? "-mx-5 px-5 sm:-mx-8 sm:px-8 md:mx-0 md:px-0" : "";
  return (
    <Stagger
      className={`no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 md:grid md:gap-6 md:overflow-visible md:pb-0 ${bleedCls} ${cols} [&>*]:w-[80%] [&>*]:shrink-0 [&>*]:snap-start sm:[&>*]:w-[55%] md:[&>*]:w-auto ${className}`}
    >
      {children}
    </Stagger>
  );
}
