import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { services } from "../../lib/mockData";
import Icon from "../Icon";
import SectionHeading from "../SectionHeading";
import { RevealItem, Stagger } from "../Reveal";

export default function ServicesPreview() {
  return (
    <section className="bg-brand-black py-24 text-white">
      <div className="container-x">
        <SectionHeading light pill="What We Do" title="Three ways we" highlight="walk with you" text="Pick the format that fits your goal. Each one can be done virtually or in person." />
        <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <RevealItem key={s.id}>
              <Link to={s.path} className="group block h-full rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:-translate-y-2 hover:border-brand-pink/50 hover:bg-white/10">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-gradient"><Icon name={s.icon} size={26} /></span>
                <h3 className="mt-6 text-2xl font-extrabold">{s.title}</h3>
                <p className="mt-3 text-white/70">{s.text}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-bold text-brand-pink">Learn more <ArrowRight size={18} className="transition group-hover:translate-x-1.5" /></span>
              </Link>
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
