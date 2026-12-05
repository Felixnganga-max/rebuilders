import Reveal from "./Reveal";

export default function SectionHeading({ pill, title, highlight, text, center = false, light = false }) {
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-2xl`}>
      <Reveal from="left"><span className={`pill ${light ? "!bg-white/10 !text-brand-purple-light" : ""}`}>{pill}</span></Reveal>
      <Reveal delay={0.08}>
        <h2 className={`section-title mt-4 ${light ? "text-white" : ""}`}>
          {title} {highlight && <span className={light ? "text-brand-purple-light" : "text-brand-purple"}>{highlight}</span>}
        </h2>
      </Reveal>
      {text && (
        <Reveal delay={0.16}>
          <p className={`mt-4 text-lg ${light ? "text-white/70" : "text-brand-ink/70"}`}>{text}</p>
        </Reveal>
      )}
    </div>
  );
}
