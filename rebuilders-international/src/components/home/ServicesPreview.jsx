import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { services } from "../../lib/mockData";
import Icon from "../Icon";
import Photo from "../Photo";
import SectionHeading from "../SectionHeading";
import { RevealItem, Stagger } from "../Reveal";
import CardRow from "../CardRow";

export default function ServicesPreview() {
  return (
    <section className="bg-brand-black py-24 text-white">
      <div className="container-x">
        <SectionHeading light pill="What We Do" title="Three ways we" highlight="walk with you" text="Pick the format that fits your goal. Each one can be done virtually or in person." />
        <CardRow cols="md:grid-cols-3" className="mt-14">
          {services.map((s) => (
            <RevealItem key={s.id}>
              <Link to={s.path} className="group relative block h-full min-h-[380px] overflow-hidden border border-white/10 transition hover:-translate-y-2 hover:border-brand-pink/60">
                <Photo src={s.image} alt={s.title} className="absolute inset-0" imgClassName="transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-brand-black/70 transition group-hover:bg-brand-black/60" />
                <div className="relative flex h-full min-h-[380px] flex-col justify-end p-8">
                  <span className="grid h-14 w-14 place-items-center bg-brand-purple"><Icon name={s.icon} size={26} /></span>
                  <h3 className="mt-6 text-2xl font-extrabold">{s.title}</h3>
                  <p className="mt-3 text-white/80">{s.text}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-bold text-white">Learn more <ArrowRight size={18} className="transition group-hover:translate-x-1.5" /></span>
                </div>
              </Link>
            </RevealItem>
          ))}
        </CardRow>
      </div>
    </section>
  );
}
