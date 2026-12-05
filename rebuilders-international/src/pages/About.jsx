import { UserRound } from "lucide-react";
import { stats, values } from "../lib/mockData";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import Reveal, { RevealItem, Stagger } from "../components/Reveal";
import Parallax from "../components/Parallax";
import Icon from "../components/Icon";
import CTABanner from "../components/home/CTABanner";
import WhoWeServe from "../components/home/WhoWeServe";

export default function About() {
  return (
    <>
      <PageHero pill="About Us" title="We are the" highlight="Rebuilders" text="A coaching, mentorship and training practice dedicated to helping people and organizations rebuild on stronger foundations." />

      <section className="py-24">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal from="left">
            <Parallax speed={25}>
              <div className="grid aspect-[4/5] max-w-md place-items-center rounded-[2.5rem] bg-brand-gradient text-white shadow-card">
                <div className="text-center"><UserRound size={130} strokeWidth={1.2} className="mx-auto" /><p className="mt-3 text-sm font-bold uppercase tracking-widest">Doris's photo here</p></div>
              </div>
            </Parallax>
          </Reveal>
          <div>
            <SectionHeading pill="Our Story" title="Rebuilding, one" highlight="life at a time" />
            <Reveal delay={0.1}><p className="mt-6 text-lg text-brand-ink/75">Replace this with Doris's real story. Rebuilders International began with a simple belief: that every person and every team can be rebuilt, and that the right guidance makes the difference.</p></Reveal>
            <Reveal delay={0.2}><p className="mt-4 text-lg text-brand-ink/75">Today Doris coaches, trains and mentors corporates, students and individuals, and shares her insights through books and writing.</p></Reveal>
          </div>
        </div>
      </section>

      <section className="bg-brand-black py-20 text-white">
        <div className="container-x">
          <Stagger className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((s) => (
              <RevealItem key={s.id}>
                <div className="text-center">
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-gradient"><Icon name={s.icon} size={26} /></span>
                  <p className="mt-4 font-display text-4xl font-extrabold">{s.value}</p>
                  <p className="text-white/70">{s.label}</p>
                </div>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x">
          <SectionHeading center pill="Our Values" title="What we" highlight="stand for" />
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <RevealItem key={v.id}>
                <div className="h-full rounded-3xl bg-brand-mist p-7 transition hover:-translate-y-2 hover:shadow-card">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-brand-purple shadow"><Icon name={v.icon} size={26} /></span>
                  <h3 className="mt-5 text-xl font-extrabold">{v.title}</h3>
                  <p className="mt-2 text-brand-ink/70">{v.text}</p>
                </div>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <WhoWeServe />
      <CTABanner />
    </>
  );
}
