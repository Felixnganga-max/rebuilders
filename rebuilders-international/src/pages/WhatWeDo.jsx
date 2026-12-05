import { CalendarCheck, Clock, Lock, MapPin } from "lucide-react";
import { calendly } from "../lib/siteConfig";
import { consultationTopics, counselingDetails, counselingTopics, programs } from "../lib/mockData";
import useCalendly from "../hooks/useCalendly";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import Reveal, { RevealItem, Stagger } from "../components/Reveal";
import { ProgramCard } from "../components/cards";
import Button from "../components/Button";
import Icon from "../components/Icon";
import PaymentInfo from "../components/PaymentInfo";

// One page, three anchored sections. Navbar links go to /what-we-do#programs etc.
export default function WhatWeDo() {
  const { open } = useCalendly();
  return (
    <>
      <PageHero pill="What We Do" title="Programs, consultations and" highlight="counseling" text="Choose the support that fits where you are. Everything can be booked online and delivered virtually or in person." />

      {/* PROGRAMS */}
      <section id="programs" className="scroll-mt-20 py-24">
        <div className="container-x">
          <SectionHeading pill="Programs" title="Structured programs for" highlight="lasting change" text="Training and mentorship programs for corporates, students and the general public." />
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map((p) => <RevealItem key={p.id}><ProgramCard p={p} /></RevealItem>)}
          </Stagger>
        </div>
      </section>

      {/* CONSULTATIONS */}
      <section id="consultations" className="scroll-mt-20 bg-brand-mist py-24">
        <div className="container-x">
          <SectionHeading pill="Consultations" title="One-on-one" highlight="expert guidance" text="Bring a specific challenge. Leave with a clear plan." />
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {consultationTopics.map((c) => (
              <RevealItem key={c.id}>
                <div className="flex h-full flex-col rounded-3xl bg-white p-7 shadow-card transition hover:-translate-y-2">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-purple-soft text-brand-purple"><Icon name={c.icon} size={26} /></span>
                  <h3 className="mt-5 text-xl font-extrabold">{c.title}</h3>
                  <p className="mt-2 flex-1 text-brand-ink/70">{c.text}</p>
                  <div className="mt-5 flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1.5 text-brand-ink/70"><Clock size={15} />{c.duration}</span>
                    <span className="font-display text-lg font-extrabold text-brand-purple">{c.price}</span>
                  </div>
                  <Button onClick={() => open(calendly.consultations)} variant="outline" className="mt-5 w-full"><CalendarCheck size={16} /> Book Consultation</Button>
                </div>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* COUNSELING */}
      <section id="counseling" className="scroll-mt-20 py-24">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading pill="Counseling Sessions" title="A safe space to" highlight="heal and grow" text="Professional, compassionate counseling in a confidential setting." />
            <Reveal delay={0.1} className="mt-8 space-y-3 text-brand-ink/80">
              <p className="flex items-center gap-3"><Clock className="text-brand-purple" size={20} />{counselingDetails.duration} per session</p>
              <p className="flex items-center gap-3"><MapPin className="text-brand-purple" size={20} />{counselingDetails.modes}</p>
              <p className="flex items-center gap-3"><Lock className="text-brand-purple" size={20} />{counselingDetails.note}</p>
              <p className="font-display text-2xl font-extrabold text-brand-purple">{counselingDetails.price}</p>
            </Reveal>
            <Reveal delay={0.2} className="mt-8">
              <Button onClick={() => open(calendly.counseling)}><CalendarCheck size={18} /> Book a Counseling Session</Button>
            </Reveal>
          </div>
          <Stagger className="grid gap-4 sm:grid-cols-2">
            {counselingTopics.map((s) => (
              <RevealItem key={s.id} from="right">
                <div className="h-full rounded-2xl bg-brand-mist p-6 transition hover:-translate-y-1 hover:shadow-card">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-brand-pink shadow"><Icon name={s.icon} size={22} /></span>
                  <h3 className="mt-4 font-extrabold">{s.title}</h3>
                  <p className="mt-1 text-sm text-brand-ink/70">{s.text}</p>
                </div>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <PaymentInfo />
    </>
  );
}
