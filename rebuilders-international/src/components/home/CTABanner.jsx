import { CalendarCheck } from "lucide-react";
import { calendly } from "../../lib/siteConfig";
import useCalendly from "../../hooks/useCalendly";
import Button from "../Button";
import Parallax from "../Parallax";
import Reveal from "../Reveal";
import { Burst } from "../Doodles";

export default function CTABanner() {
  const { open } = useCalendly();
  return (
    <section className="px-5 py-16 sm:px-8">
      <Reveal>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-brand-gradient px-8 py-14 text-white sm:px-14">
          <Parallax speed={30} className="absolute -top-4 left-6 opacity-70"><Burst /></Parallax>
          <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-white/20" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_1fr_auto]">
            <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">Ready to start your rebuild?</h2>
            <p className="text-white/90">Pick a time that suits you. Sessions are available online and in person, for individuals, students and organizations.</p>
            <Button variant="light" onClick={() => open(calendly.general)}><CalendarCheck size={18} /> BOOK A SESSION</Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
